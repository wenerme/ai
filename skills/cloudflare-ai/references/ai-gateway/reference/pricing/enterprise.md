---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Custom volume discounts, invoiced billing with no fees, and higher rate limits for AI Gateway on Enterprise plans.
title: Enterprise and volume pricing
image: https://developers.cloudflare.com/ai-gateway/reference/pricing/enterprise/og.png?v=78ae1f2e6a10f223
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Enterprise and volume pricing

AI Gateway supports custom commercial agreements for high-volume workloads and Enterprise accounts. Enterprise plans offer volume discounts on token spend, invoiced billing with no fees, and higher [Unified Billing](https://developers.cloudflare.com/ai-gateway/features/unified-billing/) rate limits.

For standard self-serve pricing, refer to [Pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/).

## Volume discounts

Custom volume discounts are available for committed inference spend through [Unified Billing](https://developers.cloudflare.com/ai-gateway/features/unified-billing/) and [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/).

Discounted token rates apply across supported third-party providers listed in the [model catalog](https://developers.cloudflare.com/ai/models/), as well as Workers AI inference billed alongside third-party model spend. All inference rates and discount terms are defined in your Enterprise agreement.

## Invoiced billing

Self-serve Unified Billing requires purchasing prepaid credits with a non-prepaid credit or debit card, with a 5% fee applied to credit purchases.

Enterprise accounts can pay by invoice instead of purchasing credits with a card, and Cloudflare waives the 5% fee. Billing structure, payment methods, and payment terms are established in your Cloudflare contract.

## Higher rate limits

Standard Unified Billing accounts have a default limit of 200 requests per 60 seconds across all gateways in an account. For full limit details, refer to [Limits](https://developers.cloudflare.com/ai-gateway/reference/limits/).

Enterprise accounts can configure higher custom Unified Billing rate limits tailored to production traffic volume.

## Standard and Enterprise comparison

The following table compares standard self-serve Unified Billing and Enterprise agreements:

| Capability | Standard (self-serve) | Enterprise |
| --- | --- | --- |
| Inference rates | Provider list price | Custom volume discounts on third-party models and Workers AI |
| Payment method | Credit or debit card (prepaid credits) | Invoiced billing (contract terms) |
| Purchase fee | 5% on credit purchases | Waived |
| Unified Billing rate limit | 200 requests per 60 seconds per account | Custom higher limits |

## Request Enterprise pricing

To discuss volume discounts, invoiced billing, or higher rate limits, contact your Cloudflare account team or reach out to Cloudflare Sales.

[Contact Sales](https://www.cloudflare.com/plans/enterprise/contact/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-gateway/reference/pricing/enterprise/#page","headline":"Enterprise and volume pricing","description":"Custom volume discounts, invoiced billing with no fees, and higher rate limits for AI Gateway on Enterprise plans.","url":"https://developers.cloudflare.com/ai-gateway/reference/pricing/enterprise/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-gateway/reference/pricing/enterprise/og.png?v=78ae1f2e6a10f223","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
