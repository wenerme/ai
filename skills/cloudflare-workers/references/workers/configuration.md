---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Cloudflare Workers project settings, bindings, and deployment options.
title: Configuration
image: https://developers.cloudflare.com/workers/configuration/og.png?v=757cd9bbad5852dd
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Configuration

Worker configuration defines project settings, bindings, and deployment options. Use [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) for typed, programmatic configuration. This configuration format is in open beta.

You can also use a [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) with Wrangler and supported build tools.

For more information on Wrangler, refer to [Wrangler](https://developers.cloudflare.com/workers/wrangler/).

- [Programmatic configuration](https://developers.cloudflare.com/cf/projects/cloudflare-config/)
- [Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/)
- [Cloudflare Access](https://developers.cloudflare.com/workers/configuration/cloudflare-access/)
- [Compatibility dates](https://developers.cloudflare.com/workers/configuration/compatibility-dates/)
- [Compatibility flags](https://developers.cloudflare.com/workers/configuration/compatibility-flags/)
- [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- [Environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/)
- [Federated credentials (OIDC)](https://developers.cloudflare.com/workers/configuration/federated-credentials/)
- [Integrations](https://developers.cloudflare.com/workers/configuration/integrations/)
- [Multipart upload metadata](https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/)
- [Page Rules](https://developers.cloudflare.com/workers/configuration/workers-with-page-rules/)
- [Placement](https://developers.cloudflare.com/workers/configuration/placement/)
- [Routes and domains](https://developers.cloudflare.com/workers/configuration/routing/)
- [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
- [Workers Sites](https://developers.cloudflare.com/workers/configuration/sites/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/workers/configuration/#page","headline":"Configuration","description":"Manage Cloudflare Workers project settings, bindings, and deployment options.","url":"https://developers.cloudflare.com/workers/configuration/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/og.png?v=757cd9bbad5852dd","dateModified":"2026-11-28","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
