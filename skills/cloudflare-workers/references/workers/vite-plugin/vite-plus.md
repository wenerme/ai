---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use Vite+ with the Cloudflare Vite plugin for new Workers and Vite-based apps, or adopt it in an existing project.
title: Vite+ on Workers
image: https://developers.cloudflare.com/workers/vite-plugin/vite-plus/og.png?v=af5312e997b31f2b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Vite+ on Workers

[Vite+ ↗︎](https://viteplus.dev/) combines Vite with formatting, linting, type checking, and testing. Use Vite+ with the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) for new Workers and supported Vite-based apps.

The plugin runs your Worker code in the Workers runtime during development. Vite+ provides the project toolchain through the `vp` command.

## Start a new project

To create a standalone Worker with `cf init`, follow [Deploy your first Worker](https://developers.cloudflare.com/cf/get-started/first-worker/). Use the generated Vite+ scripts for checks, formatting, and tests alongside `cf dev`, `cf build`, and `cf deploy`.

For a framework application, start with the appropriate [framework guide](https://developers.cloudflare.com/workers/framework-guides/). Preserve framework-specific build steps when adopting Vite+.

## Lint a Worker with Oxlint

After a Worker returns a response, the runtime can cancel work started by a [floating promise](https://developers.cloudflare.com/workers/best-practices/#always-await-or-waituntil-your-promises). To catch floating promises before deployment, use [`@cloudflare/oxlint-config` ↗︎](https://github.com/cloudflare/oxlint-config#vite), a preset designed for Workers projects.

This integration requires Vite+ 1.7.0 or later. Check the `vite-plus` version in `package.json` first. If your project already has a linter, you can keep it and enable `no-floating-promises` instead.

1. Install the preset as a development dependency. Vite+ includes Oxlint.npmyarnpnpmbun

   ```
   npm i -D @cloudflare/oxlint-config
   ```

   ```
   yarn add -D @cloudflare/oxlint-config
   ```

   ```
   pnpm add -D @cloudflare/oxlint-config
   ```

   ```
   bun add -d @cloudflare/oxlint-config
   ```

2. In the root `vite.config.ts`, extend the preset under `lint`. Keep your existing plugins and other project settings.
3. Run `vp lint` from the project root:npmyarnpnpm

   ```
   npx vp lint
   ```

   ```
   yarn vp lint
   ```

   ```
   pnpm vp lint
   ```

This example allows the Worker entrypoint namespace import only in `cloudflare.config.ts`. It also allows `console.log`, `console.warn`, and `console.error` for [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) in `src/`.

*vite.config.jsjs*

```js
import preset from "@cloudflare/oxlint-config/vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
	plugins: [cloudflare()],
	fmt: { useTabs: true },
	lint: {
		extends: [preset],
		env: preset.env,
		ignorePatterns: preset.ignorePatterns,
		overrides: [
			{
				files: ["cloudflare.config.ts"],
				rules: { "import/no-namespace": "off" },
			},
			{
				files: ["src/**/*.{js,ts}"],
				rules: {
					"no-console": ["error", { allow: ["log", "warn", "error"] }],
				},
			},
		],
	},
});
```

*vite.config.tsts*

```ts
import preset from "@cloudflare/oxlint-config/vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite-plus";

export default defineConfig({
	plugins: [cloudflare()],
	fmt: { useTabs: true },
	lint: {
		extends: [preset],
		env: preset.env,
		ignorePatterns: preset.ignorePatterns,
		overrides: [
			{
				files: ["cloudflare.config.ts"],
				rules: { "import/no-namespace": "off" },
			},
			{
				files: ["src/**/*.{js,ts}"],
				rules: {
					"no-console": ["error", { allow: ["log", "warn", "error"] }],
				},
			},
		],
	},
});
```

## Adopt Vite+ in an existing project

Follow the [Vite+ migration guide ↗︎](https://viteplus.dev/guide/migrate) for requirements and migration steps. If your project does not yet use the Cloudflare Vite plugin, follow the [plugin setup guide](https://developers.cloudflare.com/workers/vite-plugin/get-started/).

Keep the Vite alias and Vitest override aligned with your Vite+ release. Use `defineConfig` from `vite-plus` in your Vite configuration.

Keep your framework scripts and Cloudflare deployment command. Adopting Vite+ does not require changing your Cloudflare configuration format. Preserve existing toolchains during unrelated changes.

To run the project's `build` script, use `vp run build`. The `vp build` command runs Vite without additional steps from that script.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/vite-plugin/vite-plus/#page","headline":"Vite+ on Workers","description":"Use Vite+ with the Cloudflare Vite plugin for new Workers and Vite-based apps, or adopt it in an existing project.","url":"https://developers.cloudflare.com/workers/vite-plugin/vite-plus/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/vite-plugin/vite-plus/og.png?v=af5312e997b31f2b","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
