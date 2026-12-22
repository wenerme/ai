---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Diagnose failed SIP calls, missed webhooks, calls that disconnect, and one-way audio in Realtime SFU and RealtimeKit.
title: Troubleshoot SIP dial-in
image: https://developers.cloudflare.com/realtime/sfu/observability/sip/og.png?v=de6d66577e11a433
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Troubleshoot SIP dial-in

For one test call, check the provider's Session Initiation Protocol (SIP) response on the connection to Cloudflare. Distinguish SIP codes from HTTP responses on your webhook or the [SFU SIP API](https://developers.cloudflare.com/realtime/sfu/features/sip/api/).

## Call setup

Compare the provider's call record with the [SIP provider requirements](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/):

| Symptom | Check next | Action |
| --- | --- | --- |
| The number rings elsewhere or plays an old greeting | Did the provider send an `INVITE` to the full Cloudflare SIP address? | Check the [Telnyx app](https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/#connect-the-number) or [Twilio bin](https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/#connect-the-number). |
| TLS fails before the first SIP response | Does the provider send the destination hostname as its TLS server name? | Confirm the SIP hostname with the provider. Check [known provider issues](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#known-issues). |
| SIP `401` repeats | One digest challenge is normal. Does the provider retry with the username for this address? | Refresh the route and credentials after [SFU password rotation](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#rotate-credentials) or turning meeting dial-in back on. |
| SIP `480` for a RealtimeKit meeting | Is anyone in the live session, not just the waiting room? | [Join the meeting](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/#test-a-call) from a browser or mobile client before dialing. |
| SIP `488 Not Acceptable Here` | Check the provider's Session Description Protocol (SDP) offer for video, encrypted audio, or a private media address. | Offer one `sendrecv` audio stream over plain `RTP/AVP` with a public IPv4 address and UDP port. |
| SIP `503` when answering | For `setup_failed`, does the SDP offer include a supported G.711 codec? | If missing, offer PCMA or PCMU at 8 kHz. |

## Realtime SFU call control

To [get call state](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#get-call-state), use `callId` from a [SIP webhook](https://developers.cloudflare.com/realtime/sfu/features/sip/webhooks/), not the provider's `Call-ID` or the event `id`. Keep credentials, phone numbers, and raw SDP out of logs.

Compare the webhook delivery, call decision, and `sip.call_ended` reason for the same call:

| Symptom | Check next | Action |
| --- | --- | --- |
| No `sip.incoming_call` reaches your handler | After authentication, does the configured webhook URL receive an HTTPS `POST`? What status does it return? | Point the configuration at the receiver directly. For HTTP `401` or `403`, verify the signature over the raw body with the matching signing secret. |
| The phone keeps ringing after HTTP `204` | Did your backend send a decision, or did the call end with `pending_timeout`? | HTTP `204` only acknowledges delivery. [Accept or reject the call](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#control-a-call) within the default 30-second window. |
| A decision times out or returns HTTP `503` or `409` | Check `status` and `terminatedReason` before retrying. | Retry only if the call is still pending. For `caller_cancelled`, stop ringing. The caller hung up before the answer. |
| The call connects, then drops after 32 seconds | Look for `ack_timeout`. Did the provider acknowledge Cloudflare's `200 OK`? | Route `ACK` using the [SIP contact address](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#how-sip-routing-works-with-anycast). `sip.call_connected` can precede `ACK`. |

### The next caller hears a busy signal

If your backend returns SIP `486` even after a hangup, check the **previous** `callId` with `GET /sip/calls/{callId}`. A missed `sip.call_ended` event can leave stale application state. If the previous call has terminated, clear only that call's state and try again. Do not clear a different call that arrived during the lookup.

The [phone dial-in example](https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/) also returns SIP `480` when no browser has a connected microphone. Join the line before dialing.

## One-way audio

Speak into one microphone at a time. In Realtime SFU, the browser subscribes to the phone's audio track. The phone hears a separate mix of published tracks. Check the direction that failed:

| Symptom | Check next | Action |
| --- | --- | --- |
| The browser cannot hear the phone | Does the browser subscription match `callsIngress.sessionId` and `callsIngress.trackName` from the connected call? | [Subscribe to the caller's track](https://developers.cloudflare.com/realtime/sfu/get-started/connection-patterns/#receive-a-published-track), complete negotiation, and allow PCMA and PCMU. |
| The subscribed browser is silent | Do [inbound audio bytes](https://developers.cloudflare.com/realtime/sfu/observability/#inspect-browser-media-statistics) increase while the caller speaks? | If yes, check playback permissions, mute, and output. If not, check that the provider sends audio from the offered IPv4 address to the media endpoint in Cloudflare's SDP answer. |
| The phone cannot hear the browser | Is the microphone sending audio? Does `desiredMixConfig.inputs` include its current `sessionId` and `trackName`? An empty mix means silence. | Unmute and publish the microphone. On the connected call, [replace the mix](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#change-what-the-caller-hears) with all current tracks the caller should hear. |
| The phone still hears the old mix | Did `POST /calls/{callId}/mix` return HTTP `200`? `desiredMixConfig` shows the requested mix, not necessarily the active mix. | For HTTP `422`, replace unavailable tracks and use a new `requestId`. After a timeout or HTTP `503`, retry with the same `requestId` and identical inputs. |
| The phone goes silent mid-call | Did the provider change its UDP source port? | [Keep the original port](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#one-way-audio-after-a-port-change) open for return audio. |

## RealtimeKit meeting audio

RealtimeKit manages subscriptions and mixes for you. Check the [meeting participants](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/#what-the-caller-hears) instead of calling the SFU mix API:

| Symptom | Check next | Action |
| --- | --- | --- |
| The meeting cannot hear the phone | Is the phone muted on the device or by a host? | Unmute the phone participant and test again. |
| The phone cannot hear a speaker | Is the speaker sharing screen audio only, muted, or outside the [32-track mix](https://developers.cloudflare.com/realtime/realtimekit/platform/limits/#sip-dial-in)? | Test with an unmuted microphone. Screen-share audio does not reach the phone. |
| Calls end after everyone else leaves | Did 60 seconds pass with only phone callers, recorders, livestreamers, or people in the waiting room? | Keep a browser or mobile participant in the live session. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/observability/sip/#page","headline":"Troubleshoot SIP dial-in","description":"Diagnose failed SIP calls, missed webhooks, calls that disconnect, and one-way audio in Realtime SFU and RealtimeKit.","url":"https://developers.cloudflare.com/realtime/sfu/observability/sip/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/observability/sip/og.png?v=de6d66577e11a433","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
