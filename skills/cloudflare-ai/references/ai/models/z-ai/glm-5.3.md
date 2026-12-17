---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: GLM-5.3 from Z.ai, available through Cloudflare Workers AI and Subconscious.
title: GLM-5.3
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Z.ai logo](https://examples.aig.cloudflare.com/provider-icons/zai/brand-5533ed0d5a03da2f.svg)![Z.ai logo](https://examples.aig.cloudflare.com/provider-icons/zai/brand-dark-b41ede8a7408e5c4.svg)

# GLM-5.3

Text Generation • Z.ai

Model ID

`z-ai/glm-5.3` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

GLM-5.3 from Z.ai, available through Cloudflare Workers AI and Subconscious.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://www.zhipuai.cn/) |
| Zero data retention | Yes |
| Request formats | Chat Completions, Responses |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Output |
| --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/workers-ai/brand-61e8793a2bbcb2e9.svg)![](https://examples.aig.cloudflare.com/provider-icons/workers-ai/brand-dark-8b9f363284f1bff0.svg) [Workers AI ↗](https://developers.cloudflare.com/workers-ai/) | `workers-ai` | $1.40 | $0.26 | $4.40 |
| ![](https://examples.aig.cloudflare.com/provider-icons/subconscious/brand-99bbca0fbf3fbc27.svg)![](https://examples.aig.cloudflare.com/provider-icons/subconscious/brand-dark-0013a0190bdddef5.svg) [Subconscious ↗](https://subconscious.dev) | `subconscious` | $1.40 | $0.26 | $4.40 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'z-ai/glm-5.3',
  {
    messages: [{ role: 'user', content: 'What is 2+2? Answer in one sentence.' }],
    max_tokens: 128,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "z-ai/glm-5.3",
  "messages": [
    {
      "role": "user",
      "content": "What is 2+2? Answer in one sentence."
    }
  ],
  "max_tokens": 128
}'
```

```
2+2 equals 4.
```

```json
{
  "id": "ca570486-2b1b-4571-be5b-4fda719245d3",
  "object": "chat.completion",
  "created": 1795545292,
  "model": "z-ai/glm-5.3",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "2+2 equals 4.",
        "reasoning_content": "The user asks \"What is 2+2?\" and wants the answer in one sentence. This is a simple arithmetic question. The answer is 4. They want it in one sentence. I should just answer directly and concisely."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 24,
    "completion_tokens": 58,
    "total_tokens": 82,
    "prompt_tokens_details": {
      "cached_tokens": 0
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "end": 58,
        "start": 0,
        "version": "default"
      }
    ]
  },
  "subconscious": {
    "logical_model": "subconscious/glm-5.3-marathon",
    "request_id": "req_74d82f6f1c644d6fa70eda4efde5153d",
    "trace_id": "811fe0355f3d45ddb8312e84fd768dc3"
  }
}
```

## Examples

<details>

<summary>**Responses API** — Ask GLM-5.3 a short question using the Responses API</summary>



```ts
const response = await env.AI.run(
  'z-ai/glm-5.3',
  { input: 'Explain in two sentences when to use a mutex in Go.', max_output_tokens: 256 },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/responses \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "z-ai/glm-5.3",
  "input": "Explain in two sentences when to use a mutex in Go.",
  "max_output_tokens": 256
}'
```

```
In Go, use a mutex when multiple goroutines need safe access to shared state (like a map, slice, or struct) that they both read and write, preventing race conditions and data corruption. Prefer alternatives like channels or atomic operations for simpler cases, but reach for a mutex when protecting a small critical section or when the shared data doesn't fit a message-passing model.
```

```json
{
  "id": "resp_req_f1bfe9d18afa45c98c0e961da4669d38",
  "object": "response",
  "created_at": 1795545293,
  "model": "z-ai/glm-5.3",
  "output": [
    {
      "content": [
        {
          "annotations": [],
          "text": "In Go, use a mutex when multiple goroutines need safe access to shared state (like a map, slice, or struct) that they both read and write, preventing race conditions and data corruption. Prefer alternatives like channels or atomic operations for simpler cases, but reach for a mutex when protecting a small critical section or when the shared data doesn't fit a message-passing model.",
          "type": "output_text"
        }
      ],
      "id": "msg_req_f1bfe9d18afa45c98c0e961da4669d38",
      "role": "assistant",
      "status": "completed",
      "type": "message"
    }
  ],
  "status": "completed",
  "usage": {
    "input_tokens": 25,
    "output_tokens": 78,
    "total_tokens": 103,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens_details": {
      "reasoning_tokens": 0
    }
  },
  "error": null,
  "incomplete_details": null,
  "parallel_tool_calls": true,
  "subconscious": {
    "logical_model": "subconscious/glm-5.3-marathon",
    "request_id": "req_f1bfe9d18afa45c98c0e961da4669d38",
    "trace_id": "122fa51309e2428a8ff2cb988b3e1874"
  },
  "tool_choice": "auto",
  "tools": []
}
```

</details>

<details>

<summary>**System Message** — Use a system instruction to set the style of a short programming answer</summary>



```ts
const response = await env.AI.run(
  'z-ai/glm-5.3',
  {
    messages: [
      { role: 'system', content: 'You are a concise programming tutor. Answer in one sentence.' },
      { role: 'user', content: 'What does the size property of a JavaScript Map return?' },
    ],
    max_tokens: 512,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "z-ai/glm-5.3",
  "messages": [
    {
      "role": "system",
      "content": "You are a concise programming tutor. Answer in one sentence."
    },
    {
      "role": "user",
      "content": "What does the size property of a JavaScript Map return?"
    }
  ],
  "max_tokens": 512
}'
```

```
The `size` property returns the number of key-value pairs (entries) currently stored in the Map.
```

```json
{
  "id": "487104f9-94fb-40af-808a-acff99daca58",
  "object": "chat.completion",
  "created": 1795545294,
  "model": "z-ai/glm-5.3",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "The `size` property returns the number of key-value pairs (entries) currently stored in the Map.",
        "reasoning_content": "The user is asking about the `size` property of a JavaScript Map. The answer is simple: it returns the number of key-value pairs (entries) in the Map.\n\nThe system prompt says I'm a concise programming tutor and should answer in one sentence."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 36,
    "completion_tokens": 75,
    "total_tokens": 111,
    "prompt_tokens_details": {
      "cached_tokens": 0
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "end": 75,
        "start": 0,
        "version": "default"
      }
    ]
  },
  "subconscious": {
    "logical_model": "subconscious/glm-5.3-marathon",
    "request_id": "req_cfaa20b5ec9c4b27bf8a6b1984de75de",
    "trace_id": "888150ab9fc944cdb0093c93d35cad36"
  }
}
```

</details>

<details>

<summary>**Multi-turn Conversation** — Use earlier messages to answer a brief follow-up question</summary>



```ts
const response = await env.AI.run(
  'z-ai/glm-5.3',
  {
    messages: [
      { role: 'user', content: 'Name a primary color.' },
      { role: 'assistant', content: 'Red is a primary color.' },
      { role: 'user', content: 'Name a different primary color. Reply with just the color.' },
    ],
    max_tokens: 256,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "z-ai/glm-5.3",
  "messages": [
    {
      "role": "user",
      "content": "Name a primary color."
    },
    {
      "role": "assistant",
      "content": "Red is a primary color."
    },
    {
      "role": "user",
      "content": "Name a different primary color. Reply with just the color."
    }
  ],
  "max_tokens": 256
}'
```

```
Blue
```

```json
{
  "id": "a71d4fa4-8cfc-4f91-8143-950d794bb000",
  "object": "chat.completion",
  "created": 1795545295,
  "model": "z-ai/glm-5.3",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Blue",
        "reasoning_content": "The user asked for a primary color, I said red. Now they want a different primary color, and they want just the color as the reply. Primary colors are red, blue, and yellow (in traditional color theory). So I should say blue or yellow. They said reply with just the color, so I should just say the color name."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 39,
    "completion_tokens": 73,
    "total_tokens": 112,
    "prompt_tokens_details": {
      "cached_tokens": 0
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "end": 73,
        "start": 0,
        "version": "default"
      }
    ]
  },
  "subconscious": {
    "logical_model": "subconscious/glm-5.3-marathon",
    "request_id": "req_300cc825967c4a708016f1715babfa6e",
    "trace_id": "7ea79b1b3586485384db0c761b6096cc"
  }
}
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

Input [Open](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/z-ai/glm-5.3/#page","headline":"GLM-5.3","description":"GLM-5.3 from Z.ai, available through Cloudflare Workers AI and Subconscious.","url":"https://developers.cloudflare.com/ai/models/z-ai/glm-5.3/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
