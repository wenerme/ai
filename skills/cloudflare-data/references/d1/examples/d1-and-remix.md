---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Query your D1 database from a Remix application.
title: Query D1 from Remix
image: https://developers.cloudflare.com/d1/examples/d1-and-remix/og.png?v=a5309d5e3d74dccb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/d1/llms.txt
> Use this file to discover all available pages before exploring further.

# Query D1 from Remix

Query your D1 database from a Remix application.

Note

Remix is no longer recommended for new projects. For new applications, use [React Router](https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/) on Cloudflare Workers instead. If you have an existing Remix application, consider [migrating to React Router ↗︎](https://reactrouter.com/upgrading/remix).

React Router is the successor to Remix v2. It is a full-stack web framework that operates on both client and server. You can query your D1 database(s) from React Router using a [`loader` ↗︎](https://reactrouter.com/start/framework/data-loading) function, and render the result in your route component with the `loaderData` prop.

To set up a React Router site on Cloudflare Workers that can query D1:

1. **Create a React Router project by following the [React Router Workers guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/)**:npmyarnpnpm

   ```
   npm create cloudflare@latest -- my-react-router-app --framework=react-router
   ```

   ```
   yarn create cloudflare my-react-router-app --framework=react-router
   ```

   ```
   pnpm create cloudflare@latest my-react-router-app --framework=react-router
   ```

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

The following example shows you how to define a React Router `loader` that queries a D1 database.

- Bindings are available on the `env` object imported from `cloudflare:workers`.
- If you configured a [D1 binding](https://developers.cloudflare.com/workers/wrangler/configuration/#d1-databases) named `DB`, you access [D1 Workers Binding API](https://developers.cloudflare.com/d1/worker-api/prepared-statements/) methods via `env.DB`.

*app/routes/home.tsxtsx*

```tsx
import { env } from "cloudflare:workers";
import { data } from "react-router";

import type { Route } from "./+types/home";

export async function loader() {
	try {
		const { results } = await env.DB.prepare(
			"SELECT * FROM users LIMIT 5",
		).run();
		return { results };
	} catch (error) {
		return data({ error: "Failed to fetch users" }, { status: 500 });
	}
}

export default function Home({ loaderData }: Route.ComponentProps) {
	return (
		<div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
			<h1>Welcome to React Router</h1>
			<div>
				A value from D1:
				<pre>{JSON.stringify(loaderData)}</pre>
			</div>
		</div>
	);
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/d1/examples/d1-and-remix/#page","headline":"Query D1 from Remix","description":"Query your D1 database from a Remix application.","url":"https://developers.cloudflare.com/d1/examples/d1-and-remix/","inLanguage":"en","image":"https://developers.cloudflare.com/d1/examples/d1-and-remix/og.png?v=a5309d5e3d74dccb","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Remix"]}
```
