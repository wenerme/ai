---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Identify GraphQL Analytics API deprecation warnings and follow their migration guidance.
title: Migrate deprecated GraphQL names
image: https://developers.cloudflare.com/analytics/graphql-api/migration-guides/deprecated-graphql-names/og.png?v=141f0fb8dd792752
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/analytics/llms.txt
> Use this file to discover all available pages before exploring further.

# Migrate deprecated GraphQL names

When a query uses a deprecated field name, legacy node alias, or deprecated dataset, the GraphQL Analytics API returns migration guidance in `extensions.warnings`.

Deprecated field names and node aliases remain available as compatibility aliases.

## Identify deprecated names

Deprecation warnings are non-fatal and do not alter `data` or `errors`.

The API returns three deprecation warning codes:

| Code | Format |
| --- | --- |
| `FIELDS_DEPRECATED` | Contains a `fields` array. Each entry has `deprecated`, `replacement`, and `path` properties. The path identifies where the query used the deprecated name. |
| `NODE_DEPRECATED_ALIAS` | Contains `node` and `replacement` properties. The API returns this warning when a query uses a legacy node alias. The `replacement` identifies the canonical node name. |
| `DATASET_DEPRECATED` | Contains `node` and `message` properties. The API returns this warning when the selected dataset is deprecated. The `message` provides migration guidance because an exact replacement may not exist. |

Note

`FIELDS_DEPRECATED` reports deprecated output fields, filter fields, and `orderBy` values used by the query.

To migrate from `httpRequests1mByColoGroups` or `httpRequests1dByColoGroups`, refer to [HTTP Requests by Colo Groups to HTTP Requests by Adaptive Groups](https://developers.cloudflare.com/analytics/graphql-api/migration-guides/graphql-api-analytics/).

For example, a query that uses `clientIP` and `clientIP_neq` with `httpRequestsAdaptiveGroups` returns this warning:

```json
{
	"extensions": {
		"warnings": [
			{
				"code": "FIELDS_DEPRECATED",
				"fields": [
					{
						"deprecated": "clientIP",
						"replacement": "clientIp",
						"path": "viewer.zones.httpRequestsAdaptiveGroups.dimensions"
					},
					{
						"deprecated": "clientIP_neq",
						"replacement": "clientIp_neq",
						"path": "viewer.zones.httpRequestsAdaptiveGroups"
					}
				],
				"message": "Deprecated fields were used. Please migrate to their canonical replacements."
			}
		]
	}
}
```

Deprecated node aliases produce a warning with this format:

```json
{
	"extensions": {
		"warnings": [
			{
				"code": "NODE_DEPRECATED_ALIAS",
				"node": "<deprecated node name>",
				"replacement": "<canonical node name>",
				"message": "A legacy GraphQL node name was used."
			}
		]
	}
}
```

For example, a query that uses `httpRequests1mByColoGroups` returns this warning:

```json
{
	"extensions": {
		"warnings": [
			{
				"code": "DATASET_DEPRECATED",
				"node": "httpRequests1mByColoGroups",
				"message": "A deprecated GraphQL dataset was used. Node is replaced with more capable httpRequestsAdaptiveGroups"
			}
		]
	}
}
```

## Update a query

The `httpRequestsAdaptiveGroups` dataset is available on all plans. This example uses the deprecated `clientIP` selection and filter:

```graphql
httpRequestsAdaptiveGroups(
	filter: { clientIP_neq: "192.0.2.1" }
) {
	dimensions {
		clientIP
	}
}
```

Replace both names with their canonical equivalents:

```graphql
httpRequestsAdaptiveGroups(
	filter: { clientIp_neq: "192.0.2.1" }
) {
	dimensions {
		clientIp
	}
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/analytics/graphql-api/migration-guides/deprecated-graphql-names/#page","headline":"Migrate deprecated GraphQL names","description":"Identify GraphQL Analytics API deprecation warnings and follow their migration guidance.","url":"https://developers.cloudflare.com/analytics/graphql-api/migration-guides/deprecated-graphql-names/","inLanguage":"en","image":"https://developers.cloudflare.com/analytics/graphql-api/migration-guides/deprecated-graphql-names/og.png?v=141f0fb8dd792752","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
