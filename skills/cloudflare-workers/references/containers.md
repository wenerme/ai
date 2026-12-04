---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run serverless containers alongside Workers to handle resource-intensive workloads, custom runtimes, and existing container images on Cloudflare.
title: Containers
image: https://developers.cloudflare.com/containers/og.png?v=9068707d88e89d36
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Containers

Enhance your Workers with serverless containers

Available on Workers Paid plan

Run code written in any programming language, built for any runtime, as part of apps built on [Workers](https://developers.cloudflare.com/workers/).

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Deploy your container image to `Region:Earth` without worrying about managing infrastructure – just define your Worker and run [`cf deploy`](https://developers.cloudflare.com/cf/projects/#deploy).

Wrangler

Deploy your container image to `Region:Earth` without worrying about managing infrastructure – just define your Worker and run [`wrangler deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy).

With Containers you can run:

- Resource-intensive applications that require CPU cores running in parallel, large amounts of memory or disk space
- Applications and libraries that require a full filesystem, specific runtime, or Linux-like environment
- Existing applications and tools that have been distributed as container images

Container instances are spun up on-demand and controlled by code you write in your [Worker](https://developers.cloudflare.com/workers/). Instead of chaining together API calls or writing Kubernetes operators, you just write TypeScript or JavaScript.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";
import { rewriteRequestForContainer, startAndWaitForPort } from "./utils";

export class MyContainer extends DurableObject {
	async fetch(request) {
		const container = this.ctx.container;
		await startAndWaitForPort(container, {
			port: 4000,
			inactivityTimeout: 10 * 60 * 1000,
		});

		const forwarded = rewriteRequestForContainer(request);
		const response = await container.getTcpPort(4000).fetch(forwarded);
		return response;
	}
}

export default {
	async fetch(request, _env, ctx) {
		const containerRequest = request.clone();
		const { "session-id": sessionId } = await request.json();
		return ctx.exports.MyContainer.getByName(sessionId).fetch(containerRequest);
	},
};
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";
import { rewriteRequestForContainer, startAndWaitForPort } from "./utils";

export class MyContainer extends DurableObject<Env> {
	async fetch(request: Request): Promise<Response> {
		const container = this.ctx.container!;
		await startAndWaitForPort(container, {
			port: 4000,
			inactivityTimeout: 10 * 60 * 1000,
		});

		const forwarded = rewriteRequestForContainer(request);
		const response = await container.getTcpPort(4000).fetch(forwarded);
		return response;
	}
}

export default {
	async fetch(
		request: Request,
		_env: Env,
		ctx: ExecutionContext,
	): Promise<Response> {
		const containerRequest = request.clone();
		const { "session-id": sessionId } = await request.json<{
			"session-id": string;
		}>();
		return ctx.exports.MyContainer.getByName(sessionId).fetch(containerRequest);
	},
} satisfies ExportedHandler<Env>;
```

Wrangler

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";
import { rewriteRequestForContainer, startAndWaitForPort } from "./utils";

export class MyContainer extends DurableObject {
	async fetch(request) {
		const container = this.ctx.container;
		await startAndWaitForPort(container, {
			port: 4000,
			inactivityTimeout: 10 * 60 * 1000,
		});

		const forwarded = rewriteRequestForContainer(request);
		const response = await container.getTcpPort(4000).fetch(forwarded);
		return response;
	}
}

export default {
	async fetch(request, env) {
		const containerRequest = request.clone();
		const { "session-id": sessionId } = await request.json();
		return env.MY_CONTAINER.getByName(sessionId).fetch(containerRequest);
	},
};
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";
import { rewriteRequestForContainer, startAndWaitForPort } from "./utils";

interface Env {
	MY_CONTAINER: DurableObjectNamespace<MyContainer>;
}

export class MyContainer extends DurableObject<Env> {
	async fetch(request: Request): Promise<Response> {
		const container = this.ctx.container!;
		await startAndWaitForPort(container, {
			port: 4000,
			inactivityTimeout: 10 * 60 * 1000,
		});

		const forwarded = rewriteRequestForContainer(request);
		const response = await container.getTcpPort(4000).fetch(forwarded);
		return response;
	}
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const containerRequest = request.clone();
		const { "session-id": sessionId } = await request.json<{
			"session-id": string;
		}>();
		return env.MY_CONTAINER.getByName(sessionId).fetch(containerRequest);
	},
};
```

*src/utils.jsjs*

```js
export function rewriteRequestForContainer(request) {
	const url = new URL(request.url);
	url.protocol = "http:";
	url.host = "container";
	const forwarded = new Request(url, request);
	forwarded.headers.delete("host");
	return forwarded;
}

export async function startAndWaitForPort(container, options) {
	await container.setInactivityTimeout(options.inactivityTimeout);
	if (!container.running) {
		container.start();
	}

	// start() returns before the container is ready, so poll its health endpoint.
	const port = container.getTcpPort(options.port);
	let lastError;
	for (let attempt = 0; attempt < 100; attempt++) {
		try {
			const response = await port.fetch("http://container/health");
			if (!response.ok) {
				throw new Error(`Health check returned ${response.status}`);
			}
			return;
		} catch (error) {
			lastError = error;
			await scheduler.wait(200);
		}
	}
	throw new Error(`Container did not become ready on port ${options.port}`, {
		cause: lastError,
	});
}
```

*src/utils.tsts*

```ts
interface ReadinessOptions {
	port: number;
	inactivityTimeout: number;
}

type ContainerInstance = NonNullable<DurableObjectState["container"]>;

export function rewriteRequestForContainer(request: Request): Request {
	const url = new URL(request.url);
	url.protocol = "http:";
	url.host = "container";
	const forwarded = new Request(url, request);
	forwarded.headers.delete("host");
	return forwarded;
}

export async function startAndWaitForPort(
	container: ContainerInstance,
	options: ReadinessOptions,
): Promise<void> {
	await container.setInactivityTimeout(options.inactivityTimeout);
	if (!container.running) {
		container.start();
	}

	// start() returns before the container is ready, so poll its health endpoint.
	const port = container.getTcpPort(options.port);
	let lastError: unknown;
	for (let attempt = 0; attempt < 100; attempt++) {
		try {
			const response = await port.fetch("http://container/health");
			if (!response.ok) {
				throw new Error(`Health check returned ${response.status}`);
			}
			return;
		} catch (error) {
			lastError = error;
			await scheduler.wait(200);
		}
	}
	throw new Error(`Container did not become ready on port ${options.port}`, {
		cause: lastError,
	});
}
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
name: "my-container",
image: { dockerfile: "./Dockerfile" },
maxInstances: 5,
});

