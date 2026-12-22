# Run and continue sessions

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

A session holds the agent's configuration, conversation, and saved work. Create one session per chat or thread. Different chats can use the same [saved agent](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#reuse-an-agent-across-sessions) and still have separate conversations.

## Handle a chat message

Look up the chat in your application after checking the user's access. Use the session ID stored with that chat to decide what to send.

| Chat state              | What your application sends                                          | What happens                                                                                     |
| ----------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| New chat                | Create a session with `input` set to “What plan is customer 123 on?” | The agent starts the first turn. Save `session.id` from `agent.session.created` with the chat.   |
| Same chat, idle session | Send “How many seats does that include?” to the saved session ID.    | A new turn can use the previous question, tool result, and answer.                               |
| Same chat, active turn  | Send “Only count paid seats” to the same session.                    | The message steers the current turn. Queue it in your app instead if it needs a separate answer. |

For text chat, pass the new message as a string to the session helper in your SDK. The SDK builds the input event. If you build events yourself, put the user's words in `input_text.text`. Leave out the transcript, routing IDs, and serialized chat record. Use [content parts](#send-an-image) for messages that include images.

The [quickstart](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md) shows both turns in one program. To look up notes or messages from other sessions, see [memory and history stores](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history.md).




## Sessions and turns

A turn is one cycle of work within a session. Turns run asynchronously. Your application can follow progress through streaming or receive session state changes through [webhooks](https://developers.openai.com/api/docs/guides/agents-api/sessions/webhooks.md).

Use [scheduled automations](https://developers.openai.com/api/docs/guides/agents-api/sessions/automations.md) to start work at a future time or on a recurring schedule. An automation can create a new session for each run or continue an existing conversation.




## Start work

Create a session with an agent configuration and initial `input`. Set `stream` to `true` to receive events from the first turn in the same request.

With your [API key and SDK configured](https://developers.openai.com/api/docs/guides/agents-api/quickstart.md#prerequisites), run this example to create and run a script. OpenAI manages its environment:

Create a session and stream its first turn

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const events = await client.beta.agents.sessions.create({
  agent: {
    model: "gpt-6.3-astra",
    instructions: "Write clean code, run it, and report the actual output.",
  },
  environment: { type: "openai_hosted" },
  input:
    "Create tree.py, a Python script that prints a readable tree of the files in the current directory. Run it and show me the output.",
  stream: true,
});
events.withResultCollection();
try {
  for await (const event of events) {
    console.log(JSON.stringify(event));
  }
  const result = await events.finalResult();
  console.log(result.output_text);
  console.log("Session:", result.session_id);
} finally {
  events.controller.abort();
}
```

```python
from openai import OpenAI

with OpenAI() as client:
    with client.beta.agents.sessions.create(
        agent={
            "model": "gpt-6.3-astra",
            "instructions": "Write clean code, run it, and report the actual output.",
        },
        environment={"type": "openai_hosted"},
        input="Create tree.py, a Python script that prints a readable tree of the files in the current directory. Run it and show me the output.",
        stream=True,
    ).with_result_collection() as stream:
        for event in stream:
            print(event.to_json(indent=None), flush=True)
        result = stream.get_final_result()
    print(result.output_text)
    session_id = result.session_id
```

```go
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
events := client.Beta.Agents.Sessions.NewStreaming(ctx, openai.BetaAgentSessionNewParams{
	Agent: openai.BetaAgentSessionNewParamsAgent{
		Model:        openai.String("gpt-6.3-astra"),
		Instructions: openai.String("Write clean code, run it, and report the actual output."),
	},
	Environment: openai.EnvironmentParamUnion{OfParamOpenAIHosted: &openai.EnvironmentParamOpenAIHosted{}},
	Input: openai.BetaAgentSessionNewParamsInputUnion{
		OfString: openai.String("Create tree.py, a Python script that prints a readable tree of the files in the current directory. Run it and show me the output."),
	},
})
defer events.Close()
openai.BetaAgentSessionWithResultCollection(events)
if events.Err() != nil {
	panic(events.Err())
}
for events.Next() {
	event := events.Current()
	fmt.Println(event.RawJSON())
}
result, err := openai.BetaAgentSessionFinalResult(events)
if err != nil {
	panic(err)
}
fmt.Println(result.OutputText())
sessionID := result.SessionID()
fmt.Println("Session:", sessionID)
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.ObjectMappers;
import com.openai.core.http.StreamResponse;
import com.openai.models.beta.agents.AgentSessionEvent;
import com.openai.models.beta.agents.EnvironmentParam;
import com.openai.models.beta.agents.sessions.SessionCreateParams;
import com.openai.services.beta.agents.AgentTurnResults;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var json = ObjectMappers.jsonMapper();
try (StreamResponse<AgentSessionEvent> events =
    client
        .beta()
        .agents()
        .sessions()
        .createStreaming(
            SessionCreateParams.builder()
                .agent(
                    SessionCreateParams.Agent.builder()
                        .model("gpt-6.3-astra")
                        .instructions("Write clean code, run it, and report the actual output.")
                        .build())
                .environment(EnvironmentParam.OpenAIHosted.builder().build())
                .input(
                    "Create tree.py, a Python script that prints a readable tree of the files"
                        + " in the current directory. Run it and show me the output.")
                .build())) {
  AgentTurnResults.withResultCollection(events);
  var iterator = events.stream().iterator();
  while (iterator.hasNext()) {
    var event = iterator.next();
    System.out.println(json.writeValueAsString(event));
  }
  var result = AgentTurnResults.getFinalResult(events);
  System.out.println(result.outputText());
  String sessionId = result.sessionId();
  System.out.println(sessionId);
}
```

```ruby
require "openai"
require "json"

client = OpenAI::Client.new
events = client.beta.agents.sessions.create_streaming(
  agent: {
    model: "gpt-6.3-astra",
    instructions: "Write clean code, run it, and report the actual output."
  },
  environment: { type: "openai_hosted" },
  input: "Create tree.py, a Python script that prints a readable tree of the files in the current directory. Run it and show me the output."
)
begin
  events.with_result_collection
  events.each do |event|
    puts JSON.generate(event.to_h)
  end
  result = events.get_final_result
  puts result.output_text
  session_id = result.session_id
  puts "Session: #{session_id}"
ensure
  events.close
end
```

```bash
curl --no-buffer --fail-with-body https://api.openai.com/v1/agents/sessions \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": {
      "model": "gpt-6.3-astra",
      "instructions": "Write clean code, run it, and report the actual output."
    },
    "environment": { "type": "openai_hosted" },
    "input": "Create tree.py, a Python script that prints a readable tree of the files in the current directory. Run it and show me the output.",
    "stream": true
  }'
```


Store the `session_id` with your application's conversation state. Use it to send follow-up messages and retrieve saved work for that conversation.

To enable automatic action review, set `review` to `"auto_review"` when creating an eligible session in a project with automatic review enabled. You can change the setting when the main task is idle and input submission has settled. See [Automatic review](https://developers.openai.com/api/docs/guides/agents-api/sessions/approvals.md) for the review modes, environment prerequisites, and approval behavior.

See [Configuring Agents](https://developers.openai.com/api/docs/guides/agents-api/configuration.md) for reusable agent settings and [Architecture](https://developers.openai.com/api/docs/guides/agents-api/architecture.md) for environment choices. Sessions with `environment.type: "none"` require initial input. The [Create session reference](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/create) lists the request fields.

If the session uses Files API attachments, file checks can return HTTP 429 with
`files_api_rate_limit_exceeded`. See [Files API rate limits](https://developers.openai.com/api/docs/guides/agents-api/errors.md#files-api-rate-limits)
for recovery steps.

### Recover a session after a timeout

Retrying session creation can create another session and run the initial input again. The API supports `Idempotency-Key` for [messages in an existing session](#continue-or-steer-the-work). For session creation, neither an explicit header nor `idempotencyKey` in the Node SDK guarantees a single session. If duplicate work would be costly, check your client's automatic retry settings. In the Node SDK, set `maxRetries` to `0` on the create request to handle retries yourself.

1. Include a unique application request ID in `metadata` when you create the session.
2. Save the session ID as soon as you receive it. When streaming, read `session.id` from `agent.session.created`.
3. If you lose the response before saving the ID, [list sessions](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/methods/list) with a [metadata filter](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage.md#find-sessions). New sessions can take time to appear. Check every match and its saved work before retrying.

### Send an image

For a model that accepts images, pass an array of messages as `input`. Set the message's `role` to `user` and include both parts in its `content` array. Follow-up messages accept the same parts.

| `type`        | Field       | Value                              |
| ------------- | ----------- | ---------------------------------- |
| `input_image` | `image_url` | The image URL or a base64 data URL |
| `input_text`  | `text`      | Your question about the image      |

### Input size

The agent runtime accepts requests up to 4 MiB (4,194,304 bytes). Keep the combined size of your `input` and output schema (`agent.text.format.schema`) below this limit. Leave some space for metadata added by the Agents API. Files uploaded to the environment follow separate [file limits](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md#file-limits).




## Follow progress and handle outcomes

Events report output and changes as the agent works. Check how each turn ended. An idle session alone does not mean the turn succeeded.

Look for `agent.session.turn.completed`, `agent.session.turn.failed`, or `agent.session.turn.cancelled`. Inspect the agent's output too: a completed turn does not guarantee every tool succeeded.

[Set an outcome](https://developers.openai.com/api/docs/guides/agents-api/sessions/outcomes.md) to have a separate evaluator check the main agent's work and request revisions automatically.

If the session needs a function result or an environment connection, retrieve it and inspect `required_actions`. Your code must [handle the function call](https://developers.openai.com/api/docs/guides/agents-api/tools/functions.md) or [connect the environment](https://developers.openai.com/api/docs/guides/agents-api/environments/self-hosted.md) so work can continue.

Save the session and turn IDs from the terminal event. Token counts can still be missing when the turn ends. [Retrieve and save usage](https://developers.openai.com/api/docs/guides/agents-api/observability.md#save-usage-before-deleting-a-session) before deleting the session.

See [Events and Items](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md) for event types and payloads.

### Plan for latency and limits

- Check [rate limits](https://developers.openai.com/api/docs/guides/rate-limits.md) for your project and model. One turn can make more than one model request. Record when your client opens the stream, sends input, receives the first turn event, and sees the first output. Use [traces](https://developers.openai.com/api/docs/guides/agents-api/tracing.md#timing-and-status) to inspect model and tool time within the turn.
- A session runs one root turn at a time. With delegation enabled, the [subagent concurrency limit](https://developers.openai.com/api/docs/guides/agents-api/multi-agent.md#concurrency-settings) defaults to six per coordinator.
- The harness compacts conversation history as context fills. Compaction pauses generation. The API doesn't expose a setting for the token threshold. Keep any state your application needs outside the model context.






## Continue or steer the work

Send another `agent.session.input.message` to the same session. If the agent is working, the message steers the active turn. If the session is idle, it starts a new turn with the existing conversation. To give a new session access to earlier notes or messages, [reuse memory and history across sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/memory-and-history.md).

The same [input size limit](#input-size) applies to follow-up messages.

Saved-agent updates apply only to new sessions. To change the model, reasoning effort, or service tier for later turns in this session, [update its settings](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#update-settings-for-an-existing-session).

Submitting input doesn't return a turn ID, and the live stream doesn't replay missed events. Open the session's [event stream](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/events/methods/stream) before sending input. For a new root turn, record `turn_id` from `agent.session.turn.created` where `turn.subagent_id` is `null`.

If each message needs its own turn, use one writer per session. Queue messages in your application and wait for the previous turn to end and the session to return to `idle` before sending the next message. Checking status alone can't prevent another writer from starting a turn.

Create one idempotency key for each logical message submission. Save it with the message before sending input. Use the saved key when submitting the message:

Send a follow-up message

```typescript
// Reuse the same submission key when retrying this message.
async function sendMessage(
  client: OpenAI,
  sessionId: string,
  text: string,
  submissionKey: string
) {
  await client.beta.agents.sessions.events.create(sessionId, {
    "Idempotency-Key": submissionKey,
    events: [
      {
        type: "agent.session.input.message",
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text,
              },
            ],
          },
        ],
      },
    ],
  });
}
```

```python
from uuid import uuid4


