---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Write your first integration test for a Cloudflare Worker with the test server.
title: Get started
image: https://developers.cloudflare.com/workers/testing/test-server/get-started/og.png?v=2eb6967b7d478d0d
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Get started

This guide shows how to write a basic integration test for a Worker, using Vitest as the test runner.

## Prerequisites

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

You need:

- A Worker project with a [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) file that builds with [`cf build`](https://developers.cloudflare.com/cf/projects/#build)
- A Node.js test runner such as [Vitest ↗︎](https://vitest.dev/)
- `@cloudflare/test-server` installed as a development dependency:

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

Wrangler

You need:

- A Worker project with a [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/)
- A Node.js test runner such as [Vitest ↗︎](https://vitest.dev/)
- `wrangler` installed as a development dependency

## Create a test server

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

The test server runs your project's Build Output, not its source, so build the project before every test run. For example, in `package.json`:

```json
{
	"scripts": {
		"test": "cf build && vitest run"
	}
}
```

If you run Vitest in watch mode, run `cf build` again after you change the Worker.

Import `createTestServer()` from `@cloudflare/test-server`. Set `projectDir` to the project's root directory.

*test/index.test.jsjs*

```js
import { createTestServer } from "@cloudflare/test-server";

const server = createTestServer({
	workers: [{ projectDir: "./" }],
});
```

*test/index.test.tsts*

```ts
import { createTestServer } from "@cloudflare/test-server";

const server = createTestServer({
	workers: [{ projectDir: "./" }],
});
```

Wrangler

Import `createTestHarness()` from `wrangler`. Point the test harness at your Worker configuration file.

*test/index.test.jsjs*

```js
import { createTestHarness } from "wrangler";

const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc" }],
});
```

*test/index.test.tsts*

```ts
import { createTestHarness } from "wrangler";

const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc" }],
});
```

## Manage the test server lifecycle

For simplicity, we will reuse a single server for the test suite and reset it after each test. You can also start a new server for each test if the tests do not share the same configuration.

*test/index.test.jsjs*

```js
import { afterAll, afterEach, beforeAll } from "vitest";

beforeAll(async () => {
	// Start the server before all tests
	await server.listen();
});

afterEach(async () => {
	// Recreates storage and restores the original Worker options after each test
	await server.reset();
});

afterAll(async () => {
	// Close the server after all tests
	await server.close();
});
```

*test/index.test.tsts*

```ts
import { afterAll, afterEach, beforeAll } from "vitest";

beforeAll(async () => {
	// Start the server before all tests
	await server.listen();
});

afterEach(async () => {
	// Recreates storage and restores the original Worker options after each test
	await server.reset();
});

afterAll(async () => {
	// Close the server after all tests
	await server.close();
});
```

## Write your first test

Use the [helpers](https://developers.cloudflare.com/workers/testing/test-server/interact-with-workers/) provided by the test server to interact with the Worker and assert its behavior. For example, you can call `server.fetch()` to send a request to the Worker and assert against its response.

*test/index.test.jsjs*

```js
import { test } from "vitest";

test("responds", async ({ expect }) => {
	const response = await server.fetch("/");
	expect(await response.text()).toBe("Hello World");
});
```

*test/index.test.tsts*

```ts
import { test } from "vitest";

test("responds", async ({ expect }) => {
	const response = await server.fetch("/");
	expect(await response.text()).toBe("Hello World");
});
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/testing/test-server/get-started/#page","headline":"Get started","description":"Write your first integration test for a Cloudflare Worker with the test server.","url":"https://developers.cloudflare.com/workers/testing/test-server/get-started/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/testing/test-server/get-started/og.png?v=2eb6967b7d478d0d","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
