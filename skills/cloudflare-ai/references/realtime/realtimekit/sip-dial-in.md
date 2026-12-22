---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Turn on SIP dial-in for a RealtimeKit meeting, route a phone number to it, test two-way audio, and stop new calls.
title: Add phone dial-in to a meeting
image: https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/og.png?v=0f322675d6cf4740
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Add phone dial-in to a meeting

Let people join a live RealtimeKit meeting by phone. RealtimeKit answers incoming Session Initiation Protocol (SIP) calls and mixes meeting audio for each caller. You do not need a SIP webhook handler.

Phone callers can join an [active session](https://developers.cloudflare.com/realtime/realtimekit/concepts/meeting/#session) but cannot start one. To answer calls in your own backend instead, use [Realtime SFU SIP dial-in](https://developers.cloudflare.com/realtime/sfu/features/sip/).

## Prerequisites

You need:

- A [RealtimeKit app](https://developers.cloudflare.com/realtime/realtimekit/quickstart/) and a [preset](https://developers.cloudflare.com/realtime/realtimekit/concepts/preset/) that lets a browser or mobile participant publish audio.
- A backend with a Cloudflare API token that has **Realtime** or **Realtime Admin** permission. Keep meeting responses out of clients and logs because they can contain the SIP password.
- A voice-capable phone number from a [compatible SIP provider](https://developers.cloudflare.com/realtime/sfu/features/sip/providers/).

## Turn on dial-in

Dial-in is off by default. On your backend, set `enable_sip` to `true` for each meeting that needs a phone number.

Use the [Cloudflare CLI](https://developers.cloudflare.com/cf/get-started/) in a private terminal:

npmyarnpnpm

```
npx cf realtime kit meetings create <APP_ID> --title "Support room" --enable-sip
```

```
yarn cf realtime kit meetings create <APP_ID> --title "Support room" --enable-sip
```

```
pnpm cf realtime kit meetings create <APP_ID> --title "Support room" --enable-sip
```

Or include `enable_sip` when you [create the meeting](https://developers.cloudflare.com/api/realtime/kit/meetings/methods/create/):

*Create a meetingbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/realtime/kit/$APP_ID/meetings" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"title": "Support room",
		"enable_sip": true
	}'
```

Use the [Cloudflare CLI](https://developers.cloudflare.com/cf/get-started/) in a private terminal:

npmyarnpnpm

```
npx cf realtime kit meetings edit <MEETING_ID> --app-id <APP_ID> --enable-sip
```

```
yarn cf realtime kit meetings edit <MEETING_ID> --app-id <APP_ID> --enable-sip
```

```
pnpm cf realtime kit meetings edit <MEETING_ID> --app-id <APP_ID> --enable-sip
```

Or use `PATCH` to [update the meeting](https://developers.cloudflare.com/api/realtime/kit/meetings/methods/edit/). The `PUT` operation ignores `enable_sip`.

*Update a meetingbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/realtime/kit/$APP_ID/meetings/$MEETING_ID" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"enable_sip": true
	}'
```

Both requests return the meeting ID in `data.id` and the dial-in settings in `data.sip`. To retrieve the settings later, [get the meeting by ID](https://developers.cloudflare.com/api/realtime/kit/meetings/methods/get/).

## Connect your voice provider

Meeting access

Phone callers skip the waiting room. To require a PIN or screen callers, configure your provider to check access before forwarding calls.

Route your phone number to the full `data.sip.sip_uri` address. For SIP digest authentication, use `data.sip.username` and `data.sip.password`. Share only the phone number with callers.

For provider-specific instructions, follow [Telnyx setup](https://developers.cloudflare.com/realtime/sfu/features/sip/telnyx/) or [Twilio setup](https://developers.cloudflare.com/realtime/sfu/features/sip/twilio/).

## Test a call

1. [Join the meeting](https://developers.cloudflare.com/realtime/realtimekit/quickstart/#add-a-participant) from a browser or mobile client. You can start muted. Without an active session, RealtimeKit rejects the call with SIP `480`.
2. Dial the provider's phone number. Look for a new audio participant. RealtimeKit displays the user part of the SIP caller address, often a phone number, or `Phone caller` if unavailable.
3. Speak into the phone. Confirm you hear the caller in the meeting.
4. Unmute the browser or mobile microphone and speak. Confirm you hear the speaker on the phone.
5. Hang up the phone. Confirm the caller leaves the meeting.

## What the caller hears

Each caller hears up to [32 audio tracks](https://developers.cloudflare.com/realtime/realtimekit/platform/limits/#sip-dial-in) from other participants, including other phone callers. The mix excludes the caller's own voice, screen-share audio, and video. When someone joins or leaves, the mix can take a moment to update.

A muted microphone can stay in the mix, but callers cannot hear it. If a host mutes a phone participant, other callers cannot hear that participant.

If audio is missing or a call ends unexpectedly, [troubleshoot meeting audio](https://developers.cloudflare.com/realtime/sfu/observability/sip/#realtimekit-meeting-audio).

## Turn off dial-in

To stop new calls, run the following command:

npmyarnpnpm

```
npx cf realtime kit meetings edit <MEETING_ID> --app-id <APP_ID> --enable-sip=false
```

```
yarn cf realtime kit meetings edit <MEETING_ID> --app-id <APP_ID> --enable-sip=false
```

```
pnpm cf realtime kit meetings edit <MEETING_ID> --app-id <APP_ID> --enable-sip=false
```

Or send `PATCH` with `enable_sip` set to `false`:

*Update a meetingbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/realtime/kit/$APP_ID/meetings/$MEETING_ID" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"enable_sip": false
	}'
```

RealtimeKit deletes the address and credentials. `data.sip` becomes `null`. Calls in progress stay connected. To disconnect a caller, a moderator can remove the participant or end the session.

If you turn dial-in on again, update your provider with the new SIP address and credentials.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/#page","headline":"Add phone dial-in to a meeting","description":"Turn on SIP dial-in for a RealtimeKit meeting, route a phone number to it, test two-way audio, and stop new calls.","url":"https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/realtimekit/sip-dial-in/og.png?v=0f322675d6cf4740","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
