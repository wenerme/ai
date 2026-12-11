# Observability and usage

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Track live agent activity, inspect completed work, and review detailed turn traces:

1. You can view the session logs in the Platform dashboard.
2. You can follow the session through its events and saved history.
3. You can inspect turns and identify delegated command execution.
4. You can inspect recorded token usage for root-agent and subagent turns.

## View the session in the dashboard

Go to [platform.openai.com/logs?api=agents](https://platform.openai.com/logs?api=agents) and open the **Agents** tab.

Search for a session by ID to inspect its turns, tool calls, and subagents.

Use the [Tracing guide](https://developers.openai.com/api/docs/guides/agents-api/tracing.md) to inspect recorded model responses, tool calls, and subagent activity in the dashboard, or [export session traces](https://developers.openai.com/api/docs/guides/agents-api/tracing.md#export-session-traces) as OTLP JSON through the public API.

## Follow events and inspect session history

Every session exposes an event stream that shows what the agent is doing in real time. Set `OPENAI_API_KEY` and replace the illustrative session ID in these examples with your saved session ID:

Follow live session events

```typescript
// Replace the illustrative IDs and URLs below with your own resource values.
import OpenAI from "openai";

const client = new OpenAI();
const events = await client.beta.agents.sessions.events.stream("sess_123");
try {
  for await (const event of events) {
    if (
      [
        "agent.session.turn.failed",
        "agent.session.turn.cancelled",
        "agent.session.failed",
        "agent.session.environment.failed",
        "error",
      ].includes(event.type)
    ) {
      throw new Error(`Agent lifecycle failure: ${event.type}`);
    }
    console.log(JSON.stringify(event));
  }
} finally {
  events.controller.abort();
}
```

```python
# Replace the illustrative IDs and URLs below with your own resource values.
from openai import OpenAI

client = OpenAI()
session_id = "sess_123"
with client.beta.agents.sessions.events.stream(session_id) as events:
    for event in events:
        if event.type in {
            "agent.session.turn.failed",
            "agent.session.turn.cancelled",
            "agent.session.failed",
            "agent.session.environment.failed",
            "error",
        }:
            raise RuntimeError(f"Agent lifecycle failure: {event.type}")
        print(event.to_json(indent=None))
```

```go
// Replace the illustrative IDs and URLs below with your own resource values.
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
events := client.Beta.Agents.Sessions.Events.StreamStreaming(ctx, "sess_123")
defer events.Close()
if events.Err() != nil {
	panic(events.Err())
}
for events.Next() {
	event := events.Current()
	switch event.Type {
	case "agent.session.turn.failed", "agent.session.turn.cancelled", "agent.session.failed", "agent.session.environment.failed", "error":
		panic(event.RawJSON())
	}
	fmt.Println(event.RawJSON())
}
if err := events.Err(); err != nil {
	panic(err)
}
```

```java
// Replace the illustrative IDs and URLs below with your own resource values.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.ObjectMappers;
import com.openai.core.http.StreamResponse;
import com.openai.models.beta.agents.AgentSessionEvent;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var json = ObjectMappers.jsonMapper();
try (StreamResponse<AgentSessionEvent> events =
    client.beta().agents().sessions().events().streamStreaming("sess_123")) {
  var iterator = events.stream().iterator();
  while (iterator.hasNext()) {
    var event = iterator.next();
    if (event.turnFailed().isPresent()
        || event.turnCancelled().isPresent()
        || event.failed().isPresent()
        || event.environmentFailed().isPresent()
        || event.error().isPresent()) {
      throw new IllegalStateException("Agent failed: " + event);
    }
    System.out.println(json.writeValueAsString(event));
  }
}
```

```ruby
# Replace the illustrative IDs and URLs below with your own resource values.
require "openai"
require "json"

client = OpenAI::Client.new
events = client.beta.agents.sessions.events.stream_streaming("sess_123")
begin
  events.each do |event|
    case event.type.to_s
    when "agent.session.turn.failed", "agent.session.turn.cancelled", "agent.session.failed", "agent.session.environment.failed", "error"
      raise "Agent failed: #{event.to_h}"
    end
    puts JSON.generate(event.to_h)
  end
ensure
  events.close
end
```

```bash
curl -N \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Accept: text/event-stream" \
  "https://api.openai.com/v1/agents/sessions/sess_123/events?stream=true"
```


The stream stays open across idle events so you don't miss queued work. Press **Ctrl+C** to stop watching.

As the session runs, you’ll see events such as:

```text
agent.session.environment.connected
agent.session.turn.created
agent.session.turn.in_progress
agent.session.turn.item.added
agent.session.turn.output_text.delta
agent.session.turn.completed
agent.session.idle
```

To inspect work that has already happened, retrieve the session’s saved items:

Inspect saved session items

```typescript
// Replace the illustrative IDs and URLs below with your own resource values.
import OpenAI from "openai";
const client = new OpenAI();

const sessionId = "sess_123";
const items = await client.beta.agents.sessions.items.list(sessionId, {
  order: "asc",
  limit: 100,
});
console.log(items.data);
```

```python
# Replace the illustrative IDs and URLs below with your own resource values.
from openai import OpenAI

client = OpenAI()

session_id = "sess_123"
items = client.beta.agents.sessions.items.list(session_id, order="asc", limit=100)
print(items.to_json())
```

```go
// Replace the illustrative IDs and URLs below with your own resource values.
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
result, err := client.Beta.Agents.Sessions.Items.List(ctx,
	"sess_123",
	openai.BetaAgentSessionItemListParams{
		Order: "asc",
		Limit: openai.Int(100),
	})
if err != nil {
	panic(err)
}
fmt.Println(result.Data)
```

```java
// Replace the illustrative IDs and URLs below with your own resource values.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.sessions.items.ItemListParams;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var result =
    client
        .beta()
        .agents()
        .sessions()
        .items()
        .list(
            ItemListParams.builder()
                .sessionId("sess_123")
                .order(ItemListParams.Order.of("asc"))
                .limit(100L)
                .build());
System.out.println(result.items());
```

```ruby
# Replace the illustrative IDs and URLs below with your own resource values.
require "openai"

client = OpenAI::Client.new
result = client.beta.agents.sessions.items.list(
  "sess_123",
  order: "asc",
  limit: 100
)
puts result.data
```

```bash
curl \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  "https://api.openai.com/v1/agents/sessions/sess_123/items?order=asc&limit=100"
```


## Inspect turns and identify delegated commands

Session turns are available through the public API. Use the `turn_id` from a command item with your saved session ID. The Go example searches root-agent and subagent turns with native SDK pagination, then retrieves the matching turn from its owning agent. Replace the illustrative IDs with IDs from your session. The cURL example requires `jq`:

Identify delegated command execution

```typescript
// Replace the illustrative session and turn IDs with values from your command item.
import OpenAI from "openai";
const client = new OpenAI();

async function findTurn(sessionId: string, turnId: string) {
  for await (const turn of client.beta.agents.sessions.turns.list(sessionId, {
    limit: 100,
  })) {
    if (turn.id === turnId) {
      return client.beta.agents.sessions.turns.retrieve(turnId, {
        session_id: sessionId,
      });
    }
  }
  for await (const subagent of client.beta.agents.sessions.subagents.list(
    sessionId,
    { limit: 100 }
  )) {
    for await (const turn of client.beta.agents.sessions.subagents.turns.list(
      subagent.id,
      { session_id: sessionId, limit: 100 }
    )) {
      if (turn.id === turnId) {
        return client.beta.agents.sessions.subagents.turns.retrieve(turnId, {
          session_id: sessionId,
          subagent_id: subagent.id,
        });
      }
    }
  }
  throw new Error(`Turn ${turnId} not found in session ${sessionId}`);
}

const turn = await findTurn("sess_123", "turn_123");
console.log(turn.subagent_id || "main agent");
```

```python
# Replace the illustrative IDs and URLs below with your own resource values.
from openai import OpenAI


def find_turn(client, session_id, turn_id):
    # Native SDK pagination searches every page for the owning agent.
    for turn in client.beta.agents.sessions.turns.list(session_id, limit=100):
        if turn.id == turn_id:
            return client.beta.agents.sessions.turns.retrieve(
                turn_id, session_id=session_id
            )

    for subagent in client.beta.agents.sessions.subagents.list(session_id, limit=100):
        turns = client.beta.agents.sessions.subagents.turns.list(
            subagent.id, session_id=session_id, limit=100
        )
        for turn in turns:
            if turn.id == turn_id:
                return client.beta.agents.sessions.subagents.turns.retrieve(
                    turn_id, session_id=session_id, subagent_id=subagent.id
                )
    raise ValueError(f"Turn {turn_id} not found in session {session_id}")


turn = find_turn(OpenAI(), "sess_123", "turn_123")
print(turn.subagent_id or "main agent")
```

```go
// Replace the illustrative session and turn IDs with values from your command item.
import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

ctx := context.Background()
client := openai.NewClient()
turn, err := findTurn(ctx, &client, "sess_123", "turn_123")
if err != nil {
	panic(err)
}
if turn.SubagentID == "" {
	fmt.Println("main agent")
} else {
	fmt.Println(turn.SubagentID)
}

// findTurn discovers the owning agent using native SDK pagination.
func findTurn(ctx context.Context, client *openai.Client, sessionID, turnID string) (*openai.Turn, error) {
	turns := client.Beta.Agents.Sessions.Turns.ListAutoPaging(ctx, sessionID,
		openai.BetaAgentSessionTurnListParams{Limit: openai.Int(100)})
	for turns.Next() {
		if turns.Current().ID == turnID {
			return client.Beta.Agents.Sessions.Turns.Get(ctx, sessionID, turnID)
		}
	}
	if err := turns.Err(); err != nil {
		return nil, err
	}
	subagents := client.Beta.Agents.Sessions.Subagents.ListAutoPaging(ctx, sessionID,
		openai.BetaAgentSessionSubagentListParams{Limit: openai.Int(100)})
	for subagents.Next() {
		subagent := subagents.Current()
		childTurns := client.Beta.Agents.Sessions.Subagents.Turns.ListAutoPaging(ctx, sessionID, subagent.ID,
			openai.BetaAgentSessionSubagentTurnListParams{Limit: openai.Int(100)})
		for childTurns.Next() {
			if childTurns.Current().ID == turnID {
				return client.Beta.Agents.Sessions.Subagents.Turns.Get(ctx, sessionID, subagent.ID, turnID)
			}
		}
		if err := childTurns.Err(); err != nil {
			return nil, err
		}
	}
	if err := subagents.Err(); err != nil {
		return nil, err
	}
	return nil, fmt.Errorf("turn %s not found in session %s", turnID, sessionID)
}
```

```java
// Replace the illustrative session and turn IDs with values from your command item.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.sessions.subagents.SubagentListParams;
import com.openai.models.beta.agents.sessions.turns.Turn;
import com.openai.models.beta.agents.sessions.turns.TurnListParams;
import com.openai.models.beta.agents.sessions.turns.TurnRetrieveParams;

OpenAIClient client = OpenAIOkHttpClient.fromEnv();
var turn = findTurn(client, "sess_123", "turn_123");
System.out.println(turn.subagentId().orElse("main agent"));

// Discover the owning agent using native SDK pagination before retrieving the turn.
static Turn findTurn(OpenAIClient client, String sessionId, String turnId) {
  var sessions = client.beta().agents().sessions();
  var turns =
      sessions.turns().list(TurnListParams.builder().sessionId(sessionId).limit(100L).build());
  for (var turn : turns.autoPager()) {
    if (turn.id().equals(turnId)) {
      return sessions
          .turns()
          .retrieve(TurnRetrieveParams.builder().sessionId(sessionId).turnId(turnId).build());
    }
  }
  var subagents =
      sessions
          .subagents()
          .list(SubagentListParams.builder().sessionId(sessionId).limit(100L).build());
  for (var subagent : subagents.autoPager()) {
    var childTurns =
        sessions
            .subagents()
            .turns()
            .list(
                com.openai.models.beta.agents.sessions.subagents.turns.TurnListParams.builder()
                    .sessionId(sessionId)
                    .subagentId(subagent.id())
                    .limit(100L)
                    .build());
    for (var turn : childTurns.autoPager()) {
      if (turn.id().equals(turnId)) {
        return sessions
            .subagents()
            .turns()
            .retrieve(
                com.openai.models.beta.agents.sessions.subagents.turns.TurnRetrieveParams
                    .builder()
                    .sessionId(sessionId)
                    .subagentId(subagent.id())
                    .turnId(turnId)
                    .build());
      }
    }
  }
  throw new IllegalArgumentException("Turn " + turnId + " not found in session " + sessionId);
}
```

```ruby
# Replace the illustrative IDs below with values from your command item.
require "openai"

# Discover the owning agent before retrieving the turn.
def find_turn(client, session_id, turn_id)
  turns = client.beta.agents.sessions.turns.list(session_id, limit: 100)
  turns.auto_paging_each do |turn|
    if turn.id == turn_id
      return client.beta.agents.sessions.turns.retrieve(turn_id, session_id: session_id)
    end
  end

  subagents = client.beta.agents.sessions.subagents.list(session_id, limit: 100)
  subagents.auto_paging_each do |subagent|
    turns = client.beta.agents.sessions.subagents.turns.list(
      subagent.id, session_id: session_id, limit: 100
    )
    turns.auto_paging_each do |turn|
      if turn.id == turn_id
        return client.beta.agents.sessions.subagents.turns.retrieve(
          turn_id, session_id: session_id, subagent_id: subagent.id
        )
      end
    end
  end
  raise "Turn #{turn_id} not found in session #{session_id}"
end

turn = find_turn(OpenAI::Client.new, "sess_123", "turn_123")
puts(turn.subagent_id || "main agent")
```

```bash
curl "https://api.openai.com/v1/agents/sessions/sess_123/turns?limit=20&order=desc" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY"

curl "https://api.openai.com/v1/agents/sessions/sess_123/turns/turn_123" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY" | jq '.subagent_id'
```


For manual pagination, use the returned `last_id` as the next page's `after` value when `has_more` is `true`. The Go example follows these pages automatically.

Command items contain `turn_id`. Retrieve that turn and read `subagent_id` to identify the delegated agent that ran the command. A `null` subagent ID identifies root-agent work. Command-output truncation is not reported.

## Inspect a turn trace

Use the Platform dashboard to inspect a completed turn and its agent activity.
To retrieve recorded traces through the public API, use the [session trace export endpoint](https://developers.openai.com/api/docs/guides/agents-api/tracing.md#export-session-traces) with a project API key. Dashboard trace endpoints remain separate from the supported customer API.

Turn resources include best-effort `usage` and a `subagent_id` that identifies delegated work. Usage can be `null` when unknown and may change. See [Inspect subagent token usage](#inspect-subagent-token-usage).

To attribute a shell command, retrieve the turn identified by its command item's
`turn_id`, then inspect `turn.subagent_id`. The customer API does not indicate
whether command output was truncated.

## Errors and recovery

See [Errors and recovery](https://developers.openai.com/api/docs/guides/agents-api/errors.md) to inspect failures,
choose a recovery, and retry safely.

## Model usage and cost

An agent may make several model calls while completing a task. Each call follows the model's [token pricing](https://developers.openai.com/api/docs/pricing.md) and [prompt-caching rules](https://developers.openai.com/api/docs/guides/prompt-caching.md), as in the Responses API. Estimate cost across all calls needed to complete the task.

### What contributes to cost?

Each model call can consume:

- **Input tokens:** agent instructions, tool definitions, conversation history, user input, files or images, and tool results.
- **Cached input tokens:** input reused from a matching prompt prefix, billed at the model's cached-input rate.
- **Output tokens:** generated text, tool-call arguments, and reasoning.

Reasoning tokens are billed as output tokens.

Subagents can also make model calls. Inspect their recorded [turn usage](#inspect-subagent-token-usage) alongside root-agent work when investigating model costs.

Account for root-agent and subagent work, including retries, plus any applicable tool, sandbox compute, and third-party service charges. For models with cache-write pricing, writing input to the cache also has a cost. The Agents API usage fields below do not expose a separate cache-write count, so they cannot determine the exact model charge when that pricing applies.

### Prompt caching

Agents carry context forward within a session. When successive model calls share the same prompt prefix, prompt caching can reuse its earlier processing. The model generates a new response; caching does not replay an old answer. Maintaining a session does not guarantee a cache hit. Reuse depends on a matching prefix and the model's cache eligibility and lifetime rules.

On models that support cache lifetimes, set the top-level `prompt_cache_options.ttl` when you create or update a session. Use `30m` or `12h` to keep new cache entries for at least 30 minutes or 12 hours. Omit the setting on creation to use the model default. A longer lifetime can change the cache-write price. It doesn't extend the session or guarantee reuse.

To check reuse across turns, [retrieve each turn](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#fetch-items-and-turns) and compare `usage.input_tokens_details.cached_tokens` with `usage.input_tokens`. These counts also include reuse between model calls in the same turn.

Keep initial instructions and tool definitions stable where practical, and put new task details in follow-up messages. With [tool search](https://developers.openai.com/api/docs/guides/tools-tool-search.md#agents-api), discovered definitions are added at the end of the conversation, preserving earlier content for cache reuse. See [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching.md) for model-specific rules.

A high cached-input percentage does not measure savings on the total task cost. Cached input is still billed, and repeated calls can process a large history. Compare the cost of completing the same task at the quality and latency your application needs.

### Understand token usage

Session and turn resources expose best-effort `usage`. It can be `null` when unknown, and recorded counts may change as accounting arrives. Missing usage does not mean zero usage. These counts are not a final bill.

A recorded usage object contains these token categories:

```json
{
  "input_tokens": 5000,
  "input_tokens_details": {
    "cached_tokens": 1500
  },
  "output_tokens": 900,
  "output_tokens_details": {
    "reasoning_tokens": 200
  },
  "total_tokens": 5900
}
```

In this example, the agent processed 5,000 input tokens and generated 900 output tokens. Of the input tokens, 1,500 were cached. Of the output tokens, 200 were reasoning tokens.

Cached tokens are included in `input_tokens`, and reasoning tokens are included in `output_tokens`.

### Investigate a jump in input tokens

A single turn can make more than one model call. For example, if a call reads 4,000 input tokens and a second call reads 4,200 after a tool returns, the turn can report 8,200 input tokens. Both calls count even if they share a cached prefix. The total alone can't tell you how much of the context window the next call will use or why the count changed.

Inspect the [generation spans](https://developers.openai.com/api/docs/guides/agents-api/tracing.md#generation) for repeated calls and tool results. For a short task in a new session, include the harness instructions and tool definitions in your estimate. Check `cached_tokens` before assuming a new session reused any input.

### Save usage before deleting a session

1. Save the session and turn IDs when the turn completes, fails, or stops after cancellation. The event can arrive before accounting finishes.
2. [Retrieve the turn](https://developers.openai.com/api/reference/resources/beta/subresources/agents/subresources/sessions/subresources/turns/methods/retrieve) and check `usage`. If it's `null`, pause between reads and stop at a deadline you choose.
3. Store the counts with the IDs. If usage is still unknown, keep the session to check later or record the missing value before you [delete the session](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage.md#delete-a-session). Deletion makes the turn unavailable through the API.

### Control session spending

To set a best-effort spending limit and learn how to continue after a session reaches it, see [Set a session budget](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage.md#set-a-session-budget).

### Inspect subagent token usage

List or retrieve [session turns](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage.md#inspect-session-turns) and inspect each turn's `usage`. The `subagent_id` identifies the subagent; it is `null` for root-agent turns. When `has_more` is `true`, pass `last_id` as `after` with the same `order` to read the remaining turns.

A root turn can include usage from its subagent turns. Adding those counts again can double-count tokens. For a breakdown by agent, inspect the [agent spans](https://developers.openai.com/api/docs/guides/agents-api/tracing.md#agent) in the tracing dashboard. Each span shows that agent's own usage.