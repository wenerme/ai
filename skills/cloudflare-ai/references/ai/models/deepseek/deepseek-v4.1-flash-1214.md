---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: DeepSeek V4.1 Flash 1214 is a multimodal reasoning model optimized for coding agents, computer use, mathematics, and tool-driven workflows. It supports vision, parallel function calling, and a one million token context window.
title: DeepSeek V4.1 Flash 1214
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![DeepSeek logo](https://examples.aig.cloudflare.com/provider-icons/deepseek/brand-6d09c070e1b529fe.svg)![DeepSeek logo](https://examples.aig.cloudflare.com/provider-icons/deepseek/brand-dark-b249645e0554d04c.svg)

# DeepSeek V4.1 Flash 1214

Text Generation • DeepSeek

Model ID

`deepseek/deepseek-v4.1-flash-1214` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

DeepSeek V4.1 Flash 1214 is a multimodal reasoning model optimized for coding agents, computer use, mathematics, and tool-driven workflows. It supports vision, parallel function calling, and a one million token context window.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 1,048,576 tokens |
| Terms and License | [link ↗](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/main/LICENSE) |
| More information | [link ↗](https://developers.cloudflare.com/workers-ai/models/deepseek-v4.1-flash-1214/) |
| Zero data retention | Yes |
| Request formats | Chat Completions, Responses |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Output |
| --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/workers-ai/brand-61e8793a2bbcb2e9.svg)![](https://examples.aig.cloudflare.com/provider-icons/workers-ai/brand-dark-8b9f363284f1bff0.svg) [Workers AI ↗](https://developers.cloudflare.com/workers-ai/) | `workers-ai` | $0.30 | $0.006 | $1.20 |
| ![](https://examples.aig.cloudflare.com/provider-icons/subconscious/brand-99bbca0fbf3fbc27.svg)![](https://examples.aig.cloudflare.com/provider-icons/subconscious/brand-dark-0013a0190bdddef5.svg) [Subconscious ↗](https://subconscious.dev) | `subconscious` | $0.21 | $0.0045 | $0.90 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'deepseek/deepseek-v4.1-flash-1214',
  {
    messages: [
      {
        role: 'user',
        content:
          'Pens come in packs of 3 for $2 or packs of 5 for $3. What is the cheapest way to buy exactly 23 pens, and how much does it cost? End with the answer on one line.',
      },
    ],
    reasoning_effort: 'high',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "deepseek/deepseek-v4.1-flash-1214",
  "messages": [
    {
      "role": "user",
      "content": "Pens come in packs of 3 for $2 or packs of 5 for $3. What is the cheapest way to buy exactly 23 pens, and how much does it cost? End with the answer on one line."
    }
  ],
  "reasoning_effort": "high"
}'
```

```
To buy exactly 23 pens, solve \(3x+5y=23\). The valid options are:
- 6 packs of 3 and 1 pack of 5: \(18+5=23\), cost \(6(2)+1(3)=\$15\)
- 1 pack of 3 and 4 packs of 5: \(3+20=23\), cost \(1(2)+4(3)=\$14\)

Cheapest: buy 1 pack of 3 pens and 4 packs of 5 pens for $14.
```

```json
{
  "id": "chatcmpl-1ddfc2d0-5c9f-4db8-af0e-bba89cfeaf0e",
  "object": "chat.completion",
  "created": 1797259752,
  "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1214",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "To buy exactly 23 pens, solve \\(3x+5y=23\\). The valid options are:\n- 6 packs of 3 and 1 pack of 5: \\(18+5=23\\), cost \\(6(2)+1(3)=\\$15\\)\n- 1 pack of 3 and 4 packs of 5: \\(3+20=23\\), cost \\(1(2)+4(3)=\\$14\\)\n\nCheapest: buy 1 pack of 3 pens and 4 packs of 5 pens for $14.",
        "reasoning": "We need solve. Need be careful exact 23 pens packs 3 and 5. Min cost 2x+3y with 3x+5y=23 nonneg ints. Solve. y possible 1? 23-5y divisible 3. mod: 5y ≡2y mod3, 23≡2 mod3, so 2y≡2 => y≡1 mod3. y=1,4? y up to4. y=1 gives x=6, cost 12+3=15. y=4 gives x=1 (23-20=3), cost 2+12=14. Cheapest 1 pack of 3 and 4 packs of 5 = 23, cost $14. Check perhaps y=... yes. End with answer on one line. Need maybe explain concise. Last line answer one line.",
        "reasoning_content": "We need solve. Need be careful exact 23 pens packs 3 and 5. Min cost 2x+3y with 3x+5y=23 nonneg ints. Solve. y possible 1? 23-5y divisible 3. mod: 5y ≡2y mod3, 23≡2 mod3, so 2y≡2 => y≡1 mod3. y=1,4? y up to4. y=1 gives x=6, cost 12+3=15. y=4 gives x=1 (23-20=3), cost 2+12=14. Cheapest 1 pack of 3 and 4 packs of 5 = 23, cost $14. Check perhaps y=... yes. End with answer on one line. Need maybe explain concise. Last line answer one line."
      },
      "finish_reason": "stop",
      "logprobs": null
    }
  ],
  "usage": {
    "prompt_tokens": 77,
    "completion_tokens": 302,
    "total_tokens": 379,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "neurons": 35.04545211791992
  }
}
```

## Examples

<details>

<summary>**Parallel Tool Calling** — Let the model call multiple independent functions in parallel</summary>



```ts
const response = await env.AI.run(
  'deepseek/deepseek-v4.1-flash-1214',
  {
    messages: [
      { role: 'system', content: "Use the available tools to answer the user's question." },
      { role: 'user', content: 'Compare the weather in Portland and Seattle today.' },
    ],
    parallel_tool_calls: true,
    tool_choice: 'auto',
    tools: [
      {
        type: 'function',
        function: {
          name: 'get_weather',
          description: 'Get the current weather for a city',
          parameters: {
            type: 'object',
            properties: { city: { type: 'string' } },
            required: ['city'],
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
  "model": "deepseek/deepseek-v4.1-flash-1214",
  "messages": [
    {
      "role": "system",
      "content": "Use the available tools to answer the user'\''s question."
    },
    {
      "role": "user",
      "content": "Compare the weather in Portland and Seattle today."
    }
  ],
  "parallel_tool_calls": true,
  "tool_choice": "auto",
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "get_weather",
        "description": "Get the current weather for a city",
        "parameters": {
          "type": "object",
          "properties": {
            "city": {
              "type": "string"
            }
          },
          "required": [
            "city"
          ]
        }
      }
    }
  ]
}'
```

```
I'll check the weather in both cities.


```

```json
{
  "id": "chatcmpl-113ed742-a952-42fc-80e5-7a973e26baf4",
  "object": "chat.completion",
  "created": 1797259755,
  "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1214",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "I'll check the weather in both cities.\n\n",
        "tool_calls": [
          {
            "id": "chatcmpl-tool-831e612275b53691",
            "type": "function",
            "function": {
              "name": "get_weather",
              "arguments": "{\"city\": \"Portland\"}"
            }
          },
          {
            "id": "chatcmpl-tool-bce7435b8bd36d4f",
            "type": "function",
            "function": {
              "name": "get_weather",
              "arguments": "{\"city\": \"Seattle\"}"
            }
          }
        ]
      },
      "finish_reason": "tool_calls",
      "logprobs": null
    }
  ],
  "usage": {
    "prompt_tokens": 310,
    "completion_tokens": 79,
    "total_tokens": 389,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "neurons": 17.07272720336914
  }
}
```

</details>

<details>

<summary>**Streaming** — Stream a concise explanation as it is generated</summary>



```ts
const response = await env.AI.run(
  'deepseek/deepseek-v4.1-flash-1214',
  {
    messages: [{ role: 'user', content: 'Explain recursion with one short TypeScript example.' }],
    reasoning_effort: 'none',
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
  "model": "deepseek/deepseek-v4.1-flash-1214",
  "messages": [
    {
      "role": "user",
      "content": "Explain recursion with one short TypeScript example."
    }
  ],
  "reasoning_effort": "none",
  "stream": true
}'
```

````
**Recursion** is when a function calls itself to solve a smaller version of the same problem, until it reaches a **base case** that stops the calls.

```typescript
function factorial(n: number): number {
  if (n <= 1) return 1;        // base case: stop recursing
  return n * factorial(n - 1); // recursive case: call itself
}

console.log(factorial(5)); // 120  (5 * 4 * 3 * 2 * 1)
```

**How it works:**
1. `factorial(5)` calls `factorial(4)`, which calls `factorial(3)`… down to `factorial(1)`.
2. `factorial(1)` hits the base case and returns `1`.
3. The results unwind: `2*1=2` → `3*2=6` → `4*6=24` → `5*24=120`.

**Two things every recursive function needs:**
- A **base case** (otherwise → infinite recursion / stack overflow).
- A **recursive case** that moves toward the base case (here, `n - 1`).
````

```json
[
  {
    "id": "chatcmpl-77bc42e8-db59-4973-b5a3-72005d16f511",
    "object": "chat.completion.chunk",
    "created": 1797259756,
    "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1214",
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
      "prompt_tokens": 13,
      "completion_tokens": 0,
      "total_tokens": 13,
      "prompt_tokens_details": {
        "cached_tokens": 0
      },
      "neurons": 0.3545454740524292
    },
    "prompt_token_ids": null,
    "prompt_text": null,
    "p": "d0n18klfdrolkx9snzssbte0bdfxn8duut82h55lmmb7y0vav"
  },
  {
    "id": "chatcmpl-77bc42e8-db59-4973-b5a3-72005d16f511",
    "object": "chat.completion.chunk",
    "created": 1797259756,
    "model": "@cf/deepseek-ai/deepseek-v4.1-flash-1214",
    "choices": [
      {
        "index": 0,
        "delta": {
          "content": "**"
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
    },
    "p": "aa93ixt6kk1hjmgnuzg81bhdmathv3g9rt"
  },
  "... 62 more chunks omitted ...",
  {
    "response": "",
    "usage": {
      "prompt_tokens": 13,
      "completion_tokens": 253,
      "total_tokens": 266,
      "prompt_tokens_details": {
        "cached_tokens": 0
      },
      "neurons": 27.95454476773739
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

Input [Open](https://developers.cloudflare.com/ai/models/deepseek/deepseek-v4.1-flash-1214/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/deepseek/deepseek-v4.1-flash-1214/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/deepseek/deepseek-v4.1-flash-1214/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/deepseek/deepseek-v4.1-flash-1214/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/deepseek/deepseek-v4.1-flash-1214/#page","headline":"DeepSeek V4.1 Flash 1214","description":"DeepSeek V4.1 Flash 1214 is a multimodal reasoning model optimized for coding agents, computer use, mathematics, and tool-driven workflows. It supports vision, parallel function calling, and a one million token context window.","url":"https://developers.cloudflare.com/ai/models/deepseek/deepseek-v4.1-flash-1214/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
