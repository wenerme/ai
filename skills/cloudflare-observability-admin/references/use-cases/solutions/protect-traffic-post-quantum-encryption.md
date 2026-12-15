---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure post-quantum key agreement for your Cloudflare services and verify what your visitors, origins, and network devices negotiate.
title: Protect traffic with post-quantum encryption on Cloudflare
image: https://developers.cloudflare.com/use-cases/solutions/protect-traffic-post-quantum-encryption/og.png?v=ea16d22b29232fd2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/use-cases/llms.txt
> Use this file to discover all available pages before exploring further.

# Protect traffic with post-quantum encryption on Cloudflare

Cloudflare protects traffic with post-quantum encryption today. On proxied websites and APIs, Cloudflare automatically negotiates hybrid key exchange with compatible clients when TLS 1.3 is enabled. For origins, workforce connections, and network tunnels, the protection in use depends on how you connect and what the other endpoint can negotiate.

Use this guide to verify where your traffic already uses post-quantum encryption and configure the connections that still need it. For the underlying technology, refer to [Post-quantum cryptography](https://developers.cloudflare.com/ssl/post-quantum-cryptography/). For current coverage, refer to [PQC in Cloudflare products](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/).

Cloudflare’s post-quantum migration

Cloudflare deployed post-quantum encryption for websites and APIs before accelerating its broader migration in response to advances in cryptographic research. [Project Quantum Leap ↗︎](https://blog.cloudflare.com/project-quantum-leap/) explains the timeline and Cloudflare’s work to extend post-quantum authentication to certificates, tokens, and SSH.

FIPS validation for federal workloads

Cloudflare uses FIPS 140-3 validated cryptographic modules to support the encryption requirements of FedRAMP Moderate and High deployments. For TLS 1.3 connections from Cloudflare to your origin, Cloudflare supports [key agreements that meet both FIPS and post-quantum requirements](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/#compliance-requirements). For FedRAMP Moderate and High deployments, refer to the [Cloudflare Trust Hub ↗︎](https://www.cloudflare.com/trust-hub/compliance-resources/fedramp/) for current service coverage.

## Websites and APIs

When Cloudflare serves your website or API, the visitor connection and the connection to your origin are protected separately. Start with the traffic reaching Cloudflare, then check how Cloudflare connects to your origin. This lets you see where post-quantum encryption is already in use and where a configuration change would help.

### Check visitor traffic

1. Select your zone and go to **Analytics** > **HTTP Traffic**. [Go to **HTTP Traffic** ↗](https://dash.cloudflare.com/?to=/:account/:zone/analytics/traffic)
2. Find the **TLS Key Exchange** card. Traffic labeled `X25519MLKEM768` negotiated hybrid key exchange. `X25519` alone is classical.
3. If no traffic uses `X25519MLKEM768`, go to **SSL/TLS** > **Edge Certificates**. Turn **TLS 1.3** on if it is off. If it is already on, check [browser or API client support](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/). Retry with a compatible client and check **HTTP Traffic** again. [Go to **Edge Certificates** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls/edge-certificates)

### Configure the origin connection

If your origin cannot yet negotiate post-quantum key exchange, you can use [Cloudflare Tunnel](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/) to protect the connection between Cloudflare and `cloudflared` without upgrading the origin server.

For an origin behind Cloudflare Tunnel, use the [connector settings](#private-applications-behind-cloudflare-tunnel). For a direct HTTPS origin:

1. Go to **SSL/TLS** > **Overview** > **Configure**. Check that your zone uses **Full**, **Full (strict)**, or **Strict (SSL-Only Origin Pull)**. You can use [Automatic SSL/TLS](https://developers.cloudflare.com/use-cases/solutions/encrypt-all-keep-site-secure/#use-automatic-ssltls) or select a mode yourself. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls)
2. Under **Origin connection & post-quantum encryption**, turn on [**Automatic key exchange**](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/) and select **Save**. Cloudflare chooses one preferred key share for the zone. It can take several weeks to select a preference. Until then, Enterprise zones without a compliance requirement advertise only classical groups by default.
3. If you use HTTP Requests Logpush, include `OriginTLSKeyExchangeGroup` and `ClientTLSKeyExchangeGroup` in the job. In your log destination, find a request that reached the origin. Look for `X25519MLKEM768` in the origin field; the client field describes the visitor connection. Refer to the [visibility walkthrough ↗︎](https://blog.cloudflare.com/post-quantum-visibility/) for examples. [Go to **Logpush** ↗](https://dash.cloudflare.com/?to=/:account/logs)

Before you select Post-quantum hybrid

Make sure that every destination supports TLS 1.3 and a compatible hybrid group. Include origins that Cloudflare cannot scan and external APIs that your Workers call. A TLS 1.3 server that supports only classical groups can cause [error 525](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/).

If every connection must use hybrid key exchange, configure the origin to accept only TLS 1.3 and supported hybrid groups. Refer to [origin key exchange settings](https://developers.cloudflare.com/ssl/origin-configuration/automatic-key-exchange/#compliance-requirements).

### Authenticate a direct origin connection

Key exchange protects traffic confidentiality. It does not verify the certificate signature. Open **SSL/TLS** > **Origin Server**, then choose the setting for the identity you want to verify:

[Go to **Origin Server** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls/origin)

- **Cloudflare verifies the origin:** With **Full (strict)**, configure **Custom Origin Trust Store** with an ML-DSA certificate authority. A custom trust store replaces the zone’s default public certificate authorities. Confirm that Cloudflare can validate all affected origins before switching.
- **The origin verifies Cloudflare:** Configure **Authenticated Origin Pulls** with an ML-DSA client certificate and configure the origin to verify it.

Follow the [origin authentication setup](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/#post-quantum-signatures) for the direction you need, including how to reject classical certificates to prevent fallback.

## Zero Trust and workforce access

Employees use Cloudflare to reach private applications and administer servers. Check how employees connect to Cloudflare, then configure the Tunnel connector or SSH access they use to reach the resource.

### Cloudflare One Client

1. In Zero Trust, open **Team & Resources** > **Devices** > **Device profiles**. Under **General profiles**, edit the profile that applies to your devices. [Go to **Device Profiles** ↗](https://one.dash.cloudflare.com/?to=/:account/team-resources/devices/device-profiles)
2. If **Device tunnel protocol** is set to **WireGuard**, change it to **MASQUE**. If MASQUE is already selected, leave it on. Refer to [device profile settings](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#device-tunnel-protocol).
3. On a connected device, run `warp-cli settings` and confirm the active protocol is MASQUE.

### Browser-only Access

[Check visitor traffic](#check-visitor-traffic) for the proxied application hostname. Use TLS 1.3 and a compatible browser. No device profile change is needed for browser-only access.

### Private applications behind Cloudflare Tunnel

These settings apply to the connection between `cloudflared` and Cloudflare.

1. Check the `cloudflared` version and transport used by the connector. Starting in version 2026.5.0, `cloudflared` supports post-quantum key exchange over both QUIC and HTTP/2. Earlier versions only support it over QUIC.
2. By default, `cloudflared` tries post-quantum key exchange first. If it cannot establish a post-quantum connection, it can fall back to classical key exchange. To require post-quantum key exchange without fallback, enable `--post-quantum`. Refer to the [Tunnel run parameters](https://developers.cloudflare.com/tunnel/reference/run-parameters/#post-quantum) for your installation.

### Cloudflare Gateway: protect inspected HTTPS traffic

When Gateway inspects HTTPS traffic, it terminates the client’s TLS connection and uses a separate TLS connection to the destination website. Gateway automatically negotiates hybrid post-quantum key exchange with compatible destinations over TLS 1.3. Post-quantum protection on this connection is independent of how traffic reaches Gateway.

1. **Check the connection to Gateway.** For devices using the Cloudflare One Client, set **Device tunnel protocol** to **MASQUE** in the applicable device profile. Run `warp-cli settings` on the device to confirm that MASQUE is active. For sites connected through IPsec, follow the hybrid key exchange guidance in the [Magic Transit and Cloudflare WAN](#magic-transit-and-cloudflare-wan) section.
2. **Verify the connection from Gateway.** From a device whose HTTPS traffic Gateway inspects, open the [Cloudflare post-quantum test site ↗︎](https://pq.cloudflareresearch.com/). Confirm that Gateway inspected the test request. The result shows the key exchange between Gateway and that site. It does not verify the connection from the device or site to Gateway. Other websites negotiate independently.

Refer to [Post-quantum cryptography in Cloudflare One: Secure Web Gateway](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/#secure-web-gateway) for the connection example.

### Access for Infrastructure SSH

The SSH proxy defaults to hybrid key exchange (`mlkem768x25519-sha256`) between the client and the proxy and between the proxy and the server. This protects session traffic. Host keys and short-lived user certificates are separate. Refer to [SSH protection by type](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#access-for-infrastructure-ssh).

## Magic Transit and Cloudflare WAN

Magic Transit and Cloudflare WAN can carry traffic between your network and Cloudflare over a tunnel. Start with the type of tunnel you use to determine whether post-quantum encryption applies. For an encrypted tunnel, the device on your side determines what to configure or verify.

GRE tunnels

[GRE encapsulates traffic without encrypting it](https://developers.cloudflare.com/magic-transit/reference/gre-ipsec-tunnels/#tunnels-and-encapsulation). There is no post-quantum setting to change for a GRE tunnel. To encrypt the tunnel between your network and Cloudflare, use IPsec.

### Third-party IPsec router or firewall

1. In **Networking** > **Connectors**, select your IPsec tunnel. Check the [validated device list](https://developers.cloudflare.com/cloudflare-wan/reference/gre-ipsec-tunnels/#tested-third-party-vendor-interoperability) for the peer router model, software release, and supported ML-KEM variant. [Go to **Connectors** ↗](https://dash.cloudflare.com/?to=/:account/magic-networks/connections)
2. In the router’s **IKEv2 Phase 1** proposal, configure **DH Group 20** with **ML-KEM** as an additional exchange and enable **IKEv2 fragmentation**. Group 20 alone is classical. Cloudflare recommends ML-KEM-768 where supported. Refer to the [supported tunnel settings](https://developers.cloudflare.com/magic-transit/reference/gre-ipsec-tunnels/#supported-configuration-parameters).
3. For handshake diagnostics, use the **IPsec logs** dataset in Logpush. In your log destination, inspect the [`Message` field](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/ipsec_logs/#message). A healthy tunnel confirms connectivity. If the handshake details do not identify ML-KEM, they do not confirm a hybrid exchange. [Go to **Logpush** ↗](https://dash.cloudflare.com/?to=/:account/logs)

### Cloudflare One Appliance on Cloudflare WAN

Check the appliance software version instead of editing an IKEv2 proposal. Starting with version **2026.2.0**, the appliance establishes its IPsec traffic keys over a TLS 1.3 control connection using hybrid ML-KEM. The version confirms documented support, not the result of a specific live handshake. Refer to [how the appliance establishes keys](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/#cloudflare-ipsec).

## Workers, Pages, and storage

An application can receive visitors, call an API, and use storage or private services. Each connection is protected separately. Use the sections that match how your application runs to see which settings you control and which connections Cloudflare manages for you.

### Check a public hostname

Workers custom domains, `workers.dev`, Pages, and public R2 endpoints use [Cloudflare’s visitor-facing TLS](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#visitor-to-cloudflare). For a platform hostname such as `workers.dev`, inspect that hostname’s negotiated group in a compatible browser. For a custom domain in your zone:

1. Open **SSL/TLS** > **Edge Certificates** and check that **TLS 1.3** is on. [Go to **Edge Certificates** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls/edge-certificates)
2. Open **Analytics** > **HTTP Traffic**. Look for `X25519MLKEM768` in the **TLS Key Exchange** card. If it is absent, follow the [visitor checks](#check-visitor-traffic). [Go to **HTTP Traffic** ↗](https://dash.cloudflare.com/?to=/:account/:zone/analytics/traffic)

### Configure outbound API calls

Outbound HTTPS `fetch()` calls from Workers running under your zone use the [zone’s origin connection settings](#configure-the-origin-connection).

1. Open **SSL/TLS** > **Overview** > **Configure** > **Origin connection & post-quantum encryption**. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls)
2. To let Cloudflare update the preferred key share, keep **Automatic key exchange** on.
3. Before you select **Post-quantum hybrid**, make sure that every destination supports a compatible hybrid group. A TLS 1.3 destination that supports only classical groups can cause error `525`.

### Storage bindings

Cloudflare manages the connection and its migration when a Worker uses a binding to access D1, KV, Durable Objects, or R2. No configuration change is needed for the binding. For rollout information, refer to [post-quantum protection on Cloudflare’s internal network](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network).

### Configure private access through Cloudflare Tunnel

For [Workers VPC over Cloudflare Tunnel](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-tunnel), use the [Tunnel connector settings](#private-applications-behind-cloudflare-tunnel) for transport and fallback rather than the zone’s origin setting.

## Related resources

- [PQC in Cloudflare products](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/) — Key agreement and authentication support by product.
- [Post-quantum visibility ↗︎](https://blog.cloudflare.com/post-quantum-visibility/) — Dashboard and log examples for visitor and origin traffic.
- [Project Quantum Leap ↗︎](https://blog.cloudflare.com/project-quantum-leap/) — Cloudflare’s migration timeline.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/use-cases/solutions/protect-traffic-post-quantum-encryption/#page","headline":"Protect traffic with post-quantum encryption on Cloudflare","description":"Configure post-quantum key agreement for your Cloudflare services and verify what your visitors, origins, and network devices negotiate.","url":"https://developers.cloudflare.com/use-cases/solutions/protect-traffic-post-quantum-encryption/","inLanguage":"en","image":"https://developers.cloudflare.com/use-cases/solutions/protect-traffic-post-quantum-encryption/og.png?v=ea16d22b29232fd2","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Post-quantum"]}
```
