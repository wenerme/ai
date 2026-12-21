---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn about the APIs used within Pages Functions.
title: API reference
image: https://developers.cloudflare.com/pages/functions/api-reference/og.png?v=dc8d853508ea0d75
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# API reference

The following methods can be used to configure your Pages Function.

## Methods

### `onRequests`

The `onRequest` method is called unless a more specific `onRequestVerb` method is exported. For example, if both `onRequest` and `onRequestGet` are exported, only `onRequestGet` is called for `GET` requests. Each method receives a `context` ([`EventContext`](#eventcontext)) parameter.

- `onRequest(context)` `Response | Promise<Response>`
  - Invoked on all requests regardless of HTTP method, as long as no method-specific handler (such as one of the methods below) is exported.
- `onRequestGet(context)` `Response | Promise<Response>`
  - Invoked on all `GET` requests.
- `onRequestPost(context)` `Response | Promise<Response>`
  - Invoked on all `POST` requests.
- `onRequestPatch(context)` `Response | Promise<Response>`
  - Invoked on all `PATCH` requests.
- `onRequestPut(context)` `Response | Promise<Response>`
  - Invoked on all `PUT` requests.
- `onRequestDelete(context)` `Response | Promise<Response>`
  - Invoked on all `DELETE` requests.
- `onRequestHead(context)` `Response | Promise<Response>`
  - Invoked on all `HEAD` requests.
- `onRequestOptions(context)` `Response | Promise<Response>`
  - Invoked on all `OPTIONS` requests.

HEAD requests

A method-specific handler runs only for its own method. A `HEAD` request does not invoke `onRequestGet`. If you export neither `onRequestHead` nor `onRequest`, the request falls back to [static assets](https://developers.cloudflare.com/pages/configuration/serving-pages/). Pages returns the asset at that path if one exists. Otherwise, it returns your `404.html` with a `404` status, or your root `index.html` if your project has no top-level `404.html`.

To answer `HEAD` requests, export `onRequestHead` or `onRequest`. `onRequest` is invoked for every method that has no method-specific handler.

### `env.ASSETS.fetch()`

The `env.ASSETS.fetch()` function allows you to fetch a static asset from your Pages project.

You can pass a [Request object](https://developers.cloudflare.com/workers/runtime-apis/request/), URL string, or URL object to `env.ASSETS.fetch()`. The URL must be to the pretty path, not directly to the asset. For example, if you had the path `/users/index.html`, request `/users/` instead of `/users/index.html`. This method call runs the header and redirect rules, modifying the response that is returned.

## Types

### `EventContext`

The following are the properties on the `context` object passed to `onRequest` methods:

- `request` `Request`

  The incoming [`Request`](https://developers.cloudflare.com/workers/runtime-apis/request/).
- `functionPath` `string`

  The path of the request.
- `waitUntil(promise: Promise<any>)` `void`

  Refer to [`waitUntil` documentation](https://developers.cloudflare.com/workers/runtime-apis/context/#waituntil) for more information.
- `passThroughOnException()` `void`

  Refer to [`passThroughOnException` documentation](https://developers.cloudflare.com/workers/runtime-apis/context/#passthroughonexception) for more information. Note that this does not work on an [advanced mode project](https://developers.cloudflare.com/pages/functions/advanced-mode/).
- `next(input?: Request | string, init?: RequestInit)` `Promise<Response>`

  Passes the request through to the next Function or to the asset server if no other Function is available.
- `env` `EnvWithFetch`

  Refer to [`EnvWithFetch`](#envwithfetch).
- `params` `Params<P>`

  Holds the values from [dynamic routing](https://developers.cloudflare.com/pages/functions/routing/#dynamic-routes).

  In the following example, you have a dynamic path that is `functions/users/[user].js`. When you visit the site on `/users/nevi`, the `params` object looks like:

  ```json
  {
  	"user": "nevi"
  }
  ```

  This allows you to fetch the dynamic value from the path:

  ```js
  export function onRequest(context) {
  	return new Response(`Hello ${context.params.user}`);
  }
  ```

  Which returns `"Hello nevi"`.
- `data` `Data`

### `EnvWithFetch`

Holds the environment variables, secrets, and bindings for a Function. This also holds the `ASSETS` binding, which is how you can fall back to the asset-serving behavior.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/functions/api-reference/#page","headline":"API reference","description":"Learn about the APIs used within Pages Functions.","url":"https://developers.cloudflare.com/pages/functions/api-reference/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/functions/api-reference/og.png?v=dc8d853508ea0d75","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
