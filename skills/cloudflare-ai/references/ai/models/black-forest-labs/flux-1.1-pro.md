---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: FLUX1.1 [pro] is Black Forest Labs' fast, reliable text-to-image model. It follows long, detailed prompts closely, renders legible text, and generates custom sizes up to 1440×1440.
title: FLUX1.1 [pro]
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Black Forest Labs logo](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-cab96c2ab01e195d.svg)![Black Forest Labs logo](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-dark-7edcf11d64fc5132.svg)

# FLUX1.1 \[pro]

Text-to-Image • Black Forest Labs

Model ID

`black-forest-labs/flux-1.1-pro` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

FLUX1.1 \[pro] is Black Forest Labs' fast, reliable text-to-image model. It follows long, detailed prompts closely, renders legible text, and generates custom sizes up to 1440×1440.

| Model Info | |
| --- | --- |
| Terms and License | [link ↗](https://blackforestlabs.ai/terms-of-service/) |
| More information | [link ↗](https://docs.bfl.ml/api-reference/models/generate-an-image-with-flux11-[pro]) |
| Zero data retention | Yes |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-cab96c2ab01e195d.svg)![](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-dark-7edcf11d64fc5132.svg) [Black Forest Labs ↗](https://blackforestlabs.ai/) | `black-forest-labs` | <ul><li>Per image: $0.04</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'black-forest-labs/flux-1.1-pro',
  {
    prompt:
      'A cozy bookshop window at dusk. On the left, a stack of three cobalt-blue books; in the center, an orange tabby cat asleep on a red velvet cushion; on the right, a brass telescope on a wooden stand. A chalkboard sign in the window reads "OPEN UNTIL 9". Warm lamplight inside, rain streaks on the glass, photorealistic.',
    width: 1440,
    height: 960,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-1.1-pro",
  "input": {
    "prompt": "A cozy bookshop window at dusk. On the left, a stack of three cobalt-blue books; in the center, an orange tabby cat asleep on a red velvet cushion; on the right, a brass telescope on a wooden stand. A chalkboard sign in the window reads \"OPEN UNTIL 9\". Warm lamplight inside, rain streaks on the glass, photorealistic.",
    "width": 1440,
    "height": 960
  }
}'
```

![Detailed Scene, Exact Layout](https://examples.aig.cloudflare.com/black-forest-labs/flux-1.1-pro/detailed-scene-exact-layout.jpeg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-1.1-pro/detailed-scene-exact-layout.jpeg"
  }
}
```

## Examples

<details>

<summary>**Poster with Typography** — Portrait poster with a large title and a small caption rendered as written, saved as PNG.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-1.1-pro',
  {
    prompt:
      'Minimalist travel poster for Kyoto: a vermilion torii gate at sunrise over still water, flat geometric shapes, a palette of cream, vermilion and indigo. A large serif title at the top reads "KYOTO" and a small caption at the bottom reads "Autumn 2026".',
    width: 832,
    height: 1440,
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
  "model": "black-forest-labs/flux-1.1-pro",
  "input": {
    "prompt": "Minimalist travel poster for Kyoto: a vermilion torii gate at sunrise over still water, flat geometric shapes, a palette of cream, vermilion and indigo. A large serif title at the top reads \"KYOTO\" and a small caption at the bottom reads \"Autumn 2026\".",
    "width": 832,
    "height": 1440,
    "output_format": "png"
  }
}'
```

![Poster with Typography](https://examples.aig.cloudflare.com/black-forest-labs/flux-1.1-pro/poster-with-typography.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-1.1-pro/poster-with-typography.png"
  }
}
```

</details>

<details>

<summary>**Prompt Upsampling** — Turns a four-word prompt into a rich scene with prompt_upsampling; the seed makes it repeatable.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-1.1-pro',
  { prompt: 'a lighthouse in a storm', prompt_upsampling: true, seed: 42 },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-1.1-pro",
  "input": {
    "prompt": "a lighthouse in a storm",
    "prompt_upsampling": true,
    "seed": 42
  }
}'
```

![Prompt Upsampling](https://examples.aig.cloudflare.com/black-forest-labs/flux-1.1-pro/prompt-upsampling.jpeg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-1.1-pro/prompt-upsampling.jpeg"
  }
}
```

</details>

## Parameters

prompt

`string`requiredminLength: 1Text description of the image to generate.

image\_prompt

`string`Optional reference image (Flux Redux) as an HTTPS URL, data URI or base64.

width

`integer`minimum: 256maximum: 1440multipleOf: 32Image width in pixels, 256-1440, a multiple of 32. Defaults to 1024.

height

`integer`minimum: 256maximum: 1440multipleOf: 32Image height in pixels, 256-1440, a multiple of 32. Defaults to 768.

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

Input [Open](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-1.1-pro/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-1.1-pro/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-1.1-pro/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-1.1-pro/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/black-forest-labs/flux-1.1-pro/#page","headline":"FLUX1.1 [pro]","description":"FLUX1.1 [pro] is Black Forest Labs' fast, reliable text-to-image model. It follows long, detailed prompts closely, renders legible text, and generates custom sizes up to 1440×1440.","url":"https://developers.cloudflare.com/ai/models/black-forest-labs/flux-1.1-pro/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
