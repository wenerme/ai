---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Compare Cloudflare redirect options including Single Redirects, Bulk Redirects, Pages Redirects, and Workers.
title: Redirects
image: https://developers.cloudflare.com/fundamentals/reference/redirects/og.png?v=e6f4b34e5cf9347b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/fundamentals/llms.txt
> Use this file to discover all available pages before exploring further.

# Redirects

Cloudflare offers a variety of ways to perform URL redirects, which tell a visitor's browser that the location of a page has been changed.

Use the following table to determine when to use each option.

| Option | Use when |
| --- | --- |
| [Single redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/) | As a default option. |
| [Bulk redirects](https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/) | When you have a large number of static redirects. |
| [Workers Static Assets `_redirects`](https://developers.cloudflare.com/workers/static-assets/redirects/) | If you host a static or full-stack site on Cloudflare Workers. |
| [Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/) | If you have an existing Pages project. |
| [Workers redirect](https://developers.cloudflare.com/workers/examples/redirect/) | When dynamic or programmatic redirect logic is required. |
| [Page Rules](https://developers.cloudflare.com/rules/page-rules/how-to/url-forwarding/) | If you already rely on Page Rules for other requirements. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/fundamentals/reference/redirects/#page","headline":"Redirects","description":"Compare Cloudflare redirect options including Single Redirects, Bulk Redirects, Pages Redirects, and Workers.","url":"https://developers.cloudflare.com/fundamentals/reference/redirects/","inLanguage":"en","image":"https://developers.cloudflare.com/fundamentals/reference/redirects/og.png?v=e6f4b34e5cf9347b","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
