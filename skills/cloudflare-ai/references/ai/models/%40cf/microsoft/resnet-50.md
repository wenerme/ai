---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: 50 layers deep image classification CNN trained on more than 1M images from ImageNet
title: resnet-50
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Microsoft logo](https://examples.aig.cloudflare.com/provider-icons/microsoft/brand-9203ee84039561cf.svg)![Microsoft logo](https://examples.aig.cloudflare.com/provider-icons/microsoft/brand-dark-be4959616138a239.svg)

# resnet-50

Image Classification • Microsoft

Model ID

`@cf/microsoft/resnet-50` Copy

- Cloudflare-hosted
- Zero data retention

50 layers deep image classification CNN trained on more than 1M images from ImageNet

| Model Info | |
| --- | --- |
| More information | [link ↗](https://www.microsoft.com/en-us/research/blog/microsoft-vision-model-resnet-50-combines-web-scale-data-and-multi-task-learning-to-achieve-state-of-the-art/) |
| Zero data retention | Yes |
| Unit Pricing | $0.00000251 per inference request |

## Parameters

Option 1

stringformat: binary

The image to classify

▶Option 2{}

object

type

`array`

contentType

`application/json`

items

`[object Object]`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/@cf/microsoft/resnet-50/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/@cf/microsoft/resnet-50/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/@cf/microsoft/resnet-50/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/@cf/microsoft/resnet-50/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/%40cf/microsoft/resnet-50/#page","headline":"resnet-50","description":"50 layers deep image classification CNN trained on more than 1M images from ImageNet","url":"https://developers.cloudflare.com/ai/models/%40cf/microsoft/resnet-50/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
