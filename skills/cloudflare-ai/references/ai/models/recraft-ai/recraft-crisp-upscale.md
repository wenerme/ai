---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Recraft Crisp Upscale increases the resolution of an image and makes it sharper and cleaner while keeping the content exactly the same. It is fast and inexpensive, for web graphics, illustrations and product images.
title: Recraft Crisp Upscale
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Recraft logo](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-1b3d47c3b3ee6b3e.svg)![Recraft logo](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-dark-2a4a6096466e4efb.svg)

# Recraft Crisp Upscale

Image-to-Image • Recraft

Model ID

`recraft-ai/recraft-crisp-upscale` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Recraft Crisp Upscale increases the resolution of an image and makes it sharper and cleaner while keeping the content exactly the same. It is fast and inexpensive, for web graphics, illustrations and product images.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://www.recraft.ai/docs/api-reference/tools/upscale) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-1b3d47c3b3ee6b3e.svg)![](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-dark-2a4a6096466e4efb.svg) [Recraft ↗](https://www.recraft.ai/) | `recraft` | <ul><li>Per image: $0.004</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'recraft-ai/recraft-crisp-upscale',
  {
    image:
      'https://cdn.prod.website-files.com/655727fe69827d9a402de12c/679b82f54ef9617939df9d8e_motorcycle--going-fast.png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "recraft-ai/recraft-crisp-upscale",
  "input": {
    "image": "https://cdn.prod.website-files.com/655727fe69827d9a402de12c/679b82f54ef9617939df9d8e_motorcycle--going-fast.png"
  }
}'
```

![Sharpen an Illustration](https://examples.aig.cloudflare.com/recraft-ai/recraft-crisp-upscale/sharpen-an-illustration.webp)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/recraft-ai/recraft-crisp-upscale/sharpen-an-illustration.webp"
  }
}
```

## Examples

<details>

<summary>**Upscale a Photo to PNG** — Increase a photo's resolution and get a PNG back.</summary>



```ts
const response = await env.AI.run(
  'recraft-ai/recraft-crisp-upscale',
  {
    image:
      'https://mintcdn.com/recraft/oXUn6pSamjjesh6p/images/photorealism-exp1-1-1.png?fit=max&auto=format&n=oXUn6pSamjjesh6p&q=85&s=8ccc2857cfb0195dfe4f56817659c202',
    image_format: 'png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "recraft-ai/recraft-crisp-upscale",
  "input": {
    "image": "https://mintcdn.com/recraft/oXUn6pSamjjesh6p/images/photorealism-exp1-1-1.png?fit=max&auto=format&n=oXUn6pSamjjesh6p&q=85&s=8ccc2857cfb0195dfe4f56817659c202",
    "image_format": "png"
  }
}'
```

![Upscale a Photo to PNG](https://examples.aig.cloudflare.com/recraft-ai/recraft-crisp-upscale/upscale-a-photo-to-png.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/recraft-ai/recraft-crisp-upscale/upscale-a-photo-to-png.png"
  }
}
```

</details>

## Parameters

image

`string`requiredminLength: 1URL or data URL of the input image: PNG, JPG or WEBP, under 20 MB, up to 16 MP, sides 32 to 4096 px.

image\_format

`string`enum: webp, pngOutput format: "webp" (lossless, the default) or "png".

image

`string`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-crisp-upscale/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-crisp-upscale/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-crisp-upscale/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-crisp-upscale/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/recraft-ai/recraft-crisp-upscale/#page","headline":"Recraft Crisp Upscale","description":"Recraft Crisp Upscale increases the resolution of an image and makes it sharper and cleaner while keeping the content exactly the same. It is fast and inexpensive, for web graphics, illustrations and product images.","url":"https://developers.cloudflare.com/ai/models/recraft-ai/recraft-crisp-upscale/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
