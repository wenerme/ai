---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Coordinate SFU operations with WebRTC offer/answer state, immediate renegotiation, reconnect, and cleanup.
title: Negotiation and session lifecycle
image: https://developers.cloudflare.com/realtime/sfu/concepts/negotiation/og.png?v=ff0ff64b95be6af1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Negotiation and session lifecycle

A Realtime SFU session has one WebRTC PeerConnection and one offer/answer state machine. Session Description Protocol (SDP) is the setup text that describes the connection's media and transport settings. It does not carry the media itself.

Your endpoint creates or applies SDP. Your backend carries the descriptions between the endpoint and the [SFU API](https://developers.cloudflare.com/realtime/sfu/api/).

## Offer and answer

An offer proposes connection settings, and an answer completes that negotiation. An endpoint can send an offer describing the tracks it wants to publish. The SFU returns an answer for the endpoint to apply.

An SFU operation can also return an offer that the endpoint must answer. When a response sets `requiresImmediateRenegotiation: true`, complete that exchange before starting another mutation on the session.

Apply the SFU offer, create and set the endpoint's answer, and submit that answer through `PUT /sessions/{sessionId}/renegotiate`. Refer to [Complete an SFU offer](https://developers.cloudflare.com/realtime/sfu/get-started/connection-patterns/#complete-an-sfu-offer) for the exact sequence.

Check the response and each resource result before advancing your application's state. An HTTP `200` response alone does not establish that every requested resource succeeded.

## Serialize mutations per session

Serialize mutations that target the same SFU session, including track and DataChannel creation, updates, closure, and renegotiation. Independent operations on different sessions can run concurrently. Application dependencies still apply: a publication must exist before another session can subscribe to it.

Each mutation finishes only after its API request and required SDP exchange succeed. For an endpoint offer, wait until the returned SFU answer is applied. For an SFU offer, wait until the endpoint's answer is accepted through `/renegotiate`. Returning an offer to the browser, or reaching `signalingState: "stable"` there, does not finish the backend's work.

Sequential `await` calls are sufficient when one execution path owns all mutations for a session, and each awaited operation includes that full exchange. When event handlers, timers, or UI actions can overlap, use one shared queue per session. An `await` inside one handler does not prevent another handler from starting a request.

Separate publishing and receiving sessions can simplify an application's ownership model. A single bidirectional session is also valid when all its mutations share the same queue.

### Example: simultaneous meeting joins

In a conferencing application, participant B may join while participant A is still joining. A's initial room snapshot triggers subscriptions to existing participants, while B's join notification triggers another subscription. Both handlers update **A's receiving session**.

If the handlers submit requests independently, the second `tracks/new` can arrive before the first offer/answer exchange finishes. The SFU can reject the conflicting request with HTTP `406`. A `406` can also indicate other invalid requests. Inspect the public `errorCode`, `errorDescription`, and endpoint state when diagnosing it.

Route the initial snapshot and later participant updates through A's receiving-session queue:

**Initial room snapshot**

**Participant-joined handler**

**A's receiving-session queue**

**Realtime SFU**

Subscribe to existing participants

Subscribe to B

tracks/new for existing publications

Offer requiring an answer

A applies the offer and creates an answer

renegotiate with A's answer

Answer accepted

tracks/new for B's publications

Complete the next offer/answer exchange

Queue the subscription work before creating SDP or issuing its API request. When it runs, reconcile it with the current publications and connection. Deduplicate repeated publication locators and discard subscriptions that are no longer wanted. Other sessions can continue while A completes this exchange.

## Retry and reconnect

A lost response leaves the request's outcome unknown. Pause later mutations on that session while recovering. Application-level duplicate detection does not make an SFU request safe to repeat.

Use the interrupted operation to choose the next step:

| Interrupted operation | Next step |
| --- | --- |
| `sessions/new` | If you did not receive or save the session ID, create a replacement only if you still need a connection. |
| `tracks/new` | If the PeerConnection is still connected, inspect its allocations before creating more tracks. Repeated subscriptions can allocate duplicates. If the SDP response is lost, replace the connection. |
| `datachannels/new` | If the PeerConnection is still connected, inspect its channel allocations. Retain successful items. If you cannot recover the IDs needed to continue, replace the connection. |
| `datachannels/establish` | Complete the transport's SDP exchange. If its response is lost, replace the connection. Repeating establish is not a state check. |
| `/renegotiate` | A repeated answer can fail after the first succeeds. If acceptance remains unknown, replace the connection. A retry error cannot resolve that uncertainty. |
| Forced media close or `datachannels/close` | While the session is live, retry unresolved IDs in order. Process each result. |
| Negotiated media close | Apply the original answer if available. Otherwise, close the PeerConnection and discard the session. |

[Session inspection](https://developers.cloudflare.com/realtime/sfu/api/#inspect-a-session) can recover resource identifiers on a connected session. An empty snapshot cannot resolve an earlier request, and inspection cannot recover lost SDP. [`correlationId`](https://developers.cloudflare.com/realtime/sfu/api/#correlate-session-creation) labels diagnostics. It does not recover or deduplicate a session.

Give a replacement connection a new application attempt ID. Ignore old responses when updating it. Republish and rebuild subscriptions using the new session identifiers.

## Teardown

Stop accepting new mutations, withdraw ended publications from discovery, and close the PeerConnection. [Discard the session](https://developers.cloudflare.com/realtime/sfu/concepts/sessions-tracks/#resource-lifetime) and cancel its queued work.

## Learn with an example

The [video-room negotiation queues ↗︎](https://github.com/cloudflare/realtime-examples/blob/main/video-room/ARCHITECTURE.md#sdp-serialization) hold a session operation open across the browser answer. The [DataChannel example ↗︎](https://github.com/cloudflare/realtime-examples/tree/main/echo-datachannels#api-and-lifecycle) demonstrates transport setup and teardown through a local Node.js backend.

For a native endpoint, follow the [embedded firmware/SFU walkthrough ↗︎](https://github.com/cloudflare/realtime-examples/blob/main/esp32-radio/firmware/docs/sfu.md).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/concepts/negotiation/#page","headline":"Negotiation and session lifecycle","description":"Coordinate SFU operations with WebRTC offer/answer state, immediate renegotiation, reconnect, and cleanup.","url":"https://developers.cloudflare.com/realtime/sfu/concepts/negotiation/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/concepts/negotiation/og.png?v=ff0ff64b95be6af1","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
