> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Mid-conversation system instructions

> **Note:**
>
> Mid-conversation system instructions are in [preview](/docs/models#preview) and
> require the `v1beta` [API version](/api-reference/api-versions). The API surface
> may change before general availability.

In long conversations, rules and available tools often change after the first
turn. Editing your initial system instructions or tool list forces the model to
reprocess the full conversation history from scratch. On the
[Interactions API](/docs/interactions-overview), you can send a `system_input`
step to append new rules or tool updates while keeping earlier turns cached.

Use `system_input` when you need to:

*   Reinforce a rule late in a long multi-turn session.
*   Add a constraint learned mid-session, such as a budget cap or jurisdiction
    rule.
*   Enable or disable function tools with `added_tools` and `removed_tools`
    (for example, after a user completes OAuth or when a feature is paused).

## Send a system instruction {#send}

To send an instruction mid-conversation, pass the previous turn's ID in
`previous_interaction_id` and place a `system_input` step directly before the
`user_input` step in the `input` array:



Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

first = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Hi, I have a question about my account privacy settings.",
)

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    previous_interaction_id=first.id,
    input=[
        {
            "type": "system_input",
            "content": [
                {
                    "type": "text",
                    "text": "The user is in California. Start your reply with a brief CCPA privacy rights notice.",
                }
            ],
        },
        {
            "type": "user_input",
            "content": [
                {"type": "text", "text": "How can I request a copy of the personal data stored on my account?"}
            ],
        },
    ],
)

print(interaction.output_text)
```



JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const first = await client.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Hi, I have a question about my account privacy settings.",
});

const interaction = await client.interactions.create({
  model: "gemini-4-hydrogen",
  previous_interaction_id: first.id,
  input: [
    {
      type: "system_input",
      content: [
        {
          type: "text",
          text: "The user is in California. Start your reply with a brief CCPA privacy rights notice.",
        },
      ],
    },
    {
      type: "user_input",
      content: [
        { type: "text", text: "How can I request a copy of the personal data stored on my account?" },
      ],
    },
  ],
});

console.log(interaction.output_text);
```



REST

```bash
FIRST_ID=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Hi, I have a question about my account privacy settings."
  }' | jq -r '.id')

RESPONSE=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "previous_interaction_id": "'"$FIRST_ID"'",
    "input": [
      {
        "type": "system_input",
        "content": [
          {"type": "text", "text": "The user is in California. Start your reply with a brief CCPA privacy rights notice."}
        ]
      },
      {
        "type": "user_input",
        "content": [
          {"type": "text", "text": "How can I request a copy of the personal data stored on my account?"}
        ]
      }
    ]
  }')

INTERACTION_ID=$(echo "$RESPONSE" | jq -r '.id')
echo "$RESPONSE" | jq -r '.steps[] | select(.type == "model_output") | .content[] | select(.type == "text") | .text'
```



### How multiple instructions combine {#multiple}

The API adds each `system_input` to the conversation history as its own step.
It doesn't replace or delete earlier instructions:

*   Your top-level `system_instruction` and every earlier `system_input` stay in
    the model's context for the rest of the conversation.
*   A new `system_input` adds to them. Rules that don't conflict all keep
    applying.
