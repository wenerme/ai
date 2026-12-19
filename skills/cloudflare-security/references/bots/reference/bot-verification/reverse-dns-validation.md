---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Verify bot identity by matching the reverse DNS records of request IP addresses against domains the bot operator controls.
title: Reverse DNS validation
image: https://developers.cloudflare.com/bots/reference/bot-verification/reverse-dns-validation/og.png?v=258f9f0b52339dd9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/bots/llms.txt
> Use this file to discover all available pages before exploring further.

# Reverse DNS validation

Reverse DNS validation identifies a bot by the reverse DNS (PTR) records of the IP addresses it sends requests from, together with its user agent. It is only used to verify [verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/).

You provide one or more domain suffixes, and the PTR records of the IP addresses your bot sends traffic from must resolve to one of them.

If you can publish a list of your bot's IP addresses instead, refer to [IP list validation](https://developers.cloudflare.com/bots/reference/bot-verification/ip-validation/).

## Requirements

To verify a bot using reverse DNS, provide one or more domain suffixes, for example `crawl.example.com`. Also provide the user agents your bot sends and user-agent patterns that match them. The user-agent patterns you provide must be distinct.

### Domain suffix

- The suffix must be a domain you own and control, ideally the same domain as your bot documentation.
- Cloudflare does not accept suffixes that belong to a cloud or hosting provider, such as default PTR names the provider assigns, because you do not control who else receives them.
- Suffixes match whole DNS labels: `crawl1.example.com` matches the suffix `example.com`, but `badexample.com` does not. Use the most specific suffix that covers all the hostnames your bot uses.

### DNS records

- Every IP address your bot uses, both IPv4 and IPv6, must have a PTR record under one of your suffixes.
- PTR hostnames should be forward-confirmed: the A or AAAA record of the hostname resolves back to the same IP address. The submission form assumes forward-confirmed reverse DNS by default. Only turn off **Forward-confirmed reverse DNS** if your records are not forward-confirmed.
- Keep your PTR records in place. If an address stops resolving to your suffix, requests from it are no longer verified.

## Check your records

You can check an address with standard DNS tools, such as `dig`, before you submit.

To check the reverse lookup, run the following command. It should return a hostname under your suffix.

```sh
dig -x 203.0.113.10 +short
```

```txt
crawl-203-0-113-10.crawl.example.com.
```

To check the forward lookup, run the following command. It should return the same IP address.

```sh
dig crawl-203-0-113-10.crawl.example.com A +short
```

```txt
203.0.113.10
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/bots/reference/bot-verification/reverse-dns-validation/#page","headline":"Reverse DNS validation","description":"Verify bot identity by matching the reverse DNS records of request IP addresses against domains the bot operator controls.","url":"https://developers.cloudflare.com/bots/reference/bot-verification/reverse-dns-validation/","inLanguage":"en","image":"https://developers.cloudflare.com/bots/reference/bot-verification/reverse-dns-validation/og.png?v=258f9f0b52339dd9","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
