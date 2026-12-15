---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Limitations for Basin Catalog, including supported jurisdictions and catalog naming rules.
title: Limits
image: https://developers.cloudflare.com/basin-catalog/platform/limits/og.png?v=b64876b8bfb917ad
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/basin-catalog/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

## Supported jurisdictions

Basin Catalog supports R2 buckets in the default jurisdiction and, in beta, the FedRAMP Moderate jurisdiction. For availability and setup, refer to [Jurisdictional restrictions](https://developers.cloudflare.com/basin-catalog/platform/data-location/#jurisdictional-restrictions).

## Catalog names across jurisdictions

Catalog names must be unique across all jurisdictions in your account. This is different from R2, where you can create buckets with the same name in different jurisdictions.

For example, if your account has an R2 bucket named `analytics` in the default jurisdiction and another bucket named `analytics` in the FedRAMP jurisdiction, you can create a catalog for only one of them.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/basin-catalog/platform/limits/#page","headline":"Limits","description":"Limitations for Basin Catalog, including supported jurisdictions and catalog naming rules.","url":"https://developers.cloudflare.com/basin-catalog/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/basin-catalog/platform/limits/og.png?v=b64876b8bfb917ad","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
