---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: An open source, community-driven, native audio turn detection model in 2nd version
title: smart-turn-v2
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Pipecat logo](https://examples.aig.cloudflare.com/provider-icons/pipecat/brand-14b9ebd3ca52b9bc.svg)![Pipecat logo](https://examples.aig.cloudflare.com/provider-icons/pipecat/brand-dark-72a217648059b185.svg)

# smart-turn-v2

Dumb Pipe • Pipecat

Model ID

`@cf/pipecat-ai/smart-turn-v2` Copy

- Cloudflare-hosted
- Batch
- Real-time
- Zero data retention

An open source, community-driven, native audio turn detection model in 2nd version

| Model Info | |
| --- | --- |
| Zero data retention | Yes |
| Batch | Yes |
| Real-time | Yes |
| Unit Pricing | $0.000338 per audio minute |

## Parameters

▶Option 1{}

object

▶Option 2{}

object

is\_complete

`boolean`if true, end-of-turn was detected

probability

`number`probability of the end-of-turn detection

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/@cf/pipecat-ai/smart-turn-v2/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/@cf/pipecat-ai/smart-turn-v2/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/@cf/pipecat-ai/smart-turn-v2/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/@cf/pipecat-ai/smart-turn-v2/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/%40cf/pipecat-ai/smart-turn-v2/#page","headline":"smart-turn-v2","description":"An open source, community-driven, native audio turn detection model in 2nd version","url":"https://developers.cloudflare.com/ai/models/%40cf/pipecat-ai/smart-turn-v2/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
