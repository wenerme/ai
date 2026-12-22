---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review RealtimeKit API and SDK rate limits, SIP dial-in limits, and phone call timeouts.
title: Limits
image: https://developers.cloudflare.com/realtime/realtimekit/platform/limits/og.png?v=ae276887a54c2cee
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

RealtimeKit applies limits to API requests, SDK operations, and SIP dial-in. Use these values when designing your application.

## API rate limits

RealtimeKit API requests count toward the global Cloudflare API limit, which applies across all `api.cloudflare.com` API requests. Recording APIs are subject to a separate limit.

| API | Limit |
| --- | --- |
| All RealtimeKit APIs | 3,500 requests per five minutes |
| Recording APIs | 1,000 requests per 50 seconds |

## SDK rate limits

Each participant has a separate limit for SDK operations during an active session. Limits are not shared across participants or applied to your app as a whole. For example, in a two-participant meeting, each participant can send up to 180 text messages per minute.

| Operation | Limit |
| --- | --- |
| Write to a [meeting key-value store](https://developers.cloudflare.com/realtime/realtimekit/collaboration/meeting-key-value-store/) (`set()`, `update()`, `delete()`, `bulkSet()`, `bulkDelete()`) | 5 invocations per second |
| Broadcast a message (`broadcastMessage()`) | 5 invocations per second |
| Send a text message (`sendTextMessage()`) | 180 invocations per minute |
| Send a message (`sendMessage()`) | 180 invocations per minute |
| Send an image (`sendImageMessage()`) | 20 invocations per minute |
| Send a file (`sendFileMessage()`) | 20 invocations per minute |
| Fetch connected meetings (`getConnectedMeetings()`) | 60 invocations per minute |
| Fetch meeting participants (`getAllJoinedPeers()`) | 10 invocations per minute |
| Update participant permissions (`updatePermissions()`) | 1,000 invocations per minute |

## SIP dial-in

These limits apply to [phone callers in a RealtimeKit meeting](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/):

| Condition | Limit |
| --- | --- |
| Audio mix for each phone caller | Up to 32 tracks. RealtimeKit gives unmuted tracks priority. |
| Time without another participant in the meeting | RealtimeKit disconnects the caller after 60 seconds. Other phone callers, recorders, livestreamers, and people in the waiting room do not count. |

Check [SIP dial-in limits](https://developers.cloudflare.com/realtime/sfu/platform/limits/#sip-dial-in) for supported codecs, signaling requirements, and possible call interruptions.

## Data retention

For the retention periods for recordings, chat, transcripts, analytics, and webhook logs, refer to [Data retention](https://developers.cloudflare.com/realtime/realtimekit/platform/data-retention/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/realtimekit/platform/limits/#page","headline":"Limits","description":"Review RealtimeKit API and SDK rate limits, SIP dial-in limits, and phone call timeouts.","url":"https://developers.cloudflare.com/realtime/realtimekit/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/platform/limits/og.png?v=ae276887a54c2cee","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
