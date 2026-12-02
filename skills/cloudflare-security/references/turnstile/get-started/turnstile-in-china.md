---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up Turnstile for visitors in Mainland China with regional challenge and token validation endpoints.
title: Turnstile in China
image: https://developers.cloudflare.com/turnstile/get-started/turnstile-in-china/og.png?v=2e87d860159fcda5
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/turnstile/llms.txt
> Use this file to discover all available pages before exploring further.

# Turnstile in China

Turnstile in China serves challenges and validates tokens through endpoints within China. For China domain widgets, send [**Siteverify requests**](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/#siteverify-api-overview) from a backend with a source IP address in Mainland China. Cross-border token validation from outside Mainland China is not supported.

For Cloudflare customers on the China Network, China-native challenge pages require no configuration changes.

Turnstile in China is included in the [**Turnstile Enterprise entitlement**](https://developers.cloudflare.com/turnstile/plans/). To get Turnstile Enterprise, contact your account team.

## Widget region

Select **China** when creating a widget for visitors in Mainland China. You cannot change a widget's region after creation. You can create a widget using the [Cloudflare dashboard](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/), [API](https://developers.cloudflare.com/turnstile/get-started/widget-management/api/), or [Terraform](https://developers.cloudflare.com/turnstile/get-started/widget-management/terraform/).

## Client-side rendering

Load the China-hosted Turnstile script for a China domain widget:

```html
<script
	src="https://challenges.cloudflare-cn.com/turnstile/v0/api.js"
	async
	defer
></script>
```

Refer to [Embed the widget](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/) for rendering methods and examples.

## Server-side validation

Send the token to the China Siteverify endpoint from a backend with a Mainland China source IP address:

*China Siteverify endpointshell*

```shell
POST https://challenges.cloudflare-cn.com/turnstile/v0/siteverify
```

Refer to [Validate the token](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) for request parameters and server-side examples.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/turnstile/get-started/turnstile-in-china/#page","headline":"Turnstile in China","description":"Set up Turnstile for visitors in Mainland China with regional challenge and token validation endpoints.","url":"https://developers.cloudflare.com/turnstile/get-started/turnstile-in-china/","inLanguage":"en","image":"https://developers.cloudflare.com/turnstile/get-started/turnstile-in-china/og.png?v=2e87d860159fcda5","dateModified":"2026-12-01","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
