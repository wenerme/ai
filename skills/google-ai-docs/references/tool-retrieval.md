> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Tool retrieval

> **Note:**
>
> Tool retrieval is in [preview](/docs/models#preview) and requires the `v1beta`
> [API version](/api-reference/api-versions). The API surface may change before
> general availability.

Tool retrieval lets Gemini search your tool library and load only the schemas
it needs during a conversation. You declare your tools once and defer the ones
to withhold from the initial context.

A few dozen function declarations can consume tens of thousands of tokens on
every request, and tool selection accuracy drops as the candidate list grows.
Tool retrieval keeps the active tool set small.

Tool retrieval is available on the
[Interactions API](/docs/interactions-overview). The
[`generateContent`](/docs/function-calling?generate-content=true) method doesn't
support it.

## Server-side tool retrieval {#server-side}

To enable server-side retrieval, add `{"type": "tool_search"}` to your `tools`
array and set `defer_loading: true` on each tool to withhold. The model sees
the name and description of each deferred tool, loads the full parameter schema
when needed, and calls the function in a single API request.

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

tools = [
    {"type": "tool_search"},
    {
        "type": "function",
        "name": "convert_currency",
        "description": "Convert an amount from one currency to another.",
        "defer_loading": True,
        "parameters": {
            "type": "object",
            "properties": {
                "amount": {"type": "number"},
                "from_currency": {"type": "string"},
                "to_currency": {"type": "string"},
            },
            "required": ["amount", "from_currency", "to_currency"],
        },
    },
    {
        "type": "function",
        "name": "get_exchange_rate_history",
        "description": "Return historical exchange rates for a currency pair.",
        "defer_loading": True,
        "parameters": {
            "type": "object",
            "properties": {
                "pair": {"type": "string"},
                "days": {"type": "integer"},
            },
            "required": ["pair", "days"],
        },
    },
]

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Convert 100 USD to EUR.",
    tools=tools,
)

for step in interaction.steps:
    print(step.type, getattr(step, "name", ""))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const tools = [
  { type: "tool_search" },
  {
    type: "function",
    name: "convert_currency",
    description: "Convert an amount from one currency to another.",
    defer_loading: true,
    parameters: {
      type: "object",
      properties: {
        amount: { type: "number" },
        from_currency: { type: "string" },
        to_currency: { type: "string" },
      },
      required: ["amount", "from_currency", "to_currency"],
    },
  },
  {
    type: "function",
    name: "get_exchange_rate_history",
    description: "Return historical exchange rates for a currency pair.",
    defer_loading: true,
    parameters: {
      type: "object",
      properties: {
        pair: { type: "string" },
        days: { type: "integer" },
      },
      required: ["pair", "days"],
    },
  },
];

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Convert 100 USD to EUR.",
  tools: tools,
});

for (const step of interaction.steps) {
  console.log(step.type, step.name ?? "");
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Convert 100 USD to EUR.",
    "tools": [
      {"type": "tool_search"},
      {
        "type": "function",
        "name": "convert_currency",
        "description": "Convert an amount from one currency to another.",
        "defer_loading": true,
        "parameters": {
          "type": "object",
          "properties": {
            "amount": {"type": "number"},
            "from_currency": {"type": "string"},
            "to_currency": {"type": "string"}
          },
          "required": ["amount", "from_currency", "to_currency"]
        }
      },
      {
        "type": "function",
        "name": "get_exchange_rate_history",
        "description": "Return historical exchange rates for a currency pair.",
        "defer_loading": true,
        "parameters": {
          "type": "object",
          "properties": {
            "pair": {"type": "string"},
            "days": {"type": "integer"}
          },
          "required": ["pair", "days"]
        }
      }
    ]
  }'
