> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Managed agents quickstart

This guide walks you through creating and using Managed Agents on the Gemini
API, using the [Antigravity agent](/docs/antigravity-agent). You'll make
your first agent call, continue a multi-turn conversation, stream the response,
download files from the sandbox, and work with the Antigravity managed agent.

## Run your first agent interaction {#run-your-first-agent-interaction}

A single call to the [Interactions API](/docs) provisions a Linux sandbox, runs
the agent loop, and returns the result. You'll define three parameters:

* Pass in the `agent` as `"antigravity-preview-09-2026"`, which is the current
  version of our predefined and general purpose managed agent.
* Define `environment="remote"`, to provision a new, fresh sandbox environment.
* Create an input, defining what you want the agent to do.

Python

```py
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Write a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt. Then read the file and print its contents.",
    environment="remote",
)

# Print the agent's final output
print(f"Interaction ID: {interaction.id}")
print(f"Environment ID: {interaction.environment_id}")
print(f"Output: {interaction.output_text}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const interaction = await client.interactions.create({
    agent: "antigravity-preview-09-2026",
    input: "Write a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt. Then read the file and print its contents.",
    environment: "remote",
});

console.log(`Interaction ID: ${interaction.id}`);
console.log(`Environment ID: ${interaction.environment_id}`);

console.log(`Output: ${interaction.output_text}`);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

CreateAgentInteraction params = CreateAgentInteraction.builder()
    .agent(AgentOption.of("antigravity-preview-09-2026"))
    .input(InteractionsInput.of("Write a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt. Then read the file and print its contents."))
    .environment(CreateAgentInteractionEnvironment.of("remote"))
    .build();

Interaction interaction = client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

// Print the agent's final output
System.out.println("Interaction ID: " + interaction.id().orElse(""));
System.out.println("Environment ID: " + interaction.environmentId().orElse(""));
System.out.println("Output: " + interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateAgentInteraction{
            Agent:       interactions.AgentOption("antigravity-preview-09-2026"),
            Input:       interactions.NewInteractionsInput("Write a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt. Then read the file and print its contents."),
            Environment: genai.Ptr(interactions.NewCreateAgentInteractionEnvironment("remote")),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    interaction := res.Interaction
    // Print the agent's final output
    fmt.Printf("Interaction ID: %s\n", *interaction.ID)
    fmt.Printf("Environment ID: %s\n", *interaction.EnvironmentID)
    fmt.Printf("Output: %s\n", *interaction.OutputText)
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions { ApiVersion = "v1beta" });

var interaction = (await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = InteractionsInput.CreateStr(
        "Write a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt. Then read the file and print its contents."),
    Environment = "remote",
})).Interaction!;

// Print the agent's final output
Console.WriteLine($"Interaction ID: {interaction.Id}");
Console.WriteLine($"Environment ID: {interaction.EnvironmentId}");
Console.WriteLine($"Output: {interaction.OutputText}");
```

REST

```shell
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
-H "Content-Type: application/json" \
-H "x-goog-api-key: $GEMINI_API_KEY" \
-d '{
    "agent": "antigravity-preview-09-2026",
    "input": [{"type": "text", "text": "Write a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt. Then read the file and print its contents."}],
    "environment": {"type": "remote"}
}'
```

The response returns an `Interaction` object. Store `interaction.id` and
`interaction.environment_id` to continue the conversation in the same sandbox.
In the SDKs, use the client-side `interaction.output_text` convenience property
to access the agent's final response. Raw REST responses omit `output_text`, so
read the `text` content items from one or more trailing `model_output` steps in
`steps`. `interaction.steps` lists each step the agent took (reasoning, tool
calls, code execution).

## Continue the conversation (multi-turn) {#continue-conversation}

The API tracks two independent state dimensions:

- **Conversation context:** chat history, reasoning trace, tool use, using `previous_interaction_id`.
- [**Environment state:**](/docs/agent-environment) files, installed packages and sandbox state, using `environment`.

Pass both in their respective place to resume:

Python

```py
interaction_2 = client.interactions.create(
    agent="antigravity-preview-09-2026",
    previous_interaction_id=interaction.id,
    environment=interaction.environment_id,
    input="Now plot the Fibonacci sequence as a line chart and save it as chart.png.",
)

print(interaction_2.output_text)
```

