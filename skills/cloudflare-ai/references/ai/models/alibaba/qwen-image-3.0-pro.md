---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Alibaba's Qwen Image 3.0 Pro generates images from text prompts with a focus on complex layout generation, small-text precision, and multilingual font rendering. Supports up to 6 image variants per call, negative prompts, seed control, and optional prompt rewriting.
title: Qwen Image 3.0 Pro
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Alibaba logo](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-51a7c683e16a7f0f.svg)![Alibaba logo](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-dark-394de5dee134b075.svg)

# Qwen Image 3.0 Pro

Text-to-Image • Alibaba

Model ID

`alibaba/qwen-image-3.0-pro` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Alibaba's Qwen Image 3.0 Pro generates images from text prompts with a focus on complex layout generation, small-text precision, and multilingual font rendering. Supports up to 6 image variants per call, negative prompts, seed control, and optional prompt rewriting.

| Model Info | |
| --- | --- |
| Terms and License | [link ↗](https://www.alibabacloud.com/help/en/legal) |
| More information | [link ↗](https://www.alibabacloud.com/en/solutions/generative-ai/qwen) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-51a7c683e16a7f0f.svg)![](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-dark-394de5dee134b075.svg) [Alibaba ↗](https://www.alibabacloud.com/en/solutions/generative-ai) | `alibaba` | <ul><li>Per image: $0.04</li><li>Per 1K image: $0.04</li><li>Per 2K image: $0.07</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'alibaba/qwen-image-3.0-pro',
  { prompt: 'A golden retriever puppy playing in autumn leaves' },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "alibaba/qwen-image-3.0-pro",
  "input": {
    "prompt": "A golden retriever puppy playing in autumn leaves"
  }
}'
```

![Simple Generation](https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/simple-generation.png)

```json
{
  "gatewayMetadata": {
    "keySource": "Unified"
  },
  "result": {
    "images": [
      "https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/simple-generation.png"
    ]
  },
  "state": "Completed"
}
```

## Examples

<details>

<summary>**Multiple Variants** — Generate several image variants from a single call</summary>



```ts
const response = await env.AI.run(
  'alibaba/qwen-image-3.0-pro',
  { prompt: 'A minimalist logo for a coffee roastery, line art style, single color', n: 4 },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "alibaba/qwen-image-3.0-pro",
  "input": {
    "prompt": "A minimalist logo for a coffee roastery, line art style, single color",
    "n": 4
  }
}'
```

![Multiple Variants](https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-0.png)![Multiple Variants](https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-1.png)![Multiple Variants](https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-2.png)![Multiple Variants](https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-3.png)

```json
{
  "gatewayMetadata": {
    "keySource": "Unified"
  },
  "result": {
    "images": [
      "https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-0.png",
      "https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-1.png",
      "https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-2.png",
      "https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/multiple-variants-3.png"
    ]
  },
  "state": "Completed"
}
```

</details>

<details>

<summary>**Negative Prompt** — Guide generation away from unwanted elements</summary>



```ts
const response = await env.AI.run(
  'alibaba/qwen-image-3.0-pro',
  {
    prompt: 'A detailed oil painting portrait of a Renaissance nobleman with intricate lace collar',
    negative_prompt: 'modern clothing, photograph, blurry, low quality',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "alibaba/qwen-image-3.0-pro",
  "input": {
    "prompt": "A detailed oil painting portrait of a Renaissance nobleman with intricate lace collar",
    "negative_prompt": "modern clothing, photograph, blurry, low quality"
  }
}'
```

![Negative Prompt](https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/negative-prompt.png)

```json
{
  "gatewayMetadata": {
    "keySource": "Unified"
  },
  "result": {
    "images": [
      "https://examples.aig.cloudflare.com/alibaba/qwen-image-3.0-pro/negative-prompt.png"
    ]
  },
  "state": "Completed"
}
```

</details>

## Parameters

prompt

`string`required

size

`string`requireddefault: 1024x1024pattern: ^\\d+x\\d+$

negative\_prompt

`string`maxLength: 500

n

`integer`minimum: 1maximum: 6

seed

`integer`minimum: 0maximum: 2147483647

watermark

`boolean`

prompt\_extend

`boolean`

prompt\_extend\_mode

`string`enum: direct, agent

▶images\[]

`array`minItems: 1format: uri

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/alibaba/qwen-image-3.0-pro/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/alibaba/qwen-image-3.0-pro/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/alibaba/qwen-image-3.0-pro/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/alibaba/qwen-image-3.0-pro/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/alibaba/qwen-image-3.0-pro/#page","headline":"Qwen Image 3.0 Pro","description":"Alibaba's Qwen Image 3.0 Pro generates images from text prompts with a focus on complex layout generation, small-text precision, and multilingual font rendering. Supports up to 6 image variants per call, negative prompts, seed control, and optional prompt rewriting.","url":"https://developers.cloudflare.com/ai/models/alibaba/qwen-image-3.0-pro/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
