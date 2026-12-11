---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Block or restrict Worker subrequests from other Cloudflare zones.
title: Block Worker subrequests from other zones
image: https://developers.cloudflare.com/waf/custom-rules/use-cases/block-worker-subrequests/og.png?v=5caf44ada9087388
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/waf/llms.txt
> Use this file to discover all available pages before exploring further.

# Block Worker subrequests from other zones

The [`cf.worker.upstream_zone`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.worker.upstream_zone/) field identifies the zone that spawned a [Workers subrequest](https://developers.cloudflare.com/workers/platform/limits/#subrequests). You can use this field in [custom rules](https://developers.cloudflare.com/waf/custom-rules/) to mitigate unwanted Worker traffic.

Caution

Do not use the [`CF-Worker`](https://developers.cloudflare.com/fundamentals/reference/http-headers/#cf-worker) request header in WAF rules. The header is added after rule evaluation, so it is not available when WAF rules run. Use the `cf.worker.upstream_zone` field instead, which holds the same value. The only exception is [regional hostnames](#regional-hostnames).

### Block subrequests from a specific zone

- **When incoming requests match**:

  If you are using the expression editor:
  `(cf.worker.upstream_zone eq "example.com")`
- **Then take action**: *Block*

### Block all Worker subrequests except from your own zone

- **When incoming requests match**:

  If you are using the expression editor:
  `(not cf.worker.upstream_zone in {"" "your-zone.com"})`
- **Then take action**: *Block*

The empty string matches requests that did not come from a Worker, so this expression only blocks subrequests from other zones. Direct visitor traffic is not affected.

### Regional hostnames

When a Worker on another zone sends a subrequest to a [regional hostname](https://developers.cloudflare.com/data-localization/regional-services/regional-hostnames/), Cloudflare routes the subrequest to the hostname's region. The request is then processed in that region as a new request from a Cloudflare IP address, and `cf.worker.upstream_zone` is empty. Rules that only check `cf.worker.upstream_zone` do not match these subrequests.

On this path, the `CF-Worker` request header is available when WAF rules run, and Cloudflare sets it to the zone of the Worker that sent the subrequest, replacing any value set by the Worker. To block Worker subrequests from other zones on regional hostnames too, check the header only when `cf.worker.upstream_zone` is empty:

- **When incoming requests match**:

  If you are using the expression editor:
  `(cf.worker.upstream_zone ne "" and not cf.worker.upstream_zone in {"your-zone.com"}) or (cf.worker.upstream_zone eq "" and len(http.request.headers["cf-worker"]) > 0 and not any(http.request.headers["cf-worker"][*] in {"your-zone.com"}))`
- **Then take action**: *Block*

Snippets subrequests do not carry the `CF-Worker` header, so this expression does not match Snippets subrequests from other zones to regional hostnames.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/waf/custom-rules/use-cases/block-worker-subrequests/#page","headline":"Block Worker subrequests from other zones","description":"Block or restrict Worker subrequests from other Cloudflare zones.","url":"https://developers.cloudflare.com/waf/custom-rules/use-cases/block-worker-subrequests/","inLanguage":"en","image":"https://developers.cloudflare.com/waf/custom-rules/use-cases/block-worker-subrequests/og.png?v=5caf44ada9087388","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
