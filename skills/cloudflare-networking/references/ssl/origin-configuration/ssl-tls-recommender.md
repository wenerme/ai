---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use Automatic SSL/TLS in place of the deprecated SSL/TLS Recommender.
title: SSL/TLS Recommender
image: https://developers.cloudflare.com/ssl/origin-configuration/ssl-tls-recommender/og.png?v=f340240c2b6497cc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ssl/llms.txt
> Use this file to discover all available pages before exploring further.

# SSL/TLS Recommender

The SSL/TLS Recommender was designed to suggest a stronger encryption mode by email. The Recommender is deprecated. [Automatic SSL/TLS](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/#automatic-ssltls-default) uses origin checks to test and apply upgrades.

## Manage encryption mode upgrades

1. In the dashboard, go to **SSL/TLS** > **Overview** and select **Configure**.
2. Under **Encryption mode**, select **Automatic SSL/TLS** to allow upgrades or select an individual mode to manage it yourself.
3. Select **Save**.

With the API, [check your enrollment](https://developers.cloudflare.com/api/resources/ssl/subresources/automatic_upgrader/methods/get/) or [update it](https://developers.cloudflare.com/api/resources/ssl/subresources/automatic_upgrader/methods/patch/) using the `ssl_automatic_mode` setting. The values are `auto` and `custom`.

## How it works

Automatic SSL/TLS schedules periodic scans. Changing your enrollment does not request an immediate scan. Refer to [scan eligibility and frequency](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/#additional-details) and [Cloudflare site crawling](https://developers.cloudflare.com/fundamentals/reference/cloudflare-site-crawling/) for details.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-tls-recommender/#page","headline":"SSL/TLS Recommender","description":"Use Automatic SSL/TLS in place of the deprecated SSL/TLS Recommender.","url":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-tls-recommender/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-tls-recommender/og.png?v=f340240c2b6497cc","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
