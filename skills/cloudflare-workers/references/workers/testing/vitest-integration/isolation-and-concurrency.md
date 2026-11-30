---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review how the Workers Vitest integration runs your tests, how it isolates tests from each other, and how it imports modules.
title: Isolation and concurrency
image: https://developers.cloudflare.com/workers/testing/vitest-integration/isolation-and-concurrency/og.png?v=e509d8f8e46fe001
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Isolation and concurrency

Review how the Workers Vitest integration runs tests and imports modules. By default, it isolates local storage **per test file**, not per individual test.

## Run tests

When you run your tests with the Workers Vitest integration, Vitest will:

1. Read and evaluate your configuration file using Node.js.
2. Run any [`globalSetup` ↗︎](https://vitest.dev/config/globalsetup) files using Node.js.
3. Collect and sequence test files.
4. For each Vitest project, depending on its configured isolation and concurrency, start one or more [`workerd` ↗︎](https://github.com/cloudflare/workerd) processes, each running one or more Workers.
5. Run [`setupFiles` ↗︎](https://vitest.dev/config/setupfiles) and test files in `workerd` using the appropriate Workers.
6. Watch for changes and re-run test files using the same Workers if the configuration has not changed.

## Isolation model

By default, the Workers Vitest integration isolates local storage **per test file**, not per individual test. Writes to local KV, R2, D1, Durable Objects, or the Cache API from one test file (`*.test.ts` or `*.spec.ts`) are not visible to other test files.

Storage is shared across tests in the same file

Storage is **not** automatically reset between individual `test()` or `it()` blocks within the same test file. Data written by one test remains visible to later tests in that file unless you clean it up or scope each test to its own records or keys.

In the Vitest 3 integration (`@cloudflare/vitest-pool-workers` v0.12.x), `isolatedStorage` rolled back storage after each test. The Vitest 4 integration (`@cloudflare/vitest-pool-workers` v0.13.0 and later, and `@cloudflare/vitest-plugin`) ignores the removed `isolatedStorage` and `singleWorker` options at runtime. TypeScript reports them as unknown properties when you specify them directly in a type-checked `cloudflareTest()` options object literal.

The Workers Vitest integration reuses Workers and their module caches between test runs where possible. A copy of all auxiliary `workers` exists in each `workerd` process.

By default, test files run concurrently. To make test files share the same local storage (for example, for integration tests that depend on shared state), use the Vitest flags `--max-workers=1 --no-isolate`.

### Clean up state between tests in the same file

Tests in the same file share local storage. Choose a cleanup strategy based on what your tests need to preserve:

- **Delete only data created by the test**: Remove test-created D1 rows, KV keys, or R2 objects in `afterEach()`. This preserves schemas and shared fixtures.
- **Use unique IDs or key prefixes per test**: Generate an ID with `crypto.randomUUID()` for Durable Object names ( `idFromName()`), KV keys, or R2 object keys. Scope queries and listings to the test's own data, since unfiltered operations still see shared state.
- **Reset local storage between sequential tests**: Call [`reset()`](https://developers.cloudflare.com/workers/testing/vitest-integration/test-apis/#durable-objects) from `cloudflare:test` with `@cloudflare/vitest-pool-workers` v0.15.0 or later, or with `@cloudflare/vitest-plugin`. This clears stored data, including D1 tables and migration history. It does not restore seeded data or clear remote bindings.
- **Split tests into separate files**: With default isolation on, move tests that require independent storage into separate `*.test.ts` files. This is useful for testing initial migrations or listing every key in a namespace.

Do not use `reset()` or whole-table deletes between concurrent tests in the same file. Cleanup can remove data another test is still using.

Use local bindings in both examples. Set `remoteBindings: false` in `cloudflareTest()` if your Worker configuration uses [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings). With a remote D1 binding, SQL writes and deletes affect the remote database.

This example uses local `DB`, `KV`, and `BUCKET` bindings, and a `COUNTER` Durable Object that returns its count from `/increment`. It assumes an `items` table with `id` and `name` text columns. It deletes only the test row and uses unique IDs for keyed storage operations.

*test/storage.test.jsjs*

```js
import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";

describe("D1 row cleanup", { concurrent: false }, () => {
	const itemId = crypto.randomUUID();

	afterEach(async () => {
		await env.DB.prepare("DELETE FROM items WHERE id = ?").bind(itemId).run();
	});

	it("writes a test row", async () => {
		await env.DB.prepare("INSERT INTO items (id, name) VALUES (?, ?)")
			.bind(itemId, "first")
			.run();

		const item = await env.DB.prepare("SELECT name FROM items WHERE id = ?")
			.bind(itemId)
			.first();
		expect(item).toEqual({ name: "first" });
	});

	it("does not see the previous test's row", async () => {
		const item = await env.DB.prepare("SELECT name FROM items WHERE id = ?")
			.bind(itemId)
			.first();
		expect(item).toBeNull();
	});
});

it("uses a unique ID for Durable Objects, KV keys, and R2 objects", async () => {
	const testId = crypto.randomUUID();

	const stub = env.COUNTER.get(env.COUNTER.idFromName(testId));
	const response = await stub.fetch("https://example.com/increment");
	expect(await response.text()).toBe("1");

	const kvKey = `${testId}:status`;
	await env.KV.put(kvKey, "ready");
	expect(await env.KV.get(kvKey)).toBe("ready");

	const r2Key = `${testId}/report.txt`;
	await env.BUCKET.put(r2Key, "ok");
	const object = await env.BUCKET.get(r2Key);
	expect(await object?.text()).toBe("ok");
});
```

*test/storage.test.tsts*

```ts
import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";

describe("D1 row cleanup", { concurrent: false }, () => {
	const itemId = crypto.randomUUID();

	afterEach(async () => {
		await env.DB.prepare("DELETE FROM items WHERE id = ?").bind(itemId).run();
	});

	it("writes a test row", async () => {
		await env.DB.prepare("INSERT INTO items (id, name) VALUES (?, ?)")
			.bind(itemId, "first")
			.run();

		const item = await env.DB.prepare("SELECT name FROM items WHERE id = ?")
			.bind(itemId)
			.first();
		expect(item).toEqual({ name: "first" });
	});

	it("does not see the previous test's row", async () => {
		const item = await env.DB.prepare("SELECT name FROM items WHERE id = ?")
			.bind(itemId)
			.first();
		expect(item).toBeNull();
	});
});

it("uses a unique ID for Durable Objects, KV keys, and R2 objects", async () => {
	const testId = crypto.randomUUID();

	const stub = env.COUNTER.get(env.COUNTER.idFromName(testId));
	const response = await stub.fetch("https://example.com/increment");
	expect(await response.text()).toBe("1");

	const kvKey = `${testId}:status`;
	await env.KV.put(kvKey, "ready");
	expect(await env.KV.get(kvKey)).toBe("ready");

	const r2Key = `${testId}/report.txt`;
	await env.BUCKET.put(r2Key, "ok");
	const object = await env.BUCKET.get(r2Key);
	expect(await object?.text()).toBe("ok");
});
```

To clear local storage between tests, await `reset()` in `afterEach()`. Because `reset()` drops D1 tables and migration history, reapply migrations in `beforeEach()`, not just once in `beforeAll()` or a setup file.

This example uses local `DB` and `KV` bindings, plus a `TEST_MIGRATIONS` binding populated with [`readD1Migrations()`](https://developers.cloudflare.com/workers/testing/vitest-integration/configuration/#readd1migrationsmigrationspath). The migrations create an empty `items` table with `id` and `name` columns.

*test/reset.test.jsjs*

```js
import { applyD1Migrations, reset } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

describe("local storage reset", { concurrent: false }, () => {
	beforeEach(async () => {
		await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
	});

	afterEach(async () => {
		await reset();
	});

	it("writes to KV and D1", async () => {
		await env.KV.put("status", "ready");
		await env.DB.prepare("INSERT INTO items (id, name) VALUES (?, ?)")
			.bind("1", "first")
			.run();

		expect(await env.KV.get("status")).toBe("ready");
		expect(await env.DB.prepare("SELECT name FROM items").first()).toEqual({
			name: "first",
		});
	});

	it("starts with empty KV and a fresh D1 table", async () => {
		expect(await env.KV.get("status")).toBeNull();

		const { results } = await env.DB.prepare("SELECT * FROM items").all();
		expect(results).toHaveLength(0);
	});
});
```

*test/reset.test.tsts*

```ts
import { applyD1Migrations, reset } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

describe("local storage reset", { concurrent: false }, () => {
	beforeEach(async () => {
		await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
	});

	afterEach(async () => {
		await reset();
	});

	it("writes to KV and D1", async () => {
		await env.KV.put("status", "ready");
		await env.DB.prepare("INSERT INTO items (id, name) VALUES (?, ?)")
			.bind("1", "first")
			.run();

		expect(await env.KV.get("status")).toBe("ready");
		expect(await env.DB.prepare("SELECT name FROM items").first()).toEqual({
			name: "first",
		});
	});

	it("starts with empty KV and a fresh D1 table", async () => {
		expect(await env.KV.get("status")).toBeNull();

		const { results } = await env.DB.prepare("SELECT * FROM items").all();
		expect(results).toHaveLength(0);
	});
});
```

## Modules

Each Worker has its own module cache. As Workers are reused between test runs, their module caches are also reused. Vitest invalidates parts of the module cache at the start of each test run based on changed files.

The Workers Vitest plugin runs code inside a Cloudflare Worker that Vitest would usually run inside a [Node.js Worker thread ↗︎](https://nodejs.org/api/worker_threads.html). To make this possible, the plugin **automatically injects** the [`nodejs_compat`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#nodejs-compatibility-flag), \[`no_nodejs_compat_v2`] and [`export_commonjs_default`](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#commonjs-modules-do-not-export-a-module-namespace) compatibility flags. This is the minimal compatibility setup that still allows Vitest to run correctly, but without pulling in polyfills and globals that are not required. If you already have a Node.js compatibility flag defined in your configuration, the Vitest plugin does not add those flags.

Caution

Using the Workers Vitest plugin may cause your Worker to behave differently when deployed because the `nodejs_compat` flag is enabled by default. This means that Node.js-specific APIs and modules are available when running your tests. However, Cloudflare Workers do not support these Node.js APIs in the production environment unless you specify this flag in your Worker configuration.

If you do not have a `nodejs_compat` or `nodejs_compat_v2` flag in your configuration and you import a Node.js module in your Worker code, your tests may pass, but you will find that you will not be able to deploy this Worker, as the upload call (either via the REST API or via Wrangler) will throw an error.

However, if you use Node.js globals that are not supported by the runtime, your Worker upload will be successful, but you may see errors in production code. Let's create a contrived example to illustrate the issue.

The Wrangler configuration file does not specify either `nodejs_compat` or `nodejs_compat_v2`:

```jsonc
{ "name": "test",
	"main": "src/index.ts",
	"upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-11-30"
	# no nodejs_compat flags here
}
```

```toml
name = "test"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-11-30"
```

In our `src/index.ts` file, we use the `process` object, which is a Node.js global, unavailable in the Workerd runtime:

```typescript
export default {
	async fetch(request, env, ctx): Promise<Response> {
		process.env.TEST = "test";
		return new Response(process.env.TEST);
	},
} satisfies ExportedHandler<Env>;
```

The test is a simple assertion that the Worker managed to use `process`.

```typescript
it('responds with "test"', async () => {
	const response = await exports.default.fetch("https://example.com/");
	expect(await response.text()).toMatchInlineSnapshot(`"test"`);
});
```

Now, if we run `npm run test`, we see that the tests will *pass*:

```plaintext
 ✓ test/index.spec.ts (1)
   ✓ responds with "test"

 Test Files  1 passed (1)
      Tests  1 passed (1)
```

And we can run `wrangler dev` and `wrangler deploy` without issues. It *looks like* our code is fine. However, this code will fail in production as `process` is not available in the Workerd runtime.

To fix the issue, we either need to avoid using Node.js APIs, or add the `nodejs_compat` flag to our Wrangler configuration.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/testing/vitest-integration/isolation-and-concurrency/#page","headline":"Isolation and concurrency","description":"Review how the Workers Vitest integration runs your tests, how it isolates tests from each other, and how it imports modules.","url":"https://developers.cloudflare.com/workers/testing/vitest-integration/isolation-and-concurrency/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/testing/vitest-integration/isolation-and-concurrency/og.png?v=e509d8f8e46fe001","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
