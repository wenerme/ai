---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: DeepSeek V4.1 Flash is a reasoning model from DeepSeek. It thinks step by step before answering, and supports tool calling and JSON output. Available through Cloudflare Workers AI, Subconscious, PrimaLabs, and Fireworks.
title: DeepSeek V4.1 Flash
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![DeepSeek logo](https://examples.aig.cloudflare.com/provider-icons/deepseek/brand-6d09c070e1b529fe.svg)![DeepSeek logo](https://examples.aig.cloudflare.com/provider-icons/deepseek/brand-dark-b249645e0554d04c.svg)

# DeepSeek V4.1 Flash

Text Generation • DeepSeek

Model ID

`deepseek-ai/deepseek-v4.1-flash-1017` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

DeepSeek V4.1 Flash is a reasoning model from DeepSeek. It thinks step by step before answering, and supports tool calling and JSON output. Available through Cloudflare Workers AI, Subconscious, PrimaLabs, and Fireworks.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://api-docs.deepseek.com/) |
| Zero data retention | Yes |
| Request formats | Chat Completions, Responses |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Output |
| --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/workers-ai/brand-61e8793a2bbcb2e9.svg)![](https://examples.aig.cloudflare.com/provider-icons/workers-ai/brand-dark-8b9f363284f1bff0.svg) [Workers AI ↗](https://developers.cloudflare.com/workers-ai/) | `workers-ai` | —No price listed | —No price listed | —No price listed |
| ![](https://examples.aig.cloudflare.com/provider-icons/subconscious/brand-99bbca0fbf3fbc27.svg)![](https://examples.aig.cloudflare.com/provider-icons/subconscious/brand-dark-0013a0190bdddef5.svg) [Subconscious ↗](https://subconscious.dev) | `subconscious` | $0.30 | $0.007 | $1.20 |
| ![](https://examples.aig.cloudflare.com/provider-icons/primalabs/brand-ca452879f02de157.svg)![](https://examples.aig.cloudflare.com/provider-icons/primalabs/brand-dark-604f305c57bd0044.svg) [PrimaLabs ↗](https://www.primalabs.ai) | `primalabs` | $0.24 | $0.0048 | $0.96 |
| ![](https://examples.aig.cloudflare.com/provider-icons/fireworks/brand-1f5202febb0f2cc1.svg)![](https://examples.aig.cloudflare.com/provider-icons/fireworks/brand-dark-4642d443e4427089.svg) [Fireworks ↗](https://fireworks.ai/) | `fireworks` | $0.30 | $0.006 | $1.20 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'deepseek-ai/deepseek-v4.1-flash-1017',
  {
    messages: [
      {
        role: 'user',
        content:
          'Pens come in packs of 3 for $2 or packs of 5 for $3. What is the cheapest way to buy exactly 23 pens, and how much does it cost? End with the answer on one line.',
      },
    ],
    model: 'deepseek-ai/deepseek-v4.1-flash-1017',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "messages": [
    {
      "role": "user",
      "content": "Pens come in packs of 3 for $2 or packs of 5 for $3. What is the cheapest way to buy exactly 23 pens, and how much does it cost? End with the answer on one line."
    }
  ]
}'
```

```
4 packs of 5 pens cost $12 total (20 pens), and 1 pack of 3 pens costs $2, giving exactly 23 pens.

Cheapest way: 4 packs of 5 and 1 pack of 3 for $14.
```

```json
{
  "id": "chatcmpl-733f5dce-0d49-4d2e-980f-ceb286fb980a",
  "object": "chat.completion",
  "created": 1794876522,
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "4 packs of 5 pens cost $12 total (20 pens), and 1 pack of 3 pens costs $2, giving exactly 23 pens.\n\nCheapest way: 4 packs of 5 and 1 pack of 3 for $14.",
        "reasoning": "We need answer. Need solve. Need be careful exact 23 using packs of 3 cost2, packs5 cost3. Min cost. Let x packs3, y packs5 nonnegative integers: 3x+5y=23 minimize 2x+3y. Solve.\n\nModulo: 3x =23-5y. mod3: 0? 23 mod3=2, 5y mod3=2y, so 2-2y ≡0 =>2y≡2=>y≡1 mod3. y possible with 5y<=23: y=1,4? y=1 mod3: 1,4. Also y? 7 too high.\n\ny=1: 5 +3x=23 =>x=6. cost 12+3=15.\ny=4:20+3x=23 =>x=1. cost2+12=14. So 4 packs of5 and1 pack3 =23 pens cost $14. Check y? Also solve x mod5: 3x ≡23 mod5 =>3x≡3 => x≡1 mod5. x=1,6. x=1 y=4 cost14; x=6 y=1 cost15. Cheapest $14. Need end answer one line. Could explain concise. \"Buy 4 packs of 5 and 1 pack of 3; cost $14.\" End with answer on one line. The instruction says End with the answer on one line. Maybe final line exact. \nNeed ensure no other packs? Could be 23 exact, combinations only above? Actually x=... yes.\n\nFinal with reasoning perhaps short, end line.",
        "reasoning_content": "We need answer. Need solve. Need be careful exact 23 using packs of 3 cost2, packs5 cost3. Min cost. Let x packs3, y packs5 nonnegative integers: 3x+5y=23 minimize 2x+3y. Solve.\n\nModulo: 3x =23-5y. mod3: 0? 23 mod3=2, 5y mod3=2y, so 2-2y ≡0 =>2y≡2=>y≡1 mod3. y possible with 5y<=23: y=1,4? y=1 mod3: 1,4. Also y? 7 too high.\n\ny=1: 5 +3x=23 =>x=6. cost 12+3=15.\ny=4:20+3x=23 =>x=1. cost2+12=14. So 4 packs of5 and1 pack3 =23 pens cost $14. Check y? Also solve x mod5: 3x ≡23 mod5 =>3x≡3 => x≡1 mod5. x=1,6. x=1 y=4 cost14; x=6 y=1 cost15. Cheapest $14. Need end answer one line. Could explain concise. \"Buy 4 packs of 5 and 1 pack of 3; cost $14.\" End with answer on one line. The instruction says End with the answer on one line. Maybe final line exact. \nNeed ensure no other packs? Could be 23 exact, combinations only above? Actually x=... yes.\n\nFinal with reasoning perhaps short, end line."
      },
      "finish_reason": "stop",
      "logprobs": null
    }
  ],
  "usage": {
    "prompt_tokens": 77,
    "completion_tokens": 407,
    "total_tokens": 484,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "neurons": 46.5
  }
}
```

## Examples

<details>

<summary>**Tool Calling** — Let the model decide to call your function, the building block for agents</summary>



```ts
const response = await env.AI.run(
  'deepseek-ai/deepseek-v4.1-flash-1017',
  {
    messages: [
      {
        role: 'system',
        content:
          'You are a customer support agent for an online store. Use the tools to look up facts before answering.',
      },
      { role: 'user', content: 'Where is my order A1234? It was supposed to arrive yesterday.' },
    ],
    model: 'deepseek-ai/deepseek-v4.1-flash-1017',
    tool_choice: 'auto',
    tools: [
      {
        type: 'function',
        function: {
          name: 'lookup_order',
          description: "Look up an order's shipping status and estimated delivery date",
          parameters: {
            type: 'object',
            properties: {
              order_id: { type: 'string', description: 'The order ID, for example A1234' },
            },
            required: ['order_id'],
          },
        },
      },
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "messages": [
    {
      "role": "system",
      "content": "You are a customer support agent for an online store. Use the tools to look up facts before answering."
    },
    {
      "role": "user",
      "content": "Where is my order A1234? It was supposed to arrive yesterday."
    }
  ],
  "tool_choice": "auto",
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "lookup_order",
        "description": "Look up an order'\''s shipping status and estimated delivery date",
        "parameters": {
          "type": "object",
          "properties": {
            "order_id": {
              "type": "string",
              "description": "The order ID, for example A1234"
            }
          },
          "required": [
            "order_id"
          ]
        }
      }
    }
  ]
}'
```

```
I'll look up your order right away.


