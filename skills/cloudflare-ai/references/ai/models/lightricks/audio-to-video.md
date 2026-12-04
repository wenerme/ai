---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: LTX Audio-to-Video turns a voice, song or music track into a video that moves to it. Give it a portrait and it lip-syncs the face to the audio; add a prompt and camera move to direct the scene. Powered by LTX-2.3 Pro, up to 4K, and as long as the audio (up to 20 seconds).
title: LTX Audio-to-Video
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Lightricks logo](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-0e1fe45fb5742ffa.svg)![Lightricks logo](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-dark-29f56d8b6b5fda6f.svg)

# LTX Audio-to-Video

Image-to-Video • Lightricks

Model ID

`lightricks/audio-to-video` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

LTX Audio-to-Video turns a voice, song or music track into a video that moves to it. Give it a portrait and it lip-syncs the face to the audio; add a prompt and camera move to direct the scene. Powered by LTX-2.3 Pro, up to 4K, and as long as the audio (up to 20 seconds).

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.ltx.io/models/ltx-2-3) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-0e1fe45fb5742ffa.svg)![](https://examples.aig.cloudflare.com/provider-icons/lightricks/brand-dark-29f56d8b6b5fda6f.svg) [Lightricks ↗](https://www.lightricks.com/) | `lightricks` | <ul><li>Default (per second): $0.06</li><li>@1080p (per second): $0.10</li><li>@2k (per second): $0.18</li><li>@4k (per second): $0.34</li><li>@720p (per second): $0.06</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'lightricks/audio-to-video',
  {
    audio_uri: 'https://v3.fal.media/files/elephant/Oz_g4AwQvXtXpUHL3Pa7u_Hope.mp3',
    image_uri: 'https://v3.fal.media/files/koala/NLVPfOI4XL1cWT2PmmqT3_Hope.png',
    prompt:
      'The person speaks warmly and directly to the camera, with natural blinks and small head movements, soft studio light',
    camera_motion: 'dolly_in',
    resolution: '1920x1080',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "lightricks/audio-to-video",
  "input": {
    "audio_uri": "https://v3.fal.media/files/elephant/Oz_g4AwQvXtXpUHL3Pa7u_Hope.mp3",
    "image_uri": "https://v3.fal.media/files/koala/NLVPfOI4XL1cWT2PmmqT3_Hope.png",
    "prompt": "The person speaks warmly and directly to the camera, with natural blinks and small head movements, soft studio light",
    "camera_motion": "dolly_in",
    "resolution": "1920x1080"
  }
}'
```

```json
{
  "state": "Completed",
  "result": {
    "video": "https://examples.aig.cloudflare.com/lightricks/audio-to-video/talking-portrait.mp4"
  }
}
```

## Examples

<details>

<summary>**Scene from Audio and Prompt** — No image: the prompt sets the scene and the audio drives the performance, in vertical 9:16 for social.</summary>



```ts
const response = await env.AI.run(
  'lightricks/audio-to-video',
  {
    audio_uri: 'https://v3.fal.media/files/elephant/Oz_g4AwQvXtXpUHL3Pa7u_Hope.mp3',
    prompt:
      'A news anchor in a bright modern studio delivers this line to camera, city skyline behind them, broadcast lighting',
    camera_motion: 'static',
    resolution: '1080x1920',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "lightricks/audio-to-video",
  "input": {
    "audio_uri": "https://v3.fal.media/files/elephant/Oz_g4AwQvXtXpUHL3Pa7u_Hope.mp3",
    "prompt": "A news anchor in a bright modern studio delivers this line to camera, city skyline behind them, broadcast lighting",
    "camera_motion": "static",
    "resolution": "1080x1920"
  }
}'
```

```json
{
  "state": "Completed",
  "result": {
    "video": "https://examples.aig.cloudflare.com/lightricks/audio-to-video/scene-from-audio-and-prompt.mp4"
  }
}
```

</details>

## Parameters

audio\_uri

`string`requiredformat: uriHTTPS URL of the driving audio: WAV, MP3, M4A or OGG. 2-20 seconds at 720p/1080p, up to 10 seconds at 1440p/4K

image\_uri

`string`format: uriHTTPS URL of the first frame (PNG, JPEG or WebP). A face here is lip-synced to the audio

last\_frame\_uri

`string`format: uriHTTPS URL of the last frame. Requires image\_uri

prompt

`string`minLength: 1maxLength: 5000Scene, action and style. Required when image\_uri is not given

resolution

`string`enum: 1280x720, 720x1280, 1920x1080, 1080x1920, 2560x1440, 1440x2560, 3840x2160, 2160x3840Output resolution. Defaults to the image orientation at 1080p, else 1920x1080

▶fps

`one of`

camera\_motion

`string`enum: dolly\_in, dolly\_out, dolly\_left, dolly\_right, jib\_up, jib\_down, static, focus\_shiftCamera movement

video

`string`format: uriURL to the generated video

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/lightricks/audio-to-video/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/lightricks/audio-to-video/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/lightricks/audio-to-video/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/lightricks/audio-to-video/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/lightricks/audio-to-video/#page","headline":"LTX Audio-to-Video","description":"LTX Audio-to-Video turns a voice, song or music track into a video that moves to it. Give it a portrait and it lip-syncs the face to the audio; add a prompt and camera move to direct the scene. Powered by LTX-2.3 Pro, up to 4K, and as long as the audio (up to 20 seconds).","url":"https://developers.cloudflare.com/ai/models/lightricks/audio-to-video/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
