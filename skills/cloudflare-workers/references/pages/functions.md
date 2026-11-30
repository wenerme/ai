---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run server-side code on Cloudflare Pages with Pages Functions. For new full-stack applications, use Cloudflare Workers with Static Assets.
title: Functions
image: https://developers.cloudflare.com/pages/functions/og.png?v=6c143d91318b25e4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# Functions

For new full-stack applications and APIs, use [Cloudflare Workers](https://developers.cloudflare.com/workers/) with [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), which provides full access to Workers bindings, observability, Cron Triggers, and Durable Objects in a single project.

Pages Functions allows you to build full-stack applications by executing code on the Cloudflare network with [Cloudflare Workers](https://developers.cloudflare.com/workers/). With Functions, you can introduce application aspects such as authenticating, handling form submissions, or working with middleware. [Workers runtime features](https://developers.cloudflare.com/workers/runtime-apis/) are configurable on Pages Functions, including [compatibility with a subset of Node.js APIs](https://developers.cloudflare.com/workers/runtime-apis/nodejs/) and the ability to set a [compatibility date or compatibility flag](https://developers.cloudflare.com/workers/configuration/compatibility-dates/). Use Functions to deploy server-side code to enable dynamic functionality without running a dedicated server.

To provide feedback or ask questions on Functions, join the [Cloudflare Developers Discord ↗︎](https://discord.com/invite/cloudflaredev) and connect with the Cloudflare team in the [#functions channel ↗︎](https://discord.com/channels/595317990191398933/910978223968518144).

- [Get started](https://developers.cloudflare.com/pages/functions/get-started/)
- [Routing](https://developers.cloudflare.com/pages/functions/routing/)
- [API reference](https://developers.cloudflare.com/pages/functions/api-reference/)
- [Examples](https://developers.cloudflare.com/pages/functions/examples/)
- [Middleware](https://developers.cloudflare.com/pages/functions/middleware/)
- [Configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)
- [Local development](https://developers.cloudflare.com/pages/functions/local-development/)
- [Bindings](https://developers.cloudflare.com/pages/functions/bindings/)
- [TypeScript](https://developers.cloudflare.com/pages/functions/typescript/)
- [Advanced mode](https://developers.cloudflare.com/pages/functions/advanced-mode/)
- [Pages Plugins](https://developers.cloudflare.com/pages/functions/plugins/)
- [Metrics](https://developers.cloudflare.com/pages/functions/metrics/)
- [Debugging and logging](https://developers.cloudflare.com/pages/functions/debugging-and-logging/)
- [Pricing](https://developers.cloudflare.com/pages/functions/pricing/)
- [Module support](https://developers.cloudflare.com/pages/functions/module-support/)
- [Smart Placement](https://developers.cloudflare.com/pages/functions/smart-placement/)
- [Source maps and stack traces](https://developers.cloudflare.com/pages/functions/source-maps/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/pages/functions/#page","headline":"Functions","description":"Run server-side code on Cloudflare Pages with Pages Functions. For new full-stack applications, use Cloudflare Workers with Static Assets.","url":"https://developers.cloudflare.com/pages/functions/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/functions/og.png?v=6c143d91318b25e4","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
