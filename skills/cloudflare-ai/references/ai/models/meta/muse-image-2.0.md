---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Muse Image 2 is Meta's most capable image model. It generates and edits images from text and up to 10 input images, with clean lettering and people and products that stay recognizable from one image to the next.
title: Muse Image 2
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Meta logo](https://examples.aig.cloudflare.com/provider-icons/meta/brand-4d03d101eaca7459.svg)![Meta logo](https://examples.aig.cloudflare.com/provider-icons/meta/brand-dark-c204964989531c07.svg)

# Muse Image 2

Text-to-Image • Meta

Model ID

`meta/muse-image-2.0` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

Muse Image 2 is Meta's most capable image model. It generates and edits images from text and up to 10 input images, with clean lettering and people and products that stay recognizable from one image to the next.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://dev.meta.ai/docs/muse-image) |
| Zero data retention | Yes |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/meta/brand-4d03d101eaca7459.svg)![](https://examples.aig.cloudflare.com/provider-icons/meta/brand-dark-c204964989531c07.svg) [Meta ↗](https://ai.meta.com/) | `meta` | <ul><li>Per image: $0.01</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'meta/muse-image-2.0',
  {
    prompt: 'A retro travel poster of Lisbon at dusk, with the words "Lisboa" in bold serif type.',
    size: '1024x1536',
    safety_identifier: 'user-1234',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "meta/muse-image-2.0",
  "input": {
    "prompt": "A retro travel poster of Lisbon at dusk, with the words \"Lisboa\" in bold serif type.",
    "size": "1024x1536",
    "safety_identifier": "user-1234"
  }
}'
```

![Travel Poster](https://examples.aig.cloudflare.com/meta/muse-image-2.0/travel-poster.webp)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/meta/muse-image-2.0/travel-poster.webp",
    "images": [
      "https://examples.aig.cloudflare.com/meta/muse-image-2.0/travel-poster.webp"
    ]
  }
}
```

## Examples

<details>

<summary>**Watercolor Edit** — Edit an input image while keeping the rest of it as it was.</summary>



```ts
const response = await env.AI.run(
  'meta/muse-image-2.0',
  {
    images: ['https://storage.googleapis.com/cloud-samples-data/generative-ai/image/scones.jpg'],
    prompt: 'Turn @Image1 into a loose watercolor painting. Keep the composition unchanged.',
    safety_identifier: 'user-1234',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "meta/muse-image-2.0",
  "input": {
    "images": [
      "https://storage.googleapis.com/cloud-samples-data/generative-ai/image/scones.jpg"
    ],
    "prompt": "Turn @Image1 into a loose watercolor painting. Keep the composition unchanged.",
    "safety_identifier": "user-1234"
  }
}'
```

![Watercolor Edit](https://examples.aig.cloudflare.com/meta/muse-image-2.0/watercolor-edit.webp)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/meta/muse-image-2.0/watercolor-edit.webp",
    "images": [
      "https://examples.aig.cloudflare.com/meta/muse-image-2.0/watercolor-edit.webp"
    ]
  }
}
```

</details>

## Parameters

prompt

`string`requiredminLength: 1What to make or change. Name input images as @Image1, @Image2 and so on, in the order of \`images\`. Put any words that should appear in the image in quotes.

▶images\[]

`array`minItems: 1maxItems: 10Up to 10 input images to edit or combine. Without them, the model generates.

▶size

`one of`

n

`integer`requireddefault: 1minimum: 1maximum: 10Number of images, 1 to 10.

output\_format

`string`enum: webp, png, jpegDefaults to webp.

safety\_identifier

`string`maxLength: 64A stable ID for the end user behind the request, such as a hashed user ID.

image

`string`The first generated image.

▶images\[]

`array`minItems: 1Every generated image in provider order; the first is \`image\`.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/meta/muse-image-2.0/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/meta/muse-image-2.0/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/meta/muse-image-2.0/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/meta/muse-image-2.0/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/meta/muse-image-2.0/#page","headline":"Muse Image 2","description":"Muse Image 2 is Meta's most capable image model. It generates and edits images from text and up to 10 input images, with clean lettering and people and products that stay recognizable from one image to the next.","url":"https://developers.cloudflare.com/ai/models/meta/muse-image-2.0/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
