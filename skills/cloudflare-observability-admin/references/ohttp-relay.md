---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Implements an Oblivious HTTP relay to forward encrypted OHTTP requests and hide client IP addresses from application servers.
title: Cloudflare OHTTP Relay
image: https://developers.cloudflare.com/ohttp-relay/og.png?v=bbebc630df428583
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ohttp-relay/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloudflare OHTTP Relay

Implements an Oblivious HTTP relay ([RFC 9458 ↗︎](https://www.rfc-editor.org/rfc/rfc9458.html)) to forward encrypted OHTTP requests and hide client IP addresses from application servers.

Cloudflare OHTTP Relay is a managed service deployed on Cloudflare’s global network. It implements the relay part of the Oblivious HTTP (OHTTP) [IETF standard ↗︎](https://www.rfc-editor.org/rfc/rfc9458.html), and supports both regular and [chunked OHTTP ↗︎](https://datatracker.ietf.org/doc/draft-ietf-ohai-chunked-ohttp/). See [Cloudflare OHTTP Gateway](https://developers.cloudflare.com/ohttp-gateway/) for our managed OHTTP gateway.

---

## Availability

Cloudflare OHTTP Relay is currently in closed beta – available to select privacy-oriented companies and partners. If you are interested, [contact us ↗︎ ↗︎](https://www.cloudflare.com/lp/privacy-edge/).

---

## Resources

[Get started](https://developers.cloudflare.com/ohttp-relay/get-started/)

Learn how to set up Cloudflare OHTTP Relay for your application.

Get started

[Legal](https://developers.cloudflare.com/ohttp-relay/reference/legal/)

Learn about the different parties and data shared in Cloudflare OHTTP Relay.

Learn more

[Metrics](https://developers.cloudflare.com/ohttp-relay/reference/metrics/)

Learn about how to query Cloudflare OHTTP Relay metrics.

Learn more

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/ohttp-relay/#page","headline":"Cloudflare OHTTP Relay","description":"Implements an Oblivious HTTP relay to forward encrypted OHTTP requests and hide client IP addresses from application servers.","url":"https://developers.cloudflare.com/ohttp-relay/","inLanguage":"en","image":"https://developers.cloudflare.com/ohttp-relay/og.png?v=bbebc630df428583","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
