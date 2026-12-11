---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Protect your OHTTP deployment from abusive traffic.
title: Authentication
image: https://developers.cloudflare.com/ohttp-gateway/reference/authentication/og.png?v=cd9399307481c531
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ohttp-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Authentication

To protect your OHTTP deployment from abusive traffic, you may want to consider requiring clients to authenticate to your (non-Cloudflare-managed) relay, and/or your relay to authenticate to your gateway.

**Client-to-Relay Authentication**

Client-to-relay authentication protects against unauthorized clients sending spam through your relay to your gateway. To preserve client unlinkability, you should avoid using stable client identifiers to authenticate clients.

We recommend [Privacy Pass](https://developers.cloudflare.com/privacy-pass/) for client-to-relay authentication. Privacy Pass enables rate-limiting and access revocation without revealing client identity. See our docs on [Authentication](https://developers.cloudflare.com/privacy-proxy/concepts/authentication/) for more details.

**Relay-to-Gateway Authentication**

Relay-to-gateway authentication ensures that your Gateway only accepts requests forwarded by trusted relays.

You can use Cloudflare Access to protect your Gateway from abuse. We recommend using [Cloudflare Access selectors ↗︎](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#selectors) suitable for programmatic access, such as [service tokens ↗︎](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/#authorize-service-tokens-by-tag), [mTLS ↗︎](https://developers.cloudflare.com/learning-paths/mtls/mtls-cloudflare-access/) or other [Service Auth ↗︎](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#service-auth) methods.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ohttp-gateway/reference/authentication/#page","headline":"Authentication","description":"Protect your OHTTP deployment from abusive traffic.","url":"https://developers.cloudflare.com/ohttp-gateway/reference/authentication/","inLanguage":"en","image":"https://developers.cloudflare.com/ohttp-gateway/reference/authentication/og.png?v=cd9399307481c531","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
