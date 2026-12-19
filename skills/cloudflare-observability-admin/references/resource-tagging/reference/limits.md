---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: API limits, tag key validation rules, pagination behavior, usage attribution limitations, and the Cloudflare-managed API token.
title: Limits and validation
image: https://developers.cloudflare.com/resource-tagging/reference/limits/og.png?v=7d13dec8c25320d9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/resource-tagging/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits and validation

## API limits

| Limit | Value | Error code |
| --- | --- | --- |
| Maximum tags per account | 100,000 | N/A |
| Maximum tag key length | 256 characters | `1011` |
| Maximum tag value length | 1,024 characters | `1012` |
| Maximum tag filters per query | 20 | `1010` |
| Maximum OR values per filter | 10 | `1013` |
| Results per page | 100 (fixed) | N/A |

[Access service tokens](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/#tag-service-tokens) have resource-specific limits: up to five tags per token, with keys and values each limited to 256 characters.

When a limit is exceeded, the API returns `400 Bad Request` with the corresponding error code.

During the beta, each account is limited to 10,000 total tags. If you need a higher limit, contact [Cloudflare support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

## Case sensitivity

Tag keys and values are case-sensitive. `Environment`, `environment`, and `ENVIRONMENT` are treated as three distinct keys. Be consistent with casing conventions across your organization to avoid duplicate keys.

## Tag key validation

Tag keys must follow these character rules:

### Allowed

- Unicode letters (any language)
- Unicode digits (0-9)
- Underscores ( `_`)
- Periods ( `.`)
- Hyphens ( `-`)

### Not allowed

- Empty strings
- Spaces
- Special characters (except `_`, `.`, `-`)

### Examples

| Key | Valid | Reason |
| --- | --- | --- |
| `environment` | Yes | Letters only |
| `team_name` | Yes | Underscore |
| `cost-center` | Yes | Hyphen |
| `owner.email` | Yes | Period |
| `env123` | Yes | Letters and digits |
| `env name` | **No** | Contains space |
| `team@work` | **No** | Special character `@` |
| (empty) | **No** | Empty string |

Invalid tag keys return `400 Bad Request` with error code `1014`.

## Pagination

List endpoints use cursor-based pagination with a fixed page size of 100. The page size is not configurable.

Paginated endpoints:

- `GET /accounts/{account_id}/tags/keys`
- `GET /accounts/{account_id}/tags/resources`
- `GET /accounts/{account_id}/tags/values/{tag_key}`

Refer to [Filter resources by tag](https://developers.cloudflare.com/resource-tagging/how-to/filter-resources/#pagination) for pagination examples.

## Usage attribution

Cloudflare adds tags to R2 and Queues usage records when the usage is recorded. Some usage may not have the tags you expect:

- **Tag changes are not instant.** The Tagging API saves your tags before they are available for usage attribution. Operations shortly after a change can be recorded with the previous tags, or with no tags. A `GET` request that returns the new tags does not mean new usage has them.
- **Tagging an R2 bucket creates a billed operation.** Before saving tags on an R2 bucket, Cloudflare checks that the bucket exists. Each tag update records a `HeadBucket` request, which is a billed [Class B operation](https://developers.cloudflare.com/r2/pricing/#class-b-operations). This request carries the bucket's previous tags, or no tags if you are tagging the bucket for the first time.

To reduce untagged usage, create and tag resources when you onboard a tenant, not when the tenant first uses them.

## Cloudflare-managed API token

Your account may include an account API token named `Cloudflare Resource Tagging System - Read Only`. Resource Tagging creates this token to check whether tagged resources still exist.

Cloudflare manages this token and does not show you its value. You do not need to create or rotate it.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/resource-tagging/reference/limits/#page","headline":"Limits and validation","description":"API limits, tag key validation rules, pagination behavior, usage attribution limitations, and the Cloudflare-managed API token.","url":"https://developers.cloudflare.com/resource-tagging/reference/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/resource-tagging/reference/limits/og.png?v=7d13dec8c25320d9","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