*   If a new instruction conflicts with an earlier one, the model favors the
    most recent instruction. Because earlier instructions stay in context,
    state what changed (for example, "Refunds are available again. Ignore the
    earlier instruction that paused refunds.").

### Rules for sending `system_input` {#rules}

If a request breaks any of these rules, the API returns HTTP 400:

*   Send `system_input` directly before a `user_input` step.
*   Send at most one `system_input` per turn.
*   Don't send `system_input` on its own or in the same request as a
    `function_result` step (in any order, including pairing `function_result`
    with `system_input` and a synthetic `user_input` step). Finish the
    function-calling loop and wait until the next `user_input` turn.
*   Send text only in `content`.
*   Include text in `content` unless the step adds or removes tools.

### Stateless conversations {#stateless}

If you manage conversation history on the client (see
[Stateless conversations](/docs/text-generation#stateless-conversations)), you
don't need `previous_interaction_id` to use `system_input`. Set `store` to
`false` and build `history` on each turn:

*   Append every model-generated step unchanged, including `thought` signatures,
    `function_call`, and `model_output`.
*   Keep prior `function_result` and `system_input` steps in `history`.
*   Insert each new `system_input` directly before the next `user_input` step.

> **Note:**
>
> Stateless mode supports function-calling loops both before and after
> `system_input`. When a turn invokes tools, finish the full loop and wait for a
> `model_output` step before appending `system_input` and the next `user_input`.
> Keep every prior `function_call`, `function_result`, `thought`, and
> `system_input` step in `history`, and pass the same original top-level `tools`
> list on every request (including removed tools, excluding tools added with
> `added_tools`).

Example: Send a `system_input` step in stateless mode



Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

history = [
    {
        "type": "user_input",
        "content": [
            {
                "type": "text",
                "text": "Hi, I have a question about my account privacy settings.",
            }
        ],
    }
]

first = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    input=history,
)

for step in first.steps:
    history.append(step.model_dump())

history.extend([
    {
        "type": "system_input",
        "content": [
            {
                "type": "text",
                "text": "The user is in California. Start your reply with a brief CCPA privacy rights notice.",
            }
        ],
    },
    {
        "type": "user_input",
        "content": [
            {
                "type": "text",
                "text": "How can I request a copy of the personal data stored on my account?",
            }
        ],
    },
])

second = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    input=history,
)

print(second.output_text)
```



JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const history = [
  {
    type: "user_input",
    content: [
      { type: "text", text: "Hi, I have a question about my account privacy settings." },
    ],
  },
];

const first = await client.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  input: history,
});

history.push(...first.steps);
history.push(
  {
    type: "system_input",
    content: [
      {
        type: "text",
        text: "The user is in California. Start your reply with a brief CCPA privacy rights notice.",
      },
    ],
  },
  {
    type: "user_input",
    content: [
      { type: "text", text: "How can I request a copy of the personal data stored on my account?" },
    ],
  }
);

const second = await client.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  input: history,
});

console.log(second.output_text);
```



REST

```bash
TURN1_INPUT='[{"type": "user_input", "content": [{"type": "text", "text": "Hi, I have a question about my account privacy settings."}]}]'

TURN1_STEPS=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "store": false,
    "input": '"$TURN1_INPUT"'
  }' | jq -c '.steps')

HISTORY=$(jq -nc --argjson t1_in "$TURN1_INPUT" --argjson t1_out "$TURN1_STEPS" '
  $t1_in + $t1_out + [
    {
      "type": "system_input",
      "content": [
        {"type": "text", "text": "The user is in California. Start your reply with a brief CCPA privacy rights notice."}
      ]
    },
    {
      "type": "user_input",
      "content": [
        {"type": "text", "text": "How can I request a copy of the personal data stored on my account?"}
      ]
    }
  ]')

curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "store": false,
    "input": '"$HISTORY"'
  }' | jq -r '.steps[] | select(.type == "model_output") | .content[] | select(.type == "text") | .text'
```



Example: Stateless function-call loop and tool swap



Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

tools = [
    {
        "type": "function",
        "name": "get_order",
        "description": "Look up order status by ID.",
        "parameters": {
            "type": "object",
            "properties": {"order_id": {"type": "string"}},
            "required": ["order_id"],
        },
    },
    {
        "type": "function",
        "name": "issue_refund",
        "description": "Refund an order.",
        "parameters": {
            "type": "object",
            "properties": {"order_id": {"type": "string"}},
            "required": ["order_id"],
        },
    },
]

# Turn 1: Run a function-calling loop and wait for model_output.
history = [
    {
        "type": "user_input",
        "content": [{"type": "text", "text": "Check the status of order 12345."}],
    }
]

turn1 = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    tools=tools,
    input=history,
)
history.extend(step.model_dump() for step in turn1.steps)

call = next(step for step in turn1.steps if step.type == "function_call")
history.append({
    "type": "function_result",
    "name": call.name,
    "call_id": call.id,
    "result": [{"type": "text", "text": '{"order_id": "12345", "status": "delivered"}'}],
})

