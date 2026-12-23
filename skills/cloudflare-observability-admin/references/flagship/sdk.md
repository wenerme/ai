---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use the official Flagship OpenFeature SDKs to evaluate feature flags from Workers, Node.js, browsers, Python, Go, and Rust applications.
title: OpenFeature SDK
image: https://developers.cloudflare.com/flagship/sdk/og.png?v=e2162f8929b4958f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/flagship/llms.txt
> Use this file to discover all available pages before exploring further.

# OpenFeature SDK

Evaluate Flagship feature flags using OpenFeature.

[OpenFeature ↗︎](https://openfeature.dev/) is the CNCF standard for feature flag interfaces. It provides a vendor-neutral API so you can switch between flag providers without changing evaluation code.

Flagship provides official OpenFeature-compatible SDKs for TypeScript, Python, Go, and Rust. The source code is available on [GitHub ↗︎](https://github.com/cloudflare/flagship).

| SDK | Package | Runtime | Evaluation modes |
| --- | --- | --- | --- |
| TypeScript | [`@cloudflare/flagship` ↗︎](https://www.npmjs.com/package/@cloudflare/flagship) | Workers, Node.js, browsers | Workers binding, HTTP, local evaluation, browser prefetch cache |
| Python | [`cloudflare-flagship` ↗︎](https://pypi.org/project/cloudflare-flagship/) | Python server applications | HTTP, local evaluation |
| Go | [`github.com/cloudflare/flagship/sdks/go` ↗︎](https://pkg.go.dev/github.com/cloudflare/flagship/sdks/go) | Go server applications | HTTP, local evaluation |
| Rust | [`cloudflare-flagship` ↗︎](https://crates.io/crates/cloudflare-flagship) | Async Rust server applications | HTTP, local evaluation |

For languages without an official SDK, such as .NET, use an [OpenFeature Remote Evaluation Protocol (OFREP) provider](https://developers.cloudflare.com/flagship/sdk/ofrep/). OFREP providers evaluate flags over HTTP and do not support local evaluation or the Workers binding.

## SDKs

Flagship SDKs are organized by language. The TypeScript SDK has separate setup guides for server-side and browser usage because they use different OpenFeature packages and runtime behavior.

- [TypeScript Server SDK](https://developers.cloudflare.com/flagship/sdk/server-provider/) — For Workers, Node.js, and other server-side JavaScript runtimes.
- [TypeScript Client SDK](https://developers.cloudflare.com/flagship/sdk/client-provider/) — For browser applications that need synchronous OpenFeature web SDK evaluation.
- [Python SDK](https://developers.cloudflare.com/flagship/sdk/python/) — For Python server applications.
- [Go SDK](https://developers.cloudflare.com/flagship/sdk/go/) — For Go server applications.
- [Rust SDK](https://developers.cloudflare.com/flagship/sdk/rust/) — For async Rust server applications.
- [OFREP providers](https://developers.cloudflare.com/flagship/sdk/ofrep/) — For .NET and other languages without an official SDK.

Note

If you are running inside a Cloudflare Worker, the [binding](https://developers.cloudflare.com/flagship/binding/) is the recommended approach because it avoids HTTP overhead. You can also [pass the binding to the OpenFeature SDK](https://developers.cloudflare.com/flagship/sdk/server-provider/) to get the best of both. Use the SDK without a binding when running in non-Worker runtimes like Node.js or the browser.

## Context support

The TypeScript, Python, and Go SDKs support structured context from version `0.6.0`. The Rust SDK supports it in all versions. Context support depends on the evaluation client and transport:

| Client or API | Context support |
| --- | --- |
| Direct Workers binding | Recursive JSON values; valid `Date` values normalize to strings |
| TypeScript server provider | Recursive JSON values and `Date`, with binding or HTTP evaluation |
| TypeScript client provider | Recursive JSON values and `Date` |
| Python provider | Recursive JSON values and `datetime` |
| Go provider | Recursive JSON values and `time.Time` |
| Rust provider | Recursive JSON values and OpenFeature date-time values |
| OFREP providers | Recursive JSON values |
| Cloudflare CLI (`cf`) | Recursive JSON with `flags evaluate --context` (`POST`); `evaluate get` (`GET`) accepts only `--targeting-key` as context. |
| Wrangler | String values from each `--context` argument |
| Evaluation API `POST` | Recursive JSON values |

The SDKs send structured context over HTTP using `POST`. Context containing only strings, numbers, booleans, or dates uses `GET` query parameters. Dates normalize to strings, including within nested objects and arrays.

Use the [evaluation API `POST` endpoint](https://developers.cloudflare.com/flagship/reference/evaluation-api/#send-structured-json-context) when sending structured context without an SDK.

## Installation

For TypeScript server-side usage:

npmyarnpnpmbun

```
npm i @cloudflare/flagship @openfeature/server-sdk
```

```
yarn add @cloudflare/flagship @openfeature/server-sdk
```

```
pnpm add @cloudflare/flagship @openfeature/server-sdk
```

```
bun add @cloudflare/flagship @openfeature/server-sdk
```

For TypeScript browser usage:

npmyarnpnpmbun

```
npm i @cloudflare/flagship @openfeature/web-sdk
```

```
yarn add @cloudflare/flagship @openfeature/web-sdk
```

```
pnpm add @cloudflare/flagship @openfeature/web-sdk
```

```
bun add @cloudflare/flagship @openfeature/web-sdk
```

For Python:

```sh
uv add cloudflare-flagship
```

For Go:

```sh
go get github.com/cloudflare/flagship/sdks/go
```

For Rust:

```sh
cargo add cloudflare-flagship
```

## Next steps

- Set up the [server provider](https://developers.cloudflare.com/flagship/sdk/server-provider/) for Workers, Node.js, or other server-side runtimes.
- Set up the [client provider](https://developers.cloudflare.com/flagship/sdk/client-provider/) for browser applications.
- Set up the [Python SDK](https://developers.cloudflare.com/flagship/sdk/python/) for Python server applications.
- Set up the [Go SDK](https://developers.cloudflare.com/flagship/sdk/go/) for Go server applications.
- Set up the [Rust SDK](https://developers.cloudflare.com/flagship/sdk/rust/) for async Rust server applications.
- Use an [OFREP provider](https://developers.cloudflare.com/flagship/sdk/ofrep/) for .NET and other languages.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/flagship/sdk/#page","headline":"OpenFeature SDK","description":"Use the official Flagship OpenFeature SDKs to evaluate feature flags from Workers, Node.js, browsers, Python, Go, and Rust applications.","url":"https://developers.cloudflare.com/flagship/sdk/","inLanguage":"en","image":"https://developers.cloudflare.com/flagship/sdk/og.png?v=e2162f8929b4958f","dateModified":"2026-12-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