```

```json
{
  "id": "chatcmpl-6f2ad228-365e-4d2a-95a0-b086e20c2049",
  "object": "chat.completion",
  "created": 1794876525,
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "I'll look up your order right away.\n\n",
        "tool_calls": [
          {
            "id": "chatcmpl-tool-a565d395abfe9744",
            "type": "function",
            "function": {
              "name": "lookup_order",
              "arguments": "{\"order_id\": \"A1234\"}"
            }
          }
        ]
      },
      "finish_reason": "tool_calls",
      "logprobs": null
    }
  ],
  "usage": {
    "prompt_tokens": 346,
    "completion_tokens": 51,
    "total_tokens": 397,
    "prompt_tokens_details": {
      "cached_tokens": 256
    },
    "neurons": 8.157816886901855
  }
}
```

</details>

<details>

<summary>**JSON Output** — Extract fields from messy text as valid JSON with JSON mode</summary>



```ts
const response = await env.AI.run(
  'deepseek-ai/deepseek-v4.1-flash-1017',
  {
    messages: [
      {
        role: 'system',
        content:
          "Extract the contact details from the user's text. Reply in JSON with the keys name, company, email and meeting_date (ISO 8601 date).",
      },
      {
        role: 'user',
        content:
          'Hi! Maria Gonzalez here from Acme Robotics. Can we meet next Tuesday, 24 November 2026, to go over the pilot? Reach me at maria.g@acmerobotics.example.',
      },
    ],
    model: 'deepseek-ai/deepseek-v4.1-flash-1017',
    response_format: { type: 'json_object' },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "messages": [
    {
      "role": "system",
      "content": "Extract the contact details from the user'\''s text. Reply in JSON with the keys name, company, email and meeting_date (ISO 8601 date)."
    },
    {
      "role": "user",
      "content": "Hi! Maria Gonzalez here from Acme Robotics. Can we meet next Tuesday, 24 November 2026, to go over the pilot? Reach me at maria.g@acmerobotics.example."
    }
  ],
  "response_format": {
    "type": "json_object"
  }
}'
```

```
{"name":"Maria Gonzalez","company":"Acme Robotics","email":"maria.g@acmerobotics.example","meeting_date":"2026-11-24"}
```

```json
{
  "id": "chatcmpl-569447e6-1f1e-44a6-9710-2feff4c32274",
  "object": "chat.completion",
  "created": 1794876527,
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "{\"name\":\"Maria Gonzalez\",\"company\":\"Acme Robotics\",\"email\":\"maria.g@acmerobotics.example\",\"meeting_date\":\"2026-11-24\"}",
        "reasoning": "We need answer JSON extract. Need parse name Maria Gonzalez company Acme Robotics email maria.g@acmerobotics.example meeting_date ISO 8601 date 2026-11-24. Need ensure next Tuesday? They specify 24 November 2026. Check date? ISO. Reply JSON only maybe. Need keys exactly. Final.",
        "reasoning_content": "We need answer JSON extract. Need parse name Maria Gonzalez company Acme Robotics email maria.g@acmerobotics.example meeting_date ISO 8601 date 2026-11-24. Need ensure next Tuesday? They specify 24 November 2026. Check date? ISO. Reply JSON only maybe. Need keys exactly. Final."
      },
      "finish_reason": "stop",
      "logprobs": null
    }
  ],
  "usage": {
    "prompt_tokens": 104,
    "completion_tokens": 107,
    "total_tokens": 211,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "neurons": 14.5090913772583
  }
}
```

</details>

<details>

<summary>**Streaming Response** — Stream the response token by token</summary>



```ts
const response = await env.AI.run(
  'deepseek-ai/deepseek-v4.1-flash-1017',
  {
    messages: [{ content: 'Explain the concept of recursion with a simple example.', role: 'user' }],
    model: 'deepseek-ai/deepseek-v4.1-flash-1017',
    stream: true,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "deepseek-ai/deepseek-v4.1-flash-1017",
  "messages": [
    {
      "content": "Explain the concept of recursion with a simple example.",
      "role": "user"
    }
  ],
  "stream": true
}'
```

````
**Recursion** is when a function solves a problem by calling itself on a smaller version of the same problem. Every recursive function needs:

1. **A base case** — when to stop.
2. **A recursive case** — where it calls itself with a smaller input.

Simple example: countdown

```python
def countdown(n):
    if n == 0:          # base case
        print("Done!")
    else:               # recursive case
        print(n)
        countdown(n - 1)
```

Calling `countdown(3)` prints:

```text
3
2
1
Done!
```

Each call reduces `n` by 1 until it reaches `0`, which stops the recursion. Without the base case, it would keep calling itself forever.

A common analogy is Russian nesting dolls: to open all dolls, you open one, then do the same thing with the smaller doll inside, until there are no more dolls.
````

```json
[
  {
    "p": "6582910",
    "id": "id-1794877174011",
    "created": 1794877174,
    "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
    "object": "chat.completion.chunk",
    "choices": [
      {
        "index": 0,
        "delta": {
          "role": "assistant",
          "content": ""
        },
        "logprobs": null,
        "finish_reason": null
      }
    ],
    "usage": {
      "prompt_tokens": 40,
      "completion_tokens": 0,
      "total_tokens": 40,
      "prompt_tokens_details": {
        "cached_tokens": 0
      },
      "neurons": 1.0909091234207153
    }
  },
  {
    "p": "e",
    "id": "id-1794877174011",
    "created": 1794877174,
    "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
    "object": "chat.completion.chunk",
    "choices": [
      {
        "index": 0,
        "delta": {
          "reasoning": "We",
          "reasoning_content": "We"
        },
        "logprobs": null,
        "finish_reason": null,
        "token_ids": null
      }
    ],
    "usage": {
      "prompt_tokens": 0,
      "completion_tokens": 1,
      "total_tokens": 1,
      "prompt_tokens_details": {
        "cached_tokens": 0
      },
      "neurons": 0.1090909093618393
    }
  },
  "... 115 more chunks omitted ...",
  {
    "p": "0c8c",
    "id": "id-1794877174011",
    "object": "chat.completion.chunk",
    "created": 1794877174,
    "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
    "choices": [
      {
        "index": 0,
        "delta": {},
        "finish_reason": "stop"
      }
    ],
    "usage": {
      "prompt_tokens": 40,
      "completion_tokens": 365,
      "total_tokens": 405,
      "prompt_tokens_details": {
        "cached_tokens": 0
      },
      "neurons": 40.909090265631676
    }
  }
]
```

</details>

## Parameters

Schema variant

Chat CompletionsResponses

▶messages\[]

`array`required

temperature

`number`minimum: 0maximum: 2

max\_tokens

`number`exclusiveMinimum: 0

max\_completion\_tokens

`number`exclusiveMinimum: 0

top\_p

`number`minimum: 0maximum: 1

frequency\_penalty

`number`minimum: -2maximum: 2

presence\_penalty

`number`minimum: -2maximum: 2

stream

`boolean`

▶stream\_options{}

`object`

▶tools\[]

`array`

tool\_choice

response\_format

▶modalities\[]

`array`

▶audio{}

`object`

reasoning\_effort

`string`Optional reasoning control; availability and accepted values are model-dependent.

▶input

`one of`required

instructions

`string`

temperature

`number`minimum: 0maximum: 2

max\_output\_tokens

`number`exclusiveMinimum: 0

top\_p

`number`minimum: 0maximum: 1

stream

`boolean`

▶tools\[]

`array`

tool\_choice

▶text{}

`object`

▶reasoning{}

`object`

id

`string`

object

`string`

created

`number`

model

`string`

▶choices\[]

`array`

▶usage{}

`object`

id

`string`

object

`string`const: response

created\_at

`number`

model

`string`

▶output\[]

`array`

output\_text

`string`

status

`string`enum: in\_progress, completed, failed, incomplete

▶usage{}

`object`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/deepseek-ai/deepseek-v4.1-flash-1017/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/deepseek-ai/deepseek-v4.1-flash-1017/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/deepseek-ai/deepseek-v4.1-flash-1017/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/deepseek-ai/deepseek-v4.1-flash-1017/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/deepseek-ai/deepseek-v4.1-flash-1017/#page","headline":"DeepSeek V4.1 Flash","description":"DeepSeek V4.1 Flash is a reasoning model from DeepSeek. It thinks step by step before answering, and supports tool calling and JSON output. Available through Cloudflare Workers AI, Subconscious, PrimaLabs, and Fireworks.","url":"https://developers.cloudflare.com/ai/models/deepseek-ai/deepseek-v4.1-flash-1017/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
