---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add routes in Zero Trust networking.
title: Add routes
image: https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/og.png?v=d81b91b174c11f01
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Add routes

A route maps an IP address or hostname to a [Cloudflare One connector](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/#connectors) installed on your private network. When a user connects to that IP or hostname through Cloudflare's network, Cloudflare will route their traffic down a secure tunnel to the corresponding resource in your private network.

The dashboard **Routes** page is the single place to view and manage the routes for all of your connectors — Cloudflare Tunnel, Cloudflare Mesh, Cloudflare WAN, and Magic Transit — in one table. When you create a route, you choose its type, which determines the connector it uses.

Note

When adding a CIDR, hostname, or WAN route, you can enter multiple destinations at once (separated by commas), or select **Add another** to queue up several routes — including different types or connectors — before creating them all together.

## Add a CIDR route

CIDR routes define the IP network segments (such as `10.0.0.0/24`) that are reachable via a Cloudflare Tunnel or a Cloudflare Mesh node.

Prerequisites

Before you add a CIDR route, ensure you have created a Cloudflare Tunnel using [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) or a [Cloudflare Mesh](https://developers.cloudflare.com/mesh/) node.

To add a CIDR route:

1. In the Cloudflare dashboard, go to **Networking** > **Routes**. [Go to **Routes** ↗](https://dash.cloudflare.com/?to=/:account/magic-networks/routes)
2. From the **Routes** tab, select **Create route**, then choose **Tunnel CIDR** (for a `cloudflared` tunnel) or **Mesh CIDR** (for a Cloudflare Mesh node) as the route type.
3. For the connector, select the Cloudflare Tunnel or Cloudflare Mesh node that connects your private network to Cloudflare.
4. Enter the IP address or CIDR range that you wish to route through the connector (for example, `10.0.0.1` or `10.0.0.0/24`). This can be a private or public IP.
5. (Optional) Select a [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/virtual-networks/) for this route. A virtual network is a private routing domain that provides routing isolation within your account. This step is only needed if the route's IP/CIDR range overlaps with another route in your account. If you do not select a virtual network, the route will be assigned to the `default` network.

   Note

   Virtual networks are only supported for `cloudflared` tunnels.
6. Select **Create route**.

Cloudflare will now route requests to your private network. However, the route does not automatically capture traffic from end users. To enable client-side connectivity, refer to the [cloudflared](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-cidr/) or [Cloudflare Mesh](https://developers.cloudflare.com/mesh/features/routes/) setup guides.

## Add a hostname route

Hostname routes steer traffic for a public or private hostname down a Cloudflare Tunnel or to a Cloudflare Mesh node. This allows users to access internal resources using familiar URLs (such as `wiki.internal.local`) rather than IP addresses.

By default, a hostname route covers the hostname and every subdomain under it. To route one hostname without its subdomains, create an [exact route](#match-types).

Prerequisites

Before you add a hostname route, ensure you have created a Cloudflare Tunnel using [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) or a [Cloudflare Mesh](https://developers.cloudflare.com/mesh/) node.

### Create a hostname route

1. In the Cloudflare dashboard, go to **Networking** > **Routes**. [Go to **Routes** ↗](https://dash.cloudflare.com/?to=/:account/magic-networks/routes)
2. From the **Routes** tab, select **Create route**, then choose **Tunnel Hostname** (for a `cloudflared` tunnel) or **Mesh Hostname** (for a Cloudflare Mesh node) as the route type.
3. For the connector, select the Cloudflare Tunnel or Cloudflare Mesh node that connects your private network to Cloudflare.
4. In **Hostname**, enter the private or public hostname that represents your application (for example, `wiki.internal.local` or `app.bank.com`).
5. In **Match**, choose what the route covers:
   - **Hostname and subdomains** (default): The hostname and every subdomain.
   - **Only this hostname**: The hostname only. The hostname must be in [standard form](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#standard-hostname-form).

   If you enter several hostnames, the choice applies to all of them.
6. Select **Create route**. If a hostname fails, the dashboard shows the error next to it.

Make a `POST` request to the [Create hostname route](https://developers.cloudflare.com/api/resources/zero_trust/subresources/networks/subresources/hostname_routes/methods/create/) endpoint. `match_type` is optional and defaults to `suffix`.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Cloudflare One Networks Write</code>
- <code>Cloudflare Tunnel Write</code>

</details>

*Create hostname routebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/zerotrust/routes/hostname" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"hostname": "ssh.internal.local",
		"tunnel_id": "{tunnel_id}",
		"comment": "SSH bastion",
		"match_type": "exact"
	}'
```

To change a route, make a `PATCH` request to the [Update hostname route](https://developers.cloudflare.com/api/resources/zero_trust/subresources/networks/subresources/hostname_routes/methods/edit/) endpoint. If you omit `match_type`, the route keeps its current type.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Cloudflare One Networks Write</code>
- <code>Cloudflare Tunnel Write</code>

</details>

*Update hostname routebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/zerotrust/routes/hostname/$HOSTNAME_ROUTE_ID" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"match_type": "exact"
	}'
```

Switching the type keeps the same route ID. If you rename an exact route, the new hostname must be in [standard form](#standard-hostname-form).

To filter the [list of hostname routes](https://developers.cloudflare.com/api/resources/zero_trust/subresources/networks/subresources/hostname_routes/methods/list/), use `match_type` (`suffix` or `exact`) and `hostname_suffix`. `hostname_suffix` returns routes for a hostname and every name under it:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/zerotrust/routes/hostname?match_type=exact&hostname_suffix=internal.local" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Each hostname route shows an **Exact** or **Suffix** badge in the **Destination** column, and you can filter the table by **Match type**. To change a route's match type later, edit it on the **Routes** page, on the tunnel's **Routes** tab, or on the Mesh node detail page.

Cloudflare will now route requests to your private network. However, the route does not automatically capture traffic from end users. To enable client-side connectivity, refer to the [private hostname](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/) or [public hostname](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/egress-cloudflared/#3-route-network-traffic-through-the-cloudflare-one-client) setup guides.

### Match types

Each hostname route has a match type, which you set in **Match** when you add or edit the route:

| Match type | Dashboard option | API value | A route for `ssh.internal.local` covers |
| --- | --- | --- | --- |
| Suffix | **Hostname and subdomains** (default) | `suffix` | `ssh.internal.local` and every subdomain, such as `x.ssh.internal.local` |
| Exact | **Only this hostname** | `exact` | `ssh.internal.local` only |

A route created without a match type is a suffix route. Both match types work for routes to a `cloudflared` tunnel and to a [Cloudflare Mesh node](https://developers.cloudflare.com/mesh/features/routes/#hostname-routes).

Granular permissions

To change the match type of a route or to [test a hostname](#test-a-route) in the dashboard or the API, you need an account-level role. A [resource-scoped role](https://developers.cloudflare.com/cloudflare-one/networks/connectors/granular-permissions/) on specific tunnels or Mesh nodes is not enough. For a member with only resource-scoped roles, **Match** is read-only and **Test a route** accepts IP addresses only.

### Route precedence

When more than one route covers a hostname, the most specific route handles the traffic: an exact route for the hostname first, then the longest suffix route.

For example, `internal.local` is a suffix route to tunnel A, and `ssh.internal.local` is an exact route to tunnel B:

| Query | Tunnel | Why |
| --- | --- | --- |
| `ssh.internal.local` | B | Exact beats suffix |
| `x.ssh.internal.local` | A | The exact route covers only `ssh.internal.local` |
| `db.internal.local` | A | Only the suffix route matches |

Gateway applies the match type and precedence when it resolves a hostname for a device. Route changes apply to new connections only. To check which route handles a hostname, [test a route](#test-a-route).

### One route per hostname

Each hostname can have only one route, either suffix or exact. If you try to create a second route for the same hostname, the API returns a `409` error, and the dashboard links to the existing route so you can edit it instead.

Routes on different hostnames can still cover the same name, as in the [route precedence](#route-precedence) example.

### Hostname format

Suffix routes normalize the hostname you enter (for example, `SSH.internal.local.` and `*.ssh.internal.local` are stored as `ssh.internal.local`). Exact routes do not normalize input: if the hostname is not in [standard form](#standard-hostname-form), Cloudflare rejects it and the dashboard suggests a corrected version. Neither match type accepts an IP address; to route an IP address, [add a CIDR route](#add-a-cidr-route).

<details>

<summary>

Hostname format restrictions

</summary>

- **Character limit:** Must be at most 255 characters.
- **Supported wildcards:** A single wildcard (<code>*</code>) is allowed, and it must represent a full DNS label. Example: <code>*.internal.local</code>
- **Unsupported wildcards:** The following wildcard formats are not supported:
  - Partial wildcards such as <code>*-dev.internal.local</code> or <code>dev-*.internal.local</code>.
  - Wildcards in the middle, such as <code>foo*bar.internal.local</code> or <code>foo.*.internal.local</code>.
  - Multiple wildcards in the hostname, such as <code>*.*.internal.local</code>.
- **Wildcard trimming:** Leading wildcards (<code>*</code>) are trimmed off, because a **Hostname and subdomains** route already covers every subdomain. For example, <code>*.internal.local</code> is saved as <code>internal.local</code>, which covers <code>internal.local</code>, <code>foo.internal.local</code>, and <code>foo.bar.internal.local</code>.
- **Dot trimming:** Leading and ending dots (<code>.</code>) are allowed but trimmed off.
- **Only this hostname:** Wildcards and trimming apply only to **Hostname and subdomains** routes. An **Only this hostname** route requires a hostname in <a href="https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#standard-hostname-form">standard form</a>.

</details>

#### Standard hostname form

Exact routes and [hostname targets](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#hostname-targets) require a hostname in standard form. A hostname in standard form:

- Is all lowercase
- Has no leading or trailing dot
- Uses Punycode for internationalized names, such as `xn--bcher-kva.internal.local` instead of `bücher.internal.local`
- Contains no wildcard ( `*`)
- Is not empty and is at most 255 characters long
- Is not an IP address or a reserved Cloudflare hostname
- Contains only valid hostname characters (single-label names such as `bastion` and underscores such as `_ssh.internal.local` are allowed)

## Add a published application route

Published application routes expose applications to the Internet via a domain that you have connected to Cloudflare. This allows users to access your applications without needing a VPN or specialized client software.

Prerequisites

Before you publish an application, ensure you have:

- [Created a Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) using `cloudflared`.
- [Added a website to Cloudflare](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/).

To add a published application route to an existing tunnel:

1. In the Cloudflare dashboard, go to **Networking** > **Tunnels**, then select your tunnel. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. On the **Routes** tab, select **Add route**, then select **Published application**.
3. Enter a subdomain and select a **Domain** from the drop-down menu. Specify any subdomain or path information.

   Note

   If you add a multi-level subdomain (more than one level of subdomain), you must [order an Advanced Certificate for the hostname](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/troubleshoot-tunnels/common-errors/#i-see-this-site-cant-provide-a-secure-connection).
4. In **Service URL**, enter the protocol and address of your application (for example, `http://localhost:8000`). Refer to [supported protocols](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/routing-to-tunnel/protocols/) for available options.
5. Select **Save**.

Anyone on the Internet can now access the application at the specified hostname. To allow or block specific users, [create an Access application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/).

## Add a WAN route

WAN routes define the IP network segments (such as `10.0.0.0/24`) that are reachable via a GRE or IPsec tunnel. To add a WAN route, refer to the [WAN Connectors documentation](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-wan/configuration/how-to/configure-routes/).

## Test a route

To find out which route handles an IP address or hostname:

Note

Testing a hostname in the dashboard or the API requires an account-level role. A [resource-scoped role](https://developers.cloudflare.com/cloudflare-one/networks/connectors/granular-permissions/) on specific tunnels or Mesh nodes can test IP addresses only.

1. In the Cloudflare dashboard, go to **Networking** > **Routes**. [Go to **Routes** ↗](https://dash.cloudflare.com/?to=/:account/magic-networks/routes)
2. Select **Test a route**.
3. Enter an IP address or hostname, then select **Test**.

For an IP address, the result shows the CIDR route that matches it.

For a hostname, **Winning route** shows the route that handles the traffic, and **Other matching routes** lists the other routes that cover the hostname, in [precedence order](#route-precedence). The result also explains why the winning route was chosen.

For an IP address, use the [Get tunnel route by IP](https://developers.cloudflare.com/api/resources/zero_trust/subresources/networks/subresources/routes/subresources/ips/methods/get/) endpoint.

For a hostname, make a `GET` request to the resolve endpoint:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/zerotrust/routes/hostname/resolve/ssh.internal.local" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

`covering_routes` lists every route that covers the hostname, in precedence order. `effective_route` is the first of them, or `null` when no route covers the hostname. If you delete the effective route, the next covering route takes over.

For the [route precedence](#route-precedence) example, the response is similar to the following, with some route fields left out:

```json
{
	"success": true,
	"errors": [],
	"messages": [],
	"result": {
		"id": "ssh.internal.local",
		"hostname": "ssh.internal.local",
		"effective_route": {
			"id": "f70ff985-3c2a-4b1d-8e6f-0a9b8c7d6e5f",
			"hostname": "ssh.internal.local",
			"match_type": "exact",
			"tunnel_id": "3f5e8a9b-2c1d-4e6f-8a7b-9c0d1e2f3a4b",
			"tunnel_name": "tunnel-b",
			"tun_type": "cfd_tunnel"
		},
		"covering_routes": [
			{
				"id": "f70ff985-3c2a-4b1d-8e6f-0a9b8c7d6e5f",
				"hostname": "ssh.internal.local",
				"match_type": "exact",
				"tunnel_id": "3f5e8a9b-2c1d-4e6f-8a7b-9c0d1e2f3a4b",
				"tunnel_name": "tunnel-b",
				"tun_type": "cfd_tunnel"
			},
			{
				"id": "0b6c2d4e-8f1a-4c3b-9d2e-5f6a7b8c9d0e",
				"hostname": "internal.local",
				"match_type": "suffix",
				"tunnel_id": "7a1c3e5f-0b2d-4c6e-9f8a-1b3d5e7f9a0c",
				"tunnel_name": "tunnel-a",
				"tun_type": "cfd_tunnel"
			}
		]
	}
}
```

The resolve endpoint only looks up hostname routes to `cloudflared` tunnels and Mesh nodes. It does not look up CIDR routes or other hostnames, such as Access application domains.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#page","headline":"Add routes","description":"Add routes in Zero Trust networking.","url":"https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/og.png?v=d81b91b174c11f01","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Private networks"]}
```
