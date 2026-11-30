---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Serve a Vite SPA, API, and WebSocket endpoint from an existing Worker with a sibling frontend directory.
title: Add a Vite frontend to an existing Worker
image: https://developers.cloudflare.com/workers/vite-plugin/existing-worker/og.png?v=e5fa0a402557c5fe
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Add a Vite frontend to an existing Worker

Vite plugin v2 beta

This guide uses [Vite plugin v2 beta](https://developers.cloudflare.com/workers/vite-plugin/v2-beta/) and the [cf CLI](https://developers.cloudflare.com/cf/). For the stable plugin, refer to the [React SPA with an API tutorial](https://developers.cloudflare.com/workers/vite-plugin/tutorial/).

You can serve a Vite single-page application, HTTP API, and WebSocket endpoint through one development server and one deployed Worker. Keep the existing Worker source and point the frontend's Cloudflare configuration at it:

```text
project/
├── worker/index.ts
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.ts
    └── cloudflare.config.ts
```

From `frontend`, install Vite plugin v2 and `cf`:

npmyarnpnpmbun

```
npm i -D @cloudflare/vite-plugin@beta cf
```

```
yarn add -D @cloudflare/vite-plugin@beta cf
```

```
pnpm add -D @cloudflare/vite-plugin@beta cf
```

```
bun add -d @cloudflare/vite-plugin@beta cf
```

Run both Vite and `cf` from that directory so they use the same configuration and Build Output directory.

*frontend/vite.config.jsjs*

```js
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({ plugins: [cloudflare()] });
```

*frontend/vite.config.tsts*

```ts
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({ plugins: [cloudflare()] });
```

Vite plugin v2 does not read Wrangler configuration. If your Worker uses `wrangler.jsonc`, migrate it from `frontend`:

```sh
npx cf migrate ../worker/wrangler.jsonc --bundler vite --no-install --force
```

`--force` lets migration run with the uncommitted setup changes. It does not overwrite an existing `cloudflare.config.ts`.

The command writes `cloudflare.config.ts` next to the Wrangler file. Use the generated file as the starting point for `frontend/cloudflare.config.ts` and update relative paths to work from `frontend`.

If migration reports that there is no `package.json` next to the Wrangler file, you do not need to create one: the dependencies are already in `frontend/package.json`. Resolve any remaining required items before removing the generated error. For details, refer to [Migrate a Wrangler project](https://developers.cloudflare.com/cf/wrangler/migrate/).

Keep your existing Worker's name, compatibility date, and flags, and deploy to the same Cloudflare account. Preserve your bindings in `worker.env` and Durable Object lifecycle declarations in `worker.exports`, including class names and storage backends. Keep the Durable Object class exports in the Worker source.

Use this example to set `entrypoint` and `assets` in your configuration. The name and compatibility date are examples.

*frontend/cloudflare.config.tsts*

```ts
import { defineConfig, defineWorker } from "cf/config";

export default defineConfig({
	worker: defineWorker({
		name: "full-stack-app",
		entrypoint: "../worker/index.ts",
		compatibilityDate: "2026-11-30",
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: ["/api/*", "/ws"],
		},
	}),
});
```

Keep your existing API and WebSocket handlers. The Worker must handle the WebSocket upgrade at `/ws`. The `runWorkerFirst` patterns route requests as follows:

| Request | Handler |
| --- | --- |
| `/api/hello` | Worker API handler |
| `/api/missing` | Worker API handler; return `404` for unknown routes |
| `/ws` | Worker [WebSocket handler](https://developers.cloudflare.com/workers/examples/websockets/) |
| `/settings` | SPA fallback serves `index.html` |

`/api/*` does not match bare `/api`, and `/ws` does not match `/ws/` or paths nested under it. Add patterns for any other paths your Worker handles.

From `frontend`, run `npx cf dev` for local development or `npx cf deploy` to build and deploy. The plugin includes the client assets in Build Output; you do not need a second server or a build-copy step. [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) has no `assets.directory` field; the plugin uses Vite's client build output.

For routing rules, refer to [Single-page application routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/#advanced-routing-control).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/vite-plugin/existing-worker/#page","headline":"Add a Vite frontend to an existing Worker","description":"Serve a Vite SPA, API, and WebSocket endpoint from an existing Worker with a sibling frontend directory.","url":"https://developers.cloudflare.com/workers/vite-plugin/existing-worker/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/vite-plugin/existing-worker/og.png?v=e5fa0a402557c5fe","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
