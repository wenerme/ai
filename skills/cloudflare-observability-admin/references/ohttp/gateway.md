---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Implements an Oblivious HTTP gateway to decrypt IP-blinded OHTTP requests and let your app servers handle plain HTTP.
title: Cloudflare OHTTP Gateway
image: https://developers.cloudflare.com/ohttp/gateway/og.png?v=ecad5a86cb605e81
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ohttp/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloudflare OHTTP Gateway

Implements an Oblivious HTTP gateway ([RFC 9458 ↗︎](https://www.rfc-editor.org/rfc/rfc9458.html)) to decrypt IP-blinded OHTTP requests and let your app servers handle plain HTTP.

Cloudflare OHTTP Gateway is a managed service deployed on Cloudflare’s global network. It implements the gateway part of the Oblivious HTTP (OHTTP) [IETF standard ↗︎](https://www.rfc-editor.org/rfc/rfc9458.html), and supports both regular and [chunked OHTTP ↗︎](https://datatracker.ietf.org/doc/draft-ietf-ohai-chunked-ohttp/). Refer to [Cloudflare OHTTP Relay](https://developers.cloudflare.com/ohttp/relay/) for our managed OHTTP relay.

---

## Availability

OHTTP Gateway is available as an add-on to all paid CDN plans (Pro, Business, and Enterprise).

---

## Pricing

OHTTP Gateway is available as a zone-specific add-on to paid CDN plans (Pro, Business, and Enterprise). Customers will be billed on requests. OHTTP Gateway has a free tier of 1MM requests per month.

**Limits**
 Customer usage should not exceed 1000 RPS per Gateway. Payloads (requests and responses) are restricted to 1 MB for standard OHTTP and 5 MB for chunked OHTTP, with each chunk capped at 16 KB [per the RFC ↗︎](https://datatracker.ietf.org/doc/draft-ietf-ohai-chunked-ohttp/).

| Tier | Pricing |
| --- | --- |
| **Free tier** | 1MM requests per month free |
| **Paid tier** | $5/MM requests |

Successful origin requests are billed as standard CDN requests.

**Example pricing**

If you are on a Pro CDN plan and receive 1MM requests per month to your OHTTP Gateway, you will pay $0.

If you are on an Enterprise CDN plan and receive 100MM requests per month to your OHTTP Gateway, you will pay

- $5 x (100MM requests - 1MM requests free) = $495/month, plus any CDN fees for requests to your origin in your contract

---

## Resources

[Get started](https://developers.cloudflare.com/ohttp/gateway/get-started/)

Learn how to set up Cloudflare OHTTP Gateway for your application.

Get started

[Authentication](https://developers.cloudflare.com/ohttp/gateway/reference/authentication/)

Learn about how to protect your OHTTP Gateway from abuse.

Learn more

[Privacy model](https://developers.cloudflare.com/ohttp/gateway/reference/privacy-model/)

Learn about the different parties and data shared in Cloudflare OHTTP Gateway.

Learn more

[Metrics](https://developers.cloudflare.com/ohttp/gateway/reference/metrics/)

Learn about how to monitor OHTTP Gateway metrics.

Learn more

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/ohttp/gateway/#page","headline":"Cloudflare OHTTP Gateway","description":"Implements an Oblivious HTTP gateway to decrypt IP-blinded OHTTP requests and let your app servers handle plain HTTP.","url":"https://developers.cloudflare.com/ohttp/gateway/","inLanguage":"en","image":"https://developers.cloudflare.com/ohttp/gateway/og.png?v=ecad5a86cb605e81","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
