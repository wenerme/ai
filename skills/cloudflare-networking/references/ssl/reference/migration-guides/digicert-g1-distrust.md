---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn how the DigiCert G1 root distrust may affect your Cloudflare configuration.
title: DigiCert Legacy Root (G1) distrust by major browsers
image: https://developers.cloudflare.com/ssl/reference/migration-guides/digicert-g1-distrust/og.png?v=aecabf405fc6a0a7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ssl/llms.txt
> Use this file to discover all available pages before exploring further.

# DigiCert Legacy Root (G1) distrust by major browsers

Browsers and operating systems are completing the removal of DigiCert's legacy G1 root certificates from their trust stores, effective **April 15, 2026**.

DigiCert announced this planned deprecation in 2023 and has been issuing certificates from their newer G2 roots since 2020.

Since DigiCert is not within the [certificate authorities](https://developers.cloudflare.com/ssl/reference/certificate-authorities/) used by Cloudflare, this change may only affect customers who upload [custom certificates](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/) issued from DigiCert G1 roots.

## The change

The primary root being distrusted is **DigiCert Global Root CA**. The distrust also affects other legacy G1 intermediates cross-signed from this root.

DigiCert Global Root G2 and G3 remain fully trusted. Certificates that chain to G2 are unaffected.

Refer to [DigiCert's root and intermediate CA certificate updates ↗︎](https://knowledge.digicert.com/general-information/digicert-root-and-intermediate-ca-certificate-updates-2023) for the full list of affected roots.

## DigiCert's recommendation

DigiCert recommends reissuing any affected certificates from a G2 intermediate. This is a standard reissuance — you do not need to generate a new key in most cases.

## DigiCert G5 hierarchy

DigiCert is moving the default hierarchy for new, renewed, and reissued certificates from G2/G3 to G5. For the timeline and details, refer to [DigiCert's G5 root migration guide ↗︎](https://knowledge.digicert.com/general-information/digicert-g5-root-and-intermediate-ca-certificate-update).

Cloudflare's trust store includes these DigiCert G5 cross-signed certificates:

- DigiCert TLS RSA4096 Root G5, cross-signed by DigiCert Global Root G2
- DigiCert TLS ECC P384 Root G5, cross-signed by DigiCert Global Root G3

If you upload a G5 certificate with the **compatible** [bundle method](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/bundling-methodologies/), Cloudflare can build a chain to G2 (RSA) or G3 (ECC) for clients that do not yet trust G5. There is no ECC G5 cross-sign to G2: if your clients only trust G2, use an RSA 4096 G5 certificate.

Certificates that are already deployed keep their current chain until you [update them](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/uploading/#update-or-renew-an-existing-custom-certificate). If you need to control the exact chain served during the migration, use the **user-defined** bundle method.

## Cloudflare-managed certificates

Since Cloudflare does not use DigiCert roots, you can avoid this dependency entirely by switching to Cloudflare-managed certificates:

- Use [Advanced certificates](https://developers.cloudflare.com/ssl/edge-certificates/advanced-certificate-manager/) for more control and flexibility with automatic renewals.
- Enable [Total TLS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/total-tls/) to automatically issue certificates for your [proxied hostnames](https://developers.cloudflare.com/dns/proxy-status/).
- Use [Delegated DCV](https://developers.cloudflare.com/ssl/edge-certificates/changing-dcv-method/methods/delegated-dcv/) to reduce manual intervention when renewing certificates for [partial (CNAME) setup](https://developers.cloudflare.com/dns/zone-setups/partial-setup/) zones.

## More resources

- [DigiCert root and intermediate CA certificate updates ↗︎](https://knowledge.digicert.com/general-information/digicert-root-and-intermediate-ca-certificate-updates-2023)
- [DigiCert G5 root migration and ICA certificate selection guide ↗︎](https://knowledge.digicert.com/general-information/digicert-g5-root-and-intermediate-ca-certificate-update)
- [Custom certificates](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/)
- [Certificate bundling methodologies](https://developers.cloudflare.com/ssl/edge-certificates/custom-certificates/bundling-methodologies/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/reference/migration-guides/digicert-g1-distrust/#page","headline":"DigiCert Legacy Root (G1) distrust by major browsers","description":"Learn how the DigiCert G1 root distrust may affect your Cloudflare configuration.","url":"https://developers.cloudflare.com/ssl/reference/migration-guides/digicert-g1-distrust/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/reference/migration-guides/digicert-g1-distrust/og.png?v=aecabf405fc6a0a7","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Migration"]}
```
