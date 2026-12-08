---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add and configure a Flagship binding in your Worker configuration file to evaluate feature flags in a Worker.
title: Configuration
image: https://developers.cloudflare.com/flagship/configuration/og.png?v=ef67fa3a4f19afc7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/flagship/llms.txt
> Use this file to discover all available pages before exploring further.

# Configuration

To use Flagship in a Cloudflare Worker, add a Flagship binding to your Worker configuration file. The binding gives your Worker access to `env.FLAGS`, which provides methods to evaluate feature flags.

## Add the binding

Add the Flagship binding to your Worker configuration file.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "my-worker",
	// Set this to today's date
	compatibilityDate: "2026-12-08",
	entrypoint,
	env: {
		FLAGS: bindings.flagship(),
	},
},
});
```

Wrangler

```jsonc
{
	"flagship": [
		{
			"binding": "FLAGS",
			"app_id": "<APP_ID>",
		},
	],
}
```

```toml
[[flagship]]
binding = "FLAGS"
app_id = "<APP_ID>"
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

By default, `cf deploy` automatically provisions a new Flagship app for the binding. To bind to an existing app instead (for example, one created in the [Get started guide](https://developers.cloudflare.com/flagship/get-started/#create-an-app-and-a-flag)), pass `{ id: "<APP_ID>" }` to `bindings.flagship()`. The key under `worker.env` sets the name you use to access Flagship in your Worker code (for example, `env.FLAGS`).

Wrangler

Replace `<APP_ID>` with the app ID from your Flagship app. If you have not created an app yet, refer to the [Get started guide](https://developers.cloudflare.com/flagship/get-started/#create-an-app-and-a-flag). The `binding` field sets the name you use to access Flagship in your Worker code (for example, `env.FLAGS`).

## Bind to multiple apps

A single Worker can bind to multiple Flagship apps. Define more than one binding in your configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "my-worker",
	// Set this to today's date
	compatibilityDate: "2026-12-08",
	entrypoint,
	env: {
		FLAGS: bindings.flagship(),
		EXPERIMENT_FLAGS: bindings.flagship(),
	},
},
});
```

Wrangler

```jsonc
{
	"flagship": [
		{
			"binding": "FLAGS",
			"app_id": "<APP_ID_1>",
		},
		{
			"binding": "EXPERIMENT_FLAGS",
			"app_id": "<APP_ID_2>",
		},
	],
}
```

```toml
[[flagship]]
binding = "FLAGS"
app_id = "<APP_ID_1>"

[[flagship]]
binding = "EXPERIMENT_FLAGS"
app_id = "<APP_ID_2>"
```

Each binding is available as a separate property on the `env` object (for example, `env.FLAGS` and `env.EXPERIMENT_FLAGS`).

## Generate types

After adding the binding, generate TypeScript types for your Worker:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf workers types
```

Wrangler

npmyarnpnpm

```
npx wrangler types
```

```
yarn wrangler types
```

```
pnpm wrangler types
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

This writes `.cloudflare/types/index.d.ts` with the `Env` interface, typing each binding as `Flagship`. The Cloudflare Vite plugin also regenerates this file during `cf dev` and `cf build`.

Wrangler

This updates `worker-configuration.d.ts` with the `Env` interface, typing each binding as `Flagship`.

```ts
interface Env {
	FLAGS: Flagship;
	EXPERIMENT_FLAGS: Flagship;
}
```

## Use the binding

Call evaluation methods on `env.FLAGS` to resolve flag values at runtime. Each method accepts a flag key, a default value, and an optional evaluation context.

*src/index.jsjs*

```js
export default {
	async fetch(request, env) {
		const isEnabled = await env.FLAGS.getBooleanValue("my-feature", false, {
			userId: "user-42",
		});

		return new Response(isEnabled ? "Feature is on" : "Feature is off");
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const isEnabled = await env.FLAGS.getBooleanValue("my-feature", false, {
			userId: "user-42",
		});

		return new Response(isEnabled ? "Feature is on" : "Feature is off");
	},
};
```

Refer to the [binding API reference](https://developers.cloudflare.com/flagship/binding/) for the full list of methods.

## Local development

During local development, Flagship bindings use a local flag store by default. This applies to [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev), the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), the [Vitest integration](https://developers.cloudflare.com/workers/testing/vitest-integration/), and [`cf dev`](https://developers.cloudflare.com/cf/projects/#start-development). The store starts empty, so evaluations return the default value you pass at the call site until you add flags.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Local flag data is stored in `.cloudflare/state` next to `cloudflare.config.ts` by default.

Wrangler

This is the default behavior in Wrangler v4.135.0 and later, and in `@cloudflare/vite-plugin` v1.56.0 and later.

### Copy flags from your remote app

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf` does not have a `pull` command. Use Wrangler to copy flags from your remote app into `.cloudflare/state` (or pass the same `--persist-to` directory you use with `cf dev`):

