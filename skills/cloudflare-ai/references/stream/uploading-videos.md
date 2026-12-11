---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review upload methods, supported formats, and recommendations for Cloudflare Stream.
title: Upload videos
image: https://developers.cloudflare.com/stream/uploading-videos/og.png?v=6a137c2b6f67377b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/stream/llms.txt
> Use this file to discover all available pages before exploring further.

# Upload videos

Before you upload your video, review the options for uploading a video, supported formats, and recommendations.

## Upload options

| Upload method | When to use |
| --- | --- |
| [Stream Dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/stream) | Upload videos from the Stream Dashboard without writing any code. |
| [Upload with a link](https://developers.cloudflare.com/stream/uploading-videos/upload-via-link/) | Upload videos using a link, such as an S3 bucket or content management system. |
| [Upload video file](https://developers.cloudflare.com/stream/uploading-videos/upload-video-file/) | Upload videos stored on a computer. |
| [Direct creator uploads](https://developers.cloudflare.com/stream/uploading-videos/direct-creator-uploads/) | Allows end users of your website or app to upload videos directly to Cloudflare Stream. |

## Supported video formats

Note

Files must be less than 30 GB, and content should be encoded and uploaded in the same frame rate it was recorded.

- MP4
- MKV
- MOV
- AVI
- FLV
- MPEG-2 TS
- MPEG-2 PS
- MXF
- LXF
- GXF
- 3GP
- WebM
- MPG
- Quicktime

## Recommendations for on-demand videos

- Optional but ideal settings:
  - MP4 containers
  - AAC audio codec
  - H264 video codec
  - 60 or fewer frames per second
- Closed GOP (*Only required for live streaming.*)
- Mono or Stereo audio. Stream will mix audio tracks with more than two channels down to stereo.

## Preview-first encoding

Set `encodingMode` to `previewFirst` when you upload a video to make an original-quality preview available for playback while Stream encodes the standard quality levels. While the preview is available, the quality selector in the Stream player shows "preview", and the HLS manifest names the track `preview`. When encoding finishes, Stream replaces the preview with the standard quality levels.

With preview-first encoding, `readyToStream` becomes `true`, and Stream sends the [ready webhook](https://developers.cloudflare.com/stream/manage-video-library/using-webhooks/), as soon as the preview is ready. `pctComplete` reaches `100` when all quality levels are encoded.

| Upload method | How to set it |
| --- | --- |
| [Upload with a link](https://developers.cloudflare.com/stream/uploading-videos/upload-via-link/) | `"encodingMode": "previewFirst"` in the request body |
| [Upload video file](https://developers.cloudflare.com/stream/uploading-videos/upload-video-file/) | `encodingMode` form field set to `previewFirst` |
| [Direct creator uploads](https://developers.cloudflare.com/stream/uploading-videos/direct-creator-uploads/) (basic `POST`) | `"encodingMode": "previewFirst"` in the request body when you create the upload URL |
| [tus](https://developers.cloudflare.com/stream/uploading-videos/resumable-uploads/), including direct creator uploads with tus | `encodingmode` key in the `Upload-Metadata` header, with the base64-encoded value `cHJldmlld0ZpcnN0` |
| [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) | `--encoding-mode previewFirst` |

To be eligible, a video must meet all of the following requirements. If it does not, Stream encodes it with the standard flow, and `previewStatus` reports the first requirement that the video did not meet.

| Requirement | `previewStatus` if not met |
| --- | --- |
| MP4 or MOV container | `not-eligible-container` |
| H.264 video | `not-eligible-video-codec` |
| AAC audio, or no audio | `not-eligible-audio-codec` |
| Maximum resolution of 1920x1080 (landscape) or 1080x1920 (portrait) | `not-eligible-resolution` |
| Combined video and audio bitrate of 10 Mbps or less | `not-eligible-bitrate` |
| Keyframe interval of 10 seconds or less | `not-eligible-gop` |
| `yuv420p` pixel format | `not-eligible-pixel-format` |
| No empty edits in the edit list | `not-eligible-edit-list` |

For eligible videos, `previewStatus` is `pending` while Stream generates the preview, `ready` when the preview is available, and `error` if Stream cannot generate it. Standard encoding continues in every case. When `encodingMode` is `default`, `previewStatus` is `null`.

## Frame rates

Stream accepts video uploads at any frame rate. During encoding, Stream re-encodes videos for a maximum of 90 FPS playback. If the original video has a frame rate lower than 90 FPS, Stream re-encodes at the original frame rate.

For variable frame rate content, Stream drops extra frames. For example, if there is more than one frame within a 1/30 second window, Stream drops the extra frames within that period.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/stream/uploading-videos/#page","headline":"Upload videos","description":"Review upload methods, supported formats, and recommendations for Cloudflare Stream.","url":"https://developers.cloudflare.com/stream/uploading-videos/","inLanguage":"en","image":"https://developers.cloudflare.com/stream/uploading-videos/og.png?v=6a137c2b6f67377b","dateModified":"2026-12-10","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
