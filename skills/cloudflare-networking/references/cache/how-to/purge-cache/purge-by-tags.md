---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add cache tags at your origin, in Cache Response Rules, or in a Worker. Learn which limits apply when you purge cached resources by tag.
title: Purge cache by cache-tags
image: https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-tags/og.png?v=0e3d2cdb4dee35f6
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cache/llms.txt
> Use this file to discover all available pages before exploring further.

# Purge cache by cache-tags

Use a cache tag to purge related resources together. For example, tag a blog post and its images with `post-42` to purge them in one request.

## General workflow for cache-tags

1. [Proxy your traffic](https://developers.cloudflare.com/dns/proxy-status/) through Cloudflare.
2. Add tags to your content with a `Cache-Tag` response header, a Cache Response Rule, or a Worker.
3. Cloudflare associates the [final list of tags](#cache-tag-limits) with the resource when it caches the response.
4. Purge by tag in the [dashboard](#purge-using-cache-tags) or with the [API](https://developers.cloudflare.com/api/resources/cache/methods/purge/).
5. Cloudflare removes the cached resources that match the tag.

Caution

After a purge, a [cache miss](https://developers.cloudflare.com/cache/concepts/cache-responses/#miss) can increase latency because Cloudflare must fetch the resource again.

## Add Cache-Tag HTTP response headers

To tag a response at your origin, send one or more `Cache-Tag` headers. Separate tags with commas. For example, `Cache-Tag: blog,post-42` associates the response with both `blog` and `post-42`.

Cloudflare removes the `Cache-Tag` header before it sends the response to a visitor or a [Worker](https://developers.cloudflare.com/workers/).

## A few things to remember

- Use printable ASCII characters without spaces. Use commas only to separate tags.
- Tags are case-insensitive. For example, `Tag1` and `tag1` match the same purge request.
- Cloudflare ignores spaces around tags and repeated or trailing commas. For example, `blog,,, post-42,` and `blog,post-42` specify the same tags.

## Cache tag limits

The limit is 1,000 tags per cached resource. Extra tags do not stop Cloudflare from caching the response, but a purge by an extra tag can fail to remove it.

Use 1 to 1,024 bytes per tag unless a lower limit applies. Each ASCII character uses one byte. Cloudflare ignores empty tags and tags over 1,024 bytes in origin responses.

| Tag source | Limits |
| --- | --- |
| Origin `Cache-Tag` headers | All response headers together must fit within the [128 KB response header limit](https://developers.cloudflare.com/fundamentals/reference/connection-limits/#response-limits). Commas and spaces count toward that total. |
| [Cache Response Rules](https://developers.cloudflare.com/cache/how-to/cache-response-rules/settings/#action-set_cache_tags) | Each action accepts up to 25 static tags of 1 to 100 bytes each. Tags from expressions can contain up to 1,024 bytes each. |
| [Workers `fetch()`](https://developers.cloudflare.com/workers/runtime-apis/request/#the-cf-property-requestinitcfproperties) with `cf.cacheTags` | By default, the Worker can add up to 1,024 bytes in total, including one comma between tags. Origin tags do not count toward this limit. |

Cache Response Rules can add, remove, or replace origin tags. Count the tags after all matching rules run and Cloudflare removes duplicates. To reduce the size of the incoming response headers, remove tags at the origin. Rules run after Cloudflare receives those headers.

If a Worker supplies tags through `cf.cacheTags`, Cloudflare ignores tag changes from Cache Response Rules. Cloudflare ignores `cf.cacheTags` when the Worker fetches a hostname on another Cloudflare zone. The origin and Worker share the 1,000-tag limit, and origin tags count first. Duplicate entries can count more than once.

To apply tag changes on the next request, [purge the affected content](https://developers.cloudflare.com/cache/how-to/purge-cache/) (hard purge). You can use any purge method that matches the cached content, such as purging by an existing tag.

[Invalidation](https://developers.cloudflare.com/cache/guides/invalidate-cache/#choose-between-purge-and-invalidation) (soft purge) marks the content as stale. If your origin returns `304 Not Modified` during revalidation, Cloudflare can keep the previous tags.

The [purge API](https://developers.cloudflare.com/api/resources/cache/methods/purge/) accepts up to 100 tags per request by default. Each tag can contain up to 1,024 bytes.

## Purge using cache-tags

1. In the Cloudflare dashboard, go to the **Configuration** page. [Go to **Configuration** ↗](https://dash.cloudflare.com/?to=/:account/:zone/caching/configuration)
2. Under **Purge Cache**, select **Custom Purge**. The **Custom Purge** window appears.
3. Under **Purge by**, select **Tag**.
4. In the text box, enter your tags to use to purge the cached resources. To purge multiple cache-tagged resources, separate each tag with a comma or have one tag per line. You can purge up to 100 tags at a time.
5. Select **Purge**.

For information on rate limits, refer to the [Availability and limits](https://developers.cloudflare.com/cache/how-to/purge-cache/#availability-and-limits) section.

## Resulting cache status

Purging by tag deletes the resource, resulting in the `CF-Cache-Status` header being set to [`MISS`](https://developers.cloudflare.com/cache/concepts/cache-responses/#miss) for subsequent requests.

If [Tiered Cache](https://developers.cloudflare.com/cache/how-to/tiered-cache/) is used, purging by tag may return `EXPIRED`, as the lower tier tries to revalidate with the upper tier to reduce load on the latter. Depending on whether the upper tier has the resource or not, and whether the end user is reaching the lower tier or the upper tier, `EXPIRED` or `MISS` are returned.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-tags/#page","headline":"Purge cache by cache-tags","description":"Add cache tags at your origin, in Cache Response Rules, or in a Worker. Learn which limits apply when you purge cached resources by tag.","url":"https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-tags/","inLanguage":"en","image":"https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-tags/og.png?v=0e3d2cdb4dee35f6","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
