---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configurable options for Spectrum applications, including edge and origin ports and protocols.
title: Configuration options
image: https://developers.cloudflare.com/spectrum/reference/configuration-options/og.png?v=a0f8992ba404a747
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/spectrum/llms.txt
> Use this file to discover all available pages before exploring further.

# Configuration options

Spectrum is a global TCP and UDP proxy running on Cloudflare's edge nodes. It does not terminate the connection in the application-layer sense. However, at Layer 4, Spectrum does terminate the TCP and UDP sockets in both directions. The L4 payloads of TCP segments and UDP datagrams are passed back and forth as-is, without modifications.

This means Spectrum does not inspect, modify, or upgrade application-layer protocols. For example, Spectrum cannot convert an HTTP connection to HTTPS, add HTTP headers, or apply WAF rules to TCP traffic. To add Layer 7 functionality such as CDN or Bot Management, set the [application type](#application-type) to **HTTP/HTTPS**.

For common issues and troubleshooting guidance, refer to [Spectrum Troubleshooting](https://developers.cloudflare.com/spectrum/reference/troubleshooting/).

Note

Some of these features require an Enterprise plan. If you would like to upgrade, contact your account team.

## Application type

The application type determines how data travels from the edge to your origin:

- Select **TCP/UDP** to proxy directly to an IP address, hostname, load balancer, or virtual network.
- Select **HTTP/HTTPS** to route traffic through Cloudflare's Layer 7 pipeline.

For a TCP application, you can select a [Worker origin](#worker-origin) to send connections to a Worker's `connect()` handler.

## Worker origin

Public beta

Spectrum applications with Worker origins are in public beta.

Set `traffic_type` to `worker` and `origin_worker_id` to the immutable 32-character tag assigned to the target Worker. Refer to [Route TCP traffic to a Worker](https://developers.cloudflare.com/spectrum/how-to/route-tcp-traffic-to-a-worker/) for setup instructions.

Worker origins have the following constraints:

- For the TCP beta, `protocol` must specify TCP on a single port. Port ranges are not supported.
- Pro and Business zones without Spectrum Enterprise support one Worker-origin application per zone, in addition to their existing plan-supported applications. Free zones are not supported.
- On Pro and Business zones without Spectrum Enterprise, omit `tls`. Spectrum does not terminate TLS for these applications.
- With Spectrum Enterprise, `tls` can be `off` or `flexible`.
- `origin_direct`, `origin_dns`, `origin_port`, `virtual_network_id`, Proxy Protocol, and Argo Smart Routing are not supported.

Without TLS termination, Spectrum passes the TCP payload to the Worker. An encrypted service must terminate TLS behind the Worker. With Spectrum Enterprise and `tls` set to `flexible`, Spectrum terminates TLS at the edge and sends the decrypted TCP payload to the Worker.

## IP addresses

When a Spectrum application is created, it is assigned a unique IPv4 and IPv6 address, or you can provision the application to be IPv6 only. The addresses are not static, and they may change over time. The best way to look up the current addresses is by using DNS. The DNS name of the Spectrum application will always return the IPs currently dedicated to the application.

The addresses are anycasted from all Cloudflare data centers, with the exception of data centers in China.

## SMTP

Spectrum can act as a TCP load balancer in front of an SMTP server but will not act as an intermediary mail server. Instead, Spectrum passes data through to your origin. The client IP shown on mail will be the Cloudflare edge IP. If the mail server requires knowing the true client IP, it should use Proxy Protocol to get the source IP from Cloudflare. Cloudflare recommends enabling Proxy Protocol on applications configured to proxy SMTP.

SMTP servers may perform a series of checks on servers attempting to send messages through it. These checks are intended to filter requests from illegitimate servers.

Messages may be rejected if:

- A reverse DNS lookup on the IP address of the connecting server returns a negative response.
- The reverse DNS lookup produces a different hostname than what was sent in the SMTP `HELO`/ `EHLO` message.
- The reverse DNS lookup produces a different hostname than what is advertised in your SMTP server's banner.
- The result of a reverse DNS lookup does not match a corresponding forward DNS lookup.

Spectrum applications do not have reverse DNS entries.

Additionally, SMTP servers may perform a DNS lookup to find the MX records for a domain. Messages from your server may be rejected if an MX record for your domain is associated with a Spectrum application, as the IP address of server will not match the Spectrum IP address.

## Ports

Cloudflare supports all TCP ports.

## Port ranges

Spectrum applications can be configured to proxy traffic on ranges of ports.

Worker origins do not support port ranges. Configure a single TCP port instead.

For direct origins:

```json
{
	"protocol": "tcp/1000-2000",
	"dns": {
		"type": "CNAME",
		"name": "range.example.com"
	},
	"origin_direct": ["tcp://192.0.2.1:3000-4000"]
}
```

For DNS origins:

```json
{
	"protocol": "tcp/1000-2000",
	"dns": {
		"type": "CNAME",
		"name": "range.example.com"
	},
	"origin_dns": {
		"name": "origin.example.com",
		"ttl": 1200
	},
	"origin_port": "3000-4000"
}
```

The number of ports in an origin port range must match the number of ports specified in the `protocol` field. Connections to a port within a port range at the edge will be proxied to the equivalent port offset in the origin range. For example, in the configurations above, a connection to `range.example.com:1005` would be proxied to port `3005` on the origin.

## IP Access rules

If [IP Access rules](https://developers.cloudflare.com/waf/tools/ip-access-rules/create/) are enabled for a Spectrum application, Cloudflare will respect the IP Access rules configured for that domain. Cloudflare only respects rules created for specific IP addresses, IP blocks, countries, or ASNs for Spectrum applications. Spectrum will also only respect rules created with the actions `allow` or `block`.

IP Access Rules are off by default for new TCP and UDP applications, whether you create them in the dashboard or through the API with `ip_firewall` omitted. To turn them on, edit the application in the dashboard and turn on **IP Access Rules** under **Advanced Options**, or set `ip_firewall` to `true` through the API. The `ip_firewall` setting applies only to TCP and UDP applications. The API rejects `ip_firewall: true` for HTTP and HTTPS applications, and the dashboard does not show the switch for them.

Note

Network analytics data for Spectrum does not reflect the outcomes of IP Access rules. Instead, to verify whether traffic was allowed or blocked based on these rules, consult the Spectrum event logs.

Health checks and IP Access Rules

When IP Access Rules are enabled with an allowlist model (allow specific IPs, block all others), health checks targeting the Spectrum application may be blocked, causing endpoints to appear unhealthy. This applies when the Spectrum application is the target of a Cloudflare Health Check or a Load Balancer monitor. To prevent this, add [Cloudflare IP addresses ↗︎](https://www.cloudflare.com/ips/) to your allowlist. Refer to [Spectrum Troubleshooting](https://developers.cloudflare.com/spectrum/reference/troubleshooting/#health-checks-fail-when-ip-access-rules-are-enabled) for details.

Note

[Custom rules](https://developers.cloudflare.com/waf/custom-rules/) (WAF rules) do not apply to Spectrum applications configured with the TCP/UDP application type. IP Access Rules are the only supported IP-based filtering mechanism for these applications. Refer to [Spectrum Limitations](https://developers.cloudflare.com/spectrum/reference/limitations/#ip-access-control) for details.

## Argo Smart Routing

Once Argo Smart Routing is enabled for your application, traffic will automatically be routed through the fastest and most reliable network path available. Argo Smart Routing is available for TCP and UDP (beta) applications.

## Virtual network origin

Spectrum applications can route `origin_direct` traffic to a private origin through a Cloudflare Tunnel [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/virtual-networks/). Set `virtual_network_id` on the application to the ID of the virtual network that the origin IP is routable within. Traffic to the application is delivered through the connector associated with that virtual network — typically a [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) or a [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/) (formerly Magic WAN) connection.

To create the virtual network and attach a route covering your origin IP, refer to [Manage virtual networks](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) and [Connect an IP/CIDR](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-cidr/).

The following restrictions apply when `virtual_network_id` is set:

- Application type must be TCP or UDP. HTTP/HTTPS applications do not support virtual network origins.
- The origin must be specified with `origin_direct`. Hostname origins ( `origin_dns`) are not supported.
- `origin_direct` must contain exactly one address. Multiple addresses are not supported.
- The origin port must be a single port. Port ranges are not supported.
- The origin IP must be routable within the specified virtual network. The virtual network must already have a route covering the IP.
- [Proxy Protocol](https://developers.cloudflare.com/spectrum/how-to/enable-proxy-protocol/) is not supported. `proxy_protocol` must be set to `off`.

For the validation error codes returned when these constraints are violated, refer to [Error codes](https://developers.cloudflare.com/spectrum/reference/error-codes/).

Spectrum virtual network origins are for TCP and UDP traffic only. For HTTP/HTTPS traffic to private origins, use [Application Services for Private Origins](https://developers.cloudflare.com/dns/private-origins/), which provides WAF, CDN caching, and the full Cloudflare proxy stack.

## Edge TLS Termination

Spectrum does not perform protocol upgrade

Spectrum operates at Layer 4 and forwards TCP payloads as-is. If Edge TLS Termination is set to **off** (Passthrough), Spectrum will **not** upgrade an HTTP connection to HTTPS, even if your origin listens on port 443. To encrypt traffic between Cloudflare and your origin, enable Edge TLS Termination and set it to **Full** or **Full (Strict)**.

For example, if a client connects to your Spectrum application on port 8012 using HTTP, and your origin is configured on port 443, the connection to origin will use HTTP on port 443 — not HTTPS — unless Edge TLS Termination is set to **Full** or **Full (Strict)**.

If you enable **Edge TLS Termination** for a Spectrum application, Cloudflare will encrypt traffic for the application at the Edge. The Edge TLS Termination toggle applies only to TCP applications.

Spectrum offers three modes of TLS termination: 'Flexible', 'Full', and 'Full (Strict)'.

'Flexible' enables termination of the client connection at the edge, but does not enable TLS from Cloudflare to your origin. Traffic will be sent over an encrypted connection from the client to Cloudflare, but not from Cloudflare to the origin.

'Full' specifies that traffic from Cloudflare to the origin will also be encrypted but without certificate validation. When set to 'Full (Strict)', traffic from Cloudflare to the origin will also be encrypted with strict validation of the origin certificate.

TLS versions supported by Spectrum include TLS 1.1, TLS 1.2, and TLS 1.3.

You can manage this through the Spectrum app at the Cloudflare dashboard, or using the [Spectrum API endpoint](https://developers.cloudflare.com/api/resources/spectrum/subresources/apps/methods/update/).

Note

If you have the TLS termination setting configured to **off**, this means that Spectrum will then proxy connections to the origin without decrypting. The certificate that is presented in this case will be the certificate installed at your origin server, instead of the Edge Certificate from Cloudflare.

Caution

Do not configure a TCP-type Spectrum application's origin to point to another Cloudflare-proxied hostname (for example, `origin.example.com.cdn.cloudflare.net`). This creates an unsupported double-proxy path that may result in TLS handshake failures at the origin. For TCP applications, a failed TLS handshake to the origin is reported as an origin connection failure (`521` or `522`), not error `525` — `525` applies to HTTP/HTTPS applications. Use a direct origin IP address or a DNS hostname that resolves to your origin server without passing through Cloudflare's proxy. Refer to [Spectrum Troubleshooting](https://developers.cloudflare.com/spectrum/reference/troubleshooting/#tls-handshake-failures-error-525) for details.

Caution

If you need to control TLS settings, like the minimum TLS version or cipher suites, you need to use an HTTPS application. For TCP applications, default settings will apply. The minimum TLS version will be 1.1 and the cipher suites are:

| OpenSSL Name |
| --- |
| AEAD-CHACHA20-POLY1305-SHA256 |
| AEAD-AES128-GCM-SHA256 |
| AEAD-AES256-GCM-SHA384 |
| ECDHE-RSA-CHACHA20-POLY1305 |
| ECDHE-ECDSA-CHACHA20-POLY1305 |
| ECDHE-RSA-AES128-GCM-SHA256 |
| ECDHE-ECDSA-AES128-GCM-SHA256 |
| ECDHE-RSA-AES256-GCM-SHA384 |
| ECDHE-ECDSA-AES256-GCM-SHA384 |
| ECDHE-RSA-AES128-SHA256 |
| ECDHE-RSA-AES128-SHA |
| CDHE-ECDSA-AES128-SHA256 |
| ECDHE-ECDSA-AES128-SHA |
| ECDHE-RSA-AES256-SHA |
| ECDHE-ECDSA-AES256-SHA |
| AES128-GCM-SHA256 |
| AES256-GCM-SHA384 |
| AES128-SHA256 |
| AES128-SHA |
| AES256-SHA |
| ECDHE-RSA-DES-CBC3-SHA |
| DES-CBC3-SHA |

### ALPN

Application-Layer Protocol Negotiation (ALPN) is a TLS extension that lets a client and server agree on an application protocol during the TLS handshake ([RFC 7301 ↗︎](https://www.rfc-editor.org/rfc/rfc7301.html)). The client sends the protocol IDs it supports, such as `h2` for HTTP/2 or `http/1.1`, and the server selects one. IANA maintains the [registry of ALPN protocol IDs ↗︎](https://www.iana.org/assignments/tls-extensiontype-values/tls-extensiontype-values.xhtml#alpn-protocol-ids).

Some clients refuse to connect unless the server selects a protocol. For example, gRPC clients require `h2`, and PostgreSQL clients using direct TLS require `postgresql`. When Edge TLS Termination is on, Spectrum completes the TLS handshake and does not select a protocol by default, so these clients fail. When Edge TLS Termination is off, the handshake passes through to your origin, which handles ALPN itself.

To have Spectrum negotiate ALPN, set the application's edge ALPN protocols (`edge_alpn_protocols`) to the protocol IDs your origin expects, in order of preference. Spectrum selects the first protocol in this list that the client also offers. Leave the list empty to keep the default behavior.

When the list is set, Cloudflare rejects clients that offer none of the listed protocols, or no ALPN at all, before any data reaches your origin. Depending on what the client offers, the TLS handshake fails with a `no_application_protocol` alert, or it completes and Cloudflare closes the connection.

ALPN applies to the connection between the client and Cloudflare. Spectrum does not pass the negotiated protocol on to your origin:

- With **Flexible**, your origin receives the application protocol without TLS. For `h2`, this is HTTP/2 with prior knowledge: cleartext HTTP/2 that starts with the HTTP/2 connection preface.
- With **Full** or **Full (Strict)**, Spectrum's TLS handshake with your origin offers no ALPN, so origin servers that require ALPN reject the connection. For example, gRPC servers built with grpc-go 1.67 or later reject TLS connections without ALPN by default. Use **Flexible** for these origins, or configure the origin server to accept connections without ALPN.

Edge ALPN protocols require Edge TLS Termination (**Flexible**, **Full**, or **Full (Strict)**) and are not available for FTP applications. For Worker origins, set `tls` to `flexible`. Protocol IDs are case-sensitive and must be unique. Each ID is 1 to 255 bytes, and the encoded list, which counts each ID plus one length byte, can be at most 65,535 bytes.

Note

Edge ALPN protocols require Spectrum Enterprise, which is separate from a zone's Enterprise plan. Applications on Pro and Business zones without Spectrum Enterprise do not terminate TLS, so they cannot set `edge_alpn_protocols`. Refer to [Protocols per plan](https://developers.cloudflare.com/spectrum/protocols-per-plan/).

1. In the Cloudflare dashboard, go to **Spectrum**. [Go to **Spectrum** ↗](https://dash.cloudflare.com/?to=/:account/:zone/spectrum)
2. Select **Create an Application**, or open an existing application's menu and select **Edit**.
3. Under **Advanced Options**, make sure **Edge TLS Termination** is on.
4. In **Edge ALPN protocols**, enter each protocol ID, such as `h2`, and press **Enter** after each one. Enter them in order of preference.
5. Select **Add Application** or **Save**.

To create an application, pass the protocol IDs to `--edge-alpn-protocols`, separated by spaces, in order of preference:

npmyarnpnpm

```
npx cf@latest spectrum apps create --zone example.com --dns-type CNAME --dns-name grpc.example.com --protocol tcp/443 --traffic-type direct --origin-direct tcp://192.0.2.1:50051 --tls flexible --edge-alpn-protocols h2 http/1.1
```

```
yarn dlx cf@latest spectrum apps create --zone example.com --dns-type CNAME --dns-name grpc.example.com --protocol tcp/443 --traffic-type direct --origin-direct tcp://192.0.2.1:50051 --tls flexible --edge-alpn-protocols h2 http/1.1
```

```
pnpx cf@latest spectrum apps create --zone example.com --dns-type CNAME --dns-name grpc.example.com --protocol tcp/443 --traffic-type direct --origin-direct tcp://192.0.2.1:50051 --tls flexible --edge-alpn-protocols h2 http/1.1
```

You can also repeat the flag, as in `--edge-alpn-protocols h2 --edge-alpn-protocols http/1.1`. Do not separate protocol IDs with commas: `h2,http/1.1` is a single protocol ID.

To change an existing application, use `--body`. An update replaces the whole application configuration, and fields you leave out are reset to their defaults. Send the complete configuration with `edge_alpn_protocols` added.

1. Get the application's current configuration:npmyarnpnpm

   ```
   npx cf@latest spectrum apps get <APP_ID> --zone example.com
   ```

   ```
   yarn dlx cf@latest spectrum apps get <APP_ID> --zone example.com
   ```

   ```
   pnpx cf@latest spectrum apps get <APP_ID> --zone example.com
   ```

2. Update the application with the same configuration plus `edge_alpn_protocols`:npmyarnpnpm

   ```
   npx cf@latest spectrum apps update <APP_ID> --zone example.com --body '{"dns":{"type":"CNAME","name":"grpc.example.com"},"protocol":"tcp/443","traffic_type":"direct","origin_direct":["tcp://192.0.2.1:50051"],"tls":"flexible","edge_alpn_protocols":["h2"]}'
   ```

   ```
   yarn dlx cf@latest spectrum apps update <APP_ID> --zone example.com --body '{"dns":{"type":"CNAME","name":"grpc.example.com"},"protocol":"tcp/443","traffic_type":"direct","origin_direct":["tcp://192.0.2.1:50051"],"tls":"flexible","edge_alpn_protocols":["h2"]}'
   ```

   ```
   pnpx cf@latest spectrum apps update <APP_ID> --zone example.com --body '{"dns":{"type":"CNAME","name":"grpc.example.com"},"protocol":"tcp/443","traffic_type":"direct","origin_direct":["tcp://192.0.2.1:50051"],"tls":"flexible","edge_alpn_protocols":["h2"]}'
   ```

   Replace the example fields with the application's current values, keeping any other fields it has, such as `edge_ips`, `ip_firewall`, or `proxy_protocol`.

An update replaces the whole application configuration, and fields you leave out are reset to their defaults. Send the complete configuration with `edge_alpn_protocols` added.

1. Get the application's current configuration with the [Get Spectrum application endpoint](https://developers.cloudflare.com/api/resources/spectrum/subresources/apps/methods/get/):<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Zone Settings Write</code>
   - <code>Zone Settings Read</code></details>

   *Get Spectrum application configurationbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/spectrum/apps/$APP_ID" \
   	--request GET \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
   ```

2. Send the same configuration plus `edge_alpn_protocols` to the [Update Spectrum application endpoint](https://developers.cloudflare.com/api/resources/spectrum/subresources/apps/methods/update/):<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Zone Settings Write</code></details>

   *Update Spectrum application configuration using a name for the originbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/spectrum/apps/$APP_ID" \
   	--request PUT \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"dns": {
   				"type": "CNAME",
   				"name": "grpc.example.com"
   		},
   		"protocol": "tcp/443",
   		"traffic_type": "direct",
   		"origin_direct": [
   				"tcp://192.0.2.1:50051"
   		],
   		"tls": "flexible",
   		"edge_alpn_protocols": [
   				"h2"
   		]
   	}'
   ```

   Replace the example fields with the application's current values, keeping any other fields it has, such as `edge_ips`, `ip_firewall`, or `proxy_protocol`.

## Origin TLS Termination

Below are the cipher suites Cloudflare presents to origins during an SSL/TLS handshake. For cipher suites supported at our edge or presented to browsers and other user agents, refer to [Cipher suites](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/cipher-suites/).

The cipher suites below are ordered based on how they appear in the ClientHello, communicating our preference to the origin. Customers do not have the ability to modify the ciphers used by Spectrum.

## Supported cipher suites by protocol

| OpenSSL Name | TLS 1.1 | TLS 1.2 | TLS 1.3 |
| --- | --- | --- | --- |
| AEAD-AES128-GCM-SHA256<sup>[1](#user-content-fn-1)</sup> | ❌ | ❌ | ✅ |
| AEAD-AES256-GCM-SHA384<sup>[1](#user-content-fn-1)</sup> | ❌ | ❌ | ✅ |
| AEAD-CHACHA20-POLY1305-SHA256<sup>[1](#user-content-fn-1)</sup> | ❌ | ❌ | ✅ |
| ECDHE-ECDSA-AES128-GCM-SHA256 | ❌ | ✅ | ❌ |
| ECDHE-RSA-AES128-GCM-SHA256 | ❌ | ✅ | ❌ |
| ECDHE-RSA-AES128-SHA | ✅ | ✅ | ❌ |
| AES128-GCM-SHA256 | ❌ | ✅ | ❌ |
| AES128-SHA | ✅ | ✅ | ❌ |
| AES256-SHA | ✅ | ✅ | ❌ |

## Footnotes

1. Although TLS 1.3 uses the same cipher suite space as previous versions of TLS, TLS 1.3 cipher suites are defined differently, only specifying the symmetric ciphers, and cannot be used with TLS 1.2. Similarly, TLS 1.2 and lower cipher suites cannot be used with TLS 1.3 ([RFC 8446 ↗︎](https://www.rfc-editor.org/rfc/rfc8446.html)). BoringSSL also hard-codes cipher preferences in this order for TLS 1.3. Refer to [TLS 1.3 cipher suites](https://developers.cloudflare.com/ssl/origin-configuration/cipher-suites/#tls-13-cipher-suites) for details. [↩](#user-content-fnref-1) [↩<sup>2</sup>](#user-content-fnref-1-2) [↩<sup>3</sup>](#user-content-fnref-1-3)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/spectrum/reference/configuration-options/#page","headline":"Configuration options","description":"Configurable options for Spectrum applications, including edge and origin ports and protocols.","url":"https://developers.cloudflare.com/spectrum/reference/configuration-options/","inLanguage":"en","image":"https://developers.cloudflare.com/spectrum/reference/configuration-options/og.png?v=a0f8992ba404a747","dateModified":"2026-12-01","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
