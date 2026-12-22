---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect a Twilio phone number to a Realtime SFU app or RealtimeKit meeting with a TwiML Bin, then test two-way audio.
title: Route a Twilio number to Cloudflare
image: https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/og.png?v=19ad7dca9588d6bc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Route a Twilio number to Cloudflare

This guide uses Twilio Programmable Voice, not [Elastic SIP Trunking](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#choose-a-route). A [TwiML Bin ↗︎](https://www.twilio.com/docs/serverless/twiml-bins/getting-started) tells Twilio which Cloudflare SIP address to dial when someone calls your number.

## Prerequisites

You need:

- A paid Twilio account. [Trial accounts ↗︎](https://www.twilio.com/docs/usage/trials/try-out-voice#blocked-verbs) block `<Dial><Sip>`.
- A Twilio number with the **Voice** capability.
- The [SIP address, username, and password](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#route-a-phone-number) for your Realtime SFU app or RealtimeKit meeting.

## Create a TwiML Bin

Restrict access to the bin. Anyone who can view its XML can read the SIP password.

1. In the Twilio Console, go to **TwiML Bins** and create a bin. For **Friendly Name**, enter `Cloudflare dial-in`.
2. In the **TwiML** editor, enter this XML. `answerOnBridge="true"` keeps the phone ringing until Cloudflare answers.

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <Response>
     <Dial answerOnBridge="true">
       <Sip
         username="SIP_USER"
         password="SIP_PASSWORD"
       >sip:SIP_USER@sip.rtc.live.cloudflare.com;transport=tls</Sip>
     </Dial>
   </Response>
   ```

3. Replace `SIP_USER` in both places with your Cloudflare SIP username. Replace `SIP_PASSWORD` with the matching SIP password.
4. Compare the address between the `<Sip>` tags with `sipUri` (Realtime SFU) or `data.sip.sip_uri` (RealtimeKit). For [Twilio's TLS syntax ↗︎](https://www.twilio.com/docs/voice/twiml/sip), use `sip:` instead of `sips:` and append `;transport=tls`. Preserve any other address parameters. TLS encrypts signaling only.
5. Confirm Twilio validates the TwiML and save the bin.

## Connect the number

1. In the Twilio Console, go to **Phone Numbers** > **Manage** > **Active numbers** and select your number.
2. On the **Configure** tab, under **Voice Configuration**, set **A call comes in** to *TwiML Bin*.
3. Select **Cloudflare dial-in** and save the number configuration.

For Realtime SFU, keep your [webhook URL](https://developers.cloudflare.com/realtime/sfu/features/sip/webhooks/) on the Cloudflare SIP configuration. Twilio dials the SIP address. Cloudflare notifies your backend.

## Test the route

1. For Realtime SFU, [prepare your backend to answer](https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/#prepare-to-answer) or [join the shared phone line](https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/#deploy-the-example). For RealtimeKit, [join the meeting](https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/#test-a-call) before dialing.
2. Call the number you configured. Confirm your SFU backend receives `sip.incoming_call` and accepts the call, or the caller appears as a RealtimeKit participant.
3. Speak into the phone. Confirm you hear the caller in the browser.
4. Unmute the browser microphone and speak. Confirm you hear the speaker on the phone.
5. Hang up. Confirm your SFU backend receives `sip.call_ended` or the caller leaves the meeting. Dial again to verify the line accepts another call.

If you hear an old greeting, check which bin **A call comes in** selects. If Twilio dials Cloudflare but the call fails, check the SIP response on the dialed leg in Twilio's call logs and [troubleshoot SIP dial-in](https://developers.cloudflare.com/realtime/sfu/observability/sip/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/#page","headline":"Route a Twilio number to Cloudflare","description":"Connect a Twilio phone number to a Realtime SFU app or RealtimeKit meeting with a TwiML Bin, then test two-way audio.","url":"https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/og.png?v=19ad7dca9588d6bc","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
