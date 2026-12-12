---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Available fields and functions for request header modification rules.
title: Available fields and functions
image: https://developers.cloudflare.com/rules/transform/request-header-modification/reference/fields-functions/og.png?v=7fefbbb932af71a1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/rules/llms.txt
> Use this file to discover all available pages before exploring further.

# Available fields and functions

The available fields when setting an HTTP request header value using an expression are the following:

- `cf.bot_management.*`
- `cf.client.bot`
- `cf.colo.code`
- `cf.verified_bot_category`
- `cf.edge.server_ip`
- `cf.edge.server_port`
- `cf.edge.client_port`
- `cf.edge.client_tcp`
- `cf.edge.l4.delivery_rate`
- `cf.hostname.metadata`
- `cf.llm.prompt.custom_topic_categories`
- `cf.llm.prompt.detected`
- `cf.llm.prompt.injection_score`
- `cf.llm.prompt.pii_categories`
- `cf.llm.prompt.pii_detected`
- `cf.llm.prompt.token_count`
- `cf.llm.prompt.unsafe_topic_categories`
- `cf.llm.prompt.unsafe_topic_detected`
- `cf.zone.name`
- `cf.random_seed`
- `cf.ray_id`
- `cf.timings.client_quic_rtt_msec`
- `cf.timings.client_tcp_rtt_msec`
- `cf.tls_version`
- `cf.tls_cipher`
- `cf.tls_client_hello_length`
- [`cf.tls_client_key_exchange_group`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_client_key_exchange_group/)
- `cf.tls_client_random`
- `cf.tls_client_extensions_sha1`
- `cf.tls_client_extensions_sha1_le`
- `cf.tls_client_ciphers_sha1`
- `cf.tls_client_auth.*`
- `cf.worker.upstream_zone`
- `cf.fraud.email_risk`
- `http.cookie`
- `http.host`
- `http.referer`
- `http.request.accepted_languages`
- `http.request.cookies`
- `http.request.headers`
- `http.request.headers.*`
- `http.request.method`
- `http.request.body.form`
- `http.request.body.form.*`
- `http.request.body.multipart`
- `http.request.body.multipart.*`
- `http.request.body.raw`
- `http.request.body.size`
- `http.request.body.truncated`
- `http.request.timestamp.sec`
- `http.request.timestamp.msec`
- `http.request.full_uri`
- `http.request.uri`
- `http.request.uri.*`
- `http.request.version`
- `raw.http.request.full_uri`
- `raw.http.request.uri`
- `raw.http.request.uri.*`
- `raw.http.request.headers`
- `raw.http.request.headers.*`
- `http.user_agent`
- `http.x_forwarded_for`
- `ip.src`
- `ip.src.lat`
- `ip.src.lon`
- `ip.src.asnum`
- `ip.src.city`
- `ip.src.country`
- `ip.src.continent`
- `ip.src.metro_code`
- `ip.src.postal_code`
- `ip.src.region`
- `ip.src.region_code`
- `ip.src.is_in_european_union`
- `ip.src.subdivision_1_iso_code`
- `ip.src.subdivision_2_iso_code`
- `ssl`
- `http.request.jwt.claims`
- `http.request.jwt.claims.*`
- `cf.fraud_detection.disposable_email`
- `cf.sequence.current_op`
- `cf.sequence.msec_since_op`
- `cf.sequence.previous_ops`
- `cf.waf.auth_detected`
- `cf.waf.credential_check.*`
- `cf.waf.score`
- `cf.waf.score.*`
- `cf.appsec.request.failed_detections`

Refer to [Fields](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/) for reference information on these fields.

Important

- To obtain the value of an HTTP header using the [`http.request.headers`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.request.headers/) field, specify the header name in **lowercase**. For example, to get the first value of the `Accept-Encoding` request header in an expression, use: `http.request.headers["accept-encoding"][0]`.
- Use the `to_string()` function to get the string representation of a non-string value like an Integer value. For example, `to_string(cf.bot_management.score)`.

For information on the available functions, refer to [Functions](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/).

## Date and signing functions

Use [`format_date()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#format_date) to format `http.request.timestamp.sec` as UTC text. This function is available on all plans without an additional entitlement. You can set a timestamp header and calculate a signature from the same timestamp in one rule.

The [HMAC functions](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#hmac_sha256) and [`sign_sigv4_hmac_sha256()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#sign_sigv4_hmac_sha256) are available on Pro, Business, and Enterprise plans.

The following limits apply to each header value expression:

| Function | Maximum calls |
| --- | --- |
| `concat()` | 3 |
| `encode_hex()` | 4 |
| `format_date()` | 4 |
| Each of `hmac_md5()`, `hmac_sha1()`, `hmac_sha256()`, and `hmac_sha512()` | 5 |
| `sign_sigv4_hmac_sha256()` | 1 |

Signing and hash functions accept a narrower set of fields than the complete header rewrite field list. Supported inputs include request headers, the method, URI fields, and `http.request.timestamp.sec`. Do not pass `http.host` or request body fields to these functions. For storage signing, put the expected origin hostname in the canonical request as a literal.

For complete expressions, refer to [Sign requests to private S3 and GCS buckets](https://developers.cloudflare.com/rules/transform/examples/sign-private-storage-requests/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/rules/transform/request-header-modification/reference/fields-functions/#page","headline":"Available fields and functions","description":"Available fields and functions for request header modification rules.","url":"https://developers.cloudflare.com/rules/transform/request-header-modification/reference/fields-functions/","inLanguage":"en","image":"https://developers.cloudflare.com/rules/transform/request-header-modification/reference/fields-functions/og.png?v=7fefbbb932af71a1","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
