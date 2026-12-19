---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Signal search engine crawlers when content changes with IndexNow.
title: Crawler Hints
image: https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/og.png?v=98305fec29e386f2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cache/llms.txt
> Use this file to discover all available pages before exploring further.

# Crawler Hints

Crawler Hints uses Cloudflare cache signals to tell search engines when your content has likely changed, so they crawl your site at the right time instead of guessing.

## Background

Search engines and similar services operate massive networks of bots that crawl the Internet to identify the content most relevant to a user query. Content on the web is always changing though, and search engine crawlers must continually wander the Internet and guess how frequently they should check a site for content updates.

Crawler Hints supports [IndexNow ↗︎](https://www.indexnow.org/), a protocol that lets websites tell search engines when content is created, updated, or deleted. Cloudflare treats a visitor request that is a cache [`MISS`](https://developers.cloudflare.com/cache/concepts/cache-responses/#miss), with a `200` response from your origin, as a sign that the content likely changed. Cloudflare then sends the URL to IndexNow.

## Benefits

Crawler Hints help search engines and other bot-powered services serve the freshest version of your content, which can improve search rankings.

Crawler Hints also reduces unnecessary crawl traffic to your origin, lowering resource consumption and improving site performance.

## Availability

|  | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Availability | Yes | Yes | Yes | Yes |

## Enable Crawler Hints

1. In the Cloudflare dashboard, go to the **Configuration** page. [Go to **Configuration** ↗](https://dash.cloudflare.com/?to=/:account/:zone/caching/configuration)
2. Enable **Crawler Hints**.

After you enable Crawler Hints, Cloudflare sends a URL to IndexNow each time a request for it meets the [conditions for a hint](#conditions-for-a-hint).

## Conditions for a hint

Cloudflare sends a URL to IndexNow only when the request meets all of these conditions:

- A visitor sent the request, and no Worker runs on it.
- The URL has no query string.
- The [`cf-cache-status`](https://developers.cloudflare.com/cache/concepts/cache-responses/) response header is `MISS`.
- Your origin returns the `200` status code.
- The response has no `X-Robots-Tag` header with the value `noindex` or `none`.

If a [Worker route](https://developers.cloudflare.com/workers/configuration/routing/routes/) matches the URL, Cloudflare does not send a hint. This is also true when the Worker passes the request to your origin and the response shows `cf-cache-status: MISS`. Requests that a Worker sends with `fetch()` also do not send hints, because a Worker can fetch URLs on any site.

Cloudflare treats any query string as a reason to skip the request. For example, `https://example.com/blog/post` can send a hint, but `https://example.com/blog/post?ref=home` cannot.

Crawler Hints does not check the content type of the response. For example, images and PDF files can also send hints.

## What to expect

- HTML pages do not send hints with the default cache configuration. Cloudflare does not [cache HTML by default](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/), so HTML responses show [`DYNAMIC`](https://developers.cloudflare.com/cache/concepts/cache-responses/#dynamic). To send hints for HTML pages, use a [Cache Rule](https://developers.cloudflare.com/cache/how-to/cache-rules/settings/#eligible-for-cache-settings) to make them eligible for cache.
- Only `MISS` sends a hint. Other cache statuses, such as `HIT`, `EXPIRED`, `REVALIDATED`, `UPDATING`, `STALE`, `BYPASS`, and `DYNAMIC`, do not send hints.
- An expired cached copy does not send a hint. When the cached copy of a URL expires, the next request shows [`EXPIRED`](https://developers.cloudflare.com/cache/concepts/cache-responses/#expired), [`REVALIDATED`](https://developers.cloudflare.com/cache/concepts/cache-responses/#revalidated), or [`UPDATING`](https://developers.cloudflare.com/cache/concepts/cache-responses/#updating), not `MISS`.
- A purge can send a hint. After you [purge a URL](https://developers.cloudflare.com/cache/how-to/purge-cache/), the next request for it is a `MISS` and can send a hint. With [Tiered Cache](https://developers.cloudflare.com/cache/how-to/tiered-cache/), that request can show `EXPIRED` instead, which does not send a hint.
- Hints depend on visitor traffic. Cloudflare does not check your site for changes. If nobody requests a URL, Cloudflare does not send it.
- A hint does not prove that the content changed. A `MISS` only means that the Cloudflare data center did not have the URL in its cache.
- Cloudflare does not report deleted or moved pages, because it only sends URLs that return `200`. To report these pages, submit them to IndexNow yourself.
- Search engines decide what to crawl. IndexNow shares each URL with all participating search engines, and each one decides whether to crawl and index it. Refer to the [IndexNow FAQ ↗︎](https://www.indexnow.org/faq).

## Data sent to IndexNow

For each URL, Cloudflare sends the scheme, the hostname, and the path. It does not send the query string.

Cloudflare submits the URLs with its own IndexNow key. You do not need to add an IndexNow key file to your site.

## Exclude a page from Crawler Hints

Crawler Hints is a global setting for your entire website. To stop Cloudflare from sending hints for a page, add the `X-Robots-Tag: noindex` header to its response. You can add the header in one of these ways:

- Send the header from your origin server.
- Create a [Response Header Transform Rule](https://developers.cloudflare.com/rules/transform/response-header-modification/) that adds the header.

Cloudflare looks for `noindex` or `none` as a separate value in any letter case, for example `X-Robots-Tag: noindex, nofollow`. A value that names a crawler, such as `X-Robots-Tag: bingbot: noindex`, does not stop the hint.

A `<meta name="robots" content="noindex" />` tag in the HTML does not stop the hint, because Crawler Hints does not read the response body. Crawler Hints also does not read your `robots.txt` file. Search engines read the tag and `robots.txt` when they crawl the page.

## Check if a URL can send a hint

1. Make sure that no Worker route matches the URL and that the URL has no query string.
2. [Purge the URL](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/) from the cache.
3. Request the URL and show the response headers:

   ```sh
   curl --silent --output /dev/null --dump-header - https://example.com/blog/post
   ```

4. Make sure that the response has the `200` status code and `cf-cache-status: MISS`, and no `x-robots-tag` header with `noindex` or `none`.

If the response shows a different status code or cache status, Cloudflare does not send a hint for that request.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/#page","headline":"Crawler Hints","description":"Signal search engine crawlers when content changes with IndexNow.","url":"https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/","inLanguage":"en","image":"https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/og.png?v=98305fec29e386f2","dateModified":"2026-12-19","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