# Reuse the same submission key when retrying this message.
def send_message(
    client: OpenAI, session_id: str, text: str, submission_key: str
) -> None:
    client.beta.agents.sessions.events.create(
        session_id,
        idempotency_key=submission_key,
        events=[
            {
                "type": "agent.session.input.message",
                "input": [
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "input_text",
                                "text": text,
                            }
                        ],
                    }
                ],
            }
        ],
    )


submission_key = str(uuid4())
# Save this key with the message before submitting it.
```

```go
// Reuse the same submission key when retrying this message.
func sendMessage(ctx context.Context, client *openai.Client, sessionID, text, submissionKey string) error {
	return client.Beta.Agents.Sessions.Events.New(ctx,
		sessionID,
		openai.BetaAgentSessionEventNewParams{
			IdempotencyKey: openai.String(submissionKey),
			Events: []openai.AgentSessionInputParamUnion{
				{
					OfParamAgentSessionInputMessage: &openai.AgentSessionInputParamAgentSessionInputMessage{
						Input: []openai.AgentSessionInputMessageParam{
							{
								Content: []openai.InputContentParamUnion{
									{
										OfParamInputText: &openai.InputContentParamInputText{Text: text},
									},
								},
							},
						},
					},
				},
			},
		})
}
```

```java
// Reuse the same submission key when retrying this message.
public static void sendMessage(
    OpenAIClient client, String sessionId, String text, String submissionKey) {
  client
      .beta()
      .agents()
      .sessions()
      .events()
      .create(
          EventCreateParams.builder()
              .sessionId(sessionId)
              .idempotencyKey(submissionKey)
              .addEvent(
                  AgentSessionInputParam.AgentSessionInputMessage.builder()
                      .addInput(
                          AgentSessionInputMessageParam.builder()
                              .addInputTextContent(text)
                              .build())
                      .build())
              .build());
}
```

```ruby
# Reuse the same submission key when retrying this message.
def send_message(client, session_id, text, submission_key)
  client.beta.agents.sessions.events.create(
    session_id,
    idempotency_key: submission_key,
    events: [
      {
        type: "agent.session.input.message",
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: text
              }
            ]
          }
        ]
      }
    ]
  )