```

### Server-side response format {#server-side-response}

The response includes the internal `tool_search_call` and `tool_search_result`
steps followed by the `function_call` step for your application to execute:

```json
{
  "id": "int_server_111",
  "status": "requires_action",
  "steps": [
    {
      "type": "tool_search_call",
      "id": "tsc_abc123",
      "arguments": {
        "function_names": ["convert_currency"]
      },
      "signature": "CpkBAY89a1..."
    },
    {
      "type": "tool_search_result",
      "call_id": "tsc_abc123",
      "signature": "CrQCAY89a1...",
      "result": [
        {
          "type": "function",
          "name": "convert_currency",
          "parameters": {
            "type": "object",
            "properties": {
              "amount": {"type": "number"},
              "from_currency": {"type": "string"},
              "to_currency": {"type": "string"}
            },
            "required": ["amount", "from_currency", "to_currency"]
          }
        }
      ]
    },
    {
      "type": "function_call",
      "id": "fc_xyz789",
      "name": "convert_currency",
      "arguments": {
        "amount": 100,
        "from_currency": "USD",
        "to_currency": "EUR"
      }
    }
  ]
}
```

The API resolves `tool_search_call` and `tool_search_result` inside the same
request, so you only execute the `function_call` step. Each retrieval step
includes an encrypted `signature` that you must pass back unchanged if you
manage conversation history yourself (see
[Stateless conversations](/docs/tool-retrieval#stateless)).

## Choosing a retrieval mode {#choosing-a-mode}

The Gemini API supports server-side retrieval (default) and client-side
retrieval. Choose a mode based on where your tool registry lives and your
latency budget:

<table>
<thead>
<tr>
<th>

Capability

</th>
<th>

Static tool loading

</th>
<th>

Server-side retrieval

</th>
<th>

Client-side retrieval

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

How tools reach the model

</th>
<th>

All schemas sent on every request

</th>
<th>

Gemini loads deferred schemas on demand

</th>
<th>

Your app returns schemas on demand

</th>
</tr>
<tr>
<td>

Retrieval code you write

</td>
<td>

None

</td>
<td>

None

</td>
<td>

Search, ranking, and filtering logic

</td>
</tr>
<tr>
<td>

Tools declared upfront

</td>
<td>

Yes

</td>
<td>

Yes

</td>
<td>

No

</td>
</tr>
<tr>
<td>

Works with remote MCP servers

</td>
<td>

Yes

</td>
<td>

Yes

</td>
<td>

Not applicable

</td>
</tr>
<tr>
<td>

Extra round trips per search

</td>
<td>

None

</td>
<td>

None

</td>
<td>

One per search

</td>
</tr>
<tr>
<td>

Best for

</td>
<td>

Fewer than 20 stable tools

</td>
<td>

Large, known tool libraries and MCP servers

</td>
<td>

Dynamic registries, namespaces, or per-user tools

</td>
</tr>
</tbody>
</table>

Use server-side retrieval for latency-sensitive apps because searches run
inside one API call.

## Client-side tool retrieval {#client-side}

Client-side retrieval delegates search to your application. Declare a
`tool_search` tool with `execution: "client"`, a `name`, a `description`, and
your search `parameters`. When the model calls it, run your own lookup and
return the matching function declarations in `function_result.result`.

Tools returned this way don't need to appear in your initial `tools` array,
so you can inject tools dynamically during a conversation.

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

tools = [
    {
        "type": "tool_search",
        "execution": "client",
        "name": "search_tool_registry",
        "description": "Search the internal tool registry for functions.",
        "parameters": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "The tool name or capability to look for.",
                },
                "namespace": {
                    "type": "string",
                    "description": "Namespace filter, such as 'billing'.",
                },
            },
            "required": ["query"],
        },
    }
]

# Turn 1: the model calls your search tool.
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Look up the billing history for user 123.",
    tools=tools,
)

for step in interaction.steps:
    if step.type == "function_call" and step.name == "search_tool_registry":
        # Run your own retrieval and return complete function declarations.
        matches = [
            {
                "type": "function",
                "name": "get_billing_history",
                "description": "Retrieve billing history for a user.",
                "parameters": {
                    "type": "object",
                    "properties": {"user_id": {"type": "integer"}},
                    "required": ["user_id"],
                },
            }
        ]

        # Turn 2: return the matching schemas.
        followup = client.interactions.create(
            model="gemini-4-hydrogen",
            previous_interaction_id=interaction.id,
            tools=tools,
            input=[
                {
                    "type": "function_result",
                    "name": step.name,
                    "call_id": step.id,
                    "result": matches,
                }
            ],
        )

        # Turn 3: the model calls the discovered tool.
        for followup_step in followup.steps:
            if followup_step.type == "function_call":
                print(followup_step.name, followup_step.arguments)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const tools = [
  {
    type: "tool_search",
    execution: "client",
    name: "search_tool_registry",
    description: "Search the internal tool registry for functions.",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "The tool name or capability to look for.",
        },
        namespace: {
          type: "string",
          description: "Namespace filter, such as 'billing'.",
        },
      },
      required: ["query"],
    },
  },
];

// Turn 1: the model calls your search tool.
const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Look up the billing history for user 123.",
  tools: tools,
});

for (const step of interaction.steps) {
  if (step.type === "function_call" && step.name === "search_tool_registry") {
    // Run your own retrieval and return complete function declarations.
    const matches = [
      {
        type: "function",
        name: "get_billing_history",
        description: "Retrieve billing history for a user.",
        parameters: {
          type: "object",
          properties: { user_id: { type: "integer" } },
          required: ["user_id"],
        },
      },
    ];

    // Turn 2: return the matching schemas.
    const followup = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      previous_interaction_id: interaction.id,
      tools: tools,
      input: [
        {
          type: "function_result",
          name: step.name,
          call_id: step.id,
          result: matches,
        },
      ],
    });

    // Turn 3: the model calls the discovered tool.
    for (const followupStep of followup.steps) {
      if (followupStep.type === "function_call") {
        console.log(followupStep.name, followupStep.arguments);
      }
    }
  }
}
```

