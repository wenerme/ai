# Security review agent

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

The prebuilt security review agent draws on many of the prompts, skills, and configurations we use in OpenAI's internal tools and agents for assessing security risks in pull requests.

Use it as a template for your team's security reviews. It comes with a model, security review instructions, and a read-only GitHub tool for inspecting files. You can [override settings for one session](#customize-the-review) to have subagents review different parts of the diff in parallel.

The agent compares the diff you supply with the source at the merge base and head. It checks who can reach the changed code, what new access they could gain, and which safeguards still apply. For each potential regression, it cites the relevant code and flags missing evidence.

## Review a pull request for security regressions

Set [`OPENAI_API_KEY`](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md#prerequisites) on your server. The agent runs without a sandbox and requires read-only GitHub access.

### Connect GitHub

Set up access once for the repositories you want the agent to read. If your vault already has a GitHub credential with the required permissions, [start a session](#start-a-session).

1. Create a [fine-grained GitHub token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token) for the repositories you need. Grant read access to **Contents**.
2. Set `GITHUB_TOKEN` on your server alongside `OPENAI_API_KEY`. Keep the token out of prompts and source code.
3. Reuse a [vault](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults.md#create-and-use-a-vault-for-mcp-secrets) or create one with your SDK client. In the example, replace `user_123` with your application's user ID.

Create a vault

```typescript
const vault = await client.beta.agents.vaults.create({
  name: "GitHub credentials",
  metadata: {
    external_user_id: "user_123",
  },
});
```

```python
vault = client.beta.agents.vaults.create(
    name="GitHub credentials", metadata={"external_user_id": "user_123"}
)
```

```go
vault, err := client.Beta.Agents.Vaults.New(ctx,
	openai.BetaAgentVaultNewParams{
		Name:     openai.String("GitHub credentials"),
		Metadata: map[string]string{"external_user_id": "user_123"},
	})
if err != nil {
	panic(err)
}
```

```java
var vault =
    client
        .beta()
        .agents()
        .vaults()
        .create(
            VaultCreateParams.builder()
                .name("GitHub credentials")
                .metadata(
                    VaultCreateParams.Metadata.builder()
                        .putAdditionalProperty("external_user_id", JsonValue.from("user_123"))
                        .build())
                .build());
```

```ruby
vault = client.beta.agents.vaults.create(
  name: "GitHub credentials",
  metadata: { external_user_id: "user_123" }
)
```


Replace `vault_123` with your vault ID. Run the following example once to store the token for the agent's read-only server at `https://api.githubcopilot.com/mcp/readonly`.

Store the GitHub token in the vault

```typescript
import OpenAI from "openai";
const client = new OpenAI();

const vaultId = "vault_123";
const mcpUrl = "https://api.githubcopilot.com/mcp/readonly";
const accessToken = process.env.GITHUB_TOKEN;

if (!accessToken) {
  throw new Error("Set GITHUB_TOKEN");
}

const credential = await client.beta.agents.vaults.credentials.create(vaultId, {
  name: "GitHub access token",
  auth: {
    type: "static_bearer",
    mcp_server_url: mcpUrl,
    token: accessToken,
  },
});
console.log(credential.id);
```

```python
import os

from openai import OpenAI

client = OpenAI()

vault_id = "vault_123"
mcp_url = "https://api.githubcopilot.com/mcp/readonly"
access_token = os.environ["GITHUB_TOKEN"]

credential = client.beta.agents.vaults.credentials.create(
    vault_id,
    name="GitHub access token",
    auth={
        "type": "static_bearer",
        "mcp_server_url": mcp_url,
        "token": access_token,
    },
)
print(credential.id)
```

```go
import (
	"context"
	"fmt"
	"os"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
vaultID := "vault_123"
mcpURL := "https://api.githubcopilot.com/mcp/readonly"
accessToken := os.Getenv("GITHUB_TOKEN")

credential, err := client.Beta.Agents.Vaults.Credentials.New(ctx,
	vaultID,
	openai.BetaAgentVaultCredentialNewParams{
		Name: "GitHub access token",
		Auth: openai.CredentialAuthCreateParamUnion{
			OfParamStaticBearer: &openai.CredentialAuthCreateParamStaticBearer{
				McpServerURL: mcpURL,
				Token:        accessToken,
			},
		},
	})
if err != nil {
	panic(err)
}
fmt.Println(credential.ID)
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.vaults.credentials.CredentialAuthCreateParam;
import com.openai.models.beta.agents.vaults.credentials.CredentialCreateParams;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
String vaultId = "vault_123";
String mcpUrl = "https://api.githubcopilot.com/mcp/readonly";
String accessToken = System.getenv("GITHUB_TOKEN");

var credential =
    client
        .beta()
        .agents()
        .vaults()
        .credentials()
        .create(
            CredentialCreateParams.builder()
                .vaultId(vaultId)
                .name("GitHub access token")
                .auth(
                    CredentialAuthCreateParam.StaticBearer.builder()
                        .mcpServerUrl(mcpUrl)
                        .token(accessToken)
                        .build())
                .build());
System.out.println(credential.id());
```

```ruby
require "openai"

client = OpenAI::Client.new
vault_id = "vault_123"
mcp_url = "https://api.githubcopilot.com/mcp/readonly"
access_token = ENV.fetch("GITHUB_TOKEN")

credential = client.beta.agents.vaults.credentials.create(
  vault_id,
  name: "GitHub access token",
  auth: {
    type: "static_bearer",
    mcp_server_url: mcp_url,
    token: access_token
  }
)
puts credential.id
```


Save the printed credential ID for [rotation or removal](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults.md#rotate-or-remove-credentials).

If you run this setup in GitHub Actions, open **Settings** > **Secrets and variables** > **Actions** > **New repository secret**. Name it `AGENT_GITHUB_TOKEN`, paste the token, and select **Add secret**. In the trusted step that stores the token, set `GITHUB_TOKEN` to `${{ secrets.AGENT_GITHUB_TOKEN }}`.

### Start a session

When you [create the session](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#start-work), set `agent_id` to `openai-security-v1` and pass the **vault ID** in `vault_ids`.

Ask the agent to review the PR in `input`. Include the repository, PR number, and full commit IDs for the merge base and head.

Review a pull request for security regressions

```typescript
import OpenAI from "openai";

const client = new OpenAI();

const session = await client.beta.agents.sessions.create({
  agent_id: "openai-security-v1",
  environment: { type: "none" },
  vault_ids: ["vault_123"],
  input:
    "Review OWNER/REPO PR #123 for security regressions.\n" +
    "merge_base=MERGE_BASE_SHA, head=HEAD_SHA.",
});
console.log(session.id);
```

```python
from openai import OpenAI

client = OpenAI()

session = client.beta.agents.sessions.create(
    agent_id="openai-security-v1",
    environment={"type": "none"},
    vault_ids=["vault_123"],
    input=(
        "Review OWNER/REPO PR #123 for security regressions.\n"
        "merge_base=MERGE_BASE_SHA, head=HEAD_SHA."
    ),
)
print(session.id)
```

```go
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
session, err := client.Beta.Agents.Sessions.New(ctx,
	openai.BetaAgentSessionNewParams{
		AgentID: openai.String("openai-security-v1"),
		Environment: openai.EnvironmentParamUnion{
			OfParamNone: &openai.EnvironmentParamNone{},
		},
		VaultIDs: []string{"vault_123"},
		Input: openai.BetaAgentSessionNewParamsInputUnion{
			OfString: openai.String(
				"Review OWNER/REPO PR #123 for security regressions.\n" +
					"merge_base=MERGE_BASE_SHA, head=HEAD_SHA."),
		},
	})
if err != nil {
	panic(err)
}
fmt.Println(session.ID)
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.sessions.SessionCreateParams;
import java.util.List;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var session =
    client
        .beta()
        .agents()
        .sessions()
        .create(
            SessionCreateParams.builder()
                .agentId("openai-security-v1")
                .environmentNone()
                .vaultIds(List.of("vault_123"))
                .input(
                    "Review OWNER/REPO PR #123 for security regressions.\n"
                        + "merge_base=MERGE_BASE_SHA, head=HEAD_SHA.")
                .build());
System.out.println(session.id());
```

```ruby
require "openai"

client = OpenAI::Client.new

session = client.beta.agents.sessions.create(
  agent_id: "openai-security-v1",
  environment: { type: "none" },
  vault_ids: ["vault_123"],
  input: "Review OWNER/REPO PR #123 for security regressions.\n" \
         "merge_base=MERGE_BASE_SHA, head=HEAD_SHA."
)
puts session.id
```


The agent's GitHub tool, `get_file_contents`, can read files at those commits but can't fetch the PR diff. For a complete review, supply the diff and the paths the agent may read in `input` or in a [follow-up message](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#continue-or-steer-the-work).

## Read the report

The example prints the session ID. Poll `GET /v1/agents/sessions/{session_id}/turns` until the turn completes, fails, or is cancelled. If its status is `completed`, [list the session items](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#retrieve-saved-work) with `GET /v1/agents/sessions/{session_id}/items`. Check the GitHub tool results and read the Markdown report in the final assistant message.

For each potential regression, check what changed, who can reach the affected code, and which lines support the finding. Review any gaps before acting on the report. A report with no findings covers only the changes and paths the agent inspected.

## Customize the review

You can [override any of the agent's defaults](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#override-settings-for-one-session) for a single session, including the model, reasoning effort, instructions, tools, output format, and subagent settings. When you create the session, pass `agent` alongside `agent_id` with only the fields you want to change. The session inherits the other defaults, and the published agent stays unchanged.

Setting `agent.instructions` replaces the prebuilt instructions. Setting `agent.tools` replaces the entire tool list, including the GitHub file reader.

To check a specific control, add a question to `input`, such as “Does this change let users access another team's data?” If the report needs more evidence, add the relevant paths to the approved list in a follow-up and keep both revisions fixed.

To check independent parts of the diff in parallel, [enable subagents](https://developers.openai.com/api/docs/guides/agents-api/multi-agent.md) by setting `agent.multi_agent.enabled` to `true` and `agent.multi_agent.max_concurrent_subagents` to `2`. Assign each subagent a set of approved paths in `input`.

For `environment`, use `{"type": "none"}` (the default) or specify an `openai_hosted` sandbox inline.