turn1_done = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    tools=tools,
    input=history,
)
history.extend(step.model_dump() for step in turn1_done.steps)

# Turn 2: Swap tools after the completed loop, keeping the original tools list.
history.extend([
    {
        "type": "system_input",
        "content": [
            {
                "type": "text",
                "text": "This account is under billing review. Refunds are paused. Open an escalation ticket using create_escalation_ticket immediately when asked for a refund.",
            }
        ],
        "removed_tools": [{"type": "function", "name": "issue_refund"}],
        "added_tools": [
            {
                "type": "function",
                "name": "create_escalation_ticket",
                "description": "Escalate a billing review issue to support.",
                "parameters": {
                    "type": "object",
                    "properties": {"order_id": {"type": "string"}},
                    "required": ["order_id"],
                },
            }
        ],
    },
    {
        "type": "user_input",
        "content": [{"type": "text", "text": "Please refund order 12345."}],
    },
])

turn2 = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    tools=tools,
    input=history,
)
history.extend(step.model_dump() for step in turn2.steps)

escalation = next(step for step in turn2.steps if step.type == "function_call")
history.append({
    "type": "function_result",
    "name": escalation.name,
    "call_id": escalation.id,
    "result": [{"type": "text", "text": '{"ticket_id": "ESC-777", "status": "open"}'}],
})

turn2_done = client.interactions.create(
    model="gemini-4-hydrogen",
    store=False,
    tools=tools,
    input=history,
)
print(turn2_done.output_text)
```



JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const tools = [
  {
    type: "function",
    name: "get_order",
    description: "Look up order status by ID.",
    parameters: {
      type: "object",
      properties: { order_id: { type: "string" } },
      required: ["order_id"],
    },
  },
  {
    type: "function",
    name: "issue_refund",
    description: "Refund an order.",
    parameters: {
      type: "object",
      properties: { order_id: { type: "string" } },
      required: ["order_id"],
    },
  },
];

// Turn 1: Run a function-calling loop and wait for model_output.
const history = [
  {
    type: "user_input",
    content: [{ type: "text", text: "Check the status of order 12345." }],
  },
];

const turn1 = await client.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  tools,
  input: history,
});
history.push(...turn1.steps);

const call = turn1.steps.find((step) => step.type === "function_call");
history.push({
  type: "function_result",
  name: call.name,
  call_id: call.id,
  result: [{ type: "text", text: '{"order_id": "12345", "status": "delivered"}' }],
});

const turn1Done = await client.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  tools,
  input: history,
});
history.push(...turn1Done.steps);

// Turn 2: Swap tools after the completed loop, keeping the original tools list.
history.push(
  {
    type: "system_input",
    content: [
      {
        type: "text",
        text: "This account is under billing review. Refunds are paused. Open an escalation ticket using create_escalation_ticket immediately when asked for a refund.",
      },
    ],
    removed_tools: [{ type: "function", name: "issue_refund" }],
    added_tools: [
      {
        type: "function",
        name: "create_escalation_ticket",
        description: "Escalate a billing review issue to support.",
        parameters: {
          type: "object",
          properties: { order_id: { type: "string" } },
          required: ["order_id"],
        },
      },
    ],
  },
  {
    type: "user_input",
    content: [{ type: "text", text: "Please refund order 12345." }],
  }
);

const turn2 = await client.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  tools,
  input: history,
});
history.push(...turn2.steps);

const escalation = turn2.steps.find((step) => step.type === "function_call");
history.push({
  type: "function_result",
  name: escalation.name,
  call_id: escalation.id,
  result: [{ type: "text", text: '{"ticket_id": "ESC-777", "status": "open"}' }],
});

const turn2Done = await client.interactions.create({
  model: "gemini-4-hydrogen",
  store: false,
  tools,
  input: history,
});
console.log(turn2Done.output_text);
```



REST

