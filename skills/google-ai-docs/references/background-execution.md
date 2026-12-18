> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Background execution

For long-running tasks like deep research, complex reasoning, or multi-step agent executions, connection timeouts can interrupt standard HTTP requests (which typically close after 60 seconds). The [Interactions API](/docs/interactions-overview) provides **background execution** to run these tasks asynchronously.

To let the interaction run until it completes the task on the server, set `"background": true` when creating the interaction. The API immediately returns an interaction ID, which client applications can use to poll for status, stream progress, or reconnect to a disconnected stream.

Background execution is supported for standard Gemini models (such as `gemini-4-carbon`, `gemini-4-neon`, `gemini-helium`, `gemini-4-hydrogen`, and `gemini-3.8-flash`) and Managed Agents (such as `antigravity-preview-09-2026`).

## Create a background interaction {#create-a-background-interaction}

To start a background interaction, set the `background` parameter to `true` when creating the resource.

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Write a guide on space exploration.",
    background=True,
)
print(f"Created background interaction ID: {interaction.id}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const interaction = await client.interactions.create({
    model: "gemini-4-hydrogen",
    input: "Write a guide on space exploration.",
    background: true,
});
console.log(`Created background interaction ID: ${interaction.id}`);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model("gemini-4-hydrogen")
        .input(InteractionsInput.of("Write a guide on space exploration."))
        .background(true)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
System.out.println("Created background interaction ID: " + interaction.id().orElse(""));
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
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:      interactions.Model("gemini-4-hydrogen"),
            Input:      interactions.NewInteractionsInput("Write a guide on space exploration."),
            Background: genai.Ptr(true),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.Interaction.ID != nil {
        fmt.Printf("Created background interaction ID: %s\n", *res.Interaction.ID)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = InteractionsInput.CreateStr("Write a guide on space exploration."),
    Background = true,
});

Console.WriteLine($"Created background interaction ID: {response.Interaction?.Id}");
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Write a guide on space exploration.",
    "background": true
  }'
```

CLI

```bash
gemini-api agent run "Write a guide on space exploration." -m gemini-4-hydrogen \
  --background --stream=false --jq '.id'
