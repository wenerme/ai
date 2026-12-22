---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Preserve credential boundaries, resource authorization, negotiation ordering, and cleanup when adapting Realtime SFU applications.
title: Best practices
image: https://developers.cloudflare.com/realtime/sfu/best-practices/og.png?v=9982b9e7b9639db8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/realtime/llms.txt
> Use this file to discover all available pages before exploring further.

# Best practices

Your application owns identity, state, and lifecycle around the SFU's media transport. Preserve these boundaries when adapting an example.

## Keep credentials on the backend

Store the SFU App Secret on trusted server infrastructure. In Workers, use a Worker secret. Browsers and devices authenticate to your application backend using credentials scoped to their own responsibilities.

Expose application operations with validated inputs. Avoid an unrestricted SFU proxy that lets a browser select arbitrary sessions, publications, or destructive operations.

WebSocket endpoint credentials are separate from the SFU App Secret. Keep both out of public assets, URLs sent to viewers, and logs.

## Authorize resource operations

Check identity and resource ownership before creating, publishing, subscribing, updating permissions, or closing resources. A room name, session ID, track name, or adapter ID is a locator rather than proof of permission.

An operator role also needs application authorization. For device control, the backend can assign a short controller lease and grant `canReply` only to that selection. Handle lease expiry and revoked access in the application, not just the browser UI.

## Coordinate negotiation

Follow [per-session mutation ordering](https://developers.cloudflare.com/realtime/sfu/concepts/negotiation/#serialize-mutations-per-session). Retain work that arrives during an outstanding exchange, and check per-item results before advancing application state.

## Define recovery explicitly

Decide whether an application keeps its identity while replacing a media connection. Give each connection attempt an ID so old responses cannot alter replacement sessions. Follow the [replacement-connection sequence](https://developers.cloudflare.com/realtime/sfu/concepts/negotiation/#retry-and-reconnect).

Make reconnect visible to the user, bound retries, and provide a recovery action when automatic attempts fail. The correct choice depends on the application: a room can rebuild subscriptions, while a device listener might require an explicit rejoin.

For WebSocket adapters, implement recreation after terminal closure and respect the different ingest and stream reconnect behavior.

### Maintain ICE consent freshness

For native and server-side WebRTC clients, verify that your library performs [Interactive Connectivity Establishment (ICE) consent checks ↗︎](https://datatracker.ietf.org/doc/html/rfc7675#section-5.1) even while media flows. These checks help the SFU recognize your session after a routing change.

Inspect a packet capture for the selected ICE candidate pair. Look for periodic Session Traversal Utilities for NAT (STUN) Binding Requests to the SFU and matching responses.

If your library sends these requests only when idle, upgrade to a version that also checks active connections.

## Close unused resources

Remove unavailable or unauthorized publications from discovery. To stop forwarding on a live session, close the affected tracks or DataChannels and check [individual close results](https://developers.cloudflare.com/realtime/sfu/observability/error-codes/#interpret-close-results).

When finished, close the PeerConnection and [discard its session](https://developers.cloudflare.com/realtime/sfu/concepts/sessions-tracks/#resource-lifetime).

## Apply application limits

Set admission limits, operation rates, and resource lifetimes appropriate to your application. An example's room size or controller policy is an application decision. Refer to [SFU limits](https://developers.cloudflare.com/realtime/sfu/platform/limits/) for product constraints.

Use [observability](https://developers.cloudflare.com/realtime/sfu/observability/) to connect API results, endpoint state, and media delivery. Validate authorization and failure paths alongside the successful flow.

## Learn with an example

The [video-room production guide ↗︎](https://github.com/cloudflare/realtime-examples/blob/main/video-room/PRODUCTION.md) explains identity and room authorization. The [cloud-gaming architecture ↗︎](https://github.com/cloudflare/realtime-examples/blob/main/cloud-gaming/ARCHITECTURE.md) shows controller generations and input release. [Pocket Radio's architecture ↗︎](https://github.com/cloudflare/realtime-examples/blob/main/esp32-radio/ARCHITECTURE.md) explains device credentials, listener membership, and controller leases.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/realtime/sfu/best-practices/#page","headline":"Best practices","description":"Preserve credential boundaries, resource authorization, negotiation ordering, and cleanup when adapting Realtime SFU applications.","url":"https://developers.cloudflare.com/realtime/sfu/best-practices/","inLanguage":"en","image":"https://developers.cloudflare.com/realtime/sfu/best-practices/og.png?v=9982b9e7b9639db8","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
