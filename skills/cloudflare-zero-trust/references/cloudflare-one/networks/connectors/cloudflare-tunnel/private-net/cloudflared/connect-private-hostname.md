---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect a private hostname in Zero Trust networking.
title: Connect a private hostname
image: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/og.png?v=8a696e856c49ddc9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Connect a private hostname

Instead of managing static IP lists and routes, you can connect users to private HTTP and non-HTTP applications using their hostnames (for example, `wiki.internal.local`). Private hostname routes are especially useful when the application has an unknown or ephemeral IP, which often occurs when infrastructure is provisioned by a third-party cloud provider.

1. [Client device](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/)

   Requests `wiki.internal.local`
2. DNS query↓
3. [Cloudflare Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/)

   Returns a token IP, then rewrites the destination to the real IP. `172.64.128.0/20`
4. Hostname route↓
5. [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/)

   Forwards traffic to your private network, or egresses it to the public Internet
6. ↓
7. Private host

   `wiki.internal.local` · `10.0.0.50`

When a user requests a private hostname, Cloudflare Gateway assigns an initial resolved IP to route the traffic through your tunnel to the correct private IP address. By default, this IP is drawn from a Cloudflare-owned public IPv4 range (`172.64.128.0/20`) rather than Carrier-Grade NAT (CGNAT) space, so it does not trigger [Google Chrome's Local Network Access restrictions](#google-chrome-restricts-access-to-private-hostnames). You can also [configure a custom range](https://developers.cloudflare.com/cloudflare-one/networks/routes/configure-initial-resolved-ips/) if it conflicts with your existing network. For a deep dive into the architecture and packet flow, refer to our [announcement blog post ↗︎](https://blog.cloudflare.com/tunnel-hostname-routing/).

## Supported on-ramps/off-ramps

The table below summarizes the Cloudflare One products that are compatible with private hostname routing. Refer to the table legend for guidance on interpreting the table.

✅ Product works with no caveats
 🚧 Product can be used with some caveats
 ❌ Product cannot be used

### Device connectivity

End users can connect to private hostnames using the following traffic on-ramps:

| On-ramp method | Compatibility |
| --- | --- |
| [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/) | ✅ |
| [PAC files](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/) | ✅ |
| [Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/) | ✅ |
| [Cloudflare Mesh](https://developers.cloudflare.com/mesh/) | ✅ |
| [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/zero-trust/cloudflare-gateway/) | 🚧<sup>[1](#user-content-fn-1)</sup> |

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> |
| --- |
| Traffic and DNS mode |

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2025.4.929.0 |
| macOS | ✅ | 2025.4.929.0 |
| Linux | ✅ | 2025.4.929.0 |
| iOS | ✅ | 1.11 |
| Android | ✅ | 2.4.2 |
| ChromeOS | ✅ | 2.4.2 |

</details>

## Footnotes

1. Not compatible with [ECMP routing](https://developers.cloudflare.com/cloudflare-wan/reference/traffic-steering/#equal-cost-multi-path-routing). For hostname-based routing to work, DNS queries and the resulting network traffic must reach Cloudflare over the same IPsec/GRE tunnel.
   [↩](#user-content-fnref-1)

### Private network connectivity

Private hostname routing works with the off-ramps below. Other traffic off-ramps require IP-based routes.

| Connector | Compatibility | Minimum version |
| --- | --- | --- |
| [cloudflared](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/) | ✅ | 2025.7.0 |
| [Cloudflare Mesh](https://developers.cloudflare.com/mesh/features/routes/#hostname-routes) | ✅ | 2026.6.822.0 (Linux) |
| [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/zero-trust/cloudflare-gateway/) | ❌ | |

## How hostnames match

A hostname route is either a suffix route or an exact route. A suffix route (**Hostname and subdomains**, the default) covers the hostname and every subdomain. An exact route (**Only this hostname**) covers that hostname only.

When several routes cover a hostname, an exact route takes precedence, followed by the longest suffix route. For details, refer to [Match types](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#match-types) and [Route precedence](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#route-precedence). To check which route handles a hostname, [test a route](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#test-a-route).

## Connect a private hostname

This section covers how to enable remote access to a private hostname application using `cloudflared`.

### Prerequisites

Before you can connect to private hostnames, you must enable the Gateway proxy.

1. Go to **Traffic controls** > **Traffic settings**.
2. In **Proxy and inspection**, turn on **Allow Secure Web Gateway to proxy traffic**.
3. Select **TCP**.
4. Select **UDP** (required to proxy traffic to internal DNS resolvers).
5. (Recommended) To proxy traffic for diagnostic tools such as `ping` and `traceroute`, select **ICMP**. You may also need to [update your system](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy/#icmp) to allow ICMP traffic through `cloudflared`.

1) Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token):
   - `Zero Trust Write`
2) Turn on the TCP and/or UDP proxy using the [`cloudflare_zero_trust_device_settings` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_device_settings) resource:

   ```tf
   resource "cloudflare_zero_trust_device_settings "global_warp_settings" {
   	account_id            = var.cloudflare_account_id
     gateway_proxy_enabled = true
   	gateway_udp_proxy_enabled = true
   }
   ```

Cloudflare will now proxy traffic from enrolled devices, except for the traffic excluded in your [split tunnel settings](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/#3-route-private-network-ips-through-the-cloudflare-one-client). For more information on how Gateway forwards traffic, refer to [Gateway proxy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy/).

Your devices must also forward the following traffic to Cloudflare:

- Initial resolved IPs:
  - **IPv4**: `172.64.128.0/20`
  - **IPv6**: `2606:4700:0cf1:4000::/64` This is the default range. You can [configure a custom initial resolved IP range](https://developers.cloudflare.com/cloudflare-one/networks/routes/configure-initial-resolved-ips/) for IPv4 if it conflicts with your existing network.
- DNS queries for your private hostname

Configuration steps vary depending on your [device on-ramp](#device-connectivity):

<details>

<summary>

Cloudflare One Clients

</summary>

1. In your WARP <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/">device profile</a>, configure <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/">Split Tunnels</a> such that the initial resolved IPs route through the WARP tunnel. Configuration depends on your <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/#change-split-tunnels-mode">Split Tunnels mode</a>:
   - **Exclude mode**: Delete <code>100.64.0.0/10</code> from your Split Tunnels list. We recommend <a href="https://developers.cloudflare.com/cloudflare-one/networks/routes/reserved-ips/#split-tunnel-configuration">adding back the IP ranges</a> that are not explicitly used for Cloudflare One services. This reduces the risk of conflicts with existing private network configurations that may use the CGNAT address space.
   - **Include mode**: Add Split Tunnel entries for the following IP addresses:
     - **IPv4**: <code>172.64.128.0/20</code>
     - **IPv6**: <code>2606:4700:0cf1:4000::/64</code>This is the default range. You can <a href="https://developers.cloudflare.com/cloudflare-one/networks/routes/configure-initial-resolved-ips/">configure a custom initial resolved IP range</a> for IPv4 if it conflicts with your existing network.
2. In <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/local-domains/">Local Domain Fallback</a>, delete the top-level domain for your private hostname. This configures WARP to send the DNS query to Cloudflare Gateway for resolution.

</details>

<details>

<summary>

Cloudflare Mesh

</summary>

To attract a hostname's traffic to a Mesh node instead of a <code>cloudflared</code> tunnel, add a <a href="https://developers.cloudflare.com/mesh/features/routes/#hostname-routes">hostname route</a> to the node. The initial resolved IP listed above must route through Cloudflare on both the Mesh node and client device profiles, and — for a private hostname — the node must be able to resolve the hostname (via its local hosts file or a Gateway resolver policy). Refer to <a href="https://developers.cloudflare.com/mesh/features/routes/#hostname-routes">Hostname routes</a>.

</details>

<details>

<summary>

Cloudflare WAN

</summary>

1. Ensure that the initial resolved IP listed above <a href="https://developers.cloudflare.com/cloudflare-wan/configuration/how-to/configure-routes/">route through Cloudflare WAN</a> to Cloudflare.
2. <a href="https://developers.cloudflare.com/cloudflare-wan/zero-trust/cloudflare-gateway/#dns-filtering">Point the DNS resolver</a> for your Cloudflare WAN network to Cloudflare Gateway.

</details>

### 1. Connect the application to Cloudflare

1. Log in to the Cloudflare dashboard and go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Select **Create a tunnel**.
3. Enter a name for your tunnel. We suggest choosing a name that reflects the type of resources you want to connect through this tunnel (for example, `enterprise-VPC-01`).
4. Select **Create Tunnel**.
5. Choose your operating system, then copy the installation command and run it in a terminal on your origin server.
6. Wait for the tunnel to connect. Once the connection is established, select **Continue**.

8) After the tunnel is connected, go to the tunnel's **Routes** tab and select **Add route**, then select **Private hostname**.
9) Enter the fully qualified domain name (FQDN) that represents your application (for example, `wiki.internal.local`).<details><summary>

   Hostname format restrictions</summary>

   - **Character limit:** Must be at most 255 characters.
   - **Supported wildcards:** A single wildcard (<code>*</code>) is allowed, and it must represent a full DNS label. Example: <code>*.internal.local</code>
   - **Unsupported wildcards:** The following wildcard formats are not supported:
     - Partial wildcards such as <code>*-dev.internal.local</code> or <code>dev-*.internal.local</code>.
     - Wildcards in the middle, such as <code>foo*bar.internal.local</code> or <code>foo.*.internal.local</code>.
     - Multiple wildcards in the hostname, such as <code>*.*.internal.local</code>.
   - **Wildcard trimming:** Leading wildcards (<code>*</code>) are trimmed off, because a **Hostname and subdomains** route already covers every subdomain. For example, <code>*.internal.local</code> is saved as <code>internal.local</code>, which covers <code>internal.local</code>, <code>foo.internal.local</code>, and <code>foo.bar.internal.local</code>.
   - **Dot trimming:** Leading and ending dots (<code>.</code>) are allowed but trimmed off.
   - **Only this hostname:** Wildcards and trimming apply only to **Hostname and subdomains** routes. An **Only this hostname** route requires a hostname in <a href="https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#standard-hostname-form">standard form</a>.</details>

10) In **Match**, choose what the route covers:
    - **Hostname and subdomains** (default): The hostname and every subdomain.
    - **Only this hostname**: The hostname only. The hostname must be in [standard form](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#standard-hostname-form).
11) Select **Save**.

### 2. Configure DNS resolution

When Gateway receives a request for your private hostname, it must resolve the hostname to a private IP address. There are two ways to configure this, depending on your network topology.

#### Scenario A: Use the system resolver (Default)

By default, `cloudflared` uses the private DNS resolver configured on its host machine (for example, in `/etc/resolv.conf` on Linux).

If the machine running `cloudflared` can already resolve `wiki.internal.local` to its private IP using the local system resolver, no further configuration is required. You can skip to [Step 3](#3-recommended-filter-network-traffic-with-gateway).

#### Scenario B: Use a specific private DNS server (Advanced)

If you need `cloudflared` to use a specific internal DNS server that is different from the host's default resolver, you must explicitly connect that DNS server to Cloudflare via an [IP/CIDR route](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-cidr/). You will also need to configure a [Gateway resolver policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/) to route queries to this specific private DNS server.

1. To create an IP/CIDR route for the DNS server:
   1. Go to **Networking** > **Routes**. [Go to **Routes** ↗](https://dash.cloudflare.com/?to=/:account/magic-networks/routes)
   2. Select **Add CIDR route**.
   3. Enter the private IP address of your internal DNS resolver.
   4. Select the Cloudflare Tunnel that connects to the network where this DNS server resides.
   5. Select **Create**.
2. To create a resolver policy:
   1. Go to **Traffic controls** > **Resolver policies**.
   2. Select **Create a policy**.
   3. Create an expression that matches the private hostname:

      | Selector | Operator | Value |
      | --- | --- | --- |
      | Host | in | `wiki.internal.local` |
   4. Under **Configure custom DNS resolvers**, enter the private IP address of your internal DNS server.
   5. From the dropdown menu, select the `- Private` routing option and the [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) assigned to the tunnel you selected in the previous step.
   6. Select **Create policy**.

### 3. (Recommended) Filter network traffic with Gateway

By default, all devices enrolled in your Zero Trust organization can connect to your private network through Cloudflare Tunnel. You can configure Gateway to inspect your network traffic and either block or allow access based on user identity and device posture. To learn more about policy design, refer to [Secure your first application](https://developers.cloudflare.com/learning-paths/replace-vpn/build-policies/create-policy/).

To prevent Cloudflare One Client users from accessing your entire private network, we recommend creating a [catch-all Gateway block policy](https://developers.cloudflare.com/learning-paths/replace-vpn/build-policies/create-policy/#catch-all-policy) for your private IP space. You can then layer on higher priority Allow policies (in either Access or Gateway) which grant users access to specific applications or IPs.

#### Option 1: Access application (recommended)

You can create an [Access self-hosted application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/self-hosted-private-app/) for your private hostname and configure [Access policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) within that application. This option allows you to manage user access alongside your SaaS and other web apps.

#### Option 2: Gateway firewall policies

If you prefer to secure the application using a traditional firewall model, you can build Gateway network policies using the [SNI](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/#sni) or [SNI Domain](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/#sni-domain) selector. For an additional layer of protection, add a Gateway DNS policy to allow or block the [Host](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/#host) or [Domain](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/#domain) from resolving.

<details>

<summary>

Example network policies

</summary>

The following example consists of two policies: the first allows specific users to reach your application, and the second blocks all other traffic.

1. Allow company employees

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| SNI | in | <code>wiki.internal.local</code> | And | Allow |
| User Email | matches regex | <code>.*@example.com</code> |  | |

2. Catch-all block policy

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Destination IP | in | <code>10.0.0.0/8</code> | Block |

</details>

<details>

<summary>

Example DNS policy

</summary>

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Host | in | <code>wiki.internal.local</code> | And | Allow |
| User Email | matches regex | <code>.*@example.com</code> |  | |

</details>

SNI selector limitations

By default, SNI selectors only apply to HTTPS traffic on port `443`. To inspect traffic on every port, turn on [protocol detection](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/) and choose to [inspect on all ports](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/#inspect-on-all-ports).

Additionally, SNI selectors will only apply to Cloudflare One Client traffic. If your users will be connecting from other [on-ramps](#device-connectivity), you can allow or block network traffic using the [Destination IP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/#destination-ip) selector instead of SNI.

Origins with private or self-signed certificates

If your private HTTPS application presents a certificate that is not issued by a publicly trusted certificate authority (for example, a self-signed certificate or one issued by your organization's internal CA), Gateway cannot validate the certificate and returns [Error 526](https://developers.cloudflare.com/cloudflare-one/traffic-controls/troubleshooting/) when [TLS decryption](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/) is turned on.

To reach the application, create a Gateway HTTP Allow policy that matches it and set the [untrusted certificate action](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#untrusted-certificates) to *Pass through*. This also applies when you secure the application with an [Access self-hosted application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/self-hosted-private-app/) over HTTPS on port `443`, because the browser-based login flow depends on TLS decryption.

### 4. Test the connection

End users can now reach the application by going to its private hostname. For example, to connect to a private web application, open a browser and go to `wiki.internal.local`.

#### Troubleshooting

If you cannot connect, verify the following:

1. **Confirm DNS resolution** - From the device, confirm that you can successfully resolve the private hostname:

   ```sh
   nslookup wiki.internal.local
   ```

   ```sh
   Server:		127.0.2.2
   Address:	127.0.2.2#53

   Non-authoritative answer:
   Name:	wiki.internal.local
   Address: 172.64.128.48
   ```

   The query should resolve using [WARP's DNS proxy](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/client-architecture/#dns-traffic) and return a Gateway initial resolved IP. If the query fails to resolve or returns a different IP, check your [Local Domain Fallback](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/local-domains/) configuration and [Gateway resolver policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/).
2. **Check Gateway logs** - Review your [Gateway network logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/) to see if the connection is being blocked by a policy.
3. **Verify tunnel status** - Confirm that your tunnel is healthy and connected by checking [tunnel status](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/monitor-tunnels/).
4. **Test connectivity to initial resolved IP** - When you connect to the application using its private hostname, the device should make a connection to the initial resolved IP:

   ```sh
   curl -v4 http://wiki.internal.local
   ```

   ```sh
   * Trying 172.64.128.48:80...
   * Connected to wiki.internal.local (172.64.128.48) port 80
   ...
   ```

   If the request fails, confirm that the initial resolved IP [routes through the WARP tunnel](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/). You can also check your [tunnel logs](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/monitor-tunnels/logs/) to confirm that requests are routing to the application's private IP.
5. **Check for certificate errors** - If your private HTTPS application returns [Error 526](https://developers.cloudflare.com/cloudflare-one/traffic-controls/troubleshooting/), Gateway could not validate the origin's certificate. Create a Gateway HTTP Allow policy that matches the application and set the [untrusted certificate action](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#untrusted-certificates) to *Pass through*.

## Limitations

### Google Chrome restricts access to private hostnames

Starting with [Chrome 142 ↗︎](https://developer.chrome.com/release-notes/142), Local Network Access (LNA) restricts requests from websites to local IP addresses. LNA is implemented at the Chromium engine level, so this affects all Chromium-based browsers (for example, Microsoft Edge, Brave, and Opera), not only Google Chrome. This can affect accounts whose Gateway initial resolved IP range is still drawn from Carrier-Grade NAT (CGNAT) address space (`100.64.0.0/10`) — for example, the legacy default range `100.80.0.0/16`, or a custom range configured within CGNAT space. These browsers categorize such addresses as belonging to a local network. When a website loaded from a public IP makes subrequests to a domain resolved through an initial resolved IP in this space, the browser treats this as a public-to-local network request and displays a prompt asking the user to allow access to devices on the local network. The browser blocks requests to these domains until the user accepts this prompt.

This commonly occurs when an Egress policy matches broadly used domains (such as `cloudfront.net` or `github.com`), causing subrequests from public pages to resolve into CGNAT space.

Accounts using the current default initial resolved IP range (`172.64.128.0/20`) are not affected, because this range is public Cloudflare address space rather than CGNAT. If your account was created before this default changed, or if you configured a custom CGNAT-space range, refer to [Configure initial resolved IPs](https://developers.cloudflare.com/cloudflare-one/networks/routes/configure-initial-resolved-ips/) to move to a non-CGNAT range instead of relying on the following browser workarounds.

The workarounds below use Google Chrome Enterprise policies. If your organization manages a different Chromium-based browser, consult that browser's enterprise policy documentation for an equivalent control.

#### Iframes

If the affected request originates from within an iframe (for example, an application embedded in a third-party portal), the iframe must declare the `local-network-access` permission for the browser prompt to appear in the parent frame:

- **Chrome 142-144**: Use the `allow="local-network-access"` attribute on the iframe element.
- **Chrome 145+**: The permission was split into `allow="local-network"` and `allow="loopback-network"`.

If iframes are nested, every iframe in the chain must include the appropriate attribute. Since third-party applications control their own iframe attributes, this may not be configurable by the end user.

#### Workarounds

To avoid this issue, choose one of the following options:

- **Override IP address space classification (Chrome 146+)**: Use the [`LocalNetworkAccessIpAddressSpaceOverrides` ↗︎](https://chromeenterprise.google/policies/#LocalNetworkAccessIpAddressSpaceOverrides) Chrome Enterprise policy to reclassify your CGNAT-space initial resolved IP range (for example, `100.80.0.0/16`) as public. This is the most targeted fix because it only changes the classification for the initial resolved IP range rather than disabling security checks entirely.
- **Allow specific URLs (Chrome 140+)**: Use the [`LocalNetworkAccessAllowedForUrls` ↗︎](https://chromeenterprise.google/policies/#LocalNetworkAccessAllowedForUrls) Chrome Enterprise policy to exempt specific websites from Local Network Access checks. Note that `https://*` is a valid entry to disable checks for all URLs.
- **Allow specific URLs (Chrome 146+)**: Use the [`LocalNetworkAllowedForUrls` ↗︎](https://chromeenterprise.google/policies/#LocalNetworkAllowedForUrls) Chrome Enterprise policy, which replaces `LocalNetworkAccessAllowedForUrls` starting in Chrome 146.
- **Opt out of Local Network Access restrictions (Chrome 142-152)**: Use the [`LocalNetworkAccessRestrictionsTemporaryOptOut` ↗︎](https://chromeenterprise.google/policies/#LocalNetworkAccessRestrictionsTemporaryOptOut) Chrome Enterprise policy to completely opt out of Local Network Access restrictions. This is a temporary policy and will be removed after Chrome 152.
- **Disable the Chrome feature flag**: Go to `chrome://flags` and set the **Local Network Access Checks** flag to *Disabled*. This approach is suitable for individual users but not for enterprise-wide deployment.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/#page","headline":"Connect a private hostname","description":"Connect a private hostname in Zero Trust networking.","url":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/og.png?v=8a696e856c49ddc9","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Private networks"]}
```
