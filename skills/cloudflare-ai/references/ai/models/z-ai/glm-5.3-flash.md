---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: GLM-5.3 Flash from Z.ai, a fast multimodal reasoning and coding model served via Blackbox AI.
title: GLM-5.3 Flash
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Z.ai logo](https://examples.aig.cloudflare.com/provider-icons/zai/brand-5533ed0d5a03da2f.svg)![Z.ai logo](https://examples.aig.cloudflare.com/provider-icons/zai/brand-dark-b41ede8a7408e5c4.svg)

# GLM-5.3 Flash

Text Generation • Z.ai

Model ID

`z-ai/glm-5.3-flash` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

GLM-5.3 Flash from Z.ai, a fast multimodal reasoning and coding model served via Blackbox AI.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://www.zhipuai.cn/) |
| Zero data retention | Yes |
| Request formats | Chat Completions, Responses |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Output |
| --- | --- | --- | --- | --- |
| blackbox | `blackbox` | $1.00 | $0.10 | $4.00 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'z-ai/glm-5.3-flash',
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
  "model": "z-ai/glm-5.3-flash",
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
2 + 2 equals 4.
```

```json
{
  "id": "6b8d92f9e42741038ffc591e885b9426",
  "object": "chat.completion",
  "created": 1797280093,
  "model": "z-ai/glm-5.3-flash",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "2 + 2 equals 4.",
        "reasoning_content": "The user asks a simple arithmetic question: 2+2. The answer is 4. They want it in one sentence. Keep it brief."
      },
      "finish_reason": "stop",
      "logprobs": null,
      "matched_stop": 154827
    }
  ],
  "usage": {
    "prompt_tokens": 24,
    "completion_tokens": 40,
    "total_tokens": 64,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "reasoning_tokens": 31,
    "completion_tokens_details": {
      "reasoning_tokens": 31
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "version": "default",
        "start": 0,
        "end": 40
      }
    ]
  }
}
```

## Examples

<details>

<summary>**Responses API** — Ask GLM-5.3 Flash a short question using the Responses API</summary>



```ts
const response = await env.AI.run(
  'z-ai/glm-5.3-flash',
  { input: 'Explain in two sentences when to use a mutex in Go.', max_output_tokens: 256 },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/responses \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "z-ai/glm-5.3-flash",
  "input": "Explain in two sentences when to use a mutex in Go.",
  "max_output_tokens": 256
}'
```

```
The user is asking a simple, focused question about when to use a mutex in Go. They explicitly want two sentences. This is a technical programming question with a clear constraint on format.

Let me think about the content first. In Go, you use a mutex (from the `sync` package, typically `sync.Mutex` or `sync.RWMutex`) when you need to protect shared mutable data from concurrent access by multiple goroutines. Go's memory model says that concurrent access to the same variable without synchronization is a data race (unless all accesses are reads, or you use atomic operations or channels). So:

1. Use a mutex when multiple goroutines access (and at least one writes to) shared state simultaneously.
2. Alternative approaches exist: channels ("share memory by communicating"), atomic operations for simple counters/flags, or immutable data (no protection needed if nothing mutates).