JavaScript

```javascript
const interaction2 = await client.interactions.create({
    agent: "antigravity-preview-09-2026",
    previous_interaction_id: interaction.id,
    environment: interaction.environment_id,
    input: "Now plot the Fibonacci sequence as a line chart and save it as chart.png.",
}, { timeout: 300_000 });

console.log(interaction2.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
String interactionId = "INTERACTION_ID";
String environmentId = "ENVIRONMENT_ID";

CreateAgentInteraction params = CreateAgentInteraction.builder()
    .agent(AgentOption.of("antigravity-preview-09-2026"))
    .previousInteractionId(interactionId)
    .environment(CreateAgentInteractionEnvironment.of(environmentId))
    .input(InteractionsInput.of("Now plot the Fibonacci sequence as a line chart and save it as chart.png."))
    .build();

Interaction interaction2 = client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
System.out.println(interaction2.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    interactionID := "INTERACTION_ID"
    environmentID := "ENVIRONMENT_ID"

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateAgentInteraction{
            Agent:                 interactions.AgentOption("antigravity-preview-09-2026"),
            PreviousInteractionID: genai.Ptr(interactionID),
            Environment:           genai.Ptr(interactions.NewCreateAgentInteractionEnvironment(environmentID)),
            Input:                 interactions.NewInteractionsInput("Now plot the Fibonacci sequence as a line chart and save it as chart.png."),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions { ApiVersion = "v1beta" });
const string interactionId = "INTERACTION_ID";
const string environmentId = "ENVIRONMENT_ID";

var interaction2 = (await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    PreviousInteractionId = interactionId,
    Environment = environmentId,
    Input = InteractionsInput.CreateStr(
        "Now plot the Fibonacci sequence as a line chart and save it as chart.png."),
})).Interaction!;

Console.WriteLine(interaction2.OutputText);
```

REST

```shell
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
-H "Content-Type: application/json" \
-H "x-goog-api-key: $GEMINI_API_KEY" \
-d '{
    "agent": "antigravity-preview-09-2026",
    "previous_interaction_id": "interaction_id_from_step_1",
    "environment": "environment_id_from_step_1",
    "input": [{"type": "text", "text": "Now plot the Fibonacci sequence as a line chart and save it as chart.png."}]
}'
```

Files from turn 1 (`fibonacci.txt`) persist in turn 2. The agent also retains
conversation context.

You can mix and match these independently:

- **Clear conversation, keep files:** Omit `previous_interaction_id`, only pass the environment ID using `environment` for a fresh conversation in the same workspace.
- **Keep conversation, new workspace:** Pass `previous_interaction_id`, set `environment="remote"` for a fresh sandbox.

### Automatic context compaction {#automatic-context-compaction}

In long-running, multi-turn conversations, the raw history of reasoning steps,
tool calls, and large file contents can quickly grow and consume significant
context space. To prevent token limit errors and maintain the agent's focus
(preventing "context rot"), the Managed Agents API features a native context
compaction step at around 135k tokens. This happens automatically.

## Stream the response {#stream-response}

For long-running tasks, you can stream the response to see the agent work in
real time:

Python