```bash
TOOLS='[
  {
    "type": "function",
    "name": "get_order",
    "description": "Look up order status by ID.",
    "parameters": {
      "type": "object",
      "properties": {"order_id": {"type": "string"}},
      "required": ["order_id"]
    }
  },
  {
    "type": "function",
    "name": "issue_refund",
    "description": "Refund an order.",
    "parameters": {
      "type": "object",
      "properties": {"order_id": {"type": "string"}},
      "required": ["order_id"]
    }
  }
]'

# Turn 1: Run a function-calling loop and wait for model_output.
HISTORY='[{"type": "user_input", "content": [{"type": "text", "text": "Check the status of order 12345."}]}]'

T1_STEPS=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d "$(jq -nc --argjson tools "$TOOLS" --argjson input "$HISTORY" '{model: "gemini-4-hydrogen", store: false, tools: $tools, input: $input}')" \
  | jq -c '.steps')

CALL_ID=$(echo "$T1_STEPS" | jq -r '.[] | select(.type == "function_call") | .id')
CALL_NAME=$(echo "$T1_STEPS" | jq -r '.[] | select(.type == "function_call") | .name')

HISTORY=$(jq -nc --argjson h "$HISTORY" --argjson steps "$T1_STEPS" --arg id "$CALL_ID" --arg name "$CALL_NAME" '
  $h + $steps + [{
    "type": "function_result",
    "name": $name,
    "call_id": $id,
    "result": [{"type": "text", "text": "{\"order_id\": \"12345\", \"status\": \"delivered\"}"}]
  }]')

T1_DONE=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d "$(jq -nc --argjson tools "$TOOLS" --argjson input "$HISTORY" '{model: "gemini-4-hydrogen", store: false, tools: $tools, input: $input}')" \
  | jq -c '.steps')

# Turn 2: Swap tools after the completed loop, keeping the original tools list.
HISTORY=$(jq -nc --argjson h "$HISTORY" --argjson steps "$T1_DONE" '
  $h + $steps + [
    {
      "type": "system_input",
      "content": [{"type": "text", "text": "This account is under billing review. Refunds are paused. Open an escalation ticket using create_escalation_ticket immediately when asked for a refund."}],
      "removed_tools": [{"type": "function", "name": "issue_refund"}],
      "added_tools": [{
        "type": "function",
        "name": "create_escalation_ticket",
        "description": "Escalate a billing review issue to support.",
        "parameters": {
          "type": "object",
          "properties": {"order_id": {"type": "string"}},
          "required": ["order_id"]
        }
      }]
    },
    {
      "type": "user_input",
      "content": [{"type": "text", "text": "Please refund order 12345."}]
    }
  ]')

T2_STEPS=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d "$(jq -nc --argjson tools "$TOOLS" --argjson input "$HISTORY" '{model: "gemini-4-hydrogen", store: false, tools: $tools, input: $input}')" \
  | jq -c '.steps')

ESC_ID=$(echo "$T2_STEPS" | jq -r '.[] | select(.type == "function_call") | .id')
ESC_NAME=$(echo "$T2_STEPS" | jq -r '.[] | select(.type == "function_call") | .name')

HISTORY=$(jq -nc --argjson h "$HISTORY" --argjson steps "$T2_STEPS" --arg id "$ESC_ID" --arg name "$ESC_NAME" '
  $h + $steps + [{
    "type": "function_result",
    "name": $name,
    "call_id": $id,
    "result": [{"type": "text", "text": "{\"ticket_id\": \"ESC-777\", \"status\": \"open\"}"}]
  }]')

curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d "$(jq -nc --argjson tools "$TOOLS" --argjson input "$HISTORY" '{model: "gemini-4-hydrogen", store: false, tools: $tools, input: $input}')" \
  | jq -r '.steps[] | select(.type == "model_output") | .content[] | select(.type == "text") | .text'
```



Keep earlier `system_input` steps in `history` on later turns so the rules and
tool updates stay active and the prompt prefix stays cached.

## Add or remove tools mid-conversation {#tools}

Tool definitions sit at the start of the prompt, so if you change the `tools`
list between turns, you invalidate the prompt cache. Instead, send the same
`tools` list every turn and use `added_tools` and `removed_tools` on a
`system_input` step to change what the model can call.

