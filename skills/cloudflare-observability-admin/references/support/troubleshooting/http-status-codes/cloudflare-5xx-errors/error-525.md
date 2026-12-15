---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Troubleshoot HTTP 525 error responses.
title: Error 525
image: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/og.png?v=e030976cf6fb6896
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/support/llms.txt
> Use this file to discover all available pages before exploring further.

# Error 525

## Error 525: SSL handshake failed

Cloudflare can return `525` when the [TLS handshake ↗︎](https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/) with an origin fails.

This error can occur whenever Cloudflare uses TLS to connect to a destination. Examples include HTTPS requests from Workers and origin connections in **Full**, **Full (strict)**, or **Strict (SSL-Only Origin Pull)** mode.

With [Flexible](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/flexible/), Cloudflare uses HTTP to reach the origin for HTTPS requests on port `443`. On other supported HTTPS ports, such as `8443`, Cloudflare uses **Full** mode and can return `525`.

### Common causes

- The origin stops the handshake before it sends a certificate.
- The origin does not accept the hostname that Cloudflare sends through SNI.
- Cloudflare and the origin have no TLS version, [cipher suite](https://developers.cloudflare.com/ssl/origin-configuration/cipher-suites/), or [key exchange group](#key-exchange-compliance-requirements) in common.

### Resolution

Compare the time of the `525` error with the TLS errors in your origin server logs. Make sure that your server can present a certificate for the hostname that Cloudflare requests. Compare the TLS versions, cipher suites, and key exchange groups that each side supports.

For related origin connection errors, refer to the matching error.

| What happened | Error |
| --- | --- |
| The origin refused the connection. | [521](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-521/) |
| The connection or TLS handshake with the origin timed out. | [522](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/) |
| In a strict mode, Cloudflare received a certificate that failed validation. For example, the hostname did not match. | [526](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-526/) |

Note

For intermittent errors, [enable Apache TLS logging ↗︎](https://cwiki.apache.org/confluence/display/HTTPD/DebuggingSSLProblems#Enable_SSL_logging) or [increase the nginx error log level ↗︎](https://docs.nginx.com/nginx/admin-guide/monitoring/logging/).

If your origin needs a certificate, you can install a [Cloudflare Origin CA certificate](https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/). If your origin IP address changes often, refer to [Dynamic DNS updates](https://developers.cloudflare.com/dns/manage-dns-records/how-to/managing-dynamic-ip-addresses/).

### Diagnose with Origin Analytics

Use [Origin Analytics](https://developers.cloudflare.com/speed/origin-analytics/) to check whether SSL handshake failures are affecting specific endpoints. The **Origin status codes** chart shows when Cloudflare received no HTTP response from your origin (`originResponseStatus` of `0`), which can indicate TLS negotiation failures. Cross-reference these timestamps with your origin SSL error logs to pinpoint the cause.

### Key exchange compliance requirements

In the dashboard, go to **SSL/TLS** > **Overview** > **Configure** > **Origin connection & post-quantum encryption**. Turning off **Automatic key exchange** leaves the compliance requirements in place.

A TLS 1.3 handshake fails if the server supports none of the groups that Cloudflare offers. For example, Cloudflare can return `525` in these cases.

- You select **Post-quantum hybrid** and the server supports only classical groups.
- You select **FIPS** and the server supports only `X25519`.
- You select both and the server supports no hybrid group that meets both requirements.

Before TLS 1.3, a server needs ECDHE to meet the **FIPS** requirement. Static RSA key exchange does not meet that requirement. An RSA certificate can still work with ECDHE-RSA.

Review every server behind the hostname and any third-party APIs that [Workers](https://developers.cloudflare.com/workers/) call through `fetch()`. If only some requests fail, compare the groups that each server supports.

Configure the affected destinations to meet your requirements. If your policy permits it, clear the incompatible requirement and select **Save**.

Note

Cloudflare does not recommend a specific compliance setting. The appropriate choice depends on your organization's compliance obligations. For details, refer to [Automatic key exchange](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/#page","headline":"Error 525","description":"Troubleshoot HTTP 525 error responses.","url":"https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/","inLanguage":"en","image":"https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/og.png?v=e030976cf6fb6896","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
