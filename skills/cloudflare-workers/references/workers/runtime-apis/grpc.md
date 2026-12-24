---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Serve gRPC requests and call gRPC services with fetch() in Cloudflare Workers. Learn how protocol conversion works and which streaming modes Workers support.
title: gRPC
image: https://developers.cloudflare.com/workers/runtime-apis/grpc/og.png?v=490551f149d567d4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# gRPC

You can [serve gRPC requests](#serve-grpc-requests) or [call a gRPC service](#call-a-grpc-service) from a Worker using `fetch()`. Existing gRPC clients and servers can keep using native gRPC over HTTP/2.

When you implement a gRPC service in a Worker, your `fetch()` handler processes each call. You do not need a Container, a TCP listener, or a Spectrum application.

To run an existing gRPC server binary, use the [Containers example](https://developers.cloudflare.com/containers/examples/bidirectional-grpc/). In that example, the Worker forwards TCP connections to the Container, where the server handles the calls.

To call JavaScript methods on another Worker or a Durable Object through a binding, use [Workers RPC](https://developers.cloudflare.com/workers/runtime-apis/rpc/) instead.

## How gRPC works on Workers

Native gRPC reports the final status of a call in HTTP/2 trailers. The Workers Fetch API does not expose trailers directly. Cloudflare translates between native gRPC and [gRPC-Web ↗︎](https://grpc.io/docs/platforms/web/), which carries trailers in the response body.

**As a server**, your Worker receives a gRPC-Web request in its [`fetch()` handler](https://developers.cloudflare.com/workers/runtime-apis/handlers/fetch/). Cloudflare converts the response back to native gRPC, including the status and trailers. Inbound conversion requires no compatibility flag.

**As a client**, your Worker sends a gRPC-Web request with `fetch()`. With outbound conversion enabled, Cloudflare sends native gRPC to the server and returns a gRPC-Web response to the Worker.

## Supported features

Workers support all four [gRPC method types ↗︎](https://grpc.io/docs/what-is-grpc/core-concepts/#service-definition). Support for streaming depends on the protocol and the client transport:

| Connection or transport | Unary | Server streaming | Client streaming | Bidirectional streaming |
| --- | --- | --- | --- | --- |
| Native gRPC client to Worker | Yes | Yes | Yes | Full duplex |
| Worker to native gRPC server with [outbound conversion](#call-a-grpc-service) | Yes | Yes | Yes | Full duplex |
| Direct gRPC-Web or Connect over HTTP to Worker | Yes | Yes | Yes | Half duplex only |
| `createGrpcWebTransport()` from `@connectrpc/connect-web` | Yes | Yes | No | No |

With **full duplex**, the client can receive a reply before it finishes sending requests. With **half duplex**, the client must finish sending before it receives any replies. Using HTTP/2 alone does not make a direct gRPC-Web or Connect call full duplex.

For client streaming or bidirectional streaming, use a transport that can stream request bodies. The [Worker client example](#implement-a-streaming-client) uses `createFetchClient()` instead of the browser gRPC-Web transport, which cannot stream requests even when you run it in a Worker.

## Serve gRPC requests

To accept native gRPC requests, [enable gRPC on your zone](https://developers.cloudflare.com/network/grpc-connections/#enable-grpc) and use TLS on port `443`. If gRPC is off, Cloudflare returns `403 Forbidden` before the request reaches the Worker.

Caution

[Cloudflare Access does not protect proxied gRPC traffic](https://developers.cloudflare.com/network/grpc-connections/#limitations). If your service handles sensitive data, authenticate gRPC requests in your service before exposing it.

The following example uses [Connect-ES ↗︎](https://connectrpc.com/docs/web/getting-started/) to implement a `Greeter` service. `SayHello` returns one greeting per call. `Chat` sends a greeting for each name it receives, without waiting for the client to finish sending names.

### Generate the service code

The server and [client](#call-a-grpc-service) use the same Protocol Buffers schema. [Create a Worker project with the Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/first-worker/) or [use Wrangler](https://developers.cloudflare.com/workers/get-started/guide/). To try both examples, use separate projects and complete these steps in each project root.

1. Install Connect-ES and the Protocol Buffers runtime, then install the Buf CLI and code generator as development dependencies:npmyarnpnpmbun

   ```
   npm i @connectrpc/connect @bufbuild/protobuf
   ```

   ```
   yarn add @connectrpc/connect @bufbuild/protobuf
   ```

   ```
   pnpm add @connectrpc/connect @bufbuild/protobuf
   ```

   ```
   bun add @connectrpc/connect @bufbuild/protobuf
   ```

   npmyarnpnpmbun

   ```
   npm i -D @bufbuild/buf @bufbuild/protoc-gen-es
   ```

   ```
   yarn add -D @bufbuild/buf @bufbuild/protoc-gen-es
   ```

   ```
   pnpm add -D @bufbuild/buf @bufbuild/protoc-gen-es
   ```

   ```
   bun add -d @bufbuild/buf @bufbuild/protoc-gen-es
   ```

2. Define the service and its messages in `hello.proto`:

   *hello.protoprotobuf*



   ```protobuf
   syntax = "proto3";

   package hello;

   service Greeter {
     rpc SayHello(HelloRequest) returns (HelloReply);
     rpc Chat(stream HelloRequest) returns (stream HelloReply);
   }

   message HelloRequest {
     string name = 1;
   }

   message HelloReply {
     string message = 1;
   }
   ```

3. Create `buf.gen.yaml` to generate JavaScript and TypeScript declarations in `src/gen`:

   *buf.gen.yamlyaml*



   ```yaml
   version: v2
   plugins:
     - local: protoc-gen-es
       out: src/gen
       opt: target=js+dts
   ```

4. Generate the service code. Run this command again whenever you change `hello.proto`.npmyarnpnpm

   ```
   npx buf generate hello.proto
   ```

   ```
   yarn buf generate hello.proto
   ```

   ```
   pnpm buf generate hello.proto
   ```

### Implement the service

Replace the server Worker's entry point with the following code. The router maps each RPC path, such as `/hello.Greeter/SayHello`, to a handler. It accepts only gRPC-Web because Cloudflare converts incoming native gRPC requests to gRPC-Web. To also accept direct Connect requests, set `connect: true`.

*src/index.jsjs*

```js
import { createConnectRouter } from "@connectrpc/connect";
import { createFetchHandler } from "@connectrpc/connect/protocol";
import { Greeter } from "./gen/hello_pb.js";

const router = createConnectRouter({
	grpcWeb: true,
	grpc: false,
	connect: false,
});

router.service(Greeter, {
	sayHello({ name }) {
		return { message: `Hello, ${name}!` };
	},
	async *chat(requests) {
		for await (const { name } of requests) {
			yield { message: `Hello, ${name}!` };
		}
	},
});

const handlers = new Map(
	router.handlers.map((handler) => [
		handler.requestPath,
		createFetchHandler(handler),
	]),
);

export default {
	async fetch(request) {
		const handler = handlers.get(new URL(request.url).pathname);
		if (!handler) {
			return new Response("Not found", { status: 404 });
		}
		return handler(request);
	},
};
```

*src/index.tsts*

```ts
import { createConnectRouter } from "@connectrpc/connect";
import { createFetchHandler } from "@connectrpc/connect/protocol";
import { Greeter } from "./gen/hello_pb.js";

const router = createConnectRouter({
  grpcWeb: true,
  grpc: false,
  connect: false,
});

router.service(Greeter, {
  sayHello({ name }) {
    return { message: `Hello, ${name}!` };
  },
  async *chat(requests) {
    for await (const { name } of requests) {
      yield { message: `Hello, ${name}!` };
    }
  },
});

const handlers = new Map(
  router.handlers.map((handler) => [
    handler.requestPath,
    createFetchHandler(handler),
  ]),
);

export default {
  async fetch(request) {
    const handler = handlers.get(new URL(request.url).pathname);
    if (!handler) {
      return new Response("Not found", { status: 404 });
    }
    return handler(request);
  },
} satisfies ExportedHandler;
```

Return the handler's streaming `Response` directly, even for unary calls. If you buffer the body with `arrayBuffer()` and return a new response with a fixed `Content-Length`, the native client can receive the gRPC-Web trailer in the body and report `invalid envelope flags 128`.

Disable message compression on native gRPC clients that call your Worker. On the response side, leave gRPC-Web trailer frames uncompressed so Cloudflare can convert them to HTTP/2 trailers and preserve the final status of the call.

You can [test the service locally](#test-locally-with-grpc-web) without deploying the Worker.

## Call a gRPC service

To call a native gRPC server, set [`cf.grpcWeb`](https://developers.cloudflare.com/workers/runtime-apis/request/#the-cfgrpcweb-property) to `"convert"` on the outgoing gRPC-Web request. Your client library still encodes the messages. Cloudflare converts the protocol, not the message format.

For ordinary HTTP requests, Cloudflare passes through outgoing gRPC-Web requests by default. The [`auto_grpc_convert` compatibility flag](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#convert-outbound-grpc-web-requests-to-grpc) changes that default to `"convert"`. Set `cf.grpcWeb` to `"passthrough"` to override the flag for one request.

When the incoming request uses native gRPC, Cloudflare always converts outgoing gRPC-Web requests to native gRPC, even if you specify `"passthrough"`.

If Cloudflare proxies the upstream service, the destination zone must have [gRPC enabled](https://developers.cloudflare.com/network/grpc-connections/#enable-grpc). Otherwise, Cloudflare returns `403 Forbidden`. This requirement does not apply to services that Cloudflare does not proxy.

### Implement a streaming client

In the client project, [generate the service code](#generate-the-service-code). Use `createFetchClient` with the [Connect-ES gRPC-Web transport ↗︎](https://github.com/connectrpc/connect-es/blob/v2.4.2/packages/connect-cloudflare/conformance/transport.ts) to stream requests and responses.

Replace the client Worker's entry point with the following code. Set `baseUrl` to the HTTPS URL of a server that implements `hello.Greeter`, such as the [deployed server Worker](#test-with-a-native-grpc-client). The `/chat` handler waits for the first greeting before sending the second name. The server must reply to each message without waiting for the request stream to end.

*src/index.jsjs*

```js
import { createClient } from "@connectrpc/connect";
import { createFetchClient } from "@connectrpc/connect/protocol";
import { createTransport } from "@connectrpc/connect/protocol-grpc-web";
import { Greeter } from "./gen/hello_pb.js";

const transport = createTransport({
	baseUrl: "https://grpc.example.com",
	httpClient: createFetchClient((input, init) =>
		fetch(input, {
			...init,
			redirect: "manual",
			cf: { grpcWeb: "convert" },
		}),
	),
	useBinaryFormat: true,
	interceptors: [],
	acceptCompression: [],
	sendCompression: null,
	compressMinBytes: 0,
	readMaxBytes: 65536,
	writeMaxBytes: 65536,
	defaultTimeoutMs: 10000,
});

const client = createClient(Greeter, transport);

export default {
	async fetch(request) {
		if (new URL(request.url).pathname !== "/chat") {
			const reply = await client.sayHello({ name: "Workers" });
			return Response.json({ message: reply.message });
		}

		const firstReply = Promise.withResolvers();
		async function* names() {
			yield { name: "Ana" };
			await firstReply.promise;
			yield { name: "Sam" };
		}

		const greetings = [];
		for await (const reply of client.chat(names())) {
			greetings.push(reply.message);
			firstReply.resolve();
		}
		return Response.json(greetings);
	},
};
```

*src/index.tsts*

```ts
import { createClient } from "@connectrpc/connect";
import { createFetchClient } from "@connectrpc/connect/protocol";
import { createTransport } from "@connectrpc/connect/protocol-grpc-web";
import { Greeter } from "./gen/hello_pb.js";

const transport = createTransport({
  baseUrl: "https://grpc.example.com",
  httpClient: createFetchClient((input, init) =>
    fetch(input, {
      ...init,
      redirect: "manual",
      cf: { grpcWeb: "convert" },
    }),
  ),
  useBinaryFormat: true,
  interceptors: [],
  acceptCompression: [],
  sendCompression: null,
  compressMinBytes: 0,
  readMaxBytes: 65536,
  writeMaxBytes: 65536,
  defaultTimeoutMs: 10000,
});

const client = createClient(Greeter, transport);

export default {
  async fetch(request) {
    if (new URL(request.url).pathname !== "/chat") {
      const reply = await client.sayHello({ name: "Workers" });
      return Response.json({ message: reply.message });
    }

    const firstReply = Promise.withResolvers<void>();
    async function* names() {
      yield { name: "Ana" };
      await firstReply.promise;
      yield { name: "Sam" };
    }

    const greetings: string[] = [];
    for await (const reply of client.chat(names())) {
      greetings.push(reply.message);
      firstReply.resolve();
    }
    return Response.json(greetings);
  },
} satisfies ExportedHandler;
```

The example limits each message to 64 KiB and each call to 10 seconds. Adjust these limits for your service.

If the upstream server returns `404` for a valid method, check which `Content-Type` it accepts. Cloudflare converts `application/grpc-web+proto` to `application/grpc+proto`. If the server only accepts `application/grpc`, set `Content-Type` to `application/grpc-web` before calling `fetch()`.

## Local development and testing

The local development server runs your `fetch()` handler but does not perform Cloudflare's native gRPC conversion. Use gRPC-Web to test your handler locally. Deploy the Worker to test native gRPC.

### Test locally with gRPC-Web

1. In the server project, start the development server:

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

2. In another terminal, use [Buf curl ↗︎](https://buf.build/docs/reference/cli/buf/curl/) to call the Worker directly. Replace `http://localhost:5173` with the URL your development server prints. The `--schema` option lets Buf call the service without server reflection.npmyarnpnpm

   ```
   npx buf curl --schema hello.proto --protocol grpcweb \
   --data '{"name":"Workers"}' \
   http://localhost:5173/hello.Greeter/SayHello
   ```

   ```
   yarn buf curl --schema hello.proto --protocol grpcweb \
   --data '{"name":"Workers"}' \
   http://localhost:5173/hello.Greeter/SayHello
   ```

   ```
   pnpm buf curl --schema hello.proto --protocol grpcweb \
   --data '{"name":"Workers"}' \
   http://localhost:5173/hello.Greeter/SayHello
   ```

The Worker returns one greeting:

```json
{
  "message": "Hello, Workers!"
}
```

### Test with a native gRPC client

1. In the server project, deploy the Worker:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf deploy
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler deploy
   ```

   ```
   yarn wrangler deploy
   ```

   ```
   pnpm wrangler deploy
   ```

2. Add a [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#add-a-custom-domain) to the Worker and [enable gRPC](https://developers.cloudflare.com/network/grpc-connections/#enable-grpc) on its zone.
3. Use `--protocol grpc` to send a native gRPC request over HTTPS. Replace `grpc.example.com` with your Custom Domain. The response should match the local result.npmyarnpnpm

   ```
   npx buf curl --schema hello.proto --protocol grpc \
   --data '{"name":"Workers"}' \
   https://grpc.example.com/hello.Greeter/SayHello
   ```

   ```
   yarn buf curl --schema hello.proto --protocol grpc \
   --data '{"name":"Workers"}' \
   https://grpc.example.com/hello.Greeter/SayHello
   ```

   ```
   pnpm buf curl --schema hello.proto --protocol grpc \
   --data '{"name":"Workers"}' \
   https://grpc.example.com/hello.Greeter/SayHello
   ```

4. To test full duplex, start a `Chat` call that reads messages from standard input. Buf requires HTTP/2 for this method, so use the deployed endpoint rather than the local HTTP development server.npmyarnpnpm

   ```
   npx buf curl --schema hello.proto --protocol grpc \
   --data @- \
   https://grpc.example.com/hello.Greeter/Chat
   ```

   ```
   yarn buf curl --schema hello.proto --protocol grpc \
   --data @- \
   https://grpc.example.com/hello.Greeter/Chat
   ```

   ```
   pnpm buf curl --schema hello.proto --protocol grpc \
   --data @- \
   https://grpc.example.com/hello.Greeter/Chat
   ```

5. Enter `{"name":"Ana"}` and press **Enter**. Wait for the first greeting without closing the input stream:

   ```json
   {
     "message": "Hello, Ana!"
   }
   ```

6. In the same call, enter `{"name":"Sam"}` and press **Enter**. After the second greeting arrives, close standard input to end the call.

   ```json
   {
     "message": "Hello, Sam!"
   }
   ```

Receiving the first greeting before sending the second name confirms full duplex. Sending both names at once would also work with a half-duplex connection.

### Test the client Worker

To test outbound conversion, deploy the [client Worker](#call-a-grpc-service) from its project directory:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy
```

Wrangler

npmyarnpnpm

```
npx wrangler deploy
```

```
yarn wrangler deploy
```

```
pnpm wrangler deploy
```

Open the client Worker's URL in a browser. The Worker calls `SayHello` and returns `{"message":"Hello, Workers!"}` as JSON.

Open `/chat` on the same Worker. The Worker exchanges messages with the gRPC server and returns `["Hello, Ana!","Hello, Sam!"]` to the browser. Only the call between the Worker and the gRPC server uses bidirectional streaming.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/runtime-apis/grpc/#page","headline":"gRPC","description":"Serve gRPC requests and call gRPC services with fetch() in Cloudflare Workers. Learn how protocol conversion works and which streaming modes Workers support.","url":"https://developers.cloudflare.com/workers/runtime-apis/grpc/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/runtime-apis/grpc/og.png?v=490551f149d567d4","dateModified":"2026-12-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
