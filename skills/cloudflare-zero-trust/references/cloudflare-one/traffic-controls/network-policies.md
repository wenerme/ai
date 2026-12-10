---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure Network policies in Gateway.
title: Network policies
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/og.png?v=d73f56786cd3663f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Network policies

Note

To enable this feature, download and deploy the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/) on your devices.

Network policies control TCP and UDP traffic between your users and network destinations. Use them to allow or block non-HTTP traffic such as SSH, RDP, and database connections based on IP addresses, ports, and protocols.

Because Cloudflare One [integrates with your identity provider](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/), you can also create identity-based network policies. This allows you to control access to non-HTTP resources on a per-user basis regardless of the user's location or device.

A network policy consists of an **Action** and a logical expression that determines the scope of the action. To build an expression, choose a **Selector** and an **Operator**, then enter a value or range of values in the **Value** field. You can use **And** and **Or** logical operators to evaluate multiple conditions.

- [Actions](#actions)
- [Selectors](#selectors)
- [Comparison operators](#comparison-operators)
- [Value](#value)
- [Logical operators](#logical-operators)

If a condition in an expression joins a query attribute (such as *Source IP*) and a response attribute (such as *Resolved IP*), then the condition will be evaluated when the response is received.

Terraform provider v4 precedence limitation

To avoid conflicts, version 4 of the Terraform Cloudflare provider applies a hash calculation to policy precedence. For example, a precedence of `1000` may become `1000901`. This can cause errors when reordering policies. To avoid this issue, manually set the precedence of policies created with Terraform using the [Update a Zero Trust Gateway rule](https://developers.cloudflare.com/api/resources/zero_trust/subresources/gateway/subresources/rules/methods/update/) endpoint.

To ensure your precedence is set correctly, Cloudflare recommends [upgrading your Terraform provider to version 5 ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/guides/version-5-upgrade).

## Actions

Like actions in DNS and HTTP policies, actions in network policies define which decision you want to apply to a given set of elements. You can assign one action per policy.

### Allow

API value: `allow`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#access-infrastructure-target">Access Infrastructure Target</a>
- <a href="#access-private-app">Access Private App</a>
- <a href="#application">Application</a>
- <a href="#browser-isolation">Browser Isolation</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#destination-port">Destination Port</a>
- <a href="#detected-protocol">Detected Protocol</a>
- <a href="#protocol">Protocol</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-categories">Security Risks</a>
- <a href="#sni">SNI</a>
- <a href="#sni-domain">SNI Domain</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#source-port">Source Port</a>
- <a href="#traffic-destination">Traffic Destination</a>
- <a href="#traffic-source">Traffic Source</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

Policies with Allow actions allow network traffic to reach certain IPs or ports. In a default-block configuration, Allow policies define the exceptions — traffic that does not match an Allow policy will be blocked by a lower-priority catch-all Block policy. For example, the following configuration allows specific users to reach a given IP address:

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Destination IP | in | `92.100.02.102` | And | Allow |
| Email | in | `*@example.com` |  | |

### Block

API value: `block`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#access-infrastructure-target">Access Infrastructure Target</a>
- <a href="#access-private-app">Access Private App</a>
- <a href="#application">Application</a>
- <a href="#browser-isolation">Browser Isolation</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#destination-port">Destination Port</a>
- <a href="#detected-protocol">Detected Protocol</a>
- <a href="#protocol">Protocol</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-categories">Security Risks</a>
- <a href="#sni">SNI</a>
- <a href="#sni-domain">SNI Domain</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#source-port">Source Port</a>
- <a href="#traffic-destination">Traffic Destination</a>
- <a href="#traffic-source">Traffic Source</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

Policies with Block actions block network traffic from reaching certain IPs or ports. For example, the following configuration blocks all traffic directed to port 443:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Destination Port | in | `443` | Block |

#### Cloudflare One Client block notifications

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/plans/zero-trust-services/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>Traffic only mode</li></ul> | Enterprise |

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2024.1.159.0 |
| macOS | ✅ | 2024.1.160.0 |
| Linux | ❌ | |
| iOS | ✅ | 1.7 |
| Android | ✅ | 1.4 |
| ChromeOS | ✅ | 1.4 |

</details>

Turn on **Display block notification for Cloudflare One Client** to display notifications for Gateway block events. Blocked users will receive an operating system notification from the Cloudflare One Client with a custom message you set. If you do not set a custom message, the Cloudflare One Client will display a default message. Custom messages must be 100 characters or less. The Cloudflare One Client will only display one notification per minute.

Upon selecting the notification, the Cloudflare One Client will direct your users to the [Gateway block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/gateway-block-page/) you have configured. Optionally, you can direct users to a custom URL, such as an internal support form.

When you turn on **Send policy context**, Gateway will append details of the matching request to the redirected URL as a query string. Not every context field will be included. Potential policy context fields include:

<details>

<summary>

Policy context fields

</summary>

| Field | Definition | Example |
| --- | --- | --- |
| User email | Email of the user that made the query. | <code>&amp;cf_user_email=user@example.com</code> |
| Site URL | Full URL of the original HTTP request or domain name in DNS query. | <code>&amp;cf_site_uri=https%3A%2F%2Fmalware.testcategory.com%2F</code> |
| URL category | <a href="https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/">Domain categories</a> of the URL to be redirected. | <code>&amp;cf_request_categories=New%20Domains,Newly%20Seen%20Domains</code> |
| Original HTTP referer | For HTTP traffic, the original HTTP referer header of the HTTP request. | <code>&amp;cf_referer=https%3A%2F%2Fexample.com%2F</code> |
| Rule ID | ID of the Gateway policy that matched the request. | <code>&amp;cf_rule_id=6d48997c-a1ec-4b16-b42e-d43ab4d071d1</code> |
| Source IP | Source IP address of the device that matched the policy. | <code>&amp;cf_source_ip=203.0.113.5</code> |
| Device ID | UUID of the device that matched the policy. | <code>&amp;cf_device_id=6d48997c-a1ec-4b16-b42e-d43ab4d071d1</code> |
| Application names | Name of the application the redirected domain corresponds to, if any. | <code>&amp;cf_application_name=Salesforce</code> |
| Filter | The traffic type filter that triggered the block. | <code>&amp;cf_filter=http</code>, <code>&amp;cf_filter=dns</code>, <code>&amp;cf_filter=av</code>, or <code>&amp;cf_filter=l4</code> |
| Account ID | <a href="https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/">Cloudflare account ID</a> of the associated Zero Trust account. | <code>&amp;cf_account_id=d57c3de47a013c03ca7e237dd3e61d7d</code> |
| Query ID | ID of the DNS query for which the redirect took effect. | <code>&amp;cf_query_id=f8dc6fd3-a7a5-44dd-8b77-08430bb4fac3</code> |
| Connection ID | ID of the proxy connection for which the redirect took effect. | <code>&amp;cf_connection_id=f8dc6fd3-a7a5-44dd-8b77-08430bb4fac3</code> |
| Request ID | ID of the HTTP request for which the redirect took effect. | <code>&amp;cf_request_id=f8dc6fd3-a7a5-44dd-8b77-08430bb4fac3</code> |

</details>

Ensure that your operating system allows notifications for the Cloudflare One Client. Your device may not display notifications if focus, do not disturb, or screen sharing settings are turned on. To turn on client notifications on macOS devices running DisplayLink software, you may have to allow system notifications when mirroring your display. For more information, refer to the [macOS documentation ↗︎](https://support.apple.com/guide/mac-help/change-notifications-settings-mh40583/mac).

### Network Override

API value: `l4_override`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#destination-port">Destination Port</a>
- <a href="#protocol">Protocol</a>
- <a href="#sni">SNI</a>
- <a href="#sni-domain">SNI Domain</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#source-port">Source Port</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

Policies with Network Override actions override traffic directed to or coming from certain IPv4/IPv6 addresses or ports. Destination IPs can be public IPs or private IPs connected to your Zero Trust network. For example, the following configuration overrides traffic sent to a public IP with a private IP based on a user's identity:

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Destination IP | in | `95.92.143.151` | And | Network Override |
| User Email | in | `*@example.com` | And | |
| Override IP |  | `10.0.0.1` |  | |

Caution

If the override destination IP is unreachable, Gateway still rewrites the destination but does not log the connection. The traffic fails silently with no log entry. Verify that your override IP is reachable before deploying this policy.

Gateway will only log successful override connections in your [network logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/#network-logs).

## Selectors

Use the [shared selector names](https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/#selector-names) when creating or updating expressions. Existing expressions using legacy names remain supported.

Use [traffic profiles](https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/) to reuse conditions from this policy section. A profile must support the policy type and match the section where you reference it.

Gateway matches network traffic against the following selectors, or criteria.

### Access Infrastructure Target

All [targets](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#1-add-a-target) secured by an [Access infrastructure application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/).

| UI name | API example |
| --- | --- |
| Access Infrastructure Target | `access.target` |

### Access Private App

All destination IPs and hostnames secured by an [Access self-hosted private application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/self-hosted-private-app/).

| UI name | API example |
| --- | --- |
| Self-hosted Access App with Private Address | `access.private_app` |

### Application

You can apply network policies to Cloudflare-managed applications and [custom applications](https://developers.cloudflare.com/cloudflare-one/team-and-resources/app-library/custom-applications/) created in your account with the same Application selector. Refer to [Applications and app types](https://developers.cloudflare.com/cloudflare-one/traffic-controls/application-app-types/) for more information.

| UI name | API example |
| --- | --- |
| Application | `any(app.ids[*] in {505})` |

For custom applications, a hostname or destination IP must match the application's definition. Configured ports and protocols further restrict the match. Refer to [custom application matching](https://developers.cloudflare.com/cloudflare-one/traffic-controls/application-app-types/#custom-application-matching).

### Browser Isolation Beta

Whether the current session is running inside [Remote Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/). Use this selector to apply different policy behavior to isolated and non-isolated traffic.

| UI name | API example |
| --- | --- |
| Browser Isolation | `is_isolated == true` |

### Content Categories

Applications within a specific [security category](https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/#content-categories) as categorized by [Cloudflare Radar](https://developers.cloudflare.com/radar/glossary/#content-categories).

| UI name | API example |
| --- | --- |
| Content Categories | `any(content_categories[*] in {1})` |

### Destination Continent

The continent where the request is destined. Geolocation is determined from the target IP address. To specify a continent, enter its two-letter code into the **Value** field:

| Continent | Code |
| --- | --- |
| Africa | `AF` |
| Antarctica | `AN` |
| Asia | `AS` |
| Europe | `EU` |
| North America | `NA` |
| Oceania | `OC` |
| South America | `SA` |

| UI name | API example |
| --- | --- |
| Destination Continent IP Geolocation | `ip.dst.continent == "EU"` |

### Destination Country

The country that the request is destined for. Geolocation is determined from the target IP address. To specify a country, enter its [ISO 3166-1 Alpha 2 code ↗︎](https://www.iso.org/obp/ui/#search/code/) in the **Value** field.

| UI name | API example |
| --- | --- |
| Destination Country IP Geolocation | `ip.dst.country == "RU"` |

### Destination IP

The IP address of the request's target.

| UI name | API example |
| --- | --- |
| Destination IP | `ip.dst in {198.51.100.0/24}` |

### Destination Port

The port number of the request's target.

| UI name | API example |
| --- | --- |
| Destination Port | `net.dst.port == 2222` |

### Detected Protocol

The inferred network protocol based on Cloudflare's [protocol detection](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/).

| UI name | API example |
| --- | --- |
| Detected Protocol | `net.protocol.detection == "ssh"` |

### Device attributes

Use device attributes to target devices directly, without creating a posture check. These selectors match information about enrolled Cloudflare One Clients, including administrator-assigned tags.

The **Device attributes** group includes the following selectors:

| UI name | API example |
| --- | --- |
| Device OS | `device.os.type == "windows"` |
| Device Name | `device.name == "kiosk-01"` |
| Device Serial Number | `device.serial_number in {"ABC123" "DEF456"}` |
| Device ID | `device.id == "6d48997c-a1ec-4b16-b42e-d43ab4d071d1"` |
| Device Manufacturer | `device.manufacturer == "Acme"` |
| Device Model | `device.model == "Model One"` |
| Device Client Version | `device.client_version >= "2026.1.0"` |
| Device Tag | `device.tags["device-type"] == "kiosk"` |

You can [tag devices](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/#tag-devices) with key-value pairs and use **Device Tag** to apply policies to those groups.

To match an OS version, select one **Device OS** and select **Add version**. For supported operators, OS-specific version fields, and matching behavior, refer to [Device attributes](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/).

When using the API or Terraform, put device attribute expressions in `identity`.

### Device Posture

With the Device Posture selector, admins can use signals from end-user devices to secure access to their internal and external resources. For example, a security admin can choose to limit all access to internal applications based on whether specific software is installed on a device and/or if the device or software are configured in a particular way.

To match OS, hostname, serial number, physical-device ID, hardware, or client version without a posture check, use [device attribute selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/). Continue to use posture checks for device health requirements.

For more information on device posture checks, refer to [Device posture](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/).

| UI name | API example |
| --- | --- |
| Passed Device Posture Checks | `any(device_posture.checks.failed[*] in {"1308749e-fcfb-4ebc-b051-fe022b632644"})`, `any(device_posture.checks.passed[*] in {"1308749e-fcfb-4ebc-b051-fe022b632644"})"` |

### Protocol

The protocol used to send the packet.

| UI name | API example |
| --- | --- |
| Protocol | `net.protocol == "tcp"` |

Note

To enable Gateway filtering on TCP and UDP, go to **Traffic controls** > **Traffic settings** > **Allow Secure Web Gateway to proxy traffic**. Network policies apply to all enabled protocols unless you use the **Protocol** selector within a policy.

### Proxy Endpoint

The [proxy server](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/) where your browser forwards HTTP traffic.

| UI name | API example |
| --- | --- |
| Proxy Endpoint | `proxy.endpoint == "3ele0ss56t.proxy.cloudflare-gateway.com"` |

### Security Categories

Applications within a specific [security category](https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/#security-categories) as categorized by [Cloudflare Radar](https://developers.cloudflare.com/radar/glossary/#content-categories).

| UI name | API example |
| --- | --- |
| Security Categories | `any(security_categories[*] in {1})` |

### SNI

Server Name Indication (SNI) is the hostname a client sends during the TLS handshake, before encryption begins. Gateway reads the SNI to identify the destination of encrypted traffic. The SNI selector matches the exact hostname.

By default, SNI selectors only apply to HTTPS traffic on port `443`. To inspect traffic on every port, turn on [protocol detection](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/) and choose to [inspect on all ports](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/#inspect-on-all-ports).

| UI name | API example |
| --- | --- |
| SNI | `net.sni.host == "www.example.com"` |

### SNI Domain

The domain whose Server Name Indication (SNI) header Gateway will filter traffic against. For example, a rule for `example.com` will match `example.com`, `www.example.com`, and `my.test.example.com`.

By default, SNI selectors only apply to HTTPS traffic on port `443`. To inspect traffic on every port, turn on [protocol detection](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/) and choose to [inspect on all ports](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/#inspect-on-all-ports).

| UI name | API example |
| --- | --- |
| SNI Domain | `net.sni.domains == "example.com"` |

### Source Continent

The continent of the user making the request.

Geolocation is determined from the device's public IP address (typically assigned by the user's ISP). To specify a continent, enter its two-letter code into the **Value** field:

| Continent | Code |
| --- | --- |
| Africa | `AF` |
| Antarctica | `AN` |
| Asia | `AS` |
| Europe | `EU` |
| North America | `NA` |
| Oceania | `OC` |
| South America | `SA` |

| UI name | API example |
| --- | --- |
| Source Continent IP Geolocation | `ip.src.continent == "North America"` |

### Source Country

The country of the user making the request.

Geolocation is determined from the device's public IP address (typically assigned by the user's ISP). To specify a country, enter its [ISO 3166-1 Alpha-2 code ↗︎](https://www.iso.org/obp/ui/#search/code/) in the **Value** field.

| UI name | API example |
| --- | --- |
| Source Country IP Geolocation | `ip.src.country == "RU"` |

### Source Internal IP

Use this selector to apply network policies to a private IP address, assigned by a user's local network, that requests arrive to Gateway from.

| UI name | API example |
| --- | --- |
| Source Internal IP | `ip.src_internal == "192.168.86.0/27"` |

### Source IP

The originating IP address or addresses of a device proxied by Gateway.

| UI name | API example |
| --- | --- |
| Source IP | `ip.src[*] in {10.0.0.0/8}` |

### Source Port

The originating port of a device proxied by Gateway.

| UI name | API example |
| --- | --- |
| Source Port | `net.src.port == "2222"` |

### Traffic Destination Beta

The method used to off-ramp traffic from Cloudflare. Use this selector to apply policies based on how traffic leaves Gateway.

| UI name | API example |
| --- | --- |
| Traffic Destination | `offramp.type == "internet"` |

Available values: `internet` (Internet), `cloudflare_wan` (Cloudflare WAN), `cloudflare_tunnel` (Cloudflare Tunnel), `device_client` (Cloudflare One Client), `mesh` (Mesh).

### Traffic Source Beta

The method used to on-ramp traffic to Cloudflare. Use this selector to apply policies based on how traffic reaches Gateway.

| UI name | API example |
| --- | --- |
| Traffic Source | `onramp.type == "device_client"` |

Available values: `device_client` (Device client), `mesh` (Mesh), `cloudflare_wan` (Cloudflare WAN), `clientless_rdp` (Clientless RDP), `proxy_endpoint` (Proxy endpoint), `agentless_biso` (Clientless Browser Isolation), `mcp_portal` (MCP portal).

### Users

Use these selectors to match against identity attributes.

| UI name | API example |
| --- | --- |
| User Email | `identity.email == "user@example.com"` |
| User Name | `identity.name == "Test User"` |
| User Group IDs | `any(identity.groups[*].id in {"group_id"})` |
| User Group Names | `any(identity.groups[*].name in {"group_name"})` |
| User Group Emails | `any(identity.groups[*].email in {"group@example.com"})` |
| SAML Attributes | `any(identity.saml_attributes["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] in {"Test User"})` |

### Virtual Network

Use this selector to match all traffic routed through a specific [Virtual Network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) via the Cloudflare One Client.

| UI name | API example |
| --- | --- |
| Virtual Network | `vnet.id == "957fc748-591a-e96s-a15d-1j90204a7923"` |

## Comparison operators

Comparison operators are the way Gateway matches traffic to a selector. When you choose a **Selector** in the dashboard policy builder, the **Operator** dropdown menu will display the available options for that selector.

| Operator | Meaning |
| --- | --- |
| is | equals the defined value |
| is not | does not equal the defined value |
| in | matches at least one of the defined values |
| not in | does not match any of the defined values |
| in list | in a pre-defined [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) of values |
| not in list | not in a pre-defined [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) of values |
| matches regex | regex evaluates to true |
| does not match regex | regex evaluates to false |
| greater than | exceeds the defined number |
| greater than or equal to | exceeds or equals the defined number |
| less than | below the defined number |
| less than or equal to | below or equals the defined number |

Note

The *in* operator allows you to specify IP addresses or networks using CIDR notation (for example, `10.0.0.0/8` matches all IPs from `10.0.0.0` to `10.255.255.255`).

## Value

In the **Value** field, you can input a single value when using an equality comparison operator (such as *is*) or multiple values when using a containment comparison operator (such as *in*). Additionally, you can use [regular expressions](#regular-expressions) (or regex) to specify a range of values for supported selectors.

### Regular expressions

Regular expressions are evaluated using Rust. The Rust implementation is slightly different than regex libraries used elsewhere. For more information, refer to our guide for [Wildcards](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/app-paths/#wildcards). To evaluate if your regex matches, you can use [Rustexp ↗︎](https://rustexp.lpil.uk/).

Gateway evaluates regular expressions with Unicode support turned off, so a pattern with non-ASCII characters, such as Cyrillic letters, returns an error. To turn Unicode on, add the `u` flag: `(?u)` at the start applies it to the whole expression, and `(?u:...)` applies it to part of it. Domain names with non-ASCII characters reach Gateway in their punycode form, which starts with `xn--`. To match such a domain, write the regular expression against its punycode form.

If you want to match multiple values, you can use the pipe symbol (`|`) as an OR operator. You do not need to use an escape character (`\`) before the pipe symbol. For example, the following expression evaluates to true when the SNI host matches either `.*whispersystems.org` or `.*signal.org`:

| Selector | Operator | Value |
| --- | --- | --- |
| SNI | matches regex | `.*whispersystems.org\|.*signal.org` |

In addition to regular expressions, you can use [logical operators](#logical-operators) to match multiple values.

## Logical operators

To evaluate multiple conditions in an expression, select the **And** logical operator. These expressions can be compared further with the **Or** logical operator.

| Operator | Meaning |
| --- | --- |
| And | match all of the conditions in the expression |
| Or | match any of the conditions in the expression |

The **Or** operator will only work with conditions in the same expression group. For example, you cannot compare conditions in **Traffic** with conditions in **Identity** or **Device Posture**.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/#page","headline":"Network policies","description":"Configure Network policies in Gateway.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/og.png?v=d73f56786cd3663f","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Geolocation"]}
```
