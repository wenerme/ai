---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use Prisma ORM with Hyperdrive to query PostgreSQL databases from Cloudflare Workers.
title: Prisma ORM
image: https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-drivers-and-libraries/prisma-orm/og.png?v=6066711e8b3d20c1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/hyperdrive/llms.txt
> Use this file to discover all available pages before exploring further.

# Prisma ORM

[Prisma ORM ↗︎](https://www.prisma.io/docs/orm) is a Node.js and TypeScript ORM with a focus on type safety and developer experience. This example demonstrates how to use Prisma ORM with PostgreSQL via Cloudflare Hyperdrive in a Workers application.

## Prerequisites

- A Cloudflare account with Workers access
- A PostgreSQL database (such as [Prisma Postgres ↗︎](https://www.prisma.io/postgres))
- A [Hyperdrive configuration to your PostgreSQL database](https://developers.cloudflare.com/hyperdrive/get-started/#3-connect-hyperdrive-to-a-database)
- An existing [Worker project](https://developers.cloudflare.com/workers/get-started/guide/)

## 1. Install Prisma ORM

Initialize Prisma ORM in your Worker project:

npmyarnpnpm

```
npx prisma@latest orm init --yes --target postgres --authoring psl --write-env
```

```
yarn dlx prisma@latest orm init --yes --target postgres --authoring psl --write-env
```

```
pnpx prisma@latest orm init --yes --target postgres --authoring psl --write-env
```

The command installs `@prisma/orm-postgres`, which includes the `pg` driver, and the Prisma CLI. It also creates `src/prisma/contract.prisma` for your data model, `prisma.config.ts`, which reads `DATABASE_URL` from `.env`, and a `.env` file with a placeholder `DATABASE_URL`.

Add the required Node.js compatibility flag and Hyperdrive binding to your Worker configuration file:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "hyperdrive-example",
	entrypoint,
	// Dates on or after 2026-08-04 enable nodejs_compat by default
	// Set this to today's date
	compatibilityDate: "2026-12-08",
	env: {
		HYPERDRIVE: bindings.hyperdrive({
			id: "<YOUR_HYPERDRIVE_ID>",
		}),
	},
},
});
```

Wrangler

```jsonc
{
	// required for database drivers to function
	"compatibility_flags": [
		"nodejs_compat"
	],
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"hyperdrive": [
		{
			"binding": "HYPERDRIVE",
			"id": "<YOUR_HYPERDRIVE_ID>"
		}
	]
}
```

```toml
compatibility_flags = [ "nodejs_compat" ]
# Set this to today's date
compatibility_date = "2026-12-08"

[[hyperdrive]]
binding = "HYPERDRIVE"
id = "<YOUR_HYPERDRIVE_ID>"
```

## 2. Configure Prisma ORM

### 2.1. Define a data model

Define your data model in the `src/prisma/contract.prisma` file:

*src/prisma/contract.prismaprisma*

```prisma
// use prisma-8

model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  createdAt DateTime @default(now()) @onCreate(now())
}
```

### 2.2. Set up environment variables

Replace the placeholder `DATABASE_URL` in the `.env` file with your database connection string. The Prisma CLI uses it to create and update tables, connecting to the database directly rather than through Hyperdrive:

*.envtxt*

```txt
DATABASE_URL="postgres://user:password@host:port/database"
```

### 2.3. Emit the contract and create the tables

Emit the contract files that the Worker imports, then create the tables in your database:

```sh
npx prisma contract emit
npx prisma db init
```

`contract emit` writes `src/prisma/contract.json` and `src/prisma/contract.d.ts` next to your contract. Run it again whenever you change the model, followed by `npx prisma db update` to apply the change to the database.

## 3. Connect Prisma ORM to Hyperdrive

Use your Hyperdrive configuration when using Prisma ORM. Update your `src/index.ts` file:

*src/index.jsjs*

```js
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";

import contractJson from "./prisma/contract.json" with { type: "json" };

const contract = contractFromJson(contractJson);

export default {
	async fetch(request, env, ctx) {
		// Create a Prisma ORM client with the Hyperdrive connection string
		const db = postgres({ contract, url: env.HYPERDRIVE.connectionString });

		try {
			// Sample query to create and fetch users
			const user = await db.orm.public.User.create({
				name: "John Doe",
				email: `john.doe.${Date.now()}@example.com`,
			});

			const allUsers = await db.orm.public.User.all();

			return Response.json({
				newUser: user,
				allUsers: allUsers,
			});
		} finally {
			// Close the connection after the response is sent
			ctx.waitUntil(db.close());
		}
	},
};
```

*src/index.tsts*

```ts
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./prisma/contract.d";
import contractJson from "./prisma/contract.json" with { type: "json" };

const contract = contractFromJson<Contract>(contractJson);

export default {
	async fetch(request, env, ctx): Promise<Response> {
		// Create a Prisma ORM client with the Hyperdrive connection string
		const db = postgres({ contract, url: env.HYPERDRIVE.connectionString });

		try {
			// Sample query to create and fetch users
			const user = await db.orm.public.User.create({
				name: "John Doe",
				email: `john.doe.${Date.now()}@example.com`,
			});

			const allUsers = await db.orm.public.User.all();

			return Response.json({
				newUser: user,
				allUsers: allUsers,
			});
		} finally {
			// Close the connection after the response is sent
			ctx.waitUntil(db.close());
		}
	},
} satisfies ExportedHandler<Env>;
```

Generate types so that `Env` includes the `HYPERDRIVE` binding:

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

Note

The client is created inside `fetch` with the Hyperdrive connection string and closed after the response with `ctx.waitUntil(db.close())`. Workers do not allow a socket opened during one request to be reused by another, so do not share a module-level client across requests. Hyperdrive pools the connections at the network level, so no Prisma-specific pooling is needed.

To run the Worker locally, configure a [local connection string](https://developers.cloudflare.com/hyperdrive/configuration/local-development/) (`dev.connectionString` in `cloudflare.config.ts` or `localConnectionString` in your Wrangler configuration file) so that the Worker connects directly to your database.

## 4. Deploy your Worker

Deploy your Worker:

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

## Next steps

- Learn more about [How Hyperdrive Works](https://developers.cloudflare.com/hyperdrive/concepts/how-hyperdrive-works/).
- Refer to the [troubleshooting guide](https://developers.cloudflare.com/hyperdrive/observability/troubleshooting/) to debug common issues.
- Understand more about other [storage options](https://developers.cloudflare.com/workers/platform/storage-options/) available to Cloudflare Workers.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-drivers-and-libraries/prisma-orm/#page","headline":"Prisma ORM","description":"Use Prisma ORM with Hyperdrive to query PostgreSQL databases from Cloudflare Workers.","url":"https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-drivers-and-libraries/prisma-orm/","inLanguage":"en","image":"https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-drivers-and-libraries/prisma-orm/og.png?v=6066711e8b3d20c1","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