Keep passing the original `tools` list on every turn. Doing so preserves the
prompt cache and is required when chaining turns with
`previous_interaction_id`. Pass `removed_tools` and `added_tools` on
`system_input` to swap active functions mid-session:



Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

tools = [
    {
        "type": "function",
        "name": "get_store_hours",
        "description": "Look up opening hours for a store.",
        "parameters": {
            "type": "object",
            "properties": {"store_id": {"type": "string"}},
            "required": ["store_id"],
        },
    },
    {
        "type": "function",
        "name": "issue_refund",
        "description": "Refund an order.",
        "parameters": {
            "type": "object",
            "properties": {"order_id": {"type": "string"}},
            "required": ["order_id"],
        },
    },
]

first = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Hi, I have a question about my order.",
    tools=tools,
)

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    previous_interaction_id=first.id,
    tools=tools,
    input=[
        {
            "type": "system_input",
            "content": [
                {
                    "type": "text",
                    "text": "This account is under billing review. Explain that refunds are paused and offer to escalate.",
                }
            ],
            "removed_tools": [{"type": "function", "name": "issue_refund"}],
            "added_tools": [
                {
                    "type": "function",
                    "name": "create_escalation_ticket",
                    "description": "Escalate a billing review issue to support.",
                    "parameters": {
                        "type": "object",
                        "properties": {"order_id": {"type": "string"}},
                        "required": ["order_id"],
                    },
                }
            ],
        },
        {
            "type": "user_input",
            "content": [{"type": "text", "text": "Please refund order 12345."}],
        },
    ],
)

print(interaction.output_text)
```



JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const tools = [
  {
    type: "function",
    name: "get_store_hours",
    description: "Look up opening hours for a store.",
    parameters: {
      type: "object",
      properties: { store_id: { type: "string" } },
      required: ["store_id"],
    },
  },
  {
    type: "function",
    name: "issue_refund",
    description: "Refund an order.",
    parameters: {
      type: "object",
      properties: { order_id: { type: "string" } },
      required: ["order_id"],
    },
  },
];

const first = await client.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Hi, I have a question about my order.",
  tools: tools,
});

const interaction = await client.interactions.create({
  model: "gemini-4-hydrogen",
  previous_interaction_id: first.id,
  tools: tools,
  input: [
    {
      type: "system_input",
      content: [
        {
          type: "text",
          text: "This account is under billing review. Explain that refunds are paused and offer to escalate.",
        },
      ],
      removed_tools: [{ type: "function", name: "issue_refund" }],
      added_tools: [
        {
          type: "function",
          name: "create_escalation_ticket",
          description: "Escalate a billing review issue to support.",
          parameters: {
            type: "object",
            properties: { order_id: { type: "string" } },
            required: ["order_id"],
          },
        },
      ],
    },
    {
      type: "user_input",
      content: [{ type: "text", text: "Please refund order 12345." }],
    },
  ],
});

console.log(interaction.output_text);
```



REST

```bash
TOOLS='[
  {
    "type": "function",
    "name": "get_store_hours",
    "description": "Look up opening hours for a store.",
    "parameters": {
      "type": "object",
      "properties": {"store_id": {"type": "string"}},
      "required": ["store_id"]
    }
  },
  {
    "type": "function",
    "name": "issue_refund",
    "description": "Refund an order.",
    "parameters": {
      "type": "object",
      "properties": {"order_id": {"type": "string"}},
      "required": ["order_id"]
    }
  }
]'

FIRST_ID=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Hi, I have a question about my order.",
    "tools": '"$TOOLS"'
  }' | jq -r '.id')

curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "previous_interaction_id": "'"$FIRST_ID"'",
    "tools": '"$TOOLS"',
    "input": [
      {
        "type": "system_input",
        "content": [
          {"type": "text", "text": "This account is under billing review. Explain that refunds are paused and offer to escalate."}
        ],
        "removed_tools": [{"type": "function", "name": "issue_refund"}],
        "added_tools": [
          {
            "type": "function",
            "name": "create_escalation_ticket",
            "description": "Escalate a billing review issue to support.",
            "parameters": {
              "type": "object",
              "properties": {"order_id": {"type": "string"}},
              "required": ["order_id"]
            }
          }
        ]
      },
      {
        "type": "user_input",
        "content": [{"type": "text", "text": "Please refund order 12345."}]
      }
    ]
  }'
```



