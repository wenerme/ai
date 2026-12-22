---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Choose a SIP route for Realtime SFU or RealtimeKit. Find Telnyx and Twilio setup guides and check authentication, signaling, and audio requirements.
title: SIP provider requirements
image: https://developers.cloudflare.com/realtime/sfu/features/sip/providers/og.png?v=0b643c4de4cf5459
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# SIP provider requirements

Use a voice provider or private branch exchange (PBX) that can send a Session Initiation Protocol (SIP) `INVITE` to Cloudflare. After Cloudflare's initial `401` challenge, the provider must retry the `INVITE` with SIP digest authentication. A phone that only supports SIP registration cannot connect directly.

Audio is not encrypted on the SIP leg

Cloudflare requires Transport Layer Security (TLS) over TCP for SIP signaling. TLS does not protect the audio between your provider and Cloudflare. Audio uses plain Real-time Transport Protocol (RTP) over UDP. A provider that requires Secure RTP (SRTP) cannot connect.

## Route a phone number

Start with the full SIP address for your app or meeting. Use the credentials from the same response:

| Product | Address | Username and password |
| --- | --- | --- |
| [Realtime SFU app](https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/) | `sipUri` | `username` and `password` |
| [RealtimeKit meeting](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/) | `data.sip.sip_uri` | `data.sip.username` and `data.sip.password` |

Keep the generated username in the address. For Realtime SFU, save the password when you create the configuration or [rotate credentials](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#rotate-credentials). Cloudflare does not return it on later reads.

## Choose a route

Check how the provider authenticates calls **to Cloudflare**. The setup depends on the product that routes your number:

| Provider route | What to configure or check |
| --- | --- |
| [Telnyx TeXML](https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/) | Assign the number to a TeXML application. Reference the SIP password as a secret in the TeXML Bin. |
| [Twilio Programmable Voice](https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/) | Assign a TwiML Bin to the number. Set the SIP username and password on `<Sip>`. |
| [Twilio Elastic SIP Trunking ↗︎](https://www.twilio.com/docs/sip-trunking#termination) | A trunk credential list authenticates calls **to Twilio**, not to Cloudflare. Use Programmable Voice for this setup. |
| Plivo outbound SIP | Check the [TLS server name](#plivo-outbound-tls-connections). Some routes fail before Cloudflare receives the `INVITE`. |

Other providers and PBXs can also meet these requirements. When adapting the address to your provider's TLS syntax, keep the username and any address parameters.

## Audio requirements

The provider's Session Description Protocol (SDP) offer must describe a single audio stream:

| Setting | Required value |
| --- | --- |
| Media | Bidirectional audio (`sendrecv`) over plain RTP (`RTP/AVP`), without video |
| Codec | G.711 A-law (PCMA, payload type `8`) or μ-law (PCMU, payload type `0`) at 8 kHz. Cloudflare selects PCMA if the provider offers both. |
| Media endpoint | A publicly routable IPv4 address and UDP port. Cloudflare accepts RTP only from the advertised IPv4 address. |

## How SIP routing works with Anycast

Use the global hostname `sip.rtc.live.cloudflare.com`. [Anycast ↗︎](https://www.cloudflare.com/learning/cdn/glossary/anycast-network/) routes signaling to a Cloudflare data center near the provider's signaling server, not necessarily near the caller. If your provider offers regional routing, choose a region near your callers for signaling and audio.

Signaling and audio use different destinations:

- **While the call rings**, `CANCEL` follows the pending `INVITE`. Use the same destination address, port, and transport. Cloudflare replies `200 OK` to a matching `CANCEL` and `487 Request Terminated` to the pending `INVITE`.
- **After Cloudflare answers**, use the `Contact` in the `200 OK` response to acknowledge the answer with `ACK` and end the call with `BYE`.
- **For audio**, send RTP to the unicast IPv4 address and UDP port in the SDP answer for each call. Do not send RTP to the Anycast signaling address.

For timeouts and unsupported features, refer to [SIP dial-in limits](https://developers.cloudflare.com/realtime/sfu/platform/limits/#sip-dial-in).

## Known issues

### Plivo outbound TLS connections

In tests with Plivo, some outbound SIP connections failed during the TLS handshake, before Cloudflare received the `INVITE`. The provider sent its own hostname in the TLS Server Name Indication (SNI) extension instead of `sip.rtc.live.cloudflare.com`.

If your provider reports a TLS error and your application receives no incoming call, ask the provider to confirm the SNI hostname on the outbound connection. If the provider cannot send the destination hostname, use another SIP route that supports it. Changing your SIP password or webhook will not resolve a TLS handshake failure.

### One-way audio after a port change

Cloudflare sends return audio to the source port of the first valid RTP packet. If the provider changes ports, the phone can stop receiving audio. Keep the same UDP source port throughout the call. For other symptoms, [troubleshoot SIP dial-in](https://developers.cloudflare.com/realtime/sfu/observability/sip/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#page","headline":"SIP provider requirements","description":"Choose a SIP route for Realtime SFU or RealtimeKit. Find Telnyx and Twilio setup guides and check authentication, signaling, and audio requirements.","url":"https://developers.cloudflare.com/realtime/sfu/features/sip/providers/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/features/sip/providers/og.png?v=0b643c4de4cf5459","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
