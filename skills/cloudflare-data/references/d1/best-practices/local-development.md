---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run D1 locally with the Cloudflare CLI (cf) or Wrangler to test your Worker and database before deploying to production.
title: Local development
image: https://developers.cloudflare.com/d1/best-practices/local-development/og.png?v=a808926ac9513ee7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/d1/llms.txt
> Use this file to discover all available pages before exploring further.

# Local development

D1 supports local development, running an emulated local D1 database powered by the same SQLite engine that D1 runs in production so that you can test your Worker and D1 queries before deploying to production.

## Start a local development session

Note

If you are new to D1 or Cloudflare Workers, refer to the [D1 Getting started guide](https://developers.cloudflare.com/d1/get-started/) to install the CLI and deploy your first database.

Local development sessions create a standalone, local-only environment that mirrors the production environment D1 runs in so that you can test your Worker and D1 queries before deploying to production.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Declare your D1 binding in [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) using `bindings.d1()`:

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "my-worker",
		entrypoint,
		compatibilityDate: "<COMPATIBILITY_DATE>",
		env: {
			DB: bindings.d1({
				name: "test-db",
			}),
		},
	},
});
```

Start a local development session:

```sh
cf dev
```

`cf dev` starts your project's local development server and prints its local URL (by default `http://localhost:5173/` in Vite projects).

Remote bindings

`cf dev` separates local and remote (production) data by default. To connect a local development session to your remote D1 database instead, set `dev: { remote: true }` on the binding. Any changes you make when running against a remote database cannot be undone. For more information, refer to [Remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings).

Because `cloudflare.config.ts` is TypeScript, you can also enable remote access conditionally using [config mode](https://developers.cloudflare.com/cf/projects/cloudflare-config/#evaluate-configuration) (for example, running `cf dev --mode staging`):

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ mode }) => ({
	worker: {
		name: "my-worker",
		entrypoint,
		compatibilityDate: "<COMPATIBILITY_DATE>",
		env: {
			DB: bindings.d1({
				name: "test-db",
				// Set to `true` directly, or toggle conditionally by mode:
				dev: { remote: mode === "staging" },
			}),
		},
	},
}));
```

For more information on configuring a local development session, refer to [Start development](https://developers.cloudflare.com/cf/projects/#start-development).

### Run local queries and migrations

`cf d1` commands operate on your remote Cloudflare database by default. Pass `--local` to run queries or migrations against your local development state instead.

To run SQL statements or a `.sql` file locally, use `cf d1 raw --local` (`cf d1 query` targets the remote Cloudflare API only):

```sh
cf d1 raw <DATABASE_ID> --sql "CREATE TABLE IF NOT EXISTS users (user_id INTEGER PRIMARY KEY, email_address TEXT);" --local
```

```sh
cf d1 raw <DATABASE_ID> --sql="$(cat schema.sql)" --local
```

To apply [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) to your local database:

```sh
cf d1 migrations apply <DATABASE_ID> --local
```

Wrangler

An existing [D1 binding](https://developers.cloudflare.com/workers/wrangler/configuration/#d1-databases) of `DB` is available to your Worker when running locally.

Start a local development session:

```sh
wrangler dev
```

```sh
------------------
wrangler dev now uses local mode by default, powered by 🔥 Miniflare and 👷 workerd.
To run an edge preview session for your Worker, use wrangler dev --remote
Your worker has access to the following bindings:
- D1 Databases:
	- DB: test-db (c020574a-5623-407b-be0c-cd192bab9545)
⎔ Starting local server...

