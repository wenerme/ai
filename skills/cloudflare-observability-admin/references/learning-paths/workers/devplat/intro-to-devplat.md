---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Explore Cloudflare's developer platform products.
title: Cloudflare Developer Platform
image: https://developers.cloudflare.com/learning-paths/workers/devplat/intro-to-devplat/og.png?v=6eefd398f63353ce
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/learning-paths/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloudflare Developer Platform

The [Cloudflare Developer Platform ↗︎](https://www.cloudflare.com/developer-platform/products/) offers various services to empower developers to build full-stack applications, including: [compute ↗︎](https://www.cloudflare.com/developer-platform/products/#compute), [storage ↗︎](https://www.cloudflare.com/developer-platform/products/#storage), [web development, image optimization, video streaming ↗︎](https://www.cloudflare.com/developer-platform/products/#webdev) and [AI ↗︎](https://ai.cloudflare.com/).

It is important to note that the developer platform product offering is growing with new releases and features updates. To review a list of product documentation related to Cloudflare Developer Platform:

1. Go to [Cloudflare Docs ↗︎](https://developers.cloudflare.com).
2. Select **Product directory** in the top menu.
3. Select the **Developer platform** filter to view [product documentation for Cloudflare Developer Platform products](https://developers.cloudflare.com/directory/?product-group=Developer+platform).

## Web development

[Cloudflare Workers](https://developers.cloudflare.com/workers/) with [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) lets you build and deploy static sites and full-stack web applications at scale.

You can deploy front-end and full-stack frameworks using [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [automatic configuration](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/), or the CLI. Workers supports frameworks including [Astro](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/), [Next.js](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/), [Nuxt](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/nuxt/), [React](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/), [React Router](https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/), [SvelteKit](https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/), [Vue](https://developers.cloudflare.com/workers/framework-guides/web-apps/vue/), and [more](https://developers.cloudflare.com/workers/framework-guides/).

## Compute

**Cloudflare Workers**

As you have learned in previous sections, [Cloudflare Workers](https://developers.cloudflare.com/workers/) allow you to build and deploy serverless applications instantly across the globe. To explore what you can build with Workers, refer to [Examples](https://developers.cloudflare.com/workers/examples/) and [Tutorials](https://developers.cloudflare.com/workers/tutorials/).

**Email Routing**

[Cloudflare Email Routing](https://developers.cloudflare.com/email-service/) allows you to create custom email addresses for your domain and route incoming emails to your preferred mailbox. If you already have a website, refer to [Enable Email Routing](https://developers.cloudflare.com/email-service/get-started/route-emails/) to set up a custom email address for your site.

## Storage

Cloudflare storage offerings differ per use case.

| Use-case | Product | Ideal for |
| --- | --- | --- |
| Key-value storage | [Workers KV](https://developers.cloudflare.com/kv/) | Configuration data, service routing metadata, personalization (A/B testing) |
| Object storage / blob storage | [R2](https://developers.cloudflare.com/r2/) | User-facing web assets, images, machine learning and training datasets, analytics datasets, log and event data. |
| Accelerate a Postgres or MySQL database | [Hyperdrive](https://developers.cloudflare.com/hyperdrive/) | Connecting to an existing database in a cloud or on-premises using your existing database drivers & ORMs. |
| Global coordination & stateful serverless | [Durable Objects](https://developers.cloudflare.com/durable-objects/) | Building collaborative applications; global coordination across clients; real-time WebSocket applications; strongly consistent, transactional storage. |
| Lightweight SQL database | [D1](https://developers.cloudflare.com/d1/) | Relational data, including user profiles, product listings and orders, and/or customer data. |
| Task processing, batching and messaging | [Queues](https://developers.cloudflare.com/queues/) | Background job processing (emails, notifications, APIs), message queuing, and deferred tasks. |
| Event streaming | [K2](https://developers.cloudflare.com/k2/) | High-volume event data read by multiple independent consumers, such as alerting, archiving, and building machine learning features; replaying retained events. |
| Vector search & embeddings queries | [Vectorize](https://developers.cloudflare.com/vectorize/) | Storing [embeddings](https://developers.cloudflare.com/workers-ai/models/?tasks=Text+Embeddings) from AI models for semantic search and classification tasks. |
| Streaming ingestion | [Basin Pipelines](https://developers.cloudflare.com/basin-pipelines/) | Streaming data ingestion and processing, including clickstream analytics, telemetry/log data, and structured data for querying |
| Time-series metrics | [Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/) | Write and query high-cardinality time-series data, usage metrics, and service-level telemetry using Workers and/or SQL. |

For a detailed guide to choosing the correct storage option, refer to [Choose a data or storage product](https://developers.cloudflare.com/workers/platform/storage-options/).

## Image optimization and video streaming

[Cloudflare Stream](https://developers.cloudflare.com/stream/) and [Cloudflare Images](https://developers.cloudflare.com/images/) deliver videos and pictures to your end-users without configuring or maintaining infrastructure.

## AI

[Workers AI](https://developers.cloudflare.com/workers-ai/) allow you to build and deploy AI applications that run machine learning models powered by serverless GPUs.

## Summary

You have learned:

- More about what the Cloudflare Developer Platform offers.
- The difference between compute, storage, application development, and AI products.

## Feedback

To improve this learning path, [file an issue on GitHub ↗︎](https://github.com/cloudflare/cloudflare-docs/issues/new/choose).

## Community

Connect with the [Cloudflare Developer Platform community on Discord ↗︎](https://discord.cloudflare.com) to ask questions, share what you are building, and discuss the platform with other developers.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/learning-paths/workers/devplat/intro-to-devplat/#page","headline":"Cloudflare Developer Platform","description":"Explore Cloudflare's developer platform products.","url":"https://developers.cloudflare.com/learning-paths/workers/devplat/intro-to-devplat/","inLanguage":"en","image":"https://developers.cloudflare.com/learning-paths/workers/devplat/intro-to-devplat/og.png?v=6eefd398f63353ce","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
