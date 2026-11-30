---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Query a D1 database from a SvelteKit application.
title: Query D1 from SvelteKit
image: https://developers.cloudflare.com/d1/examples/d1-and-sveltekit/og.png?v=4f837b6235e895c5
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/d1/llms.txt
> Use this file to discover all available pages before exploring further.

# Query D1 from SvelteKit

Query a D1 database from a SvelteKit application.

[SvelteKit ↗︎](https://kit.svelte.dev/) is a full-stack framework that combines the Svelte front-end framework with Vite for server-side capabilities and rendering. You can query D1 from SvelteKit by configuring a [server endpoint ↗︎](https://kit.svelte.dev/docs/routing#server) with a binding to your D1 database(s).

To set up a SvelteKit site on Cloudflare Workers that can query D1:

1. **Create a SvelteKit project by following the [SvelteKit Workers guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/)**. The guide installs and configures Svelte's [Cloudflare adapter ↗︎](https://svelte.dev/docs/kit/adapter-cloudflare). To add the adapter to an existing SvelteKit project instead, run `npm i -D @sveltejs/adapter-cloudflare`.
2. Configure a [D1 database binding](https://developers.cloudflare.com/workers/wrangler/configuration/#d1-databases) in your Wrangler configuration file. `binding` is the name you use in your code, and `database_id` is the ID returned when you [create the database](https://developers.cloudflare.com/d1/get-started/):

   ```jsonc
   {
   	"d1_databases": [
   		{
   			"binding": "DB",
   			"database_name": "my-database",
   			"database_id": "<YOUR_DATABASE_ID>",
   		},
   	],
   }
   ```

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "my-database"
   database_id = "<YOUR_DATABASE_ID>"
   ```

3. Generate TypeScript types for your bindings so that `env.DB` is typed as a `D1Database`:npmyarnpnpm

   ```
   npm run cf-typegen
   ```

   ```
   yarn run cf-typegen
   ```

   ```
   pnpm run cf-typegen
   ```

4. Create a `schema.sql` file in your project root, then apply it to your local D1 database:

   *schema.sqlsql*



   ```sql
   DROP TABLE IF EXISTS users;
   CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
   INSERT INTO users (name) VALUES ('Alice'), ('Bob');
   ```

   npmyarnpnpm

   ```
   npx wrangler d1 execute my-database --local --file=./schema.sql
   ```

   ```
   yarn wrangler d1 execute my-database --local --file=./schema.sql
   ```

   ```
   pnpm wrangler d1 execute my-database --local --file=./schema.sql
   ```

5. Start the local development server. It reads the D1 binding from your Wrangler configuration file and uses the local database:npmyarnpnpm

   ```
   npm run dev
   ```

   ```
   yarn run dev
   ```

   ```
   pnpm run dev
   ```

The following example shows you how to create a server endpoint configured to query D1.

- Bindings are available on the `env` object imported from `cloudflare:workers`, via `env.BINDING_NAME`.
- With SvelteKit's [file-based routing ↗︎](https://kit.svelte.dev/docs/routing), the server endpoint defined in `src/routes/api/users/+server.ts` is available at `/api/users` within your SvelteKit app.

The example also shows how to apply the `@sveltejs/adapter-cloudflare` adapter in `vite.config.ts`.

*src/routes/api/users/+server.tsts*

```ts
import { env } from "cloudflare:workers";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async () => {
	try {
		const { results } = await env.DB.prepare(
			"SELECT * FROM users LIMIT 5",
		).run();
		return Response.json(results);
	} catch (error) {
		return Response.json(
			{ error: "Failed to fetch users" },
			{ status: 500 },
		);
	}
};
```

*vite.config.tsts*

```ts
import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
		}),
	],
});
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/d1/examples/d1-and-sveltekit/#page","headline":"Query D1 from SvelteKit","description":"Query a D1 database from a SvelteKit application.","url":"https://developers.cloudflare.com/d1/examples/d1-and-sveltekit/","inLanguage":"en","image":"https://developers.cloudflare.com/d1/examples/d1-and-sveltekit/og.png?v=4f837b6235e895c5","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SvelteKit","Svelte"]}
```
