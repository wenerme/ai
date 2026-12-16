---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Handle inbound TCP connections and UDP datagrams in a Cloudflare Worker with the connect() handler.
title: Connect handler
image: https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/og.png?v=f0ac47c33edae738
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Connect handler

The `connect()` handler receives inbound TCP connections and UDP flows as a [`Socket`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#socket). Pair it with a [Spectrum application](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/) to handle non-HTTP protocols at Cloudflare's edge — inspect or proxy TCP byte streams (such as gRPC, MQTT, or custom binary protocols), or receive and reply to UDP messages (such as device telemetry, syslog, or multiplayer game traffic) without running your own Layer 4 servers.

Public beta

Inbound TCP and UDP traffic to Workers is in public beta. Use a [Spectrum application with a Worker origin](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/) to send public TCP or UDP traffic to this handler. Sending an HTTP `CONNECT` request to a Worker's public URL does not invoke this handler.

## Syntax

*src/index.jsjs*

```js
export default {
	async connect(socket, env, ctx) {
		const { remoteAddress, localAddress } = await socket.opened;
		console.log("Connection opened", {
			remoteAddress,
			localAddress,
		});

		await socket.readable.pipeTo(socket.writable);
	},
};
```

*src/index.tsts*

```ts
export default {
	async connect(
		socket: Socket,
		env: Env,
		ctx: ExecutionContext,
	): Promise<void> {
		const { remoteAddress, localAddress } = await socket.opened;
		console.log("Connection opened", {
			remoteAddress,
			localAddress,
		});

		await socket.readable.pipeTo(socket.writable);
	},
} satisfies ExportedHandler<Env>;
```

The example echoes incoming data back to the client. Await all stream operations that must remain active for the connection or flow. When the handler's returned promise settles, the inbound socket closes. Without a `connect()` handler, forwarded TCP connections are rejected and UDP packets receive no reply.

### Parameters

- `socket` ( `Socket`) — The established inbound connection or UDP flow.
  - `socket.protocol` — `"tcp"` or `"udp"` (available when [UDP ingress](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#udp-ingress) is enabled).
  - `socket.readable` receives data from the client.
  - `socket.writable` sends data to the client.
  - `socket.opened` resolves to [`SocketInfo`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#socketinfo), which contains the [connection addresses](#connection-addresses).
  - `socket.closed` settles when the connection or flow closes.
- `env` ( `Env`) — The Worker's [bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/).
- `ctx` ( `ExecutionContext`) — The handler's [execution context](https://developers.cloudflare.com/workers/runtime-apis/context/).

### Return value

The handler returns `void` or `Promise<void>`. Keep the returned promise pending while the Worker is processing the connection or flow.

Inbound TCP sockets preserve half-closes. When a client closes its writable side, the Worker can continue sending data through `socket.writable`. Set `allowHalfOpen: true` on outbound TCP sockets when a proxy must preserve this behavior.

## Compare TCP and UDP

TCP and UDP sockets both invoke the `connect()` handler, but they differ in framing, lifecycle, and supported features:

| Behavior | TCP | UDP |
| --- | --- | --- |
| Data unit | Continuous byte stream | Discrete packets / datagrams (`Uint8Array`) |
| Handler invocation | Once per TCP connection | Once per UDP flow (client IP and source port) |
| End of stream | Client closes connection (`FIN` or `RST`) | Flow goes idle (inactivity timeout) |
| Outbound sockets | Supported via [`connect()`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/) | Not supported (reply on the inbound flow only) |
| Transfer `Socket` over RPC or service bindings | Supported | Not supported (pass `Uint8Array` payloads over RPC) |
| Edge TLS termination | Spectrum Enterprise (`tls: "flexible"`) | Not supported |
| Compatibility requirement | None | Compatibility date `2026-12-16` or later, or `udp_ingress` |

## UDP flows

To receive public UDP traffic, [configure a Spectrum UDP application with your Worker as its origin](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/) and enable [UDP ingress](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#udp-ingress).

Because UDP is connectionless, Spectrum groups packets that share the same client source IP address and source port into a single UDP flow, and invokes `connect()` once for that flow — not once per packet.

```
flowchart LR
    Client["UDP client<br/>(IP and port)"] <-->|UDP packets| Spectrum
    Spectrum <-->|One UDP flow| Worker["Worker connect()<br/>Read, process, reply"]
    Worker -->|RPC / batched writes| Platform["Durable Objects, Basin Pipelines,<br/>or HTTP backends"]

```

Keep these UDP flow semantics in mind when designing a handler:

- **One chunk equals one packet** — Each chunk from `socket.readable` is one complete UDP datagram payload as a `Uint8Array`, and each write to `socket.writable` sends one packet back to that client. Empty packets are valid, so iterate with `for await` or check the reader's `done` flag instead of treating a zero-length chunk as the end of the flow.
- **Flows end on inactivity** — When a client stops sending traffic, Spectrum closes the flow after an idle timeout and `socket.readable` ends ( `done: true`). If the client sends another packet later, or changes IP address or source port (for example, after a NAT rebind), Spectrum starts a new `connect()` invocation. Keep short-lived per-flow state in local variables, and store durable or cross-client state in a [Durable Object](https://developers.cloudflare.com/durable-objects/) keyed by an application-level identifier inside the payload.
- **Reply on the inbound flow and bridge to bindings** — UDP ingress does not provide an outbound UDP socket API, and you cannot transfer a UDP `Socket` over [Workers RPC](https://developers.cloudflare.com/workers/runtime-apis/rpc/). Instead, process packets in the Worker, pass payloads to Cloudflare bindings (such as [Durable Objects](https://developers.cloudflare.com/durable-objects/) over RPC or batched writes to [Basin Pipelines](https://developers.cloudflare.com/basin-pipelines/)), and write any replies back to `socket.writable`. Return from `connect()` when you finish handling the flow and release your writer lock in `finally`.

Avoid UDP fragmentation

Spectrum [drops fragmented UDP packets](https://developers.cloudflare.com/spectrum/reference/limitations/#udp). Keep UDP payloads under 1,200 bytes to stay safely within the standard 1,500-byte Ethernet MTU.

### Route UDP messages to a Durable Object

You cannot pass a UDP `Socket` directly to a Durable Object over RPC. Instead, extract a session or room identifier from each packet in the Worker, pass the `Uint8Array` payload to the Durable Object over [Workers RPC](https://developers.cloudflare.com/workers/runtime-apis/rpc/), and write any returned reply bytes back on `socket.writable`. Each room or session maps to its own Durable Object, so traffic scales horizontally across sessions and survives client IP or source-port changes:

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";

const encoder = new TextEncoder();

export class GameRoom extends DurableObject {
	packets = 0;

	async handleMessage(client, payload) {
		this.packets += 1;
		return encoder.encode(
			`room ack #${this.packets} for ${client} (${payload.byteLength} bytes)\n`,
		);
	}
}

export default {
	async connect(socket, env) {
		const { remoteAddress } = await socket.opened;
		const writer = socket.writable.getWriter();

		try {
			for await (const packet of socket.readable) {
				// First byte identifies the room; remaining bytes are the payload
				if (packet.byteLength < 2) {
					continue;
				}
				const room = env.GAME_ROOM.getByName(`room-${packet[0]}`);
				const reply = await room.handleMessage(
					remoteAddress ?? "unknown",
					packet.subarray(1),
				);
				if (reply) {
					await writer.write(reply);
				}
			}
		} finally {
			writer.releaseLock();
		}
	},
};
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";

interface Env {
	GAME_ROOM: DurableObjectNamespace<GameRoom>;
}

const encoder = new TextEncoder();

export class GameRoom extends DurableObject<Env> {
	packets = 0;

	async handleMessage(
		client: string,
		payload: Uint8Array,
	): Promise<Uint8Array | null> {
		this.packets += 1;
		return encoder.encode(
			`room ack #${this.packets} for ${client} (${payload.byteLength} bytes)\n`,
		);
	}
}

export default {
	async connect(socket: Socket, env: Env): Promise<void> {
		const { remoteAddress } = await socket.opened;
		const writer = socket.writable.getWriter();

		try {
			for await (const packet of socket.readable) {
				// First byte identifies the room; remaining bytes are the payload
				if (packet.byteLength < 2) {
					continue;
				}
				const room = env.GAME_ROOM.getByName(`room-${packet[0]}`);
				const reply = await room.handleMessage(
					remoteAddress ?? "unknown",
					packet.subarray(1),
				);
				if (reply) {
					await writer.write(reply);
				}
			}
		} finally {
			writer.releaseLock();
		}
	},
} satisfies ExportedHandler<Env>;
```

### Batch UDP telemetry into Basin Pipelines

For high-volume telemetry from IoT sensors, network probes, or syslog forwarders, avoid making a subrequest on every packet — awaiting a remote write per packet stalls the receive loop and quickly hits per-invocation [subrequest limits](https://developers.cloudflare.com/workers/platform/limits/#subrequests) or per-queue throughput caps.

Instead, buffer packets in memory and flush them in batches to a [Basin Pipelines stream](https://developers.cloudflare.com/basin-pipelines/streams/writing-to-streams/) (which supports up to 1 GB/s per stream and delivers straight to R2 as Parquet or Apache Iceberg), flushing any remaining records in `finally` when the flow closes:

*src/index.jsjs*

```js
const BATCH_SIZE = 100;
const decoder = new TextDecoder();

export default {
	async connect(socket, env) {
		const { remoteAddress } = await socket.opened;
		const batch = [];

		try {
			for await (const packet of socket.readable) {
				batch.push({
					source: remoteAddress,
					payload: decoder.decode(packet),
					receivedAt: Date.now(),
				});

				if (batch.length >= BATCH_SIZE) {
					await env.TELEMETRY.send(batch.splice(0, batch.length));
				}
			}
		} finally {
			if (batch.length > 0) {
				await env.TELEMETRY.send(batch);
			}
		}
	},
};
```

*src/index.tsts*

```ts
import type { Pipeline } from "cloudflare:pipelines";

type TelemetryEvent = {
	source: string | undefined;
	payload: string;
	receivedAt: number;
};

interface Env {
	TELEMETRY: Pipeline<TelemetryEvent>;
}

const BATCH_SIZE = 100;
const decoder = new TextDecoder();

export default {
	async connect(socket: Socket, env: Env): Promise<void> {
		const { remoteAddress } = await socket.opened;
		const batch: TelemetryEvent[] = [];

		try {
			for await (const packet of socket.readable) {
				batch.push({
					source: remoteAddress,
					payload: decoder.decode(packet),
					receivedAt: Date.now(),
				});

				if (batch.length >= BATCH_SIZE) {
					await env.TELEMETRY.send(batch.splice(0, batch.length));
				}
			}
		} finally {
			if (batch.length > 0) {
				await env.TELEMETRY.send(batch);
			}
		}
	},
} satisfies ExportedHandler<Env>;
```

### Handle both TCP and UDP in one Worker

When one Worker serves both TCP and UDP Spectrum applications and [UDP ingress](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#udp-ingress) is enabled, check `socket.protocol` to dispatch each transport:

*src/index.jsjs*

```js
const prefix = new TextEncoder().encode("udp: ");

export default {
	async connect(socket) {
		if (socket.protocol === "udp") {
			const writer = socket.writable.getWriter();
			try {
				for await (const packet of socket.readable) {
					const reply = new Uint8Array(prefix.byteLength + packet.byteLength);
					reply.set(prefix, 0);
					reply.set(packet, prefix.byteLength);
					await writer.write(reply);
				}
			} finally {
				writer.releaseLock();
			}
			return;
		}

		await socket.readable.pipeTo(socket.writable);
	},
};
```

*src/index.tsts*

```ts
const prefix = new TextEncoder().encode("udp: ");

export default {
	async connect(socket: Socket): Promise<void> {
		if (socket.protocol === "udp") {
			const writer = socket.writable.getWriter();
			try {
				for await (const packet of socket.readable) {
					const reply = new Uint8Array(prefix.byteLength + packet.byteLength);
					reply.set(prefix, 0);
					reply.set(packet, prefix.byteLength);
					await writer.write(reply);
				}
			} finally {
				writer.releaseLock();
			}
			return;
		}

		await socket.readable.pipeTo(socket.writable);
	},
} satisfies ExportedHandler;
```

## Connection addresses

For connections and flows delivered by Spectrum, `remoteAddress` contains the original client's IP address and source port. Extract the IP address for client identification, such as rate limiting. For UDP applications, Spectrum uses `remoteAddress` to group packets into a single flow.

`localAddress` contains the destination IP address and Spectrum edge port. Use the port to identify which application port received the traffic.

Addresses include the port, such as `203.0.113.7:12345`. IPv6 addresses use brackets, such as `[2001:db8::1]:12345`. `remoteAddress` is `undefined` when client address metadata is unavailable.

For [service bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/), `localAddress` contains the address the caller passed to `connect()`.

## TLS

For TCP, Spectrum Enterprise can [terminate TLS before forwarding the connection](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/#terminate-tls-with-spectrum-enterprise) to the Worker. Without Spectrum TLS termination, the Worker can proxy encrypted bytes to a backend service that terminates TLS.

Calling `socket.startTls()` on an inbound socket delivered by Spectrum is not supported, including when Spectrum TLS termination is turned off.

SMTP on port `587` and IMAP on port `143` can negotiate a TLS upgrade with STARTTLS. Proxy these connections to a backend that handles the upgrade and TLS handshake. Spectrum TLS termination expects TLS from the start of the connection.

## Deploy the Worker

Inbound TCP does not require a compatibility flag. Inbound UDP requires a compatibility date of `2026-12-16` or later, or the [`udp_ingress`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#udp-ingress) compatibility flag. Deploy the Worker before selecting it as a Spectrum origin.

## Forward connections between Workers

Another Worker can open a TCP connection through a [service binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/). Service-binding `connect()` supports TCP only. To forward UDP payloads to another Worker or a Durable Object, pass the `Uint8Array` bytes over [Workers RPC](https://developers.cloudflare.com/workers/runtime-apis/rpc/).

This caller returns the bytes sent by the receiving Worker:

*src/index.jsjs*

```js
export default {
	fetch(request, env) {
		const socket = env.BACKEND.connect("backend:1234");
		return new Response(socket.readable);
	},
};
```

*src/index.tsts*

```ts
export default {
	fetch(request, env) {
		const socket = env.BACKEND.connect("backend:1234");
		return new Response(socket.readable);
	},
} satisfies ExportedHandler<Env>;
```

The receiving Worker can export a `connect()` handler or implement it on a [`WorkerEntrypoint`](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/) class. Configure the `BACKEND` binding to target this entrypoint:

*src/index.jsjs*

```js
import { WorkerEntrypoint } from "cloudflare:workers";

export class Backend extends WorkerEntrypoint {
	async connect(socket) {
		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("Hello from Worker B\n"));
		await writer.close();
	}
}
```

*src/index.tsts*

```ts
import { WorkerEntrypoint } from "cloudflare:workers";

export class Backend extends WorkerEntrypoint {
	async connect(socket: Socket): Promise<void> {
		const writer = socket.writable.getWriter();
		await writer.write(new TextEncoder().encode("Hello from Worker B\n"));
		await writer.close();
	}
}
```

## Proxy a TCP connection

The following handler creates an outbound TCP socket and pipes data in both directions:

*src/index.jsjs*

```js
import { connect } from "cloudflare:sockets";

export default {
	async connect(socket) {
		const upstream = connect(
			{ hostname: "origin.example.com", port: 5432 },
			{ allowHalfOpen: true },
		);

		try {
			await upstream.opened;
			await Promise.all([
				socket.readable.pipeTo(upstream.writable),
				upstream.readable.pipeTo(socket.writable),
			]);
		} finally {
			await Promise.allSettled([socket.close(), upstream.close()]);
		}
	},
};
```

*src/index.tsts*

```ts
import { connect } from "cloudflare:sockets";

export default {
	async connect(socket: Socket): Promise<void> {
		const upstream = connect(
			{ hostname: "origin.example.com", port: 5432 },
			{ allowHalfOpen: true },
		);

		try {
			await upstream.opened;
			await Promise.all([
				socket.readable.pipeTo(upstream.writable),
				upstream.readable.pipeTo(socket.writable),
			]);
		} finally {
			await Promise.allSettled([socket.close(), upstream.close()]);
		}
	},
} satisfies ExportedHandler;
```

Set `allowHalfOpen: true` on intermediate sockets when either side must continue sending after receiving an end-of-file signal.

Outbound TCP connections to Cloudflare IP addresses are blocked. Do not connect the Worker back to its own Spectrum hostname. Refer to [TCP socket considerations](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#considerations).

## Local development

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) or Wrangler to test TCP and UDP `connect()` handlers locally without creating a Spectrum application. Configure one or more `connect` triggers for your handler:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, triggers } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-16",
  	triggers: [
  		triggers.connect({ protocol: "tcp", port: 8788 }),
  		triggers.connect({ protocol: "udp", port: 9000 }),
  	],
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "my-worker",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-16",
  "connect": [
    {
      "protocol": "tcp",
      "port": 8788
    },
    {
      "protocol": "udp",
      "port": 9000
    }
  ]
}
```

```toml
name = "my-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-16"

[[connect]]
protocol = "tcp"
port = 8788

[[connect]]
protocol = "udp"
port = 9000
```

UDP compatibility date

Local UDP triggers require a compatibility date of `2026-12-16` or later, or the [`udp_ingress`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#udp-ingress) compatibility flag. For UDP testing, you can also set optional `idleTimeoutMs` (`idle_timeout_ms` in Wrangler) and `maxPendingBytes` (`max_pending_bytes` in Wrangler) options on the trigger to simulate flow idle timeouts and burst queue drops.

1. Start local development:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf dev
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler dev
   ```

   ```
   yarn wrangler dev
   ```

   ```
   pnpm wrangler dev
   ```

2. Send test traffic to the configured TCP or UDP port:

   ```sh
   # TCP
   echo "Hello, Worker" | nc localhost 8788

   # UDP
   printf "Hello, Worker\n" | nc -u -w 1 localhost 9000
   ```

The HTTP development server listens on port `5173` in `cf dev` and port `8787` in Wrangler. Raw TCP and UDP listeners always use the ports set in your `connect` triggers.

For example, to test a local gRPC client, connect it to `localhost:8788`. Refer to [Bidirectional gRPC with Workers and Containers](https://developers.cloudflare.com/containers/examples/bidirectional-grpc/) for a complete example.

## Expose the Worker publicly

Create a Spectrum application with the Worker as its origin. Spectrum accepts TCP connections or UDP packets on the configured hostname and edge port, then invokes this handler.

Refer to [Route TCP or UDP traffic to a Worker](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/) for setup and verification instructions.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/#page","headline":"Connect handler","description":"Handle inbound TCP connections and UDP datagrams in a Cloudflare Worker with the connect() handler.","url":"https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/og.png?v=f0ac47c33edae738","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
