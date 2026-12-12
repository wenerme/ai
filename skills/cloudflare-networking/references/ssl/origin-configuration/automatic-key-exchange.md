---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure how Cloudflare selects TLS 1.3 key agreement algorithms for connections to your origin servers.
title: Automatic key exchange to origins
image: https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/og.png?v=ef78dd3fb33e0c07
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ssl/llms.txt
> Use this file to discover all available pages before exploring further.

# Automatic key exchange to origins

Automatic key exchange allows Cloudflare to establish faster connections to origin servers by predicting which key agreements origins support. When establishing a TLS 1.3 connection to the origin, Cloudflare sends a key share for the predicted key agreement in the initial ClientHello, which can remove one network round trip by avoiding a [HelloRetryRequest ↗︎](https://www.rfc-editor.org/rfc/rfc8446.html#section-4.1.4).

This feature is separate from your [SSL/TLS encryption mode](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/). The encryption mode controls whether Cloudflare uses HTTPS and validates your origin certificate. Automatic key exchange controls the [key shares ↗︎](https://datatracker.ietf.org/doc/html/rfc8446#section-4.2.8) sent when starting an HTTPS connection. The same preference is applied for all of a zone's origins.

## Requirements and scope

Automatic key exchange applies when the connection meets these requirements:

- Your zone uses **Full**, **Full (strict)**, or **Strict (SSL-Only Origin Pull)** mode.
- Your origin negotiates TLS 1.3 with Cloudflare.
- Your zone does not connect through Cloudflare Tunnel.

Automatic key exchange is available on all plans. It only affects new TLS connections. Requests that reuse an existing connection do not perform another key exchange.

[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) uses a separate post-quantum connection between `cloudflared` and Cloudflare.

The setting applies to all outbound connections for the zone, including `fetch()` requests from [Workers](https://developers.cloudflare.com/workers/). If the zone has multiple active origins, Cloudflare derives one preference from their traffic-weighted results.

Cloudflare cannot scan every type of origin. Refer to [Origins that Cloudflare does not scan](#origins-that-cloudflare-does-not-scan).

## How automatic selection works

Cloudflare scans active origins approximately once per month. The first scan can start several weeks after you turn on automatic key exchange. The scan checks the TLS key agreements that each origin supports and prefers.

Until a scan selects a preference, Cloudflare uses default key agreements for the zone. If no compliance requirement is set, Enterprise zones advertise only classical key agreements by default: `X25519`, `P-256`, `P-384`, and `P-521`. Origins of these zones cannot negotiate `X25519MLKEM768` until automatic key exchange selects it. Zones on other plans also advertise `X25519MLKEM768` by default and send an `X25519` key share first.

When an origin supports both classical and post-quantum key agreements, Cloudflare prefers a post-quantum key agreement.

Cloudflare then applies the selected preference in stages:

1. Cloudflare sends the selected key share to 1% of traffic.
2. Cloudflare monitors the HelloRetryRequest rate.
3. A healthy change increases through 10%, 25%, 50%, 75%, and 100% of traffic.
4. An unhealthy change rolls back to the previous setting.

For each connection, Cloudflare sends the preferred key share first. Cloudflare also advertises the other key agreements allowed by your compliance requirements. An origin can request another advertised key share with a HelloRetryRequest. This adds one round trip but does not break the connection.

After a successful rollout, Cloudflare keeps the preference until a later scan finds a better option. Cloudflare selects `X25519MLKEM768` when the origin supports it and compliance requirements allow it. If the only post-quantum key agreement that the origin supports is an obsolete draft [hybrid key agreement](https://developers.cloudflare.com/ssl/post-quantum-cryptography/#hybrid-key-agreement), such as `X25519Kyber768Draft00`, Cloudflare selects that key agreement. Otherwise, Cloudflare selects a supported classical key agreement.

### Origins that Cloudflare does not scan

Cloudflare scans only the origins of proxied `A`, `AAAA`, and `CNAME` records in your zone. Each scan connects on port `443` and sends the record's hostname as the Server Name Indication (SNI).

Cloudflare does not scan these origins:

- [Load Balancing](https://developers.cloudflare.com/load-balancing/) pool endpoints. This includes a load balancer that you use as a Cloudflare for SaaS [custom origin](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/start/advanced-settings/custom-origin/) or as the target of an Origin Rules [DNS record override](https://developers.cloudflare.com/rules/origin-rules/features/#dns-record).
- Origins of records in another zone, such as a custom origin or a DNS record override target in a different zone of your account.
- Origins of DNS-only records, such as a DNS record override target that is not proxied.
- Origins at private or reserved IP addresses, such as the placeholder addresses for [originless setups](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/#originless-setups).
- Origins behind [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/).

Scan results may also not match your traffic when Cloudflare connects to your origin with a different port or SNI than the scan:

- An Origin Rules [destination port override](https://developers.cloudflare.com/rules/origin-rules/features/#destination-port) sends traffic to a port other than `443`.
- An Origin Rules [Host header](https://developers.cloudflare.com/rules/origin-rules/features/#host-header) or [SNI](https://developers.cloudflare.com/rules/origin-rules/features/#server-name-indication-sni) override changes the SNI.
- A Cloudflare for SaaS [SNI rewrite](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/start/advanced-settings/custom-origin/#sni-rewrites) sets the SNI to the `Host` header or another hostname.
- Requests for Cloudflare for SaaS custom hostnames that go to your fallback origin use the custom hostname as the SNI.

If Cloudflare cannot scan any of your zone's origins, it does not select a preference. A preference that Cloudflare selected earlier remains in use. If Cloudflare can scan only some origins, it selects the preference from those origins. The preference still applies to all of the zone's connections, including connections to origins that Cloudflare did not scan.

## Configuration options

To configure automatic key exchange in the dashboard:

1. In the Cloudflare dashboard, go to the **SSL/TLS Overview** page. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls)
2. Under **Origin connection & post-quantum encryption**, turn **Automatic key exchange** on or off.
3. Select any **Compliance requirements**. These requirements apply only to TLS 1.3 connections. Leave both options unselected to allow all supported key agreements.

The settings provide two separate controls. **Automatic key exchange** controls whether Cloudflare scans your origins and updates the preferred key share. **Compliance requirements** control which key agreements Cloudflare may use for automatic selection on TLS 1.3 connections.

### Automatic key exchange

Automatic key exchange is on for all existing zones and on by default for new zones.

The setting has these options:

| Setting | Behavior |
| --- | --- |
| On | Cloudflare scans your origins and sends the zone's preferred key share. |
| Off | Cloudflare does not scan your origins or update the preferred key share. A preferred key share that Cloudflare already selected remains in use. |

Turning off automatic key exchange does not change your compliance requirements.

### Compliance requirements

Compliance requirements apply only to TLS 1.3 connections. They filter the key agreements that Cloudflare can advertise or select. Automatic key exchange never selects an algorithm outside this allowed set.

The available selections are:

| Selection | API value | Behavior |
| --- | --- | --- |
| No selection | `[]` | Allows supported classical and post-quantum key agreements. |
| Post-quantum hybrid | `["pqh"]` | Allows only hybrid post-quantum key agreements. |
| Federal Information Processing Standards (FIPS) | `["fips"]` | Allows only key agreements that meet FIPS requirements. |
| Post-quantum hybrid and FIPS | `["pqh", "fips"]` | Allows only key agreements that satisfy both requirements. |

A change to compliance requirements applies to new connections. If the preferred key share for the zone is not in the new allowed set, Cloudflare does not use it. The next scan selects a preference from the new allowed set.

Caution

When a compliance requirement is set, Cloudflare restricts outbound TLS 1.3 connections to only the key agreements permitted by that requirement. Destination servers that do not support the required key exchange algorithm will fail the TLS handshake and return a [`525` error](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/).

For example, **Post-quantum hybrid** causes Cloudflare to advertise only hybrid post-quantum key agreements, such as `X25519MLKEM768`. **FIPS** causes Cloudflare to advertise only FIPS-approved curves. In both cases, destinations that do not support the required algorithm will return `525`.

This restriction applies to all TLS 1.3 connections made in the context of the zone, including outbound `fetch()` calls from [Workers](https://developers.cloudflare.com/workers/) running under that zone.

If any service your origin or Workers connect to does not support the required key exchange algorithm, do not set a compliance requirement. Use **Automatic key exchange** (the default) to negotiate the best mutually supported key agreement.

## Origin Post-Quantum Encryption API

The [Origin Post-Quantum Encryption API](https://developers.cloudflare.com/api/resources/origin_post_quantum_encryption/methods/update/) is deprecated. A value set through this API applies only while the zone has no preferred key share selected by automatic key exchange and no compliance requirement. Cloudflare ignores the value after automatic key exchange selects a preferred key share or after you set a compliance requirement.

Use **Automatic key exchange** and **Compliance requirements** to configure post-quantum key agreement behavior.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/#page","headline":"Automatic key exchange to origins","description":"Configure how Cloudflare selects TLS 1.3 key agreement algorithms for connections to your origin servers.","url":"https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/og.png?v=ef78dd3fb33e0c07","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Post-quantum"]}
```