npmyarnpnpm

```
npx wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state
```

```
yarn wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state
```

```
pnpm wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state
```

Wrangler

To copy flags from your remote app into the local store:

npmyarnpnpm

```
npx wrangler flagship flags pull <APP_ID>
```

```
yarn wrangler flagship flags pull <APP_ID>
```

```
pnpm wrangler flagship flags pull <APP_ID>
```

`pull` writes to the default local store in `.wrangler/state`. If your dev server keeps its data in a different directory (for example, `.cloudflare/state` with the Cloudflare Vite plugin 2.0), pass `--persist-to <DIRECTORY>` so that `pull` writes to the same place:

npmyarnpnpm

```
npx wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state
```

```
yarn wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state
```

```
pnpm wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state
```

`pull` also seeds the account tag used for [percentage rollout](https://developers.cloudflare.com/flagship/targeting/percentage-rollouts/) bucketing, so local buckets match the remote app. Flags that exist only in the local store are left untouched.

Flags are not pulled automatically, so local development works offline and never overwrites flags you changed locally.

### Manage the local store

To create or change flags without affecting the remote app, pass `--local` to supported flag commands. Flag commands default to the remote app.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf flagship apps flags create <APP_ID> \
	--key new-checkout \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[]' \
	--local

cf flagship apps flags list --app-id <APP_ID> --local
```

By default, `cf` stores [local data](https://developers.cloudflare.com/cf/projects/#local-resource-data) in `.cloudflare/state` next to `cloudflare.config.ts`. To share local flags with `wrangler dev` or the Cloudflare Vite plugin 1.x, pass `--persist-to .wrangler/state`.

Wrangler

```sh
npx wrangler flagship flags create <APP_ID> new-checkout --local
npx wrangler flagship flags list <APP_ID> --local
```

You cannot pass `--local` and `--remote` together.

For the full list of commands that support `--local`, refer to [Local flag store](https://developers.cloudflare.com/flagship/reference/cli-commands/#local-flag-store). You can also inspect and edit the local store in [Local Explorer](https://developers.cloudflare.com/workers/local-development/local-explorer/) (requires Wrangler v4.148.0 or `@cloudflare/vite-plugin` v1.63.0 and later).

### Use the remote app instead

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To evaluate against the remote app during local development, set `dev: { remote: true }` on the binding:

Wrangler

To evaluate against the remote app during local development, set `remote` to `true` on the binding:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "my-worker",
	// Set this to today's date
	compatibilityDate: "2026-12-08",
	entrypoint,
	env: {
		FLAGS: bindings.flagship({
			id: "<APP_ID>",
			dev: { remote: true },
		}),
	},
},
});
```

Wrangler

```jsonc
{
	"flagship": [
		{
			"binding": "FLAGS",
			"app_id": "<APP_ID>",
			"remote": true,
		},
	],
}
```

```toml
[[flagship]]
binding = "FLAGS"
app_id = "<APP_ID>"
remote = true
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/flagship/configuration/#page","headline":"Configuration","description":"Add and configure a Flagship binding in your Worker configuration file to evaluate feature flags in a Worker.","url":"https://developers.cloudflare.com/flagship/configuration/","inLanguage":"en","image":"https://developers.cloudflare.com/flagship/configuration/og.png?v=ef67fa3a4f19afc7","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
