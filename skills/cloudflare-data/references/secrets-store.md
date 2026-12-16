---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use Secrets Store to encrypt and store sensitive information as secrets that are securely reusable across your Cloudflare account.
title: Cloudflare Secrets Store
image: https://developers.cloudflare.com/secrets-store/og.png?v=7894bf7299b1cb0c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/secrets-store/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloudflare Secrets Store

Encrypt and store sensitive information as secrets that are securely reusable across your account.

Available in open beta

Cloudflare Secrets Store is a secure, centralized location in which account-level secrets are stored and managed. The secrets are securely encrypted and stored across all [Cloudflare data centers ↗︎](https://www.cloudflare.com/network/).

Secrets Store is currently compatible with [Cloudflare Workers](https://developers.cloudflare.com/secrets-store/integrations/workers/) and [AI Gateway](https://developers.cloudflare.com/ai-gateway/configuration/bring-your-own-keys/). Integrations with other products will be added in the future.

Avoid static secrets for OIDC-capable providers

Use Secrets Store for static secrets (such as third-party API keys or webhook signing secrets) that need to be shared across your account. If your Worker calls AWS, Google Cloud, Anthropic, OpenAI, or any other OpenID Connect (OIDC) workload identity provider, use [Workers Federated credentials (OIDC)](https://developers.cloudflare.com/workers/configuration/federated-credentials/) to authenticate with short-lived, non-extractable credentials instead of storing static keys.

China availability

Secrets Store is unavailable in the [Cloudflare China Network](https://developers.cloudflare.com/china-network/), operated by Cloudflare's partner JD Cloud.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/secrets-store/#page","headline":"Cloudflare Secrets Store","description":"Use Secrets Store to encrypt and store sensitive information as secrets that are securely reusable across your Cloudflare account.","url":"https://developers.cloudflare.com/secrets-store/","inLanguage":"en","image":"https://developers.cloudflare.com/secrets-store/og.png?v=7894bf7299b1cb0c","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
