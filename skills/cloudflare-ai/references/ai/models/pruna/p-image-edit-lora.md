---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Pruna's P-Image-Edit-LoRA runs P-Image-Edit with your own LoRA from Hugging Face, so a learned style or edit (anime, retouching, cinematic next shots) applies in one call. Edits 1-5 reference images at $0.01 per image.
title: P-Image-Edit-LoRA
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg)

# P-Image-Edit-LoRA

Image-to-Image • Pruna AI

Model ID

`pruna/p-image-edit-lora` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Pruna's P-Image-Edit-LoRA runs P-Image-Edit with your own LoRA from Hugging Face, so a learned style or edit (anime, retouching, cinematic next shots) applies in one call. Edits 1-5 reference images at $0.01 per image.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.api.pruna.ai/guides/models/p-image-edit-lora) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg) [Pruna AI ↗](https://www.pruna.ai/) | `pruna` | <ul><li>Per image: $0.01</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'pruna/p-image-edit-lora',
  {
    prompt: 'transform into anime',
    images: [
      'https://huggingface.co/PrunaAI/p-image-edit-photo-to-anime-lora/resolve/main/images/input_002.png',
    ],
    lora_weights: 'huggingface.co/PrunaAI/p-image-edit-photo-to-anime-lora/weights.safetensors',
    lora_scale: 1,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "pruna/p-image-edit-lora",
  "input": {
    "prompt": "transform into anime",
    "images": [
      "https://huggingface.co/PrunaAI/p-image-edit-photo-to-anime-lora/resolve/main/images/input_002.png"
    ],
    "lora_weights": "huggingface.co/PrunaAI/p-image-edit-photo-to-anime-lora/weights.safetensors",
    "lora_scale": 1
  }
}'
```

![Photo to Anime Style](https://examples.aig.cloudflare.com/pruna/p-image-edit-lora/photo-to-anime-style.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/pruna/p-image-edit-lora/photo-to-anime-style.jpg"
  }
}
```

## Examples

<details>

<summary>**Cinematic Next Scene** — Pruna's next-scene LoRA writes the next shot of a story from one frame, keeping the subject and setting consistent.</summary>



```ts
const response = await env.AI.run(
  'pruna/p-image-edit-lora',
  {
    prompt: 'Next Scene:  The cow is eating grass in the fields',
    images: [
      'https://huggingface.co/PrunaAI/p-image-edit-next-scene-lora/resolve/main/images/input_003.png',
    ],
    lora_weights: 'huggingface.co/PrunaAI/p-image-edit-next-scene-lora/weights.safetensors',
    lora_scale: 2,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "pruna/p-image-edit-lora",
  "input": {
    "prompt": "Next Scene:  The cow is eating grass in the fields",
    "images": [
      "https://huggingface.co/PrunaAI/p-image-edit-next-scene-lora/resolve/main/images/input_003.png"
    ],
    "lora_weights": "huggingface.co/PrunaAI/p-image-edit-next-scene-lora/weights.safetensors",
    "lora_scale": 2
  }
}'
```

![Cinematic Next Scene](https://examples.aig.cloudflare.com/pruna/p-image-edit-lora/cinematic-next-scene.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/pruna/p-image-edit-lora/cinematic-next-scene.jpg"
  }
}
```

</details>

## Parameters

prompt

`string`requiredminLength: 1Edit instruction, including the LoRA's trigger phrase. Refer to inputs as image 1, image 2, ...

▶images\[]

`array`requiredminItems: 1maxItems: 5Array of 1-5 input images, main image first. Each entry is an HTTP(S) URL or a base64 data URI (data:image/...;base64,...).

lora\_weights

`string`requiredpattern: ^(https:\\/\\/)?huggingface\\.co\\/\[^/\\s]+\\/\[^/\\s]+(\\/resolve\\/\[^/\\s]+)?\\/\\S+\\.safetensors$Hugging Face LoRA trained with p-image-edit-trainer, including the weights file: huggingface.co/\<owner>/\<model-name>/\<file>.safetensors (or the full https://huggingface.co/.../resolve/main/\<file>.safetensors link).

lora\_scale

`number`requireddefault: 1minimum: -1maximum: 3Strength of the LoRA, from -1 to 3.

hf\_api\_token

`string`Hugging Face token for a private LoRA. Forwarded verbatim to Pruna, and logged only when payload logging is on.

turbo

`boolean`requireddefault: trueRun faster with additional optimizations. For complicated tasks, it is recommended to turn this off.

aspect\_ratio

`string`requireddefault: match\_input\_imageenum: match\_input\_image, 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3Output aspect ratio.

seed

`integer`minimum: -9007199254740991maximum: 9007199254740991Random seed for reproducible generation.

disable\_safety\_checker

`boolean`requireddefault: falseDisable safety checker for generated images.

image

`string`format: uriPresigned URL for the edited image.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/pruna/p-image-edit-lora/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image-edit-lora/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/pruna/p-image-edit-lora/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image-edit-lora/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/pruna/p-image-edit-lora/#page","headline":"P-Image-Edit-LoRA","description":"Pruna's P-Image-Edit-LoRA runs P-Image-Edit with your own LoRA from Hugging Face, so a learned style or edit (anime, retouching, cinematic next shots) applies in one call. Edits 1-5 reference images at $0.01 per image.","url":"https://developers.cloudflare.com/ai/models/pruna/p-image-edit-lora/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
