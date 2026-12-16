# Persistent reasoning

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Persistent mode gives [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) more time to work on a single task than it would typically spend, even at `max` reasoning effort. It allows Astra to question its assumptions and use what it learns from each attempt to improve the next. Astra can work for up to 24 hours to work on complex tasks, like code migrations or game development, or monitor long running jobs.

Persistent reasoning is in beta in the Responses API. The API may change.

## Using persistent reasoning

When you [create a model response](https://developers.openai.com/api/reference/resources/responses/methods/create), set `reasoning.experimental.persistent.deadline` to `"24h"`, the only supported value. Include the hosted `clock` tool and leave [reasoning effort](#persistent-reasoning-versus-reasoning-effort) unset.

Plan a soccer season

```bash
curl -fsS https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  --json '{
    "model": "gpt-6.3-astra",
    "background": true,
    "input": "Schedule an 11-week soccer season for 12 teams. Each team plays once a week and faces every other team once. Balance home and away games and check for conflicts.",
    "tools": [{ "type": "clock" }],
    "reasoning": { "experimental": { "persistent": { "deadline": "24h" } } }
  }'
```

```typescript
import OpenAI from "openai";

const client = new OpenAI();
let response = await client.responses.create({
  model: "gpt-6.3-astra",
  background: true,
  input:
    "Schedule an 11-week soccer season for 12 teams. Each team plays once a week and faces every other team once. Balance home and away games and check for conflicts.",
  tools: [{ type: "clock" }],
  reasoning: { experimental: { persistent: { deadline: "24h" } } },
});
```

```python
from openai import OpenAI

client = OpenAI()
response = client.responses.create(
    model="gpt-6.3-astra",
    background=True,
    input=(
        "Schedule an 11-week soccer season for 12 teams. Each team plays once a week "
        "and faces every other team once. Balance home and away games and check for conflicts."
    ),
    tools=[{"type": "clock"}],
    reasoning={"experimental": {"persistent": {"deadline": "24h"}}},
)
```

```go
client := openai.NewClient()
ctx := context.Background()
response, err := client.Responses.New(ctx, responses.ResponseNewParams{
	Model:      "gpt-6.3-astra",
	Background: openai.Bool(true),
	Input: responses.ResponseNewParamsInputUnion{
		OfString: openai.String("Schedule an 11-week soccer season for 12 teams. " +
			"Each team plays once a week and faces every other team once. " +
			"Balance home and away games and check for conflicts."),
	},
	Tools: []responses.ToolUnionParam{{OfClock: &responses.ClockToolParam{}}},
	Reasoning: openai.ReasoningParam{
		Experimental: openai.ReasoningExperimentalParam{
			Persistent: openai.ReasoningExperimentalPersistentParam{Deadline: "24h"},
		},
	},
})
if err != nil {
	panic(err)
}
```

```java
import com.openai.models.Reasoning;
import com.openai.models.Reasoning.Experimental.Persistent;
import com.openai.models.responses.*;

var persistent = Persistent.builder().deadline(Persistent.Deadline._24H).build();
var settings = Reasoning.Experimental.builder().persistent(persistent).build();
var params =
    ResponseCreateParams.builder()
        .model("gpt-6.3-astra")
        .background(true)
        .input(
            "Schedule an 11-week soccer season for 12 teams. Each team plays once a week"
                + " and faces every other team once. Balance home and away games and check"
                + " for conflicts.")
        .addTool(ClockTool.builder().build())
        .reasoning(Reasoning.builder().experimental(settings).build())
        .build();

var response = client.responses().create(params);
```

```ruby
require "openai"

client = OpenAI::Client.new
response = client.responses.create(
  model: "gpt-6.3-astra",
  background: true,
  input: "Schedule an 11-week soccer season for 12 teams. Each team plays once a week and faces every other team once. Balance home and away games and check for conflicts.",
  tools: [{ type: :clock }],
  reasoning: { experimental: { persistent: { deadline: "24h" } } }
)
```


## Persistent reasoning versus reasoning effort

You can use a fixed [reasoning effort](https://developers.openai.com/api/docs/guides/reasoning.md) or persistent reasoning, but not both in the same request. High **reasoning efforts** encourage the model to spend more reasoning tokens on a task, such as diagnosing a bug. **Persistent reasoning** lets the model manage its time across repeated attempts to fix the bug and verify the fix before the deadline.

Persistent reasoning is especially useful for tasks where the model can evaluate its own progress, such as refining a design, resolving scheduling conflicts, or testing a solution against each constraint.

The two requests below use the same prompt and run in the background. The first sets `effort` to `"high"`. The second omits `effort`, sets `deadline` to `"24h"`, and adds the `clock` tool.



  

    Fix a leap year calculation

```bash
curl -fsS https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  --json '{
    "model": "gpt-6.3-astra",
    "input": "Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
    "background": true,
    "reasoning": { "effort": "high" }
  }'
```

```typescript
const high = await client.responses.create({
  model: "gpt-6.3-astra",
  input:
    "Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
  background: true,
  reasoning: { effort: "high" },
});
```

```python
high = client.responses.create(
    model="gpt-6.3-astra",
    input="Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
    background=True,
    reasoning={"effort": "high"},
)
```

```go
client := openai.NewClient()
response, err := client.Responses.New(context.Background(), responses.ResponseNewParams{
	Model: "gpt-6.3-astra",
	Input: responses.ResponseNewParamsInputUnion{
		OfString: openai.String("Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024."),
	},
	Background: openai.Bool(true),
	Reasoning:  openai.ReasoningParam{Effort: openai.ReasoningEffortHigh},
})
if err != nil {
	panic(err)
}
fmt.Println(response.ID)
```

```java
var high =
    ResponseCreateParams.builder()
        .model("gpt-6.3-astra")
        .input("Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.")
        .background(true)
        .reasoning(Reasoning.builder().effort(ReasoningEffort.HIGH).build())
        .build();
System.out.println(client.responses().create(high).idOrThrow());
```

```ruby
high = client.responses.create(
  model: "gpt-6.3-astra",
  input: "Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
  background: true,
  reasoning: { effort: :high }
)
```

  

  

    Fix a leap year calculation

```bash
curl -fsS https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  --json '{
    "model": "gpt-6.3-astra",
    "input": "Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
    "background": true,
    "reasoning": { "experimental": { "persistent": { "deadline": "24h" } } },
    "tools": [{ "type": "clock" }]
  }'
```

```typescript
const persistent = await client.responses.create({
  model: "gpt-6.3-astra",
  input:
    "Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
  background: true,
  reasoning: { experimental: { persistent: { deadline: "24h" } } },
  tools: [{ type: "clock" }],
});
```

```python
persistent = client.responses.create(
    model="gpt-6.3-astra",
    input="Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
    background=True,
    reasoning={"experimental": {"persistent": {"deadline": "24h"}}},
    tools=[{"type": "clock"}],
)
```

```go
client := openai.NewClient()
response, err := client.Responses.New(context.Background(), responses.ResponseNewParams{
	Model: "gpt-6.3-astra",
	Input: responses.ResponseNewParamsInputUnion{
		OfString: openai.String("Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024."),
	},
	Background: openai.Bool(true),
	Tools:      []responses.ToolUnionParam{{OfClock: &responses.ClockToolParam{}}},
	Reasoning: openai.ReasoningParam{
		Experimental: openai.ReasoningExperimentalParam{
			Persistent: openai.ReasoningExperimentalPersistentParam{Deadline: "24h"},
		},
	},
})
if err != nil {
	panic(err)
}
fmt.Println(response.ID)
```

```java
var persistent = Persistent.builder().deadline(Persistent.Deadline._24H).build();
var settings = Reasoning.Experimental.builder().persistent(persistent).build();
var request =
    ResponseCreateParams.builder()
        .model("gpt-6.3-astra")
        .input("Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.")
        .background(true)
        .reasoning(Reasoning.builder().experimental(settings).build())
        .addTool(ClockTool.builder().build())
        .build();
System.out.println(client.responses().create(request).idOrThrow());
```

```ruby
persistent = client.responses.create(
  model: "gpt-6.3-astra",
  input: "Fix `year % 4 == 0` to detect leap years. Check 1900, 2000, and 2024.",
  background: true,
  reasoning: { experimental: { persistent: { deadline: "24h" } } },
  tools: [{ type: :clock }]
)
```

  




You can use [background mode](https://developers.openai.com/api/docs/guides/background.md) to run the request asynchronously and retrieve the result later. When using background mode, the request may spend some time in the queue before it gets picked up for inference. This time spent in the queue counts towards the deadline you set when creating the request.

Persistent reasoning can increase token usage and cost. You may want to
  compare output quality and [token
  usage](https://developers.openai.com/api/docs/guides/reasoning.md#controlling-costs) between using a reasoning
  effort setting and using persistent reasoning before making a decision on what
  to use at scale.

## Steer the model while it works

When using the Responses API with [WebSockets](https://developers.openai.com/api/docs/guides/websocket-mode.md), you can use [Mid-turn steering](https://developers.openai.com/api/docs/guides/steering.md) to steer the model as it pursues a goal.

Steering messages that are sent mid-turn don't extend the deadline. If the steering message only arrives once the model finishes its existing turn, your update starts a new turn with a fresh 24-hour window.

To compile this example, use at least [`openai` 7.73.0 for TypeScript](https://github.com/openai/openai-node/releases/tag/v7.73.0), [openai-go v4.6.0](https://github.com/openai/openai-go/releases/tag/v4.6.0), or [openai-java 5.1.0](https://github.com/openai/openai-java/releases/tag/v5.1.0). In Go, import `github.com/openai/openai-go/v4` and `github.com/openai/openai-go/v4/responses`.

Add a scheduling constraint

```typescript
import OpenAI from "openai";
import { ResponsesWS } from "openai/resources/responses/ws";

const ws = new ResponsesWS(new OpenAI());
ws.once("response.created", ({ response }) => {
  ws.send({
    type: "response.steer",
    previous_response_id: response.id,
    input: "Make sure no team plays three consecutive away games.",
  });
});

ws.send({
  type: "response.create",
  model: "gpt-6.3-astra",
  store: false,
  reasoning: { experimental: { persistent: { deadline: "24h" } } },
  tools: [{ type: "clock" }],
  input:
    "Schedule an 11-week soccer season for 12 teams. Each team plays once a week and faces every other team once. Balance home and away games and check for conflicts. End with a brief check of each constraint.",
});
```

```python
from openai import OpenAI

client = OpenAI()
with client.responses.connect() as ws:
    ws.response.create(
        model="gpt-6.3-astra",
        store=False,
        reasoning={"experimental": {"persistent": {"deadline": "24h"}}},
        tools=[{"type": "clock"}],
        input=(
            "Schedule an 11-week soccer season for 12 teams. Each team plays once "
            "a week and faces every other team once. Balance home and away games "
            "and check for conflicts. End with a brief check of each constraint."
        ),
    )
    original_id = None
    for event in ws:
        if event.type == "response.created" and original_id is None:
            original_id = event.response.id
            ws.response.steer(
                previous_response_id=original_id,
                input="Make sure no team plays three consecutive away games.",
            )
        elif event.type == "response.completed" and event.response.id != original_id:
            print(event.response.output_text)
            break
```

```go
client := openai.NewClient()
ctx := context.Background()
conn, err := client.Responses.Connect(ctx, responses.ResponseConnectionOptions{})
if err != nil {
	panic(err)
}
defer conn.Close()

err = conn.Create(ctx, responses.ResponsesClientEventResponseCreateParam{
	Model: "gpt-6.3-astra",
	Store: openai.Bool(false),
	Input: responses.ResponsesClientEventResponseCreateInputUnionParam{
		OfString: openai.String("Schedule an 11-week soccer season for 12 teams. " +
			"Each team plays once a week and faces every other team once. " +
			"Balance home and away games and check for conflicts. " +
			"End with a brief check of each constraint."),
	},
	Tools: []responses.ToolUnionParam{{OfClock: &responses.ClockToolParam{}}},
	Reasoning: openai.ReasoningParam{
		Experimental: openai.ReasoningExperimentalParam{
			Persistent: openai.ReasoningExperimentalPersistentParam{Deadline: "24h"},
		},
	},
})
if err != nil {
	panic(err)
}

var originalID string
for originalID == "" {
	event, err := conn.Recv(ctx)
	if err != nil {
		panic(err)
	}
	switch event.Type {
	case "response.created":
		originalID = event.OfResponsesServerEventResponseWsCreated.Response.ID
	case "response.failed", "error":
		panic(event.Type)
	}
}
err = conn.Send(ctx, responses.ResponsesClientEventParamOfResponseSteer(
	"Make sure no team plays three consecutive away games.", originalID,
))
if err != nil {
	panic(err)
}
```

```java
import com.openai.models.Reasoning;
import com.openai.models.Reasoning.Experimental.Persistent;
import com.openai.models.responses.*;

var persistent = Persistent.builder().deadline(Persistent.Deadline._24H).build();
var settings = Reasoning.Experimental.builder().persistent(persistent).build();
var request =
    ResponsesClientEvent.ResponseCreate.builder()
        .model("gpt-6.3-astra")
        .store(false)
        .reasoning(Reasoning.builder().experimental(settings).build())
        .addTool(ClockTool.builder().build())
        .input(
            "Schedule an 11-week soccer season for 12 teams. Each team plays once a week"
                + " and faces every other team once. Balance home and away games and check"
                + " for conflicts. End with a brief check of each constraint.")
        .build();

var socket = client.responses().connect();

socket.send(ResponsesClientEvent.ofResponseCreate(request));
ResponsesServerEvent event;
do {
  event = socket.receive();
  if (event.isError() || event.isResponseFailed()) {
    throw new IllegalStateException(event.toString());
  }
} while (!event.isResponseCreated());

var originalId = event.asResponseCreated().responseOrThrow().idOrThrow();
var update =
    ResponseSteerEvent.builder()
        .previousResponseId(originalId)
        .input("Make sure no team plays three consecutive away games.")
        .build();
socket.send(ResponsesClientEvent.ofResponseSteer(update));
```

```ruby
require "async"
require "openai"

client = OpenAI::Client.new
Sync do
  client.responses.connect(request_options: { timeout: 10 }) do |ws|
    ws.response.create(
      model: "gpt-6.3-astra",
      store: false,
      input: "Schedule an 11-week soccer season for 12 teams. Each team plays once a week and faces every other team once. Balance home and away games and check for conflicts. End with a brief check of each constraint.",
      tools: [{ type: :clock }],
      reasoning: { experimental: { persistent: { deadline: "24h" } } }
    )

    original_id = ""
    loop do
      event = ws.receive
      raise "Connection closed before the updated response finished" unless event

      case event
      when OpenAI::Responses::ResponseCreatedEvent
        next unless original_id.empty?

        original_id = event.response.id
        ws.send_event(
          type: "response.steer",
          previous_response_id: original_id,
          input: "Make sure no team plays three consecutive away games."
        )
      when OpenAI::Responses::ResponseCompletedEvent
        next if event.response.id == original_id

        puts(event.response.output_text)
        break

      end
    end
  end
end
```


The API sends `response.steer.accepted` when it queues your update. Keep listening for the next `response.created` event, which gives you the new response ID. [Learn more about mid-turn steering](https://developers.openai.com/api/docs/guides/steering.md).

## Read timing items

The API returns the absolute UTC cutoff in a `reasoning_deadline` item. Each `current_time_reminder` shows the current time. When the model checks the hosted clock, the API returns a `clock_call` and a `clock_call_output` with the same `call_id`. You don't need to send a tool result for the clock.

In this response excerpt, the turn starts at 14:00 UTC on December 7. When the model checks the time at 14:20, it has 23 hours and 40 minutes left.

```json
{
  "output": [
    {
      "type": "reasoning_deadline",
      "id": "rd_1",
      "deadline": "2026-12-08T14:00:00Z",
      "reason": "activated"
    },
    {
      "type": "current_time_reminder",
      "id": "ctr_1",
      "current_time": "2026-12-07T14:00:00Z"
    },
    {
      "type": "clock_call",
      "id": "cc_1",
      "call_id": "call_1"
    },
    {
      "type": "clock_call_output",
      "id": "cco_1",
      "call_id": "call_1",
      "output": "2026-12-07T14:20:00Z"
    }
  ]
}
```

## Manage a deadline across requests

To retain the deadline across requests, you should repeat the original `reasoning` settings and `tools`, including `clock`, on each continuation. How you supply the history depends on your preferred integration path:

- **Stored response.** Set `previous_response_id` to the last response's `id`. Send only new input, such as a `function_call_output` with the matching `call_id`. Repeat any top-level `instructions` you still need. See [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state.md#passing-context-from-the-previous-response) for which context carries forward and how prior input tokens are billed.
- **Stateless HTTP.** Set `store: false` and add `reasoning.encrypted_content` to `include` from the first request. Wait for each response to finish, including in background mode. Append every item in `response.output` to the previous input in order, then append the new input. Preserve timing items, encrypted reasoning, assistant `phase` values, and tool calls and results.
- **WebSocket.** With `store: false`, you can still use the latest ID on the active connection for that stream. Keep the same replayable history as for stateless HTTP. If you reconnect or get `previous_response_not_found`, omit `previous_response_id` and [replay the history](https://developers.openai.com/api/docs/guides/websocket-mode.md#reconnect-and-recover).

For an authenticated remote MCP server, send a current access token in the MCP tool's [`authorization` field](https://developers.openai.com/api/docs/guides/tools-connectors-mcp.md#authentication) on every new Responses request, including requests that use `previous_response_id`. The API does not store this field. A reasoning deadline does not extend the token's lifetime.

Your app can crash after a function changes an external system but before saving the result. For sensitive actions, [verify that approval covers the current arguments](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals.md#protect-data-across-workflow-steps). Before running the function, record the operation and its `call_id` in durable storage. Save the result there when the function completes.

On recovery, reuse the saved result as a `function_call_output` with the same `call_id`. If the function might have succeeded but no result was saved, check the outcome in the external system before retrying. Avoid repeating completed external changes when you replay history.

In each response, look for a `reasoning_deadline` item in the `output` array. Compare `deadline` with the previous UTC cutoff and use the table below to interpret `reason`. If there's no new item, the previous deadline still applies.

| Event                                                                      | Deadline                 | Reason       |
| -------------------------------------------------------------------------- | ------------------------ | ------------ |
| You enable persistent reasoning.                                           | Starts a 24-hour window  | `activated`  |
| A user starts a new turn after the model's final answer.                   | Renews for 24 hours      | `turn_start` |
| You explicitly set persistent reasoning again with `configuration_update`. | Renews for 24 hours      | `updated`    |
| You return a tool result or add instructions while the model is working.   | Keeps the current cutoff | No new item  |
| The model resumes after context compaction.                                | Keeps the current cutoff | `activated`  |

After compaction, the API can return `activated` again with the same `deadline`. The model doesn't get another 24 hours.

### Renew a deadline before the model finishes

To renew the deadline for 24 hours during the current turn, append this item to `input` after the tool result. Keep the original tools, including `clock`.

```json
{
  "type": "configuration_update",
  "reasoning": { "experimental": { "persistent": { "deadline": "24h" } } }
}
```

The API returns a `reasoning_deadline` item with the new `deadline` and `reason` set to `"updated"`.

## Handle an expired deadline

Time spent waiting for tools counts toward the deadline. A step already in progress can finish after the cutoff. If time runs out before the model starts its next step, the response has a `status` of `incomplete`. In the response's `incomplete_details` object, the `reason` is `reasoning_deadline_exceeded`. If you're streaming, listen for `response.incomplete`.

If the model calls a tool in your app at hour 23 and you return the result at hour 25, the API rejects the request with HTTP 400. Setting `"24h"` again in the request's top-level reasoning settings doesn't renew the deadline. To continue the unfinished turn, send the tool result followed by the [`configuration_update` item](#renew-a-deadline-before-the-model-finishes) in the same `input` array.

Your client and proxy can time out sooner. For long requests, consider [background mode](https://developers.openai.com/api/docs/guides/background.md) so you can poll for the result.

## Limitations

Persistent reasoning is not supported with the Conversations API, the `truncation` parameter in the Responses API, or with multi-agent in the Responses API.