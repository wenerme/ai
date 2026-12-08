---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Query a D1 database from React Server Components and Route Handlers in a vinext application on Cloudflare Workers.
title: Query D1 from vinext
image: https://developers.cloudflare.com/d1/examples/d1-and-vinext/og.png?v=93816aea4b6d7dac
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/d1/llms.txt
> Use this file to discover all available pages before exploring further.

# Query D1 from vinext

Query your D1 database from a vinext (Next.js) application on Cloudflare Workers.

[vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) runs Next.js applications on Vite and Cloudflare Workers. Because `@cloudflare/vite-plugin` runs the server environment inside the Workers runtime, you can import `env` directly from `cloudflare:workers` to query a D1 database from React Server Components, Route Handlers, and Server Actions — without `getPlatformProxy()` or a custom Worker entrypoint.

## 1. Create or initialize a vinext project

Create a new Cloudflare Workers-ready vinext application (select **Cloudflare** when prompted for the target platform, or pass `--platform cloudflare`):

npmyarnpnpm

```
npm create vinext-app@latest -- my-d1-app
```

```
yarn create vinext-app my-d1-app
```

```
pnpm create vinext-app@latest my-d1-app
```

Or add vinext to an existing Next.js project:

npmyarnpnpm

```
npx vinext init
```

```
yarn dlx vinext init
```

```
pnpx vinext init
```

Both commands configure `vite.config.ts` and `cloudflare.config.ts` for Cloudflare Workers and the Cloudflare CLI (`cf`).

## 2. Create and bind a D1 database

Create a D1 database (note the `uuid` returned in the JSON output):

```sh
cf d1 create --name my-db
```

Add the `DB` binding under `worker.env` in `cloudflare.config.ts`:

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
	worker: defineWorker({
		// ...existing worker configuration
		env: {
			// ...existing bindings
			DB: bindings.d1({
				id: "<DATABASE_ID>",
				name: "my-db",
			}),
		},
	}),
});
```

Note

`id` is optional in `bindings.d1()` if you prefer `cf deploy` to provision the database automatically. Provide `id` explicitly when targeting an existing database or running `cf d1` CLI commands against it.

Binding types are generated automatically in `.cloudflare/types` during development and builds. Make sure `.cloudflare/types` is included in `tsconfig.json`, and run `cf workers types` before running a standalone type-check.

## 3. Create a table and seed local data

Create a `users` table and insert a sample row in your local development database:

```sh
cf d1 raw <DATABASE_ID> --sql "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL); INSERT INTO users (name, email) VALUES ('Ada Lovelace', 'ada@example.com');" --local
```

Before deploying, apply your schema to your remote database using `cf d1 query <DATABASE_ID> --sql "..."` (without `--local`) or [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/).

## 4. Query D1 from your application

Import `env` from `cloudflare:workers` and call the [D1 Workers Binding API](https://developers.cloudflare.com/d1/worker-api/prepared-statements/) directly from a React Server Component or a Route Handler:

*app/page.tsxtsx*

```tsx
import { env } from "cloudflare:workers";

interface User {
	id: number;
	name: string;
	email: string;
}

export default async function UsersPage() {
	const { results } = await env.DB.prepare(
		"SELECT id, name, email FROM users LIMIT 10",
	).all<User>();

	return (
		<main>
			<h1>Users</h1>
			<ul>
				{results.map((user) => (
					<li key={user.id}>
						{user.name} ({user.email})
					</li>
				))}
			</ul>
		</main>
	);
}
```

*app/api/users/route.tsts*

```ts
import { env } from "cloudflare:workers";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const { results } = await env.DB.prepare(
			"SELECT id, name, email FROM users LIMIT 10",
		).all();
		return NextResponse.json({ users: results });
	} catch {
		return NextResponse.json(
			{ error: "Failed to fetch users" },
			{ status: 500 },
		);
	}
}

export async function POST(request: Request) {
	const { name, email } = (await request.json()) as {
		name: string;
		email: string;
	};

	const result = await env.DB.prepare(
		"INSERT INTO users (name, email) VALUES (?, ?)",
	)
		.bind(name, email)
		.run();

	return NextResponse.json(
		{ id: result.meta.last_row_id, name, email },
		{ status: 201 },
	);
}
```

## 5. Develop and deploy

Start the local development server (use `dev:vinext` if you added vinext to an existing Next.js project):

npmyarnpnpm

```
npm run dev
```

```
yarn run dev
```

```
pnpm run dev
```

Deploy your application to Cloudflare Workers:

npmyarnpnpm

```
npx @vinext/cloudflare deploy
```

```
yarn dlx @vinext/cloudflare deploy
```

```
pnpx @vinext/cloudflare deploy
```

## Related resources

- [Next.js with vinext on Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- [D1 Workers Binding API](https://developers.cloudflare.com/d1/worker-api/prepared-statements/)
- [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/d1/examples/d1-and-vinext/#page","headline":"Query D1 from vinext","description":"Query a D1 database from React Server Components and Route Handlers in a vinext application on Cloudflare Workers.","url":"https://developers.cloudflare.com/d1/examples/d1-and-vinext/","inLanguage":"en","image":"https://developers.cloudflare.com/d1/examples/d1-and-vinext/og.png?v=93816aea4b6d7dac","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["vinext","Next.js"]}
```
