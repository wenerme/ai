---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review the privacy model for Cloudflare OHTTP Gateway.
title: Privacy Model
image: https://developers.cloudflare.com/ohttp-gateway/reference/privacy-model/og.png?v=705cb25416ed003f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ohttp-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Privacy Model

The OHTTP Gateway implements the gateway piece of the Oblivious HTTP specification ([RFC 9458 ↗︎](https://www.rfc-editor.org/rfc/rfc9458.html)). Note that on its own, an RFC-compliant Gateway does *not* guarantee an RFC-compliant Oblivious HTTP application. We help prevent accidental collusion between relay and gateway by rejecting any requests from a Cloudflare relay.

The application developer is responsible for:

- **Forwarding requests to the gateway through an RFC-compliant OHTTP relay** such that Cloudflare does not receive requests directly from clients or see client-identifying headers. Sending traffic directly to the OHTTP Gateway breaks the privacy model of OHTTP. Traffic inspection can reveal whether clients are sending OHTTP requests directly to the OHTTP Gateway, identified with a /.well-known/ohttp-gateway path.
- **Ensuring that no user-identifying information is sent in the contents of requests.** This includes information such as names, email addresses, and phone numbers.

Cloudflare OHTTP Gateway follows [Cloudflare’s privacy policy ↗︎](https://www.cloudflare.com/privacypolicy/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ohttp-gateway/reference/privacy-model/#page","headline":"Privacy Model","description":"Review the privacy model for Cloudflare OHTTP Gateway.","url":"https://developers.cloudflare.com/ohttp-gateway/reference/privacy-model/","inLanguage":"en","image":"https://developers.cloudflare.com/ohttp-gateway/reference/privacy-model/og.png?v=705cb25416ed003f","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
