---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Pruna's P-Image is an ultra-fast text-to-image model with automatic prompt enhancement and 2-stage refinement, combining exceptional speed with high-quality output and flexible aspect ratios.
title: P-Image
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg)

# P-Image

Text-to-Image • Pruna AI

Model ID

`pruna/p-image` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Pruna's P-Image is an ultra-fast text-to-image model with automatic prompt enhancement and 2-stage refinement, combining exceptional speed with high-quality output and flexible aspect ratios.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.api.pruna.ai/guides/quickstart) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg) [Pruna AI ↗](https://www.pruna.ai/) | `pruna` | <ul><li>Per image: $0.005</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'pruna/p-image',
  {
    prompt: 'A majestic lion standing on a rocky cliff at sunset, photorealistic, 4k',
    aspect_ratio: '16:9',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "pruna/p-image",
  "input": {
    "prompt": "A majestic lion standing on a rocky cliff at sunset, photorealistic, 4k",
    "aspect_ratio": "16:9"
  }
}'
```

![Lion at Sunset]()

```json
{
  "state": "Completed",
  "result": {
    "image": "data:image/jpeg;base64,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
... response truncated ...
```

## Examples

<details>

<summary>**Reading Nook** — Square-format generation with prompt upsampling.</summary>



```ts
const response = await env.AI.run(
  'pruna/p-image',
  {
    prompt: 'A cozy reading nook by a rainy window, warm lighting, detailed illustration',
    aspect_ratio: '1:1',
    prompt_upsampling: true,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "pruna/p-image",
  "input": {
    "prompt": "A cozy reading nook by a rainy window, warm lighting, detailed illustration",
    "aspect_ratio": "1:1",
    "prompt_upsampling": true
  }
}'
```

![Reading Nook]()

```json
{
  "state": "Completed",
  "result": {
    "image": "data:image/jpeg;base64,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
... response truncated ...
```

</details>

## Parameters

prompt

`string`requiredText description of the image to generate. The model automatically enhances prompts for better results.

aspect\_ratio

`string`requireddefault: 16:9enum: 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, customAspect ratio for the image. Use "custom" with width/height for exact dimensions.

width

`integer`minimum: 256maximum: 1440multipleOf: 16Custom width in pixels (256-1440, multiple of 16). Only used when aspect\_ratio="custom".

height

`integer`minimum: 256maximum: 1440multipleOf: 16Custom height in pixels (256-1440, multiple of 16). Only used when aspect\_ratio="custom".

lora\_weights

`string`Load LoRA weights. Supports HuggingFace URLs in the format huggingface.co/\<owner>/\<model-name>\[/\<file.safetensors>].

lora\_scale

`number`requireddefault: 0.5minimum: -1maximum: 3How strongly the LoRA should be applied (-1 to 3).

hf\_api\_token

`string`HuggingFace API token for accessing private LoRAs. This credential is forwarded verbatim to Pruna. It is only written to gateway request-body logs when the gateway-level collectLogPayload debug flag is explicitly enabled — it never appears in structured analytics logs.

prompt\_upsampling

`boolean`requireddefault: falseUpsample the prompt with an LLM for enhanced results.

seed

`integer`minimum: -9007199254740991maximum: 9007199254740991Random seed for reproducible generation.

disable\_safety\_checker

`boolean`requireddefault: falseDisable safety checker for generated images.

image

`string`format: uriPresigned URL for the generated image.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/pruna/p-image/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/pruna/p-image/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/pruna/p-image/#page","headline":"P-Image","description":"Pruna's P-Image is an ultra-fast text-to-image model with automatic prompt enhancement and 2-stage refinement, combining exceptional speed with high-quality output and flexible aspect ratios.","url":"https://developers.cloudflare.com/ai/models/pruna/p-image/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