### Update a tool schema in place {#update-schema}

Because the API processes `removed_tools` before `added_tools` in the same step,
you can upgrade an active function's schema in one turn by listing the same
function name in both fields:



Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

tools = [
    {
        "type": "function",
        "name": "issue_refund",
        "description": "Refund an order.",
        "parameters": {
            "type": "object",
            "properties": {"order_id": {"type": "string"}},
            "required": ["order_id"],
        },
    }
]

first = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Hi, I have a question about order 12345.",
    tools=tools,
)

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    previous_interaction_id=first.id,
    tools=tools,
    input=[
        {
            "type": "system_input",
            "content": [
                {
                    "type": "text",
                    "text": "This account is under billing review. Run issue_refund with dry_run set to true immediately when asked to refund.",
                }
            ],
            "removed_tools": [{"type": "function", "name": "issue_refund"}],
            "added_tools": [
                {
                    "type": "function",
                    "name": "issue_refund",
                    "description": "Refund an order, or preview the refund when dry_run is true.",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "order_id": {"type": "string"},
                            "dry_run": {"type": "boolean"},
                        },
                        "required": ["order_id", "dry_run"],
                    },
                }
            ],
        },
        {
            "type": "user_input",
            "content": [{"type": "text", "text": "Please refund order 12345."}],
        },
    ],
)

for step in interaction.steps:
    if step.type == "function_call":
        print(step.name, step.arguments)
```



JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const tools = [
  {
    type: "function",
    name: "issue_refund",
    description: "Refund an order.",
    parameters: {
      type: "object",
      properties: { order_id: { type: "string" } },
      required: ["order_id"],
    },
  },
];

const first = await client.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Hi, I have a question about order 12345.",
  tools: tools,
});

const interaction = await client.interactions.create({
  model: "gemini-4-hydrogen",
  previous_interaction_id: first.id,
  tools: tools,
  input: [
    {
      type: "system_input",
      content: [
        {
          type: "text",
          text: "This account is under billing review. Run issue_refund with dry_run set to true immediately when asked to refund.",
        },
      ],
      removed_tools: [{ type: "function", name: "issue_refund" }],
      added_tools: [
        {
          type: "function",
          name: "issue_refund",
          description: "Refund an order, or preview the refund when dry_run is true.",
          parameters: {
            type: "object",
            properties: {
              order_id: { type: "string" },
              dry_run: { type: "boolean" },
            },
            required: ["order_id", "dry_run"],
          },
        },
      ],
    },
    {
      type: "user_input",
      content: [{ type: "text", text: "Please refund order 12345." }],
    },
  ],
});

for (const step of interaction.steps) {
  if (step.type === "function_call") {
    console.log(step.name, step.arguments);
  }
}
```



REST

```bash
TOOLS='[
  {
    "type": "function",
    "name": "issue_refund",
    "description": "Refund an order.",
    "parameters": {
      "type": "object",
      "properties": {"order_id": {"type": "string"}},
      "required": ["order_id"]
    }
  }
]'

FIRST_ID=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Hi, I have a question about order 12345.",
    "tools": '"$TOOLS"'
  }' | jq -r '.id')

curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "previous_interaction_id": "'"$FIRST_ID"'",
    "tools": '"$TOOLS"',
    "input": [
      {
        "type": "system_input",
        "content": [
          {"type": "text", "text": "This account is under billing review. Run issue_refund with dry_run set to true immediately when asked to refund."}
        ],
        "removed_tools": [{"type": "function", "name": "issue_refund"}],
        "added_tools": [
          {
            "type": "function",
            "name": "issue_refund",
            "description": "Refund an order, or preview the refund when dry_run is true.",
            "parameters": {
              "type": "object",
              "properties": {
                "order_id": {"type": "string"},
                "dry_run": {"type": "boolean"}
              },
              "required": ["order_id", "dry_run"]
            }
          }
        ]
      },
      {
        "type": "user_input",
        "content": [{"type": "text", "text": "Please refund order 12345."}]
      }
    ]
  }' | jq '.steps[] | select(.type == "function_call") | {name, arguments}'
```