```

## How background execution works {#how-background-execution-works}

When you create a background interaction, the task runs asynchronously on the server. The interaction transitions through various execution states:

*   `in_progress`: The server is actively executing the interaction (such as running code or researching).
*   `requires_action`: The interaction has paused and is waiting for client input (such as confirming a tool execution or answering a question).
*   `completed`: The interaction finished successfully and the output is available.
*   `failed`: An error occurred during execution (such as tool failure or rate limits).
*   `cancelled`: A client request stopped the execution.

> **Note:**
>
> For the complete list of interaction states, see the [Interactions API Reference](/api-reference/interactions-api#Resource:Interaction).

### Use cases {#use-cases}

Use background execution for:

*   **Agent executions:** Tasks requiring code execution, web browsing, or sub-agent orchestration (such as `antigravity-preview-09-2026`).
*   **Deep research:** Runs using `deep-research-preview-04-2026` or `deep-research-max-preview-04-2026` which take several minutes.
*   **Long reasoning:** Tasks where extended model thinking steps exceed standard HTTP connection limits.
*   **Long decode (Gemini 4):** Tasks that generate extended completions beyond `65,536` tokens. On `gemini-4-carbon`, `gemini-4-neon`, `gemini-helium`, and `gemini-4-hydrogen`, you can set `max_output_tokens` up to `1,048,576` tokens using [long decode](/docs/long-decode).

> **Note:**
>
> When `background=False` (default), a single foreground hop is capped at 65,536 output tokens for streaming calls and non-streaming calls on `gemini-4-neon`, `gemini-helium`, and `gemini-4-hydrogen` (or 32,768 output tokens for non-streaming calls on `gemini-4-carbon`). To generate beyond 65,536 tokens with `background=False`, use [client-side continuation](/docs/long-decode#client-side-continuation).

### Data retention for background execution {#data-retention}

Background execution (`background=True`) requires `store=True` (the default) so the server can store the interaction while you poll or stream results. Passing `background=True` with `store=False` returns a `400` error.

Stored background interactions follow the standard [Interactions API data storage and retention](/docs/interactions-overview#data-storage-retention) policy:

*   **Paid tier:** Retained for **55 days** (configurable to 7, 14, 28, or 55 days in [Google AI Studio](https://aistudio.google.com/logs)).
*   **Free tier:** Retained for **1 day**.

To remove a background interaction earlier, [delete the interaction](/docs/background-execution#cancellation-and-deletion) after retrieving the result.

### Error handling and rate limits {#error-handling-and-rate-limits}

Creating a background interaction (`background=True`) immediately returns `status: "in_progress"`. Because execution runs on the server, the API surfaces downstream model errors and [rate limits](/docs/rate-limits) **asynchronously** instead of returning an immediate HTTP `429` or `5xx` error on `create`:

*   **Asynchronous `429` and quota enforcement:** Model quota checks—including per-minute (RPM/TPM) and Free Tier daily (RPD) limits—run during background execution. When your project exceeds a quota, `create` can still return HTTP `200` (`in_progress`). The interaction then transitions to `status: "failed"` with `RESOURCE_EXHAUSTED` in `interaction.errors` (or `rate_limit_exceeded`, `quota_exceeded`, or `too_many_requests` on SSE streams).
*   **Inspect `status` and `errors` when polling:** Polling a failed background interaction via `GET /interactions/{id}` returns HTTP `200` with `status: "failed"` and diagnostic entries in `errors`. Check `interaction.status` and `interaction.errors` instead of relying only on HTTP status codes.
*   **Retry strategy:**
    *   For transient backend errors (`UNAVAILABLE`, `DEADLINE_EXCEEDED`, or `INTERNAL` in `interaction.errors`, or `service_unavailable`, `deadline_exceeded`, or `api_error` on SSE streams), start a new background interaction using exponential backoff with jitter. See the [Retry strategy](/docs/troubleshooting#retry-strategy) and [API errors](/docs/api-errors) guides.
    *   For quota errors (`RESOURCE_EXHAUSTED`, or SSE `rate_limit_exceeded`, `quota_exceeded`, or `too_many_requests`), check whether you hit a per-minute or daily limit on the [Rate limits](/docs/rate-limits) page. Retry per-minute limits with backoff; daily (RPD) limits reset at midnight Pacific time and continue failing asynchronously until reset or billing tier upgrade.


## Retrieve results {#retrieve-results}

Obtain background interaction results using either **polling** or **streaming**.

### Polling pattern (non-blocking) {#polling-pattern-non-blocking}

Polling checks the interaction status periodically using non-blocking GET requests until it reaches a terminal state.

Python

```python
import time
from google import genai

client = genai.Client()

interaction = client.interactions.get(id="YOUR_INTERACTION_ID")

while interaction.status == "in_progress":
    time.sleep(5)
    interaction = client.interactions.get(id=interaction.id)

if interaction.status == "completed":
    print(interaction.output_text)
