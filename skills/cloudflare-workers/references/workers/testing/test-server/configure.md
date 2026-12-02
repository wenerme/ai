---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure Workers, test values, and lifecycle options for the test server.
title: Configure the test server
image: https://developers.cloudflare.com/workers/testing/test-server/configure/og.png?v=c53edd0aea49156d
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Configure the test server

One test server can run several Workers. List each one in the `workers` array.

## Configure Worker projects

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Set each entry's `projectDir` to a project's root directory, and run [`cf build`](https://developers.cloudflare.com/cf/projects/#build) in each project first. Relative paths resolve from the current working directory, or from the top-level `root` option if you set it:

```js
const server = createTestServer({
	workers: [{ projectDir: "./workers/web" }, { projectDir: "./workers/api" }],
});
```

```ts
const server = createTestServer({
	workers: [
		{ projectDir: "./workers/web" },
		{ projectDir: "./workers/api" },
	],
});
```

A project's Build Output can contain more than one Worker. The test server runs the build's default Worker, unless you set `name` to the name of another Worker in the same build:

```js
const server = createTestServer({
	workers: [
		{ projectDir: "./" },
		// Another Worker from the same build
		{ projectDir: "./", name: "admin-worker" },
	],
});
```

```ts
const server = createTestServer({
	workers: [
		{ projectDir: "./" },
		// Another Worker from the same build
		{ projectDir: "./", name: "admin-worker" },
	],
});
```

Remote bindings use the same credentials as `cf`, so a Wrangler login does not carry over. Run `cf auth login`, or set `CLOUDFLARE_API_TOKEN` in CI.

Wrangler

Each Worker can come from a Wrangler project or a Vite project that uses the Cloudflare Vite plugin. Point each entry in the `workers` array to the Wrangler configuration file for a project:

```js
const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc" }],
});
```

```ts
const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc" }],
});
```

For Workers built by the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), run `vite build` first so tests use the production build output:

npmyarnpnpm

```
npx vite build
```

```
yarn vite build
```

```
pnpm vite build
```

The generated Wrangler configuration works like any other `configPath`. Each Worker is configured independently, so one harness can run both project types:

```js
const server = createTestHarness({
	workers: [
		// Wrangler project
		{ configPath: "./workers/api/wrangler.jsonc" },
		// Vite project (built output from the Cloudflare Vite plugin)
		{ configPath: "./dist/web_worker/wrangler.json" },
	],
});
```

```ts
const server = createTestHarness({
	workers: [
		// Wrangler project
		{ configPath: "./workers/api/wrangler.jsonc" },
		// Vite project (built output from the Cloudflare Vite plugin)
		{ configPath: "./dist/web_worker/wrangler.json" },
	],
});
```

## Select an environment

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

