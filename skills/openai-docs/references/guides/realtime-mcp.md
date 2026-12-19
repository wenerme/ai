# Realtime with tools

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

You can attach tools to a Realtime session so the model can look up data, take actions, or call services during a live conversation. Tool configuration uses the same event surface whether your client is using a [WebRTC data channel](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=realtime) or a [WebSocket](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=realtime).

Use function tools when your application should execute the tool and return the result. Use MCP tools when the Realtime API should connect to a remote tool server for you.

## Choose a tool type

| Tool type                 | Use when                                                                             | Who executes it                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `function`                | Your application owns the business logic, approval checks, or private system access. | Your client or server receives a function call and returns `function_call_output`. |
| `mcp` with `server_url`   | You want the model to call tools exposed by a remote MCP server.                     | The Realtime API calls the remote MCP server.                                      |
| `mcp` with `connector_id` | You use a legacy built-in connector with an existing model.                          | The Realtime API calls the connector with the authorization you provide.           |

Add tools in **one of two places**:

- At the **session level** with `session.tools` in [`session.update`](https://developers.openai.com/api/reference/resources/realtime/client-events#session.update), if you want the tool available for the full session.
- At the **response level** with `response.tools` in [`response.create`](https://developers.openai.com/api/reference/resources/realtime/client-events#response.create), if you only need the tool for one turn.

## Configure a function tool

Function tools are the right default when the tool should run in your application. The model emits function call arguments, your code executes the action, and your code sends the result back with a `function_call_output` item.

Configure a function tool with session.update

```typescript
const event = {
  type: "session.update",
  session: {
    type: "realtime",
    model: "gpt-realtime-2.1",
    tools: [
      {
        type: "function",
        name: "lookup_order",
        description: "Look up an order by its order number.",
        parameters: {
          type: "object",
          properties: {
            order_number: {
              type: "string",
              description: "The customer-facing order number.",
            },
          },
          required: ["order_number"],
        },
      },
    ],
    tool_choice: "auto",
  },
};

ws.send(JSON.stringify(event));
```

```python
event = {
    "type": "session.update",
    "session": {
        "type": "realtime",
        "model": "gpt-realtime-2.1",
        "tools": [
            {
                "type": "function",
                "name": "lookup_order",
                "description": "Look up an order by its order number.",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "order_number": {
                            "type": "string",
                            "description": "The customer-facing order number.",
                        }
                    },
                    "required": ["order_number"],
                },
            }
        ],
        "tool_choice": "auto",
    },
}

ws.send(json.dumps(event))
```

```go
if err := conn.Send(ctx, realtime.RealtimeClientEventParamOfSessionUpdate(realtime.RealtimeSessionCreateRequestParam{
	Model: "gpt-realtime-2.1",
	ToolChoice: realtime.RealtimeToolChoiceConfigUnionParam{
		OfToolChoiceMode: param.NewOpt[responses.ToolChoiceOptions]("auto"),
	},
	Tools: realtime.RealtimeToolsConfigParam{
		realtime.RealtimeToolsConfigUnionParam{
			OfFunction: &realtime.RealtimeFunctionToolParam{
				Description: openai.String("Look up an order by its order number."),
				Name:        openai.String("lookup_order"),
				Parameters: map[string]any{
					"properties": map[string]any{
						"order_number": map[string]any{
							"description": "The customer-facing order number.",
							"type":        "string",
						},
					},
					"required": []any{"order_number"},
					"type":     "object",
				},
				Type: "function",
			},
		},
	},
})); err != nil {
	return err
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.core.JsonValue;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.util.List;
import java.util.Map;

connection.send(
    RealtimeClientEvent.ofSessionUpdate(
        SessionUpdateEvent.builder()
            .session(
                RealtimeSessionCreateRequest.builder()
                    .model("gpt-realtime-2.1")
                    .addTool(
                        RealtimeFunctionTool.builder()
                            .type(RealtimeFunctionTool.Type.FUNCTION)
                            .name("lookup_order")
                            .description("Look up an order by its order number.")
                            .parameters(
                                JsonValue.from(
                                    Map.of(
                                        "type",
                                        "object",
                                        "properties",
                                        Map.of(
                                            "order_number",
                                            Map.of(
                                                "type",
                                                "string",
                                                "description",
                                                "The customer-facing order number.")),
                                        "required",
                                        List.of("order_number"))))
                            .build())
                    .toolChoice(com.openai.models.responses.ToolChoiceOptions.AUTO)
                    .build())
            .build()));
```

```csharp
using OpenAI.Realtime;

#pragma warning disable OPENAI002

await session.SendCommandAsync(new RealtimeClientCommandSessionUpdate(new RealtimeConversationSessionOptions
{
    Model = "gpt-realtime-2.1",
    Tools =
    {
        new RealtimeFunctionTool("lookup_order")
        {
            FunctionDescription = "Look up an order by its order number.",
            FunctionParameters = BinaryData.FromObjectAsJson(new { type = "object", properties = new { order_number = new { type = "string", description = "The customer-facing order number." } }, required = (string[])["order_number"] })
        }
    },
    ToolChoice = RealtimeDefaultToolChoice.Auto
}), timeout.Token);
```

```ruby
connection.session.update(
  type: :realtime,
  model: "gpt-realtime-2.1",
  tools: [
    {
      type: :function,
      name: "lookup_order",
      description: "Look up an order by its order number.",
      parameters: {
        type: "object",
        properties: {
          order_number: {
            type: "string",
            description: "The customer-facing order number."
          }
        },
        required: ["order_number"]
      }
    }
  ],
  tool_choice: :auto
)

updated = connection.find do |event|
  raise event.error.message if event.is_a?(OpenAI::Realtime::RealtimeErrorEvent)

  event.is_a?(OpenAI::Realtime::SessionUpdatedEvent)
end
raise "Connection closed before the session update was acknowledged" unless updated
```


When the model calls the function, listen for the function call item, run your application logic, then send the output back:

Send function call output

```typescript
const event = {
  type: "conversation.item.create",
  item: {
    type: "function_call_output",
    call_id: functionCall.call_id,
    output: JSON.stringify({
      status: "shipped",
      delivery_date: "2026-05-09",
    }),
  },
};

ws.send(JSON.stringify(event));
ws.send(
  JSON.stringify({
    type: "response.create",
    response: { output_modalities: ["text"], tool_choice: "none" },
  })
);
```

```python
event = {
    "type": "conversation.item.create",
    "item": {
        "type": "function_call_output",
        "call_id": function_call["call_id"],
        "output": json.dumps(
            {
                "status": "shipped",
                "delivery_date": "2026-05-09",
            }
        ),
    },
}

ws.send(json.dumps(event))
ws.send(
    json.dumps(
        {
            "type": "response.create",
            "response": {"output_modalities": ["text"], "tool_choice": "none"},
        }
    )
)
```

```go
// callID comes from the model's function_call item.
if err := conn.Send(ctx, realtime.RealtimeClientEventParamOfConversationItemCreate(realtime.RealtimeConversationItemFunctionCallOutputParam{
	CallID: callID,
	Output: "{\"status\":\"shipped\",\"delivery_date\":\"2026-05-09\"}",
})); err != nil {
	return err
}

if err := conn.Send(ctx, realtime.RealtimeClientEventUnionParam{
	OfResponseCreate: &realtime.ResponseCreateEventParam{
		Response: realtime.RealtimeResponseCreateParams{
			OutputModalities: []string{"text"},
			ToolChoice: realtime.RealtimeResponseCreateParamsToolChoiceUnion{
				OfToolChoiceMode: param.NewOpt[responses.ToolChoiceOptions]("none"),
			},
		},
	},
}); err != nil {
	return err
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.core.JsonMissing;
import com.openai.core.JsonValue;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import com.openai.models.responses.ToolChoiceFunction;
import com.openai.models.responses.ToolChoiceOptions;
import java.util.Map;

static void sendFunctionCallOutput(RealtimeConnection connection, String callId)
    throws Exception {
  send(
      connection,
      RealtimeClientEvent.ofConversationItemCreate(
          ConversationItemCreateEvent.builder()
              .item(
                  RealtimeConversationItemFunctionCallOutput.builder()
                      .object_(JsonMissing.of())
                      .callId(callId)
                      .output("{\"status\":\"shipped\",\"delivery_date\":\"2026-05-09\"}")
                      .build())
              .build()));
  send(
      connection,
      RealtimeClientEvent.ofResponseCreate(
          ResponseCreateEvent.builder()
              .response(
                  RealtimeResponseCreateParams.builder()
                      .metadata(
                          RealtimeResponseCreateParams.Metadata.builder()
                              .putAdditionalProperty(
                                  "topic", JsonValue.from("lookup_order_followup"))
                              .build())
                      .addOutputModality(RealtimeResponseCreateParams.OutputModality.TEXT)
                      .toolChoice(ToolChoiceOptions.NONE)
                      .build())
              .build()));
}

// Retry only explicit admission rejections; these guarantee nothing was sent.
private static void send(RealtimeConnection connection, RealtimeClientEvent event)
    throws Exception {
  long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(5);
  while (true) {
    try {
      connection.send(event);
      return;
    } catch (com.openai.core.http.WebSocketWriteNotAttempted.Busy busy) {
      if (System.nanoTime() >= deadline) throw busy;
      Thread.sleep(10);
    }
  }
}
```

```csharp
using OpenAI.Realtime;

#pragma warning disable OPENAI002

internal static async Task SendFunctionCallOutputAsync(RealtimeSessionClient session, string callId, CancellationToken cancellationToken)
{
    string output = System.Text.Json.JsonSerializer.Serialize(new { status = "shipped", delivery_date = "2026-05-09" });
    await session.SendCommandAsync(new RealtimeClientCommandConversationItemCreate(new RealtimeFunctionCallOutputItem(callId, output)), cancellationToken);
    await session.SendCommandAsync(new RealtimeClientCommandResponseCreate
    {
        ResponseOptions = new()
        {
            OutputModalities = { RealtimeOutputModality.Text },
            Metadata = new Dictionary<string, BinaryData> { ["topic"] = BinaryData.FromObjectAsJson("lookup_order_followup") },
            ToolChoice = RealtimeDefaultToolChoice.None
        }
    }, cancellationToken);
}
```

```ruby
connection.conversation.items.create(
  type: :function_call_output,
  call_id: call_id,
  output: JSON.generate(status: "shipped", delivery_date: "2026-05-09")
)
connection.response.create(output_modalities: [:text], tool_choice: :none)
```


For a full event-by-event walkthrough of function calling, see [Managing conversations](https://developers.openai.com/api/docs/guides/realtime-conversations.md#function-calling).

## Configure an MCP tool

MCP tools are useful when the tool already exists behind a remote MCP server, or when an existing model uses a legacy built-in connector. Unlike function tools, MCP tools are executed by the Realtime API itself.

In Realtime, the MCP tool shape is:

- `type: "mcp"`
- `server_label`
- One of `server_url` or `connector_id`
- Optional `authorization` and `headers`
- Optional `allowed_tools`
- Optional `require_approval`
- Optional `server_description`

This example makes a docs MCP server available for the full session:

Configure an MCP tool with session.update

```typescript
const event = {
  type: "session.update",
  session: {
    type: "realtime",
    model: "gpt-realtime-2.1",
    output_modalities: ["text"],
    tools: [
      {
        type: "mcp",
        server_label: "openai_docs",
        server_url: "https://developers.openai.com/mcp",
        allowed_tools: ["search_openai_docs", "fetch_openai_doc"],
        require_approval: "never",
      },
    ],
  },
};

ws.send(JSON.stringify(event));
```

```python
event = {
    "type": "session.update",
    "session": {
        "type": "realtime",
        "model": "gpt-realtime-2.1",
        "output_modalities": ["text"],
        "tools": [
            {
                "type": "mcp",
                "server_label": "openai_docs",
                "server_url": "https://developers.openai.com/mcp",
                "allowed_tools": ["search_openai_docs", "fetch_openai_doc"],
                "require_approval": "never",
            }
        ],
    },
}

ws.send(json.dumps(event))
```

```go
if err := conn.Send(ctx, realtime.RealtimeClientEventParamOfSessionUpdate(realtime.RealtimeSessionCreateRequestParam{
	Model:            "gpt-realtime-2.1",
	OutputModalities: []string{"text"},
	Tools: realtime.RealtimeToolsConfigParam{
		{
			OfMcp: &realtime.RealtimeToolsConfigUnionMcpParam{
				ServerLabel: "openai_docs",
				ServerURL:   openai.String("https://developers.openai.com/mcp"),
				AllowedTools: realtime.RealtimeToolsConfigUnionMcpAllowedToolsParam{
					OfMcpAllowedTools: []string{"search_openai_docs", "fetch_openai_doc"},
				},
				RequireApproval: realtime.RealtimeToolsConfigUnionMcpRequireApprovalParam{
					OfMcpToolApprovalSetting: openai.String("never"),
				},
			},
		},
	},
})); err != nil {
	return err
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.util.List;

connection.send(
    RealtimeClientEvent.ofSessionUpdate(
        SessionUpdateEvent.builder()
            .session(
                RealtimeSessionCreateRequest.builder()
                    .model("gpt-realtime-2.1")
                    .addOutputModality(RealtimeSessionCreateRequest.OutputModality.TEXT)
                    .addTool(
                        RealtimeToolsConfigUnion.Mcp.builder()
                            .serverLabel("openai_docs")
                            .serverUrl("https://developers.openai.com/mcp")
                            .allowedToolsOfMcp(
                                List.of("search_openai_docs", "fetch_openai_doc"))
                            .requireApproval(
                                RealtimeToolsConfigUnion.Mcp.RequireApproval
                                    .McpToolApprovalSetting.NEVER)
                            .build())
                    .build())
            .build()));
```

```csharp
using OpenAI.Realtime;

#pragma warning disable OPENAI002

await session.SendCommandAsync(new RealtimeClientCommandSessionUpdate(new RealtimeConversationSessionOptions
{
    Model = "gpt-realtime-2.1",
    OutputModalities =
    {
        RealtimeOutputModality.Text
    },
    Tools =
    {
        new RealtimeMcpTool("openai_docs", new Uri("https://developers.openai.com/mcp"))
        {
            AllowedTools = new()
            {
                ToolNames =
                {
                    "search_openai_docs",
                    "fetch_openai_doc"
                }
            },
            ToolCallApprovalPolicy = RealtimeDefaultMcpToolCallApprovalPolicy.NeverRequireApproval
        }
    }
}), timeout.Token);
```

```ruby
connection.session.update(
  type: :realtime,
  model: "gpt-realtime-2.1",
  output_modalities: [:text],
  tools: [
    {
      type: :mcp,
      server_label: "openai_docs",
      server_url: "https://developers.openai.com/mcp",
      allowed_tools: ["search_openai_docs", "fetch_openai_doc"],
      require_approval: :never
    }
  ]
)
```


### Legacy connectors

`connector_id` is deprecated for models released after September 1,
  2026. Use `server_url` to connect to a remote MCP server, or 
  `tunnel_id` to connect to a local MCP server through 
  [Secure MCP Tunnel](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels.md). Existing
  models retain connector support. The example below uses
  `gpt-realtime-1.5`, which predates the cutoff.

Built-in connectors use the same MCP tool shape, but pass `connector_id`
instead of `server_url`. For example, Google Calendar uses
`connector_googlecalendar`. In Realtime, use these built-in connectors for read
actions, such as searching or reading events or emails. Pass the user's OAuth
access token in `authorization`, and narrow the tool surface with
`allowed_tools` when possible:

Configure a Google Calendar connector

```typescript
const event = {
  type: "session.update",
  session: {
    type: "realtime",
    model: "gpt-realtime-1.5",
    output_modalities: ["text"],
    tools: [
      {
        type: "mcp",
        server_label: "google_calendar",
        connector_id: "connector_googlecalendar",
        authorization: "<google-oauth-access-token>",
        allowed_tools: ["search_events", "read_event"],
        require_approval: "never",
      },
    ],
  },
};

ws.send(JSON.stringify(event));
```

```python
import os

connector_authorization = os.environ["OPENAI_CONNECTOR_AUTHORIZATION"]

event = {
    "type": "session.update",
    "session": {
        "type": "realtime",
        "model": "gpt-realtime-1.5",
        "output_modalities": ["text"],
        "tools": [
            {
                "type": "mcp",
                "server_label": "google_calendar",
                "connector_id": "connector_googlecalendar",
                "authorization": connector_authorization,
                "allowed_tools": ["search_events", "read_event"],
                "require_approval": "never",
            }
        ],
    },
}

ws.send(json.dumps(event))
```

```go
accessToken := os.Getenv("OPENAI_MCP_ACCESS_TOKEN")
if accessToken == "" {
	return fmt.Errorf("OPENAI_MCP_ACCESS_TOKEN is required")
}

if err := conn.Send(ctx, realtime.RealtimeClientEventParamOfSessionUpdate(realtime.RealtimeSessionCreateRequestParam{
	Model:            "gpt-realtime-1.5",
	OutputModalities: []string{"text"},
	Tools: realtime.RealtimeToolsConfigParam{
		{
			OfMcp: &realtime.RealtimeToolsConfigUnionMcpParam{
				ServerLabel:   "google_calendar",
				ConnectorID:   "connector_googlecalendar",
				Authorization: param.NewOpt(accessToken),
				AllowedTools: realtime.RealtimeToolsConfigUnionMcpAllowedToolsParam{
					OfMcpAllowedTools: []string{"search_events", "read_event"},
				},
				RequireApproval: realtime.RealtimeToolsConfigUnionMcpRequireApprovalParam{
					OfMcpToolApprovalSetting: openai.String("never"),
				},
			},
		},
	},
})); err != nil {
	return err
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.util.List;

connection.send(
    RealtimeClientEvent.ofSessionUpdate(
        SessionUpdateEvent.builder()
            .session(
                RealtimeSessionCreateRequest.builder()
                    .model("gpt-realtime-1.5")
                    .addOutputModality(RealtimeSessionCreateRequest.OutputModality.TEXT)
                    .addTool(
                        RealtimeToolsConfigUnion.Mcp.builder()
                            .serverLabel("google_calendar")
                            .connectorId(
                                RealtimeToolsConfigUnion.Mcp.ConnectorId
                                    .CONNECTOR_GOOGLECALENDAR)
                            .authorization(System.getenv("OPENAI_CONNECTOR_AUTHORIZATION"))
                            .allowedToolsOfMcp(List.of("search_events", "read_event"))
                            .requireApproval(
                                RealtimeToolsConfigUnion.Mcp.RequireApproval
                                    .McpToolApprovalSetting.NEVER)
                            .build())
                    .build())
            .build()));
```

```csharp
using OpenAI.Realtime;

#pragma warning disable OPENAI002

await session.SendCommandAsync(new RealtimeClientCommandSessionUpdate(new RealtimeConversationSessionOptions
{
    Model = "gpt-realtime-1.5",
    OutputModalities =
    {
        RealtimeOutputModality.Text
    },
    Tools =
    {
        new RealtimeMcpTool("google_calendar", RealtimeMcpToolConnectorId.GoogleCalendar)
        {
            AuthorizationToken = Environment.GetEnvironmentVariable("OPENAI_CONNECTOR_AUTHORIZATION")!,
            AllowedTools = new()
            {
                ToolNames =
                {
                    "search_events",
                    "read_event"
                }
            },
            ToolCallApprovalPolicy = RealtimeDefaultMcpToolCallApprovalPolicy.NeverRequireApproval
        }
    }
}), timeout.Token);
```

```ruby
access_token = ENV.fetch("OPENAI_MCP_ACCESS_TOKEN")

connection.session.update(
  type: :realtime,
  model: "gpt-realtime-1.5",
  output_modalities: [:text],
  tools: [
    {
      type: :mcp,
      server_label: "google_calendar",
      connector_id: "connector_googlecalendar",
      authorization: access_token,
      allowed_tools: ["search_events", "read_event"],
      require_approval: :never
    }
  ]
)
```


Remote MCP servers 
  **don't automatically receive the full conversation context**,
  but **they can see any data the model sends in a tool call**.
  **Keep the tool surface narrow** with `allowed_tools`,
  and require approval for any action you would not auto-run.

## Realtime MCP flow

Unlike Realtime `function` tools, remote MCP tools are **executed by the Realtime API itself**. **Your client doesn't run the remote tool** and return a `function_call_output`. Instead, your client configures access, listens for MCP lifecycle events, and optionally sends an approval response if the server asks for one.

A typical flow looks like this:

1. You send `session.update` or `response.create` with a `tools` entry whose `type` is `mcp`.
1. The server begins importing tools and emits `mcp_list_tools.in_progress`.
1. While listing is still in progress, the model can't call a tool that hasn't loaded yet. If you want to wait before starting a turn that depends on those tools, listen for [`mcp_list_tools.completed`](https://developers.openai.com/api/reference/resources/realtime/server-events#mcp_list_tools.completed). The [`conversation.item.done`](https://developers.openai.com/api/reference/resources/realtime/server-events#conversation.item.done) event whose `item.type` is `mcp_list_tools` shows which tool names were actually imported. If import fails, you will receive [`mcp_list_tools.failed`](https://developers.openai.com/api/reference/resources/realtime/server-events#mcp_list_tools.failed).
1. The user speaks or sends text, and a response is created, either by your client or automatically by the session configuration.
1. If the model chooses an MCP tool, you will see `response.mcp_call_arguments.delta` and `response.mcp_call_arguments.done`.
1. **If approval is required**, the server adds a conversation item whose `item.type` is `mcp_approval_request`. Your client must answer it with an `mcp_approval_response` item.
1. Once the tool runs, you will see `response.mcp_call.in_progress`. On success, you will later receive a [`response.output_item.done`](https://developers.openai.com/api/reference/resources/realtime/server-events#response.output_item.done) event whose `item.type` is `mcp_call`; on failure, you will receive [`response.mcp_call.failed`](https://developers.openai.com/api/reference/resources/realtime/server-events#response.mcp_call.failed).
1. `response.done` for a response can arrive before its MCP calls finish. After the response is done and all of its MCP calls have finished, send another [`response.create`](https://developers.openai.com/api/reference/resources/realtime/client-events#response.create) event to let the model use the results and proceed with the conversation. Repeat this step if the model makes additional MCP calls. The Realtime API doesn't create these follow-up responses automatically.

This event handler logs the main MCP lifecycle events; it doesn't manage follow-up responses:

Listen for MCP events during a Realtime session

```typescript
import type WebSocket from "ws";
import type {
  ConversationItem,
  RealtimeServerEvent,
} from "openai/resources/realtime/realtime";

function parseRealtimeEvent(
  rawMessage: string | WebSocket.RawData | MessageEvent<string>
): RealtimeServerEvent {
  if (typeof rawMessage === "string") {
    return JSON.parse(rawMessage);
  }

  if ("data" in rawMessage && typeof rawMessage.data === "string") {
    return JSON.parse(rawMessage.data);
  }

  return JSON.parse(rawMessage.toString());
}

function getOutputText(item: ConversationItem) {
  if (item.type !== "message") return "";

  return (item.content ?? [])
    .filter((part) => part.type === "output_text")
    .map((part) => part.text)
    .join("");
}

ws.on("message", (rawMessage) => {
  const event = parseRealtimeEvent(rawMessage);

  switch (event.type) {
    case "mcp_list_tools.in_progress":
      console.log("Listing MCP tools for item:", event.item_id);
      break;

    case "mcp_list_tools.completed":
      console.log("MCP tool listing complete for item:", event.item_id);
      break;

    case "mcp_list_tools.failed":
      console.error("MCP tool listing failed for item:", event.item_id);
      break;

    case "conversation.item.done":
      if (event.item.type === "mcp_list_tools") {
        const names = event.item.tools.map((tool) => tool.name).join(", ");
        console.log(`MCP tools ready on ${event.item.server_label}: ${names}`);
      }

      if (event.item.type === "mcp_approval_request") {
        console.log(
          "Approval required for:",
          event.item.name,
          event.item.arguments
        );
      }
      break;

    case "response.mcp_call_arguments.done":
      console.log("Final MCP call arguments:", event.arguments);
      break;

    case "response.mcp_call.in_progress":
      console.log("Running MCP tool for item:", event.item_id);
      break;

    case "response.mcp_call.failed":
      console.error("MCP tool call failed for item:", event.item_id);
      break;

    case "response.output_item.done":
      if (event.item.type === "mcp_call") {
        console.log(
          `MCP output from ${event.item.server_label}.${event.item.name}:`,
          event.item.output
        );
      }

      if (event.item.type === "message") {
        console.log("Assistant:", getOutputText(event.item));
      }
      break;

    case "response.done":
      console.log("Realtime turn complete.");
      break;
  }
});
```

```python
def on_message(ws, message):
    event = json.loads(message)
    event_type = event["type"]

    if event_type == "mcp_list_tools.in_progress":
        print("Listing MCP tools for item:", event["item_id"])
        return

    if event_type == "mcp_list_tools.completed":
        print("MCP tool listing complete for item:", event["item_id"])
        return

    if event_type == "mcp_list_tools.failed":
        print("MCP tool listing failed for item:", event["item_id"])
        return

    if event_type == "conversation.item.done":
        item = event["item"]

        if item["type"] == "mcp_list_tools":
            names = ", ".join(tool["name"] for tool in item["tools"])
            print(f"MCP tools ready on {item['server_label']}: {names}")
            return

        if item["type"] == "mcp_approval_request":
            print("Approval required for:", item["name"], item["arguments"])
            return

    if event_type == "response.mcp_call_arguments.done":
        print("Final MCP call arguments:", event["arguments"])
        return

    if event_type == "response.mcp_call.in_progress":
        print("Running MCP tool for item:", event["item_id"])
        return

    if event_type == "response.mcp_call.failed":
        print("MCP tool call failed for item:", event["item_id"])
        return

    if event_type == "response.output_item.done":
        item = event["item"]

        if item["type"] == "mcp_call":
            print(
                f"MCP output from {item['server_label']}.{item['name']}:",
                item.get("output"),
            )
            return

        if item["type"] == "message":
            text_parts = [
                part["text"]
                for part in item.get("content", [])
                if part["type"] == "output_text"
            ]
            print("Assistant:", "".join(text_parts))
            return

    if event_type == "response.done":
        print("Realtime turn complete.")
```

```go
// Call for each received event. Tool results can arrive after response.done.
func logMCPEvent(event realtime.RealtimeServerEventUnion) error {
	switch e := event.AsAny().(type) {
	case realtime.RealtimeErrorEvent:
		return fmt.Errorf("Realtime API error: %s", e.Error.Message)
	case realtime.McpListToolsFailed, realtime.ResponseMcpCallFailed:
		return fmt.Errorf("MCP failed: %s", event.Type)
	case realtime.ResponseOutputItemDoneEvent:
		item := e.Item.OfRealtimeMcpToolCall
		if item.Type == "mcp_call" {
			if item.JSON.Error.Valid() || !item.JSON.Output.Valid() {
				return fmt.Errorf("MCP call failed or has no output")
			}
			fmt.Fprintln(log.Writer(), "Tool output:", item.Output)
		}
	}
	return nil
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.util.List;

connection.send(
    RealtimeClientEvent.ofSessionUpdate(
        SessionUpdateEvent.builder()
            .session(
                RealtimeSessionCreateRequest.builder()
                    .addTool(
                        RealtimeToolsConfigUnion.Mcp.builder()
                            .serverLabel("openai_docs")
                            .serverUrl("https://developers.openai.com/mcp")
                            .allowedToolsOfMcp(List.of("search_openai_docs"))
                            .requireApproval(
                                RealtimeToolsConfigUnion.Mcp.RequireApproval
                                    .McpToolApprovalSetting.NEVER)
                            .build())
                    .build())
            .build()));

var expectedCalls = new java.util.HashSet<String>();
var completedCalls = new java.util.HashSet<String>();
boolean responseCompleted = false;
long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(90);
while (true) {
  var event =
      connection
          .receiveAsync()
          .get(
              Math.max(0, deadline - System.nanoTime()),
              java.util.concurrent.TimeUnit.NANOSECONDS);
  if (event.error().isPresent())
    throw new IllegalStateException(event.error().orElseThrow().toString());
  if (event.mcpListToolsFailed().isPresent())
    throw new IllegalStateException("MCP tool listing failed");
  if (event.responseMcpCallFailed().isPresent())
    throw new IllegalStateException("MCP tool call failed");
  event
      .mcpListToolsInProgress()
      .ifPresent(
          value -> System.out.println("Listing MCP tools for item: " + value.itemId()));
  if (event.mcpListToolsCompleted().isPresent()) {
    System.out.println(
        "MCP tools ready for item: " + event.mcpListToolsCompleted().orElseThrow().itemId());
    connection.send(
        RealtimeClientEvent.ofResponseCreate(
            ResponseCreateEvent.builder()
                .response(
                    RealtimeResponseCreateParams.builder()
                        .addOutputModality(RealtimeResponseCreateParams.OutputModality.TEXT)
                        .addInput(
                            RealtimeConversationItemUserMessage.builder()
                                .object_(com.openai.core.JsonMissing.of())
                                .addContent(
                                    RealtimeConversationItemUserMessage.Content.builder()
                                        .type(
                                            RealtimeConversationItemUserMessage.Content.Type
                                                .INPUT_TEXT)
                                        .text(
                                            "Which Realtime API transport should browser clients use?")
                                        .build())
                                .build())
                        .toolChoice(com.openai.models.responses.ToolChoiceOptions.REQUIRED)
                        .parallelToolCalls(false)
                        .build())
                .build()));
  }
  event
      .conversationItemDone()
      .ifPresent(
          done -> {
            done.item()
                .mcpListTools()
                .ifPresent(
                    item ->
                        System.out.println(
                            "MCP tools ready on "
                                + item.serverLabel()
                                + ": "
                                + item.tools().stream()
                                    .map(tool -> tool.name())
                                    .collect(java.util.stream.Collectors.joining(", "))));
            done.item()
                .mcpApprovalRequest()
                .ifPresent(
                    item ->
                        System.out.println(
                            "Approval required for: "
                                + item.name()
                                + " "
                                + item.arguments()));
          });
  event
      .responseMcpCallArgumentsDone()
      .ifPresent(
          value -> System.out.println("Final MCP call arguments: " + value.arguments()));
  event
      .responseMcpCallInProgress()
      .ifPresent(value -> System.out.println("Running MCP tool for item: " + value.itemId()));
  event
      .responseMcpCallCompleted()
      .ifPresent(value -> System.out.println("MCP tool call completed: " + value.itemId()));
  event
      .responseOutputItemDone()
      .ifPresent(
          done -> {
            done.item()
                .mcpCall()
                .ifPresent(
                    call -> {
                      if (call.id().isBlank()
                          || call.error().isPresent()
                          || call.output().filter(output -> !output.isBlank()).isEmpty())
                        throw new IllegalStateException("MCP tool call failed");
                      if (!completedCalls.add(call.id()))
                        throw new IllegalStateException("Duplicate MCP result");
                      System.out.println(
                          "MCP output from "
                              + call.serverLabel()
                              + "."
                              + call.name()
                              + ": "
                              + call.output().orElseThrow());
                    });
            done.item()
                .realtimeConversationItemAssistantMessage()
                .ifPresent(
                    item ->
                        System.out.println(
                            "Assistant: "
                                + item.content().stream()
                                    .map(content -> content.text().orElse(""))
                                    .collect(java.util.stream.Collectors.joining())));
          });
  if (event.responseDone().isPresent()) {
    var response = event.responseDone().orElseThrow().response();
    if (responseCompleted
        || !response.status().filter(RealtimeResponse.Status.COMPLETED::equals).isPresent())
      throw new IllegalStateException("Realtime response did not complete");
    for (var item : response.output().orElseThrow())
      item.mcpCall()
          .ifPresent(
              call -> {
                if (call.id().isBlank() || !expectedCalls.add(call.id()))
                  throw new IllegalStateException("Invalid MCP call identity");
              });
    if (expectedCalls.isEmpty())
      throw new IllegalStateException("The response did not call an MCP tool");
    responseCompleted = true;
  }
  if (responseCompleted && expectedCalls.equals(completedCalls)) {
    System.out.println("Realtime turn complete.");
    break;
  }
}
```

```csharp
using System.Diagnostics.CodeAnalysis;
using System.Text;
using System.Text.Json;
using OpenAI.Realtime;
#pragma warning disable OPENAI002

namespace OpenAI.Docs.Examples.RealtimeListenForMcpEvents;

internal static class RealtimeListenForMcpEvents
{
    public static void LogMcpEvent(RealtimeServerUpdate update)
    {
        switch (update)
        {
            case RealtimeServerUpdateMcpListToolsInProgress listing:
                Console.WriteLine($"Listing MCP tools for item: {listing.ItemId}");
                break;
            case RealtimeServerUpdateMcpListToolsCompleted listing:
                Console.WriteLine($"MCP tool listing complete for item: {listing.ItemId}");
                break;
            case RealtimeServerUpdateConversationItemDone done
                when done.Item is RealtimeMcpToolDefinitionListItem list:
                string toolNames = string.Join(", ", list.ToolDefinitions.Select(tool => tool.Name));
                Console.WriteLine($"MCP tools ready on {list.ServerLabel}: {toolNames}");
                break;
            case RealtimeServerUpdateResponseMcpCallArgumentsDone arguments:
                Console.WriteLine($"Final MCP call arguments: {arguments.ToolArguments}");
                break;
            case RealtimeServerUpdateResponseMcpCallInProgress running:
                Console.WriteLine($"Running MCP tool for item: {running.ItemId}");
                break;
            case RealtimeServerUpdateResponseMcpCallCompleted completed:
                Console.WriteLine($"MCP tool call completed: {completed.ItemId}");
                break;
            case RealtimeServerUpdateResponseOutputItemDone done when done.Item is RealtimeMcpToolCallItem item:
                Console.WriteLine($"MCP output from {item.ServerLabel}.{item.ToolName}: {item.ToolOutput}");
                break;
            case RealtimeServerUpdateResponseOutputItemDone done when done.Item is RealtimeMessageItem message:
                Console.WriteLine("Assistant: " + string.Concat(message.Content
                    .OfType<RealtimeOutputTextMessageContentPart>().Select(part => part.Text)));
                break;
        }
    }

}
#pragma warning restore OPENAI002
```

```ruby
completed_events = {}
expected_calls = []
completed_calls = {}
complete = connection.find do |event|
  case event
  when OpenAI::Realtime::McpListToolsInProgress
    puts("Listing MCP tools for item: #{event.item_id}")
  when OpenAI::Realtime::McpListToolsFailed
    raise "MCP tool listing failed for item: #{event.item_id}"
  when OpenAI::Realtime::McpListToolsCompleted
    puts("MCP tools ready for item: #{event.item_id}")
    connection.response.create(
      output_modalities: [:text],
      input: [
        {
          type: :message,
          role: :user,
          content: [
            {
              type: :input_text,
              text: "Which Realtime API transport should browser clients use?"
            }
          ]
        }
      ],
      tool_choice: :required,
      parallel_tool_calls: false
    )
  when OpenAI::Realtime::ConversationItemDone
    item = event.item
    case item
    when OpenAI::Realtime::RealtimeMcpListTools
      names = item.tools.map(&:name).join(", ")
      puts("MCP tools ready on #{item.server_label}: #{names}")
    when OpenAI::Realtime::RealtimeMcpApprovalRequest
      puts("Approval required for: #{item.name} #{item.arguments}")
    end
  when OpenAI::Realtime::ResponseMcpCallArgumentsDone
    puts("Final MCP call arguments: #{event.arguments}")
  when OpenAI::Realtime::ResponseMcpCallInProgress
    puts("Running MCP tool for item: #{event.item_id}")
  when OpenAI::Realtime::ResponseMcpCallCompleted
    puts("MCP tool call completed: #{event.item_id}")
  when OpenAI::Realtime::ResponseMcpCallFailed
    raise "MCP tool call failed: #{event.item_id}"
  when OpenAI::Realtime::ResponseOutputItemDoneEvent
    item = event.item
    case item
    when OpenAI::Realtime::RealtimeMcpToolCall
      raise "MCP tool call failed" if item.error || item.output.nil?

      completed_calls[item.id] = true
      puts("MCP output from #{item.server_label}.#{item.name}: #{item.output}")
    when OpenAI::Realtime::RealtimeConversationItemAssistantMessage
      text = item.content.filter_map do |content|
        content.text if content.type == :output_text
      end.join
      puts("Assistant: #{text}")
    end
  when OpenAI::Realtime::RealtimeErrorEvent
    raise "Realtime API error: #{event.error.message}"
  when OpenAI::Realtime::ResponseDoneEvent
    raise "Realtime response did not complete" unless event.response.status == :completed

    expected_calls.replace(Array(event.response.output).grep(OpenAI::Realtime::RealtimeMcpToolCall).map(&:id))
    raise "The response did not call an MCP tool" if expected_calls.empty?

    completed_events[:response] = true
  end
  if completed_events[:response] && expected_calls.all? { |id| completed_calls[id] }
    puts("Realtime turn complete.")
    true
  else
    false
  end
end
raise "Connection closed before the MCP tool result arrived" unless complete
```


## Common failures

- [`mcp_list_tools.failed`](https://developers.openai.com/api/reference/resources/realtime/server-events#mcp_list_tools.failed): the Realtime API couldn't import tools from the remote server or connector. Check `server_url` or `connector_id`, authentication, server connectivity, and any `allowed_tools` names you specified.
- [`response.mcp_call.failed`](https://developers.openai.com/api/reference/resources/realtime/server-events#response.mcp_call.failed): the model selected a tool, but the tool call didn't complete. Inspect the event payload and the later `mcp_call` item for MCP protocol, execution, or transport errors.
- `mcp_approval_request` with no matching `mcp_approval_response`: the tool call can't continue until your client explicitly approves or rejects it.
- A turn starts while `mcp_list_tools.in_progress` is still active: only tools that have already finished loading are eligible for that turn.
- A response uses `tool_choice: "required"` but no tools are currently available: the model has nothing eligible to call. Wait for `mcp_list_tools.completed`, confirm that at least one tool was imported, or use a different `tool_choice` for turns that don't require a tool.
- MCP tool definition validation fails before import starts: common causes are a duplicate `server_label` in the same `tools` array, setting both `server_url` and `connector_id`, omitting both of them on the initial session creation request, using an invalid `connector_id`, or sending both `authorization` and `headers.Authorization`. For connectors, don't send `headers.Authorization` at all.

## Approve or reject MCP tool calls

If a tool requires approval, the Realtime API inserts an `mcp_approval_request` item into the conversation. **To continue**, send a new [`conversation.item.create`](https://developers.openai.com/api/reference/resources/realtime/client-events#conversation.item.create) event whose `item.type` is `mcp_approval_response`.

Approve an MCP request

```typescript
function approveMcpRequest(approvalRequestId: string) {
  const event = {
    type: "conversation.item.create",
    item: {
      type: "mcp_approval_response",
      approval_request_id: approvalRequestId,
      approve: true,
    },
  };

  ws.send(JSON.stringify(event));
}
```

```python
# Use the ID from the received MCP approval-request item.
def approve_mcp_request(ws, approval_request_id):
    event = {
        "type": "conversation.item.create",
        "item": {
            "type": "mcp_approval_response",
            "approval_request_id": approval_request_id,
            "approve": True,
        },
    }

    ws.send(json.dumps(event))
```

```go
// Call with the approval request received in conversation.item.done.
func approveDocumentationSearch(
	ctx context.Context,
	conn *realtime.RealtimeConnection,
	request realtime.RealtimeMcpApprovalRequest,
) error {
	// This example permits only a read-only search of the OpenAI documentation.
	if request.ID == "" || request.ServerLabel != "openai_docs" || request.Name != "search_openai_docs" {
		return fmt.Errorf("unapproved tool requested")
	}
	// Derive a distinct item ID within the API's 32-character limit.
	approvalID := sha256.Sum256([]byte(request.ID))
	return conn.Send(ctx, realtime.RealtimeClientEventParamOfConversationItemCreate(realtime.RealtimeMcpApprovalResponseParam{
		ID:                fmt.Sprintf("%x", approvalID[:16]),
		ApprovalRequestID: request.ID,
		Approve:           true,
	}))
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.core.JsonMissing;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import com.openai.models.responses.ToolChoiceOptions;

// Replace https://mcp.example.com/mcp with your company's MCP server URL.

static void approveMcpRequest(RealtimeConnection connection, String approvalRequestId)
    throws Exception {
  send(
      connection,
      RealtimeClientEvent.ofConversationItemCreate(
          ConversationItemCreateEvent.builder()
              .item(
                  RealtimeMcpApprovalResponse.builder()
                      .id(java.util.UUID.randomUUID().toString().replace("-", ""))
                      .approvalRequestId(approvalRequestId)
                      .approve(true)
                      .build())
              .build()));
}

// Retry only explicit admission rejections; these guarantee nothing was sent.
private static void send(RealtimeConnection connection, RealtimeClientEvent event)
    throws Exception {
  long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(5);
  while (true) {
    try {
      connection.send(event);
      return;
    } catch (com.openai.core.http.WebSocketWriteNotAttempted.Busy busy) {
      if (System.nanoTime() >= deadline) throw busy;
      Thread.sleep(10);
    }
  }
}
```

```csharp
using System.Text.Json;
using OpenAI.Realtime;

#pragma warning disable OPENAI002
// Connect to the official OpenAI documentation MCP server.

internal static async Task ApproveMcpRequestAsync(RealtimeSessionClient session, string approvalRequestId, CancellationToken cancellationToken)
{
    await session.SendCommandAsync(new RealtimeClientCommandConversationItemCreate(new RealtimeMcpToolCallApprovalResponseItem(approvalRequestId, true)
    {
        Id = Guid.NewGuid().ToString("N")
    }), cancellationToken);
}
```

```ruby
# Use the ID from the received MCP approval-request item.
approval_request_id = item.id

connection.conversation.items.create(
  type: :mcp_approval_response,
  id: "approval_#{SecureRandom.hex(8)}",
  approval_request_id: approval_request_id,
  approve: true
)
```


If you reject the request, set `approve` to `false` and optionally include a `reason`.

## Use MCP for one response only

If MCP should **only be available for a single turn**, attach the same MCP tool object to `response.tools` instead of `session.tools`:

Add MCP tools on one response

```typescript
const event = {
  type: "response.create",
  response: {
    output_modalities: ["text"],
    tool_choice: "required",
    parallel_tool_calls: false,
    input: [
      {
        type: "message",
        role: "user",
        content: [
          {
            type: "input_text",
            text: "Which transport should I use for browser clients in the Realtime API?",
          },
        ],
      },
    ],
    tools: [
      {
        type: "mcp",
        server_label: "openai_docs",
        server_url: "https://developers.openai.com/mcp",
        allowed_tools: ["search_openai_docs", "fetch_openai_doc"],
        require_approval: "never",
      },
    ],
  },
};

ws.send(JSON.stringify(event));
```

```python
event = {
    "type": "response.create",
    "response": {
        "output_modalities": ["text"],
        "tool_choice": "required",
        "parallel_tool_calls": False,
        "input": [
            {
                "type": "message",
                "role": "user",
                "content": [
                    {
                        "type": "input_text",
                        "text": "Which transport should I use for browser clients in the Realtime API?",
                    }
                ],
            }
        ],
        "tools": [
            {
                "type": "mcp",
                "server_label": "openai_docs",
                "server_url": "https://developers.openai.com/mcp",
                "allowed_tools": ["search_openai_docs", "fetch_openai_doc"],
                "require_approval": "never",
            }
        ],
    },
}

ws.send(json.dumps(event))
```

```go
// input contains the conversation items for this response.
if err := conn.Send(ctx, realtime.RealtimeClientEventUnionParam{
	OfResponseCreate: &realtime.ResponseCreateEventParam{
		Response: realtime.RealtimeResponseCreateParams{
			ParallelToolCalls: openai.Bool(false),
			Input:             input,
			OutputModalities:  []string{"text"},
			ToolChoice: realtime.RealtimeResponseCreateParamsToolChoiceUnion{
				OfToolChoiceMode: param.NewOpt[responses.ToolChoiceOptions]("required"),
			},
			Tools: []realtime.RealtimeResponseCreateParamsToolUnion{
				{
					OfMcp: &realtime.RealtimeResponseCreateMcpToolParam{
						ServerLabel: "openai_docs",
						ServerURL:   openai.String("https://developers.openai.com/mcp"),
						AllowedTools: realtime.RealtimeResponseCreateMcpToolAllowedToolsUnionParam{
							OfMcpAllowedTools: []string{"search_openai_docs", "fetch_openai_doc"},
						},
						RequireApproval: realtime.RealtimeResponseCreateMcpToolRequireApprovalUnionParam{
							OfMcpToolApprovalSetting: openai.String("never"),
						},
					},
				},
			},
		},
	},
}); err != nil {
	return err
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.core.JsonMissing;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.util.List;

connection.send(
    RealtimeClientEvent.ofResponseCreate(
        ResponseCreateEvent.builder()
            .response(
                RealtimeResponseCreateParams.builder()
                    .toolChoice(com.openai.models.responses.ToolChoiceOptions.REQUIRED)
                    .parallelToolCalls(false)
                    .metadata(
                        RealtimeResponseCreateParams.Metadata.builder()
                            .putAdditionalProperty(
                                "topic", com.openai.core.JsonValue.from("mcp_initial"))
                            .build())
                    .addOutputModality(RealtimeResponseCreateParams.OutputModality.TEXT)
                    .addInput(
                        RealtimeConversationItemUserMessage.builder()
                            .object_(JsonMissing.of())
                            .addContent(
                                RealtimeConversationItemUserMessage.Content.builder()
                                    .type(
                                        RealtimeConversationItemUserMessage.Content.Type
                                            .INPUT_TEXT)
                                    .text(
                                        "Which transport should I use for browser clients in the Realtime API?")
                                    .build())
                            .build())
                    .addTool(
                        RealtimeResponseCreateMcpTool.builder()
                            .serverLabel("openai_docs")
                            .serverUrl("https://developers.openai.com/mcp")
                            .allowedToolsOfMcp(
                                List.of("search_openai_docs", "fetch_openai_doc"))
                            .requireApproval(
                                RealtimeResponseCreateMcpTool.RequireApproval
                                    .McpToolApprovalSetting.NEVER)
                            .build())
                    .build())
            .build()));
```

```csharp
using System.Text.Json;
using OpenAI.Realtime;

#pragma warning disable OPENAI002

await session.SendCommandAsync(new RealtimeClientCommandResponseCreate
{
    ResponseOptions = new()
    {
        Metadata = new Dictionary<string, BinaryData> { ["topic"] = BinaryData.FromObjectAsJson("mcp_initial") },
        ToolChoice = RealtimeDefaultToolChoice.Required,
        OutputModalities =
        {
            RealtimeOutputModality.Text
        },
        InputItems =
        {
            RealtimeItem.CreateUserMessageItem("Which transport should I use for browser clients in the Realtime API?")
        },
        Tools =
        {
            new RealtimeMcpTool("openai_docs", new Uri("https://developers.openai.com/mcp"))
            {
                AllowedTools = new()
                {
                    ToolNames =
                    {
                        "search_openai_docs",
                        "fetch_openai_doc"
                    }
                },
                ToolCallApprovalPolicy = RealtimeDefaultMcpToolCallApprovalPolicy.NeverRequireApproval
            }
        }
    }
}, timeout.Token);
```

```ruby
connection.response.create(
  output_modalities: [:text],
  tool_choice: :required,
  parallel_tool_calls: false,
  input: [
    {
      type: :message,
      role: :user,
      content: [
        {
          type: :input_text,
          text: "Which Realtime API transport should browser clients use?"
        }
      ]
    }
  ],
  tools: [
    {
      type: :mcp,
      server_label: "openai_docs",
      server_url: "https://developers.openai.com/mcp",
      allowed_tools: ["search_openai_docs", "fetch_openai_doc"],
      require_approval: :never
    }
  ]
)
```


This is useful when only one response needs external context, or when different turns should use different MCP servers.

## Reuse a previously defined server label

`server_label` is the stable handle for a tool definition in the current
Realtime session. After you define a server or connector once with
`server_label` plus `server_url` or `connector_id`, later `session.update` or
`response.create` events can reference only that same `server_label`, and the
Realtime API will reuse the earlier definition instead of requiring you to send
the full tool object again.

Reuse a previously defined connector

```typescript
const event = {
  type: "response.create",
  response: {
    output_modalities: ["text"],
    input: [
      {
        type: "message",
        role: "user",
        content: [
          {
            type: "input_text",
            text: "Check my schedule for this afternoon.",
          },
        ],
      },
    ],
    // Reuses the google_calendar connector defined earlier in this session.
    tools: [
      {
        type: "mcp",
        server_label: "google_calendar",
      },
    ],
  },
};

ws.send(JSON.stringify(event));
```

```python
event = {
    "type": "response.create",
    "response": {
        "output_modalities": ["text"],
        "input": [
            {
                "type": "message",
                "role": "user",
                "content": [
                    {
                        "type": "input_text",
                        "text": "Check my schedule for this afternoon.",
                    }
                ],
            }
        ],
        # Reuses the google_calendar connector defined earlier in this session.
        "tools": [
            {
                "type": "mcp",
                "server_label": "google_calendar",
            }
        ],
    },
}

ws.send(json.dumps(event))
```

```go
// input contains the conversation items for this response.
if err := conn.Send(ctx, realtime.RealtimeClientEventUnionParam{
	OfResponseCreate: &realtime.ResponseCreateEventParam{
		Response: realtime.RealtimeResponseCreateParams{
			OutputModalities: []string{"text"},
			Input:            input,
			Tools: []realtime.RealtimeResponseCreateParamsToolUnion{
				{
					OfMcp: &realtime.RealtimeResponseCreateMcpToolParam{
						ServerLabel: "google_calendar",
					},
				},
			},
			ToolChoice: realtime.RealtimeResponseCreateParamsToolChoiceUnion{
				OfToolChoiceMode: param.NewOpt(responses.ToolChoiceOptions("required")),
			},
		},
	},
}); err != nil {
	return err
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.util.List;

send(
    connection,
    RealtimeClientEvent.ofResponseCreate(
        ResponseCreateEvent.builder()
            .response(
                RealtimeResponseCreateParams.builder()
                    .metadata(
                        RealtimeResponseCreateParams.Metadata.builder()
                            .putAdditionalProperty(
                                "topic", com.openai.core.JsonValue.from("mcp_initial"))
                            .build())
                    .addOutputModality(RealtimeResponseCreateParams.OutputModality.TEXT)
                    .addInput(
                        RealtimeConversationItemUserMessage.builder()
                            .addContent(
                                RealtimeConversationItemUserMessage.Content.builder()
                                    .type(
                                        RealtimeConversationItemUserMessage.Content.Type
                                            .INPUT_TEXT)
                                    .text("Check my schedule for this afternoon.")
                                    .build())
                            .build())
                    .addTool(
                        RealtimeResponseCreateMcpTool.builder()
                            .serverLabel("google_calendar")
                            .build())
                    .build())
            .build()));

// Retry only explicit admission rejections; these guarantee nothing was sent.
private static void send(RealtimeConnection connection, RealtimeClientEvent event)
    throws Exception {
  long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(5);
  while (true) {
    try {
      connection.send(event);
      return;
    } catch (com.openai.core.http.WebSocketWriteNotAttempted.Busy busy) {
      if (System.nanoTime() >= deadline) throw busy;
      Thread.sleep(10);
    }
  }
}
```

```csharp
using OpenAI.Realtime;

#pragma warning disable OPENAI002

await session.SendCommandAsync(new RealtimeClientCommandResponseCreate
{
    ResponseOptions = new()
    {
        Metadata = new Dictionary<string, BinaryData> { ["topic"] = BinaryData.FromObjectAsJson("mcp_initial") },
        OutputModalities =
        {
            RealtimeOutputModality.Text
        },
        InputItems =
        {
            RealtimeItem.CreateUserMessageItem("Check my schedule for this afternoon.")
        },
        Tools =
        {
            new RealtimeMcpTool
            {
                ServerLabel = "google_calendar"
            }
        }
    }
}, timeout.Token);
```

```ruby
connection.response.create(
  output_modalities: [:text],
  input: [
    {
      type: :message,
      role: :user,
      content: [
        {
          type: :input_text,
          text: "Check my schedule this afternoon."
        }
      ]
    }
  ],
  tools: [
    {
      type: :mcp,
      server_label: "google_calendar"
    }
  ]
)
```


This reuse is session-scoped. If you start a new Realtime session, send the
full MCP definition again so the server can import its tool list.