REST

```bash
# Turn 1: declare a client-side tool search.
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Look up the billing history for user 123.",
    "tools": [
      {
        "type": "tool_search",
        "execution": "client",
        "name": "search_tool_registry",
        "description": "Search the internal tool registry for functions.",
        "parameters": {
          "type": "object",
          "properties": {
            "query": {"type": "string"},
            "namespace": {"type": "string"}
          },
          "required": ["query"]
        }
      }
    ]
  }'

# Turn 2: return the matching schemas in function_result.
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "previous_interaction_id": "INTERACTION_ID",
    "tools": [
      {
        "type": "tool_search",
        "execution": "client",
        "name": "search_tool_registry",
        "description": "Search the internal tool registry for functions.",
        "parameters": {
          "type": "object",
          "properties": {
            "query": {"type": "string"},
            "namespace": {"type": "string"}
          },
          "required": ["query"]
        }
      }
    ],
    "input": [
      {
        "type": "function_result",
        "name": "search_tool_registry",
        "call_id": "CALL_ID",
        "result": [
          {
            "type": "function",
            "name": "get_billing_history",
            "description": "Retrieve billing history for a user.",
            "parameters": {
              "type": "object",
              "properties": {"user_id": {"type": "integer"}},
              "required": ["user_id"]
            }
          }
        ]
      }
    ]
  }'
```

## Deferring remote MCP servers {#mcp}

Set `defer_loading: true` on an `mcp_server` entry alongside a server-side
`tool_search` to defer every tool that server exposes:

```json
{
  "type": "mcp_server",
  "name": "weather_service",
  "url": "https://gemini-api-demos.uc.r.appspot.com/mcp",
  "defer_loading": true
}
```