else:
    print(f"Finished with status: {interaction.status}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

let interaction = await client.interactions.get("YOUR_INTERACTION_ID");

while (interaction.status === "in_progress") {
    await new Promise(resolve => setTimeout(resolve, 5000));
    interaction = await client.interactions.get(interaction.id);
}

if (interaction.status === "completed") {
    console.log(interaction.output_text);
} else {
    console.log(`Finished with status: ${interaction.status}`);
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionStatus;
import com.google.genai.gaos.models.operations.GetInteractionByIdRequest;

Client client = new Client();

Interaction interaction =
    client.interactions
        .get(GetInteractionByIdRequest.builder().id("YOUR_INTERACTION_ID").build())
        .interaction()
        .get();

while (InteractionStatus.IN_PROGRESS.equals(interaction.status().orElse(null))) {
  Thread.sleep(5000);
  interaction =
      client.interactions
          .get(GetInteractionByIdRequest.builder().id(interaction.id().get()).build())
          .interaction()
          .get();
}

if (InteractionStatus.COMPLETED.equals(interaction.status().orElse(null))) {
  System.out.println(interaction.outputText().orElse(""));
} else {
  System.out.println(
      "Finished with status: " + interaction.status().map(InteractionStatus::value).orElse(""));
}
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Get(ctx, operations.GetInteractionByIDRequest{
        ID: "YOUR_INTERACTION_ID",
    })
    if err != nil {
        log.Fatal(err)
    }
    interaction := res.Interaction

    for interaction.Status == interactions.InteractionStatusInProgress {
        time.Sleep(5 * time.Second)
        res, err = client.Interactions.Get(ctx, operations.GetInteractionByIDRequest{
            ID: *interaction.ID,
        })
        if err != nil {
            log.Fatal(err)
        }
        interaction = res.Interaction
    }

    if interaction.Status == interactions.InteractionStatusCompleted {
        if interaction.OutputText != nil {
            fmt.Println(*interaction.OutputText)
        }
    } else {
        fmt.Printf("Finished with status: %s\n", interaction.Status)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var interaction = (await client.Interactions.GetAsync("YOUR_INTERACTION_ID")).Interaction!;

while (interaction.Status == InteractionStatus.InProgress)
{
    await Task.Delay(TimeSpan.FromSeconds(5));
    interaction = (await client.Interactions.GetAsync(interaction.Id!)).Interaction!;
}

if (interaction.Status == InteractionStatus.Completed)
{
    Console.WriteLine(interaction.OutputText);
}
else
{
    Console.WriteLine($"Finished with status: {interaction.Status}");
}
```

REST

```bash
curl -X GET "https://generativelanguage.googleapis.com/v1beta/interactions/YOUR_INTERACTION_ID" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20"
```

CLI

```bash
# Exits with code 1 if the interaction is "failed" or "cancelled".
gemini-api agent status YOUR_INTERACTION_ID -o json
```

> **Note:**
>
> `output_text` is an SDK-only convenience property (`outputText()` in Java, `OutputText` in Go and C#) and is not included in raw REST responses. When polling via REST directly, read the `text` content items from one or more trailing `model_output` steps in `steps`.

### Streaming pattern {#streaming-pattern}

If a network interruption disconnects a stream, streaming can resume from the last received event. Each delta contains a unique `event_id` in its payload. Passing this ID as `last_event_id` resumes the stream from that event.

For standard Gemini models, set `stream` to `true` in the create request to receive events from the start of generation. Creating with `stream` set to `true` returns the SSE event stream directly instead of an `Interaction` object; consume that stream and read the interaction ID from the `interaction.created` event if you need to reconnect later with `get` (`GET /interactions/{id}?stream=true`) and `last_event_id`. If you create the interaction without `stream` set to `true`, the API can hold events and deliver them in batches, so a stream opened later can stay idle for several minutes before events arrive.

> **Note:**
>
> Managed-agent streams (such as `antigravity-preview-09-2026`) do not emit `event_id` resume cursors yet, so reconnecting replays from `interaction.created`.

Python

```python
import time
from google import genai

client = genai.Client()
interaction_id = "YOUR_INTERACTION_ID"

def stream_with_reconnect(interaction_id: str):
    last_event_id = None
    while True:
        try:
            # Retrieve the stream. If resuming, pass last_event_id
            stream = client.interactions.get(
                id=interaction_id,
                stream=True,
                last_event_id=last_event_id
            )

            for event in stream:
                # Log event updates and capture event_id if present
                if event.event_id:
                    last_event_id = event.event_id

                if event.event_type == "step.delta" and event.delta.type == "text":
                    print(event.delta.text, end="", flush=True)

                if event.event_type == "interaction.completed":
                    return

        except Exception as e:
            print(f"\n[Connection lost: {e}. Reconnecting in 3s...]")
            time.sleep(3)

stream_with_reconnect(interaction_id)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const interactionId = "YOUR_INTERACTION_ID";

async function streamWithReconnect(id = interactionId) {
    let lastEventId = "";
    while (true) {
        try {
            // Retrieve the stream. If resuming, pass last_event_id in options
            const eventStream = await client.interactions.get(id, {
                stream: true,
                last_event_id: lastEventId
            });

            for await (const event of eventStream) {
                if (event.event_id) {
                    lastEventId = event.event_id;
                }

                if (event.event_type === "step.delta" && event.delta?.type === "text") {
                    process.stdout.write(event.delta.text);
                }

                if (event.event_type === "interaction.completed") {
                    return;
                }
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            console.log(`\n[Connection lost: ${message}. Reconnecting in 3s...]`);
            await new Promise(resolve => setTimeout(resolve, 3000));
        }
    }
}

await streamWithReconnect(interactionId);
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.InteractionCompletedEvent;
import com.google.genai.gaos.models.interactions.InteractionSSEEvent;
import com.google.genai.gaos.models.interactions.InteractionSSEStreamEvent;
import com.google.genai.gaos.models.interactions.StepDelta;
import com.google.genai.gaos.models.interactions.TextDelta;
import com.google.genai.gaos.models.operations.GetInteractionByIdRequest;
import com.google.genai.gaos.utils.EventStream;

Client client = new Client();
String interactionId = "YOUR_INTERACTION_ID";
String lastEventId = null;
boolean completed = false;

while (!completed) {
  try (EventStream<InteractionSSEStreamEvent> stream =
      client.interactions
          .get(
              GetInteractionByIdRequest.builder()
                  .id(interactionId)
                  .stream(true)
                  .lastEventId(lastEventId)
                  .build())
          .events()) {
    for (InteractionSSEStreamEvent streamEvent : stream) {
      InteractionSSEEvent event = streamEvent.data().orElse(null);
      if (event instanceof StepDelta) {
        StepDelta stepDelta = (StepDelta) event;
        if (stepDelta.eventId().isPresent()) {
          lastEventId = stepDelta.eventId().get();
        }
        if (stepDelta.delta().isPresent() && stepDelta.delta().get() instanceof TextDelta) {
          System.out.print(((TextDelta) stepDelta.delta().get()).text().orElse(""));
          System.out.flush();
        }
      } else if (event instanceof InteractionCompletedEvent) {
        completed = true;
        break;
      }
    }
  } catch (Exception e) {
    System.out.println("\n[Connection lost: " + e.getMessage() + ". Reconnecting in 3s...]");
    Thread.sleep(3000);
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
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    interactionID := "YOUR_INTERACTION_ID"
    var lastEventID *string
    completed := false

    for !completed {
        res, err := client.Interactions.Get(ctx, operations.GetInteractionByIDRequest{
            ID:          interactionID,
            Stream:      genai.Ptr(true),
            LastEventID: lastEventID,
        })
        if err != nil {
            fmt.Printf("\n[Connection lost: %v. Reconnecting in 3s...]\n", err)
            time.Sleep(3 * time.Second)
            continue
        }

        stream := res.InteractionSSEStreamEvent
        for stream.Next() {
            event := stream.Value()
            if stepDelta := event.GetDataStepDelta(); stepDelta != nil {
                if stepDelta.EventID != nil {
                    lastEventID = stepDelta.EventID
                }
                if textDelta := stepDelta.GetDeltaText(); textDelta != nil {
                    fmt.Print(textDelta.GetText())
                }
            } else if event.GetDataInteractionCompleted() != nil {
                completed = true
                break
            }
        }
        if err := stream.Err(); err != nil {
            fmt.Printf("\n[Stream error: %v. Reconnecting in 3s...]\n", err)
            _ = stream.Close()
            time.Sleep(3 * time.Second)
            continue
        }
        _ = stream.Close()
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Requests;

var client = new Client();
var interactionId = "YOUR_INTERACTION_ID";
string? lastEventId = null;
var completed = false;

while (!completed)
{
    try
    {
        var response = await client.Interactions.GetAsync(
            interactionId,
            new GetInteractionByIdOptions
            {
                Stream = true,
                LastEventId = lastEventId,
            });

        if (response.InteractionSSEStreamEvent != null)
        {
            await foreach (var sseEvent in response.InteractionSSEStreamEvent)
            {
                var stepDelta = sseEvent.GetDataStepDelta();
                if (stepDelta != null)
                {
                    if (stepDelta.EventId != null)
                    {
                        lastEventId = stepDelta.EventId;
                    }
                    var textDelta = stepDelta.GetDeltaText();
                    if (textDelta != null)
                    {
                        Console.Write(textDelta.Text);
                    }
                }
                else if (sseEvent.GetDataInteractionCompleted() != null)
                {
                    completed = true;
                    break;
                }
            }
        }
    }
    catch (Exception ex)
    {
        Console.WriteLine($"\n[Connection lost: {ex.Message}. Reconnecting in 3s...]");
        await Task.Delay(TimeSpan.FromSeconds(3));
    }
}
```

REST

```bash
curl -N -X GET "https://generativelanguage.googleapis.com/v1beta/interactions/YOUR_INTERACTION_ID?stream=true&last_event_id=YOUR_LAST_EVENT_ID" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20"
```

CLI

```bash
# Add -o json to emit full NDJSON SSE events (including event_id for reconnection).
# Default output prints text deltas only.
gemini-api agent status YOUR_INTERACTION_ID --stream --last-event-id YOUR_LAST_EVENT_ID
```

## Multi-turn conversations {#multi-turn-conversations}

Subsequent interactions can chain to a background conversation using `previous_interaction_id`, subject to these constraints:

1.  **Active executions are blocked:** Chaining a subsequent interaction to one with `in_progress` status returns a `400 Bad Request` error. Wait for the interaction to reach the `completed` state before starting the next one.
2.  **Environment Parameter for Managed Agents:** When chaining interactions for Managed Agents (such as `antigravity-preview-09-2026`), requests must include both `previous_interaction_id` and `environment`.

The following examples show how to chain interactions:

Python

```python
import time
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})
agent_model = "antigravity-preview-09-2026"

# First interaction: Provision sandbox environment and execute first instruction
interaction1 = client.interactions.create(
    agent=agent_model,
    input="Create a folder named project/ and write hello.py inside.",
    environment="remote",
    background=True
)

# Wait for completion
while True:
    check = client.interactions.get(id=interaction1.id)
    if check.status != "in_progress":
        break
    time.sleep(2)

# Second interaction: Chain using previous_interaction_id and environment
interaction2 = client.interactions.create(
    agent=agent_model,
    input="List all files in the project/ directory.",
    previous_interaction_id=interaction1.id,
    environment="remote",
    background=True
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
const agentModel = "antigravity-preview-09-2026";

// First interaction: Provision sandbox environment and execute first instruction
const interaction1 = await client.interactions.create({
    agent: agentModel,
    input: "Create a folder named project/ and write hello.py inside.",
    environment: "remote",
    background: true
});

// Wait for completion
while (true) {
    const check = await client.interactions.get(interaction1.id);
    if (check.status !== "in_progress") {
        break;
    }
    await new Promise(resolve => setTimeout(resolve, 2000));
}

// Second interaction: Chain using previous_interaction_id and environment
const interaction2 = await client.interactions.create({
    agent: agentModel,
    input: "List all files in the project/ directory.",
    previous_interaction_id: interaction1.id,
    environment: "remote",
    background: true
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionStatus;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import com.google.genai.gaos.models.operations.GetInteractionByIdRequest;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();
String agentModel = "antigravity-preview-09-2026";

// First interaction: Provision sandbox environment and execute first instruction
CreateModelInteraction params1 =
    CreateModelInteraction.builder()
        .model(agentModel)
        .input(InteractionsInput.of("Create a folder named project/ and write hello.py inside."))
        .environment(CreateModelInteractionEnvironment.of("remote"))
        .background(true)
        .build();

Interaction interaction1 =
    client.interactions.create(CreateInteractionRequestBody.of(params1)).interaction().get();

// Wait for completion
while (true) {
  Interaction check =
      client.interactions
          .get(GetInteractionByIdRequest.builder().id(interaction1.id().get()).build())
          .interaction()
          .get();
  if (!InteractionStatus.IN_PROGRESS.equals(check.status().orElse(null))) {
    break;
  }
  Thread.sleep(2000);
}

// Second interaction: Chain using previousInteractionId and environment
CreateModelInteraction params2 =
    CreateModelInteraction.builder()
        .model(agentModel)
        .input(InteractionsInput.of("List all files in the project/ directory."))
        .previousInteractionId(interaction1.id().get())
        .environment(CreateModelInteractionEnvironment.of("remote"))
        .background(true)
        .build();

Interaction interaction2 =
    client.interactions.create(CreateInteractionRequestBody.of(params2)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "log"
    "time"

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

    agentModel := interactions.Model("antigravity-preview-09-2026")
    remoteEnv := interactions.NewCreateModelInteractionEnvironment("remote")

    // First interaction: Provision sandbox environment and execute first instruction
    res1, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:       agentModel,
            Input:       interactions.NewInteractionsInput("Create a folder named project/ and write hello.py inside."),
            Environment: &remoteEnv,
            Background:  genai.Ptr(true),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    // Wait for completion
    for {
        check, err := client.Interactions.Get(ctx, operations.GetInteractionByIDRequest{
            ID: *res1.Interaction.ID,
        })
        if err != nil {
            log.Fatal(err)
        }
        if check.Interaction.Status != interactions.InteractionStatusInProgress {
            break
        }
        time.Sleep(2 * time.Second)
    }

    // Second interaction: Chain using PreviousInteractionID and Environment
    _, err = client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:                 agentModel,
            Input:                 interactions.NewInteractionsInput("List all files in the project/ directory."),
            PreviousInteractionID: res1.Interaction.ID,
            Environment:           &remoteEnv,
            Background:            genai.Ptr(true),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions { ApiVersion = "v1beta" });
const string agentModel = "antigravity-preview-09-2026";

// First interaction: Provision sandbox environment and execute first instruction
var interaction1 = (await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = agentModel,
    Input = InteractionsInput.CreateStr("Create a folder named project/ and write hello.py inside."),
    Environment = "remote",
    Background = true,
})).Interaction!;

// Wait for completion
while (true)
{
    var check = (await client.Interactions.GetAsync(interaction1.Id!)).Interaction!;
    if (check.Status != InteractionStatus.InProgress)
    {
        break;
    }
    await Task.Delay(TimeSpan.FromSeconds(2));
}

// Second interaction: Chain using PreviousInteractionId and Environment
var interaction2 = (await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = agentModel,
    Input = InteractionsInput.CreateStr("List all files in the project/ directory."),
    PreviousInteractionId = interaction1.Id,
    Environment = "remote",
    Background = true,
})).Interaction!;
```

REST

```bash
# Chain second interaction (Make sure FIRST_INTERACTION_ID has status 'completed')
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "agent": "antigravity-preview-09-2026",
    "input": "List all files in the project/ directory.",
    "previous_interaction_id": "FIRST_INTERACTION_ID",
    "environment": "remote",
    "background": true
  }'
```

CLI

```bash
FIRST_ID=$(gemini-api agent run "Create a folder named project/ and write hello.py inside." \
  --agent antigravity-preview-09-2026 --body '{"environment": "remote"}' \
  --background --stream=false --jq '.id')
# Wait until gemini-api agent status "$FIRST_ID" --jq '.status' returns "completed"
# (exits with code 1 if the interaction ends in "failed" or "cancelled").
gemini-api agent run "List all files in the project/ directory." \
  --agent antigravity-preview-09-2026 --previous-interaction-id "$FIRST_ID" \
  --body '{"environment": "remote"}' --background --stream=false --jq '.id'
```

## Cancellation and deletion {#cancellation-and-deletion}

Control running executions and manage storage using cancel and delete requests:

*   **Cancel (`POST /interactions/{id}/cancel`):** Stops the running task. The status transitions to `cancelled`. Clean-up actions on the server can cause a slight delay before the status updates in GET requests.
*   **Delete (`DELETE /interactions/{id}`):** Removes the interaction records from the server. Subsequent GET requests return a `404 Not Found` error.

Python

```python
from google import genai

client = genai.Client()

# Cancel a running interaction
client.interactions.cancel(id="YOUR_INTERACTION_ID")

# Delete the interaction record entirely
client.interactions.delete(id="YOUR_INTERACTION_ID")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

// Cancel a running interaction
await client.interactions.cancel("YOUR_INTERACTION_ID");

// Delete the interaction record entirely
await client.interactions.delete("YOUR_INTERACTION_ID");
```

Java

```java
import com.google.genai.Client;

Client client = new Client();

// Cancel a running interaction
client.interactions.cancel("YOUR_INTERACTION_ID");

// Delete the interaction record entirely
client.interactions.delete("YOUR_INTERACTION_ID");
```

Go

```go
package main

import (
    "context"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    // Cancel a running interaction
    _, err = client.Interactions.Cancel(ctx, operations.CancelInteractionByIDRequest{
        ID: "YOUR_INTERACTION_ID",
    })
    if err != nil {
        log.Fatal(err)
    }

    // Delete the interaction record entirely
    _, err = client.Interactions.Delete(ctx, operations.DeleteInteractionRequest{
        ID: "YOUR_INTERACTION_ID",
    })
    if err != nil {
        log.Fatal(err)
    }
}
```

C#

```csharp
using Google.GenAI;

var client = new Client();

// Cancel a running interaction
await client.Interactions.CancelAsync("YOUR_INTERACTION_ID");

// Delete the interaction record entirely
await client.Interactions.DeleteAsync("YOUR_INTERACTION_ID");
```

REST

```bash
# Cancel the interaction
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions/YOUR_INTERACTION_ID/cancel" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20"

# Delete the interaction
curl -X DELETE "https://generativelanguage.googleapis.com/v1beta/interactions/YOUR_INTERACTION_ID" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20"
```

CLI

```bash
gemini-api agent cancel YOUR_INTERACTION_ID
gemini-api agent delete-interaction YOUR_INTERACTION_ID
```

## Next steps {#next-steps}

*   Read the [Interactions API overview](/docs/interactions-overview) to understand session and state management.
*   See the [Streaming interactions](/docs/streaming) guide for details on real-time event updates.
*   Explore the [Managed agents quickstart](/docs/managed-agents-quickstart) to build stateful multi-turn agents.
