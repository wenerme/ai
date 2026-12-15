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

Cloudflare uses automatic key exchange to choose which [key share ↗︎](https://datatracker.ietf.org/doc/html/rfc8446#section-4.2.8) to send first to your origins. A key share contains public data that helps both sides agree on a secret key. Cloudflare chooses one preference for the whole zone.

When Cloudflare starts a TLS 1.3 connection, it sends the preferred key share in its first message (`ClientHello`). If the origin accepts the share, Cloudflare can avoid an extra round trip. If the origin needs a share for another group that Cloudflare advertises, it can request one with a [HelloRetryRequest ↗︎](https://www.rfc-editor.org/rfc/rfc8446.html#section-4.1.4).

Your [SSL/TLS encryption mode](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/) controls whether Cloudflare uses HTTPS and validates the origin certificate. Automatic key exchange does not change that mode.

## Requirements and scope

Cloudflare can scan eligible origins when your zone uses **Full**, **Full (strict)**, or **Strict (SSL-Only Origin Pull)**. Cloudflare skips paused zones and zones that use **Off** or **Flexible**. It can also skip a scan during an automatic encryption mode upgrade.

Automatic key exchange is available on all plans. The zone's preference applies to new TLS 1.3 connections that Cloudflare makes directly to origins. This includes outbound HTTPS `fetch()` requests from [Workers](https://developers.cloudflare.com/workers/) in the zone. When Cloudflare reuses a connection, it does not start a new TLS handshake.

The preference does not apply to [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/). The connection between Cloudflare and `cloudflared` uses separate TLS settings.

Cloudflare cannot scan every type of origin. Refer to [Origins that Cloudflare does not scan](#origins-that-cloudflare-does-not-scan).

## How automatic selection works

Cloudflare schedules a scan about once a month. The first scan can take several weeks. If your scan falls on the 31st, Cloudflare skips months with fewer than 31 days. The key exchange scan and the [Automatic SSL/TLS scan](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/#automatic-ssltls-default) run on separate schedules.

The key exchange scan tests TLS 1.3 handshakes. It does not request web pages or check the validity of the origin certificate. A successful scan does not establish that an origin meets the requirements for **Full (strict)**.

A key exchange group specifies how the two sides agree on a key. A hybrid group combines a classical algorithm with a post-quantum algorithm. For example, `X25519MLKEM768` combines `X25519` with ML-KEM.

Until Cloudflare saves a preference, the default groups depend on your plan. If you have no compliance requirements, these defaults apply.

| Plan | Default behavior |
| --- | --- |
| Enterprise | Cloudflare offers only classical groups (`X25519`, `P-256`, `P-384`, and `P-521`). The origin cannot select `X25519MLKEM768` from this list. |
| Free, Pro, and Business | Cloudflare also offers `X25519MLKEM768` and sends an `X25519` key share first. |

After Cloudflare saves a preference, it can offer `X25519MLKEM768` on any plan, even if it sends a classical key share first. If you used the [deprecated API](#origin-post-quantum-encryption-api), your zone can have different defaults.

Cloudflare selects a preference in three steps.

1. Cloudflare ranks the groups that each hostname supports. It prefers `X25519MLKEM768`, then older hybrid groups, then classical groups.
2. Cloudflare counts each hostname’s share of origin requests toward its highest-ranked group. It uses a traffic sample from the last 24 hours. Hostnames outside the sample have no weight. If Cloudflare has no sample, it gives each scanned hostname equal weight.
3. Cloudflare excludes groups that do not meet your compliance requirements. The remaining group with the most traffic wins. Cloudflare uses the same ranking to break ties. If no group qualifies, the scan ends without a new preference.

For example, one hostname supports only classical groups and receives 80% of requests. A second hostname supports hybrid groups and receives 20%. Cloudflare can send a classical key share first to both hostnames. The second hostname can still request a hybrid share if Cloudflare offers that group.

Cloudflare tests each new preference in stages.

1. Cloudflare starts by testing the selected key share on 1% of traffic.
2. Cloudflare monitors HelloRetryRequests. If the selected share is classical, a retry that negotiates a hybrid group does not count against the change.
3. If the trial goes well, Cloudflare usually increases the share to 10%, 25%, 50%, 75%, and 100% of traffic. The intermediate steps can vary.
4. Cloudflare rolls back the trial if the retry rate increases significantly or if there is insufficient data at the final stage.

If the trial succeeds, Cloudflare saves the preference. It stays in effect until another trial replaces it or a compliance requirement excludes it.

To check a connection that reached your origin, inspect `OriginTLSKeyExchangeGroup` in [HTTP requests logs](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/http_requests/). `ClientTLSKeyExchangeGroup` describes the separate connection from the visitor to Cloudflare.

### Origins that Cloudflare does not scan

Cloudflare starts with proxied `A`, `AAAA`, and `CNAME` records in your zone. It can limit scans to the 100 hostnames with the most origin traffic. If traffic data is unavailable, Cloudflare can scan a subset of DNS records.

Cloudflare connects to port `443` and sends the hostname as the Server Name Indication (SNI). Each connection uses one address. Cloudflare prefers IPv4 when available. A successful scan of one address does not establish that every server behind the hostname supports the same groups.

Cloudflare does not scan these origins:

- Cloudflare-managed zones with no customer origin, such as the default `workers.dev` and `pages.dev` domains.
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

If Cloudflare cannot scan any origins, it keeps any saved preference. If it can scan only some origins, it uses only their results to select a preference. The preference also applies to new TLS 1.3 connections to direct origins that Cloudflare did not scan.

## Configuration options

To configure automatic key exchange in the dashboard:

1. In the Cloudflare dashboard, go to the **SSL/TLS Overview** page. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls)
2. Select **Configure**.
3. Under **Origin connection & post-quantum encryption**, turn **Automatic key exchange** on or off.
4. Review the [compliance requirements](#compliance-requirements) and select **Save** in the same section.

If the switch is unavailable, make sure that your zone uses an eligible encryption mode. You can use a custom encryption mode and automatic key exchange together. Each section has its own **Save** button.

### Automatic key exchange

Automatic key exchange is on by default for new zones. Check the setting for your zone in the dashboard or with the [API](https://developers.cloudflare.com/api/resources/ssl/subresources/auto_origin_tls_kex/methods/get/).

The switch controls future scans.

| Setting | Behavior |
| --- | --- |
| On | Cloudflare periodically scans eligible origins and tests changes to the zone's preferred key share. |
| Off | Cloudflare stops scanning and keeps any saved preference. |

If your policy allows classical key exchange, clear **Post-quantum hybrid**. The origin can still select a hybrid group if Cloudflare offers one that the origin supports.

To [update automatic key exchange](https://developers.cloudflare.com/api/resources/ssl/subresources/auto_origin_tls_kex/methods/edit/), send `PATCH /zones/{zone_id}/settings/auto_origin_tls_kex` with `{"enabled": true}` or `{"enabled": false}`.

### Compliance requirements

Use these settings to choose which key exchange groups Cloudflare offers on direct TLS connections to your origins. They also apply to outbound HTTPS `fetch()` requests from [Workers](https://developers.cloudflare.com/workers/) in the zone. Turning off automatic key exchange does not clear these settings.

The table lists what a destination needs to support to meet each requirement. These settings do not require post-quantum certificates or change the cipher suites that visitors use.

| Selection | API value | Requirements for your destination |
| --- | --- | --- |
| No selection | `[]` | No additional restriction. The groups Cloudflare offers depend on the zone's settings and preferred key share. |
| Post-quantum hybrid | `["pqh"]` | TLS 1.3 and a supported hybrid key agreement, such as `X25519MLKEM768`. |
| Federal Information Processing Standards (FIPS) | `["fips"]` | An allowed group, such as `P-256`, `P-384`, `P-521`, or `X25519MLKEM768`. Before TLS 1.3, the server needs ECDHE key exchange. Static RSA key exchange does not meet this requirement. |
| Post-quantum hybrid and FIPS | `["pqh", "fips"]` | TLS 1.3 and a hybrid group allowed by both requirements, such as `X25519MLKEM768`. |

FIPS applies to key exchange. It sets no minimum TLS version and does not restrict certificate signatures. An RSA certificate can still work with ECDHE-RSA. The [Minimum TLS Version](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/minimum-tls/) setting controls visitor connections.

To enforce a requirement on every connection, configure your origin to accept only the allowed TLS versions, groups, and cipher suites. For example, for hybrid key exchange, allow only TLS 1.3 and supported hybrid groups.

When you change requirements, Cloudflare stops using a saved preference that is no longer allowed. A later scan can select a new preference if automatic key exchange is on.

Caution

Before you select a requirement, make sure that every destination supports it. Include origins that Cloudflare cannot scan and third-party APIs that Workers call. If Cloudflare and the destination have no group in common, the TLS 1.3 handshake fails. For example, a TLS 1.3 server that supports only classical groups can cause [error 525](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/) with **Post-quantum hybrid**.

To [replace the compliance requirements](https://developers.cloudflare.com/api/resources/origin_tls_compliance_modes/methods/update/), send `PUT /zones/{zone_id}/settings/origin_tls_compliance_modes` with the complete list, for example `{"value": ["pqh", "fips"]}`. Send `{"value": []}` to clear both requirements.

## Origin Post-Quantum Encryption API

The [Origin Post-Quantum Encryption API](https://developers.cloudflare.com/api/resources/origin_post_quantum_encryption/methods/update/) is deprecated. Cloudflare uses its value only when your zone has no saved key share preference and no compliance requirement. Turning off automatic key exchange keeps any saved preference.

Use **Automatic key exchange** and **Compliance requirements** to configure post-quantum key agreement behavior.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/#page","headline":"Automatic key exchange to origins","description":"Configure how Cloudflare selects TLS 1.3 key agreement algorithms for connections to your origin servers.","url":"https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/","inLanguage":"en","image":"https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/og.png?v=ef78dd3fb33e0c07","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Post-quantum"]}
```