When to use a mutex specifically: when the shared state is complex (not just a single word that can be atomic), when the critical section involves multiple related updates that need to happen together, or when channel-based coordination would be awkward. Mutexes are good for protecting in-memory caches, maps accessed concurrently, counters that can't be done with atomics, or any compound operations on shared state
```

```json
{
  "id": "68993845f1e44a83bc506ef347eac674",
  "object": "chat.completion",
  "created": 1797280095,
  "model": "glm-5.3-flash",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "",
        "reasoning_content": "The user is asking a simple, focused question about when to use a mutex in Go. They explicitly want two sentences. This is a technical programming question with a clear constraint on format.\n\nLet me think about the content first. In Go, you use a mutex (from the `sync` package, typically `sync.Mutex` or `sync.RWMutex`) when you need to protect shared mutable data from concurrent access by multiple goroutines. Go's memory model says that concurrent access to the same variable without synchronization is a data race (unless all accesses are reads, or you use atomic operations or channels). So:\n\n1. Use a mutex when multiple goroutines access (and at least one writes to) shared state simultaneously.\n2. Alternative approaches exist: channels (\"share memory by communicating\"), atomic operations for simple counters/flags, or immutable data (no protection needed if nothing mutates).\n\nWhen to use a mutex specifically: when the shared state is complex (not just a single word that can be atomic), when the critical section involves multiple related updates that need to happen together, or when channel-based coordination would be awkward. Mutexes are good for protecting in-memory caches, maps accessed concurrently, counters that can't be done with atomics, or any compound operations on shared state"
      },
      "logprobs": null,
      "finish_reason": "length",
      "matched_stop": null
    }
  ],
  "usage": {
    "prompt_tokens": 25,
    "total_tokens": 281,
    "completion_tokens": 256,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "reasoning_tokens": 256,
    "completion_tokens_details": {
      "reasoning_tokens": 256
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "version": "default",
        "start": 0,
        "end": 256
      }
    ]
  }
}
```

</details>

<details>

<summary>**System Message** — Use a system instruction to set the style of a short programming answer</summary>



```ts
const response = await env.AI.run(
  'z-ai/glm-5.3-flash',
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
  "model": "z-ai/glm-5.3-flash",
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
  "id": "e0b585bf11ce438f805340cdf48ca784",
  "object": "chat.completion",
  "created": 1797280095,
  "model": "z-ai/glm-5.3-flash",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "The `size` property returns the number of key-value pairs (entries) currently stored in the Map.",
        "reasoning_content": "The question is about the `size` property of a JavaScript Map. The `size` property returns the number of key-value pairs (entries) in the Map.\n\nThe instruction says to answer in one sentence. Keep it concise."
      },
      "finish_reason": "stop",
      "logprobs": null,
      "matched_stop": 154827
    }
  ],
  "usage": {
    "prompt_tokens": 36,
    "completion_tokens": 69,
    "total_tokens": 105,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "reasoning_tokens": 47,
    "completion_tokens_details": {
      "reasoning_tokens": 47
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "version": "default",
        "start": 0,
        "end": 69
      }
    ]
  }
}
```

</details>

<details>

<summary>**Multi-turn Conversation** — Use earlier messages to answer a brief follow-up question</summary>



```ts
const response = await env.AI.run(
  'z-ai/glm-5.3-flash',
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
  "model": "z-ai/glm-5.3-flash",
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
  "id": "8b17bb158f40412aa39182f3d129eb05",
  "object": "chat.completion",
  "created": 1797280096,
  "model": "z-ai/glm-5.3-flash",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Blue",
        "reasoning_content": "The user asked for a different primary color, and wants just the color. I already said \"red\", so another primary color would be blue or yellow. Just the color name, no extra text."
      },
      "finish_reason": "stop",
      "logprobs": null,
      "matched_stop": 154827
    }
  ],
  "usage": {
    "prompt_tokens": 39,
    "completion_tokens": 43,
    "total_tokens": 82,
    "prompt_tokens_details": {
      "cached_tokens": 0
    },
    "reasoning_tokens": 41,
    "completion_tokens_details": {
      "reasoning_tokens": 41
    }
  },
  "metadata": {
    "weight_version": "default",
    "weight_versions": [
      {
        "version": "default",
        "start": 0,
        "end": 43
      }
    ]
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

Input [Open](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3-flash/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3-flash/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3-flash/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/z-ai/glm-5.3-flash/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/z-ai/glm-5.3-flash/#page","headline":"GLM-5.3 Flash","description":"GLM-5.3 Flash from Z.ai, a fast multimodal reasoning and coding model served via Blackbox AI.","url":"https://developers.cloudflare.com/ai/models/z-ai/glm-5.3-flash/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