The test server runs the Build Output in the mode it was built with. To test a [mode](https://developers.cloudflare.com/cf/projects/#modes), build the project in that mode:

```sh
cf build --mode staging
```

Secrets then read their local values from the `.dev.vars` and `.env` files for that mode, as in [`cf dev`](https://developers.cloudflare.com/cf/projects/#local-variables-and-secrets). Without `--mode`, the mode that a build records depends on the build tool.

Wrangler

By default, the test harness loads the top-level Wrangler configuration. Set `env` if you want to load a specific environment from the configuration.

```js
const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc", env: "test" }],
});
```

```ts
const server = createTestHarness({
	workers: [{ configPath: "./wrangler.jsonc", env: "test" }],
});
```

## Override variables and secrets

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use `envOverrides` to replace a Worker's variables and secrets with test values, so that you do not need a separate mode for testing. Write each value with the `bindings` helpers from `cf/config` that you use in `cloudflare.config.ts`:

```js
import { createTestServer } from "@cloudflare/test-server";
import { bindings } from "cf/config";

const server = createTestServer({
	workers: [
		{
			projectDir: "./",
			envOverrides: {
				API_HOST: bindings.text("http://identity.example.com"),
				API_TOKEN: bindings.text("test-token"),
			},
		},
	],
});
```

```ts
import { createTestServer } from "@cloudflare/test-server";
import { bindings } from "cf/config";

const server = createTestServer({
	workers: [
		{
			projectDir: "./",
			envOverrides: {
				API_HOST: bindings.text("http://identity.example.com"),
				API_TOKEN: bindings.text("test-token"),
			},
		},
	],
});
```

`envOverrides` can only replace bindings that the Worker declares, and each replacement must be able to stand in for the original:

- A variable or secret: `bindings.text()` or `bindings.json()`
- A Durable Object: another Durable Object binding
- Any other binding: a binding of the same type, such as a local KV namespace in place of a remote one, or `bindings.worker()` to mock it with a [test Worker](https://developers.cloudflare.com/workers/testing/test-server/prepare-test-state/#mock-bindings-with-test-workers)

A secret without an override reads its local value from the project's `.dev.vars` or `.env` files, but only if `cloudflare.config.ts` declares it with `bindings.secret()`. Other keys in those files are ignored.

Wrangler

You can override `vars` and `secrets` for each Worker in the harness if you want to avoid creating a separate Wrangler environment for testing.

```js
const server = createTestHarness({
	workers: [
		{
			configPath: "./wrangler.jsonc",
			vars: { API_HOST: "http://identity.example.com" },
			secrets: { API_TOKEN: "test-token" },
		},
	],
});
```

```ts
const server = createTestHarness({
	workers: [
		{
			configPath: "./wrangler.jsonc",
			vars: { API_HOST: "http://identity.example.com" },
			secrets: { API_TOKEN: "test-token" },
		},
	],
});
```

## Configure the test server after setup

If part of the Worker configuration depends on the test setup, you can create the test server without options, then pass them to `server.update()` before `server.listen()`.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```js
const server = createTestServer();
let upstream;

beforeAll(async () => {
	upstream = await startLocalApi();

	await server.update({
		workers: [
			{
				projectDir: "./",
				envOverrides: { API_HOST: bindings.text(upstream.url) },
			},
		],
	});

	await server.listen();
});

afterAll(async () => {
	await server.close();
	await upstream.close();
});
```

```ts
const server = createTestServer();
let upstream: { url: string; close(): Promise<void> };

beforeAll(async () => {
	upstream = await startLocalApi();

	await server.update({
		workers: [
			{
				projectDir: "./",
				envOverrides: { API_HOST: bindings.text(upstream.url) },
			},
		],
	});

	await server.listen();
});

afterAll(async () => {
	await server.close();
	await upstream.close();
});
```

Wrangler

```js
const server = createTestHarness();
let upstream;

beforeAll(async () => {
	upstream = await startLocalApi();

	await server.update({
		workers: [
			{
				configPath: "./wrangler.jsonc",
				vars: { API_HOST: upstream.url },
			},
		],
	});

	await server.listen();
});

afterAll(async () => {
	await server.close();
	await upstream.close();
});
```

```ts
const server = createTestHarness();
let upstream: { url: string; close(): Promise<void> };

beforeAll(async () => {
	upstream = await startLocalApi();

	await server.update({
		workers: [
			{
				configPath: "./wrangler.jsonc",
				vars: { API_HOST: upstream.url },
			},
		],
	});

	await server.listen();
});

afterAll(async () => {
	await server.close();
	await upstream.close();
});
```

## Reset the test server between tests

When reusing a server across tests, call `server.reset()` after each test. It recreates local storage and restores Workers to the options used when the current session started.

```js
afterEach(async () => {
	await server.reset();
});
```

```ts
afterEach(async () => {
	await server.reset();
});
```

After a reset, apply any required schema migrations and seed data again. For examples, refer to [Prepare test state](https://developers.cloudflare.com/workers/testing/test-server/prepare-test-state/).

## Print debug output when tests fail

`server.debug()` prints the server timeline and captured Workers runtime logs. Call it when a test throws an exception or fails and you need more information to debug it.

The following example uses a cleanup hook from Vitest:

```js
afterEach(({ task }) => {
	if (task.result?.state === "fail") {
		server.debug();
	}
});
```

```ts
afterEach(({ task }) => {
	if (task.result?.state === "fail") {
		server.debug();
	}
});
```

## Specify types for Worker handles

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Pass the type of a Worker's `cloudflare.config.ts` module to `server.getWorker()`. The handle infers the Worker's environment and exports from it, including the default export's RPC methods:

```js
const apiWorker = server.getWorker("api-worker");
```

```ts
const apiWorker = server.getWorker<
	typeof import("../workers/api/cloudflare.config.ts")
>("api-worker");
```

Without a config type, the handle's environment and exports are `any`. To type them directly, pass the types to `getEnv()` and `getExport()`:

```js
const apiWorker = server.getWorker("api-worker");
const env = await apiWorker.getEnv();
const api = await apiWorker.getExport();
```

```ts
const apiWorker = server.getWorker("api-worker");
const env = await apiWorker.getEnv<{ API_HOST: string }>();
const api = await apiWorker.getExport<{ getMessage(): string }>();
```

Resource bindings, such as D1 and KV, use the global types from `@cloudflare/workers-types`. Include them in the TypeScript configuration for your tests, or these bindings are typed as `any`:

```json
{
	"compilerOptions": {
		"types": ["@cloudflare/workers-types", "node"]
	}
}
```

Wrangler

`server.getWorker()` accepts types for the Worker environment and module exports. You can define these types manually. But to keep them aligned with your Worker, you can generate the env type from the Wrangler configuration and derive the exports from its source module.

Give each Worker a distinct environment interface so the generated declarations can be used together:

npmyarnpnpm

```
npx wrangler types ./workers/api/worker-configuration.d.ts --config ./workers/api/wrangler.jsonc --env-interface ApiEnv
```

```
yarn wrangler types ./workers/api/worker-configuration.d.ts --config ./workers/api/wrangler.jsonc --env-interface ApiEnv
```

```
pnpm wrangler types ./workers/api/worker-configuration.d.ts --config ./workers/api/wrangler.jsonc --env-interface ApiEnv
```

Repeat this command for each Worker and include the generated files in the TypeScript configuration for your tests:

```json
{
	"include": ["./workers/*/worker-configuration.d.ts", "./tests/**/*.ts"]
}
```

Pass the generated environment interface to `server.getWorker()`. Use `typeof import()` to derive the Worker exports from its source module:

```js
const apiWorker = server.getWorker("api-worker");
```

```ts
const apiWorker = server.getWorker<
	ApiEnv,
	typeof import("../workers/api/index")
>("api-worker");
```

In this example, `ApiEnv` comes from `worker-configuration.d.ts`. The module type includes the default export and its RPC methods. Re-run [`wrangler types`](https://developers.cloudflare.com/workers/languages/typescript/#generate-types) when the Worker configuration changes.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/testing/test-server/configure/#page","headline":"Configure the test server","description":"Configure Workers, test values, and lifecycle options for the test server.","url":"https://developers.cloudflare.com/workers/testing/test-server/configure/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/testing/test-server/configure/og.png?v=c53edd0aea49156d","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
