---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Pruna's P-Image-Upscale increases image resolution using AI, targeting 1-128 megapixels with optional detail and realism enhancement for sharper, cleaner results.
title: P-Image-Upscale
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![Pruna AI logo](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg)

# P-Image-Upscale

Image-to-Image • Pruna AI

Model ID

`pruna/p-image-upscale` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Pruna's P-Image-Upscale increases image resolution using AI, targeting 1-128 megapixels with optional detail and realism enhancement for sharper, cleaner results.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.api.pruna.ai/guides/quickstart) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-7f9dd9bd2e82a091.svg)![](https://examples.aig.cloudflare.com/provider-icons/prunaai/brand-dark-9bfe4ade0422023c.svg) [Pruna AI ↗](https://www.pruna.ai/) | `pruna` | <ul><li>Per image (1-4 MP): $0.005</li><li>Per image (5-8 MP): $0.01</li><li>Per image (9-16 MP): $0.02</li><li>Per image (17-32 MP): $0.04</li><li>Per image (33-64 MP): $0.06</li><li>Per image (65-128 MP): $0.12</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'pruna/p-image-upscale',
  {
    image: 'https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/human/00121_00.jpg',
    target: 4,
    enhance_details: true,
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
  "model": "pruna/p-image-upscale",
  "input": {
    "image": "https://huggingface.co/spaces/yisol/IDM-VTON/resolve/main/example/human/00121_00.jpg",
    "target": 4,
    "enhance_details": true,
    "output_format": "jpg"
  }
}'
```

![4MP Upscale]()

```json
{
  "state": "Completed",
  "result": {
    "image": "data:image/jpeg;base64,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IY45HA5LSIi8xAXG97MLSFNjWimOYCNTt7b3XG6u6rULnOJOw2Wi5behx8M9vTGKaKQawgsgkuaIhugH6rnOMa4E5GipYWG3quNtYNB6AFpjRaRUl8tA9gsNt2PHHb945wSBKwfVzNgx6LkzFzuhWwUQ597tO0LG39t0xUuJjKQBGhBKyyOI5hbqNytlKm1hs3T0stwyvixt3kBY9zLTQ2mTA0O1pVNCq58kj3XVlIc2RBN5AmUqMJBhog/mA/mptdOcs0E9zCgosDjlIII5hI+i2+Q4NkDbbdG0XBkOaM3cIaafIDTmbmLNSBeFsMH4BBFhEhZimXgcu2wN1tZR8stzWJNoGqm105PIlliS8fxfVUU/N5ajbjRdhoEkQQATf0R9BzXBwdcDpsncxscjQaFUECXD2C9fCYl5aTLSBrFjHWV57wXUnAgaWsmDrFjRTILW7kG7R2+qzxz01Z4bew9rMQ9jqvluptM5SLepWqniKtKq99JzmlrxkY08lPpobytWarMtqEmC4sJzgztpIK6M7auHBc05nfGx4Hz2W2Zbc2WDvrYh2Jr4bFvxNGlkYWPIa3M/311XucOrtIFNxzCBzPaQSI1IK+RzPbSdSdTpMPw5akuad9ZgCF2cIxbm4XKw0mGhGVjy5zcm5krZjnq7c2fH4fS0sWBijRzPD2ugs2Pp9F7/AA3ibsPUIaC6mPiYdZXy1Sm59ak8/wDMZ/7rZBHqCNPddNKvWrubVqMc6pSizDAcJjf5rdjn21zZYbfoeCxtPE0WPadbEdCusmF8Vw+vUoVxUDxmHxdF9Pw7GU67Ac3P33XXhnv25ssdO9ERZsBEVQEhEQRVEQERECFFUQSFYREERVRARFYQRERAREQEREBERAREQEREBERAREQEREBERAREQEREBERBISFUQSEVRBIRVEE2QIqggCJCEIIiouogIiICqiIKiIgIqogKKogiIQogIioEoIiqxKComqBAREQEREBERAREQEREBERAQoiCFFUQYwkLJQoJCqIgIiICiqFBEREBERACzaJnVYhbKYsdddkowfqfVQKu1KiAqsQsvRBQkWREBRVECFURAREQERRBURECUREBEQIIqiqCKFZKeqCIruqgid1UQRLqogIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIUBERAREQEVUQERWEERVRARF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
... response truncated ...
```

## Parameters

image

`string`requiredInput image to upscale. A publicly reachable HTTP(S) URL or a base64 data URI (data:image/...;base64,...).

target

`integer`requireddefault: 4minimum: 1maximum: 128Target resolution in megapixels (1-128). Output is capped at 128 MP.

output\_format

`string`requireddefault: jpgenum: webp, jpg, pngFormat of the output image.

output\_quality

`integer`requireddefault: 80minimum: 0maximum: 100Quality when saving the output image (0-100). Not relevant for .png outputs.

enhance\_details

`boolean`requireddefault: falseEnhance fine textures and small details.

enhance\_realism

`boolean`requireddefault: falseImprove realism. Recommended for AI-generated images.

disable\_safety\_checker

`boolean`requireddefault: falseDisable safety checker for generated images.

image

`string`format: uriPresigned URL for the upscaled image.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/pruna/p-image-upscale/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image-upscale/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/pruna/p-image-upscale/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/pruna/p-image-upscale/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/pruna/p-image-upscale/#page","headline":"P-Image-Upscale","description":"Pruna's P-Image-Upscale increases image resolution using AI, targeting 1-128 megapixels with optional detail and realism enhancement for sharper, cleaner results.","url":"https://developers.cloudflare.com/ai/models/pruna/p-image-upscale/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
