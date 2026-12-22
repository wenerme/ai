# Agents API quickstart

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Ask “What plan is customer 123 on?” and then “How many seats does that include?” The Agents API manages the state of the conversation and model context.

## Prerequisites

Create an [application API key](https://platform.openai.com/api-keys) in your OpenAI Platform project. Grant `api.agents.read` and `api.agents.write` for session operations, plus `api.responses.write` for model inference. Export the key in your terminal.

```bash
export OPENAI_API_KEY="your-api-key"
```

Keep the key on your server. The SDKs set the required `OpenAI-Beta: agents=v1` header for you.

## 1. Start a chat

Choose a language and run the program once. The first call creates a session. The second uses the session ID to ask the follow-up. Both calls register the same function handler so the agent can look up customer details on either turn.

The handler looks up a sample record in your application. Set `environment.type` to `none` when the agent only needs to call tools like this one. To try a shell task with cURL, [run a script in a sandbox](#run-a-script-in-a-sandbox).



Python


Install or update the Python SDK.

```bash
pip install --upgrade openai
```

Save the example as `quickstart.py`.

Look up a customer and ask a follow-up

```python
from openai import OpenAI


def get_customer(args):
    if args["customer_id"] == "123":
        return {"plan": "Pro", "seats": 8}
    return {"error": "Customer not found"}


handlers = {"get_customer": get_customer}
with OpenAI() as client:
    sessions = client.beta.agents.sessions
    with sessions.create(
        agent={
            "model": "gpt-6.2-sol",
            "instructions": "Use get_customer for customer details. Answer in one short sentence.",
            "tools": [
                {
                    "type": "function",
                    "name": "get_customer",
                    "description": "Look up a customer's plan and seat count by ID.",
                    "parameters": {
                        "type": "object",
                        "properties": {"customer_id": {"type": "string"}},
                        "required": ["customer_id"],
                        "additionalProperties": False,
                    },
                }
            ],
        },
        environment={"type": "none"},
        input="What plan is customer 123 on?",
        stream=True,
        tool_handlers=handlers,
    ) as stream:
        first = stream.get_final_result()
        print(first.output_text)

    with sessions.stream(
        first.session_id,
        input="How many seats does that include?",
        tool_handlers=handlers,
    ) as stream:
        print(stream.get_final_result().output_text)
    print("Session:", first.session_id)
```


Run the program.

```bash
python quickstart.py
```

  


  

    
TypeScript


Use Node.js 22.6 or later and install the TypeScript SDK.

```bash
npm install openai
```

Save the example as `quickstart.mts`.

Look up a customer and ask a follow-up

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const sessions = client.beta.agents.sessions;
const toolHandlers = {
  get_customer(args: Record<string, unknown>) {
    if (args.customer_id === "123") return { plan: "Pro", seats: 8 };
    return { error: "Customer not found" };
  },
};

const start = await sessions.create({
  agent: {
    model: "gpt-6.2-sol",
    instructions:
      "Use get_customer for customer details. Answer in one short sentence.",
    tools: [
      {
        type: "function",
        name: "get_customer",
        description: "Look up a customer's plan and seat count by ID.",
        parameters: {
          type: "object",
          properties: { customer_id: { type: "string" } },
          required: ["customer_id"],
          additionalProperties: false,
        },
      },
    ],
  },
  environment: { type: "none" },
  input: "What plan is customer 123 on?",
  stream: true,
  toolHandlers,
});
const first = await start.finalResult();
console.log(first.output_text);

const followUp = sessions.stream(first.session_id, {
  input: "How many seats does that include?",
  toolHandlers,
});
console.log((await followUp.finalResult()).output_text);
console.log("Session:", first.session_id);
```


Run the program.

```bash
node --experimental-strip-types quickstart.mts
```

  


  

    
Go


In a new directory, create a Go module and install the SDK.

```bash
go mod init agents-quickstart
go get github.com/openai/openai-go/v3@latest
```

Save the example as `main.go`.

Look up a customer and ask a follow-up

```go
package main

import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

func getCustomer(_ context.Context, args map[string]any) (any, error) {
	if args["customer_id"] != "123" {
		return "Customer not found", nil
	}
	return map[string]any{"plan": "Pro", "seats": 8}, nil
}

func main() {
	ctx := context.Background()
	client := openai.NewClient()
	sessions := client.Beta.Agents.Sessions
	handlers := map[string]openai.AgentToolHandler{"get_customer": getCustomer}
	lookup := openai.AgentToolParamOfParamFunction(
		"Look up a customer's plan and seat count by ID.", "get_customer",
		map[string]any{
			"type": "object",
			"properties": map[string]any{
				"customer_id": map[string]any{"type": "string"},
			},
			"required":             []string{"customer_id"},
			"additionalProperties": false,
		},
	)

	events := sessions.NewStreaming(ctx, openai.BetaAgentSessionNewParams{
		Agent: openai.BetaAgentSessionNewParamsAgent{
			Model:        openai.String("gpt-6.2-sol"),
			Instructions: openai.String("Use get_customer for customer details. Answer in one short sentence."),
			Tools:        []openai.AgentToolParamUnion{lookup},
		},
		Environment: openai.EnvironmentParamUnion{OfParamNone: &openai.EnvironmentParamNone{}},
		Input: openai.BetaAgentSessionNewParamsInputUnion{
			OfString: openai.String("What plan is customer 123 on?"),
		},
		ToolHandlers: handlers,
	})
	first, err := openai.BetaAgentSessionFinalResult(events)
	if err != nil {
		panic(err)
	}
	fmt.Println(first.OutputText())

	second, err := sessions.Stream(ctx, first.SessionID(), openai.AgentSessionStreamParams{
		Input:        "How many seats does that include?",
		ToolHandlers: handlers,
	}).FinalResult()
	if err != nil {
		panic(err)
	}
	fmt.Println(second.OutputText())
	fmt.Println("Session:", first.SessionID())
}
```


Run the program.

```bash
go run .
```

  


  

    
Java


Add the OpenAI SDK to your Maven project's `pom.xml`.

```xml
<dependency>
  <groupId>com.openai</groupId>
  <artifactId>openai-java</artifactId>
  <version>5.10.0</version>
</dependency>
```


Save the example as `src/main/java/AgentsApiSessionsChatExample.java`.

Look up a customer and ask a follow-up

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.JsonValue;
import com.openai.models.beta.agents.AgentSessionStreamParams;
import com.openai.models.beta.agents.AgentToolHandlers;
import com.openai.models.beta.agents.AgentToolParam;
import com.openai.models.beta.agents.sessions.SessionCreateParams;
import com.openai.services.beta.agents.AgentTurnResults;
import java.util.List;
import java.util.Map;

public final class AgentsApiSessionsChatExample {
  static Map<String, Object> getCustomer(Map<String, Object> args) {
    return "123".equals(args.get("customer_id"))
        ? Map.of("plan", "Pro", "seats", 8)
        : Map.of("error", "Customer not found");
  }

  public static void main(String[] args) {
    var sessions = OpenAIOkHttpClient.fromEnv().beta().agents().sessions();
    var lookup =
        AgentToolParam.Function.builder()
            .name("get_customer")
            .description("Look up a customer's plan and seat count by ID.")
            .parameters(
                AgentToolParam.Function.Parameters.builder()
                    .putAdditionalProperty("type", JsonValue.from("object"))
                    .putAdditionalProperty(
                        "properties",
                        JsonValue.from(Map.of("customer_id", Map.of("type", "string"))))
                    .putAdditionalProperty("required", JsonValue.from(List.of("customer_id")))
                    .putAdditionalProperty("additionalProperties", JsonValue.from(false))
                    .build())
            .build();
    var first =
        SessionCreateParams.builder()
            .agent(
                SessionCreateParams.Agent.builder()
                    .model("gpt-6.2-sol")
                    .instructions(
                        "Use get_customer for customer details. Answer in one short sentence.")
                    .addTool(lookup)
                    .build())
            .environmentNone()
            .input("What plan is customer 123 on?")
            .build();
    var handlers =
        AgentToolHandlers.builder()
            .toolHandler("get_customer", AgentsApiSessionsChatExample::getCustomer)
            .build();
    String sessionId;
    try (var events = sessions.createStreaming(first, handlers)) {
      var result = AgentTurnResults.getFinalResult(events);
      sessionId = result.sessionId();
      System.out.println(result.outputText());
    }

    var followUp =
        AgentSessionStreamParams.builder()
            .sessionId(sessionId)
            .input("How many seats does that include?")
            .toolHandler("get_customer", AgentsApiSessionsChatExample::getCustomer)
            .build();
    try (var events = sessions.stream(followUp)) {
      System.out.println(AgentTurnResults.getFinalResult(events).outputText());
    }
    System.out.println("Session: " + sessionId);
  }
}
```


Run the program.

```bash
mvn compile exec:java -Dexec.mainClass=AgentsApiSessionsChatExample
```

  


  

    
Ruby


Install the Ruby SDK.

```bash
gem install openai
```

Save the example as `quickstart.rb`.

Look up a customer and ask a follow-up

```ruby
require "openai"

sessions = OpenAI::Client.new.beta.agents.sessions
customers = {
  "123" => {
    plan: "Pro",
    seats: 8
  }
}
handlers = {
  "get_customer" => ->(args) { customers.fetch(args["customer_id"], { found: false }) }
}

first = sessions.create_streaming(
  agent: {
    model: "gpt-6.2-sol",
    instructions: "Use get_customer for customer details. Answer in one short sentence.",
    tools: [
      {
        type: "function",
        name: "get_customer",
        description: "Look up a customer's plan and seat count.",
        parameters: {
          type: "object",
          properties: { customer_id: { type: "string" } },
          required: ["customer_id"],
          additionalProperties: false
        }
      }
    ]
  },
  environment: { type: "none" },
  input: "What plan is customer 123 on?",
  tool_handlers: handlers
).get_final_result
puts first.output_text

second = sessions.stream(
  first.session_id,
  input: "How many seats does that include?",
  tool_handlers: handlers
).get_final_result
puts second.output_text
puts "Session: #{first.session_id}"
```


Run the program.

```bash
ruby quickstart.rb
```

  


## 2. Check the answers

The program prints two answers and the session ID. Look for **Pro** in the first answer and **8 seats** in the second.

The tool definition tells the agent how to call `get_customer`. When the agent requests a lookup, the SDK runs your handler and sends the result back. In TypeScript, the SDK waits for an async handler to resolve. The agent can use the result again in the same conversation.

To use your own database, replace the sample lookup with a query. Check that the signed-in user can access the requested customer and return only the fields the agent needs. If an [MCP server](https://developers.openai.com/api/docs/guides/agents-api/tools/mcp.md) already provides the lookup, connect it to the agent instead.

## 3. Continue the session

Running the entire program again creates a new conversation. In your app, use the chat ID to decide which call to make.

- **First message.** Create the session. To recover from a disconnect, [save `session.id` as soon as you receive `agent.session.created`](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#recover-a-session-after-a-timeout). If you iterate over events before reading the final result, enable result collection first with `with_result_collection()` in Python or `withResultCollection()` in TypeScript.
- **Follow-up.** Load the saved ID and repeat only the second call with the new text. The helper expects an idle session with one writer. In this example, the Python and TypeScript helpers wait for the turn to finish and the session to return to `idle` before returning the answer.
- **Message while the agent is working.** Queue the message if it needs a separate answer. To guide the current turn, [send a message directly to the active session](https://developers.openai.com/api/docs/guides/agents-api/sessions.md#continue-or-steer-the-work).

If the stream disconnects, [check the saved turn and its output](https://developers.openai.com/api/docs/guides/agents-api/sessions/events.md#how-to-recover-a-disconnected-stream) before retrying.




## 4. Clean up

Keep the session for more tasks, or delete it when you're done. [Save any files you need](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md) first.

Replace the illustrative `sess_123` value in the example with the session ID you saved.

  

    
Python

    Delete the session

```python
# Replace the illustrative IDs and URLs below with your own resource values.

from openai import OpenAI


def delete_session(client: OpenAI, session_id: str):
    return client.beta.agents.sessions.delete(session_id)


if __name__ == "__main__":
    result = delete_session(OpenAI(), "sess_123")
    print(result.to_json())
```

  

  

    
TypeScript

    Delete the session

```typescript
// Replace the illustrative IDs and URLs below with your own resource values.
import OpenAI from "openai";

async function deleteSession(client: OpenAI, sessionId: string) {
  return client.beta.agents.sessions.delete(sessionId);
}

const result = await deleteSession(new OpenAI(), "sess_123");
console.log(result);
```

  

  

    
Go

    Delete the session

```go
// Replace the illustrative IDs and URLs below with your own resource values.
package main

import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
)

func deleteSession(ctx context.Context, client *openai.Client, sessionID string) (*openai.AgentSessionDeleted, error) {
	return client.Beta.Agents.Sessions.Delete(ctx, sessionID)
}

func main() {
	client := openai.NewClient()
	result, err := deleteSession(context.Background(), &client, "sess_123")
	if err != nil {
		panic(err)
	}
	fmt.Println(result)
}
```

  

  

    
Java

    Delete the session

```java
// Replace the illustrative IDs and URLs below with your own resource values.
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.beta.agents.AgentSessionDeleted;
import com.openai.models.beta.agents.sessions.SessionDeleteParams;

public final class AgentsApiSessionsDeleteSessionExample {
  public static AgentSessionDeleted deleteSession(OpenAIClient client, String sessionId) {
    return client
        .beta()
        .agents()
        .sessions()
        .delete(SessionDeleteParams.builder().sessionId(sessionId).build());
  }

  public static void main(String[] args) {
    var result = deleteSession(OpenAIOkHttpClient.fromEnv(), "sess_123");
    System.out.println(result);
  }
}
```

  

  

    
Ruby

    Delete the session

```ruby
# Replace the illustrative IDs and URLs below with your own resource values.
require "openai"

def delete_session(client, session_id)
  client.beta.agents.sessions.delete(session_id)
end

puts delete_session(OpenAI::Client.new, "sess_123")
```



<details>
<summary>Delete the session with cURL</summary>

Delete the session

```bash
curl -X DELETE "https://api.openai.com/v1/agents/sessions/sess_123" \
  -H "OpenAI-Beta: agents=v1" \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```


</details>






## Run a script in a sandbox

Choose an [OpenAI-hosted sandbox](https://developers.openai.com/api/docs/guides/agents-api/environments/openai-hosted.md) when the agent needs a workspace. This example creates a separate session where the agent writes and runs `tree.py`.

Create and run tree.py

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


Read `session.id` from `agent.session.created`. Look for `agent.session.turn.completed` and check the script's output. An idle session alone doesn't tell you whether the script succeeded. [Save any files you need](https://developers.openai.com/api/docs/guides/agents-api/environments/files.md) before deleting this session.

## Next steps

- [Connect your application functions](https://developers.openai.com/api/docs/guides/agents-api/tools/functions.md) to the agent.
- [Build a data analyst](https://developers.openai.com/cookbook/examples/agents_api/apps/data_analyst/readme) that answers follow-up questions with read-only SQL.
- [Map Slack threads to sessions](https://developers.openai.com/cookbook/examples/agents_api/apps/slack_bot/readme) and search connected tools.
- [Start the Agents API training](https://developers.openai.com/api/training/agents-api) to practice isolating customer data and debugging tool calls.