# Files and artifacts

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

## Files and published artifacts

Files live in the agent's environment. An artifact is a published copy of a file from an OpenAI-hosted environment. You can download that copy after the environment expires.

| Environment     | How to retrieve files                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `self_hosted`   | Use your provider's file API or mounted filesystem.                                                                       |
| `openai_hosted` | Use the session Artifacts API for files under `/workspace/outputs`.                                                       |
| `none`          | No environment filesystem. Read output from [session items](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#retrieve-session-items). |

## Upload files

For an OpenAI-hosted environment, supply input files in `environment.files` when you create the session. Choose each file's destination under `/workspace`.

Use `type: "file_id"` with a `file_id` from the [Files API](https://developers.openai.com/api/reference/resources/files/methods/create), or `type: "inline"` with base64-encoded `data`. Both forms require a `path`.

To add files after the environment connects, use the [environment Files API](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/environments/subresources/files/methods/create).

### Resolve upload errors

File checks during session creation or file attachment can return HTTP 429 with
`files_api_rate_limit_exceeded`. See [Files API rate limits](https://developers.openai.com/api/docs/guides/agents-api/errors.md#files-api-rate-limits)
for the response and recovery steps.

For HTTP 400, use `error.param` and `error.message` to identify the input to correct.
For example, a destination outside `/workspace` returns:

```json
{
  "error": {
    "type": "invalid_request_error",
    "code": "invalid_request_error",
    "message": "path must be an absolute POSIX path inside /workspace",
    "param": "path"
  }
}
```

The parameter follows the request structure. Here, `i` is the file's index,
starting at `0` for the first file:

| Request                                    | Example `error.param`        |
| ------------------------------------------ | ---------------------------- |
| Add one environment file                   | `path`, `data`, or `file_id` |
| Create a session or prewarm an environment | `environment.files[i].data`  |
| Create or update an environment template   | `files[i].data`              |

Use valid base64 data and file IDs, and choose an absolute path under `/workspace`.
Check the [file limits](#file-limits). Destinations that traverse a symlink,
already exist, or have an overlong path component return HTTP 400.

Unexpected errors while installing a file return HTTP 500.
Before retrying, check whether the destination was created, then follow the
[retry guidance](https://developers.openai.com/api/docs/guides/agents-api/errors.md#retry-transient-failures).

## Retrieve your files




### From your own environment

Ask the agent to write its output to a known path. After the turn completes, retrieve the file through your provider or infrastructure. Save it in your application's storage before the environment expires or you delete it.

Files from self-hosted environments are not published through the Artifacts API, including files under `/workspace/outputs`. See [Sandbox providers](https://developers.openai.com/api/docs/guides/agents-api/environments/self-hosted.md#sandbox-providers) for provider-specific file access.








### From an OpenAI-hosted environment

Ask the agent to save the file under `/workspace/outputs`, such as `/workspace/outputs/report.pdf`. OpenAI publishes outputs as immutable artifacts when the turn completes.

Pass your API client, session ID, completed turn ID, artifact path, and local destination to this function. It lists artifacts and downloads the file matching both the turn and path:

Find and download an artifact

```typescript
import { writeFile } from "node:fs/promises";
import OpenAI from "openai";

const client = new OpenAI();

async function downloadArtifact(
  sessionID: string,
  turnID: string,
  path: string,
  destination: string
): Promise<void> {
  for await (const artifact of client.beta.agents.sessions.artifacts.list(
    sessionID
  )) {
    if (artifact.turn_id !== turnID || artifact.path !== path) continue;
    const content = await client.beta.agents.sessions.artifacts.content(
      artifact.id,
      { session_id: sessionID }
    );
    await writeFile(destination, Buffer.from(await content.arrayBuffer()));
    return;
  }
  throw new Error(`No artifact for ${path} in turn ${turnID}`);
}

await downloadArtifact(
  "sess_123",
  "turn_123",
  "/workspace/outputs/report.pdf",
  "report.pdf"
);
```

```python
# Pass the saved session ID, completed turn ID, artifact path, and local destination.
def download_artifact(client, session_id, turn_id, path, destination):
    for artifact in client.beta.agents.sessions.artifacts.list(session_id):
        if artifact.turn_id != turn_id or artifact.path != path:
            continue
        with client.beta.agents.sessions.artifacts.with_streaming_response.content(
            artifact.id, session_id=session_id
        ) as response:
            response.stream_to_file(destination)
        return
    raise FileNotFoundError(f"No artifact for {path!r} in turn {turn_id}")
```

```go
package main

import (
	"context"
	"fmt"
	"github.com/openai/openai-go/v3"
	"io"
	"log"
	"os"
	"time"
)

func downloadArtifact(ctx context.Context, client *openai.Client, sessionID, turnID, path, destination string) error {
	artifacts := client.Beta.Agents.Sessions.Artifacts.ListAutoPaging(ctx, sessionID, openai.BetaAgentSessionArtifactListParams{})
	for artifacts.Next() {
		artifact := artifacts.Current()
		if artifact.TurnID != turnID || artifact.Path != path {
			continue
		}
		content, err := client.Beta.Agents.Sessions.Artifacts.Content(ctx, sessionID, artifact.ID)
		if err != nil {
			return err
		}
		defer content.Body.Close()
		output, err := os.Create(destination)
		if err != nil {
			return err
		}
		_, copyErr := io.Copy(output, content.Body)
		closeErr := output.Close()
		if copyErr != nil {
			return copyErr
		}
		return closeErr
	}
	if err := artifacts.Err(); err != nil {
		return err
	}
	return fmt.Errorf("no artifact for %q in turn %s", path, turnID)
}
func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	client := openai.NewClient()
	if err := downloadArtifact(ctx, &client, "sess_123", "turn_123", "/workspace/outputs/report.pdf", "report.pdf"); err != nil {
		log.Fatal(err)
	}
}
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.sessions.artifacts.*;
import java.nio.file.*;

// Use your configured OpenAIClient named client.
downloadArtifact(
    client, "sess_123", "turn_123", "/workspace/outputs/report.pdf", Path.of("report.pdf"));

static void downloadArtifact(
    OpenAIClient client, String sessionId, String turnId, String path, Path destination)
    throws Exception {
  var artifacts = client.beta().agents().sessions().artifacts();
  for (var artifact :
      artifacts.list(ArtifactListParams.builder().sessionId(sessionId).build()).autoPager()) {
    if (!artifact.turnId().equals(turnId) || !artifact.path().equals(path)) continue;
    try (var content =
        artifacts.content(
            ArtifactContentParams.builder()
                .sessionId(sessionId)
                .artifactId(artifact.id())
                .build())) {
      Files.copy(content.body(), destination, StandardCopyOption.REPLACE_EXISTING);
    }
    return;
  }
  throw new java.io.FileNotFoundException("No artifact for " + path + " in turn " + turnId);
}
```

```ruby
require "openai"

def download_artifact(client, session_id, turn_id, path, destination)
  client.beta.agents.sessions.artifacts.list(session_id).auto_paging_each do |artifact|
    next unless artifact.turn_id == turn_id && artifact.path == path

    content = client.beta.agents.sessions.artifacts.content(artifact.id, session_id: session_id)
    begin
      File.open(destination, "wb") { |file| IO.copy_stream(content, file) }
    ensure
      content.close
    end
    return destination
  end
  raise Errno::ENOENT, "No artifact for #{path.inspect} in turn #{turn_id}"
end

download_artifact(OpenAI::Client.new, "sess_123", "turn_123", "/workspace/outputs/report.pdf", "report.pdf")
```





See the [List artifacts](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/artifacts/methods/list), [Retrieve metadata](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/artifacts/methods/retrieve), and [Download content](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/artifacts/methods/content) references for request and response fields.

### Download multiple files

The API downloads one artifact per request; it does not provide a batch-download
endpoint. To download several files, list the artifacts and request each file's
`content`. For a single download, ask the agent to bundle the results into a ZIP
file under `/workspace/outputs`, then download that archive as one artifact.

## File lifetime

Published artifacts survive environment expiration. Download anything you need to retain before deleting the session.

Artifacts cannot be uploaded or edited through this API. To publish a new version, ask the agent to update the file and complete another turn. Use the turn ID and path to distinguish versions.




[Delete an artifact](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/artifacts/methods/delete) when you no longer need the published copy. Deletion leaves the file in the environment intact.

## File limits

| File operation                         | Limit                                            |
| -------------------------------------- | ------------------------------------------------ |
| Files included when creating a session | 50 files per request.                            |
| Inline upload                          | 5 MiB per file, measured before base64 encoding. |
| Inline uploads in one creation request | 10 MiB total, measured before base64 encoding.   |
| File copied from the Files API         | 50 MiB per file.                                 |
| Published artifact                     | 200 MiB per file.                                |
| Outputs published together             | 500 MiB total.                                   |