[mf:inf] Ready on http://127.0.0.1:8787/
[b] open a browser, [d] open Devtools, [l] turn off local mode, [c] clear console, [x] to exit
```

In this example, the Worker has access to local-only D1 database. The corresponding D1 binding in your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) would resemble the following:

```jsonc
{
	"d1_databases": [
		{
			"binding": "DB",
			"database_name": "test-db",
			"database_id": "c020574a-5623-407b-be0c-cd192bab9545"
		}
	]
}
```

```toml
[[d1_databases]]
binding = "DB"
database_name = "test-db"
database_id = "c020574a-5623-407b-be0c-cd192bab9545"
```

Remote bindings

`wrangler dev` separates local and production (remote) data. A local session does not have access to your production data by default. To access your production (remote) database, set `"remote": true` in the D1 binding configuration. For more information, refer to [Remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings). Any changes you make when running against a remote database cannot be undone.

For more information on configuring a local development session, refer to [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev).

## Persist data

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Local D1 data persists across runs of `cf dev` in `.cloudflare/state` next to `cloudflare.config.ts` by default. If your local development or tests expect an empty database, include `DROP TABLE IF EXISTS <table_name>` before `CREATE TABLE`.

To target a different local state directory from `cf d1` commands, pass `--persist-to <DIR>`:

```sh
cf d1 migrations apply <DATABASE_ID> --local --persist-to ./tmp-state
```

Wrangler

Note

By default, data is persisted across each run of `wrangler dev`. If your local development and testing requires or assumes an empty database, you should start with a `DROP TABLE <tablename>` statement to delete existing tables before using `CREATE TABLE` to re-create them.

Use `wrangler dev --persist-to=/path/to/file` to persist data to a specific location. This can be useful when working in a team (allowing you to share) the same copy, when deploying via CI/CD (to ensure the same starting state), or as a way to keep data when migrating across machines.

## Develop locally with Pages

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

With `cf`, build full-stack and static-asset applications on [Cloudflare Workers with Static Assets](https://developers.cloudflare.com/workers/static-assets/) rather than Cloudflare Pages. Everything you can build on Cloudflare Pages is supported on Workers, with full local development support for D1 via `bindings.d1()` in `cloudflare.config.ts` and `cf dev`. To move an existing Pages project to Workers, refer to [Migrate from Pages to Workers](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/).

If you maintain an existing Cloudflare Pages project, switch to the **Wrangler** tab for `wrangler pages dev` instructions.

Wrangler

You can only develop against a *local* D1 database when using [Cloudflare Pages](https://developers.cloudflare.com/pages/) by creating a minimal [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) in the root of your Pages project. This can be useful when creating schemas, seeding data, or otherwise managing a D1 database directly, without adding to your application logic.

Local development for remote databases

It is currently not possible to develop against a *remote* D1 database when using [Cloudflare Pages](https://developers.cloudflare.com/pages/).

Your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) should resemble the following:

```jsonc
{
	// If you are only using Pages + D1, you only need the below in your Wrangler config file to interact with D1 locally.
	"d1_databases": [
		{
			"binding": "DB", // Should match preview_database_id
			"database_name": "YOUR_DATABASE_NAME",
			"database_id": "the-id-of-your-D1-database-goes-here", // wrangler d1 info YOUR_DATABASE_NAME
			"preview_database_id": "DB" // Required for Pages local development
		}
	]
}
```

```toml
[[d1_databases]]
binding = "DB"
database_name = "YOUR_DATABASE_NAME"
database_id = "the-id-of-your-D1-database-goes-here"
preview_database_id = "DB"
```

You can then execute queries and/or run migrations against a local database as part of your local development process by passing the `--local` flag to Wrangler:

```bash
wrangler d1 execute YOUR_DATABASE_NAME \
  --local --command "CREATE TABLE IF NOT EXISTS users ( user_id INTEGER PRIMARY KEY, email_address TEXT, created_at INTEGER, deleted INTEGER, settings TEXT);"
```

The preceding command executes queries against the **local-only** version of your D1 database.

## Test programmatically

### Miniflare

[Miniflare ↗︎](https://miniflare.dev/) allows you to simulate Workers and resources like D1 using the same underlying runtime and code used in production.

You can use Miniflare's [support for D1 ↗︎](https://miniflare.dev/storage/d1) to create D1 databases you can use for testing:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	env: {
  		DB: bindings.d1({
  			id: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  			name: "test-db",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"d1_databases": [
		{
			"binding": "DB",
			"database_name": "test-db",
			"database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
		}
	]
}
```

