---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Track the latest updates and changes to Cloudflare Rules features.
title: Rules changelog
image: https://developers.cloudflare.com/rules/changelog/og.png?v=0e682d94f4e7c306
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/rules/llms.txt
> Use this file to discover all available pages before exploring further.

# Rules changelog

[Subscribe to RSS](https://developers.cloudflare.com/changelog/rss/rules.xml)

## 2026-12-22


**Origin TLS key exchange group now available in Rulesets**

Cloudflare Rules can now report the TLS key exchange group that Cloudflare negotiated with your origin server. Use the new `cf.tls_origin_key_exchange_group` field to check whether your origin connections use a [hybrid post-quantum key exchange](https://developers.cloudflare.com/ssl/post-quantum-cryptography/#hybrid-key-agreement).

| Negotiated group | What it tells you |
| --- | --- |
| `X25519MLKEM768` | The origin connection used a hybrid post-quantum key exchange that combines `X25519` with `ML-KEM-768`. |
| `X25519` | The origin connection used a classical elliptic-curve key exchange. |
| `P-256` | The origin connection used a classical elliptic-curve key exchange. |
| Empty (`""`) | Cloudflare did not connect to your origin over TLS for this response, for example on a cache hit. |

This field complements [`cf.tls_client_key_exchange_group`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_client_key_exchange_group/), which describes the connection from the browser or client to Cloudflare. Together, they show whether both halves of a request were protected with post-quantum key agreement.

The field is available in response phases, including Response Header Transform Rules and custom error rules. No additional entitlement is required.

#### Example: Record the origin key exchange group

To see which groups your origins negotiate, create a [Response Header Transform Rule](https://developers.cloudflare.com/rules/transform/response-header-modification/) that sets a response header, such as `X-Origin-TLS-Key-Exchange-Group`, with this expression as its dynamic value:

```txt
cf.tls_origin_key_exchange_group
```

Responses served from cache did not use an origin connection, so the header is empty on cache hits.

For field values and details, refer to the [`cf.tls_origin_key_exchange_group` field reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_origin_key_exchange_group/).

## 2026-12-18


**Turn off Google tag gateway for specific hostnames with Configuration Rules**

[Configuration Rules](https://developers.cloudflare.com/rules/configuration-rules/) now include a [Disable Google tag gateway](https://developers.cloudflare.com/rules/configuration-rules/settings/#disable-google-tag-gateway) setting, so you can choose which hostnames in a zone use [Google tag gateway for advertisers](https://developers.cloudflare.com/google-tag-gateway/).

Google tag gateway is configured for the whole zone, and until now it applied to every hostname. If some of your hostnames run their own Google Tag Manager setup, you can keep Google tag gateway enabled for the zone and create a configuration rule that turns it off where it should not run. On matching requests, Google tag gateway does not inject the tag and does not proxy requests to the measurement path.

For example, a rule with this expression and the Disable Google tag gateway setting keeps Google tag gateway running only on `shop.example.com`:

```txt
(http.host ne "shop.example.com")
```

The setting is available on all plans, in the dashboard and through the API (`"disable_google_tag_gateway": true`). If your own page code loads the Google tag from a hostname's measurement path, keep Google tag gateway on for that hostname; otherwise those requests go to your origin and the tags stop reporting.

For details, refer to [Zone-level configuration](https://developers.cloudflare.com/google-tag-gateway/#zone-level-configuration).

## 2026-12-16


**Add response headers to block responses and custom errors**

You can now add HTTP headers to the responses that Cloudflare returns when a rule blocks a request or serves a custom error:

- Custom responses for the *Block* action in [WAF custom rules](https://developers.cloudflare.com/waf/custom-rules/create-api/#example-c) and [rate limiting rules](https://developers.cloudflare.com/waf/rate-limiting-rules/parameters/#response-headers-for-block-action)
- [Custom error rules](https://developers.cloudflare.com/rules/custom-errors/reference/parameters/#response-headers)

Each header has either a literal `value` or an `expression` that returns a string. Cloudflare adds headers in the order you list them, up to 30 headers per rule. Use them to tell API clients why a request was blocked, or to point visitors to a support page.

For example, this custom response for a block action adds a static header and a header built from the request path:

```json
"action_parameters": {
  "response": {
    "status_code": 403,
    "content": "{\"error\": \"Request blocked\"}",
    "content_type": "application/json",
    "headers": [
      { "name": "X-Block-Reason", "value": "waf-attack-score" },
      { "name": "X-Request-Path", "expression": "http.request.uri.path" }
    ]
  }
}
```

Response headers are available in the API on any plan that supports custom block responses or custom error rules.

## 2026-12-16


**Remove a known prefix or suffix with strip functions**

Cloudflare Rules supports two new functions for removing a known value from the start or end of a string. All HTTP products support these functions on all plans:

- `strip_prefix()` removes a prefix from the start of a value.
- `strip_suffix()` removes a suffix from the end of a value.

Each function removes the prefix or suffix once, and returns the value unchanged if it does not match. Matching is exact and case-sensitive. If the input value is nil, these functions return nil.

For example, this expression removes your domain from the hostname to compare only the subdomain:

```txt
strip_suffix(http.host, ".example.com") in {"shop" "store"}
```

For details, refer to the [`strip_prefix()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#strip_prefix) and [`strip_suffix()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#strip_suffix) function references.

## 2026-12-11


**Cloud Connector supports Amazon S3 in the AWS China Regions**

[Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/) rules for Amazon S3 can now use hostnames in the AWS China Regions, which end in `.amazonaws.com.cn`. Supported formats are `*s3.<REGION>.amazonaws.com.cn`, `*s3.dualstack.<REGION>.amazonaws.com.cn`, and `*s3-website.<REGION>.amazonaws.com.cn`.

Create these rules with the [API](https://developers.cloudflare.com/rules/cloud-connector/create-api/) or [Terraform](https://developers.cloudflare.com/rules/cloud-connector/create-terraform/). Refer to [Amazon Web Services - S3](https://developers.cloudflare.com/rules/cloud-connector/providers/#amazon-web-services---s3) for details.

## 2026-12-11


**Client TLS key exchange group now available in Rulesets**

Cloudflare Rules can now identify requests that used a [hybrid post-quantum TLS key exchange](https://developers.cloudflare.com/ssl/post-quantum-cryptography/#hybrid-key-agreement). The `cf.tls_client_key_exchange_group` field reports the group the browser or client negotiated with Cloudflare.

| Negotiated group | What it tells you |
| --- | --- |
| `X25519MLKEM768` | The connection used a hybrid post-quantum key exchange that combines `X25519` with `ML-KEM-768`. |
| `X25519` | The connection used a classical elliptic-curve key exchange. |
| `P-256` | The connection used a classical elliptic-curve key exchange. |

The field tells you what this connection used. A classical result does not tell you whether the client also supports post-quantum TLS. The field only describes the connection to Cloudflare.

Use a WAF custom rule to match specific groups on sensitive paths such as `/login`. To measure adoption before enforcing a policy, use a Request Header Transform Rule to set `X-TLS-Key-Exchange-Group` to the field's value. Your origin can log that header to see which groups were negotiated.

#### Example: Require post-quantum TLS on `/login`

Create a WAF custom rule with the **Block** action. In the rule builder, set **URI Path** to **equals** `/login` and **TLS Key Exchange Group** to **is not in** `X25519MLKEM768`. This matches requests to `/login` that did not negotiate the hybrid post-quantum group.

![WAF rule builder matching /login and blocking requests without X25519MLKEM768 with a custom JSON 403 response](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=600,height=550,format=webp/_astro/tls-key-exchange-group-custom-rule.BSYCJv9A.png)

To configure the same match in the expression editor, use:

```txt
(http.request.uri.path eq "/login" and
 not cf.tls_client_key_exchange_group in {"X25519MLKEM768"})
```

This rule blocks the HTTP request after the TLS handshake, when Cloudflare can see the request path. It leaves the hostname's TLS settings unchanged.

To explain the block to the browser or client, optionally [configure a custom response](https://developers.cloudflare.com/waf/custom-rules/create-dashboard/#configure-a-custom-response-for-blocked-requests). Select **Custom JSON**, set the response code to `403`, and use this response body:

```json
{
	"error": "post_quantum_tls_required",
	"message": "This endpoint requires an approved post-quantum TLS key exchange group. Update your browser or client to a version that supports post-quantum TLS, then try again."
}
```

For field values and forwarding details, refer to the [`cf.tls_client_key_exchange_group` field reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_client_key_exchange_group/).

## 2026-11-27


**Use IP and ASN lists in response-side and other CDN rule filters**

Custom IP and autonomous system number (ASN) lists are supported in response-side filters, including Response Header Transform Rules and rate-limit response-counting expressions. You can reuse network groups on both the request and response sides.

Support extends across customer-owned CDN rule filters, including WAF custom rules, Cache Rules, Redirect Rules, and Request Header Transform Rules.

For example, reference an ASN list named `partner_networks`:

```txt
ip.src.asnum in $partner_networks
```

For an IP list named `office_network`, use:

```txt
ip.src in $office_network
```

This expands where you can reference existing lists. It does not change plan availability, quotas, or dynamic action-value expression support. ASN lists remain Enterprise-only, and hostname lists retain their product-specific restrictions.

For details, refer to [IP and ASN lists across Rules products](https://developers.cloudflare.com/waf/tools/lists/custom-lists/#ip-and-asn-lists-across-rules-products).

## 2026-11-27


**Inspect multipart part headers, preambles, and empty parts**

Five new Rules fields provide more detail about multipart request bodies:

| Field | Contents |
| --- | --- |
| `http.request.body.multipart.headers` | Standard and custom headers grouped by lowercase name for each part. |
| `http.request.body.multipart.headers.names` | Header names in original case and occurrence order for each part. |
| `http.request.body.multipart.headers.values` | Header values aligned with the names for each part. |
| `http.request.body.multipart.preamble` | Original bytes before the first boundary delimiter. |
| `http.request.body.multipart.empty_parts_count` | Headerless, empty-body parts skipped during parsing. |

For example, match a custom header on the first parsed part:

```txt
http.request.body.multipart.headers[0]["x-upload-tag"][0] eq "review"
```

Header arrays preserve part association and duplicate headers. The preamble includes the line ending before the first delimiter. The empty-part count includes only parts encountered before parsing stops.

These fields require an Enterprise plan. Request body inspection and multipart parsing limits apply.

For details, refer to the [multipart headers](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.request.body.multipart.headers/), [preamble](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.request.body.multipart.preamble/), and [empty-part count](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.request.body.multipart.empty_parts_count/) field references.

## 2026-11-27


**Match response cookies by name in Rules expressions**

Rules expressions can inspect response cookies by name using two fields:

- `http.response.set_cookies`: Parsed cookies from the current response headers.
- `raw.http.response.set_cookies`: Parsed cookies from the original response headers.

For example, use this expression in a Response Header Transform Rule to match a response that sets an `app` cookie to `preview`:

```txt
http.response.set_cookies["app"][0] eq "preview"
```

Both fields map URL-decoded cookie names to arrays of values. Duplicate names retain multiple values. Cookie attributes such as `Path` and `HttpOnly` are excluded.

The current field reflects changes from earlier phases. The raw field preserves the original cookies. Normal within-phase field immutability still applies.

For details, refer to the [`http.response.set_cookies`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/http.response.set_cookies/) and [`raw.http.response.set_cookies`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/raw.http.response.set_cookies/) field references.

## 2026-11-27


**Sign storage requests with HMAC and automatic UTC dates**

The Rules language supports HMAC signing, Signature Version 4 (SigV4) key derivation, and UTC date formatting. Use these functions in Request Header Transform Rules to authenticate reads from private Amazon S3 and Google Cloud Storage buckets.

- `hmac_md5()`, `hmac_sha1()`, `hmac_sha256()`, and `hmac_sha512()` compute raw keyed digests.
- `sign_sigv4_hmac_sha256()` derives the signing key and returns the lowercase hexadecimal signature in one call.
- `format_date()` formats the request timestamp for date headers and credential scopes.
- `encode_hex()` converts raw digests to lowercase hexadecimal text.

For example, set `x-amz-date` or `x-goog-date` dynamically using:

```txt
format_date(http.request.timestamp.sec, "%Y%m%dT%H%M%SZ")
```

The same rule can build an `Authorization` header from that request timestamp. Callers do not need to supply a date header. You remain responsible for constructing the canonical request and string to sign.

The HMAC and SigV4 signing functions are available on Pro, Business, and Enterprise plans. `format_date()` is available on all plans without an additional entitlement. Use it in URI, request header, and response header rewrite expressions, not rule filters.

For complete expressions and security considerations, refer to [Sign requests to private S3 and GCS buckets](https://developers.cloudflare.com/rules/transform/examples/sign-private-storage-requests/) and the [Rules language function reference](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/).

## 2026-11-18


**Cloud Connector is now generally available**

[Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/) is now generally available to all customers.

Cloud Connector lets you route matching requests to public object storage in Cloudflare R2, Amazon S3, Google Cloud Storage, Microsoft Azure Blob Storage, and Oracle Cloud Infrastructure Object Storage. You can create and manage routing rules in the Cloudflare dashboard, using Rules expressions to control which requests are sent to each provider.

Refer to the [Cloud Connector documentation](https://developers.cloudflare.com/rules/cloud-connector/) to get started.

## 2026-11-12


**New hash functions — sha1(), md5(), and sha512()**

Cloudflare Rules supports three new hash functions: `sha1()`, `md5()`, and `sha512()`. Use them to compute hashes for systems that require these algorithms.

Like the existing `sha256()` function, each accepts a string or byte array and returns raw bytes:

| Function | Algorithm | Output length |
| --- | --- | --- |
| `md5()` | MD5 | 16 bytes |
| `sha1()` | SHA-1 | 20 bytes |
| `sha512()` | SHA-512 | 64 bytes |

For example, combine `sha512()` with `encode_base64()` to produce a Base64-encoded hash:

```txt
encode_base64(sha512("hello world"))
```

For details, refer to the [`sha1()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#sha1), [`md5()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#md5), and [`sha512()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#sha512) function references.

## 2026-10-14


**Remove surrounding bytes with trim functions**

Cloudflare Rules supports three new functions for removing surrounding bytes. Use them to remove whitespace before comparing request values. All HTTP products support these functions on all plans:

- `trim()` removes bytes from both ends.
- `trim_start()` removes bytes from the start.
- `trim_end()` removes bytes from the end.

By default, these functions remove ASCII whitespace. An optional constant string specifies a custom set of bytes.

If the input value is nil, these functions return nil.

For example, this expression removes surrounding whitespace before comparing a header value:

```txt
trim(http.request.headers["x-label"][0]) eq "approved"
```

For details, refer to the [`trim()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#trim), [`trim_start()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#trim_start), and [`trim_end()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#trim_end) function references.

## 2026-10-09


**Failed detections field available in Rules**

You can now use `cf.appsec.request.failed_detections` to control how your rules handle requests when a security detection reports a failure.

The field is an `Array<String>` of detection IDs that reports failures from content scanning, WAF attack score, attack signature detection, leaked credentials detection, and AI prompt detections for personally identifiable information (PII), prompt injection, custom topics, and unsafe topics.

The field does not alter the existing behavior of detections. Use it in rules to choose how to handle requests with reported failures.

When no failures are reported, the field returns `[]`. You can use it on all plans, but your plan must still include the detections and rule features you want to use.

Supported rules:

- Custom rules at the zone and account levels
- Rate limiting rules at the zone and account levels
- Request Header Transform Rules at the zone level

Match any reported failure:

```txt
len(cf.appsec.request.failed_detections) gt 0
```

Match a reported leaked credentials detection failure:

```txt
any(cf.appsec.request.failed_detections[*] eq "waf_credential_check")
```

For more information, refer to the [Failed detections field reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.appsec.request.failed_detections/).

## 2026-10-02


**hash\_in\_range() is globally available for HTTP products**

`hash_in_range()` is globally available for HTTP products on all plans. It hashes fields into an integer within a specified range. Use this result to select a portion of requests.

Use `cf.random_seed` to select approximately 10% of requests at random:

```txt
hash_in_range(0, 100, cf.random_seed) < 10
```

With Cloudflare for SaaS, use [custom metadata](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/domain-support/custom-metadata/) to control rollout progression. Define `rollout_pct` as a custom key for each hostname. Set its value to an integer from 0 to 100. The expression selects approximately that percentage of requests:

```txt
hash_in_range(0, 100, cf.random_seed) < coalesce(lookup_json_integer(cf.hostname.metadata, "rollout_pct"), 0)
```

If `rollout_pct` is missing, `coalesce()` supplies `0`. The rule then matches no requests.

For details, refer to the [`hash_in_range()` function reference](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#hash_in_range).

## 2026-10-01


**Handle missing values with coalesce()**

The `coalesce()` function returns the first argument that is not nil. Use it to provide a fallback in rule expressions:

```txt
http.request.uri.path eq coalesce(http.request.uri.args["expected_path"][0], "/")
```

For details, refer to the [`coalesce()` function reference](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#coalesce).

## 2026-10-01


**Compare dynamic values in Rules expressions**

Cloudflare Rules expressions now support dynamic values on both sides of equality and ordering comparisons. You can compare request fields or function results with one another.

For example, compare the current request path with its original value:

```txt
http.request.uri.path ne raw.http.request.uri.path
```

For supported operators and examples, refer to [Compare dynamic values](https://developers.cloudflare.com/ruleset-engine/rules-language/operators/#compare-dynamic-values).

## 2026-09-30


**Longer rule descriptions in logs**

Cloudflare logs now include up to 128 bytes of a rule description, increased from 80 bytes. Longer descriptions provide more context when investigating matched rules and make it easier to identify the relevant rule without referring back to its configuration.

Descriptions longer than 128 bytes are truncated without splitting a UTF-8 character. This change does not affect the Rulesets API, which continues to accept rule descriptions of up to 4,096 bytes.

For more information, refer to [Rule object structure and properties](https://developers.cloudflare.com/ruleset-engine/rulesets-api/json-object/#rule-object-structure-and-properties).

## 2026-09-22


**concat() now supports up to 32 arguments**

The `concat()` function in Cloudflare Rules now accepts up to 32 arguments, increased from 16. This allows you to build richer dynamic values directly in Rules expressions and simplify configurations that combine request data.

A common use case is adding a request header that sends context to your origin. The following Rulesets API request adds a Request Header Transform Rule to an existing `http_request_late_transform` phase ruleset. Its 18-argument expression combines request and network information into one header value:

```bash
curl --request POST \
  "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets/$RULESET_ID/rules" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "ref": "add_request_context_header",
    "description": "Add request context for the origin",
    "expression": "true",
    "action": "rewrite",
    "action_parameters": {
      "headers": {
        "X-Request-Context": {
          "operation": "set",
          "expression": "concat(\"ip=\", to_string(ip.src), \";country=\", ip.src.country, \";host=\", http.host, \";method=\", http.request.method, \";path=\", http.request.uri.path, \";query=\", http.request.uri.query, \";ray-id=\", cf.ray_id, \";asn=\", to_string(ip.src.asnum), \";user-agent=\", http.user_agent)"
        }
      }
    }
  }'
```

For more information, refer to the [`concat()` function reference](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#concat) and [HTTP request header modification](https://developers.cloudflare.com/rules/transform/request-header-modification/).

## 2026-09-17


**Validate Rulesets changes before deployment**

Cloudflare Rules now validates ruleset changes before deployment, helping you catch invalid expressions, action parameters, permission issues, unavailable features, and quota limits without publishing the configuration.

The Cloudflare dashboard performs this validation automatically when you create or update rules from **Security** > **Security rules** or **Rules** > **Overview**.

Supported Rulesets API mutation endpoints now also accept the `dry_run=true` query parameter. A dry run performs the same authorization and server-side validation checks as the requested change, but does not persist or publish it. Successful operations that normally return a `200` response return `result: null`. Operations that normally return `204` continue to do so.

#### API example

Add `dry_run=true` to a Rulesets API request to validate it without creating the ruleset:

```bash
curl --request POST \
  "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets?dry_run=true" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "Custom firewall rules",
    "kind": "zone",
    "phase": "http_request_firewall_custom",
    "rules": [
      {
        "action": "block",
        "expression": "ip.src.country eq \"GB\"",
        "description": "Block requests from the United Kingdom",
        "enabled": true
      }
    ]
  }'
```

For more information, refer to [Validate rule changes before deployment](https://developers.cloudflare.com/ruleset-engine/rulesets-api/dry-run/).

## 2026-08-13


**Oracle Cloud Infrastructure Object Storage support in Cloud Connector**

Cloud Connector now supports public Oracle Cloud Infrastructure (OCI) Object Storage buckets. You can route matching requests to OCI without managing a separate origin-routing configuration.

OCI support uses the Amazon S3 Compatibility API. Both path-style and virtual-hosted endpoint formats are supported, including traditional `oraclecloud.com` and dedicated `customer-oci.com` path-style endpoints.

Public buckets only

Cloud Connector does not sign requests or provide OCI credentials. Your bucket must allow anonymous object reads. Private buckets and pre-authenticated request URLs are not supported.

#### API example

Set `provider` to `oci_storage` and provide a supported OCI hostname. The following rule uses a virtual-hosted endpoint:

```json
{
	"expression": "http.request.uri.path wildcard \"/assets/*\"",
	"provider": "oci_storage",
	"description": "Route assets to OCI Object Storage",
	"enabled": true,
	"parameters": {
		"host": "<BUCKET_NAME>.vhcompat.objectstorage.<REGION>.oci.customer-oci.com"
	}
}
```

For endpoint formats and bucket requirements, refer to [Supported cloud providers in Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/providers/#oracle-cloud-infrastructure-object-storage).

## 2026-07-16


**Bot management fields and ASN support in Cache Rules**

#### Bot management fields and ASN support in Cache Rules

Cache Rules now supports bot management fields and the `ip.src.asnum` field in expression filters. You can now build cache policies that differentiate between automated and human traffic, or segment caching behavior by autonomous system number (ASN).

This allows you to apply different caching strategies for verified bots, high-risk traffic, or specific network operators without affecting legitimate user requests. For example, you can set shorter cache TTLs for suspected bot traffic or bypass cache entirely for requests from specific ASNs.

#### New fields

The following fields are now available in Cache Rules expressions:

| Field | Type | Description |
| --- | --- | --- |
| `cf.bot_management.score` | Number | Bot score from `1` to `99`, where a lower value indicates a higher likelihood that the request originates from a bot. |
| `cf.bot_management.ja3_hash` | String | JA3 fingerprint of the request, which helps identify the client making the connection. |
| `cf.bot_management.ja4` | String | JA4 fingerprint of the request, which provides a more detailed client identification than JA3. |
| `cf.bot_management.verified_bot` | Boolean | Whether the request originates from a verified bot, such as a search engine crawler. |
| `cf.bot_management.static_resource` | Boolean | Whether the request is for a static resource and therefore exempt from bot detection. |
| `cf.bot_management.js_detection.passed` | Boolean | Whether the browser passed JavaScript detection when the feature is enabled. |
| `cf.bot_management.detection_ids` | Array\<Number> | List of IDs that correspond to Bot Management heuristic detections made on the request. |
| `cf.bot_management.tags` | Array\<String> | List of tags associated with the bot traffic, such as `API`, `GOOGLE`, or `BING`. Match a tag with an expression such as `any(cf.bot_management.tags[*] eq "API")`. |
| `cf.bot_management.signed_agent` | Boolean | Whether the request originates from a known agent that identifies itself with Web Bot Auth. |
| `cf.bot_management.corporate_proxy` | Boolean | Whether the request originates from a known corporate proxy. |
| `ip.src.asnum` | Number | The autonomous system number (ASN) of the incoming request's IP address. |

Note

Bot management fields require a Bot Management subscription. `ip.src.asnum` is available on all plans.

#### Example

Cache Rules expressions support combining these fields with other criteria. The following example sets a shorter cache TTL for API requests that originate from a high-risk bot or an unexpected ASN:

```txt
(http.request.uri.path contains "/api/" and cf.bot_management.score lt 30)
or
(http.request.uri.path contains "/api/" and not ip.src.asnum in {12345 67890})
```

To learn more, refer to the [Cache Rules documentation](https://developers.cloudflare.com/cache/how-to/cache-rules/) and the [Fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/).

## 2026-04-01


**New QUIC RTT and delivery rate fields**

Two new fields are now available in rule expressions that surface Layer 4 transport telemetry from the client connection. Together with the existing [`cf.timings.client_tcp_rtt_msec`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/) field, these fields give you a complete picture of connection quality for both TCP and QUIC traffic — enabling transport-aware rules without requiring any client-side changes.

Previously, QUIC RTT and delivery rate data was only available via the `Server-Timing: cfL4` response header. These new fields make the same data available directly in rule expressions, so you can use them in Transform Rules, WAF Custom Rules, and other phases that support dynamic fields.

#### New fields

| Field | Type | Description |
| --- | --- | --- |
| `cf.timings.client_quic_rtt_msec` | Integer | The smoothed QUIC round-trip time (RTT) between Cloudflare and the client in milliseconds. Only populated for QUIC (HTTP/3) connections. Returns `0` for TCP connections. |
| `cf.edge.l4.delivery_rate` | Integer | The most recent data delivery rate estimate for the client connection, in bytes per second. Returns `0` when L4 statistics are not available for the request. |

#### Example: Route slow connections to a lightweight origin

Use a request header transform rule to tag requests from high-latency connections, so your origin can serve a lighter page variant:

**Rule expression:**

```txt
cf.timings.client_tcp_rtt_msec > 200 or cf.timings.client_quic_rtt_msec > 200
```

**Header modifications:**

| Operation | Header name | Value |
| --- | --- | --- |
| Set | `X-High-Latency` | `true` |

#### Example: Match low-bandwidth connections

```txt
cf.edge.l4.delivery_rate > 0 and cf.edge.l4.delivery_rate < 100000
```

For more information, refer to [Request Header Transform Rules](https://developers.cloudflare.com/rules/transform/request-header-modification/) and the [fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/).

## 2026-03-25


**New mTLS certificate fields for Transform Rules**

Cloudflare now exposes four new fields in the Transform Rules phase that encode client certificate data in [RFC 9440 ↗︎](https://www.rfc-editor.org/rfc/rfc9440) format. Previously, forwarding client certificate information to your origin required custom parsing of PEM-encoded fields or non-standard HTTP header formats. These new fields produce output in the standardized `Client-Cert` and `Client-Cert-Chain` header format defined by RFC 9440, so your origin can consume them directly without any additional decoding logic.

Each certificate is DER-encoded, Base64-encoded, and wrapped in colons. For example, `:MIIDsT...Vw==:`. A chain of intermediates is expressed as a comma-separated list of such values.

#### New fields

| Field | Type | Description |
| --- | --- | --- |
| `cf.tls_client_auth.cert_rfc9440` | String | The client leaf certificate in RFC 9440 format. Empty if no client certificate was presented. |
| `cf.tls_client_auth.cert_rfc9440_too_large` | Boolean | `true` if the leaf certificate exceeded 10 KB and was omitted. In practice this will almost always be `false`. |
| `cf.tls_client_auth.cert_chain_rfc9440` | String | The intermediate certificate chain in RFC 9440 format as a comma-separated list. Empty if no intermediate certificates were sent or if the chain exceeded 16 KB. |
| `cf.tls_client_auth.cert_chain_rfc9440_too_large` | Boolean | `true` if the intermediate chain exceeded 16 KB and was omitted. |

The chain encoding follows the same ordering as the TLS handshake: the certificate closest to the leaf appears first, working up toward the trust anchor. The root certificate is not included.

#### Example: Forwarding client certificate headers to your origin server

Add a request header transform rule to set the `Client-Cert` and `Client-Cert-Chain` headers on requests forwarded to your origin server. For example, to forward headers for verified, non-revoked certificates:

**Rule expression:**

```txt
cf.tls_client_auth.cert_verified and not cf.tls_client_auth.cert_revoked
```

**Header modifications:**

| Operation | Header name | Value |
| --- | --- | --- |
| Set | `Client-Cert` | `cf.tls_client_auth.cert_rfc9440` |
| Set | `Client-Cert-Chain` | `cf.tls_client_auth.cert_chain_rfc9440` |

To get the most out of these fields, upload your client CA certificate to Cloudflare so that Cloudflare validates the client certificate at the edge and populates `cf.tls_client_auth.cert_verified` and `cf.tls_client_auth.cert_revoked`.

Prevent header injection

You should ensure that `Client-Cert` and `Client-Cert-Chain` headers received by your origin server can only originate from this transform rule — any client could send these headers directly.

- **If you use WAF custom rules to block requests with invalid mTLS connections:** The transform rule is sufficient. For all requests that reach your origin server, the rule will overwrite any existing `Client-Cert` and `Client-Cert-Chain` headers.
- **If you do not enforce mTLS at the WAF:** Add another transform rule that removes any incoming `Client-Cert` and `Client-Cert-Chain` headers from all requests (use expression `true`), ordered before the rule above. This ensures your origin server cannot receive client-supplied values for these HTTP headers.

For more information, refer to [Mutual TLS authentication](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/mutual-tls-authentication/), [Request Header Transform Rules](https://developers.cloudflare.com/rules/transform/request-header-modification/), and the [fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/).

## 2026-03-18


**Worker execution timing field now available in Rules**

The `cf.timings.worker_msec` field is now available in the Ruleset Engine. This field reports the wall-clock time that a Cloudflare Worker spent handling a request, measured in milliseconds.

You can use this field to identify slow Worker executions, detect performance regressions, or build rules that respond differently based on Worker processing time, such as logging requests that exceed a latency threshold.

#### Field details

| Field | Type | Description |
| --- | --- | --- |
| `cf.timings.worker_msec` | Integer | The time spent executing a Cloudflare Worker in milliseconds. Returns `0` if no Worker was invoked. |

Example filter expression:

```plaintext
cf.timings.worker_msec > 500
```

For more information, refer to the [Fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.timings.worker_msec/).

## 2026-01-27


**Control request and response body buffering in Configuration Rules**

You can now control how Cloudflare buffers HTTP request and response bodies using two new settings in [Configuration Rules](https://developers.cloudflare.com/rules/configuration-rules/).

#### Request body buffering

Controls how Cloudflare buffers HTTP request bodies before forwarding them to your origin server:

| Mode | Behavior |
| --- | --- |
| **Standard** (default) | Cloudflare can inspect a prefix of the request body for enabled functionality such as WAF and Bot Management. |
| **Full** | Buffers the entire request body before sending to origin. |
| **None** | No buffering — the request body streams directly to origin without inspection. |

#### Response body buffering

Controls how Cloudflare buffers HTTP response bodies before forwarding them to the client:

| Mode | Behavior |
| --- | --- |
| **Standard** (default) | Cloudflare can inspect a prefix of the response body for enabled functionality. |
| **None** | No buffering — the response body streams directly to the client without inspection. |

Caution

Setting body buffering to **None** may break security functionality that requires body inspection, including the Web Application Firewall (WAF) and Bot Management. Ensure that any paths where you disable buffering do not require security inspection.

#### API example

```json
{
  "action": "set_config",
  "action_parameters": {
    "request_body_buffering": "standard",
    "response_body_buffering": "none"
  }
}
```

For more information, refer to [Configuration Rules](https://developers.cloudflare.com/rules/configuration-rules/).

## 2026-01-22


**New cryptographic functions — encode\_base64() and sha256()**

Cloudflare Rulesets now includes `encode_base64()` and `sha256()` functions, enabling you to generate signed request headers directly in rule expressions. These functions support common patterns like constructing a canonical string from request attributes, computing a SHA256 digest, and Base64-encoding the result.

---

#### New functions

| Function | Description | Availability |
| --- | --- | --- |
| `encode_base64(input, flags)` | Encodes a string to Base64 format. Optional `flags` parameter: `u` for URL-safe encoding, `p` for padding (adds `=` characters to make the output length a multiple of 4, as required by some systems). By default, output is standard Base64 without padding. | All plans (in header transform rules) |
| `sha256(input)` | Computes a SHA256 hash of the input string. | Requires enablement |

Note

The `sha256()` function is available as an Enterprise add-on and requires a specific entitlement. Contact your account team to enable it.

---

#### Examples

**Encode a string to Base64 format:**

```txt
encode_base64("hello world")
```

Returns: `aGVsbG8gd29ybGQ`

**Encode a string to Base64 format with padding:**

```txt
encode_base64("hello world", "p")
```

Returns: `aGVsbG8gd29ybGQ=`

**Perform a URL-safe Base64 encoding of a string:**

```txt
encode_base64("hello world", "u")
```

Returns: `aGVsbG8gd29ybGQ`

**Compute the SHA256 hash of a secret token:**

```txt
sha256("my-token")
```

Returns a hash that your origin can validate to authenticate requests.

**Compute the SHA256 hash of a string and encode the result to Base64 format:**

```txt
encode_base64(sha256("my-token"))
```

Combines hashing and encoding for systems that expect Base64-encoded signatures.

For more information, refer to the [Functions reference](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/).

## 2026-01-20


**New functions for array and map operations**

#### New functions for array and map operations

Cloudflare Rulesets now include new functions that enable advanced expression logic for evaluating arrays and maps. These functions allow you to build rules that match against lists of values in request or response headers, enabling use cases like country-based blocking using custom headers.

---

#### New functions

| Function | Description |
| --- | --- |
| `split(source, delimiter)` | Splits a string into an array of strings using the specified delimiter. |
| `join(array, delimiter)` | Joins an array of strings into a single string using the specified delimiter. |
| `has_key(map, key)` | Returns `true` if the specified key exists in the map. |
| `has_value(map, value)` | Returns `true` if the specified value exists in the map. |

---

#### Example use cases

**Check if a country code exists in a header list:**

```txt
has_value(split(http.response.headers["x-allow-country"][0], ","), ip.src.country)
```

**Check if a specific header key exists:**

```txt
has_key(http.request.headers, "x-custom-header")
```

**Join array values for logging or comparison:**

```txt
join(http.request.headers.names, ", ")
```

For more information, refer to the [Functions reference](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/).

## 2026-01-12


**Metro code field now available in Rules**

The `ip.src.metro_code` field in the Ruleset Engine is now populated with DMA (Designated Market Area) data.

You can use this field to build rules that target traffic based on geographic market areas, enabling more granular location-based policies for your applications.

#### Field details

| Field | Type | Description |
| --- | --- | --- |
| `ip.src.metro_code` | String \| null | The metro code (DMA) of the incoming request's IP address. Returns the designated market area code for the client's location. |

Example filter expression:

```plaintext
ip.src.metro_code eq "501"
```

For more information, refer to the [Fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/ip.src.metro_code/).

## 2025-10-30


**New TCP-based fields available in Rulesets**

#### Build rules based on TCP transport and latency

Cloudflare now provides two new request fields in the Ruleset engine that let you make decisions based on whether a request used TCP and the measured TCP round-trip time between the client and Cloudflare. These fields help you understand protocol usage across your traffic and build policies that respond to network performance. For example, you can distinguish TCP from QUIC traffic or route high latency requests to alternative origins when needed.

---

#### New fields

| Field | Type | Description |
| --- | --- | --- |
| `cf.edge.client_tcp` | Boolean | Indicates whether the request used TCP. A value of true means the client connected using TCP instead of QUIC. |
| `cf.timings.client_tcp_rtt_msec` | Number | Reports the smoothed TCP round-trip time between the client and Cloudflare in milliseconds. For example, a value of 20 indicates roughly twenty milliseconds of RTT. |

Example filter expression:

```plaintext
cf.edge.client_tcp && cf.timings.client_tcp_rtt_msec < 100
```

More information can be found in the Rules language [fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/).

## 2025-06-09


**More flexible fallback handling — Custom Errors now support fetching assets returned with 4xx or 5xx status codes**

[Custom Errors](https://developers.cloudflare.com/rules/custom-errors/) can now fetch and store [assets](https://developers.cloudflare.com/rules/custom-errors/create-rules/#create-a-custom-error-asset-dashboard) and [error pages](https://developers.cloudflare.com/rules/custom-errors/#error-pages) from your origin even if they are served with a 4xx or 5xx HTTP status code — previously, only 200 OK responses were allowed.

**What’s new:**

- You can now upload error pages and error assets that return error status codes (for example, 403, 500, 502, 503, 504) when fetched.
- These assets are stored and minified at the edge, so they can be reused across multiple Custom Error rules without triggering requests to the origin.

This is especially useful for retrieving error content or downtime banners from your backend when you can’t override the origin status code.

Learn more in the [Custom Errors](https://developers.cloudflare.com/rules/custom-errors/) documentation.

## 2025-06-09


**Match Workers subrequests by upstream zone — cf.worker.upstream\_zone now supported in Transform Rules**

You can now use the [`cf.worker.upstream_zone`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.worker.upstream_zone/) field in [Transform Rules](https://developers.cloudflare.com/rules/transform/) to control rule execution based on whether a request originates from [Workers](https://developers.cloudflare.com/workers/), including subrequests issued by Workers in other zones.

![Match Workers subrequests by upstream zone in Transform Rules](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1446,height=988,format=webp/_astro/transform-rule-subrequest-matching.BeUBEN67.png)

**What's new:**

- `cf.worker.upstream_zone` is now supported in Transform Rules expressions.
- Skip or apply logic conditionally when handling [Workers subrequests](https://developers.cloudflare.com/workers/platform/limits/#subrequests).

For example, to add a header when the subrequest comes from another zone:

Text in **Expression Editor** (replace `myappexample.com` with your domain):

```txt
(cf.worker.upstream_zone != "" and cf.worker.upstream_zone != "myappexample.com")
```

Selected operation under **Modify request header**: *Set static*

**Header name**: `X-External-Workers-Subrequest`

**Value**: `1`

This gives you more granular control in how you handle incoming requests for your zone.

Learn more in the [Transform Rules](https://developers.cloudflare.com/rules/transform/) documentation and [Rules language fields](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/) reference.

## 2025-05-30


**Fine-tune image optimization — WebP now supported in Configuration Rules**

You can now enable [Polish](https://developers.cloudflare.com/images/polish/configure-polish/) with the `webp` format directly in [Configuration Rules](https://developers.cloudflare.com/rules/configuration-rules/), allowing you to optimize image delivery for specific routes, user agents, or A/B tests — without applying changes zone-wide.

**What’s new:**

- [WebP](https://developers.cloudflare.com/images/polish/configure-polish/#webp) is now a supported [value](https://developers.cloudflare.com/rules/configuration-rules/settings/#polish) in the **Polish** setting for Configuration Rules.

This gives you more precise control over how images are compressed and delivered, whether you're targeting modern browsers, running experiments, or tailoring performance by geography or device type.

Learn more in the [Polish](https://developers.cloudflare.com/images/polish/) and [Configuration Rules](https://developers.cloudflare.com/rules/configuration-rules/) documentation.

## 2025-05-09


**More ways to match — Snippets now support Custom Lists, Bot Score, and WAF Attack Score**

You can now use IP, Autonomous System (AS), and Hostname [custom lists](https://developers.cloudflare.com/waf/tools/lists/custom-lists/) to route traffic to [Snippets](https://developers.cloudflare.com/rules/snippets/) and [Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/), giving you greater precision and control over how you match and process requests at the edge.

In Snippets, you can now also match on [Bot Score](https://developers.cloudflare.com/bots/concepts/bot-score/) and [WAF Attack Score](https://developers.cloudflare.com/waf/detections/attack-score/), unlocking smarter edge logic for everything from request filtering and mitigation to [tarpitting](https://developers.cloudflare.com/rules/snippets/examples/slow-suspicious-requests/) and logging.

**What’s new:**

- [Custom lists](https://developers.cloudflare.com/waf/tools/lists/custom-lists/) matching – Snippets and Cloud Connector now support user-created IP, AS, and Hostname lists via dashboard or [Lists API](https://developers.cloudflare.com/api/resources/rules/subresources/lists/methods/list/). Great for shared logic across zones.
- [Bot Score](https://developers.cloudflare.com/bots/concepts/bot-score/) and [WAF Attack Score](https://developers.cloudflare.com/waf/detections/attack-score/) – Use Cloudflare’s intelligent traffic signals to detect bots or attacks and take advanced, tailored actions with just a few lines of code.

![New fields in Snippets](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1383,height=1351,format=webp/_astro/snippets-lists-scores.D05l6zgc.png)

These enhancements unlock new possibilities for building smarter traffic workflows with minimal code and maximum efficiency.

Learn more in the [Snippets](https://developers.cloudflare.com/rules/snippets/) and [Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/) documentation.

## 2025-04-24


**Custom Errors are now Generally Available**

[Custom Errors](https://developers.cloudflare.com/rules/custom-errors/) are now generally available for all paid plans — bringing a unified and powerful experience for customizing error responses at both the zone and account levels.

You can now manage **Custom Error Rules**, **Custom Error Assets**, and redesigned **Error Pages** directly from the Cloudflare dashboard. These features let you deliver tailored messaging when errors occur, helping you maintain brand consistency and improve user experience — whether it’s a 404 from your origin or a security challenge from Cloudflare.

What's new:

- **Custom Errors are now GA** – Available on all paid plans and ready for production traffic.
- **UI for Custom Error Rules and Assets** – Manage your zone-level rules from the Rules > Overview and your zone-level assets from the Rules > Settings tabs.
- **Define inline content or upload assets** – Create custom responses directly in the rule builder, upload new or reuse previously stored assets.
- **Refreshed UI and new name for Error Pages** – Formerly known as “Custom Pages,” Error Pages now offer a cleaner, more intuitive experience for both zone and account-level configurations.
- **Powered by Ruleset Engine** – Custom Error Rules support [conditional logic](https://developers.cloudflare.com/ruleset-engine/rules-language/) and override Error Pages for 500 and 1000 class errors, as well as errors originating from your origin or [other Cloudflare products](https://developers.cloudflare.com/ruleset-engine/reference/phases-list/). You can also configure [Response Header Transform Rules](https://developers.cloudflare.com/rules/transform/response-header-modification/) to add, change, or remove HTTP headers from responses returned by Custom Error Rules.

Learn more in the [Custom Errors documentation](https://developers.cloudflare.com/rules/custom-errors/).

## 2025-04-09


**Cloudflare Snippets are now Generally Available**
![Cloudflare Snippets are now GA](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1999,height=1126,format=webp/_astro/snippets-ga.BJr3csvv.png)

[Cloudflare Snippets](https://developers.cloudflare.com/rules/snippets/) are now generally available at no extra cost across all paid plans — giving you a fast, flexible way to programmatically control HTTP traffic using lightweight JavaScript.

You can now use Snippets to modify HTTP requests and responses with confidence, reliability, and scale. Snippets are production-ready and deeply integrated with Cloudflare Rules, making them ideal for everything from quick dynamic header rewrites to advanced routing logic.

What's new:

- **Snippets are now GA** – Available at no extra cost on all Pro, Business, and Enterprise plans.
- **Ready for production** – Snippets deliver a production-grade experience built for scale.
- **Part of the Cloudflare Rules platform** – Snippets inherit request modifications from other Cloudflare products and support sequential execution, allowing you to run multiple Snippets on the same request and apply custom modifications step by step.
- **Trace integration** – Use [Rules simulator](https://developers.cloudflare.com/rules/simulator/) to see which Snippets were triggered on a request — helping you understand traffic flow and debug more effectively.![Snippets shown in Cloudflare Trace results](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=800,height=334,format=webp/_astro/snippets-ga-trace.WlCshaFo.gif)

Learn more in the [launch blog post ↗︎](https://blog.cloudflare.com/snippets/).

## 2025-02-12


**Increased Cloudflare Rules limits**

We have upgraded and streamlined [Cloudflare Rules](https://developers.cloudflare.com/rules/) limits across all plans, simplifying rule management and improving scalability for everyone.

**New limits by product:**

- [Bulk Redirects](https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/)
  - Free: **20** → **10,000** URL redirects across lists
  - Pro: **500** → **25,000** URL redirects across lists
  - Business: **500** → **50,000** URL redirects across lists
  - Enterprise: **10,000** → **1,000,000** URL redirects across lists
- [Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/)
  - Free: **5** → **10** connectors
  - Enterprise: **125** → **300** connectors
- [Custom Errors](https://developers.cloudflare.com/rules/custom-errors/)
  - Pro: **5** → **25** error assets and rules
  - Business: **20** → **50** error assets and rules
  - Enterprise: **50** → **300** error assets and rules
- [Snippets](https://developers.cloudflare.com/rules/snippets/)
  - Pro: **10** → **25** code snippets and rules
  - Business: **25** → **50** code snippets and rules
  - Enterprise: **50** → **300** code snippets and rules
- [Cache Rules](https://developers.cloudflare.com/cache/how-to/cache-rules/), [Configuration Rules](https://developers.cloudflare.com/rules/configuration-rules/), [Compression Rules](https://developers.cloudflare.com/rules/compression-rules/), [Origin Rules](https://developers.cloudflare.com/rules/origin-rules/), [Single Redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/), and [Transform Rules](https://developers.cloudflare.com/rules/transform/)
  - Enterprise: **125** → **300** rules

Gradual rollout

Limits are updated gradually. Some customers may still see previous limits until the rollout is fully completed in the first half of 2025.

## 2025-02-11


**Custom Errors (beta): Stored Assets & Account-level Rules**

We're introducing [Custom Errors](https://developers.cloudflare.com/rules/custom-errors/) (beta), which builds on our existing Custom Error Responses feature with new asset storage capabilities.

This update allows you to store externally hosted error pages on Cloudflare and reference them in custom error rules, eliminating the need to supply inline content.

This brings the following new capabilities:

- **Custom error assets** – Fetch and store external error pages at the edge for use in error responses.
- **Account-Level custom errors** – Define error handling rules and assets at the account level for consistency across multiple zones. Zone-level rules take precedence over account-level ones, and assets are not shared between levels.

You can use Cloudflare API to upload your existing assets for use with Custom Errors:

```bash
curl "https://api.cloudflare.com/client/v4/zones/{zone_id}/custom_pages/assets" \
--header "Authorization: Bearer <API_TOKEN>" \
--header 'Content-Type: application/json' \
--data '{
  "name": "maintenance",
  "description": "Maintenance template page",
  "url": "https://example.com/"
}'
```

You can then reference the stored asset in a Custom Error rule:

```bash
curl --request PUT \
"https://api.cloudflare.com/client/v4/zones/{zone_id}/rulesets/phases/http_custom_errors/entrypoint" \
--header "Authorization: Bearer <API_TOKEN>" \
--header 'Content-Type: application/json' \
--data '{
  "rules": [
		{
			"action": "serve_error",
			"action_parameters": {
				"asset_name": "maintenance",
				"content_type": "text/html",
				"status_code": 503
			},
			"enabled": true,
			"expression": "http.request.uri.path contains \"error\""
		}
	]
}'
```

## 2025-01-29


**New Snippets Code Editor**

The new [Snippets](https://developers.cloudflare.com/rules/snippets/) code editor lets you edit Snippet code and rule in one place, making it easier to test and deploy changes without switching between pages.

![New Snippets code editor](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=3446,height=1690,format=webp/_astro/snippets-new-editor.CaoIu2_-.png)

What’s new:

- **Single-page editing for code and rule** – No need to jump between screens.
- **Auto-complete & syntax highlighting** – Get suggestions and avoid mistakes.
- **Code formatting & refactoring** – Write cleaner, more readable code.

Try it now in [Rules > Snippets ↗︎](https://dash.cloudflare.com/?to=/:account/:zone/rules/snippets).

## 2025-01-09


**New Rules Overview Interface**

**Rules Overview** gives you a single page to manage all your [Cloudflare Rules](https://developers.cloudflare.com/rules/).

What you can do:

- **See all your rules in one place** – No more clicking around.
- **Find rules faster** – Search by name.
- **Understand execution order** – See how rules run in sequence.
- **Debug easily** – Use [Rules simulator](https://developers.cloudflare.com/rules/simulator/) without switching tabs.

Check it out in [Rules > Overview ↗︎](https://dash.cloudflare.com/?to=/:account/:zone/rules/overview).

## 2024-12-11


**Terraform Support for Snippets**

Now, you can manage [Cloudflare Snippets](https://developers.cloudflare.com/rules/snippets/) with [Terraform](https://developers.cloudflare.com/terraform/). Use infrastructure-as-code to deploy and update Snippet code and rules without manual changes in the dashboard.

Example Terraform configuration:

```tf
resource "cloudflare_snippet" "my_snippet" {
	zone_id  = "<ZONE_ID>"
	name = "my_test_snippet_1"
	main_module = "file1.js"
	files {
		name = "file1.js"
		content = file("file1.js")
	}
}

resource "cloudflare_snippet_rules" "cookie_snippet_rule" {
	zone_id  = "<ZONE_ID>"
	rules {
		enabled = true
		expression = "http.cookie eq \"a=b\""
		description = "Trigger snippet on specific cookie"
		snippet_name = "my_test_snippet_1"
	}
	depends_on = [cloudflare_snippet.my_snippet]
}
```

Learn more in the [Configure Snippets using Terraform](https://developers.cloudflare.com/rules/snippets/create-terraform/) documentation.

## 2024-11-22


**Cloud Connector Now Supports R2**

Now, you can use [Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/) to route traffic to your [R2 buckets](https://developers.cloudflare.com/r2/) based on URLs, headers, geolocation, and more.

Example setup:

```bash
curl --request PUT \
"https://api.cloudflare.com/client/v4/zones/{zone_id}/cloud_connector/rules" \
--header "Authorization: Bearer <API_TOKEN>" \
--header "Content-Type: application/json" \
--data '[
  {
    "expression": "http.request.uri.path wildcard \"/images/*\"",
    "provider": "cloudflare_r2",
    "description": "Connect to R2 bucket containing images",
    "parameters": {
      "host": "mybucketcustomdomain.example.com"
    }
  }
]'
```

Get started using [Cloud Connector](https://developers.cloudflare.com/rules/cloud-connector/) documentation.

## 2024-10-23


**Simplified UI for URL Rewrites**

It’s now easy to create **wildcard-based [URL Rewrites](https://developers.cloudflare.com/rules/transform/url-rewrite/)**. No need for complex functions—just define your patterns and go.

![Rules Overview Interface](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1158,height=1305,format=webp/_astro/create-url-rewrite-rule.DIgpB8IB.png)

What’s improved:

- **Full wildcard support** – Create rewrite patterns using intuitive interface.
- **Simplified rule creation** – No need for complex functions.

Try it via [creating a Rewrite URL rule in the dashboard](https://developers.cloudflare.com/rules/transform/url-rewrite/create-dashboard/#wildcard-pattern-parameters).

## 2024-09-20

**Automatic DNS Validation for Cloudflare Rules**

The Cloudflare dashboard now automatically validates [DNS records ↗︎](https://developers.cloudflare.com/dns/proxy-status/) and [Cloudflare for SaaS custom hostnames ↗︎](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/domain-support/) for rules targeting specific hostnames or URLs. To prevent misconfigured rules and ensure smoother deployments, you will get proactive warnings for missing or misconfigured DNS records and custom hostnames.

## 2024-09-17

**Compression Rules available to all plans with Zstandard support**

[Compression Rules ↗︎](https://developers.cloudflare.com/rules/compression-rules/) now support Zstandard compression and are available in all Cloudflare plans. Users in the Free plan will gradually get access throughout 2024.

## 2024-09-13

**Snippets now available in beta**

[Cloudflare Snippets ↗︎](https://developers.cloudflare.com/rules/snippets/) have transitioned from alpha to beta.

## 2024-09-10

**wildcard\_replace() function now supported in URL rewrites**

You can now use the [`wildcard_replace()` ↗︎](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#wildcard_replace) function in rewrite expressions of [URL rewrites ↗︎](https://developers.cloudflare.com/rules/transform/url-rewrite/).

## 2024-09-05

**New Rules Templates for one-click rule creation**

The new **Rules** > **Templates** page in the Cloudflare dashboard allows you to create common rules with a single click, featuring dozens of pre-built templates. You can also access these templates directly from each product's rule builder. Also, explore the [Examples gallery ↗︎](https://developers.cloudflare.com/rules/examples/) in the developer docs for real-world use cases and inspiration.

## 2024-08-22

**Simplified UI for Single Redirects with wildcard support**

The simplified UI for [Single Redirects ↗︎](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/) is now available to all users, making URL redirects easier and more intuitive. This update builds on the recent [wildcard support ↗︎](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#wildcard_replace) in Ruleset Engine products. Access the new UI under **Rules > Redirect Rules**. Learn more about wildcard support and our open-source Rust crate in the [blog post ↗︎](https://blog.cloudflare.com/wildcard-rules).

## 2024-08-20

**Cloud Connector now available to all customers**

Cloud Connector (beta) is now available to all customers. For setup details, refer to the [documentation ↗︎](https://developers.cloudflare.com/rules/cloud-connector/), explore [examples ↗︎](https://developers.cloudflare.com/rules/cloud-connector/examples/), and check out the [blog post ↗︎](https://blog.cloudflare.com/cloud-connector).

## 2024-08-16

**Cloud Connector now available to all free customers**

Cloud Connector (beta) is now available to all free and a subset of paid customers. This rollout will be [gradually extended ↗︎](https://developers.cloudflare.com/rules/cloud-connector/#availability) to all Cloudflare users, simplifying multi-cloud management and enhancing integration with Cloudflare's Connectivity Cloud. For more information, refer to the [blog post ↗︎](https://blog.cloudflare.com/cloud-connector).

## 2024-08-12

**Cloudflare Snippets limits have been upgraded**

Cloudflare Snippets (alpha) now allow multiple subrequests depending on your plan. For more information, refer to the [Availability ↗︎](https://developers.cloudflare.com/rules/snippets/#availability).

## 2024-07-31

**Wildcard support added to Ruleset Engine products**

Wildcards are now supported across our Ruleset Engine-based products, including Single Redirects, Cache Rules, Transform Rules, WAF, Waiting Room, and more:

- You can now use the `wildcard` and `strict wildcard` operators with any string field in the Ruleset Engine, such as full URI, host, headers, cookies, user-agent, and country. For more details, refer to [Operators ↗︎](https://developers.cloudflare.com/ruleset-engine/rules-language/operators/) and [Wildcard matching ↗︎](https://developers.cloudflare.com/ruleset-engine/rules-language/operators/#wildcard-matching).
- In [Single Redirects ↗︎](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/), the `wildcard_replace()` function allows you to use segments matched by the `wildcard` and `strict wildcard` operators in redirect URL targets. For more information, refer to [Functions ↗︎](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#wildcard_replace).

## 2024-07-01

**Cloudflare Snippets now available to all paid customers**

Cloudflare Snippets (alpha) are now available to all paid customers.

## 2024-06-03

**Cloudflare Snippets now available to all Enterprise customers**

Cloudflare Snippets (alpha) are now available to all Enterprise customers. Customers in other paid plans will gradually get access throughout 2024.

## 2024-05-14

**Page Rules migration**

The [Page Rules migration guide ↗︎](https://developers.cloudflare.com/rules/reference/page-rules-migration/) is now available for users interested in transitioning to modern Rules features instead of Page Rules. Explore the guide for detailed instructions on migrating your configurations.

## 2024-05-13

**New Configuration Rules setting for Web Analytics (RUM)**

You can now turn off Cloudflare Web Analytics, also known as Real User Monitoring (RUM), for specific requests using a configuration rule.

## 2024-04-29

**New Configuration Rules setting for Cloudflare Fonts**

You can now turn on or off Cloudflare Fonts for specific requests using a configuration rule.

## 2024-03-22

**New TLS fields in rule expressions**

Customers can now use new fields `cf.tls_client_hello_length` (the length of the client hello message sent in a TLS handshake), `cf.tls_client_random` (the value of the 32-byte random value provided by the client in a TLS handshake), and `cf.tls_client_extensions_sha1` (the SHA-1 fingerprint of TLS client extensions) in various products built on Ruleset Engine.

## 2024-03-20

**Origin Rules now allow port numbers in Host Header Override**

Customers can now use arbitrary port numbers in Host Header Override in Origin Rules. Previously, only hostname was allowed as a value (for example, `example.com`). Now, you can set the value to `hostname:port` (for example, `example.com:1234`) as well.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://developers.cloudflare.com/rules/changelog/#page","headline":"Rules changelog","description":"Track the latest updates and changes to Cloudflare Rules features.","url":"https://developers.cloudflare.com/rules/changelog/","inLanguage":"en","image":"https://developers.cloudflare.com/rules/changelog/og.png?v=0e682d94f4e7c306","dateModified":"2026-04-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