```py
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

stream = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input="Read Hacker News, summarize the top 5 stories, and save the results as a PDF.",
    environment="remote",
    stream=True,
)

for event in stream:
    print(event)
    if event.event_type == "step.stop" and event.usage:
        print(event.usage)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const stream = await client.interactions.create({
    agent: "antigravity-preview-09-2026",
    input: "Read Hacker News, summarize the top 5 stories, and save the results as a PDF.",
    environment: "remote",
    stream: true,
});

for await (const event of stream) {
    console.log(event);
    if (event.event_type === "step.stop" && event.usage) {
        console.log(event.usage);
    }
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.InteractionSSEStreamEvent;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.StepStop;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.utils.EventStream;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

CreateAgentInteraction params = CreateAgentInteraction.builder()
    .agent(AgentOption.of("antigravity-preview-09-2026"))
    .input(InteractionsInput.of("Read Hacker News, summarize the top 5 stories, and save the results as a PDF."))
    .environment(CreateAgentInteractionEnvironment.of("remote"))
    .stream(true)
    .build();

try (EventStream<InteractionSSEStreamEvent> stream =
    client.interactions.create(CreateInteractionRequestBody.of(params)).events()) {
  for (InteractionSSEStreamEvent event : stream) {
    System.out.println(event);
    if (event.data().isPresent() && event.data().get() instanceof StepStop stepStop) {
      stepStop.usage().ifPresent(System.out::println);
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateAgentInteraction{
            Agent:       interactions.AgentOption("antigravity-preview-09-2026"),
            Input:       interactions.NewInteractionsInput("Read Hacker News, summarize the top 5 stories, and save the results as a PDF."),
            Environment: genai.Ptr(interactions.NewCreateAgentInteractionEnvironment("remote")),
            Stream:      genai.Ptr(true),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    stream := res.InteractionSSEStreamEvent
    defer stream.Close()

    for stream.Next() {
        event := stream.Value()
        fmt.Printf("%+v\n", event)
        if stepStop := event.GetDataStepStop(); stepStop != nil && stepStop.Usage != nil {
            fmt.Printf("%+v\n", stepStop.Usage)
        }
    }
    if err := stream.Err(); err != nil {
        log.Fatal(err)
    }
}
```



C#

```csharp
using System.Text.Json;
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions { ApiVersion = "v1beta" });

var response = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = InteractionsInput.CreateStr(
        "Read Hacker News, summarize the top 5 stories, and save the results as a PDF."),
    Environment = "remote",
    Stream = true,
});

if (response.InteractionSSEStreamEvent != null)
{
    await foreach (var sseEvent in response.InteractionSSEStreamEvent)
    {
        Console.WriteLine(JsonSerializer.Serialize(sseEvent));
        var stepStop = sseEvent.GetDataStepStop();
        if (stepStop?.Usage != null)
        {
            Console.WriteLine(JsonSerializer.Serialize(stepStop.Usage));
        }
    }
}
```

REST

```shell
curl -N -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
-H "Content-Type: application/json" \
-H "x-goog-api-key: $GEMINI_API_KEY" \
-d '{
    "agent": "antigravity-preview-09-2026",
    "input": "Read Hacker News, summarize the top 5 stories, and save the results as a PDF.",
    "environment": "remote",
    "stream": true
}'
```

Streaming returns step deltas with incremental updates. When a step completes,
the `step.stop` event includes accumulated usage stats. Learn more in the
[Streaming guide](/docs/streaming).

## Download files from the environment {#download-files}

When the agent creates files inside the sandbox (like `fibonacci.txt` and
`chart.png` from the previous steps), use `client.environments.files` to list
and download them:

Python

```py
# List files in the workspace directory
files = client.environments.files.list(
    environment=interaction.environment_id,
    path="workspace",
)
for file in files.files:
    print(f"{file.name} ({file.type}) - {file.path}")

# Download chart.png created in the previous step
content = client.environments.files.download(
    environment=interaction.environment_id,
    path="workspace/chart.png",
)

with open("chart.png", "wb") as f:
    f.write(content)
```

JavaScript

