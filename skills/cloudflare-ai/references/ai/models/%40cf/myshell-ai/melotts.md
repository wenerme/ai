---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: MeloTTS is a high-quality multi-lingual text-to-speech library by MyShell.ai.
title: melotts
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![MyShell logo](https://examples.aig.cloudflare.com/provider-icons/myshell/brand-c8fe1e055c0daa63.svg)![MyShell logo](https://examples.aig.cloudflare.com/provider-icons/myshell/brand-dark-59d45bb459448b7e.svg)

# melotts

Text-to-Speech • MyShell

Model ID

`@cf/myshell-ai/melotts` Copy

- Cloudflare-hosted
- Deprecated
- Zero data retention

MeloTTS is a high-quality multi-lingual text-to-speech library by MyShell.ai.

| Model Info | |
| --- | --- |
| Deprecated | 11/20/2026 |
| Zero data retention | Yes |
| Unit Pricing | $0.000205 per audio minute |

## Parameters

prompt

`string`requiredminLength: 1A text description of the audio you want to generate

lang

`string`default: enThe speech language (e.g., 'en' for English, 'fr' for French). Defaults to 'en' if not specified

▶Option 1{}

objectcontentType: application/json

Option 2

stringcontentType: audio/mpegformat: binary

The generated audio in MP3 format

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/@cf/myshell-ai/melotts/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/@cf/myshell-ai/melotts/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/@cf/myshell-ai/melotts/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/@cf/myshell-ai/melotts/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/%40cf/myshell-ai/melotts/#page","headline":"melotts","description":"MeloTTS is a high-quality multi-lingual text-to-speech library by MyShell.ai.","url":"https://developers.cloudflare.com/ai/models/%40cf/myshell-ai/melotts/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
