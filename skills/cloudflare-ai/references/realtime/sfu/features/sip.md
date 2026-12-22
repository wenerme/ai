---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect incoming phone calls to WebRTC clients, browser microphones, and audio services using Realtime SFU.
title: SIP dial-in
image: https://developers.cloudflare.com/realtime/sfu/features/sip/og.png?v=ebd03aa47b4f737e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# SIP dial-in

Connect a phone number to your WebRTC application through a Session Initiation Protocol (SIP) provider. Your backend decides when to answer. Realtime SFU publishes the caller's voice as an audio track and mixes the tracks you choose back to the phone.

For an existing RealtimeKit meeting, [add phone dial-in to the meeting](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/) instead. RealtimeKit handles the call and mixes meeting audio for you.

[Receive a call](https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/) [Try the browser example](https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/)

## Two directions of audio

An answered call gives you one audio track to subscribe to and one mix to control. Setting up one direction does not automatically set up the other.

**Your backend**Answer calls and select tracks

↑ WebhooksCall control ↓

**Phone caller**Via SIP provider

Caller audio

**Realtime SFU**Publish the caller
Mix the return audio

Caller track

**WebRTC client**Browser or app

Audio mix

Microphone

Your backend← Webhooks
Control →Realtime SFU

Phone callerTrack →
via SFUWebRTC client

Phone caller← Mix
via SFUMicrophone

| Direction | What your application does |
| --- | --- |
| Phone to browser | Subscribe to the caller's [published track](https://developers.cloudflare.com/realtime/sfu/concepts/sessions-tracks/) using the `sessionId` and `trackName` in `callsIngress`. |
| Browser to phone | Include the published microphone in `initialMixConfig`. [Replace the mix](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#change-what-the-caller-hears) as speakers join or leave. |

Your backend exchanges [signed webhooks](https://developers.cloudflare.com/realtime/sfu/features/sip/webhooks/) and [HTTPS requests](https://developers.cloudflare.com/realtime/sfu/features/sip/api/) with Cloudflare. Audio travels between the provider, the SFU, and the endpoints, not through your webhook handler. Use Workers or your existing backend.

## Before you connect a number

Choose a [compatible provider](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/) that supports SIP digest authentication and Transport Layer Security (TLS) for signaling. The SFU receives calls only. It does not provide phone numbers or dial out.

Check [provider routes](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#choose-a-route), [known provider issues](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#known-issues), and [dial-in limits](https://developers.cloudflare.com/realtime/sfu/platform/limits/#sip-dial-in). For a failed call or one-way audio, [troubleshoot SIP dial-in](https://developers.cloudflare.com/realtime/sfu/observability/sip/).

## Known issues in beta

- **SIP dial-in does not support Secure RTP (SRTP).** TLS encrypts signaling only. Audio between your provider and Cloudflare uses [plain RTP](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#audio-requirements) without encryption.
- **The phone can stay connected after your backend ends a call.** A successful [termination request](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#end-a-call) and `sip.call_ended` confirm that the SFU ended the call. Check the provider's call status separately. If the phone is still connected, end the call through your provider or ask the caller to hang up.
- **The WebSocket adapter cannot convert a SIP caller's audio to PCM.** [PCM output requires an Opus track](https://developers.cloudflare.com/realtime/sfu/features/media-transport-adapters/websocket-adapter/#send-audio-or-video-to-your-service), but SIP callers publish G.711 audio. [Subscribe over WebRTC](https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/#play-the-caller-in-the-browser) and decode PCMA or PCMU in your application.
- **Service updates can interrupt active calls.** Affected callers must dial again to reconnect.

## Learn with an example

- [Share a phone line in a browser](https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/). Publish a microphone, talk to a caller, and answer a second call.
- [Send generated speech into the SFU](https://developers.cloudflare.com/realtime/sfu/features/media-transport-adapters/websocket-adapter/#send-audio-into-the-sfu). Add the resulting audio track to the caller's mix.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/realtime/sfu/features/sip/#page","headline":"SIP dial-in","description":"Connect incoming phone calls to WebRTC clients, browser microphones, and audio services using Realtime SFU.","url":"https://developers.cloudflare.com/realtime/sfu/features/sip/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/features/sip/og.png?v=ebd03aa47b4f737e","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
