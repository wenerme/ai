---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference for the Network Quality measurement endpoints that clients use to download and upload data.
title: Measurement endpoints
image: https://developers.cloudflare.com/network-quality/reference/measurement-endpoints/og.png?v=e069c416e6535499
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/network-quality/llms.txt
> Use this file to discover all available pages before exploring further.

# Measurement endpoints

Clients send measurement requests to the Network Quality measurement endpoints over HTTPS.

## Hosts

Cloudflare serves the measurement endpoints from `https://speed.cloudflare.com` and `https://h3.speed.cloudflare.com`, which also supports HTTP/3. Anycast routing sends each request to the closest Cloudflare data center.

To run parallel requests over separate connections, spread them across `https://t0.speed.cloudflare.com` to `https://t3.speed.cloudflare.com`. These hosts serve only `/__down` and `/__up`.

All hosts accept the same authorization tokens and parameters.

## Authorization

Send an [authorization token](https://developers.cloudflare.com/network-quality/guides/authorization-tokens/) on every request.

```txt
Authorization: Bearer <TOKEN>
```

Only send the token over HTTPS. Cloudflare rejects requests that carry a token over plain HTTP.

The endpoints accept cross-origin requests from any origin, including requests with an `Authorization` header.

## Endpoints

### Download

```txt
GET /__down?bytes=<N>
```

Returns a response body of `N` bytes with `Content-Type: application/octet-stream`.

| Parameter | Type | Required | Description | Default |
| --- | --- | --- | --- | --- |
| `bytes` | `integer` | No | Size of the response body, in bytes. | `0` |

### Upload

```txt
POST /__up?bytes=<N>
```

Accepts a request body of `N` bytes. Send the body with `Content-Type: application/octet-stream`.

Always set `bytes` when you use an authorization token. Each request reserves `bytes` from the byte budget of the token, and a request without `bytes` reserves 4 GB.

| Parameter | Type | Required | Description | Default |
| --- | --- | --- | --- | --- |
| `bytes` | `integer` | No | Size of the request body, in bytes. The server stops reading after this many bytes. | 4 GB |

## Response headers

Measurement responses include the following headers:

| Header | Endpoints | Description |
| --- | --- | --- |
| `Server-Timing` | `/__down`, `/__up` | Includes a `cfReqDur` entry with the time, in milliseconds, that Cloudflare spent handling the request. |

## Status codes

The endpoints return the following status codes:

| Status code | Description |
| --- | --- |
| `200` | The measurement request succeeded. |
| `400` | The `bytes` parameter is invalid, or the client sent the token over plain HTTP. |
| `401` | The token is invalid or expired. |
| `403` | The IP address of the client does not match any entry in `source_ips`. |
| `408` | An upload was still in progress 60 seconds after the token expired. |
| `413` | The upload body is larger than Cloudflare accepts in a single request. Browsers report this as a network error, because the response does not include CORS headers. |
| `429` | The request is larger than the remaining byte budget of the token. |

For causes and resolutions, refer to [Error codes](https://developers.cloudflare.com/network-quality/reference/error-codes/#measurement-endpoints).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/network-quality/reference/measurement-endpoints/#page","headline":"Measurement endpoints","description":"Reference for the Network Quality measurement endpoints that clients use to download and upload data.","url":"https://developers.cloudflare.com/network-quality/reference/measurement-endpoints/","inLanguage":"en","image":"https://developers.cloudflare.com/network-quality/reference/measurement-endpoints/og.png?v=e069c416e6535499","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
