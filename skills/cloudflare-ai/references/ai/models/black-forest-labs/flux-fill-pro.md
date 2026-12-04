---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: FLUX.1 Fill [pro] is Black Forest Labs' professional inpainting and outpainting model. It repaints only the masked part of an image from a text prompt, blending seamlessly with the rest, and can also fill transparent areas or extend an image past its borders.
title: FLUX.1 Fill [pro]
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Black Forest Labs logo](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-cab96c2ab01e195d.svg)![Black Forest Labs logo](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-dark-7edcf11d64fc5132.svg)

# FLUX.1 Fill \[pro]

Image-to-Image • Black Forest Labs

Model ID

`black-forest-labs/flux-fill-pro` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

FLUX.1 Fill \[pro] is Black Forest Labs' professional inpainting and outpainting model. It repaints only the masked part of an image from a text prompt, blending seamlessly with the rest, and can also fill transparent areas or extend an image past its borders.

| Model Info | |
| --- | --- |
| Terms and License | [link ↗](https://blackforestlabs.ai/terms-of-service/) |
| More information | [link ↗](https://docs.bfl.ml/api-reference/models/inpaint-an-image-with-flux1-fill-[pro]-using-an-input-image-and-mask) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-cab96c2ab01e195d.svg)![](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-dark-7edcf11d64fc5132.svg) [Black Forest Labs ↗](https://blackforestlabs.ai/) | `black-forest-labs` | <ul><li>Per image: $0.05</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'black-forest-labs/flux-fill-pro',
  {
    prompt: 'A movie poster with the title "FLUX PILL" in bold yellow letters',
    image:
      'https://replicate.delivery/pbxt/M0gpKVE9wmEtOQFNDOpwz1uGs0u6nK2NcE85IihwlN0ZEnMF/kill-bill-poster.jpg',
    mask: 'https://replicate.delivery/pbxt/M0gpLCYdCLbnhcz95Poy66q30XW9VSCN65DoDQ8IzdzlQonw/kill-bill-mask.png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-fill-pro",
  "input": {
    "prompt": "A movie poster with the title \"FLUX PILL\" in bold yellow letters",
    "image": "https://replicate.delivery/pbxt/M0gpKVE9wmEtOQFNDOpwz1uGs0u6nK2NcE85IihwlN0ZEnMF/kill-bill-poster.jpg",
    "mask": "https://replicate.delivery/pbxt/M0gpLCYdCLbnhcz95Poy66q30XW9VSCN65DoDQ8IzdzlQonw/kill-bill-mask.png"
  }
}'
```

![Replace Text on a Poster](https://examples.aig.cloudflare.com/black-forest-labs/flux-fill-pro/replace-text-on-a-poster.jpeg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-fill-pro/replace-text-on-a-poster.jpeg"
  }
}
```

## Examples

<details>

<summary>**Swap an Outfit** — Changes only the masked jacket; the face, pose and background stay the same. Image and mask from Black Forest Labs' official examples.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-fill-pro',
  {
    prompt: 'a man in a tailored olive-green wool jacket',
    image:
      'https://replicate.delivery/pbxt/M2FNCc6Z6QPv8ERLIcPubmmxAFp9HnpsWi0CtK9o3ZDzchgb/Screenshot%202024-11-25%20at%201.10.30%E2%80%AFPM.png',
    mask: 'https://replicate.delivery/pbxt/M2FNClMAvaaRYCtWf3VP3Ikiv9U2jGemLQUiU8Hq3EHrk7Mn/denim-mask.png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-fill-pro",
  "input": {
    "prompt": "a man in a tailored olive-green wool jacket",
    "image": "https://replicate.delivery/pbxt/M2FNCc6Z6QPv8ERLIcPubmmxAFp9HnpsWi0CtK9o3ZDzchgb/Screenshot%202024-11-25%20at%201.10.30%E2%80%AFPM.png",
    "mask": "https://replicate.delivery/pbxt/M2FNClMAvaaRYCtWf3VP3Ikiv9U2jGemLQUiU8Hq3EHrk7Mn/denim-mask.png"
  }
}'
```

![Swap an Outfit](https://examples.aig.cloudflare.com/black-forest-labs/flux-fill-pro/swap-an-outfit.jpeg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-fill-pro/swap-an-outfit.jpeg"
  }
}
```

</details>

## Parameters

image

`string`requiredminLength: 1Image to edit, as an HTTPS URL, data URI or base64. Transparent areas are filled when no mask is sent.

mask

`string`Black-and-white mask the same size as the image: white areas are repainted, black areas are kept.

prompt

`string`What to paint into the masked area.

steps

`integer`minimum: 15maximum: 50Number of generation steps, 15-50. Defaults to 50.

guidance

`number`minimum: 1.5maximum: 100How strongly to follow the prompt, 1.5-100. Defaults to 60.

prompt\_upsampling

`boolean`Let the model rewrite the prompt for a more creative result. Defaults to false.

seed

`integer`minimum: -9007199254740991maximum: 9007199254740991Seed for reproducible results.

safety\_tolerance

`integer`minimum: 0maximum: 6Moderation level, from 0 (strictest) to 6 (most permissive). Defaults to 2.

output\_format

`string`enum: jpeg, png, webpOutput image format. Defaults to jpeg.

image

`string`format: uriURL of the generated image.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-fill-pro/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-fill-pro/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-fill-pro/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-fill-pro/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/black-forest-labs/flux-fill-pro/#page","headline":"FLUX.1 Fill [pro]","description":"FLUX.1 Fill [pro] is Black Forest Labs' professional inpainting and outpainting model. It repaints only the masked part of an image from a text prompt, blending seamlessly with the rest, and can also fill transparent areas or extend an image past its borders.","url":"https://developers.cloudflare.com/ai/models/black-forest-labs/flux-fill-pro/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
