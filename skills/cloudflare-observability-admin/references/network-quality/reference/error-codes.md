---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review the errors returned by the Network Quality API and the measurement endpoints.
title: Error codes
image: https://developers.cloudflare.com/network-quality/reference/error-codes/og.png?v=2ac8e7aae39d7ff6
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/network-quality/llms.txt
> Use this file to discover all available pages before exploring further.

# Error codes

## Network Quality API

The settings and token endpoints return errors in the standard Cloudflare API format:

```json
{
	"success": false,
	"errors": [
		{
			"code": 400,
			"message": "eyeball_id must contain 8 to 128 characters from A-Z, a-z, 0-9, _, ., :, or -",
			"path": ["body", "eyeball_id"]
		}
	],
	"messages": [],
	"result": null
}
```

The API returns the following status codes:

| Status code | Cause | Resolution |
| --- | --- | --- |
| `400` | The request body is not valid JSON, a field is missing or invalid, or the body includes an unknown field. | Check the `path` and `message` of each error, and correct the request body. |
| `401` | The API token is missing, invalid, or expired. | Use a valid API token, or [create a new one](https://developers.cloudflare.com/network-quality/get-started/#2-create-an-api-token). |
| `403` | The API token does not have the *Account* > *Network Quality* > *Edit* permission for the account. | [Create an API token](https://developers.cloudflare.com/network-quality/get-started/#2-create-an-api-token) with the right permission and account scope. |
| `403` | The account does not have access to Network Quality. The token endpoint also returns this code when Network Quality is turned off. | Contact your account team to request access, or [turn on Network Quality](https://developers.cloudflare.com/network-quality/get-started/#1-turn-on-network-quality). |
| `404` | Network Quality has never been turned on for the account. Returned by the token endpoint only. | [Turn on Network Quality](https://developers.cloudflare.com/network-quality/get-started/#1-turn-on-network-quality). |
| `429` | Cloudflare recently issued a token for the same `eyeball_id`. | Wait for the number of seconds in the `Retry-After` header, or reuse the previous token. |
| `429` | Your API token exceeded the [Cloudflare API rate limits](https://developers.cloudflare.com/fundamentals/api/reference/limits/). | Wait for the number of seconds in the `Retry-After` header, and reduce how often your service requests tokens. |
| `503` | Cloudflare could not verify account access. Returned by the settings endpoint only. | Retry the request later. |

## Measurement endpoints

Measurement requests that include an authorization token can return the following status codes:

| Status code | Cause | Resolution |
| --- | --- | --- |
| `400` | The client sent the token over plain HTTP, or the `bytes` parameter is invalid. | Send measurement requests over HTTPS, and pass `bytes` as a non-negative integer. |
| `401` | The token is invalid or expired. | Request a new token and start a new test. |
| `403` | The IP address of the client does not match any entry in `source_ips`. | Include every IP address the client might use when you [request the token](https://developers.cloudflare.com/network-quality/guides/authorization-tokens/#how-tokens-work), or leave out `source_ips`. |
| `408` | An upload was still in progress 60 seconds after the token expired. | Request a new token and start a new test. |
| `413` | The upload body is larger than Cloudflare accepts in a single request. Browsers report this as a network error, because the response does not include CORS headers. | Split the upload into smaller requests. |
| `429` | The request is larger than the remaining byte budget of the token. | Increase `bytes` when you request the token, or transfer less data per test. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/network-quality/reference/error-codes/#page","headline":"Error codes","description":"Review the errors returned by the Network Quality API and the measurement endpoints.","url":"https://developers.cloudflare.com/network-quality/reference/error-codes/","inLanguage":"en","image":"https://developers.cloudflare.com/network-quality/reference/error-codes/og.png?v=2ac8e7aae39d7ff6","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
