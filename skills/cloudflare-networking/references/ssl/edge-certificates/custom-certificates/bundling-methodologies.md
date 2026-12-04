---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Certificate chain bundling options for custom certificates.
title: Bundle methodologies
image: https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/bundling-methodologies/og.png?v=29995444f1549909
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ssl/llms.txt
> Use this file to discover all available pages before exploring further.

# Bundle methodologies

When an SSL certificate is deployed to Cloudflare's global network, it may be augmented with intermediate and root certificates to assist the user agent in finding a chain to a publicly trusted root.

You can control the mechanics of how certificates are bundled by specifying a bundling methodology.

## Intermediate and root certificates

Cloudflare maintains the intermediate and root certificates used for bundling in a public [GitHub repository ↗︎](https://github.com/cloudflare/cfssl_trust) (Cloudflare's trust store).

Cloudflare removes certificates from the trust store when they expire. New roots, intermediates, and cross-signed certificates are added after review by Cloudflare. If a certificate your CA uses is missing, open an issue in the [trust store repository ↗︎](https://github.com/cloudflare/cfssl_trust/issues), or contact [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/) or your account team.

Expiration values for these certificates may appear in the `expires_on` field when you use the [Analyze Certificate endpoint](https://developers.cloudflare.com/api/resources/ssl/subresources/analyze/methods/create/) - often when the methodology you specify is [Compatible](#compatible). However, these expiration values reflect intermediate and root certificates - which are handled by Cloudflare -, not the leaf certificate you would have previously uploaded to Cloudflare.

## How Cloudflare builds the certificate chain

Cloudflare builds the certificate chain once, when you [upload](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/uploading/#upload-a-custom-certificate) or [update](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/uploading/#update-or-renew-an-existing-custom-certificate) a custom certificate. The resulting chain is stored and served to clients as-is. It is not rebuilt for each connection.

This means that:

- Changes to Cloudflare's trust store, such as a newly added cross-signed certificate, do not affect custom certificates that are already deployed.
- To pick up a newer chain, update the existing certificate (in the dashboard, **Replace SSL certificate and key**, or a `PATCH` request through the API). Replacing the certificate in an existing custom certificate triggers a new chain build.

When you use Compatible or Modern, Cloudflare selects the intermediates itself:

- Intermediate certificates you upload are not guaranteed to be part of the final chain, including cross-signed certificates.
- If the chain for your leaf certificate is in the trust store, Cloudflare builds it from the trust store, and the result is the same each time you upload the certificate.
- If the chain cannot be completed from the trust store, Cloudflare may follow the Authority Information Access (AIA) URLs in the certificate to fetch the missing intermediates, or use intermediate certificates previously submitted to Cloudflare. In this case, the served chain may not match what you would build from the public repository.

This is expected behavior. If you must ensure the chain you upload is the one used, select [User-defined](#user-defined).

## Methodologies

### Compatible

Compatible is the default methodology and uses common and well distributed intermediate certificates to complete the chain. Cloudflare builds the chain toward the oldest trusted root certificate available, so that the resulting bundle is compatible with as many clients as possible. This may result in a longer chain.

The related value for the `bundle_method` parameter when using the [API](https://developers.cloudflare.com/api/resources/custom_certificates/methods/create/) is `ubiquitous`.

### Modern

Modern consists of attempts to make the chain as efficient as possible, by building the shortest chain to a trusted root, often by using newer or fewer intermediate certificates.

The related value for the `bundle_method` parameter when using the [API](https://developers.cloudflare.com/api/resources/custom_certificates/methods/create/) is `optimal`.

Note

For many certificates, especially those whose CA has a single, simple chain, Compatible and Modern produce the same chain. The difference shows when a certificate has several valid paths, for example a path to a newer root and a cross-signed path to an older root.

### User-defined

User-defined allows you to paste your own certificate chain and present that bundle to clients exactly as uploaded. If you are using a self-signed certificate (not recommended), you must use this mode.

When using User-defined, you are responsible for the chain. Paste the certificates in this order:

1. Leaf certificate
2. Intermediate certificate(s), in order, ending with the certificate signed by the root
3. Cross-signed certificate, if your clients require it

You do not need to include the root certificate.

The related value for the `bundle_method` parameter when using the [API](https://developers.cloudflare.com/api/resources/custom_certificates/methods/create/) is `force`.

## Choose a bundle method

| Situation | Recommended method |
| --- | --- |
| Certificate from a widely trusted CA, standard browser and OS clients | Compatible |
| You want the shortest chain and your clients are modern | Modern |
| You want to control the chain of trust that is served (for example, to include a cross-signed certificate for older clients) | User-defined |
| Self-signed or privately issued certificate | User-defined |

## Check the served chain

After the certificate is active, you can check the chain that Cloudflare serves for a hostname:

```bash
openssl s_client -connect <HOSTNAME>:443 -servername <HOSTNAME> -showcerts </dev/null
```

Each certificate in the chain is listed with its subject (`s:`) and issuer (`i:`).

Note

Custom certificates have a high priority, but another certificate can still take precedence for a hostname, for example a different custom certificate. If the served certificate is not the one you expect, refer to [Certificate and hostname priority](https://developers.cloudflare.com/ssl/reference/certificate-and-hostname-priority/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/bundling-methodologies/#page","headline":"Bundle methodologies","description":"Certificate chain bundling options for custom certificates.","url":"https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/bundling-methodologies/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/bundling-methodologies/og.png?v=29995444f1549909","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
