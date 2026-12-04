---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: "LTX-2 Retake re-generates a chosen section of an existing video from a text prompt: the picture, the soundtrack, or both, while the rest of the clip stays as it was. Powered by LTX-2.3 Pro, with 1080p landscape or portrait output."
title: LTX-2 Retake
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Lightricks logo](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-0e1fe45fb5742ffa.svg)![Lightricks logo](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-dark-29f56d8b6b5fda6f.svg)

# LTX-2 Retake

video-to-video • Lightricks

Model ID

`lightricks/ltx-2-retake` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

LTX-2 Retake re-generates a chosen section of an existing video from a text prompt: the picture, the soundtrack, or both, while the rest of the clip stays as it was. Powered by LTX-2.3 Pro, with 1080p landscape or portrait output.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.ltx.io/models/ltx-2-3) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-0e1fe45fb5742ffa.svg)![](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-dark-29f56d8b6b5fda6f.svg) [Lightricks ↗](https://www.lightricks.com/) | `lightricks` | <ul><li>Default (per second): $0.10</li><li>@1080p (per second): $0.10</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'lightricks/ltx-2-retake',
  {
    video_uri: 'https://v4-kling.kechuangai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance_10s.mp4',
    start_time: 3,
    duration: 4,
    prompt:
      'The dancer leaps into a spinning jump and lands in a low, dramatic pose, same outfit, same room, same lighting',
    mode: 'replace_video',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "lightricks/ltx-2-retake",
  "input": {
    "video_uri": "https://v4-kling.kechuangai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance_10s.mp4",
    "start_time": 3,
    "duration": 4,
    "prompt": "The dancer leaps into a spinning jump and lands in a low, dramatic pose, same outfit, same room, same lighting",
    "mode": "replace_video"
  }
}'
```

```json
{
  "state": "Completed",
  "result": {
    "video": "https://examples.aig.cloudflare.com/lightricks/ltx-2-retake/re-shoot-a-moment.mp4"
  }
}
```

## Examples

<details>

<summary>**Re-score a Section** — Keeps the picture and writes a new soundtrack for the first 5 seconds, timed to the dancer's steps.</summary>



```ts
const response = await env.AI.run(
  'lightricks/ltx-2-retake',
  {
    video_uri: 'https://v4-kling.kechuangai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance_10s.mp4',
    start_time: 0,
    duration: 5,
    prompt: "A punchy funk groove with slap bass and crisp hand claps, landing on the dancer's steps",
    mode: 'replace_audio',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "lightricks/ltx-2-retake",
  "input": {
    "video_uri": "https://v4-kling.kechuangai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance_10s.mp4",
    "start_time": 0,
    "duration": 5,
    "prompt": "A punchy funk groove with slap bass and crisp hand claps, landing on the dancer'\''s steps",
    "mode": "replace_audio"
  }
}'
```

```json
{
  "state": "Completed",
  "result": {
    "video": "https://examples.aig.cloudflare.com/lightricks/ltx-2-retake/re-score-a-section.mp4"
  }
}
```

</details>

## Parameters

video\_uri

`string`requiredformat: uriHTTPS URL of the source video: MP4, MOV or MKV (H.264/H.265), up to 4K, at least 73 frames, up to 32 MB

start\_time

`number`requiredminimum: 0Start of the section to re-generate, in seconds. At least 2 seconds must follow it

duration

`number`requiredminimum: 2Length of the section to re-generate, in seconds (minimum 2)

prompt

`string`requiredminLength: 1maxLength: 5000What should happen in the re-generated section

mode

`string`requireddefault: replace\_audio\_and\_videoenum: replace\_audio, replace\_video, replace\_audio\_and\_videoRe-generate the audio, the picture, or both

resolution

`string`enum: 1920x1080, 1080x1920Output resolution. The input is center-cropped to fit

video

`string`format: uriURL to the edited video

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/lightricks/ltx-2-retake/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/lightricks/ltx-2-retake/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/lightricks/ltx-2-retake/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/lightricks/ltx-2-retake/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/lightricks/ltx-2-retake/#page","headline":"LTX-2 Retake","description":"LTX-2 Retake re-generates a chosen section of an existing video from a text prompt: the picture, the soundtrack, or both, while the rest of the clip stays as it was. Powered by LTX-2.3 Pro, with 1080p landscape or portrait output.","url":"https://developers.cloudflare.com/ai/models/lightricks/ltx-2-retake/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