When the model retrieves and calls a deferred MCP tool, the API executes it on
the remote server and returns `mcp_server_tool_call` and
`mcp_server_tool_result` steps in the same response. See
[Remote MCP](/docs/function-calling#mcp) for connection setup.

## Configuration options {#configuration}

You can include one `tool_search` entry per request. See the
[Interactions API reference](/api-reference/interactions-api/create-interaction)
for full field schemas.

<table>
<thead>
<tr>
<th>

Field

</th>
<th>

Applies to

</th>
<th>

Behavior

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

`execution`

</th>
<th>

`tool_search`

</th>
<th>

`"server"` (default) or `"client"`.

</th>
</tr>
<tr>
<td>

`name`, `description`, `parameters`

</td>
<td>

Client-side `tool_search`

</td>
<td>

Required for `execution: "client"` (`parameters` optional). Don't set these on a server-side `tool_search`.

</td>
</tr>
<tr>
<td>

`defer_loading`

</td>
<td>

`function`, `mcp_server`

</td>
<td>

Withholds the full parameter schema until retrieved. Requires a server-side `tool_search`.

</td>
</tr>
<tr>
<td>

`short_description`

</td>
<td>

Deferred `function`

</td>
<td>

Optional compact summary shown to the model during retrieval instead of the full `description`. Valid only when `defer_loading: true`.

</td>
</tr>
</tbody>
</table>

Use `short_description` when a function has a long `description` that would
bloat the deferred tool list:

```json
{
  "type": "function",
  "name": "convert_currency",
  "description": "Convert an amount between currencies using live mid-market rates, with optional rounding and historical date lookup.",
  "short_description": "Convert an amount between currencies.",
  "defer_loading": true,
  "parameters": { ... }
}
```

## Multi-turn conversations {#multi-turn}

When you chain turns with `previous_interaction_id`, the API stores prior
steps, including `tool_search_call` and `tool_search_result`.

### Send the full `tools` array on every request {#resend-tools}

The API doesn't persist tool declarations across turns. Pass your full `tools`
array (including `tool_search`, deferred tools, and loaded tools) on every
request, including follow-up turns that return a `function_result`:

Python

```python
fc_step = next(s for s in interaction.steps if s.type == "function_call")

followup = client.interactions.create(
    model="gemini-4-hydrogen",
    previous_interaction_id=interaction.id,
    tools=tools,
    input=[
        {
            "type": "function_result",
            "name": fc_step.name,
            "call_id": fc_step.id,
            "result": [{"type": "text", "text": '{"amount": 92.4, "currency": "EUR"}'}],
        }
    ],
)

print(followup.output_text)
```

JavaScript

```javascript
const fcStep = interaction.steps.find((s) => s.type === "function_call");

const followup = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  previous_interaction_id: interaction.id,
  tools: tools,
  input: [
    {
      type: "function_result",
      name: fcStep.name,
      call_id: fcStep.id,
      result: [{ type: "text", text: '{"amount": 92.4, "currency": "EUR"}' }],
    },
  ],
});

console.log(followup.output_text);
```

### Stateless conversations {#stateless}

If you manage history yourself with `store=false` (see
[Stateless function calling](/docs/function-calling#stateless-function-calling)),
append every model-generated step from the response to your history unchanged:

*   Keep both `tool_search_call` and `tool_search_result` steps in their
    original order before the `function_call` step.
*   Preserve the `signature` field on `tool_search_call`, `tool_search_result`,
    `thought`, and `function_call` steps.
*   Use an SDK version that supports `tool_search_call` and
    `tool_search_result` steps so serialization doesn't drop them.

Omitting `tool_search_call` or stripping `signature` from any step returns a
`400` error when you send back `function_result`. Omitting `tool_search_result`
doesn't return an error, but drops the loaded schemas from context.

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

tools = [
    {"type": "tool_search"},
    {
        "type": "function",
        "name": "convert_currency",
        "description": "Convert an amount from one currency to another.",
        "defer_loading": True,
        "parameters": {
            "type": "object",
            "properties": {
                "amount": {"type": "number"},
                "from_currency": {"type": "string"},
                "to_currency": {"type": "string"},
            },
            "required": ["amount", "from_currency", "to_currency"],
        },
    },
]

history = [
    {
        "type": "user_input",
        "content": [{"type": "text", "text": "Convert 100 USD to EUR."}],
    }
]

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    input=history,
    tools=tools,
)

for step in interaction.steps:
    history.append(step.model_dump())

fc_step = next(s for s in interaction.steps if s.type == "function_call")
history.append({
    "type": "function_result",
    "name": fc_step.name,
    "call_id": fc_step.id,
    "result": [{"type": "text", "text": '{"amount": 92.4, "currency": "EUR"}'}],
})

final_interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    input=history,
    tools=tools,
)

print(final_interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const tools = [
  { type: "tool_search" },
  {
    type: "function",
    name: "convert_currency",
    description: "Convert an amount from one currency to another.",
    defer_loading: true,
    parameters: {
      type: "object",
      properties: {
        amount: { type: "number" },
        from_currency: { type: "string" },
        to_currency: { type: "string" },
      },
      required: ["amount", "from_currency", "to_currency"],
    },
  },
];

const history = [
  {
    type: "user_input",
    content: [{ type: "text", text: "Convert 100 USD to EUR." }],
  },
];

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  input: history,
  tools: tools,
});

history.push(...interaction.steps);

const fcStep = interaction.steps.find((s) => s.type === "function_call");
history.push({
  type: "function_result",
  name: fcStep.name,
  call_id: fcStep.id,
  result: [{ type: "text", text: '{"amount": 92.4, "currency": "EUR"}' }],
});

const finalInteraction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  input: history,
  tools: tools,
});