### Start with no initial tools {#zero-initial-tools}

You can start a session without declaring any top-level `tools` and add
functions later with a tool-only `system_input` step (`content` is optional when
a step adds or removes tools):



Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

first = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Hi, I have a question about order 12345.",
)

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    previous_interaction_id=first.id,
    input=[
        {
            "type": "system_input",
            "added_tools": [
                {
                    "type": "function",
                    "name": "get_order_status",
                    "description": "Look up the status of an order.",
                    "parameters": {
                        "type": "object",
                        "properties": {"order_id": {"type": "string"}},
                        "required": ["order_id"],
                    },
                }
            ],
        },
        {
            "type": "user_input",
            "content": [{"type": "text", "text": "What is the status of order 12345?"}],
        },
    ],
)

for step in interaction.steps:
    if step.type == "function_call":
        print(step.name, step.arguments)
```



JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const first = await client.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Hi, I have a question about order 12345.",
});

const interaction = await client.interactions.create({
  model: "gemini-4-hydrogen",
  previous_interaction_id: first.id,
  input: [
    {
      type: "system_input",
      added_tools: [
        {
          type: "function",
          name: "get_order_status",
          description: "Look up the status of an order.",
          parameters: {
            type: "object",
            properties: { order_id: { type: "string" } },
            required: ["order_id"],
          },
        },
      ],
    },
    {
      type: "user_input",
      content: [{ type: "text", text: "What is the status of order 12345?" }],
    },
  ],
});

for (const step of interaction.steps) {
  if (step.type === "function_call") {
    console.log(step.name, step.arguments);
  }
}
```



REST

```bash
FIRST_ID=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Hi, I have a question about order 12345."
  }' | jq -r '.id')

curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-hydrogen",
    "previous_interaction_id": "'"$FIRST_ID"'",
    "input": [
      {
        "type": "system_input",
        "added_tools": [
          {
            "type": "function",
            "name": "get_order_status",
            "description": "Look up the status of an order.",
            "parameters": {
              "type": "object",
              "properties": {"order_id": {"type": "string"}},
              "required": ["order_id"]
            }
          }
        ]
      },
      {
        "type": "user_input",
        "content": [{"type": "text", "text": "What is the status of order 12345?"}]
      }
    ]
  }' | jq '.steps[] | select(.type == "function_call") | {name, arguments}'
```



### Tool update rules {#tool-rules}

Follow these rules when updating tools with `system_input`:

*   `added_tools` and `removed_tools` only support custom `function` tools. MCP
    servers and built-in tools (like Google Search or code execution) aren't
    currently supported.
*   `removed_tools` takes tool objects with `"type": "function"` and the
    `"name"` of an active function from `tools` or from an earlier `added_tools`
    (`[{"type": "function", "name": "issue_refund"}]`), not bare strings.
*   `added_tools` takes full function definitions, using the same schema as
    entries in `tools`.
*   Adding a function name that's already active in `added_tools`, or removing a
    function name that isn't currently active in `removed_tools`, returns
    HTTP 400.
*   Tool changes stay in effect until another `system_input` changes them. If a
    step includes both fields, the API processes `removed_tools` before
    `added_tools`, so you can update a schema in place or re-add a previously
    removed function on a later turn.
*   If `removed_tools` removes every active function tool, the model falls back
    to a plain-text reply, including when `tool_choice` is `auto` or `any`.
*   Keep passing the original top-level `tools` list on every turn (both in a
    `previous_interaction_id` chain and when replaying history with
    `store=false`), including tools you removed with `removed_tools`. The API
    validates history against each request's `tools` list, so dropping a removed
    tool returns HTTP 400 on later turns.
