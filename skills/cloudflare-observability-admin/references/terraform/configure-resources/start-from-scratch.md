---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Build your Cloudflare configuration in Terraform, from a first DNS record to Load Balancing and Page Rules.
title: Start from scratch
image: https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/og.png?v=792d6ff7cdb8db3f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Start from scratch

If you have not configured Cloudflare yet, you can build your configuration in Terraform from the start. These tutorials set up a new zone, `example.com`. Start with tutorial 1, which creates the DNS record and the shared files that the other tutorials use. Each product gets its own folder, so you can plan and apply its changes separately.

Before you start, complete [Get started](https://developers.cloudflare.com/terraform/get-started/). Each tutorial lists the API token permissions and any other prerequisites it needs.

Note

Terraform code snippets in these tutorials refer to the v5 provider only.

## Steps

1. [Initialize Terraform](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/): create a DNS record that points `www.example.com` to a web server.
2. [Configure HTTPS settings](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/configure-https-settings/): turn on TLS 1.3 and Automatic HTTPS Rewrites, and set the SSL mode to Full (strict).
3. [Improve performance](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/use-load-balancing/): add a second web server, and use Load Balancing to spread traffic between both servers.
4. [Add exceptions with Page Rules](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/add-page-rules/): raise the security level for one URL, and redirect an old URL.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/#page","headline":"Start from scratch","description":"Build your Cloudflare configuration in Terraform, from a first DNS record to Load Balancing and Page Rules.","url":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/og.png?v=792d6ff7cdb8db3f","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
