---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Google's Nano Banana 3 image generation and editing model, the successor to Nano Banana 2.1. Combine up to 14 reference images, edit with plain-language instructions, render legible text, ground images in live Google Search results, generate transparent PNGs, choose how much the model thinks, and output up to 8K.
title: Nano Banana 3
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Google logo](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![Google logo](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg)

# Nano Banana 3

Text-to-Image • Google

Model ID

`google/nano-banana-3` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Google's Nano Banana 3 image generation and editing model, the successor to Nano Banana 2.1. Combine up to 14 reference images, edit with plain-language instructions, render legible text, ground images in live Google Search results, generate transparent PNGs, choose how much the model thinks, and output up to 8K.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 131,072 tokens |
| Terms and License | [link ↗](https://ai.google.dev/gemini-api/terms) |
| More information | [link ↗](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg) [Google ↗](https://ai.google/) | `google-vertex-ai` | <ul><li>Input image: $1.50 per 1M tokens</li><li>Input text: $1.50 per 1M tokens</li><li>Output image: $30.00 per 1M tokens</li><li>Reasoning: $7.50 per 1M tokens</li><li>Output text: $7.50 per 1M tokens</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'google/nano-banana-3',
  {
    prompt:
      "A clean 4K infographic titled 'How a Request Flows Through AI Gateway' with five numbered steps in a left-to-right row: 1 Request, 2 Cache check, 3 Route to model, 4 Log and bill, 5 Response. Flat vector icons, white background, orange accents, every word spelled exactly as written",
    aspect_ratio: '16:9',
    resolution: '4K',
    output_format: 'png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/nano-banana-3",
  "input": {
    "prompt": "A clean 4K infographic titled '\''How a Request Flows Through AI Gateway'\'' with five numbered steps in a left-to-right row: 1 Request, 2 Cache check, 3 Route to model, 4 Log and bill, 5 Response. Flat vector icons, white background, orange accents, every word spelled exactly as written",
    "aspect_ratio": "16:9",
    "resolution": "4K",
    "output_format": "png"
  }
}'
```

![Legible Infographic](https://examples.aig.cloudflare.com/google/nano-banana-3/legible-infographic.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/google/nano-banana-3/legible-infographic.png"
  }
}
```

## Examples

<details>

<summary>**Targeted Edit** — Change one detail of a photo and leave the rest untouched</summary>



```ts
const response = await env.AI.run(
  'google/nano-banana-3',
  {
    prompt:
      "Change only the tablecloth to a blue gingham pattern and add a small chalkboard sign that reads 'Fresh today'. Keep the scones, plate, lighting and framing exactly the same",
    image_input: ['https://storage.googleapis.com/cloud-samples-data/generative-ai/image/scones.jpg'],
    aspect_ratio: 'match_input_image',
    output_format: 'png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/nano-banana-3",
  "input": {
    "prompt": "Change only the tablecloth to a blue gingham pattern and add a small chalkboard sign that reads '\''Fresh today'\''. Keep the scones, plate, lighting and framing exactly the same",
    "image_input": [
      "https://storage.googleapis.com/cloud-samples-data/generative-ai/image/scones.jpg"
    ],
    "aspect_ratio": "match_input_image",
    "output_format": "png"
  }
}'
```

![Targeted Edit](https://examples.aig.cloudflare.com/google/nano-banana-3/targeted-edit.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/google/nano-banana-3/targeted-edit.png"
  }
}
```

</details>

<details>

<summary>**Multi-Image Composition** — Combine subjects from several reference images into one consistent scene</summary>



```ts
const response = await env.AI.run(
  'google/nano-banana-3',
  {
    prompt:
      "Seat the cat from the second image at a cozy cafe table beside the plate of scones from the first image. Keep the cat's fur pattern and the scones exactly as shown, with warm morning window light",
    image_input: [
      'https://storage.googleapis.com/cloud-samples-data/generative-ai/image/scones.jpg',
      'https://storage.googleapis.com/cloud-samples-data/generative-ai/image/320px-Felis_catus-cat_on_snow.jpg',
    ],
    aspect_ratio: '4:3',
    output_format: 'jpg',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/nano-banana-3",
  "input": {
    "prompt": "Seat the cat from the second image at a cozy cafe table beside the plate of scones from the first image. Keep the cat'\''s fur pattern and the scones exactly as shown, with warm morning window light",
    "image_input": [
      "https://storage.googleapis.com/cloud-samples-data/generative-ai/image/scones.jpg",
      "https://storage.googleapis.com/cloud-samples-data/generative-ai/image/320px-Felis_catus-cat_on_snow.jpg"
    ],
    "aspect_ratio": "4:3",
    "output_format": "jpg"
  }
}'
```

![Multi-Image Composition](https://examples.aig.cloudflare.com/google/nano-banana-3/multi-image-composition.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/google/nano-banana-3/multi-image-composition.jpg"
  }
}
```

</details>

<details>

<summary>**Search-Grounded Forecast** — Ground an image in live Google Search results</summary>



```ts
const response = await env.AI.run(
  'google/nano-banana-3',
  {
    prompt:
      "A mobile weather card showing this week's real forecast for Lisbon, with each day's name, high and low in Celsius, and a simple weather icon per day",
    aspect_ratio: '9:16',
    google_search: true,
    output_format: 'png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/nano-banana-3",
  "input": {
    "prompt": "A mobile weather card showing this week'\''s real forecast for Lisbon, with each day'\''s name, high and low in Celsius, and a simple weather icon per day",
    "aspect_ratio": "9:16",
    "google_search": true,
    "output_format": "png"
  }
}'
```

![Search-Grounded Forecast](https://examples.aig.cloudflare.com/google/nano-banana-3/search-grounded-forecast.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/google/nano-banana-3/search-grounded-forecast.png"
  }
}
```

</details>

<details>

<summary>**Wide Hero Banner** — Design a wide website banner with a crisp headline</summary>



```ts
const response = await env.AI.run(
  'google/nano-banana-3',
  {
    prompt:
      "A website hero banner with the headline 'Ship AI apps faster' in bold sans-serif on the left and an abstract orange-to-purple network illustration on the right",
    aspect_ratio: '4:1',
    resolution: '2K',
    output_format: 'jpg',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/nano-banana-3",
  "input": {
    "prompt": "A website hero banner with the headline '\''Ship AI apps faster'\'' in bold sans-serif on the left and an abstract orange-to-purple network illustration on the right",
    "aspect_ratio": "4:1",
    "resolution": "2K",
    "output_format": "jpg"
  }
}'
```

![Wide Hero Banner](https://examples.aig.cloudflare.com/google/nano-banana-3/wide-hero-banner.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/google/nano-banana-3/wide-hero-banner.jpg"
  }
}
```

</details>

<details>

<summary>**Transparent Mascot** — Generate a ready-to-use asset on a transparent background</summary>



```ts
const response = await env.AI.run(
  'google/nano-banana-3',
  {
    prompt:
      'A glossy 3D orange cloud mascot with a friendly smile, waving one hand, crisp silhouette edges, no outline, no glow and no drop shadow',
    aspect_ratio: '1:1',
    resolution: '2K',
    background: 'transparent',
    output_format: 'png',
    thinking_level: 'high',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/nano-banana-3",
  "input": {
    "prompt": "A glossy 3D orange cloud mascot with a friendly smile, waving one hand, crisp silhouette edges, no outline, no glow and no drop shadow",
    "aspect_ratio": "1:1",
    "resolution": "2K",
    "background": "transparent",
    "output_format": "png",
    "thinking_level": "high"
  }
}'
```

![Transparent Mascot](https://examples.aig.cloudflare.com/google/nano-banana-3/transparent-mascot.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/google/nano-banana-3/transparent-mascot.png"
  }
}
```

</details>

## Parameters

prompt

`string`required

▶image\_input\[]

`array`maxItems: 14

aspect\_ratio

`string`enum: match\_input\_image, 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, 1:4, 1:8, 4:1, 8:1

output\_format

`string`enum: jpg, png

resolution

`string`enum: 1K, 2K, 4K, 8K

google\_search

`boolean`

image\_search

`boolean`

background

`string`enum: auto, transparent, opaque

thinking\_level

`string`enum: medium, high

image

`string`format: uri

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/google/nano-banana-3/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/google/nano-banana-3/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/google/nano-banana-3/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/google/nano-banana-3/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/google/nano-banana-3/#page","headline":"Nano Banana 3","description":"Google's Nano Banana 3 image generation and editing model, the successor to Nano Banana 2.1. Combine up to 14 reference images, edit with plain-language instructions, render legible text, ground images in live Google Search results, generate transparent PNGs, choose how much the model thinks, and output up to 8K.","url":"https://developers.cloudflare.com/ai/models/google/nano-banana-3/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