```javascript
import * as fs from "fs";

// List files in the workspace directory
const files = await client.environments.files.list({
    environment: interaction.environment_id,
    path: "workspace",
});
for (const file of files.files || []) {
    console.log(`${file.name} (${file.type}) - ${file.path}`);
}

// Download chart.png created in the previous step
const bytes = await client.environments.files.download({
    environment: interaction.environment_id,
    path: "workspace/chart.png",
});

fs.writeFileSync("chart.png", Buffer.from(bytes));
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.environments.EnvironmentFile;
import com.google.genai.gaos.models.environments.GetEnvironmentFilesResponse;
import com.google.genai.gaos.models.operations.GetEnvironmentFilesRequest;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
String envId = "ENVIRONMENT_ID";

// List files in the workspace directory
GetEnvironmentFilesResponse files =
    client.environments.files()
        .list(
            GetEnvironmentFilesRequest.builder()
                .environment(envId)
                .path("workspace")
                .build())
        .getEnvironmentFilesResponse()
        .orElseThrow();
for (EnvironmentFile file : files.files().orElse(List.of())) {
    System.out.println(
        file.name().orElse("")
            + " ("
            + file.type().map(t -> t.value()).orElse("")
            + ") - "
            + file.path().orElse(""));
}

// Download chart.png created in the previous step
byte[] content = client.environments.files().download(envId, "workspace/chart.png");
Files.write(Paths.get("chart.png"), content);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "os"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    envID := "ENVIRONMENT_ID"

    // List files in the workspace directory
    filesRes, err := client.Environments.Files.List(ctx, operations.GetEnvironmentFilesRequest{
        Environment: envID,
        Path:        "workspace",
    })
    if err != nil {
        log.Fatal(err)
    }
    if filesRes.GetEnvironmentFilesResponse != nil {
        for _, file := range filesRes.GetEnvironmentFilesResponse.Files {
            fmt.Printf("%s (%s) - %s\n", *file.Name, *file.Type, *file.Path)
        }
    }

    // Download chart.png created in the previous step
    content, err := client.Environments.Files.Download(ctx, envID, "workspace/chart.png")
    if err != nil {
        log.Fatal(err)
    }
    if err := os.WriteFile("chart.png", content, 0644); err != nil {
        log.Fatal(err)
    }
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Requests;
using Google.GenAI.Types;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
const string envId = "ENVIRONMENT_ID";

// List files in the workspace directory
var filesRes = await client.Environments.Files.ListAsync(
    envId,
    new GetEnvironmentFilesOptions { Path = "workspace" });

foreach (var file in filesRes.GetEnvironmentFilesResponseValue?.Files ?? [])
{
    Console.WriteLine($"{file.Name} ({file.Type}) - {file.Path}");
}

// Download chart.png created in the previous step
var content = await client.Environments.Files.DownloadAsync(envId, "workspace/chart.png");
await System.IO.File.WriteAllBytesAsync("chart.png", content);
```

REST

```shell
ENV_ID="your_environment_id_here"

# List files in the workspace directory
curl -X GET "https://generativelanguage.googleapis.com/v1beta/environments/$ENV_ID/files/workspace" \
  -H "x-goog-api-key: $GEMINI_API_KEY"

# Download chart.png created in the previous step
curl -L -X GET "https://generativelanguage.googleapis.com/v1beta/environments/$ENV_ID/files/workspace/chart.png?alt=media" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -o chart.png
```