end
```

```bash
curl \
  "https://api.openai.com/v1/agents/sessions/$session_id/events" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Idempotency-Key: $submission_key" \
  -H "Content-Type: application/json" \
  -d '{
    "events": [
      {
        "type": "agent.session.input.message",
        "input": [
          {
            "role": "user",
            "content": [
              {
                "type": "input_text",
                "text": "List the files in the current directory."
              }
            ]
          }
        ]
      }
    ]
  }'
```


Send the key in the `Idempotency-Key` header. Within the 24-hour replay window, retry with the same key, session ID, and message to recover the original outcome when available. If the outcome is unclear, inspect the session history before submitting again. Generate a new key for each distinct submission, even when the message text is identical.

For a combined send-and-stream example, see [Events and Items](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#send-and-stream-a-task).






## Retrieve saved work

Events show live progress. Items are the saved messages and tool calls, including completed responses. Retrieve them to display previous work or inspect results after a turn ends:

Retrieve session items

```typescript
// Pass your saved session ID to this helper.
async function listItems(client: OpenAI, sessionId: string) {
  return client.beta.agents.sessions.items.list(sessionId, {
    order: "asc",
    limit: 100,
  });
}
```

```python
# Pass your saved session ID to this helper.
def list_items(client: OpenAI, session_id: str):
    return client.beta.agents.sessions.items.list(session_id, order="asc", limit=100)