export default defineConfig({
worker: {
	name: "container-starter",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-04",
	exports: {
		MyContainer: exports.durableObject({
			storage: "sqlite",
			container: myContainer,
		}),
	},
},
containers: [myContainer],
});
```

Wrangler

```jsonc
{
	"name": "container-starter",
	"main": "src/index.ts",
	"upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-12-04",
	"containers": [
		{
			"class_name": "MyContainer",
			"image": "./Dockerfile",
			"max_instances": 5,
		},
	],
	"durable_objects": {
		"bindings": [
			{
				"class_name": "MyContainer",
				"name": "MY_CONTAINER",
			},
		],
	},
	"exports": {
		"MyContainer": {
			"type": "durable-object",
			"storage": "sqlite",
		},
	},
}
```

```toml
name = "container-starter"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-04"

[[containers]]
class_name = "MyContainer"
image = "./Dockerfile"
max_instances = 5

[[durable_objects.bindings]]
class_name = "MyContainer"
name = "MY_CONTAINER"

[exports.MyContainer]
type = "durable-object"
storage = "sqlite"
```

[Get started](https://developers.cloudflare.com/containers/get-started/) [Containers dashboard](https://dash.cloudflare.com/?to=/:account/workers/containers)

---

## Next steps

[Get started](https://developers.cloudflare.com/containers/get-started/)

Build and push an image, call a Container from a Worker, and try scaling and routing.

Deploy a Container

[Examples](https://developers.cloudflare.com/containers/examples/)

Bidirectional gRPC, stateless and stateful routing, regional placement, Workflow and Queue integrations, AI-generated code execution, and short-lived workloads.

See Examples

[Local development](https://developers.cloudflare.com/containers/guides/local-dev/)

Run your Worker and container together with `cf dev`, `wrangler dev`, or `vite dev` before you deploy.

Develop locally

[Deploy](https://developers.cloudflare.com/containers/guides/deploy/)

Ship from your machine or Workers Builds, and confirm the deploy.

Deploy Containers

---

## More resources

### [Scheduling policies](https://developers.cloudflare.com/containers/configuration/scheduling-policy/)

Choose whether image and instance configuration is managed centrally or from Durable Object code.

### [Rollouts](https://developers.cloudflare.com/containers/configuration/rollouts/)

How container instances update after you deploy.

### [Image management](https://developers.cloudflare.com/containers/guides/image-management/)

Build, push, and pull images for Containers.

### [Lifecycle of a Container](https://developers.cloudflare.com/containers/concepts/architecture/)

How a container is scheduled, started, routed, and shut down.

### [Limits](https://developers.cloudflare.com/containers/platform/limits/)

Instance counts, image size, and other platform limits.

### [CLI commands](https://developers.cloudflare.com/workers/wrangler/commands/containers/)

Cloudflare CLI (`cf`) and Wrangler commands for images and containers.

### [APIs](https://developers.cloudflare.com/containers/api/)

Control containers from a Durable Object with `ctx.container`.

### [Bidirectional gRPC](https://developers.cloudflare.com/containers/examples/bidirectional-grpc/)

Route a gRPC stream through Spectrum and Workers to a Container.

### [SSH](https://developers.cloudflare.com/containers/guides/ssh/)

Connect to running container instances with SSH through `cf` or Wrangler.

### [Containers Discord](https://discord.cloudflare.com)

Ask questions, show what you are building, and talk with other Containers developers.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/containers/#page","headline":"Containers","description":"Run serverless containers alongside Workers to handle resource-intensive workloads, custom runtimes, and existing container images on Cloudflare.","url":"https://developers.cloudflare.com/containers/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/og.png?v=9068707d88e89d36","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
