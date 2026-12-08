---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure a browser binding, local development, and deployment for Browser Run Workers using the Cloudflare CLI (cf) or Wrangler.
title: Configuration
image: https://developers.cloudflare.com/browser-run/reference/configuration/og.png?v=d38533f739b3ec3f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# Configuration

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) or [Wrangler](https://developers.cloudflare.com/workers/wrangler/) to configure, test locally, and deploy projects that use the Workers Browser Run API.

## Install

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To install `cf`, refer to [Get started with cf](https://developers.cloudflare.com/cf/get-started/).

Wrangler

To install Wrangler, refer to [Install and update Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/).

## Bindings

[Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/) allow your Workers to interact with resources on the Cloudflare developer platform. A browser binding provides your Worker with an authenticated endpoint to interact with a dedicated Chromium browser instance.

To deploy a Browser Run Worker, declare a [browser binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/) in your Worker configuration file.

Note

For compatibility dates of `2026-08-04` or later, Workers enables both `nodejs_compat` and `nodejs_compat_v2` by default. These flags are not used for these compatibility dates. Existing projects do not need to remove them when updating their compatibility date. For earlier dates, add `nodejs_compat` to your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) to opt in. For instructions to turn off Node.js compatibility, refer to the [Node.js compatibility flag](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#nodejs-compatibility-flag).

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "browser-rendering",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	compatibilityFlags: ["nodejs_compat"],
  	workersDev: true,
  	env: {
  		MYBROWSER: bindings.browser(),
  	},
  },
});
```

Wrangler

```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	// Top-level configuration
	"name": "browser-rendering",
	"main": "src/index.ts",
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"upload_source_maps": true,
	"workers_dev": true,
	"compatibility_flags": ["nodejs_compat"],
	"browser": {
		"binding": "MYBROWSER",
	},
}
```

```toml
"$schema" = "./node_modules/wrangler/config-schema.json"
name = "browser-rendering"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-08"
upload_source_maps = true
workers_dev = true
compatibility_flags = [ "nodejs_compat" ]

[browser]
binding = "MYBROWSER"
```

After the binding is declared, access the DevTools endpoint using `env.MYBROWSER` in your Worker code:

```ts
const browser = await puppeteer.launch(env.MYBROWSER);
```

Browser bindings also provide typed methods for [session management, outbound Worker routing, and DevTools operations](https://developers.cloudflare.com/browser-run/reference/browser-binding-api/).

Quick Actions compatibility

The browser binding's `.quickAction()` method requires a compatibility date of `2026-03-24` or later (`compatibilityDate` in `cloudflare.config.ts`, or `compatibility_date` in Wrangler configuration).

## Local development

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To test a Worker locally, run `cf dev`. Local development runs Puppeteer, Playwright, CDP, and `.quickAction()` calls against Chrome on your machine.

Wrangler

To test a Worker locally, run `npx wrangler dev`. Wrangler runs Puppeteer, Playwright, CDP, and `.quickAction()` calls against Chrome on your machine.

### Remote mode

[Workers AI](https://developers.cloudflare.com/workers-ai/) is not available locally, so the `json` Quick Action returns placeholder data shaped like `response_format.json_schema`. The [Kitesurf](https://developers.cloudflare.com/browser-run/kitesurf/) browser is not available locally either. To get real `json` results or use Kitesurf during local development, connect the browser binding to Cloudflare's managed Browser Run service:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "browser-rendering",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	env: {
  		MYBROWSER: bindings.browser({ dev: { remote: true } }),
  	},
  },
});
```

Wrangler

```jsonc
{
	"name": "browser-rendering",
	"main": "src/index.ts",
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"browser": {
		"binding": "MYBROWSER",
		"remote": true
	}
}
```

```toml
name = "browser-rendering"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-08"

[browser]
binding = "MYBROWSER"
remote = true
```

For details, refer to [Test Quick Actions locally](https://developers.cloudflare.com/browser-run/quick-actions/#test-quick-actions-locally).

### Headful mode (experimental)

By default, local development runs Chrome in headless mode. To launch Chrome in visible (headful) mode for debugging, set the `X_BROWSER_HEADFUL` environment variable:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
X_BROWSER_HEADFUL=true cf dev
```

Wrangler

```sh
X_BROWSER_HEADFUL=true npx wrangler dev
```

This opens a browser window on screen so you can watch navigations, interactions, and rendering in real time. Headful mode is for local development only and does not affect deployed Workers. This feature is experimental and may change without notice.

Note

When using [`@cloudflare/playwright`](https://developers.cloudflare.com/browser-run/playwright/), two Chrome windows may appear. This is expected behavior due to how Playwright handles browser contexts via CDP.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/reference/configuration/#page","headline":"Configuration","description":"Configure a browser binding, local development, and deployment for Browser Run Workers using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/browser-run/reference/configuration/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/reference/configuration/og.png?v=d38533f739b3ec3f","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
