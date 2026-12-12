---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Rate limits for Workers AI inference requests, organized by task type and model.
title: Limits
image: https://developers.cloudflare.com/workers-ai/platform/limits/og.png?v=f48e357380e3ed94
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers-ai/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

Workers AI is now Generally Available. We've updated our rate limits to reflect this.

Model inferences during local development (`cf dev` or `wrangler dev`) also count toward these limits. Beta models may have lower rate limits while we work on performance and scale.

Custom requirements

If you have custom requirements like private custom models or higher limits, complete the [Custom Requirements Form ↗︎](https://forms.gle/axnnpGDb6xrmR31T6). Cloudflare will contact you with next steps.

Rate limits are default per task type, with some per-model limits defined as follows:

## Rate limits by task type

### [Automatic Speech Recognition](https://developers.cloudflare.com/workers-ai/models/)

- 720 requests per minute

### [Image Classification](https://developers.cloudflare.com/workers-ai/models/)

- 3000 requests per minute

### [Image-to-Text](https://developers.cloudflare.com/workers-ai/models/)

- 720 requests per minute

### [Object Detection](https://developers.cloudflare.com/workers-ai/models/)

- 3000 requests per minute

### [Summarization](https://developers.cloudflare.com/workers-ai/models/)

- 1500 requests per minute

### System One

- 500 requests per minute for the System One models: [@cf/cloudflare/clef](https://developers.cloudflare.com/workers-ai/models/clef/), [@cf/cloudflare/clef-2](https://developers.cloudflare.com/workers-ai/models/clef-2/), [@cf/cloudflare/clef-flash](https://developers.cloudflare.com/workers-ai/models/clef-flash/), [@cf/cloudflare/clef-omni](https://developers.cloudflare.com/workers-ai/models/clef-omni/), [@cf/cloudflare/clairic](https://developers.cloudflare.com/workers-ai/models/clairic/), and [@cf/cloudflare/clairic-flash](https://developers.cloudflare.com/workers-ai/models/clairic-flash/)

### [Text Classification](https://developers.cloudflare.com/workers-ai/models/)

- 2000 requests per minute

### [Text Embeddings](https://developers.cloudflare.com/workers-ai/models/)

- 3000 requests per minute
- [@cf/baai/bge-large-en-v1.5](https://developers.cloudflare.com/workers-ai/models/bge-large-en-v1.5/) is 1500 requests per minute

### [Text Generation](https://developers.cloudflare.com/workers-ai/models/)

- 300 requests per minute, unless the model requires the Workers Paid plan

#### Paid models

The following limits apply per account, per model to any model that requires the [Workers Paid plan](https://developers.cloudflare.com/workers/platform/pricing/#workers) — each model page states whether it does. These models are the only models that do not receive the default limit:

| Billing | Rate limit |
| --- | --- |
| Standard Workers AI billing | 20 requests per minute |
| Prepaid AI Gateway credits | 50 requests per minute |

To receive the elevated limit, load [prepaid AI Gateway credits](https://developers.cloudflare.com/ai-gateway/features/unified-billing/) and set the gateway's [Workers AI billing setting](https://developers.cloudflare.com/ai-gateway/configuration/manage-gateway/#configure-workers-ai-billing) to **Unified billing**. These limits are designed for typical agentic and coding workloads, where requests to frontier models can take longer to complete.

### [Text-to-Image](https://developers.cloudflare.com/workers-ai/models/)

- 720 requests per minute
- [@cf/runwayml/stable-diffusion-v1-5-img2img](https://developers.cloudflare.com/workers-ai/models/stable-diffusion-v1-5-img2img/) is 1500 requests per minute

### [Translation](https://developers.cloudflare.com/workers-ai/models/)

- 720 requests per minute

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers-ai/platform/limits/#page","headline":"Limits","description":"Rate limits for Workers AI inference requests, organized by task type and model.","url":"https://developers.cloudflare.com/workers-ai/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/workers-ai/platform/limits/og.png?v=f48e357380e3ed94","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
