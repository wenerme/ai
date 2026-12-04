---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Topaz Labs Starlight Fast 2 (slf-2) enhances and upscales source video to 1080p or 4K with faster processing than Starlight Precise. It is designed for video restoration workflows where turnaround time is important.
title: Starlight Fast 2
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Topaz Labs logo](https://examples.aig.cloudflare.com/provider-icons/topaz/brand-59994f37b3ce9faa.svg)![Topaz Labs logo](https://examples.aig.cloudflare.com/provider-icons/topaz/brand-dark-61f1d57c7d5bbe9b.svg)

# Starlight Fast 2

video-to-video • Topaz Labs

Model ID

`topaz/starlight-fast-2` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Topaz Labs Starlight Fast 2 (slf-2) enhances and upscales source video to 1080p or 4K with faster processing than Starlight Precise. It is designed for video restoration workflows where turnaround time is important.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://developer.topazlabs.com/) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/topaz/brand-59994f37b3ce9faa.svg)![](https://examples.aig.cloudflare.com/provider-icons/topaz/brand-dark-61f1d57c7d5bbe9b.svg) [Topaz Labs ↗](https://topazlabs.com) | `topaz` | <ul><li>Per provider unit: $0.12</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'topaz/starlight-fast-2',
  {
    end_index: 120,
    frame_count: 150,
    frame_rate: 29.97,
    source_container: 'mp4',
    source_height: 360,
    source_width: 640,
    start_index: 0,
    target_resolution: '1920x1080',
    upscaling_factor: 2,
    video_uri:
      'https://replicate.delivery/pbxt/PetLEVcclEkT5H9A3tYETZyAMT5GE2Sa4m6sQqPDpj8vgHga/animatediff.B572L3lv.mp4',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "topaz/starlight-fast-2",
  "input": {
    "end_index": 120,
    "frame_count": 150,
    "frame_rate": 29.97,
    "source_container": "mp4",
    "source_height": 360,
    "source_width": 640,
    "start_index": 0,
    "target_resolution": "1920x1080",
    "upscaling_factor": 2,
    "video_uri": "https://replicate.delivery/pbxt/PetLEVcclEkT5H9A3tYETZyAMT5GE2Sa4m6sQqPDpj8vgHga/animatediff.B572L3lv.mp4"
  }
}'
```

```json
{
  "state": "Completed",
  "result": {
    "video": "https://examples.aig.cloudflare.com/topaz/starlight-fast-2/fast-video-enhancement.mp4"
  },
  "gatewayMetadata": {
    "keySource": "Unified"
  }
}
```

## Parameters

video\_uri

`string`requiredformat: uriHTTPS URI of the source video to enhance

source\_container

`string`requiredenum: 3gp, avi, dv, flv, m1v, m2t, m2ts, m2v, m4v, mkv, mov, mp4, mpeg, mpg, mts, mxf, ser, ts, vob, webm, wmvContainer format of the source video

source\_width

`integer`requiredexclusiveMinimum: 0maximum: 9007199254740991Width of the source video in pixels

source\_height

`integer`requiredexclusiveMinimum: 0maximum: 9007199254740991Height of the source video in pixels

frame\_count

`integer`requiredexclusiveMinimum: 0maximum: 9007199254740991Total frame count of the source video (used by Topaz for credit estimation)

frame\_rate

`number`requiredexclusiveMinimum: 0Frame rate of the source video in frames per second (e.g. 29.97)

target\_resolution

`string`requireddefault: 1920x1080enum: 1920x1080, 3840x2160Target output resolution

upscaling\_factor

`number`requireddefault: 1minimum: 1maximum: 8Output resolution multiplier relative to the source video

start\_index

`integer`requireddefault: 0minimum: 0maximum: 9007199254740991First source frame to process

end\_index

`integer`requireddefault: 1000000minimum: 0maximum: 9007199254740991Last source frame to process

video

`string`format: uriURL to the enhanced video

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/topaz/starlight-fast-2/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/topaz/starlight-fast-2/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/topaz/starlight-fast-2/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/topaz/starlight-fast-2/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/topaz/starlight-fast-2/#page","headline":"Starlight Fast 2","description":"Topaz Labs Starlight Fast 2 (slf-2) enhances and upscales source video to 1080p or 4K with faster processing than Starlight Precise. It is designed for video restoration workflows where turnaround time is important.","url":"https://developers.cloudflare.com/ai/models/topaz/starlight-fast-2/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
