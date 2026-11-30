---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review the limits that apply to Network Quality authorization tokens and measurement requests.
title: Limits
image: https://developers.cloudflare.com/network-quality/platform/limits/og.png?v=55b59d6a1adc2ee9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/network-quality/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

The following limits apply to Network Quality authorization tokens:

| Limit | Value |
| --- | --- |
| Token lifetime | 10 minutes |
| Token byte budget (`bytes`) | 1 byte to 32 GiB |
| `eyeball_id` length | 8 to 128 characters |
| Maximum entries in `source_ips` | 8 |
| Transfer grace period after expiration | 60 seconds |

## Token issuance

The token issuance limit applies to each combination of account and `eyeball_id`. When you exceed it, the API returns a `429` status code and a `Retry-After` header with the number of seconds to wait.

Token requests also count toward the [Cloudflare API rate limits](https://developers.cloudflare.com/fundamentals/api/reference/limits/) of the API token your service uses.

## Byte budget

The byte budget counts download and upload traffic from measurement requests that use the token. Each request reserves its full size from the budget before it starts. If a request is larger than the remaining budget, it returns a `429` status code.

## Token expiration

Measurement requests with an expired token return a `401` status code. Downloads and uploads that are already in progress can continue for up to 60 seconds after the token expires. After that, Cloudflare stops downloads and returns a `408` status code for uploads.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/network-quality/platform/limits/#page","headline":"Limits","description":"Review the limits that apply to Network Quality authorization tokens and measurement requests.","url":"https://developers.cloudflare.com/network-quality/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/network-quality/platform/limits/og.png?v=55b59d6a1adc2ee9","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
