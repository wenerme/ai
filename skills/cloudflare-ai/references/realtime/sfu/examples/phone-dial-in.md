---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Answer an incoming phone call in a browser with Realtime SFU, a Worker, and a Durable Object. Test two-way audio and call cleanup.
title: Phone dial-in
image: https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/og.png?v=7e0e0ad4dcb21b5d
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Phone dial-in

Join a shared support line in your browser. Dial a phone number, talk to the browser operator, hang up, and dial again. The `sip-phone-room` example connects callers to browser microphones through [SIP dial-in](https://developers.cloudflare.com/realtime/sfu/features/sip/).

[View example source](https://github.com/cloudflare/realtime-examples/tree/main/sip-phone-room)

This experimental example answers one call at a time. **Every operator on the line can hear and speak to the caller.** Use a dedicated test number and restrict access before routing calls.

## Prerequisites

- A Cloudflare account with Workers, Durable Objects, [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/), and a [Workers subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
- A [compatible SIP provider](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/), a voice-capable number, and a phone to call it from. Audio between the provider and Cloudflare uses **unencrypted RTP**.
- Git, Node.js 22.19 or later, npm, `curl`, `jq`, and OpenSSL. Use a browser with microphone access and headphones.

## Prepare the line

1. Clone the [Realtime examples repository ↗︎](https://github.com/cloudflare/realtime-examples) and install the example:

   ```sh
   git clone https://github.com/cloudflare/realtime-examples.git
   cd realtime-examples/sip-phone-room
   npm ci
   cp .dev.vars.example .dev.vars
   chmod 600 .dev.vars
   ```

2. Determine the hostname before deployment. The default Worker name is `sip-phone-room`, so the hostname is `sip-phone-room.<YOUR_SUBDOMAIN>.workers.dev`. If you change the name, use that name throughout.
3. Create a [hostname-based Access application](https://developers.cloudflare.com/workers/configuration/cloudflare-access/#protect-a-specific-hostname-custom-domain-or-path) for your operators. Worker-level policies do not support the WebSocket connection. [Bypass Access for one public endpoint](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/common-policies/#bypass-a-public-endpoint), `/webhooks/sip`, so Cloudflare can deliver signed webhooks. Keep `/api/line` protected.
4. In the ignored `.dev.vars` file, set `CF_ACCESS_TEAM_DOMAIN` to `<TEAM_NAME>.cloudflareaccess.com` and `CF_ACCESS_AUD` to the Access application's audience tag.

## Create the address

[Create an SFU app](https://developers.cloudflare.com/realtime/sfu/get-started/#create-an-sfu-app) or use a dedicated test app. Use the hostname you prepared for the webhook URL. Do not route the number yet.

1. In a private terminal, set `APP_ID` and `APP_SECRET` to the credentials of the SFU app. Set `WEBHOOK_URL` to the public HTTPS endpoint that will receive signed events. Generate a signing secret with OpenSSL:

   ```sh
   export APP_ID="<APP_ID>"
   export APP_SECRET="<APP_SECRET>"
   export WEBHOOK_URL="https://<YOUR_HOST>/webhooks/sip"
   export SIP_SIGNING_SECRET="$(openssl rand -hex 32)"
   ```

   Store `SIP_SIGNING_SECRET` on the backend. Cloudflare does not return it.
2. [Create a SIP configuration](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#create-a-configuration) using `jq` and `curl`. The response contains a password. Do not log it or share the terminal output.

   ```sh
   jq -n '{
     name: "Support line",
     webhook: { url: env.WEBHOOK_URL, signingSecret: env.SIP_SIGNING_SECRET }
   }' | curl --fail-with-body \
     "https://rtc.live.cloudflare.com/v1/apps/$APP_ID/sip/configs" \
     --header "Authorization: Bearer $APP_SECRET" \
     --header "Content-Type: application/json" \
     --data-binary @-
   ```

3. From the `201` response, save `id` as `SIP_CONFIG_ID` on your backend. Securely store `sipUri`, `username`, and the one-time `password` for your provider. If the request times out, [check for an existing address](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#list-configurations) before creating another one.

The address is active immediately. Wait until your receiver is ready before routing calls to it.

## Deploy the example

1. Complete `.dev.vars`. The Worker needs these four values in addition to the two Access settings:

   | Name | Value |
   | --- | --- |
   | `REALTIME_SFU_APP_ID` | SFU App ID |
   | `REALTIME_SFU_BEARER_TOKEN` | SFU App Secret |
   | `SIP_CONFIG_ID` | `id` from the configuration response |
   | `SIP_SIGNING_SECRET` | The signing secret you generated |

   The provider's password does not belong in the Worker or browser.
2. From `sip-phone-room`, sign in to the intended Cloudflare account and run the deployment script. It uploads the values as Worker secrets:npm

   ```
   npm run deploy
   ```

3. Open the deployed hostname. Sign in through Access, select **Join line**, and allow the microphone. Wait for **Waiting for a call**. The line now answers incoming calls automatically.
4. [Route your number](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#route-a-phone-number) to `sipUri` with the SIP username and password. For provider-specific instructions, follow [Telnyx setup](https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/) or [Twilio setup](https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/).

## Verify two-way audio

1. Call the number. Speak into the phone and confirm the browser plays your voice. Select **Play audio** if the browser blocks playback.
2. Speak into the browser microphone. Confirm the phone plays your voice. Select **Mute** and check that the phone goes silent, then unmute.
3. Hang up the phone. Wait for **Waiting for a call**, then dial again without reloading the page. The same browser should receive the new caller.

For one-way audio or a missing call, [check the failing direction](https://developers.cloudflare.com/realtime/sfu/observability/sip/). A receiver error does not disconnect your microphone. Select **Leave** to stop publishing. If an operator disconnects, rejoin manually. The last operator leaving ends the active call.

## How the example works

The Worker verifies Access identity for each browser WebSocket and independently checks [webhook signatures](https://developers.cloudflare.com/realtime/sfu/features/sip/webhooks/). One Durable Object owns the line. It accepts calls with the connected microphones, declines calls when empty (`480`) or busy (`486`), and updates the mix when operators change.

Each browser keeps a publishing connection for its microphone. It opens a separate receiving connection for each caller. The Worker coordinates signaling, not audio. If an answer times out or a hangup notification never arrives, the line checks the call state with the SFU.

To build your own backend, follow [Receive a call](https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/). To adapt this example for separate teams, authorize membership in each line before routing calls. A `destination` value is not proof of membership.

## Clean up

Remove the route at your provider, hang up, and select **Leave** in every browser. [Delete the test SIP configuration](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#delete-a-configuration) after calls end. Remove the test Worker and Access applications, delete the local secrets file, and release any test number you no longer need.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/#page","headline":"Phone dial-in","description":"Answer an incoming phone call in a browser with Realtime SFU, a Worker, and a Durable Object. Test two-way audio and call cleanup.","url":"https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/og.png?v=7e0e0ad4dcb21b5d","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