```

```go
// Pass your saved session ID to this helper.
func listItems(ctx context.Context, client *openai.Client, sessionID string) (*pagination.CursorPage[openai.AgentSessionItemUnion], error) {
	return client.Beta.Agents.Sessions.Items.List(ctx,
		sessionID,
		openai.BetaAgentSessionItemListParams{
			Order: "asc",
			Limit: openai.Int(100),
		})
}
```

```java
// Pass your saved session ID to this helper.
public static ItemListPage listItems(OpenAIClient client, String sessionId) {
  return client
      .beta()
      .agents()
      .sessions()
      .items()
      .list(
          ItemListParams.builder()
              .sessionId(sessionId)
              .order(ItemListParams.Order.of("asc"))
              .limit(100L)
              .build());
}
```

```ruby
# Pass your saved session ID to this helper.
def list_items(client, session_id)
  client.beta.agents.sessions.items.list(
    session_id,
    order: "asc",
    limit: 100
  )
end
```

```bash
curl \
  "https://api.openai.com/v1/agents/sessions/$session_id/items?order=asc&limit=100" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```


See [Managing sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage.md) to inspect session state and turn outcomes. Retrieve files through [Files and artifacts](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md).




Streams do not replay missed events. After a disconnect, retrieve the session and its saved items to recover the work. See [Recover a disconnected stream](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#how-to-recover-a-disconnected-stream) for the reconnection procedure.

## Cancel an active turn

Cancel the current turn when you want the agent to stop. The session and its previous work remain available:

Cancel the active turn

```typescript
// Pass your saved session ID to this helper.
async function cancelTurn(client: OpenAI, sessionId: string) {
  await client.beta.agents.sessions.events.create(sessionId, {
    events: [{ type: "agent.session.input.cancel" }],
  });
}
```

```python
# Pass your saved session ID to this helper.
def cancel_turn(client: OpenAI, session_id: str) -> None:
    client.beta.agents.sessions.events.create(
        session_id, events=[{"type": "agent.session.input.cancel"}]
    )
```

```go
// Pass your saved session ID to this helper.
func cancelTurn(ctx context.Context, client *openai.Client, sessionID string) error {
	return client.Beta.Agents.Sessions.Events.New(ctx,
		sessionID,
		openai.BetaAgentSessionEventNewParams{
			Events: []openai.AgentSessionInputParamUnion{
				{OfParamAgentSessionInputCancel: &openai.AgentSessionInputParamAgentSessionInputCancel{}},
			},
		})
}
```

```java
// Pass your saved session ID to this helper.
public static void cancelTurn(OpenAIClient client, String sessionId) {
  client
      .beta()
      .agents()
      .sessions()
      .events()
      .create(
          EventCreateParams.builder()
              .sessionId(sessionId)
              .addEventAgentSessionInputCancel()
              .build());
}
```

```ruby
# Pass your saved session ID to this helper.
def cancel_turn(client, session_id)
  client.beta.agents.sessions.events.create(
    session_id,
    events: [{ type: "agent.session.input.cancel" }]
  )
end
```

```bash
curl "https://api.openai.com/v1/agents/sessions/$session_id/events" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"type":"agent.session.input.cancel"}]}'
```