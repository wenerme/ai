---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: API reference for VPC Service and VPC Network bindings in Workers.
title: Workers Binding API
image: https://developers.cloudflare.com/workers-vpc/api/og.png?v=0d6af50308a7b1f2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers-vpc/llms.txt
> Use this file to discover all available pages before exploring further.

# Workers Binding API

VPC bindings provide APIs for accessing private services from your Worker. Both [VPC Services](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/) and [VPC Networks](https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/) expose a `fetch()` method for HTTP traffic and a `connect()` method for TCP connections, with or without TLS. The difference between binding types is in routing scope, not in API surface.

Note

Workers VPC is currently in beta. Features and APIs may change before general availability. While in beta, Workers VPC is available for free to all Workers plans.

## Binding types

### VPC Service

A VPC Service binding routes requests to a specific pre-registered host and port. The [VPC Service configuration](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#vpc-service-configuration) always determines the connection target, even if a different URL or host is present in the `fetch()` call.

- The **host** provided in `fetch()` does not control routing. It only populates the `Host` header and, when using `https`, the Server Name Indication (SNI) value.
- The **port** provided in `fetch()` is ignored — the port specified in the VPC Service configuration is always used.
- The **address** provided in `connect()` is ignored. The socket always connects to the host and TCP port in the VPC Service configuration.

### VPC Network

A VPC Network binding grants access to any service reachable through the bound Cloudflare Tunnel or through Cloudflare Mesh — including subnet and hostname routes announced through Cloudflare Tunnel or Mesh, and destinations connected through Cloudflare WAN on-ramps (GRE, IPsec, or CNI). The URL passed to `fetch()` or the address passed to `connect()` determines the actual destination — hostname or IP address and port.

## fetch()

Makes an HTTP request to the private service through the bound Cloudflare Tunnel or Cloudflare Mesh. Available on both VPC Service and VPC Network bindings.

```js
const response = await env.MY_BINDING.fetch(resource, options);
```

### Parameters

- `resource` (string | URL | Request) — The URL to fetch. Must be an absolute URL including protocol, host, and path (for example, `http://internal-api/api/users`).
- `options` (optional RequestInit) — Standard fetch options including:
  - `method` — HTTP method (GET, POST, PUT, DELETE, etc.)
  - `headers` — Request headers
  - `body` — Request body
  - `signal` — AbortSignal for request cancellation

Absolute URLs required

VPC binding fetch requests must use absolute URLs including the protocol (`http`/`https`), host, and path. Relative paths are not supported.

### Return value

Returns a `Promise<Response>` that resolves to a [standard Fetch API Response object ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/Response).

### Examples

The following examples apply to both VPC Service and VPC Network bindings.

#### Basic GET request

```js
export default {
	async fetch(request, env) {
		const privateRequest = new Request(
			"http://internal-api.company.local/users",
		);
		const response = await env.MY_BINDING.fetch(privateRequest);
		const users = await response.json();

		return new Response(JSON.stringify(users), {
			headers: { "Content-Type": "application/json" },
		});
	},
};
```

#### POST request with body

```js
export default {
	async fetch(request, env) {
		const privateRequest = new Request(
			"http://internal-api.company.local/users",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${env.API_TOKEN}`,
				},
				body: JSON.stringify({
					name: "John Doe",
					email: "john@example.com",
				}),
			},
		);

		const response = await env.MY_BINDING.fetch(privateRequest);

		if (!response.ok) {
			return new Response("Failed to create user", { status: response.status });
		}

		const user = await response.json();
		return new Response(JSON.stringify(user), {
			headers: { "Content-Type": "application/json" },
		});
	},
};
```

To authenticate HTTP requests to a private API without storing a static bearer token in a secret, add an [OIDC token binding](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) and pass `await env.API_TOKEN.getToken()` in the `Authorization` header. Refer to [Authenticate to a private API with OIDC tokens](https://developers.cloudflare.com/workers-vpc/examples/authenticate-private-api-oidc/).

#### Request with HTTPS and IP address

```js
export default {
	async fetch(request, env) {
		const privateRequest = new Request("https://10.0.1.50/api/data");
		const response = await env.MY_BINDING.fetch(privateRequest);

		return response;
	},
};
```

## connect()

Opens a TCP connection to a private destination through the bound Cloudflare Tunnel or Cloudflare Mesh. Available on VPC Network bindings and on `tcp` VPC Service bindings.

```js
const socket = env.MY_BINDING.connect(address, options);
```

### Parameters

- `address` (string | SocketAddress) — The destination to connect to. Pass a string in `"host:port"` format (for example, `"10.0.1.50:6379"`) or a [`SocketAddress`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#socketaddress/) object with `hostname` and `port`. VPC Service bindings ignore `address` and always connect to the host and TCP port in the VPC Service configuration.
- `options` (optional SocketOptions) — Socket options, including:
  - `secureTransport` — `"off"` (default) for plaintext TCP, or `"on"` to establish TLS with the destination before the socket opens. Opportunistic TLS ( `"starttls"` with `socket.startTls()`) is not supported.

### Return value

Returns a [`Socket`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#socket/) with `readable` and `writable` streams. If Workers VPC cannot establish the connection, `socket.opened` rejects.

### TLS

When you set `secureTransport: "on"`, Workers VPC establishes TLS with your destination and verifies its certificate before `socket.opened` resolves. Data you write before then is held and sent only after the TLS handshake succeeds. If the handshake fails, for example because the certificate is not trusted, `socket.opened` rejects and Workers VPC does not fall back to plaintext.

How Workers VPC verifies the certificate depends on the binding type:

- **VPC Service:** Uses the TLS settings of the VPC Service, including the [certificate verification mode](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#tls-certificate-verification-mode) and any [custom CA and client certificate](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#custom-ca-and-client-certificates).
- **VPC Network:** Verifies the certificate against publicly trusted CAs, using the hostname you pass to `connect()` for Server Name Indication (SNI) and hostname verification. To reach a destination with a certificate from a private CA, or one that requires a client certificate, use a VPC Service.

### Examples

#### Connect to a private Redis instance

```js
export default {
	async fetch(request, env) {
		const socket = env.MY_BINDING.connect("10.0.1.50:6379");

		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
};
```

#### Connect using a SocketAddress object

```js
export default {
	async fetch(request, env) {
		const socket = env.MY_BINDING.connect({
			hostname: "10.0.1.50",
			port: 6379,
		});

		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
};
```

#### Connect over TLS

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		const socket = env.MY_BINDING.connect("redis.internal.example:6380", {
			secureTransport: "on",
		});

		try {
			// Resolves after the TLS handshake with the destination succeeds
			await socket.opened;
		} catch (err) {
			return new Response(`TLS connection failed: ${err.message}`, {
				status: 502,
			});
		}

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
		const socket = env.MY_BINDING.connect("redis.internal.example:6380", {
			secureTransport: "on",
		});

		try {
			// Resolves after the TLS handshake with the destination succeeds
			await socket.opened;
		} catch (err) {
			return new Response(`TLS connection failed: ${(err as Error).message}`, {
				status: 502,
			});
		}

		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("PING\r\n"));
		await writer.close();

		return new Response(socket.readable);
	},
} satisfies ExportedHandler<Env>;
```

## Required roles

Use the appropriate role on the Worker's account:

- **VPC Service binding:** Use **Connectivity Directory Bind** or **Connectivity Directory Admin** to bind an existing VPC Service.
- **VPC Network binding:** Use **Connectivity Directory Admin** for `cf1:network`, `cf1:vnet:<UUID>`, or a direct Cloudflare Tunnel binding. **Connectivity Directory Bind** does not authorize VPC Network bindings.

If you authenticate with an API token, include the matching account permission in the token. These permissions are in addition to the [Workers permissions needed to upload or deploy](https://developers.cloudflare.com/workers/authorization/workers/#wrangler).

For role definitions, refer to [Roles](https://developers.cloudflare.com/fundamentals/manage-members/roles/#account-scoped-roles).

## Next steps

- Configure [VPC Services](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/)
- Configure [VPC Networks](https://developers.cloudflare.com/workers-vpc/configuration/vpc-networks/)
- Refer to [usage examples](https://developers.cloudflare.com/workers-vpc/examples/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers-vpc/api/#page","headline":"Workers Binding API","description":"API reference for VPC Service and VPC Network bindings in Workers.","url":"https://developers.cloudflare.com/workers-vpc/api/","inLanguage":"en","image":"https://developers.cloudflare.com/workers-vpc/api/og.png?v=0d6af50308a7b1f2","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