```toml
# Set this to today's date
compatibility_date = "2026-12-08"

[[d1_databases]]
binding = "DB"
database_name = "test-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

```js
const mf = new Miniflare({
	d1Databases: {
		DB: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
	},
});
```

You can then use the `getD1Database()` method to retrieve the simulated database and run queries against it as if it were your real production D1 database:

```js
const db = await mf.getD1Database("DB");

const stmt = db.prepare("SELECT name, age FROM users LIMIT 3");
const { results } = await stmt.run();

console.log(results);
```

### Test server

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use the [`@cloudflare/test-server`](https://developers.cloudflare.com/workers/testing/test-server/) package (`createTestServer()`) to run integration tests against your Worker and a local D1 database from any Node.js test runner such as Vitest.

Install `@cloudflare/test-server` as a development dependency:

npmyarnpnpmbun

```
npm i -D @cloudflare/test-server
```

```
yarn add -D @cloudflare/test-server
```

```
pnpm add -D @cloudflare/test-server
```

```
bun add -d @cloudflare/test-server
```

Because the test server runs your project's Build Output rather than its source files, run `cf build` before running your tests (for example, `"test": "cf build && vitest run"` in `package.json`).

Call `worker.applyD1Migrations("DB")` after starting or resetting storage to apply [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) from `./migrations` by default (pass `{ dir, pattern, table }` to customize the location or table), then seed test rows through `worker.getEnv()` and send requests with `server.fetch()`:

*test/index.test.jsjs*

```js
import { createTestServer } from "@cloudflare/test-server";
import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	describe,
	expect,
	test,
} from "vitest";

const server = createTestServer({
	workers: [{ projectDir: "./" }],
});

const worker = server.getWorker();

describe("Test D1 Worker endpoint", () => {
	beforeAll(async () => {
		await server.listen();
	});

	beforeEach(async () => {
		await worker.applyD1Migrations("DB");
		const env = await worker.getEnv();
		await env.DB.prepare(
			"INSERT INTO users (user_id, email) VALUES (?, ?), (?, ?)",
		)
			.bind(1234, "foo@example.com", 6789, "bar@example.com")
			.run();
	});

	afterEach(async () => {
		await server.reset();
	});

	afterAll(async () => {
		await server.close();
	});

	test("returns an array of users", async () => {
		const resp = await server.fetch("/api/users/?limit=2");
		expect(resp.status).toBe(200);
		expect(await resp.json()).toEqual({
			results: [
				{ user_id: 1234, email: "foo@example.com" },
				{ user_id: 6789, email: "bar@example.com" },
			],
		});
	});
});
```

*test/index.test.tsts*

```ts
import { createTestServer } from "@cloudflare/test-server";
import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	describe,
	expect,
	test,
} from "vitest";

const server = createTestServer({
	workers: [{ projectDir: "./" }],
});

const worker = server.getWorker<typeof import("../cloudflare.config.ts")>();

describe("Test D1 Worker endpoint", () => {
	beforeAll(async () => {
		await server.listen();
	});

	beforeEach(async () => {
		await worker.applyD1Migrations("DB");
		const env = await worker.getEnv();
		await env.DB.prepare(
			"INSERT INTO users (user_id, email) VALUES (?, ?), (?, ?)",
		)
			.bind(1234, "foo@example.com", 6789, "bar@example.com")
			.run();
	});

	afterEach(async () => {
		await server.reset();
	});

	afterAll(async () => {
		await server.close();
	});

	test("returns an array of users", async () => {
		const resp = await server.fetch("/api/users/?limit=2");
		expect(resp.status).toBe(200);
		expect(await resp.json()).toEqual({
			results: [
				{ user_id: 1234, email: "foo@example.com" },
				{ user_id: 6789, email: "bar@example.com" },
			],
		});
	});
});
```

For more information on configuring the test server, applying migrations, and preparing test state, refer to the [test server documentation](https://developers.cloudflare.com/workers/testing/test-server/) and [Prepare test state](https://developers.cloudflare.com/workers/testing/test-server/prepare-test-state/#apply-d1-migrations).

Wrangler

Use Wrangler's [test server](https://developers.cloudflare.com/workers/testing/test-server/) (`createTestHarness()`) to run integration tests against your Worker and a local D1 database from any Node.js test runner such as Vitest.

Call `worker.applyD1Migrations("DB")` after starting or resetting storage to apply [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) automatically from your configured `migrations_dir` (or `./migrations` by default), then seed test rows through `worker.getEnv()` and send requests with `server.fetch()`:

*test/index.test.jsjs*

```js
import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	describe,
	expect,
	test,
} from "vitest";
import { createTestHarness } from "wrangler";