You can also download entire directories as tar archives or upload files and
archives into the sandbox using `client.environments.files.upload()`. Learn more
in
[Manage files in the environment](/docs/agent-environment#download-files-from-the-environment).

## Save a managed agent {#save-managed-agent}

In the previous steps, we used the default Antigravity agent and customized it
inline. Once you have iterated on your configuration (instructions, skills,
model selection, and environment), you can save it as a reusable managed agent.
This allows you to invoke it by ID without repeating the configuration.

When you save an agent, notice the architectural symmetry with inline
interactions: you specify `base_agent: "antigravity-preview-09-2026"` and can
pass an `agent_config` with your chosen `model` just as you would on
`interactions.create`. You also define a `base_environment` (either from sources
or by forking an existing environment). In addition to instructions
(`.agents/AGENTS.md`) and skills (`.agents/skills`), your `base_environment` can
mount deterministic [hooks](/docs/agent-hooks) (`.agents/hooks.json`) and attach
server-managed [credentials](/docs/agent-credentials) so secrets never enter the
sandbox in plaintext. The agent will use this environment and model
configuration for every new interaction.

**From sources:** Define sources inline, or from other sources such as GitHub
or Cloud Storage.

Python

```py
agent = client.agents.create(
    id="fibonacci-analyst",
    base_agent="antigravity-preview-09-2026",
    agent_config={
        "type": "antigravity",
        "model": "gemini-4-hydrogen",
    },
    system_instruction="You are a math analysis agent. Generate sequences, visualize them, and export results as PDF reports.",
    base_environment={
        "type": "remote",
        "sources": [
            {
                "type": "inline",
                "target": ".agents/AGENTS.md",
                "content": "Always include a chart and a summary table in your reports.",
            },
            {
                "type": "repository",
                "source": "https://github.com/your-org/skills",
                "target": ".agents/skills"
            }
        ],
    },
)

print(f"Saved agent: {agent.id}")
```

JavaScript

```javascript
const agent = await client.agents.create({
    id: "fibonacci-analyst",
    base_agent: "antigravity-preview-09-2026",
    agent_config: {
        type: "antigravity",
        model: "gemini-4-hydrogen",
    },
    system_instruction: "You are a math analysis agent. Generate sequences, visualize them, and export results as PDF reports.",
    base_environment: {
        type: "remote",
        sources: [
            {
                type: "inline",
                target: ".agents/AGENTS.md",
                content: "Always include a chart and a summary table in your reports.",
            },
            {
                type: "repository",
                source: "https://github.com/your-org/skills",
                target: ".agents/skills"
            }
        ],
    },
});

console.log(`Saved agent: ${agent.id}`);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.agents.Agent;
import com.google.genai.gaos.models.agents.AgentConfig;
import com.google.genai.gaos.models.agents.BaseEnvironment;
import com.google.genai.gaos.models.interactions.AntigravityAgentConfig;
import com.google.genai.gaos.models.interactions.Environment;
import com.google.genai.gaos.models.interactions.Source;
import com.google.genai.gaos.models.interactions.SourceType;
import java.util.List;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

Environment env = Environment.builder()
    .sources(List.of(
        Source.builder()
            .type(SourceType.INLINE)
            .target(".agents/AGENTS.md")
            .content("Always include a chart and a summary table in your reports.")
            .build(),
        Source.builder()
            .type(SourceType.REPOSITORY)
            .source("https://github.com/your-org/skills")
            .target(".agents/skills")
            .build()
    ))
    .build();

Agent agentParams = Agent.builder()
    .id("fibonacci-analyst")
    .baseAgent("antigravity-preview-09-2026")
    .agentConfig(AgentConfig.of(
        AntigravityAgentConfig.builder()
            .model("gemini-4-hydrogen")
            .build()
    ))
    .systemInstruction("You are a math analysis agent. Generate sequences, visualize them, and export results as PDF reports.")
    .baseEnvironment(BaseEnvironment.of(env))
    .build();

Agent agent = client.agents.create(agentParams).agent().get();
System.out.println("Saved agent: " + agent.id().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/agents"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    env := interactions.Environment{
        Sources: []interactions.Source{
            {
                Type:    interactions.SourceTypeInline.ToPointer(),
                Target:  genai.Ptr(".agents/AGENTS.md"),
                Content: genai.Ptr("Always include a chart and a summary table in your reports."),
            },
            {
                Type:   interactions.SourceTypeRepository.ToPointer(),
                Source: genai.Ptr("https://github.com/your-org/skills"),
                Target: genai.Ptr(".agents/skills"),
            },
        },
    }

    res, err := client.Agents.Create(ctx, operations.CreateAgentRequest{
        Body: agents.Agent{
            ID:        genai.Ptr("fibonacci-analyst"),
            BaseAgent: genai.Ptr("antigravity-preview-09-2026"),
            AgentConfig: genai.Ptr(agents.NewAgentConfig(interactions.AntigravityAgentConfig{
                Model: genai.Ptr("gemini-4-hydrogen"),
            })),
            SystemInstruction: genai.Ptr("You are a math analysis agent. Generate sequences, visualize them, and export results as PDF reports."),
            BaseEnvironment:   genai.Ptr(agents.NewBaseEnvironment(env)),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    fmt.Printf("Saved agent: %s\n", *res.Agent.ID)
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Agents;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions { ApiVersion = "v1beta" });

var agent = (await client.Agents.CreateAsync(new Agent
{
    Id = "fibonacci-analyst",
    BaseAgent = "antigravity-preview-09-2026",
    AgentConfig = new AntigravityAgentConfig
    {
        Model = "gemini-4-hydrogen",
    },
    SystemInstruction =
        "You are a math analysis agent. Generate sequences, visualize them, and export results as PDF reports.",
    BaseEnvironment = new EnvironmentConfig
    {
        Sources = new List<Source>
        {
            new()
            {
                Type = SourceType.Inline,
                Target = ".agents/AGENTS.md",
                Content = "Always include a chart and a summary table in your reports.",
            },
            new()
            {
                Type = SourceType.Repository,
                SourceValue = "https://github.com/your-org/skills",
                Target = ".agents/skills",
            },
        },
    },
})).Agent!;

Console.WriteLine($"Saved agent: {agent.Id}");
```

REST

```shell
curl -X POST "https://generativelanguage.googleapis.com/v1beta/agents" \
-H "Content-Type: application/json" \
-H "x-goog-api-key: $GEMINI_API_KEY" \
-d '{
    "id": "fibonacci-analyst",
    "base_agent": "antigravity-preview-09-2026",
    "agent_config": {
        "type": "antigravity",
        "model": "gemini-4-hydrogen"
    },
    "system_instruction": "You are a math analysis agent. Generate sequences, visualize them, and export results as PDF reports.",
    "base_environment": {
        "type": "remote",
        "sources": [
            {
                "type": "inline",
                "target": ".agents/AGENTS.md",
                "content": "Always include a chart and a summary table in your reports."
            },
            {
                "type": "repository",
                "source": "https://github.com/your-org/skills",
                "target": ".agents/skills"
            }
        ]
    }
}'
```

## Invoke the managed agent {#invoke-managed-agent}

Once you've saved a managed agent, you can invoke it by ID. Each invocation
forks the base environment, so every run starts clean:

Python

```py
result = client.interactions.create(
    agent="fibonacci-analyst",
    input="Generate the first 50 prime numbers, plot their distribution, and save a PDF report.",
    environment="remote",
)

print(result.output_text)
```

JavaScript

```javascript
const result = await client.interactions.create({
    agent: "fibonacci-analyst",
    input: "Generate the first 50 prime numbers, plot their distribution, and save a PDF report.",
    environment: "remote",
}, {
    timeout: 300_000,
});

console.log(result.output_text);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

CreateAgentInteraction params = CreateAgentInteraction.builder()
    .agent(AgentOption.of("fibonacci-analyst"))
    .input(InteractionsInput.of("Generate the first 50 prime numbers, plot their distribution, and save a PDF report."))
    .environment(CreateAgentInteractionEnvironment.of("remote"))
    .build();

Interaction result = client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
System.out.println(result.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateAgentInteraction{
            Agent:       interactions.AgentOption("fibonacci-analyst"),
            Input:       interactions.NewInteractionsInput("Generate the first 50 prime numbers, plot their distribution, and save a PDF report."),
            Environment: genai.Ptr(interactions.NewCreateAgentInteractionEnvironment("remote")),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions { ApiVersion = "v1beta" });

var result = (await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "fibonacci-analyst",
    Input = InteractionsInput.CreateStr(
        "Generate the first 50 prime numbers, plot their distribution, and save a PDF report."),
    Environment = "remote",
})).Interaction!;

Console.WriteLine(result.OutputText);
```

REST

```shell
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
-H "Content-Type: application/json" \
-H "x-goog-api-key: $GEMINI_API_KEY" \
-d '{
    "agent": "fibonacci-analyst",
    "environment": "remote",
    "input": "Generate the first 50 prime numbers, plot their distribution, and save a PDF report."
}'
```

## What's next {#whats-next}

-   [Managed Agents Dashboard](/docs/aistudio-agents#managed-agents-dashboard):
    observe multi-turn Interactions, edit Configuration inline, manage and run
    scheduled Triggers, and inspect sandbox files and egress rules in Google AI
    Studio.
- [Antigravity Agent](/docs/antigravity-agent): capabilities, model selection, budget controls, background execution, scheduled triggers, and pricing.
- [Building Managed Agents](/docs/custom-agents): extend Antigravity with your own instructions (`AGENTS.md`), skills (`SKILL.md`), and custom tools.
- [Environments](/docs/agent-environment): file uploads and downloads, environment variables, networking, and environment lifecycle API.
- [Credentials](/docs/agent-credentials): store API keys and OAuth2 tokens as server-managed secrets injected by the egress proxy.
- [Hooks](/docs/agent-hooks): run deterministic `pre_tool_execution` and `post_tool_execution` guardrails and audit scripts.
- [Interactions API](/docs/interactions-overview): the underlying API for models and agents.
