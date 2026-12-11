---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Monitor Cloudflare OHTTP Gateway metrics in the Cloudflare Dashboard.
title: Cloudflare OHTTP Gateway Metrics
image: https://developers.cloudflare.com/ohttp-gateway/reference/metrics/og.png?v=e29bcd62268b183e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ohttp-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloudflare OHTTP Gateway Metrics

Cloudflare OHTTP Gateway metrics can be viewed in the [Cloudflare Dashboard ↗︎](https://dash.cloudflare.com/).

### High-Level Metrics

The Cloudflare OHTTP Gateway homepage for your OHTTP-enabled zone in the [Cloudflare Dashboard ↗︎](https://dash.cloudflare.com/) shows the number of requests, request bytes, and response bytes.

### Billable Usage

You can find billable usage in the [Cloudflare Dashboard ↗︎](https://dash.cloudflare.com/).

### Detailed Telemetry

For more detailed telemetry, see the Observability page in the [Cloudflare Dashboard ↗︎](https://dash.cloudflare.com/).

Note that each successful OHTTP Gateway request emits two unique events in logs, representing the “outer” (encapsulated) request to your Gateway and the “inner” (decapsulated) request to your origin:

1. The “outer” request to your Gateway will be a POST to the /.well-known/ohttp-gateway path on your zone. The edge status code represents the status code returned by your Gateway to the relay.
   1. Note that [per the RFC ↗︎](https://www.rfc-editor.org/rfc/rfc9458.html), any successfully-decapsulated request will result in a 200 outer response – even if the origin returns an HTTP error code.
2. The “inner” request to your Gateway will look like a regular HTTP request to your origin, with method, path, and status code logged as normal.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ohttp-gateway/reference/metrics/#page","headline":"Cloudflare OHTTP Gateway Metrics","description":"Monitor Cloudflare OHTTP Gateway metrics in the Cloudflare Dashboard.","url":"https://developers.cloudflare.com/ohttp-gateway/reference/metrics/","inLanguage":"en","image":"https://developers.cloudflare.com/ohttp-gateway/reference/metrics/og.png?v=e29bcd62268b183e","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
