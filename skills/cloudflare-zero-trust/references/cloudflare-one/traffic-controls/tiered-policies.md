---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Overview of Tiered policies in Gateway.
title: Tiered policies
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/og.png?v=2ff8f9cfbdbd34a6
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Tiered policies

Note

Only available on Enterprise plans.

Gateway tiered policies allow you to share and enforce Gateway policies across multiple Zero Trust accounts. This enables centralized policy management for organizations that manage multiple accounts.

There are two approaches for setting up tiered policies, depending on your deployment model and policy requirements:

- **[Cloudflare Organizations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/organizations/)** — Share DNS, network, HTTP, and resolver policies across accounts in a Cloudflare Organization using the dashboard.
- **[Tenant API](https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/tenant-api/)** — Manage DNS policies across parent and child accounts for Managed Service Provider (MSP) deployments.

## Traffic profiles

[Traffic profiles](https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/) are account-scoped. Gateway policies that reference profiles cannot be shared across accounts. To share a policy with equivalent conditions, replace profile references with their current expressions and review the policy before sharing.

## Organizations vs. Tenant API

| Feature | [Cloudflare Organizations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/organizations/) | [Tenant API](https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/tenant-api/) |
| --- | --- | --- |
| **Supported policy types** | DNS, Network, HTTP, Resolver | DNS only |
| **Account model** | Source / Recipient accounts | Parent / Child accounts |
| **Shareable settings** | Block pages, extended email matching | Block pages |
| **Setup** | Dashboard (self-serve) | API-only |
| **Availability** | Enterprise | Enterprise (GA) |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/#page","headline":"Tiered policies","description":"Overview of Tiered policies in Gateway.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/tiered-policies/og.png?v=2ff8f9cfbdbd34a6","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
