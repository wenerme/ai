---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review a list of cipher suites that Cloudflare presents to origins during an SSL/TLS handshake.
title: Cipher suites
image: https://developers.cloudflare.com/ssl/origin-configuration/cipher-suites/og.png?v=fe58c9d8c0a984ce
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ssl/llms.txt
> Use this file to discover all available pages before exploring further.

# Cipher suites

Refer to the following list to know what cipher suites Cloudflare presents to origin servers during an SSL/TLS handshake.

Note

Refer to [cipher suites supported at Cloudflare's global network](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/cipher-suites/supported-cipher-suites/) to know what cipher suites Cloudflare presents to browsers and other user agents.

This table lists the default cipher suites. The order can vary. [Origin key exchange requirements](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/#compliance-requirements) can change which suites Cloudflare offers.

## Supported cipher suites by protocol

| Cipher name | TLS 1.0 | TLS 1.1 | TLS 1.2 | TLS 1.3 |
| --- | --- | --- | --- | --- |
| TLS\_AES\_128\_GCM\_SHA256 <sup>[1](#user-content-fn-1)</sup> | ❌ | ❌ | ❌ | ✅ |
| TLS\_AES\_256\_GCM\_SHA384 <sup>[1](#user-content-fn-1)</sup> | ❌ | ❌ | ❌ | ✅ |
| TLS\_CHACHA20\_POLY1305\_SHA256 <sup>[1](#user-content-fn-1)</sup> | ❌ | ❌ | ❌ | ✅ |
| ECDHE-ECDSA-AES128-GCM-SHA256 | ❌ | ❌ | ✅ | ❌ |
| ECDHE-ECDSA-AES256-GCM-SHA384 | ❌ | ❌ | ✅ | ❌ |
| ECDHE-RSA-AES128-GCM-SHA256 | ❌ | ❌ | ✅ | ❌ |
| ECDHE-RSA-AES256-GCM-SHA384 | ❌ | ❌ | ✅ | ❌ |
| ECDHE-RSA-AES128-SHA | ✅ | ✅ | ✅ | ❌ |
| AES128-GCM-SHA256 | ❌ | ❌ | ✅ | ❌ |
| AES256-GCM-SHA384 | ❌ | ❌ | ✅ | ❌ |
| AES128-SHA | ✅ | ✅ | ✅ | ❌ |
| AES256-SHA | ✅ | ✅ | ✅ | ❌ |
| DES-CBC3-SHA | ✅ | ✅ | ✅ | ❌ |

### TLS 1.3 cipher suites

In [TLS 1.3 ↗︎](https://www.rfc-editor.org/rfc/rfc8446.html), cipher suites specify the record protection algorithm and hash. Key agreement and authentication are negotiated separately. A TLS 1.3 cipher suite name alone cannot tell you whether a connection used hybrid key exchange.

The same TLS 1.3 cipher suite can appear under different names. Use this table to compare the standard names with the names you see in logs.

| Standard name | Alias |
| --- | --- |
| `TLS_AES_128_GCM_SHA256` | `AEAD-AES128-GCM-SHA256` |
| `TLS_AES_256_GCM_SHA384` | `AEAD-AES256-GCM-SHA384` |
| `TLS_CHACHA20_POLY1305_SHA256` | `AEAD-CHACHA20-POLY1305-SHA256` |

## Match on origin

Your origin chooses a mutually supported cipher suite. Configure it to support suites and TLS versions that meet your security requirements. For TLS 1.3, also check the [key agreement groups your origin supports](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/#origin-server).

## Footnotes

1. Refer to [TLS 1.3 cipher suites](#tls-13-cipher-suites) for details. [↩](#user-content-fnref-1) [↩<sup>2</sup>](#user-content-fnref-1-2) [↩<sup>3</sup>](#user-content-fnref-1-3)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/origin-configuration/cipher-suites/#page","headline":"Cipher suites","description":"Review a list of cipher suites that Cloudflare presents to origins during an SSL/TLS handshake.","url":"https://developers.cloudflare.com/ssl/origin-configuration/cipher-suites/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/origin-configuration/cipher-suites/og.png?v=fe58c9d8c0a984ce","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["TLS"]}
```
