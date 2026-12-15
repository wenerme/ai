---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Find and fix the issues that stop AI agents from discovering, reading, and using your site.
title: Diagnostics
image: https://developers.cloudflare.com/agent-readiness/features/diagnostics/og.png?v=3abd90dc527f9818
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/agent-readiness/llms.txt
> Use this file to discover all available pages before exploring further.

# Diagnostics

Diagnostics helps you optimize your site for AI agents. It finds the issues that stop agents from discovering, reading, and using your site, and tells you how to fix each one. Results are shown only to the owner of the domain and are not published.

To find these issues, Diagnostics checks your homepage and a sample of your pages. It finds pages through your sitemaps and by following links from your homepage. When it checks a sample of pages, it follows your `robots.txt` rules and sends one request at a time.

## Which websites are scanned

Diagnostics only scans hostnames of an active zone in a Cloudflare account. The customer must be authorized to access that zone. Diagnostics only sends requests to the scanned hostname and, for a site that uses both, its apex or `www` host. It does not follow redirects to other hosts.

Your apex and `www` hosts count as one site. If both serve your homepage, Diagnostics scans the apex. If one redirects to the other, Diagnostics scans the host that serves the homepage.

## How Diagnostics respects your site

When Diagnostics checks a sample of your pages, it follows your `robots.txt` file. It uses the rules in a group for the `Cloudflare-AgentReadiness` user agent if one exists, or the `*` group otherwise. For example, to keep Diagnostics out of a section of your site:

```txt
User-agent: Cloudflare-AgentReadiness
Disallow: /private/
```

It also:

- Waits at least the `Crawl-delay` in your `robots.txt`, if set
- Does not fetch pages that are only reachable through `nofollow` links
- Stops immediately on a `429` response or [error 1015](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/)
- Stops if `robots.txt` returns a server error or cannot be reached
- Stops if most early requests are blocked or challenged
- Stops after repeated server errors or timeouts
- Waits longer between requests after each failure

## Identify Diagnostics requests

Diagnostics requests use the following `User-Agent`:

```txt
Mozilla/5.0 (compatible; Cloudflare-AgentReadiness/1.0)
```

Requests are signed using [Web Bot Auth](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/).

Note

The WebMCP check loads the homepage in a headless browser through [Browser Run](https://developers.cloudflare.com/browser-run/). That navigation is not signed with the Diagnostics key and uses the Browser Run [automatic request headers](https://developers.cloudflare.com/browser-run/reference/automatic-request-headers/).

## Requests you may notice

Some checks send requests that look unusual in your logs. They test how your site responds:

| Request | Purpose |
| --- | --- |
| A path such as `/agent-readiness-<RANDOM_ID>` | Confirms that a missing page returns a real `404` |
| `http://` versions of your homepage and a few pages | Confirms that plain HTTP redirects to HTTPS |
| The apex or `www` version of a page | Confirms that both hosts lead to the same site |
| A page with or without a trailing slash | Confirms that both forms lead to the same page |
| A page with `?utm_source=agent-readiness` | Confirms that tracking parameters do not create new pages |
| A page with `Accept: text/markdown` | Tests Markdown content negotiation |
| MCP `initialize` and `tools/list`, if you advertise MCP | Reads advertised MCP capabilities |
| A `HEAD` request to the homepage, with a `GET` fallback | Confirms that the site is reachable |

Diagnostics reads advertised MCP capabilities but never invokes the tools it discovers. DNS for AI discovery checks use DNS over HTTPS (DoH) resolvers, not requests to your website.

## What Diagnostics does not do

Diagnostics does not send credentials to your website or try to access pages that require authentication. It does not test for security vulnerabilities or perform transactions.

## Questions or unexpected traffic

To identify Diagnostics traffic, match the `User-Agent` and verify its Web Bot Auth signature. If you have questions or see unexpected Diagnostics traffic, [contact Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/agent-readiness/features/diagnostics/#page","headline":"Diagnostics","description":"Find and fix the issues that stop AI agents from discovering, reading, and using your site.","url":"https://developers.cloudflare.com/agent-readiness/features/diagnostics/","inLanguage":"en","image":"https://developers.cloudflare.com/agent-readiness/features/diagnostics/og.png?v=3abd90dc527f9818","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
