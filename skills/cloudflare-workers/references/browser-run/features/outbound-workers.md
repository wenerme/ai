---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Route selected Browser Run requests through another Worker for private services, authentication, or response processing.
title: Outbound Workers
image: https://developers.cloudflare.com/browser-run/features/outbound-workers/og.png?v=4668872214b1eb81
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# Outbound Workers

Use `outboundByHost` to send browser requests for selected hostnames through a Worker. This can be another Worker, or a [`WorkerEntrypoint`](#handle-requests-in-the-same-worker) in the Worker that starts the session. The outbound Worker can reach a private service, add authentication, or transform the response before it reaches the browser.

This feature is useful when the browser should request a hostname that has no public DNS record. Browser Run matches the hostname and sends the request to the Worker Fetcher instead of requiring public DNS resolution.

## Configure the bindings

Declare a Browser Run binding and a service binding for the outbound Worker:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "browser-runner",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-18",
	compatibilityFlags: ["nodejs_compat"],
	env: {
		BROWSER: bindings.browser(),
		OUTBOUND: bindings.worker({ worker: "outbound-worker" }),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "browser-runner",
  "main": "src/index.ts",
  "upload_source_maps": true,
  // Set this to today's date
  "compatibility_date": "2026-12-18",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "browser": {
    "binding": "BROWSER"
  },
  "services": [
    {
      "binding": "OUTBOUND",
      "service": "outbound-worker"
    }
  ]
}
```

```toml
name = "browser-runner"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-18"
compatibility_flags = ["nodejs_compat"]

[browser]
binding = "BROWSER"

[[services]]
binding = "OUTBOUND"
service = "outbound-worker"
```

The service binding gives the browser Worker a `Fetcher` for the outbound Worker. The outbound Worker does not need a public route.

## Route requests by hostname

Pass the service binding in the `outboundByHost` map to `launch()` or `acquire()`. The map key must exactly match the hostname in the browser request.

The following example uses [Puppeteer](https://developers.cloudflare.com/browser-run/puppeteer/). It routes `private.internal` through the outbound Worker and returns the page that the Worker served:

*src/index.jsjs*

```js
import puppeteer from "@cloudflare/puppeteer";

export default {
	async fetch(_request, env) {
		const browser = await puppeteer.launch(env.BROWSER, {
			outboundByHost: {
				"private.internal": env.OUTBOUND,
			},
		});

		try {
			const page = await browser.newPage();
			await page.goto("http://private.internal");
			return new Response(await page.content(), {
				headers: { "content-type": "text/html; charset=utf-8" },
			});
		} finally {
			await browser.close();
		}
	},
};
```

*src/index.tsts*

```ts
import puppeteer from "@cloudflare/puppeteer";

export default {
	async fetch(_request, env): Promise<Response> {
		const browser = await puppeteer.launch(env.BROWSER, {
			outboundByHost: {
				"private.internal": env.OUTBOUND,
			},
		});

		try {
			const page = await browser.newPage();
			await page.goto("http://private.internal");
			return new Response(await page.content(), {
				headers: { "content-type": "text/html; charset=utf-8" },
			});
		} finally {
			await browser.close();
		}
	},
} satisfies ExportedHandler<Env>;
```

[Playwright](https://developers.cloudflare.com/browser-run/playwright/) accepts the same `outboundByHost` map in its `launch()` and `acquire()` options:

```ts
import { launch } from "@cloudflare/playwright";

const browser = await launch(env.BROWSER, {
	outboundByHost: {
		"private.internal": env.OUTBOUND,
	},
});
```

Use `@cloudflare/puppeteer` 2.0.0 or later, or `@cloudflare/playwright` 1.4.0 or later. Run `wrangler types` to generate the `Env` type. To use `outboundByHost` without a library, pass it to `env.BROWSER.launch()` and send CDP commands yourself. For more information, refer to the [Browser binding API](https://developers.cloudflare.com/browser-run/reference/browser-binding-api/).

The `.internal` top-level domain is reserved for private use and does not resolve on public DNS. Use a hostname like this for a virtual outbound route. The hostname must still match the key in `outboundByHost`.

Outbound Worker routing supports HTTP requests only. Use an `http://` URL for the routed hostname. HTTPS requests do not use the outbound Worker.

Outbound routing lasts until the browser session closes. It also applies when a later Worker invocation reconnects to the session, for example with `puppeteer.connect()` or `connectSession()`. Routed requests go to the currently deployed version of the outbound Worker.

## Handle requests in the same Worker

The outbound handler does not have to be a separate Worker. Define a `WorkerEntrypoint` class in the Worker that starts the browser session, and pass it from [`ctx.exports`](https://developers.cloudflare.com/workers/runtime-apis/context/#exports). You do not need a service binding or a second deployment.

`ctx.exports` requires a [compatibility date](https://developers.cloudflare.com/workers/configuration/compatibility-dates/) of `2025-11-17` or later, or the `enable_ctx_exports` compatibility flag. `wrangler types` also generates the types for `ctx.exports`.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "browser-runner",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-18",
	compatibilityFlags: ["nodejs_compat"],
	env: {
		BROWSER: bindings.browser(),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "browser-runner",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-18",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "browser": {
    "binding": "BROWSER"
  }
}
```

```toml
name = "browser-runner"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-18"
compatibility_flags = ["nodejs_compat"]

[browser]
binding = "BROWSER"
```

Call the export as a function to get a `Fetcher`. Pass an options object, even when it is empty. An uncalled `ctx.exports.PrivateApp` cannot be sent to Browser Run, and `ctx.exports.PrivateApp()` with no argument throws.

The following example serves `http://app.internal` from a `PrivateApp` entrypoint and returns a screenshot of the page:

*src/index.jsjs*

```js
import puppeteer from "@cloudflare/puppeteer";
import { WorkerEntrypoint } from "cloudflare:workers";

export class PrivateApp extends WorkerEntrypoint {
	fetch(request) {
		const { pathname } = new URL(request.url);
		return new Response(
			`<!doctype html><title>Private app</title><h1>Served from ${pathname}</h1>`,
			{ headers: { "content-type": "text/html; charset=utf-8" } },
		);
	}
}

export default {
	async fetch(_request, env, ctx) {
		const browser = await puppeteer.launch(env.BROWSER, {
			outboundByHost: {
				"app.internal": ctx.exports.PrivateApp({}),
			},
		});

		try {
			const page = await browser.newPage();
			await page.goto("http://app.internal/dashboard");
			const screenshot = await page.screenshot();
			return new Response(screenshot, {
				headers: { "content-type": "image/png" },
			});
		} finally {
			await browser.close();
		}
	},
};
```

*src/index.tsts*

```ts
import puppeteer from "@cloudflare/puppeteer";
import { WorkerEntrypoint } from "cloudflare:workers";

export class PrivateApp extends WorkerEntrypoint<Env> {
	fetch(request: Request): Response {
		const { pathname } = new URL(request.url);
		return new Response(
			`<!doctype html><title>Private app</title><h1>Served from ${pathname}</h1>`,
			{ headers: { "content-type": "text/html; charset=utf-8" } },
		);
	}
}

export default {
	async fetch(_request, env, ctx): Promise<Response> {
		const browser = await puppeteer.launch(env.BROWSER, {
			outboundByHost: {
				"app.internal": ctx.exports.PrivateApp({}),
			},
		});

		try {
			const page = await browser.newPage();
			await page.goto("http://app.internal/dashboard");
			const screenshot = await page.screenshot();
			return new Response(screenshot, {
				headers: { "content-type": "image/png" },
			});
		} finally {
			await browser.close();
		}
	},
} satisfies ExportedHandler<Env>;
```

The entrypoint has the same `env` as the rest of the Worker, so it can read KV, R2, D1, secrets, and other bindings. The browser never sees those bindings. It only sees the responses that your entrypoint returns.

## Serve assets from a binding

An entrypoint can also serve files that have no public URL. The following entrypoint serves objects from an R2 bucket at `http://assets.internal`, and the page that the browser renders to PDF loads its logo from there:

*src/index.jsjs*

```js
import puppeteer from "@cloudflare/puppeteer";
import { WorkerEntrypoint } from "cloudflare:workers";

export class Assets extends WorkerEntrypoint {
	async fetch(request) {
		const key = new URL(request.url).pathname.slice(1);
		const object = await this.env.ASSETS_BUCKET.get(key);
		if (object === null) {
			return new Response("Not Found", { status: 404 });
		}

		const headers = new Headers();
		object.writeHttpMetadata(headers);
		headers.set("etag", object.httpEtag);
		return new Response(object.body, { headers });
	}
}

export default {
	async fetch(_request, env, ctx) {
		const browser = await puppeteer.launch(env.BROWSER, {
			outboundByHost: {
				"assets.internal": ctx.exports.Assets({}),
			},
		});

		try {
			const page = await browser.newPage();
			await page.setContent(
				`<h1>Invoice</h1><img src="http://assets.internal/logo.png">`,
				{ waitUntil: "networkidle0" },
			);
			const pdf = await page.pdf();
			return new Response(pdf, {
				headers: { "content-type": "application/pdf" },
			});
		} finally {
			await browser.close();
		}
	},
};
```

*src/index.tsts*

```ts
import puppeteer from "@cloudflare/puppeteer";
import { WorkerEntrypoint } from "cloudflare:workers";

export class Assets extends WorkerEntrypoint<Env> {
	async fetch(request: Request): Promise<Response> {
		const key = new URL(request.url).pathname.slice(1);
		const object = await this.env.ASSETS_BUCKET.get(key);
		if (object === null) {
			return new Response("Not Found", { status: 404 });
		}

		const headers = new Headers();
		object.writeHttpMetadata(headers);
		headers.set("etag", object.httpEtag);
		return new Response(object.body, { headers });
	}
}

export default {
	async fetch(_request, env, ctx): Promise<Response> {
		const browser = await puppeteer.launch(env.BROWSER, {
			outboundByHost: {
				"assets.internal": ctx.exports.Assets({}),
			},
		});

		try {
			const page = await browser.newPage();
			await page.setContent(
				`<h1>Invoice</h1><img src="http://assets.internal/logo.png">`,
				{ waitUntil: "networkidle0" },
			);
			const pdf = await page.pdf();
			return new Response(pdf, {
				headers: { "content-type": "application/pdf" },
			});
		} finally {
			await browser.close();
		}
	},
} satisfies ExportedHandler<Env>;
```

Add an [R2 binding](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/) named `ASSETS_BUCKET` to your Wrangler configuration.

## Constraints

- Use `outboundByHost` with Browser Run binding methods only. It is not supported by REST endpoints or legacy HTTP-only bindings.
- You cannot add or change outbound routes after `acquire()` or `launch()`. To use different routes, start a new session.
- Outbound routing applies to the hostnames in the map. Requests to other hostnames use the browser's normal network path.
- Any script that runs in the browser can request a routed hostname, including scripts on third-party pages that the session opens. Return only what the page should see.
- Session [guardrails](https://developers.cloudflare.com/browser-run/features/guardrails/) do not check hostnames in `outboundByHost`, and they do not limit the requests that your outbound Worker makes with `fetch()`.

## Next steps

- Review the [Browser binding API](https://developers.cloudflare.com/browser-run/reference/browser-binding-api/).
- Learn how to use the [Chrome DevTools Protocol](https://developers.cloudflare.com/browser-run/cdp/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/features/outbound-workers/#page","headline":"Outbound Workers","description":"Route selected Browser Run requests through another Worker for private services, authentication, or response processing.","url":"https://developers.cloudflare.com/browser-run/features/outbound-workers/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/features/outbound-workers/og.png?v=4668872214b1eb81","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