const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc" }],
});

const worker = server.getWorker();

describe("Test D1 Worker endpoint", () => {
	beforeAll(async () => {
		await server.listen();
	});

	beforeEach(async () => {
		await worker.applyD1Migrations("DB");
		const env = await worker.getEnv();
		await env.DB.prepare(
			"INSERT INTO users (user_id, email) VALUES (?, ?), (?, ?)",
		)
			.bind(1234, "foo@example.com", 6789, "bar@example.com")
			.run();
	});

	afterEach(async () => {
		await server.reset();
	});

	afterAll(async () => {
		await server.close();
	});

	test("returns an array of users", async () => {
		const resp = await server.fetch("/api/users/?limit=2");
		expect(resp.status).toBe(200);
		expect(await resp.json()).toEqual({
			results: [
				{ user_id: 1234, email: "foo@example.com" },
				{ user_id: 6789, email: "bar@example.com" },
			],
		});
	});
});
```

*test/index.test.tsts*

```ts
import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	describe,
	expect,
	test,
} from "vitest";
import { createTestHarness } from "wrangler";

const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc" }],
});

const worker = server.getWorker<Env>();

describe("Test D1 Worker endpoint", () => {
	beforeAll(async () => {
		await server.listen();
	});

	beforeEach(async () => {
		await worker.applyD1Migrations("DB");
		const env = await worker.getEnv();
		await env.DB.prepare(
			"INSERT INTO users (user_id, email) VALUES (?, ?), (?, ?)",
		)
			.bind(1234, "foo@example.com", 6789, "bar@example.com")
			.run();
	});

	afterEach(async () => {
		await server.reset();
	});

	afterAll(async () => {
		await server.close();
	});

	test("returns an array of users", async () => {
		const resp = await server.fetch("/api/users/?limit=2");
		expect(resp.status).toBe(200);
		expect(await resp.json()).toEqual({
			results: [
				{ user_id: 1234, email: "foo@example.com" },
				{ user_id: 6789, email: "bar@example.com" },
			],
		});
	});
});
```

For more information on configuring the test server, applying migrations, and preparing test state, refer to the [test server documentation](https://developers.cloudflare.com/workers/testing/test-server/) and [Prepare test state](https://developers.cloudflare.com/workers/testing/test-server/prepare-test-state/#apply-d1-migrations).

## Related resources

- Use [`cf dev`](https://developers.cloudflare.com/cf/projects/#start-development) or [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) to run your Worker and D1 locally and debug issues before deploying.
- For troubleshooting guidance, refer to [Debug D1](https://developers.cloudflare.com/d1/observability/debug-d1/).
- For log access, refer to [Workers Observability](https://developers.cloudflare.com/workers/observability/logs/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/d1/best-practices/local-development/#page","headline":"Local development","description":"Run D1 locally with the Cloudflare CLI (cf) or Wrangler to test your Worker and database before deploying to production.","url":"https://developers.cloudflare.com/d1/best-practices/local-development/","inLanguage":"en","image":"https://developers.cloudflare.com/d1/best-practices/local-development/og.png?v=a808926ac9513ee7","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
