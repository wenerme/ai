---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Full (strict) follows the visitor's request scheme and validates the origin certificate when connecting over HTTPS.
title: Full (strict)
image: https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/og.png?v=f028c46a8cda0214
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ssl/llms.txt
> Use this file to discover all available pages before exploring further.

# Full (strict)

Like [Full mode](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full/), **Full (strict)** connects to the origin over HTTP for HTTP requests and HTTPS for HTTPS requests. On HTTPS connections, Cloudflare also validates the origin certificate.

```
flowchart LR
    accTitle: Full - Strict SSL/TLS Encryption
    accDescr: For an HTTPS request, Cloudflare encrypts both connections and validates the origin certificate.
    A[Visitor] <--Encrypted--> B((Cloudflare))<--Encrypted--> C[("Origin server (verified) #9989;")]

```

## Use when

Choose **Full (strict)** when your origin meets the certificate requirements below. Enterprise customers who require HTTPS to the origin even for HTTP visits can use [Strict (SSL-Only Origin Pull)](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/ssl-only-origin-pull/).

Your origin certificate must meet all of the following requirements.

- It is within its validity period, meaning `notBeforeDate < now() < notAfterDate`.
- It chains to a trusted certificate authority (CA). By default, this can be a [publicly trusted CA ↗︎](https://github.com/cloudflare/cfssl_trust) or [Cloudflare Origin CA](https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/). If you upload CAs to a [Custom Origin Trust Store](https://developers.cloudflare.com/ssl/origin-configuration/custom-origin-trust-store/), Cloudflare uses the uploaded CAs in place of the default trust store.
- A DNS name in the Subject Alternative Name (SAN) extension matches the requested or target hostname. Cloudflare uses the Common Name (CN) only if the certificate has no SAN extension.

Note

You can also set up [Authenticated Origin Pulls](https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/). Your origin can then verify the client certificate that Cloudflare presents on HTTPS connections.

## Required setup

### Prerequisites

Before enabling **Full (strict)** mode, make sure your origin:

- Allows HTTPS connections on port `443`.
- Presents a certificate matching the requirements above.

Otherwise, your visitors may experience a [526 error](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-526/).

### Process

To change your encryption mode in the dashboard:

1. In the Cloudflare dashboard, go to the **SSL/TLS Overview** page. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls)
2. Select **Configure**.
3. Under **Encryption mode**, select the individual mode that you want to use.
4. Select **Save** in the **Encryption mode** section.

To let Cloudflare manage upgrades, use [Automatic SSL/TLS](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/#automatic-ssltls-default). This schedules a scan. It does not switch your zone to a specific mode when you select **Save**.

To manage the mode yourself, first set [Automatic SSL/TLS](https://developers.cloudflare.com/api/resources/ssl/subresources/automatic_upgrader/methods/patch/) to `custom`. This stops automatic upgrades. Changing the zone to a less secure mode also disables automatic upgrades.

Then send a [`PATCH`](https://developers.cloudflare.com/api/resources/zones/subresources/settings/methods/edit/) request to `/zones/{zone_id}/settings/ssl`. Set `value` to `off`, `flexible`, `full`, `strict`, or `origin_pull`. Use `strict` for **Full (strict)**. Only Enterprise zones can use `origin_pull` for **Strict (SSL-Only Origin Pull)**.

## Limitations

Depending on your origin configuration, you may have to adjust settings to avoid [Mixed Content errors](https://developers.cloudflare.com/ssl/troubleshooting/mixed-content-errors/) or [redirect loops](https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/#page","headline":"Full (strict)","description":"Full (strict) follows the visitor's request scheme and validates the origin certificate when connecting over HTTPS.","url":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/og.png?v=f028c46a8cda0214","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
