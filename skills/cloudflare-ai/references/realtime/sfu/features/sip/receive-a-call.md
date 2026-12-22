---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Answer an incoming SIP call from your backend, play the caller's voice in a browser, and send microphone audio back to the phone.
title: Receive a call
image: https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/og.png?v=48107d850077913e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Receive a call

Connect an incoming phone call to a browser in your own application. Your backend answers the call, selects the microphone the caller hears, and gives the browser access to the caller's track.

To start from a complete application instead, [run the phone dial-in example](https://developers.cloudflare.com/realtime/sfu/examples/phone-dial-in/).

## Prerequisites

- A [Cloudflare account](https://developers.cloudflare.com/fundamentals/account/create-account/) and a [compatible SIP provider](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/) with a voice number. The SIP leg uses TLS signaling and **unencrypted RTP audio**.
- A backend with a public HTTPS endpoint for webhooks and a browser client with microphone access. Use headphones to prevent feedback.
- `curl`, `jq`, and OpenSSL to create the address.

## Create an SFU app

If your browser already publishes to an SFU app, reuse that app. The call and the microphone must belong to the same app.

Run the [Cloudflare CLI](https://developers.cloudflare.com/cf/get-started/) in a private terminal:

npmyarnpnpm

```
npx cf realtime sfu apps create --name my-app
```

```
yarn cf realtime sfu apps create --name my-app
```

```
pnpm cf realtime sfu apps create --name my-app
```

The output includes the App ID as `uid` and the App Secret as `secret`.

Use a Cloudflare API token with **Realtime** or **Realtime Admin** permission to [create an SFU app](https://developers.cloudflare.com/api/realtime/sfu/apps/methods/create/). Send `POST /accounts/{account_id}/realtime/sfu_apps` to the Cloudflare account API with this body:

```json
{
	"name": "my-app"
}
```

Read the App ID from `result.uid` and the App Secret from `result.secret`.

In the Cloudflare dashboard, select your account and go to **Realtime** > **Serverless SFU**. Create an app and save the **App ID** and **App Secret**.

[Go to **Serverless SFU** ↗](https://dash.cloudflare.com/?to=/:account/realtime/sfu)

Save the App Secret when you create the app. Keep it on your backend, never in browser code.

## Create a dial-in address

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

## Prepare to answer

Send the requests in this guide from your backend to `https://rtc.live.cloudflare.com/v1/apps/{appId}`. Set `Authorization: Bearer <APP_SECRET>` and use `Content-Type: application/json` for JSON bodies. Replace the placeholders in each request with values from your application.

1. **Prepare the webhook.** At `WEBHOOK_URL`, [verify the signature](https://developers.cloudflare.com/realtime/sfu/features/sip/webhooks/#verify-and-acknowledge-an-event) on the original request body. Check that `appId` and `sipConfigId` match your configuration. Persist each event once by `id`, then return HTTP `204`, including for duplicates. Use `callId` to associate different events with one call.
2. **Publish a microphone.** [Publish browser audio](https://developers.cloudflare.com/realtime/sfu/get-started/connection-patterns/#publish-audio-or-video) as a local track named `mic`. Check the per-track result, apply the SFU answer, and wait for the publishing connection to reach `connected`. Save the publisher's `sessionId` and `trackName` on the backend. Only select tracks the caller is allowed to hear.
3. **Route your number.** Set your [provider's dial destination](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/#route-a-phone-number) to `sipUri`. Use the returned `username` and `password` for SIP digest authentication. Do not give the provider your App Secret or webhook signing secret.

## Answer the phone

Dial the number from a phone. Cloudflare sends `sip.incoming_call` to your webhook. **HTTP `204` acknowledges the event. It does not answer the call.** Your backend normally has 30 seconds to accept or reject the call.

**Realtime SFU**

**Your backend**

sip.incoming\_call

204 · Event saved

Accept with microphone

200 · callsIngress

Use the webhook's `callId`, not the provider's call identifier. If nobody can take the call, [reject it](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#reject-a-call). Otherwise, send `POST /sip/calls/{callId}/accept` with the published microphone:

```json
{
	"initialMixConfig": {
		"inputs": [{ "sessionId": "<PUBLISHER_SESSION_ID>", "trackName": "mic" }]
	}
}
```

The connected response includes the following fields. `callsIngress` identifies the **phone's publication**, not your microphone:

```json
{
	"status": "SIP_CALL_STATUS_CONNECTED",
	"callsIngress": {
		"sessionId": "<CALLER_SESSION_ID>",
		"trackName": "<CALLER_TRACK_NAME>"
	}
}
```

If the response is lost or returns `503`, [get the call state](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#get-call-state). Recover `callsIngress` from a connected call. Retry the same decision only if the call is still pending. Never reopen a terminated call.

## Play the caller in the browser

This example uses a separate receiving connection so that publishing and receiving have independent offer/answer exchanges.

1. Create a receiving `RTCPeerConnection` in the browser. In its `track` event handler, assign `new MediaStream([event.track])` to an audio element's `srcObject`. Allow G.711 PCMA and PCMU if you filter codecs.
2. From the backend, call `POST /sessions/new` without a body. Use its `sessionId` in the **URL** of `POST /sessions/{subscriberSessionId}/tracks/new`. Put the **caller's** `callsIngress` values in the request body:

   ```json
   {
     "tracks": [
       {
         "location": "remote",
         "sessionId": "<CALLER_SESSION_ID>",
         "trackName": "<CALLER_TRACK_NAME>"
       }
     ]
   }
   ```

3. Check each track result and save the receiving `mid` for cleanup. Send the returned offer to the browser. Apply it with `setRemoteDescription()`, create an answer, call `setLocalDescription()`, and [gather candidates](https://developers.cloudflare.com/realtime/sfu/get-started/connection-patterns/#network-connectivity).
4. Return the browser's `pc.localDescription` to your backend. Send it as `sessionDescription` to `PUT /sessions/{subscriberSessionId}/renegotiate`. Wait for success before another operation on that session.

   ```json
   {
     "sessionDescription": { "type": "answer", "sdp": "<LOCAL_ANSWER_SDP>" }
   }
   ```

5. Speak into the phone and confirm the browser plays the caller's voice. Then speak into the browser microphone and confirm the phone plays it. If only one side hears audio, [check the missing direction](https://developers.cloudflare.com/realtime/sfu/observability/sip/#one-way-audio).

## Change speakers and end the call

After the call connects, [replace the entire mix](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#change-what-the-caller-hears) whenever a speaker joins, leaves, or republishes with a new session ID. For example, to add a second speaker, send `POST /sip/calls/{callId}/mix` with **both** microphones:

```json
{
	"requestId": "add-second-speaker-1",
	"mixConfig": {
		"inputs": [
			{ "sessionId": "<PUBLISHER_SESSION_ID>", "trackName": "mic" },
			{ "sessionId": "<SECOND_SESSION_ID>", "trackName": "mic" }
		]
	}
}
```

Use a new `requestId` for each change. After a timeout or `503`, retry the same request with the same ID. An empty list sends silence. Changing the mix does not change the caller's publication.

Have the caller hang up or [end the call from your backend](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#end-a-call). On `sip.call_ended`, stop playback, [close the receiving track](https://developers.cloudflare.com/realtime/sfu/get-started/connection-patterns/#close-media-tracks), and clear the state for that `callId`.

If the end event does not arrive, check `GET /sip/calls/{callId}` before treating the line as busy. If the status is `SIP_CALL_STATUS_TERMINATED`, clean up that call.

Dial again to verify the line accepts another call. To stop future calls, remove the provider route and [delete the SIP configuration](https://developers.cloudflare.com/realtime/sfu/features/sip/api/#delete-a-configuration). Deleting the address does not end active calls.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/#page","headline":"Receive a call","description":"Answer an incoming SIP call from your backend, play the caller's voice in a browser, and send microphone audio back to the phone.","url":"https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/features/sip/receive-a-call/og.png?v=48107d850077913e","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
