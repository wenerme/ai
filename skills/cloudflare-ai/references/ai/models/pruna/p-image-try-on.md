---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Pruna's P-Image Try-On virtually fits one or more garments onto a person's photo. Provide a photo of a person plus garment reference images and the model realistically dresses the person in the provided garments.
title: P-Image Try-On
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg)

# P-Image Try-On

Image-to-Image • Pruna AI

Model ID

`pruna/p-image-try-on` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Pruna's P-Image Try-On virtually fits one or more garments onto a person's photo. Provide a photo of a person plus garment reference images and the model realistically dresses the person in the provided garments.

Tip

**70% off P-Image-Try-On:** Save 70% on all inference with P-Image-Try-On until Sunday, 21 June at 11:59 PM CEST

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.api.pruna.ai/guides/quickstart) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg) [Pruna AI ↗](https://www.pruna.ai/) | `pruna` | <ul><li>Per image: $0.015</li><li>Per input image: $0.008</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'pruna/p-image-try-on',
  {
    person_image:
      'https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/human/00121_00.jpg',
    garment_images: [
      'https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/cloth/04469_00.jpg',
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "pruna/p-image-try-on",
  "input": {
    "person_image": "https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/human/00121_00.jpg",
    "garment_images": [
      "https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/cloth/04469_00.jpg"
    ]
  }
}'
```

![Single Garment]()

```json
{
  "state": "Completed",
  "result": {
    "image": "data:image/jpeg;base64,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
... response truncated ...
```

## Examples

<details>

<summary>**Turbo PNG** — Faster generation with turbo optimizations, returning a PNG.</summary>



```ts
const response = await env.AI.run(
  'pruna/p-image-try-on',
  {
    person_image:
      'https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/human/00121_00.jpg',
    garment_images: [
      'https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/cloth/09163_00.jpg',
    ],
    turbo: true,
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
  "model": "pruna/p-image-try-on",
  "input": {
    "person_image": "https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/human/00121_00.jpg",
    "garment_images": [
      "https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/cloth/09163_00.jpg"
    ],
    "turbo": true,
    "output_format": "png"
  }
}'
```

![Turbo PNG]()

```json
{
  "state": "Completed",
  "result": {
    "image": "data:image/png;base64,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
... response truncated ...
```

</details>

## Parameters

person\_image

`string`requiredImage of the person to dress. A publicly reachable HTTP(S) URL or a base64 data URI (data:image/...;base64,...).

▶garment\_images\[]

`array`requiredminItems: 1maxItems: 11Garment reference images to fit onto the person. Each entry is an HTTP(S) URL or a base64 data URI. Up to 6 recommended, up to 11 supported.

prompt

`string`requireddefault: Experimental guidance for non-flatlay garment images, e.g. which garment from which image to use.

seed

`integer`minimum: -9007199254740991maximum: 9007199254740991Random seed. Leave unset for a random seed.

turbo

`boolean`requireddefault: falseRun faster with additional optimizations. Not recommended for more than 4 garments.

output\_format

`string`requireddefault: jpgenum: webp, jpg, pngFormat of the saved output image.

output\_quality

`integer`requireddefault: 95minimum: 0maximum: 100Quality for jpg/webp outputs, from 0 to 100.

reference\_pose

`string`Optional reference pose image (HTTP(S) URL or data URI). When provided, the person is reposed to match this reference before virtual try-on.

preserve\_input\_size

`boolean`requireddefault: trueReturn the output at the original input resolution.

image

`string`format: uriPresigned URL for the generated try-on image.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/pruna/p-image-try-on/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image-try-on/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/pruna/p-image-try-on/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image-try-on/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/pruna/p-image-try-on/#page","headline":"P-Image Try-On","description":"Pruna's P-Image Try-On virtually fits one or more garments onto a person's photo. Provide a photo of a person plus garment reference images and the model realistically dresses the person in the provided garments.","url":"https://developers.cloudflare.com/ai/models/pruna/p-image-try-on/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
