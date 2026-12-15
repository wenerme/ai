---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Available settings for cache response rules.
title: Available settings
image: https://developers.cloudflare.com/cache/how-to/cache-response-rules/settings/og.png?v=d29a9d2e0afd40e0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cache/llms.txt
> Use this file to discover all available pages before exploring further.

# Available settings

These are the settings that you can configure when creating a Cache Response Rule. Because Cache Response Rules execute after Cloudflare receives the origin response, both request and response fields are available for rule matching.

Note

Request fields describe the request as Cloudflare sends it to your origin. If an [Origin Rule](https://developers.cloudflare.com/rules/origin-rules/) changes the `Host` header, `http.host` returns the changed value. Match on the hostname your origin receives, not the hostname visitors request.

## Expression fields

### Request fields

| Field | Type | Description |
| --- | --- | --- |
| `http.cookie` | String | Full cookie header value |
| `http.host` | String | The `Host` header received by your origin, which can differ from the requested hostname if an [Origin Rule](https://developers.cloudflare.com/rules/origin-rules/) changed it |
| `http.referer` | String | The HTTP Referer header |
| `http.user_agent` | String | The HTTP User-Agent header |
| `http.request.method` | String | The HTTP request method |
| `http.request.uri` | String | The request URI |
| `http.request.uri.path` | String | The URI path |
| `http.request.uri.path.basename` | String | The basename of the URI path |
| `http.request.uri.path.extension` | String | The file extension from the URI path |
| `http.request.uri.query` | String | The query string |
| `http.request.uri.args` | Map | Query string arguments as key-value pairs |
| `http.request.uri.args.names` | Array | Query string argument names |
| `http.request.uri.args.values` | Array | Query string argument values |
| `http.request.full_uri` | String | The full request URI including scheme and host |
| `http.request.headers` | Map | Request headers as key-value pairs |
| `http.request.headers.names` | Array | Request header names |
| `http.request.headers.values` | Array | Request header values |
| `http.request.cookies` | Map | Parsed cookies as key-value pairs |
| `http.request.accepted_languages` | Array | Parsed Accept-Language header values |

### Response fields

| Field | Type | Description |
| --- | --- | --- |
| `http.response.code` | Integer | The HTTP response status code from the origin |
| `http.response.headers` | Map | Response headers as key-value pairs |
| `http.response.headers.names` | Array | Response header names |
| `http.response.headers.values` | Array | Response header values |

If you select the [Edit expression](https://developers.cloudflare.com/ruleset-engine/rules-language/expressions/edit-expressions/#expression-editor) option, you can enter any of the above response fields.

## Functions

The following functions are available in this phase:

- all
- any
- concat
- decode\_base64
- ends\_with
- len
- lookup\_json\_integer
- lookup\_json\_string
- lower
- regex\_replace
- remove\_bytes
- remove\_query\_args
- split
- starts\_with
- substring
- to\_string
- upper
- url\_decode
- wildcard\_replace

For descriptions of each function, refer to [Functions](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/).

## Operators

For the full list of operators, refer to [Operators](https://developers.cloudflare.com/ruleset-engine/rules-language/operators/).

## Available actions

Cache Response Rules support three actions:

| Action | Description |
| --- | --- |
| `set_cache_settings` | Strip headers (ETags, Set-Cookie, Last-Modified) from the origin response before caching. |
| `set_cache_tags` | Add, remove, or set cache tags on the response for targeted purging. |
| `set_cache_control` | Modify Cache-Control header directives in the origin response. |

---

### Action: set\_cache\_settings

Configures settings related to caching on the origin response. The following parameters are available:

| Parameter | Type | Description |
| --- | --- | --- |
| `strip_etags` | Boolean | Strip ETag headers from the origin response before caching. |
| `strip_set_cookie` | Boolean | Strip Set-Cookie headers from the origin response before caching. |
| `strip_last_modified` | Boolean | Strip Last-Modified headers from the origin response before caching. |

Note

If `strip_etags` or `strip_last_modified` is `true` after all matching rules are applied, [Smart Edge Revalidation ↗︎](https://blog.cloudflare.com/introducing-smart-edge-revalidation/) is disabled for the origin response.

<details>

<summary>

API information

</summary>

API action: <code>set_cache_settings</code>.

*API configuration examplejson*

```json
"action_parameters": {
  "strip_etags": true,
  "strip_set_cookie": true,
  "strip_last_modified": true
}
```

Refer to <a href="https://developers.cloudflare.com/cache/how-to/cache-response-rules/create-api/">Create a rule via API</a> for complete API examples.

</details>

---

### Action: set\_cache\_tags

Changes the tags that Cloudflare uses to [purge a cached response](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-tags/). Cloudflare starts with the origin tags and applies matching actions in rule order. It ignores case and removes duplicate tags.

- `add` adds tags to the current list.
- `remove` removes matching tags. If you remove every tag, the response has no tags.
- `set` replaces all tags from the origin and earlier rules. If the expression returns only empty or oversized tags, the new list is empty.

| Parameter | Type | Description |
| --- | --- | --- |
| `operation` | String | **Required.** One of: `add`, `remove`, `set`. |
| `values` | Array | Up to 25 static tags per action, each 1 to 100 bytes long. Mutually exclusive with `expression`. |
| `expression` | String | An expression that returns an array of tags. Cloudflare ignores empty values and values over 1,024 bytes. Mutually exclusive with `values`. |

Cloudflare rejects a rule if a static value exceeds these limits or contains a space or a character outside printable ASCII. Cloudflare also rejects an expression that reads the `Cache-Tag` header, because Cloudflare already reads that header from the origin. If the source header is missing, Cloudflare skips the operation.

The [limit of 1,000 tags per cached resource](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-tags/#cache-tag-limits) applies to the final list after all matching rules run.

For example, if your origin sends 990 distinct tags, you can add 10 new tags. If you remove 20 tags first, you can add 30 new tags.

Cloudflare stores the resulting list alongside the original `Cache-Tag` headers. Large combined headers can cause cache misses even when the origin headers fit within the [response header limit](https://developers.cloudflare.com/fundamentals/reference/connection-limits/#response-limits). Removing tags in a rule does not reduce the size of the origin headers.

If a Worker supplies tags through `cf.cacheTags` for the same fetch, Cloudflare combines them with the origin tags. It ignores tag changes from Cache Response Rules.

<details>

<summary>

API information

</summary>

API action: <code>set_cache_tags</code>.

*API configuration example (static values)json*

```json
"action_parameters": {
  "operation": "set",
  "values": ["api-response", "dynamic-content"]
}
```

*API configuration example (expression)json*

```json
"action_parameters": {
  "operation": "add",
  "expression": "split(http.response.headers[\"surrogate-keys\"][0], \",\", 128)"
}
```

Refer to <a href="https://developers.cloudflare.com/cache/how-to/cache-response-rules/create-api/">Create a rule via API</a> for complete API examples.

</details>

---

### Action: set\_cache\_control

Modifies Cache-Control header directives in the origin response.

#### Supported directives

**Directives with duration value (seconds):**

- `max-age`
- `s-maxage`
- `stale-if-error`
- `stale-while-revalidate`

**Directives with optional qualifiers (header names):**

- `private`
- `no-cache`

**Boolean directives:**

- `no-store`
- `no-transform`
- `must-revalidate`
- `proxy-revalidate`
- `must-understand`
- `public`
- `immutable`

#### Directive configuration

The available parameters depend on the directive type.

##### Directives with duration value

Applies to `max-age`, `s-maxage`, `stale-if-error`, and `stale-while-revalidate`.

| Parameter | Type | Description |
| --- | --- | --- |
| `operation` | String | **Required.** `set` or `remove`. |
| `cloudflare_only` | Boolean | When enabled, this setting only affects how Cloudflare caches your content. Your visitors still receive the original directive. |
| `value` | Integer | Duration in seconds. **Required when operation is `set`.** |

##### Directives with optional qualifiers

Applies to `private` and `no-cache`.

| Parameter | Type | Description |
| --- | --- | --- |
| `operation` | String | **Required.** `set` or `remove`. |
| `cloudflare_only` | Boolean | When enabled, this setting only affects how Cloudflare caches your content. Your visitors still receive the original directive. |
| `qualifiers` | Array | Optional list of header names to qualify the directive. |

##### Boolean directives

Applies to `no-store`, `no-transform`, `must-revalidate`, `proxy-revalidate`, `must-understand`, `public`, and `immutable`.

| Parameter | Type | Description |
| --- | --- | --- |
| `operation` | String | **Required.** `set` or `remove`. |
| `cloudflare_only` | Boolean | When enabled, this setting only affects how Cloudflare caches your content. Your visitors still receive the original directive. |

<details>

<summary>

API information

</summary>

API action: <code>set_cache_control</code>.

*API configuration examplejson*

```json
"action_parameters": {
  "max-age": {
    "operation": "set",
    "value": 3600,
    "cloudflare_only": true
  },
  "stale-if-error": {
    "operation": "remove"
  }
}
```

Refer to <a href="https://developers.cloudflare.com/cache/how-to/cache-response-rules/create-api/">Create a rule via API</a> for complete API examples.

</details>

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cache/how-to/cache-response-rules/settings/#page","headline":"Available settings","description":"Available settings for cache response rules.","url":"https://developers.cloudflare.com/cache/how-to/cache-response-rules/settings/","inLanguage":"en","image":"https://developers.cloudflare.com/cache/how-to/cache-response-rules/settings/og.png?v=d29a9d2e0afd40e0","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
