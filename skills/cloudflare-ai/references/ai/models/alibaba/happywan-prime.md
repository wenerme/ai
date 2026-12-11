---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Alibaba's HappyWan Prime text-to-video model, the higher-quality tier of HappyWan. Generates videos from text prompts of up to 25,000 characters, in an adaptive or a 21:9, 16:9, 9:16, 1:1, 4:3 or 3:4 aspect ratio, 480P, 720P or 1080P resolution, and 2 to 45 seconds of video.
title: HappyWan Prime
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Alibaba logo](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-51a7c683e16a7f0f.svg)![Alibaba logo](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-dark-394de5dee134b075.svg)

# HappyWan Prime

Text-to-Video • Alibaba

Model ID

`alibaba/happywan-prime` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Alibaba's HappyWan Prime text-to-video model, the higher-quality tier of HappyWan. Generates videos from text prompts of up to 25,000 characters, in an adaptive or a 21:9, 16:9, 9:16, 1:1, 4:3 or 3:4 aspect ratio, 480P, 720P or 1080P resolution, and 2 to 45 seconds of video.

| Model Info | |
| --- | --- |
| Terms and License | [link ↗](https://www.alibabacloud.com/help/en/legal) |
| More information | [link ↗](https://www.alibabacloud.com/help/en/model-studio/models) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-51a7c683e16a7f0f.svg)![](https://examples.aig.cloudflare.com/provider-icons/alibaba/brand-dark-394de5dee134b075.svg) [Alibaba ↗](https://www.alibabacloud.com/en/solutions/generative-ai) | `alibaba` | <ul><li>Default (per second): $0.28</li><li>@1080p (per second): $0.28</li><li>@480p (per second): $0.068</li><li>@720p (per second): $0.14</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'alibaba/happywan-prime',
  {
    prompt:
      'A kitten running across a rooftop under the moonlight, city neon lights flickering in the distance, cinematic quality, smooth camera movement.',
    resolution: '480P',
    ratio: '16:9',
    duration: 5,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "alibaba/happywan-prime",
  "input": {
    "prompt": "A kitten running across a rooftop under the moonlight, city neon lights flickering in the distance, cinematic quality, smooth camera movement.",
    "resolution": "480P",
    "ratio": "16:9",
    "duration": 5
  }
}'
```

```json
{
  "state": "Completed",
  "result": {
    "video": "https://examples.aig.cloudflare.com/alibaba/happywan-prime/adaptive-480p-text-to-video.mp4"
  }
}
```

## Parameters

prompt

`string`requiredminLength: 1maxLength: 25000

resolution

`string`enum: 480P, 720P, 1080P

ratio

`string`enum: adaptive, 21:9, 16:9, 9:16, 1:1, 4:3, 3:4

duration

`integer`minimum: 2maximum: 45

video

`string`format: uri

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/alibaba/happywan-prime/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/alibaba/happywan-prime/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/alibaba/happywan-prime/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/alibaba/happywan-prime/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/alibaba/happywan-prime/#page","headline":"HappyWan Prime","description":"Alibaba's HappyWan Prime text-to-video model, the higher-quality tier of HappyWan. Generates videos from text prompts of up to 25,000 characters, in an adaptive or a 21:9, 16:9, 9:16, 1:1, 4:3 or 3:4 aspect ratio, 480P, 720P or 1080P resolution, and 2 to 45 seconds of video.","url":"https://developers.cloudflare.com/ai/models/alibaba/happywan-prime/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
