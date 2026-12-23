---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review smaller changes and fixes for Cloudflare Observability.
title: Changelog
image: https://developers.cloudflare.com/observability/changelog/og.png?v=8bc4946606370755
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/observability/llms.txt
> Use this file to discover all available pages before exploring further.

# Changelog

This changelog lists smaller changes to Cloudflare Observability. For larger feature announcements, refer to the [Cloudflare changelog](https://developers.cloudflare.com/changelog/).

[Subscribe to RSS](https://developers.cloudflare.com/observability/changelog/index.xml)

## 2026-12-23

- Tool calls in [Agent Traces](https://dash.cloudflare.com/?to=/:account/agents) show product logos and the MCP server's own tool names. Call details include the MCP server, host, and failure reason.

## 2026-12-22

- [Agent Traces](https://dash.cloudflare.com/?to=/:account/agents) splits token usage into input, cached input, and output across the overview, service headers, service table, and trace rows. Trace rows show cached input in parentheses, for example `12.4K (8.2K)`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://developers.cloudflare.com/observability/changelog/#page","headline":"Changelog","description":"Review smaller changes and fixes for Cloudflare Observability.","url":"https://developers.cloudflare.com/observability/changelog/","inLanguage":"en","image":"https://developers.cloudflare.com/observability/changelog/og.png?v=8bc4946606370755","dateModified":"2026-12-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
