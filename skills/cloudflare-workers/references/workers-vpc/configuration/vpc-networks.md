---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Bind Workers to an entire Cloudflare Tunnel or Cloudflare Mesh without pre-registering hosts.
title: VPC Networks
image: https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/og.png?v=5276f4b158e0621f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers-vpc/llms.txt
> Use this file to discover all available pages before exploring further.

# VPC Networks

VPC Networks allow your Workers to access any service in your private network without pre-registering individual hosts or ports. You can bind to a specific [Cloudflare Tunnel](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/) to reach any service behind that tunnel, or bind to [Cloudflare Mesh](https://developers.cloudflare.com/mesh/) to reach any Mesh node, client device, subnet route or hostname route announced through Cloudflare Tunnel or Mesh, or destination reachable through a [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/) on-ramp (GRE, IPsec, or CNI).

At runtime, the URL you pass to `fetch()` or the address you pass to `connect()` determines the destination — any hostname or IP address reachable through the bound Cloudflare Tunnel or through Cloudflare Mesh. Use `fetch()` for HTTP traffic, and [`connect()`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/) for raw TCP connections (Redis, MQTT, custom protocols, and other non-HTTP services). This differs from [VPC Services](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/), which require you to create a separate binding for each target host and port combination.

Note

Workers VPC is currently in beta. Features and APIs may change before general availability. While in beta, Workers VPC is available for free to all Workers plans.

## Required roles

Use **Connectivity Directory Admin** on the Worker's account for all VPC Network bindings. This includes `cf1:network`, `cf1:vnet:<UUID>`, and direct Cloudflare Tunnel bindings. If you use an API token, include **Connectivity Directory Admin** in the token's account permissions. For details, refer to [Workers VPC required roles](https://developers.cloudflare.com/workers-vpc/api/#required-roles).

## Bind to a Cloudflare Tunnel

Reference a specific Cloudflare Tunnel directly by its UUID:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	env: {
  		MY_VPC: bindings.vpcNetwork({
  			tunnelId: "550e8400-e29b-41d4-a716-446655440000",
  			dev: { remote: true },
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "vpc_networks": [
    {
      "binding": "MY_VPC",
      "tunnel_id": "550e8400-e29b-41d4-a716-446655440000",
      "remote": true
    }
  ]
}
```

```toml
[[vpc_networks]]
binding = "MY_VPC"
tunnel_id = "550e8400-e29b-41d4-a716-446655440000"
remote = true
```

Set `dev: { remote: true }` in `cloudflare.config.ts` (or `remote: true` in Wrangler configuration) to enable remote bindings during local development.

## Bind to Cloudflare Mesh

[Cloudflare Mesh](https://developers.cloudflare.com/mesh/) (formerly WARP Connector) connects your services, devices, and Workers through Cloudflare's global network. When you bind a Worker using `cf1:network` (`networkId` in `cloudflare.config.ts` or `network_id` in Wrangler configuration), the binding uses your account's default virtual network. Your Worker can reach:

- Any Mesh node or client device in your account
- Subnet routes and hostname routes announced through Cloudflare Tunnel or Cloudflare Mesh
- Destinations reachable through [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/) on-ramps (GRE, IPsec, and CNI)
- Public Internet destinations through [Cloudflare Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) — with your existing Zero Trust traffic policies enforced and traffic logged in DNS, HTTP, and Network logs

All of this without specifying a particular Cloudflare Tunnel UUID.

Use `cf1:network` when:

- Your Workers need to reach private services across multiple Cloudflare Tunnels, Mesh nodes, or Cloudflare WAN on-ramps
- You want to access your entire private network from a Worker without managing individual Cloudflare Tunnel bindings
- Your private network topology may change (new connections, new nodes, new routes) and you do not want to update Worker configuration each time
- You want Worker egress to public destinations to flow through Cloudflare Gateway for policy enforcement and visibility

Gateway drops HTTP traffic from Workers VPC if it matches a [Forward policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/integrate-workers/forward-traffic/#known-limitations) (beta). Exclude Workers VPC traffic from your Forward policies.

Note

To reach **private** destinations, your account must have at least one active [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/), [Cloudflare Mesh](https://developers.cloudflare.com/mesh/) node, or [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/) on-ramp that can reach the target services. This requirement does not apply to public Internet destinations. Refer to [Egress to the public Internet](#egress-to-the-public-internet).

For destinations behind Cloudflare WAN on-ramps (GRE, IPsec, or CNI), your network must also route the [Cloudflare source IP range](https://developers.cloudflare.com/cloudflare-wan/configuration/how-to/configure-cloudflare-source-ips/) (`100.64.0.0/12` by default) back through the on-ramp so reply traffic returns to Cloudflare. This is part of standard Cloudflare WAN onboarding. If you have already configured this for Gateway, Load Balancing, or other Cloudflare services that reach your private network through Cloudflare WAN, no additional setup is required.

Bind to Cloudflare Mesh using `cf1:network`:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	env: {
  		MY_VPC: bindings.vpcNetwork({
  			networkId: "cf1:network",
  			dev: { remote: true },
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "vpc_networks": [
    {
      "binding": "MY_VPC",
      "network_id": "cf1:network",
      "remote": true
    }
  ]
}
```

```toml
[[vpc_networks]]
binding = "MY_VPC"
network_id = "cf1:network"
remote = true
```

## Egress to the public Internet

A VPC Network binding configured with `cf1:network` sends your Worker's traffic to public Internet destinations through [Cloudflare Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/). Gateway enforces your [DNS](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/), [HTTP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/), and [Network](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) policies and logs the traffic.

You do not need a Cloudflare Tunnel, Cloudflare Mesh node, or Cloudflare WAN on-ramp to egress to public destinations. The only dependency is Cloudflare Gateway: your account needs a Zero Trust organization with Gateway set up, and you must [turn on the Gateway proxy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy/#turn-on-the-gateway-proxy) for Network and HTTP policies to apply.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	env: {
  		EGRESS: bindings.vpcNetwork({
  			networkId: "cf1:network",
  			dev: { remote: true },
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "vpc_networks": [
    {
      "binding": "EGRESS",
      "network_id": "cf1:network",
      "remote": true
    }
  ]
}
```

```toml
[[vpc_networks]]
binding = "EGRESS"
network_id = "cf1:network"
remote = true
```

Call `fetch()` on the binding to send a request through Gateway:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		return env.EGRESS.fetch("https://api.example.com/data");
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		return env.EGRESS.fetch("https://api.example.com/data");
	},
} satisfies ExportedHandler<Env>;
```

When you route Worker egress through Gateway, note these behaviors:

- Only calls made on the binding go through Gateway. A global `fetch()` does not.
- The binding works in request handlers, Durable Object alarms, Queue consumers, and Cron Triggers, because it is part of the Worker version.
- [Service bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) between Workers stay inside Cloudflare. They never reach the public Internet and do not use an egress IP.
- `connect()` supports plaintext TCP and TLS. Refer to [TCP via `connect()`](#tcp-via-connect).

### Use dedicated egress IPs

Gateway [dedicated egress IPs](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/dedicated-egress-ips/) and [egress policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/) apply to Network and HTTP traffic that Gateway proxies, including traffic from a `cf1:network` binding. Dedicated egress IPs are an add-on to Zero Trust Enterprise plans.

Configure a fallback egress IP in every egress policy. Without one, traffic that does not match a policy can fall back to the shared Cloudflare egress range.

[Dedicated CDN Egress IPs](https://developers.cloudflare.com/smart-shield/configuration/dedicated-egress-ips/) from Smart Shield are a different product. They cover proxied HTTP and HTTPS traffic from Cloudflare to your origin, and `connect()` does not use them. They do not give you static IP addresses for traffic you send through `cf1:network`.

## Select a virtual network

Set `networkId` (or `network_id` in Wrangler configuration) to `cf1:vnet:<VNET_UUID>` to access services through a specific configured [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/virtual-networks/). Separate bindings can select different virtual networks, including when those networks use overlapping IP ranges.

For example, the following bindings select production and staging virtual networks:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	env: {
  		PRODUCTION: bindings.vpcNetwork({
  			networkId: "cf1:vnet:<PRODUCTION_VNET_UUID>",
  			dev: { remote: true },
  		}),
  		STAGING: bindings.vpcNetwork({
  			networkId: "cf1:vnet:<STAGING_VNET_UUID>",
  			dev: { remote: true },
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "vpc_networks": [
    {
      "binding": "PRODUCTION",
      "network_id": "cf1:vnet:<PRODUCTION_VNET_UUID>",
      "remote": true
    },
    {
      "binding": "STAGING",
      "network_id": "cf1:vnet:<STAGING_VNET_UUID>",
      "remote": true
    }
  ]
}
```

```toml
[[vpc_networks]]
binding = "PRODUCTION"
network_id = "cf1:vnet:<PRODUCTION_VNET_UUID>"
remote = true

[[vpc_networks]]
binding = "STAGING"
network_id = "cf1:vnet:<STAGING_VNET_UUID>"
remote = true
```

Each binding can reach a different backend at the same private IP address:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		const production = await env.PRODUCTION.fetch("http://10.0.1.50/status");
		const staging = await env.STAGING.fetch("http://10.0.1.50/status");

		return Response.json({
			production: await production.text(),
			staging: await staging.text(),
		});
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		const production = await env.PRODUCTION.fetch(
			"http://10.0.1.50/status",
		);
		const staging = await env.STAGING.fetch("http://10.0.1.50/status");

		return Response.json({
			production: await production.text(),
			staging: await staging.text(),
		});
	},
} satisfies ExportedHandler<Env>;
```

## Runtime usage

### HTTP via `fetch()`

Access any HTTP service in your network at runtime using `fetch()`:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		// Access a service by private IP
		const response = await env.MY_VPC.fetch("http://10.0.1.50/data");

		// Access another service on a different port
		const dbResponse = await env.MY_VPC.fetch("http://10.0.5.42:5432");

		return response;
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		// Access a service by private IP
		const response = await env.MY_VPC.fetch("http://10.0.1.50/data");

		// Access another service on a different port
		const dbResponse = await env.MY_VPC.fetch("http://10.0.5.42:5432");

		return response;
	},
} satisfies ExportedHandler<Env>;
```

When a VPC Network cannot establish a connection to your target service, `fetch()` throws an exception.

### TCP via `connect()`

Open raw TCP connections to any private destination using [`connect()`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/). This is useful for non-HTTP protocols like Redis, Memcached, MQTT, or custom binary protocols:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		// Open a TCP connection to a private Redis instance
		const socket = env.MY_VPC.connect("10.0.1.50:6379");

		// Write a Redis PING command
		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		// Open a TCP connection to a private Redis instance
		const socket = env.MY_VPC.connect("10.0.1.50:6379");

		// Write a Redis PING command
		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
} satisfies ExportedHandler<Env>;
```

When a VPC Network cannot establish a TCP connection, `socket.opened` rejects.

#### TLS

To connect to a destination that requires TLS from the start, such as Redis, Valkey, or MQTT over TLS, or SMTP on port 465, pass `secureTransport: "on"`:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		const socket = env.MY_VPC.connect("redis.internal.example:6380", {
			secureTransport: "on",
		});

		// Resolves after the TLS handshake with the destination succeeds
		await socket.opened;

		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		const socket = env.MY_VPC.connect("redis.internal.example:6380", {
			secureTransport: "on",
		});

		// Resolves after the TLS handshake with the destination succeeds
		await socket.opened;

		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
} satisfies ExportedHandler<Env>;
```

Workers VPC establishes TLS with the destination before `socket.opened` resolves. Data you write before then is held and sent only after the handshake succeeds. If the handshake fails, `socket.opened` rejects, and Workers VPC does not fall back to plaintext.

VPC Networks verify the destination's certificate against publicly trusted CAs, using the hostname you pass to `connect()` for Server Name Indication (SNI) and hostname verification. You cannot configure a custom CA or client certificate on a VPC Network binding. For a destination with a certificate issued by a private CA, or one that requires a client certificate (mTLS), create a [VPC Service](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#connect-to-tcp-services-with-connect) with [custom CA and client certificates](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#custom-ca-and-client-certificates).

Opportunistic TLS (`secureTransport: "starttls"` with `socket.startTls()`) is not supported. For HTTPS destinations, use `fetch()` with an `https://` URL.

## Logs

Traffic sent through a VPC Network binding appears in [Gateway network logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/#network-logs) with **Workers VPC** as the **Traffic Source**.

[Zero Trust Network Session Logs](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/zero_trust_network_sessions/) also record which Worker started each session. Workers VPC sessions report `OnrampType` as `WORKERS_VPC`, `SourceName` as the Worker name, and `SourceID` as the Worker's stable identifier. Use these fields to audit which Worker reached a private service, or to debug a failed connection.

Note

`SourceName` and `SourceID` are only populated for Workers deployed after [the release of Worker attribution in Network Session Logs](https://developers.cloudflare.com/changelog/post/2026-09-29-mesh-workers-vpc-network-logs/). Redeploy existing Workers to include them. No code changes are required.

## VPC Networks vs VPC Services

VPC Networks and [VPC Services](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/) both connect Workers to private infrastructure, but they make different trade-offs.

- **Use VPC Services** when you have a known set of targets and want each binding scoped to a specific host and port.
- **Use VPC Networks** when you need broad access — an entire Cloudflare Tunnel or routes in a virtual network — and want the URL in your `fetch()` call to control routing at runtime.

The following table summarizes the differences:

| Feature | VPC Networks | VPC Services |
| --- | --- | --- |
| Scope | Cloudflare Tunnel or routes in a virtual network | Specific host + port |
| Configuration | `tunnelId` / `tunnel_id`, `cf1:network`, or `cf1:vnet:<UUID>` | `id` / `service_id` |
| Protocols | HTTP (`fetch()`) and TCP (`connect()`) | HTTP (`fetch()`) or TCP (`connect()` or [Hyperdrive](https://developers.cloudflare.com/hyperdrive/)) |
| TLS for `connect()` | Publicly trusted certificates | Publicly trusted, Origin CA, or your own CA, with optional mTLS |
| Service registration | Not required | Required for each target |
| Use when | Dynamic discovery or access to routes in a virtual network | Fixed, cataloged services |

## Next steps

- Set up [Cloudflare Tunnel](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/)
- [Set up Cloudflare Mesh](https://developers.cloudflare.com/mesh/get-started/)
- [Set up Cloudflare WAN](https://developers.cloudflare.com/cloudflare-wan/get-started/)
- Try the [Connect Workers to Cloudflare Mesh](https://developers.cloudflare.com/workers-vpc/examples/connect-to-cloudflare-mesh/) example
- Learn about the [Workers Binding API](https://developers.cloudflare.com/workers-vpc/api/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/#page","headline":"VPC Networks","description":"Bind Workers to an entire Cloudflare Tunnel or Cloudflare Mesh without pre-registering hosts.","url":"https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/","inLanguage":"en","image":"https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/og.png?v=5276f4b158e0621f","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
