---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect a Telnyx phone number to a Realtime SFU app or RealtimeKit meeting with a TeXML Bin, then test two-way audio.
title: Route a Telnyx number to Cloudflare
image: https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/og.png?v=ad6c35d3a82b78e2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Route a Telnyx number to Cloudflare

Route incoming calls to a Realtime SFU app or RealtimeKit meeting. When someone calls your number, a Telnyx application reads a [TeXML Bin ↗︎](https://developers.telnyx.com/docs/voice/programmable-voice/texml-bin-quickstart) and dials your Cloudflare Session Initiation Protocol (SIP) address.

## Prerequisites

You need:

- A voice-capable Telnyx number and an [outbound voice profile ↗︎](https://support.telnyx.com/en/articles/4320411-more-about-outbound-voice-profiles).
- A [Telnyx API key ↗︎](https://developers.telnyx.com/docs/development/api-fundamentals/authentication), `curl`, and `jq` to store the SIP password.
- The [SIP address, username, and password](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#route-a-phone-number) for your Realtime SFU app or RealtimeKit meeting.

## Store the SIP password

Use a [TeXML secret ↗︎](https://developers.telnyx.com/api-reference/texml-rest-commands/create-a-texml-secret) to keep the password out of the XML. Choose an unused name. Reusing a name replaces the secret for every bin that references it.

1. In a private terminal, export your Telnyx API key as `TELNYX_API_KEY` and your Cloudflare SIP password as `SIP_PASSWORD`. Do not use your SFU App Secret or webhook signing secret.
2. Create the secret in the Telnyx account that owns the number:

   ```sh
   jq -n '{
     name: "cloudflare_sip_password",
     value: env.SIP_PASSWORD
   }' | curl -fsS https://api.telnyx.com/v2/texml/secrets \
       --header "Authorization: Bearer $TELNYX_API_KEY" \
       --header "Content-Type: application/json" \
       --data-binary @-
   ```

3. Confirm the response contains the secret name and `REDACTED` as its value.

## Create a TeXML Bin

1. In the Telnyx Mission Control Portal, go to **Voice** > **Programmable Voice** > **TeXML Bin** and create a bin.
2. Enter the following XML. [`answerOnBridge="true"` ↗︎](https://developers.telnyx.com/docs/voice/programmable-voice/texml-verbs/dial) keeps the phone ringing until Cloudflare answers.

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <Response>
     <Dial answerOnBridge="true">
       <Sip
         username="SIP_USER"
         password="{{#secret}}cloudflare_sip_password{{/secret}}"
       >sip:SIP_USER@sip.rtc.live.cloudflare.com;transport=tls</Sip>
     </Dial>
     <Hangup/>
   </Response>
   ```

3. Replace `SIP_USER` in both places with your Cloudflare SIP username. Keep the template markers around the secret name in `password`. Telnyx substitutes the password when it runs the bin.
4. Compare the address between the `<Sip>` tags with `sipUri` (Realtime SFU) or `data.sip.sip_uri` (RealtimeKit). Use `sip:` instead of `sips:` and append `;transport=tls`. Preserve any other address parameters.
5. Save the bin as `cloudflare-dial-in.xml`.

Transport Layer Security (TLS) encrypts signaling only. Audio between Telnyx and Cloudflare uses [unencrypted RTP](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#audio-requirements).

## Connect the number

Each incoming call to your number starts an outbound SIP call from Telnyx to Cloudflare. This is why the application needs an outbound voice profile.

1. In **Programmable Voice**, [create a TeXML application ↗︎](https://support.telnyx.com/en/articles/4374050-configuring-call-control-texml-applications-voice-api) named `Cloudflare dial-in`.
2. For the [webhook URL ↗︎](https://developers.telnyx.com/docs/voice/programmable-voice/texml-fundamentals), select *TeXML bin URL* and choose `cloudflare-dial-in.xml`. Set **Voice Method** to *POST*.
3. In **Outbound settings**, select your **Outbound Voice Profile**. Save the application.
4. In **Numbers** > **My Numbers**, assign your phone number to the `Cloudflare dial-in` application.

For Realtime SFU, keep your [webhook URL](https://developers.cloudflare.com/realtime/sfu/features/sip/webhooks/) on the Cloudflare SIP configuration. Telnyx reads the bin for dialing instructions. Cloudflare sends call events to your backend.

## Test the route

1. For Realtime SFU, [prepare your backend to answer](https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/#prepare-to-answer) or [join the shared phone line](https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/#deploy-the-example). For RealtimeKit, [join the meeting](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/#test-a-call) before dialing.
2. Call the number you configured. Confirm your SFU backend receives `sip.incoming_call` and accepts the call, or the caller appears as a RealtimeKit participant.
3. Speak into the phone. Confirm you hear the caller in the browser.
4. Unmute the browser microphone and speak. Confirm you hear the speaker on the phone.
5. Hang up. Confirm your SFU backend receives `sip.call_ended` or the caller leaves the meeting. Dial again to verify the line accepts another call.

If Telnyx reports [error `10016` ↗︎](https://developers.telnyx.com/docs/development/api-fundamentals/api-errors) for the SIP destination, check the address in the bin. TeXML can reject `sips:` before contacting Cloudflare. Use `sip:` with `;transport=tls` instead.

If SIP `401` repeats, check the username and secret name. After rotating the SIP password, update the TeXML secret with the new value. For other symptoms, [troubleshoot SIP dial-in](https://developers.cloudflare.com/realtime/sfu/observability/sip/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/#page","headline":"Route a Telnyx number to Cloudflare","description":"Connect a Telnyx phone number to a Realtime SFU app or RealtimeKit meeting with a TeXML Bin, then test two-way audio.","url":"https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/og.png?v=ad6c35d3a82b78e2","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
