---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Error codes returned by the Artifacts REST API and Workers binding.
title: Errors
image: https://developers.cloudflare.com/artifacts/api/errors/og.png?v=4c63d47c2ba7b48e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# Errors

This is a list of Artifacts errors.

## Error codes

| Name | Code | Description |
| --- | --- | --- |
| `AUTH_REQUIRED` | 10000 | The request did not include credentials. |
| `AUTH_MALFORMED` | 10001 | The `Authorization` header or token is malformed. |
| `AUTH_INVALID` | 10002 | The credentials are invalid, expired, or revoked. |
| `AUTH_INSUFFICIENT_SCOPE` | 10003 | The credentials do not grant the required permission, for example a `read` token used for `git push`. |
| `GATE_DENIED` | 10004 | Access to Artifacts is denied for the account, for example because Artifacts is not enabled. |
| `INVALID_INPUT` | 10100 | A request parameter is missing, malformed, or outside the accepted range. |
| `INVALID_REPO_NAME` | 10101 | The repository name does not meet naming requirements. |
| `INVALID_TOKEN_FORMAT` | 10102 | The token does not match a supported token format. |
| `INVALID_TTL` | 10103 | The token TTL is outside the allowed range (60–31,536,000 seconds). |
| `INVALID_URL` | 10104 | The source URL does not point to a valid git repository. |
| `BRANCH_NOT_FOUND` | 10105 | The requested branch does not exist in the source repository. |
| `REMOTE_AUTH_REQUIRED` | 10106 | The remote repository requires authentication. |
| `REQUEST_TIMEOUT` | 10107 | A Git push upload stalled and the request timed out. |
| `NOT_FOUND` | 10200 | The repository or remote resource does not exist. |
| `ALREADY_EXISTS` | 10201 | The target repository already exists in the namespace. |
| `NAMESPACE_NOT_EMPTY` | 10202 | The namespace still contains repositories. Delete its repositories before deleting the namespace. |
| `FORK_FAILED` | 10300 | The fork could not be completed. |
| `IMPORT_FAILED` | 10301 | The import could not be completed. |
| `IMPORT_IN_PROGRESS` | 10302 | The repository is still being imported and is not yet available. |
| `FORK_IN_PROGRESS` | 10303 | The repository is still being forked and is not yet available. |
| `CREATE_IN_PROGRESS` | 10304 | The repository is still being created and is not yet available. |
| `NAMESPACE_DELETION_IN_PROGRESS` | 10305 | The namespace is being deleted. Retry after deletion completes. |
| `NAMESPACE_ACTIVATION_IN_PROGRESS` | 10306 | The namespace is still being created. Retry the request shortly. |
| `OPS_LIMIT_EXCEEDED` | 10307 | The account reached its free-tier daily Artifacts operation limit. |
| `STORAGE_LIMIT_EXCEEDED` | 10308 | The account reached its free-tier Artifacts storage limit. |
| `REPO_COUNT_LIMIT_EXCEEDED` | 10309 | The account reached its free-tier Artifacts repository count limit. |
| `INTERNAL_ERROR` | 10400 | An unexpected internal error occurred. |
| `UPSTREAM_UNAVAILABLE` | 10401 | Artifacts or a service it depends on is temporarily unavailable, or the repository is busy with another write. Retry after a short delay, or after the `Retry-After` header value when present. |
| `MEMORY_LIMIT` | 10402 | The operation exceeds service memory or size limits. |
| `RATE_LIMITED` | 10403 | The request was rate-limited. Retry after a short delay. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/api/errors/#page","headline":"Errors","description":"Error codes returned by the Artifacts REST API and Workers binding.","url":"https://developers.cloudflare.com/artifacts/api/errors/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/api/errors/og.png?v=4c63d47c2ba7b48e","dateModified":"2026-12-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
