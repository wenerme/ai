---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Measure the quality of connections between your end users or devices and the Cloudflare network, including speed, latency, and jitter.
title: Network Quality
image: https://developers.cloudflare.com/network-quality/og.png?v=fd866a3bef48e9d5
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/network-quality/llms.txt
> Use this file to discover all available pages before exploring further.

# Network Quality

Measure the quality of connections between your end users or devices and the Cloudflare network.

Available in private beta

The Network Quality API lets clients measure the quality of their connection to the nearest Cloudflare data center, including download and upload speed, latency, and jitter. Only authorized clients can run Network Quality tests on behalf of your Cloudflare account.

A service you operate decides which clients, such as end users or devices, are authorized. This service requests authorization tokens from Cloudflare and hands them over to authorized clients. Refer to [Authorization tokens](https://developers.cloudflare.com/network-quality/guides/authorization-tokens/) for more information.

[Get started](https://developers.cloudflare.com/network-quality/get-started/)

---

## Features

[Global network](https://developers.cloudflare.com/network-quality/reference/measurement-endpoints/)

Tests run against the closest Cloudflare data center, selected by anycast routing.

Review the measurement endpoints

[Usage control](https://developers.cloudflare.com/network-quality/guides/authorization-tokens/)

Decide who can run tests on your behalf, attribute each test to your account, cap how much data it can transfer, and optionally restrict it to specific IP addresses.

Request authorization tokens

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/network-quality/#page","headline":"Network Quality","description":"Measure the quality of connections between your end users or devices and the Cloudflare network, including speed, latency, and jitter.","url":"https://developers.cloudflare.com/network-quality/","inLanguage":"en","image":"https://developers.cloudflare.com/network-quality/og.png?v=fd866a3bef48e9d5","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