console.log(finalInteraction.output_text);
```

## Pricing and token usage {#pricing}

Tool retrieval has no separate charge. All tokens are billed at the standard
input, cached, and output rates for the model you call (see
[Pricing](/docs/pricing)).

*   Deferred tools add only their name and `short_description` (or the first
    sentence of `description`) to `total_input_tokens`. Parameter schemas are
    not billed until loaded.
*   Each server-side search triggers an extra model call inside the request
    with the full context plus loaded schemas. Those prompt tokens are reported
    in `total_tool_use_tokens` and billed at the input rate.
*   Retrieved schemas append inline in the conversation rather than mutating
    the prompt prefix, so [implicit caching](/docs/caching) continues to apply
    once your prefix meets the model's minimum cacheable size. Deferring tools
    also shrinks your prompt, which can drop a medium prompt below that minimum
    size.

Tool retrieval saves tokens when you have a large tool library and each request
uses only a few tools. With small libraries or very long contexts that search
on every turn, static loading can cost less.

## Supported models {#supported-models}

Tool retrieval is supported on the following models:

*   [`gemini-4-carbon`](/docs/models/gemini-4-carbon)
*   [`gemini-4-neon`](/docs/models/gemini-4-neon)
*   [`gemini-helium`](/docs/models/gemini-helium)
*   [`gemini-4-hydrogen`](/docs/models/gemini-4-hydrogen)
*   [`gemini-3.8-flash`](/docs/models/gemini-3.8-flash)
*   [`gemini-3.6-flash`](/docs/models/gemini-3.6-flash)

## Common errors {#errors}

<table>
<thead>
<tr>
<th>

Error

</th>
<th>

Cause

</th>
<th>

Resolution

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

`tool_search tool must be specified when using defer_loading.` or `When defer_loading is set on a FunctionDeclaration, a Tool with tool_search must also be provided in the request.`

</th>
<th>

A tool sets `defer_loading: true`, but the request has no server-side `tool_search` (for example, `execution: "client"` is used or `tool_search` was omitted on a follow-up turn).

</th>
<th>

Include `{"type": "tool_search"}` in `tools` on every request, or remove `defer_loading`.

</th>
</tr>
<tr>
<td>

`Server side tool call context must be circulated when using deferred loading functions.`

</td>
<td>

In a stateless request, a `tool_search_call` step was omitted, or the model called a deferred tool by name without searching first.

</td>
<td>

Replay all `tool_search_call` and `tool_search_result` steps unchanged, and don't defer tools named in your system instructions.

</td>
</tr>
<tr>
<td>

`Tool call part is missing thought_signature.` or `Function call is missing a thought_signature in functionCall parts.`

</td>
<td>

A replayed `tool_search_call`, `tool_search_result`, `thought`, or `function_call` step is missing its `signature` field.

</td>
<td>

Append response steps to your history unchanged with `signature` intact.

</td>
</tr>
<tr>
<td>

`deferred loading is not supported for this model`

</td>
<td>

The target model doesn't support tool retrieval.

</td>
<td>

Use one of the [supported models](/docs/tool-retrieval#supported-models).

</td>
</tr>
</tbody>
</table>

See [API errors](/docs/api-errors) for the full list of API error codes.

## Best practices {#best-practices}

*   Keep your most-used tools loaded. Leave `defer_loading` unset on the core
    tools used on most turns and defer the long tail.
*   Keep tools mentioned by name loaded. Don't defer tools that appear by name
    in your system instructions or tool outputs, or the model may call them
    without searching first.
*   Send full parameter schemas for deferred tools. Unloaded schemas aren't
    billed, and omitting `parameters` leaves the model unable to call the tool
    after retrieval.
*   Prefix similar tool names by service (for example, `billing_get_customer`
    and `crm_get_customer`) and name the service at the start of
    `short_description`.
*   In client-side retrieval, list searchable namespaces in `description`,
    return function declarations as objects (not JSON strings), and return a
    short message listing available categories when a search finds no match.
*   Inspect `interaction.steps` for `function_call` steps on every response
    rather than checking `interaction.status` alone, because `status` isn't
    always `requires_action` when a `function_call` is returned.

## Limitations {#limitations}

*   Supported on the Interactions API only (`v1beta`). `generateContent` doesn't
    support tool retrieval.
*   Server-side and client-side retrieval can't be combined in the same
    request.
*   `defer_loading` applies to server-side retrieval only.
*   The model may issue multiple search calls in one turn when it needs several
    tools.
*   Loaded tools stay in context for the rest of the conversation and can't be
    unloaded.
*   A search query that matches no deferred tool produces a text response
    instead of a structured error.

## What's next {#whats-next}

*   Learn the basics in the [Function calling](/docs/function-calling) guide.
*   Combine tool retrieval with built-in tools using
    [Multi-tool use](/docs/function-calling#native-tools).
*   Browse all [Tools](/docs/tools).
*   Reduce repeated input costs with [Context caching](/docs/caching).
