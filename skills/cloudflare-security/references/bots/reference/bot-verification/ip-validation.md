---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Verify bot identity by matching request IP addresses against a published IP list.
title: IP list validation
image: https://developers.cloudflare.com/bots/reference/bot-verification/ip-validation/og.png?v=54b98e4f56c2a6cb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/bots/llms.txt
> Use this file to discover all available pages before exploring further.

# IP list validation

IP list validation identifies a bot by the IP addresses it sends requests from, together with its user agent. It is only used to verify [verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/).

You host a public list of the IP addresses or ranges your bot uses (for example, [Googlebot's list ↗︎](https://developers.google.com/static/search/apis/ipranges/googlebot.json)).

If your IP addresses have reverse DNS records under your own domain, you can use [reverse DNS validation](https://developers.cloudflare.com/bots/reference/bot-verification/reverse-dns-validation/) instead.

## Requirements

To verify a bot using an IP list, provide the URL of a public list of the IP addresses or CIDR ranges your bot uses, in plain-text, `JSON`, or `CSV` format. Also provide the user agents your bot sends and user-agent patterns that match them. The user-agent patterns you provide must be distinct.

Your IP list URL must:

- Be hosted on a domain you own. Shared hosting domains where anyone can create a site do not count.
- Use HTTPS with a valid, publicly trusted certificate.
- Be reachable without a login, challenge, CAPTCHA, or WAF, geographic, or IP-based blocking. If the list is hosted on a Cloudflare zone, exclude its URL from challenges and [Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/).
- Contain at least one IP address or range, and only addresses used by this bot. Do not include example addresses or other text that looks like an IP address.
- Stay available at a stable URL after approval. If the URL stops working, your bot may lose its verified status.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/bots/reference/bot-verification/ip-validation/#page","headline":"IP list validation","description":"Verify bot identity by matching request IP addresses against a published IP list.","url":"https://developers.cloudflare.com/bots/reference/bot-verification/ip-validation/","inLanguage":"en","image":"https://developers.cloudflare.com/bots/reference/bot-verification/ip-validation/og.png?v=54b98e4f56c2a6cb","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
