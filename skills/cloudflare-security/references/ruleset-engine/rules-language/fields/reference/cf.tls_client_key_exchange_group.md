---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: The TLS key exchange group negotiated between the browser or client and Cloudflare.
title: cf.tls_client_key_exchange_group
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

# cf.tls\_client\_key\_exchange\_group

`cf.tls_client_key_exchange_group` `String`

The TLS key exchange group negotiated between the browser or client and Cloudflare.

Examples include `X25519`, `P-256`, and the [hybrid post-quantum group `X25519MLKEM768`](https://developers.cloudflare.com/ssl/post-quantum-cryptography/#hybrid-key-agreement). The field describes the client connection to Cloudflare. For the connection from Cloudflare to your origin, use [`cf.tls_origin_key_exchange_group`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_origin_key_exchange_group/).

The field returns `UNK` if TLS metadata is present but the group is unknown, `NONE` if no named group was negotiated, or an empty string (`""`) if client TLS metadata is unavailable.

In a [WAF custom rule](https://developers.cloudflare.com/waf/custom-rules/), you can match the group alongside the request path. The rule acts on the HTTP request after the TLS handshake. A [minimum TLS version setting](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/minimum-tls/) applies to the entire hostname because the request path is unavailable during the handshake.

To forward the group to your origin, use a [Request Header Transform Rule](https://developers.cloudflare.com/rules/transform/request-header-modification/) to set an HTTP request header, such as `X-TLS-Key-Exchange-Group`, with `cf.tls_client_key_exchange_group` as its dynamic value.

In Workers, the same value is available as [`request.cf.tlsClientKeyExchangeGroup`](https://developers.cloudflare.com/workers/runtime-apis/request/#incomingrequestcfproperties).

Example value:

```txt
"X25519MLKEM768"
```

Categories:
- Request
- SSL/TLS

Was this helpful?

YesNo

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_client_key_exchange_group/#page","headline":"cf.tls_client_key_exchange_group","description":"The TLS key exchange group negotiated between the browser or client and Cloudflare.","url":"https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.tls_client_key_exchange_group/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