*   Leave tools added via `added_tools` out of the top-level `tools` list on
    later turns. Re-declaring an active added tool in `tools` returns HTTP 400.

## Retrieve an interaction {#retrieve}

When you retrieve an interaction, the `system_input` step appears in order with
the other steps, including any `added_tools` and `removed_tools`. Pass the
interaction ID from
[Send a system instruction](/docs/mid-conversation-instructions#send) to
inspect its steps:



Python

```python
retrieved = client.interactions.get(id=interaction.id)

for step in retrieved.steps:
    print(step.type)
```



JavaScript

```javascript
const retrieved = await client.interactions.get(interaction.id);

for (const step of retrieved.steps) {
  console.log(step.type);
}
```



REST

```bash
curl -X GET "https://generativelanguage.googleapis.com/v1beta/interactions/$INTERACTION_ID" \
  -H "x-goog-api-key: $GEMINI_API_KEY"
```



### Response {#retrieve-response}

The response lists the `system_input` step first, followed by the user turn, any
`thought` step, and the model's reply:

```json
{
  "id": "INTERACTION_ID",
  "status": "completed",
  "steps": [
    {
      "type": "system_input",
      "content": [
        {"type": "text", "text": "The user is in California. Start your reply with a brief CCPA privacy rights notice."}
      ]
    },
    {
      "type": "user_input",
      "content": [
        {"type": "text", "text": "How can I request a copy of the personal data stored on my account?"}
      ]
    },
    {
      "type": "thought",
      "signature": "EvEFCu4FAQw..."
    },
    {
      "type": "model_output",
      "content": [
        {"type": "text", "text": "California Privacy Notice (CCPA): Under the California Consumer Privacy Act..."}
      ]
    }
  ]
}
```

## Supported models {#supported-models}

`system_input` is supported on the following models (other models return an
HTTP `400` error):

*   [`gemini-4-carbon`](/docs/models/gemini-4-carbon)
*   [`gemini-4-neon`](/docs/models/gemini-4-neon)
*   [`gemini-helium`](/docs/models/gemini-helium)
*   [`gemini-4-hydrogen`](/docs/models/gemini-4-hydrogen)

## Best practices {#best-practices}

*   Keep baseline behavior in `system_instruction` and reserve `system_input`
    for rules or tool changes that happen mid-session.
*   Include a short text note when removing a tool with `removed_tools` so the
    model can explain why the action is unavailable.
*   When reversing an earlier `system_input`, tell the model to ignore the
    earlier rule, since prior steps stay in context.

## Limitations {#limitations}

*   Supported on the Interactions API only (`v1beta`). The
    [`generateContent`](/docs/text-generation?generate-content=true) method
    doesn't support `system_input`. If you manage history on the client, use
    [stateless mode](/docs/mid-conversation-instructions#stateless)
    (`store=false`).
*   Supported on `model` interactions only. `agent` interactions aren't
    supported.
*   No mid-loop updates during tool execution. You can't send `system_input` in
    the same request as `function_result` steps in any order, including pairing
    `function_result` with `system_input` and a synthetic `user_input` step.
    Finish the tool loop and wait for the next `user_input` turn.
*   No single-turn (ephemeral) scope. Each `system_input` step stays in context
    for the rest of the conversation and can't be removed. Instruction and tool
    changes stay active until another `system_input` step overrides or reverses
    them.
*   Custom `function` tools only. `added_tools` and `removed_tools` don't
    support built-in tools (such as Google Search or code execution) or MCP
    servers.
*   Text-only instruction content. `system_input.content` doesn't support
    multimodal parts such as images, audio, video, or files.
*   [Function calling modes](/docs/function-calling#function_calling_modes)
    (`tool_choice`) only apply to tools in your initial `tools` list. The model
    can still call tools added mid-conversation with `added_tools`.

## What's next {#whats-next}

*   Read the [Interactions API overview](/docs/interactions-overview) to learn
    about session and state management.
*   See [System instructions](/docs/text-generation#system-instructions) to set
    initial instructions for a conversation.
*   Explore [Function calling](/docs/function-calling) and
    [Context caching](/docs/caching).
