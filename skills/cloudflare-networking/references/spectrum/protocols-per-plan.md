---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Supported protocols for Spectrum applications by Cloudflare plan.
title: Protocols per plan
image: https://developers.cloudflare.com/spectrum/protocols-per-plan/og.png?v=f6640606cf542957
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/spectrum/llms.txt
> Use this file to discover all available pages before exploring further.

# Protocols per plan

On this table, you have information about which protocols are available per plan.

|  | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Availability | No | Paid add-on | Paid add-on | Yes |
| TCP (IP or DNS origin) | No | No | No | Paid add-on |
| TCP (Worker origin, beta) | No | One app per zone | One app per zone | Paid add-on |
| UDP (IP or DNS origin) | No | No | No | Paid add-on |
| UDP (Worker origin, beta) | No | One app per zone | One app per zone | Paid add-on |
| HTTP | No | No | No | Paid add-on |
| HTTPS | No | No | No | Paid add-on |
| Minecraft (one app allowed) | No | Yes | Yes | Yes |
| SSH (one app allowed) | No | Yes | Yes | Yes |
| RDP (one app allowed) | No | No | Yes | Yes |

On Pro and Business zones without Spectrum Enterprise, you can create one TCP and one UDP application with a [Worker origin](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/) in addition to your other plan-supported applications. Each application uses a single port. With Spectrum Enterprise, check that UDP is enabled before creating a UDP application.

The Enterprise column requires Spectrum Enterprise access, which is separate from a zone's Enterprise plan. [TLS termination](https://developers.cloudflare.com/spectrum/reference/settings-by-plan/) requires Spectrum Enterprise. Applications on Pro and Business subscriptions without Spectrum Enterprise pass TCP traffic through without terminating TLS.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/spectrum/protocols-per-plan/#page","headline":"Protocols per plan","description":"Supported protocols for Spectrum applications by Cloudflare plan.","url":"https://developers.cloudflare.com/spectrum/protocols-per-plan/","inLanguage":"en","image":"https://developers.cloudflare.com/spectrum/protocols-per-plan/og.png?v=f6640606cf542957","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
