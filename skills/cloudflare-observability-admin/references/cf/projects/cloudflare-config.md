---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure Workers projects with a typed cloudflare.config.ts file.
title: Programmatic configuration
image: https://developers.cloudflare.com/cf/projects/cloudflare-config/og.png?v=b3958a991af163a7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cf/llms.txt
> Use this file to discover all available pages before exploring further.

# Programmatic configuration

`cloudflare.config.ts` is the typed configuration file for a Workers project. Its default export can define a Worker, Container applications, and account settings. Because the file is a TypeScript module, it can use imports, functions, environment variables, and asynchronous values.

`cf` supports the latest versions of the Node.js LTS releases and the latest active release of Node.js. Bun is not supported: when `cf` runs on Bun, loading the file fails with `cloudflare.config.ts loading is not supported on Bun`. Most `cf` commands load the nearest `cloudflare.config.ts`, including commands that only call the Cloudflare API, so this applies to any `cf` command you run inside the project.

Set `"type": "module"` in the project's `package.json`. Without it, Node.js prints a warning each time it loads the file. With `"type": "commonjs"`, loading fails with `Cannot use import statement outside a module`.

## Create the minimum configuration

Import the configuration helpers from `cf/config`. Add `cf` as a development dependency so the project can resolve that import. Projects created with [`cf init`](https://developers.cloudflare.com/cf/get-started/first-worker/) already include it.

npmyarnpnpm

```
npm i -D cf
```

```
yarn add -D cf
```

```
pnpm add -D cf
```

A Worker requires `name` and `compatibilityDate`. A Worker that runs code also requires `entrypoint`.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { defineConfig } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-minimum-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-minimum-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-minimum-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-minimum-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-minimum-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

},

});

The `cf-worker` import attribute lets TypeScript infer the Worker module, binding types, and exported classes.

An assets-only Worker can omit `entrypoint`. Its build implementation must provide the asset source. A deployable build must contain a Worker bundle, static assets, or both.

`cloudflare.config.ts` does not have an `assets.directory` field. In Vite projects, the static assets are the output of Vite's client build, which includes Vite's `publicDir` directory (`public` by default). Projects that build with Wrangler set the directory in a generated `wrangler.config.ts` file. For details, refer to [How cf runs your project](https://developers.cloudflare.com/cf/projects/#how-cf-runs-your-project).

## Understand the default export

Use `defineConfig()` for the default export. The helper returns the value you pass to it and preserves literal values for TypeScript inference.

| Field | Required | Purpose |
| --- | --- | --- |
| `accountId` | No | Sets the default account for `cf` commands |
| `complianceRegion` | No | Selects `public` or `fedramp-high` |
| `worker` | Development and builds | Defines the Worker |
| `containers` | No | Defines Container applications |

`cf` API commands can read an account-only default export. The Cloudflare Vite plugin and Wrangler require `worker` for development and builds.

Use the [configuration explorer](https://developers.cloudflare.com/cf/projects/config-explorer/) to inspect the generated fields, builder methods, and nested options.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { bindings, defineConfig, triggers } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig(({ mode }) =&gt; { (defineConfig, mode reference)</summary>



<code>defineConfig</code>Function<a href="#config-default-export-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



<code>mode</code>Context value<a href="#config-default-export-defineconfig">Link to mode</a>

<code>mode: string | undefined</code>

The <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#select-a-mode">mode</a> that the config is evaluated in, such as <code>"staging"</code>, set with the <code>--mode</code> flag. Without the flag, Vite defaults to <code>"development"</code> when developing and <code>"production"</code> when building, the Vitest integration defaults to <code>"test"</code>, and other tools leave it <code>undefined</code>.

</details>

const isStaging = mode === "staging";

return {

<details>

<summary>accountId: "&lt;ACCOUNT_ID&gt;", (accountId reference)</summary>



<code>accountId</code>Optional<a href="#config-default-export-settings-accountid">Link to accountId</a>

<code>accountId?: string</code>

The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.

</details>

<details>

<summary>complianceRegion: "public", (complianceRegion reference)</summary>



<code>complianceRegion</code>Optional<a href="#config-default-export-settings-complianceregion">Link to complianceRegion</a>

<code>complianceRegion?: "public" | "fedramp-high"</code>

The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.

Default: <code>"public"</code>

</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-default-export-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: isStaging ? "example-staging" : "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-default-export-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-default-export-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-default-export-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#config-default-export-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>MESSAGE: bindings.text(isStaging ? "staging" : "production"), (text reference)</summary>



<code>text</code>Builder<a href="#config-default-export-bindings-text-default">Link to text</a>

<code>text&lt;T extends string&gt;(value: T): TextBinding&lt;T&gt;;</code>

A text <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

},

<details>

<summary>triggers: [triggers.scheduled({ schedule: "0 * * * *" })], (triggers, scheduled, schedule reference)</summary>



<code>triggers</code>Optional<a href="#config-default-export-workerconfig-triggers">Link to triggers</a>

<code>triggers?: Trigger[]</code>

Event triggers that invoke the Worker: fetch routes, queue consumers, cron schedules, Email Routing addresses, and raw sockets. Create entries with <code>triggers.fetch()</code>, <code>triggers.queue()</code>, <code>triggers.scheduled()</code>, <code>triggers.email()</code>, or <code>triggers.connect()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-triggers">Declare triggers</a>.

<code>scheduled</code>Builder<a href="#config-default-export-workerconfig-triggers">Link to scheduled</a>

<code>scheduled(options: ScheduledTriggerOptions): ScheduledTrigger;</code>

A trigger that invokes the Worker's <code>scheduled()</code> handler on a <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/">cron schedule</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>schedule: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.</dd>

</dl></details>



<code>schedule</code>Required<a href="#config-default-export-workerconfig-triggers">Link to schedule</a>

<code>schedule: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.

</details>

},

};

});

## Evaluate configuration

`defineConfig()`, `defineWorker()`, and `defineContainer()` each accept an object, a promise, or a function. A function can return an object or a promise.

Functions receive this context:

| Property | Purpose |
| --- | --- |
| `mode` | Identifies the selected mode, which [depends on the command](#select-a-mode) when you omit `--mode` |
| `isPreview` | Is `true` when the configuration is evaluated for a [Worker Preview](https://developers.cloudflare.com/cf/projects/#deploy-a-preview) |

Return one complete configuration for each mode. Programmatic configuration does not merge environment blocks.

## Reuse definitions

Use `defineWorker()` when another configuration file needs to import a Worker definition. Use `defineContainer()` when a Durable Object export and the `containers` array need to reference the same Container.

These helpers do not replace the default export. The default export must still use `defineConfig()`.

## Configure the Worker

The `worker` object supports these fields:

| Field | Required | Purpose |
| --- | --- | --- |
| `name` | Yes | Sets the Worker name |
| `compatibilityDate` | Yes | Selects a Workers runtime compatibility date |
| `entrypoint` | Conditional | Selects the Worker module |
| `assets` | No | Sets runtime request behavior for built assets |
| `cache` | No | Configures Worker cache behavior |
| `compatibilityFlags` | No | Turns on runtime compatibility flags |
| `domains` | No | Publishes the Worker to custom domains |
| `env` | No | Declares bindings and inline values |
| `exports` | No | Configures named Worker, Durable Object, and Workflow exports |
| `limits` | No | Sets CPU and subrequest limits |
| `logpush` | No | Sends trace events to Workers Logpush |
| `observability` | No | Configures logs, traces, and sampling |
| `placement` | No | Configures smart or targeted placement |
| `previewUrls` | No | Controls [version preview URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) |
| `tailConsumers` | No | Sends events to Tail Workers |
| `triggers` | No | Declares routes, queues, schedules, and sockets |
| `unsafe` | No | Passes unsupported metadata through to deployment |
| `workersDev` | No | Controls the `workers.dev` route |

The `assets` object controls runtime behavior only. It configures HTML handling, not-found handling, and whether matching requests run the Worker first. It does not select the asset source.

Use `domains` for custom domains. Use `triggers.fetch()` for routes.

## Use typed builder values

The `bindings`, `triggers`, and `exports` builders return ordinary configuration objects. Each object has a literal `type` field that identifies its kind.

The `type` field lets TypeScript select the valid options for each kind. For example, a queue trigger accepts batching options, while a scheduled trigger requires a cron expression. The configuration loader uses the same fields for runtime validation.

Use builders instead of writing `type` fields directly. Builders preserve literal values and generic type arguments for Worker type inference.

## Declare bindings

Each key under `worker.env` becomes a binding name in Worker code. The builder method selects the binding's runtime type.

This configuration declares inline values, a D1 database, a Queue, and a secret:

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { bindings, defineConfig } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

type Job = {

id: string;

operation: "index" | "delete";

};

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-bindings-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-bindings-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-bindings-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-bindings-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-bindings-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#config-bindings-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>API_ORIGIN: bindings.text("https://api.example.com"), (text reference)</summary>



<code>text</code>Builder<a href="#config-bindings-bindings-text-default">Link to text</a>

<code>text&lt;T extends string&gt;(value: T): TextBinding&lt;T&gt;;</code>

A text <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

<details>

<summary>FEATURES: bindings.json({ search: true }), (json reference)</summary>



<code>json</code>Builder<a href="#config-bindings-bindings-json-default">Link to json</a>

<code>json&lt;T extends Json&gt;(value: T): JsonBinding&lt;T&gt;;</code>

A JSON <a href="https://developers.cloudflare.com/workers/configuration/environment-variables/">environment variable</a>.

</details>

<details>

<summary>DATABASE: bindings.d1({ name: "application-db" }), (d1, name reference)</summary>



<code>d1</code>Builder<a href="#config-bindings-bindings-d1-default">Link to d1</a>

<code>d1(options?: D1BindingOptions): D1Binding;</code>

A binding to a <a href="https://developers.cloudflare.com/d1/worker-api/">D1 database</a>.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>id?: string</code></dt>
<dd>The ID of the database.</dd>

<dt><code>name?: string</code></dt>
<dd>The name of the database.</dd>

<dt><code>jurisdiction?: string</code></dt>
<dd>The jurisdiction that an automatically provisioned database is created in.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



<code>name</code>Optional<a href="#config-bindings-bindings-d1-default">Link to name</a>

<code>name?: string</code>

The name of the database.

</details>

<details>

<summary>JOBS: bindings.queue&lt;Job&gt;({ name: "application-jobs" }), (queue, name reference)</summary>



<code>queue</code>Builder<a href="#config-bindings-bindings-queue-default">Link to queue</a>

<code>queue&lt;TBody = unknown&gt;(options?: QueueBindingOptions): TypedQueueBinding&lt;TBody&gt;;</code>

A producer binding to a <a href="https://developers.cloudflare.com/queues/configuration/javascript-apis/">queue</a>.

<details>

<summary>Options (3)</summary>



<dl>

<dt><code>name?: string</code></dt>
<dd>The name of the queue.</dd>

<dt><code>deliveryDelay?: number</code></dt>
<dd>The number of seconds to wait before delivering a message.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



<code>name</code>Optional<a href="#config-bindings-bindings-queue-default">Link to name</a>

<code>name?: string</code>

The name of the queue.

</details>

<details>

<summary>API_KEY: bindings.secret(), (secret reference)</summary>



<code>secret</code>Builder<a href="#config-bindings-bindings-secret-default">Link to secret</a>

<code>secret(): SecretBinding;</code>

A <a href="https://developers.cloudflare.com/workers/configuration/secrets/">secret</a> that the Worker requires. Secret values are set outside the config.

</details>

},

},

});

The generated `Env` type contains these runtime types:

| Binding | Inferred runtime type |
| --- | --- |
| `API_ORIGIN` | `"https://api.example.com"` |
| `FEATURES` | `{ search: true }` |
| `DATABASE` | `D1Database` |
| `JOBS` | `Queue<Job>` |
| `API_KEY` | `string` |

Your Worker receives the inferred type through `env`:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		await env.JOBS.send({
			id: "example-job",
			operation: "index",
		});

		const result = await env.DATABASE.prepare("SELECT 1").first();
		return Response.json({
			origin: env.API_ORIGIN,
			search: env.FEATURES.search,
			result,
		});
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request, env) {
		await env.JOBS.send({
			id: "example-job",
			operation: "index",
		});

		const result = await env.DATABASE.prepare("SELECT 1").first();
		return Response.json({
			origin: env.API_ORIGIN,
			search: env.FEATURES.search,
			result,
		});
	},
} satisfies ExportedHandler<Env>;
```

The Cloudflare Vite plugin writes `.cloudflare/types/index.d.ts` during development and builds. Outside the Vite workflow, `cf workers types` writes the same file.

TypeScript wildcard patterns skip dot-prefixed directories, so include the generated directory explicitly. The `.ts` extensions in the examples on this page also need `allowImportingTsExtensions`:

*tsconfig.jsonjson*

```json
{
	"compilerOptions": {
		"allowImportingTsExtensions": true,
		"noEmit": true
	},
	"include": ["src", "cloudflare.config.ts", ".cloudflare/types"]
}
```

The builder API includes these methods:

| Area | Builder methods |
| --- | --- |
| Inline values | `text`, `json`, `secret` |
| Storage and data | `d1`, `kv`, `r2`, `hyperdrive`, `analyticsEngineDataset`, `artifacts`, `pipeline` |
| AI and media | `ai`, `aiSearch`, `aiSearchNamespace`, `agentMemory`, `browser`, `images`, `media`, `stream`, `vectorize` |
| Messaging | `queue`, `sendEmail` |
| Worker composition | `assets`, `dispatchNamespace`, `durableObject`, `worker`, `workerLoader`, `workflow` |
| Network and security | `federatedCredential`, `mtlsCertificate`, `oidcToken`, `rateLimit`, `secretsStoreSecret`, `vpcNetwork`, `vpcService` |
| Platform metadata | `flagship`, `logfwdr`, `versionMetadata` |

Required options differ by binding. TypeScript completion shows the options for each builder.

### Type cross-Worker bindings

`bindings.worker()`, `bindings.durableObject()`, and `bindings.workflow()` accept a Worker name or a Worker definition. Import a Worker definition to validate its export names at compile time.

For example, an API Worker can export its definition:

Select a highlighted line to show its type and description below it.

api/cloudflare.config.ts

Expand allCopy

import { defineConfig, defineWorker, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export const apiWorker = defineWorker({ (defineWorker reference)</summary>



<code>defineWorker</code>Function<a href="#config-cross-worker-api-defineworker">Link to defineWorker</a>

<code>defineWorker&lt;T extends ConfigInput&lt;WorkerConfig&gt;&gt;(config: T): T;</code>

Defines a Worker configuration that you can pass to <code>worker</code> in <code>defineConfig()</code>. Pass a Worker configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (21)</summary>



<dl>

<dt><code>name: string</code></dt>
<dd>The name of the Worker.</dd>

<dt><code>compatibilityDate: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.</dd>

<dt><code>compatibilityFlags?: string[]</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/configuration/compatibility-flags/">Compatibility flags</a> that turn individual runtime behavior changes on or off, regardless of <code>compatibilityDate</code>.</dd>

<dt><code>entrypoint?: string | WorkerModule</code></dt>
<dd>The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.</dd>

<dt><code>assets?: { /** * How requests for HTML files are handled. Refer to * [HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/). * * @default "auto-trailing-slash" */ htmlHandling?: "auto-trailing-slash" | "drop-trailing-slash" | "force-trailing-slash" | "none"; /** * How requests that do not match an asset are handled. Refer to * [Routing behavior](https://developers.cloudflare.com/workers/static-assets/#routing-behavior). * * @default "none" */ notFoundHandling?: "single-page-application" | "404-page" | "none"; /** * The URL path prefix that assets are served from, such as `"/docs"`. * Refer to * [Serving a subdirectory](https://developers.cloudflare.com/workers/static-assets/routing/advanced/serving-a-subdirectory/). * * @default "/" */ basePath?: string; /** * Whether requests * [invoke the Worker first](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/#run-your-worker-script-first), * before assets are matched. `true` applies to all requests, and path * patterns to matching requests. Patterns prefixed with `!` are excluded. * * @default false * * @example * ```ts * runWorkerFirst: ["/api/*", "!/api/docs/*"] * ``` */ runWorkerFirst?: string[] | boolean; }</code></dt>
<dd>How requests are routed to the Worker's <a href="https://developers.cloudflare.com/workers/static-assets/">static assets</a>. The build tool determines which files are assets.</dd>

<dt><code>domains?: Array&lt;string | CustomDomain&gt;</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/configuration/routing/custom-domains/">Custom domains</a> that serve the Worker. A string serves production traffic. Use a <code>CustomDomain</code> object to also, or only, serve Previews. Domain settings are applied when the Worker is deployed. Preview uploads use the existing domains without applying them.</dd>

<dt><code>triggers?: Trigger[]</code></dt>
<dd>Event triggers that invoke the Worker: fetch routes, queue consumers, cron schedules, Email Routing addresses, and raw sockets. Create entries with <code>triggers.fetch()</code>, <code>triggers.queue()</code>, <code>triggers.scheduled()</code>, <code>triggers.email()</code>, or <code>triggers.connect()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-triggers">Declare triggers</a>.</dd>

<dt><code>tailConsumers?: Array&lt;{ /** The name of the Tail Worker. */ worker: string; }&gt;</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/observability/logs/tail-workers/">Tail Workers</a> that receive the Worker's tail events in their <code>tail()</code> handler.</dd>

<dt><code>cache?: { /** Whether caching is enabled. */ enabled: boolean; /** * Whether cached responses are shared between Worker versions. * * @default false */ crossVersionCache?: boolean; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/cache/configuration/">Workers Cache</a> settings for the Worker.</dd>

<dt><code>placement?: { /** The placement mode. */ mode: "off" | "smart"; /** A location hint that Smart Placement uses to place the Worker. */ hint?: string; } | { /** The placement mode. */ mode?: "targeted"; /** * The cloud region to run the Worker near, such as `"aws:us-east-1"`. */ region: string; } | { /** The placement mode. */ mode?: "targeted"; /** * The host and port to run the Worker near, such as * `"db.example.com:5432"`. */ host: string; } | { /** The placement mode. */ mode?: "targeted"; /** The hostname to run the Worker near, such as `"api.example.com"`. */ hostname: string; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/configuration/placement/">Placement</a> settings, which control where the Worker runs.</dd>

<dt><code>limits?: { /** The maximum CPU time per invocation, in milliseconds. */ cpuMs?: number; /** The maximum number of subrequests per invocation. */ subrequests?: number; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/platform/limits/">Limits</a> for each invocation of the Worker. They are enforced when deployed, not during local development.</dd>

<dt><code>logpush?: boolean</code></dt>
<dd>Whether the Worker's trace events are sent to <a href="https://developers.cloudflare.com/workers/observability/logs/logpush/">Workers Logpush</a>. This does not create a Logpush job.</dd>

<dt><code>observability?: { /** Whether logs are enabled. Shorthand for `logs.enabled`. */ enabled?: boolean; /** * The fraction of requests that are logged, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether query strings are removed from request URLs in logs and traces. * * @default false */ redactQueryString?: boolean; /** [Workers Issues](https://developers.cloudflare.com/workers/observability/issues/) settings. */ issues?: { /** Whether Issues are enabled. */ enabled?: boolean; }; /** * [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) * settings. */ logs?: { /** Whether logs are enabled. */ enabled?: boolean; /** * The fraction of requests that are logged, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs) * are recorded. * * @default true */ invocationLogs?: boolean; /** * Whether logs are stored by Cloudflare, where they can be queried in the * dashboard. * * @default true */ persist?: boolean; /** * The names of the * [OpenTelemetry destinations](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) * that logs are exported to. */ destinations?: string[]; }; /** * [Tracing](https://developers.cloudflare.com/workers/observability/traces/) * settings. */ traces?: { /** Whether traces are enabled. */ enabled?: boolean; /** * The fraction of requests that are traced, from `0` to `1`. * * @default 1 */ headSamplingRate?: number; /** * Whether traces are stored by Cloudflare, where they can be queried in * the dashboard. * * @default true */ persist?: boolean; /** * The names of the * [OpenTelemetry destinations](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) * that traces are exported to. */ destinations?: string[]; }; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/observability/">Observability</a> settings for the Worker's logs and traces.</dd>

<dt><code>access?: { /** * Simulated Access authentication for * [local development](https://developers.cloudflare.com/workers/configuration/cloudflare-access/#test-ctxaccess-locally). */ dev?: { /** The Access application audience tag (`aud`). */ aud: string; /** The identity returned by `ctx.access.getIdentity()`. */ identity?: Record&lt;string, unknown&gt;; }; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/configuration/cloudflare-access/">Cloudflare Access</a> settings for the Worker.</dd>

<dt><code>images?: { /** * Settings for * [transformation URLs](https://developers.cloudflare.com/images/optimization/transformations/url/#worker-configuration) * under `/cdn-cgi/image/`. */ urlTransformations?: { /** * Whether transformation URLs are enabled. Set it to `false` to disable * them, overriding any zone setting. */ enabled: boolean; /** * The origins that source images can be fetched from, without the * protocol, such as `"images.example.com"`, `"*.example.com"`, or * `"images.example.com/uploads/"`. When set, only these origins are * allowed, and the Worker's own zone is not implied. `["*"]` allows any * origin, which lets anyone use the Worker to transform images from any * site. Up to 10 entries. */ allowedOrigins?: string[]; }; }</code></dt>
<dd><a href="https://developers.cloudflare.com/images/">Cloudflare Images</a> settings for the Worker. To use Images from the Worker's code, add an Images binding to <code>env</code>.</dd>

<dt><code>workersDev?: boolean</code></dt>
<dd>Whether the Worker is served on its <a href="https://developers.cloudflare.com/workers/configuration/routing/workers-dev/"><code>workers.dev</code></a> URL, <code>&lt;name&gt;.&lt;subdomain&gt;.workers.dev</code>. Defaults to <code>true</code> when the Worker has no fetch triggers or <code>domains</code>, and <code>false</code> otherwise.</dd>

<dt><code>previewUrls?: boolean</code></dt>
<dd>Whether <a href="https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/">Version URLs</a>, such as <code>&lt;version-prefix&gt;-&lt;name&gt;.&lt;subdomain&gt;.workers.dev</code>, and <code>workers.dev</code> Preview URLs are enabled. Defaults to the value of <code>workersDev</code>.</dd>

<dt><code>experimental?: { /** * [Tail Workers](https://developers.cloudflare.com/workers/observability/logs/tail-workers/) * that receive the Worker's tail events in their `tailStream()` handler. */ streamingTailConsumers?: Array&lt;{ /** The name of the Tail Worker. */ worker: string; }&gt;; /** * Whether the Worker is an internal-only first-party Worker. * * @internal */ firstPartyWorker?: boolean; }</code></dt>
<dd>Experimental features. They may change or be removed without a major version bump.</dd>

<dt><code>unsafe?: { /** * Fields added to the Worker's upload metadata, which override fields set * by the rest of the config. */ metadata?: Record&lt;string, unknown&gt;; /** * Cap'n Proto schemas to upload with the Worker, as source schemas or a * compiled schema. */ capnp?: { /** The directory that `sourceSchemas` are resolved from. */ basePath: string; /** The paths of the `.capnp` source schemas. */ sourceSchemas: string[]; compiledSchema?: never; } | { basePath?: never; sourceSchemas?: never; /** The path of a compiled schema. */ compiledSchema: string; }; }</code></dt>
<dd>Worker settings that this config does not model, passed through without validation.</dd>

<dt><code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code></dt>
<dd>Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.</dd>

<dt><code>exports?: Record&lt;string, Export&gt;</code></dt>
<dd>Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.</dd>

</dl></details>



</details>

<details>

<summary>name: "api-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-cross-worker-api-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-cross-worker-api-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-cross-worker-api-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-cross-worker-api-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>Admin: exports.worker(), (worker reference)</summary>



<code>worker</code>Builder<a href="#config-cross-worker-api-exports-worker-default">Link to worker</a>

<code>worker(options?: WorkerEntrypointExportOptions): WorkerEntrypointExport;</code>

An <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints">entrypoint</a> that the Worker exports, either the default export or a <code>WorkerEntrypoint</code> class.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.</dd></dl></details>



</details>

<details>

<summary>Counter: exports.durableObject({ storage: "sqlite" }), (durableObject, storage reference)</summary>



<code>durableObject</code>Builder<a href="#config-cross-worker-api-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



<code>storage</code>Required<a href="#config-cross-worker-api-exports-durableobject-created">Link to storage</a>

<code>storage: "sqlite" | "legacy-kv"</code>

The SQLite storage backend, recommended for new classes. The key-value storage backend, for namespaces that already use it.

</details>

},

});

<details>

<summary>export default defineConfig({ worker: apiWorker }); (defineConfig, worker reference)</summary>



<code>defineConfig</code>Function<a href="#config-cross-worker-api-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



<code>worker</code>Optional<a href="#config-cross-worker-api-defineconfig">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

A second Worker can import that definition:

Select a highlighted line to show its type and description below it.

web/cloudflare.config.ts

Expand allCopy

import { bindings, defineConfig } from "cf/config";

import { apiWorker } from "../api/cloudflare.config.ts";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-cross-worker-web-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-cross-worker-web-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "web-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-cross-worker-web-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-cross-worker-web-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-cross-worker-web-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#config-cross-worker-web-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>API: bindings.worker({ (worker reference)</summary>



<code>worker</code>Builder<a href="#config-cross-worker-web-bindings-worker-default">Link to worker</a>

<code>worker&lt;TWorker extends WorkerReference, TExportName extends WorkerEntrypointExportName&lt;TWorker&gt; | undefined = undefined&gt;(options: WorkerBindingOptions&lt;TWorker, TExportName&gt;): WorkerBinding&lt;TWorker, NoInfer&lt;TExportName&gt;&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/">Worker</a>.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>worker: TWorker</code></dt>
<dd>The name or definition of the Worker to bind to. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.</dd>

<dt><code>exportName?: TExportName</code></dt>
<dd>The name of the export to bind to. Defaults to the default export.</dd>

<dt><code>props?: Record&lt;string, unknown&gt;</code></dt>
<dd>Properties made available to the bound Worker as <code>ctx.props</code>.</dd>

<dt><code>dev?: BindingDevOptions</code></dt>
<dd>Options that only apply during local development.</dd></dl></details>



</details>

<details>

<summary>worker: apiWorker, (worker reference)</summary>



<code>worker</code>Required<a href="#config-cross-worker-web-bindings-worker-default-worker">Link to worker</a>

<code>worker: TWorker</code>

The name or definition of the Worker to bind to. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.

</details>

<details>

<summary>exportName: "Admin", (exportName reference)</summary>



<code>exportName</code>Optional<a href="#config-cross-worker-web-bindings-worker-default-exportname">Link to exportName</a>

<code>exportName?: TExportName</code>

The name of the export to bind to. Defaults to the default export.

</details>

}),

<details>

<summary>COUNTERS: bindings.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-cross-worker-web-bindings-durableobject-all">Link to durableObject</a>

<code>durableObject&lt;TWorker extends WorkerReference, TExportName extends DurableObjectExportName&lt;TWorker&gt;&gt;(options: DurableObjectBindingOptions&lt;TWorker, TExportName&gt;): DurableObjectBinding&lt;TWorker, NoInfer&lt;TExportName&gt;&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/durable-objects/api/">Durable Object</a> class.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>worker: TWorker</code></dt>
<dd>The name or definition of the Worker that exports the class. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.</dd>

<dt><code>exportName: TExportName</code></dt>
<dd>The exported class name of the Durable Object.</dd></dl></details>



</details>

<details>

<summary>worker: apiWorker, (worker reference)</summary>



<code>worker</code>Required<a href="#config-cross-worker-web-bindings-durableobject-all-worker">Link to worker</a>

<code>worker: TWorker</code>

The name or definition of the Worker that exports the class. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.

</details>

<details>

<summary>exportName: "Counter", (exportName reference)</summary>



<code>exportName</code>Required<a href="#config-cross-worker-web-bindings-durableobject-all-exportname">Link to exportName</a>

<code>exportName: TExportName</code>

The exported class name of the Durable Object.

</details>

}),

},

},

});

Import the other configuration file with its `.ts` extension. Node.js loads `cloudflare.config.ts` with its own module resolution, which does not add extensions. An import without the extension fails with a `Cannot find module` error (`ERR_MODULE_NOT_FOUND`). Because API commands also load the nearest configuration file, the error breaks ordinary API commands in that directory too.

TypeScript rejects unknown export names. It also infers the `API` Remote Procedure Call (RPC) methods and the Durable Object stub type from the imported entrypoint.

Use a Worker name when the target definition cannot be imported. TypeScript can validate the binding shape, but it cannot validate the remote export name.

## Declare triggers

Each `triggers` method returns a typed event declaration. Add these values to the `worker.triggers` array.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { defineConfig, triggers } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-triggers-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-triggers-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-triggers-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-triggers-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-triggers-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>triggers: [ (triggers reference)</summary>



<code>triggers</code>Optional<a href="#config-triggers-workerconfig-triggers">Link to triggers</a>

<code>triggers?: Trigger[]</code>

Event triggers that invoke the Worker: fetch routes, queue consumers, cron schedules, Email Routing addresses, and raw sockets. Create entries with <code>triggers.fetch()</code>, <code>triggers.queue()</code>, <code>triggers.scheduled()</code>, <code>triggers.email()</code>, or <code>triggers.connect()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-triggers">Declare triggers</a>.

</details>

<details>

<summary>triggers.fetch({ (fetch reference)</summary>



<code>fetch</code>Builder<a href="#config-triggers-triggers-fetch-default">Link to fetch</a>

<code>fetch(options: FetchTriggerOptions): FetchTrigger;</code>

A trigger that invokes the Worker's <code>fetch()</code> handler for requests that match a <a href="https://developers.cloudflare.com/workers/configuration/routing/routes/">route</a>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>pattern: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/routing/routes/">route</a> pattern, such as <code>"example.com/*"</code>.</dd>

<dt><code>zone?: string</code></dt>
<dd>The name or ID of the zone that the pattern belongs to. Required when the pattern is ambiguous.</dd></dl></details>



</details>

<details>

<summary>pattern: "api.example.com/*", (pattern reference)</summary>



<code>pattern</code>Required<a href="#config-triggers-triggers-fetch-default-pattern">Link to pattern</a>

<code>pattern: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/routing/routes/">route</a> pattern, such as <code>"example.com/*"</code>.

</details>

<details>

<summary>zone: "example.com", (zone reference)</summary>



<code>zone</code>Optional<a href="#config-triggers-triggers-fetch-default-zone">Link to zone</a>

<code>zone?: string</code>

The name or ID of the zone that the pattern belongs to. Required when the pattern is ambiguous.

</details>

}),

<details>

<summary>triggers.queue({ (queue reference)</summary>



<code>queue</code>Builder<a href="#config-triggers-triggers-queue-default">Link to queue</a>

<code>queue(options: QueueConsumerTriggerOptions): QueueConsumerTrigger;</code>

A trigger that invokes the Worker's <code>queue()</code> handler when messages arrive on a <a href="https://developers.cloudflare.com/queues/">queue</a>.

<details>

<summary>Options (8)</summary>



<dl>

<dt><code>name: string</code></dt>
<dd>The name of the queue to consume.</dd>

<dt><code>deadLetterQueue?: string</code></dt>
<dd>The name of the <a href="https://developers.cloudflare.com/queues/configuration/dead-letter-queues/">dead letter queue</a> for messages that fail to be consumed.</dd>

<dt><code>maxBatchSize?: number</code></dt>
<dd>The maximum number of messages per batch.</dd>

<dt><code>maxBatchTimeout?: number</code></dt>
<dd>The maximum number of seconds to wait to fill a batch with messages.</dd>

<dt><code>maxConcurrency?: number</code></dt>
<dd>The maximum number of concurrent consumer invocations. If unset, the consumer scales to keep up with the message backlog. Refer to <a href="https://developers.cloudflare.com/queues/configuration/consumer-concurrency/">Consumer concurrency</a>.</dd>

<dt><code>maxRetries?: number</code></dt>
<dd>The maximum number of retries for each message.</dd>

<dt><code>retryDelay?: number</code></dt>
<dd>The number of seconds to wait before retrying a message.</dd>

<dt><code>visibilityTimeoutMs?: number</code></dt>
<dd>The number of milliseconds before pulled messages become visible again.</dd></dl></details>



</details>

<details>

<summary>name: "application-jobs", (name reference)</summary>



<code>name</code>Required<a href="#config-triggers-triggers-queue-default-name">Link to name</a>

<code>name: string</code>

The name of the queue to consume.

</details>

<details>

<summary>maxBatchSize: 10, (maxBatchSize reference)</summary>



<code>maxBatchSize</code>Optional<a href="#config-triggers-triggers-queue-default-maxbatchsize">Link to maxBatchSize</a>

<code>maxBatchSize?: number</code>

The maximum number of messages per batch.

</details>

<details>

<summary>maxRetries: 3, (maxRetries reference)</summary>



<code>maxRetries</code>Optional<a href="#config-triggers-triggers-queue-default-maxretries">Link to maxRetries</a>

<code>maxRetries?: number</code>

The maximum number of retries for each message.

</details>

}),

<details>

<summary>triggers.scheduled({ schedule: "0 * * * *" }), (scheduled, schedule reference)</summary>



<code>scheduled</code>Builder<a href="#config-triggers-triggers-scheduled-default">Link to scheduled</a>

<code>scheduled(options: ScheduledTriggerOptions): ScheduledTrigger;</code>

A trigger that invokes the Worker's <code>scheduled()</code> handler on a <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/">cron schedule</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>schedule: string</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.</dd>

</dl></details>



<code>schedule</code>Required<a href="#config-triggers-triggers-scheduled-default">Link to schedule</a>

<code>schedule: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions">cron expression</a> that sets the schedule, such as <code>"0 * * * *"</code>.

</details>

<details>

<summary>triggers.email({ addresses: ["support@example.com"] }), (email, addresses reference)</summary>



<code>email</code>Builder<a href="#config-triggers-triggers-email-default">Link to email</a>

<code>email(options: EmailTriggerOptions): EmailTrigger;</code>

A trigger that invokes the Worker's <code>email()</code> handler for email that <a href="https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/">Email Routing</a> receives at the given addresses.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>addresses: string[]</code></dt>
<dd>The <a href="https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/">Email Routing</a> addresses that the Worker handles. Each entry is a recipient address, such as <code>"support@example.com"</code>, or a catch-all, such as <code>"*@example.com"</code>.</dd>

</dl></details>



<code>addresses</code>Required<a href="#config-triggers-triggers-email-default">Link to addresses</a>

<code>addresses: string[]</code>

The <a href="https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/">Email Routing</a> addresses that the Worker handles. Each entry is a recipient address, such as <code>"support@example.com"</code>, or a catch-all, such as <code>"*@example.com"</code>.

</details>

<details>

<summary>triggers.connect({ protocol: "tcp", port: 5432 }), (connect, protocol, port reference)</summary>



<code>connect</code>Builder<a href="#config-triggers-triggers-connect-default">Link to connect</a>

<code>connect(options: ConnectTriggerOptions): ConnectTrigger;</code>

A trigger that invokes the Worker's <a href="https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/"><code>connect()</code> handler</a> for TCP or UDP connections on a port.

<details>

<summary>Options (6)</summary>



<dl>

<dt><code>port: number</code></dt>
<dd>The port to listen on.</dd>

<dt><code>address?: string</code></dt>
<dd>The address to bind to.</dd>

<dt><code>protocol: "tcp"</code></dt>
<dd>The transport protocol.</dd>

<dt><code>protocol: "udp"</code></dt>
<dd>The transport protocol.</dd>

<dt><code>idleTimeoutMs?: number</code></dt>
<dd>The idle timeout in milliseconds after which a peer flow is closed.</dd>

<dt><code>maxPendingBytes?: number</code></dt>
<dd>The maximum number of pending datagram bytes per peer flow.</dd></dl></details>



<code>protocol</code>Required<a href="#config-triggers-triggers-connect-default">Link to protocol</a>

<code>protocol: "tcp" | "udp"</code>

The transport protocol.

<code>port</code>Required<a href="#config-triggers-triggers-connect-default">Link to port</a>

<code>port: number</code>

The port to listen on.

</details>

],

},

});

The builder provides these trigger methods:

| Method | Event |
| --- | --- |
| `fetch` | A route receives HTTP traffic |
| `queue` | A queue delivers messages |
| `scheduled` | A cron schedule runs |
| `email` | Email Routing receives matching email |
| `connect` | TCP or UDP traffic reaches the configured port |

Set `protocol` to `"tcp"` or `"udp"` in `triggers.connect()`. UDP triggers also accept `idleTimeoutMs` and `maxPendingBytes`.

Triggers control which events invoke a Worker. They do not create `env` bindings. TypeScript checks the options for each trigger, while Workers runtime types provide the handler signatures.

## Declare exports

The `worker.exports` map describes how the platform manages module exports. Each key must match the `default` export or a named class exported by the entrypoint.

Use `exports.worker()` to configure a `WorkerEntrypoint`. It accepts an optional per-entrypoint cache setting. Use `exports.durableObject()` to declare a Durable Object class and its lifecycle state. Use `exports.workflow()` to declare a class that extends `WorkflowEntrypoint`.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { defineConfig, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-exports-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-exports-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "example-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-exports-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-exports-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-exports-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-exports-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>default: exports.worker({ cache: { enabled: false } }), (worker, cache, enabled reference)</summary>



<code>worker</code>Builder<a href="#config-exports-exports-worker-default">Link to worker</a>

<code>worker(options?: WorkerEntrypointExportOptions): WorkerEntrypointExport;</code>

An <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints">entrypoint</a> that the Worker exports, either the default export or a <code>WorkerEntrypoint</code> class.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.</dd></dl></details>



<code>cache</code>Optional<a href="#config-exports-exports-worker-default">Link to cache</a>

<code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code>

<a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.

<code>enabled</code>Required<a href="#config-exports-exports-worker-default">Link to enabled</a>

<code>enabled: boolean</code>

Whether caching is enabled.

</details>

<details>

<summary>Admin: exports.worker({ cache: { enabled: true } }), (worker, cache, enabled reference)</summary>



<code>worker</code>Builder<a href="#config-exports-exports-worker-default-2">Link to worker</a>

<code>worker(options?: WorkerEntrypointExportOptions): WorkerEntrypointExport;</code>

An <a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints">entrypoint</a> that the Worker exports, either the default export or a <code>WorkerEntrypoint</code> class.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code></dt>
<dd><a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.</dd></dl></details>



<code>cache</code>Optional<a href="#config-exports-exports-worker-default-2">Link to cache</a>

<code>cache?: { /** Whether caching is enabled. */ enabled: boolean; }</code>

<a href="https://developers.cloudflare.com/workers/cache/configuration/#per-entrypoint-caching">Workers Cache</a> settings for the entrypoint, which override the Worker's <code>cache</code> settings.

<code>enabled</code>Required<a href="#config-exports-exports-worker-default-2">Link to enabled</a>

<code>enabled: boolean</code>

Whether caching is enabled.

</details>

<details>

<summary>Counter: exports.durableObject({ storage: "sqlite" }), (durableObject, storage reference)</summary>



<code>durableObject</code>Builder<a href="#config-exports-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



<code>storage</code>Required<a href="#config-exports-exports-durableobject-created">Link to storage</a>

<code>storage: "sqlite" | "legacy-kv"</code>

The SQLite storage backend, recommended for new classes. The key-value storage backend, for namespaces that already use it.

</details>

<details>

<summary>OrderWorkflow: exports.workflow({ (workflow reference)</summary>



<code>workflow</code>Builder<a href="#config-exports-exports-workflow-default">Link to workflow</a>

<code>workflow(options: WorkflowExportOptions): WorkflowExport;</code>

A <a href="https://developers.cloudflare.com/workflows/build/workers-api/#declare-workflows-in-exports">Workflow</a> that the Worker exports. The export must be a class that extends <code>WorkflowEntrypoint</code>.

<details>

<summary>Options (7)</summary>



<dl>

<dt><code>events?: ArtifactsEventSubscription[]</code></dt>
<dd>The <a href="https://developers.cloudflare.com/artifacts/guides/event-subscriptions/">Artifacts events</a> that start instances of the Workflow.</dd>

<dt><code>name: string</code></dt>
<dd>The name of the Workflow.</dd>

<dt><code>limits?: { /** * The maximum number of * [steps](https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits) * that an instance can run. */ steps?: number; }</code></dt>
<dd>Limits for instances of the Workflow.</dd>

<dt><code>concurrency?: { /** * The maximum number of instances that can * [run at the same time](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits). */ limit?: number; }</code></dt>
<dd>Concurrency settings for the Workflow.</dd>

<dt><code>schedules?: string | string[]</code></dt>
<dd><a href="https://developers.cloudflare.com/workflows/build/trigger-workflows/#schedule-a-workflow-directly">Cron schedules</a> that start instances of the Workflow.</dd>

<dt><code>defaultRetention?: { /** * The retention period for instances that completed successfully or were * terminated. */ successRetention?: number | string; /** The retention period for instances that errored. */ errorRetention?: number | string; }</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workflows/build/workers-api/#default-instance-retention">default retention</a> for instances of the Workflow, used when an instance does not set its own. Values are milliseconds or a duration string, such as <code>"3 days"</code>.</dd>

<dt><code>jurisdiction?: (typeof WORKFLOW_JURISDICTIONS)[number]</code></dt>
<dd>The <a href="https://developers.cloudflare.com/workflows/reference/data-location/">jurisdiction</a> that the Workflow's instances run and store data in. It cannot be changed after the Workflow is created.</dd></dl></details>



</details>

<details>

<summary>name: "order-workflow", (name reference)</summary>



<code>name</code>Required<a href="#config-exports-exports-workflow-default-name">Link to name</a>

<code>name: string</code>

The name of the Workflow.

</details>

<details>

<summary>limits: { steps: 100 }, (limits, steps reference)</summary>



<code>limits</code>Optional<a href="#config-exports-exports-workflow-default-limits">Link to limits</a>

<code>limits?: { /** * The maximum number of * [steps](https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits) * that an instance can run. */ steps?: number; }</code>

Limits for instances of the Workflow.

<code>steps</code>Optional<a href="#config-exports-exports-workflow-default-limits">Link to steps</a>

<code>steps?: number</code>

The maximum number of <a href="https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits">steps</a> that an instance can run.

</details>

<details>

<summary>concurrency: { limit: 10 }, (concurrency, limit reference)</summary>



<code>concurrency</code>Optional<a href="#config-exports-exports-workflow-default-concurrency">Link to concurrency</a>

<code>concurrency?: { /** * The maximum number of instances that can * [run at the same time](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits). */ limit?: number; }</code>

Concurrency settings for the Workflow.

<code>limit</code>Optional<a href="#config-exports-exports-workflow-default-concurrency">Link to limit</a>

<code>limit?: number</code>

The maximum number of instances that can <a href="https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits">run at the same time</a>.

</details>

<details>

<summary>defaultRetention: { (defaultRetention reference)</summary>



<code>defaultRetention</code>Optional<a href="#config-exports-exports-workflow-default-defaultretention">Link to defaultRetention</a>

<code>defaultRetention?: { /** * The retention period for instances that completed successfully or were * terminated. */ successRetention?: number | string; /** The retention period for instances that errored. */ errorRetention?: number | string; }</code>

The <a href="https://developers.cloudflare.com/workflows/build/workers-api/#default-instance-retention">default retention</a> for instances of the Workflow, used when an instance does not set its own. Values are milliseconds or a duration string, such as <code>"3 days"</code>.

</details>

<details>

<summary>successRetention: "3 days", (successRetention reference)</summary>



<code>successRetention</code>Optional<a href="#config-exports-exports-workflow-default-defaultretention-successretention">Link to successRetention</a>

<code>successRetention?: number | string</code>

The retention period for instances that completed successfully or were terminated.

</details>

<details>

<summary>errorRetention: "7 days", (errorRetention reference)</summary>



<code>errorRetention</code>Optional<a href="#config-exports-exports-workflow-default-defaultretention-errorretention">Link to errorRetention</a>

<code>errorRetention?: number | string</code>

The retention period for instances that errored.

</details>

},

}),

},

},

});

The builders describe exported code. They do not create JavaScript exports. The entrypoint must still export `Admin`, `Counter`, and `OrderWorkflow`.

`exports.workflow()` requires a `name`, which must be unique within the account. It also accepts `limits.steps`, `concurrency.limit` to cap how many instances of the Workflow run at the same time (refer to [Concurrency limits](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits)), `schedules` for cron schedules that start instances, `defaultRetention`, and `jurisdiction`. Retention values accept milliseconds or a duration string, such as `"3 days"`. `jurisdiction` restricts where the instances of the Workflow run and store data, and cannot be changed after the Workflow is created. Refer to [Data location](https://developers.cloudflare.com/workflows/reference/data-location/).

To bind to a Workflow, from the same Worker or another one, use `bindings.workflow()`. It requires the Workflow's `name`, the `worker` that defines it (a Worker name or a Worker definition), and the `exportName` of its class, such as `bindings.workflow({ name: "order-workflow", worker: "example-worker", exportName: "OrderWorkflow" })`.

### Manage Durable Object lifecycle

The `exports` map replaces an ordered Durable Object migration history. Keep live classes in the map. Add temporary tombstones when a class is deleted, renamed, or transferred.

The key of each entry is the Durable Object class name. The `state` field selects the valid lifecycle options:

| State | Purpose |
| --- | --- |
| `created` or omitted | Declares a live class with `sqlite` or `legacy-kv` storage |
| `deleted` | Retires a namespace after its class is removed |
| `renamed` | Renames the key to the live class named by `renamedTo` |
| `expecting-transfer` | Prepares the destination Worker to receive a namespace from `transferFrom` |
| `transferred` | Transfers ownership to the same-account Worker named by `transferredTo` |

Use `sqlite` for new classes. A live or incoming class that uses `sqlite` can attach a Container definition. You cannot attach a Container to a `legacy-kv` class or a tombstone.

#### Distinguish exports from bindings

Exports and bindings serve different purposes:

| Configuration | Purpose |
| --- | --- |
| `exports.Counter` | Declares the class and manages its namespace lifecycle |
| `env.COUNTERS` | Injects a namespace binding under `env.COUNTERS` |
| `ctx.exports.Counter` | Accesses a class exported by the same Worker without an `env` binding |

Live Durable Object exports become typed properties on `ctx.exports`. A Worker does not need an `env` binding to call its own class.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { defineConfig, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-ctx-exports-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-ctx-exports-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "counter-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-ctx-exports-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-ctx-exports-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-ctx-exports-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>compatibilityFlags: ["enable_ctx_exports"], (compatibilityFlags reference)</summary>



<code>compatibilityFlags</code>Optional<a href="#config-ctx-exports-workerconfig-compatibilityflags">Link to compatibilityFlags</a>

<code>compatibilityFlags?: string[]</code>

<a href="https://developers.cloudflare.com/workers/configuration/compatibility-flags/">Compatibility flags</a> that turn individual runtime behavior changes on or off, regardless of <code>compatibilityDate</code>.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-ctx-exports-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>Counter: exports.durableObject({ storage: "sqlite" }), (durableObject, storage reference)</summary>



<code>durableObject</code>Builder<a href="#config-ctx-exports-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



<code>storage</code>Required<a href="#config-ctx-exports-exports-durableobject-created">Link to storage</a>

<code>storage: "sqlite" | "legacy-kv"</code>

The SQLite storage backend, recommended for new classes. The key-value storage backend, for namespaces that already use it.

</details>

},

},

});

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";

export class Counter extends DurableObject {
	getValue() {
		return this.ctx.storage.get("value");
	}
}

export default {
	async fetch(_request, _env, ctx) {
		const id = ctx.exports.Counter.idFromName("global");
		const stub = ctx.exports.Counter.get(id);
		return Response.json({ value: await stub.getValue() });
	},
};
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";

export class Counter extends DurableObject {
	getValue() {
		return this.ctx.storage.get<number>("value");
	}
}

export default {
	async fetch(_request, _env, ctx) {
		const id = ctx.exports.Counter.idFromName("global");
		const stub = ctx.exports.Counter.get(id);
		return Response.json({ value: await stub.getValue() });
	},
} satisfies ExportedHandler<Env>;
```

The generated types include live and incoming Durable Object exports. Tombstones do not appear on `ctx.exports`.

#### Rename or delete a class

A rename keeps the old name as a tombstone. The destination name must appear as a live entry in the same map. Remove the old class from the Worker code.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { defineConfig, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-rename-delete-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-rename-delete-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "counter-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-rename-delete-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-rename-delete-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-rename-delete-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-rename-delete-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>Counter: exports.durableObject({ storage: "sqlite" }), (durableObject, storage reference)</summary>



<code>durableObject</code>Builder<a href="#config-rename-delete-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



<code>storage</code>Required<a href="#config-rename-delete-exports-durableobject-created">Link to storage</a>

<code>storage: "sqlite" | "legacy-kv"</code>

The SQLite storage backend, recommended for new classes. The key-value storage backend, for namespaces that already use it.

</details>

<details>

<summary>OldCounter: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-rename-delete-exports-durableobject-renamed">Link to durableObject</a>

<code>durableObject(options: DurableObjectRenamedExportOptions): DurableObjectRenamedExport;</code>

A Durable Object class <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#rename-a-durable-object-class">renamed</a> to the live class named by <code>renamedTo</code>.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>state: "renamed"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>renamedTo: string</code></dt>
<dd>The new name of the class, which must have a live entry in <code>exports</code>.</dd>

</dl></details>



</details>

<details>

<summary>state: "renamed", (state reference)</summary>



<code>state</code>Required<a href="#config-rename-delete-exports-durableobject-renamed-state">Link to state</a>

<code>state: "renamed"</code>

The lifecycle state of the class.

</details>

<details>

<summary>renamedTo: "Counter", (renamedTo reference)</summary>



<code>renamedTo</code>Required<a href="#config-rename-delete-exports-durableobject-renamed-renamedto">Link to renamedTo</a>

<code>renamedTo: string</code>

The new name of the class, which must have a live entry in <code>exports</code>.

</details>

}),

<details>

<summary>UnusedCounter: exports.durableObject({ state: "deleted" }), (durableObject, state reference)</summary>



<code>durableObject</code>Builder<a href="#config-rename-delete-exports-durableobject-deleted">Link to durableObject</a>

<code>durableObject(options: DurableObjectDeletedExportOptions): DurableObjectDeletedExport;</code>

A deleted Durable Object class, whose namespace and data are <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#delete-a-durable-object-class">permanently deleted</a>.

<details>

<summary>Options (1)</summary>



<dl>

<dt><code>state: "deleted"</code></dt>
<dd>The lifecycle state of the class.</dd></dl></details>



<code>state</code>Required<a href="#config-rename-delete-exports-durableobject-deleted">Link to state</a>

<code>state: "deleted"</code>

The lifecycle state of the class.

</details>

},

},

});

Before you delete a namespace, remove every binding to that class. The uploaded Worker must not export a class marked as `deleted`.

Deployment responses identify stale tombstones that are safe to remove. Keep each tombstone until it appears in that response, then remove it from the map. You do not need to retain the complete migration history.

#### Transfer a class between Workers

A namespace transfer uses two deployments. Both Workers must use the same Cloudflare account.

First, deploy the destination Worker with an incoming live entry:

Select a highlighted line to show its type and description below it.

destination/cloudflare.config.ts

Expand allCopy

import { defineConfig, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-transfer-destination-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-transfer-destination-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "destination-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-transfer-destination-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-transfer-destination-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-transfer-destination-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-transfer-destination-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>Counter: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-transfer-destination-exports-durableobject-expecting-transfer">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectExpectingTransferExportOptions&lt;TContainer&gt;): DurableObjectExpectingTransferExport&lt;TContainer&gt;;</code>

A Durable Object class that <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#transfer-a-durable-object-class-between-workers">receives</a> a namespace from another Worker. It becomes a live class when the other Worker deploys its <code>"transferred"</code> entry.

<details>

<summary>Options (5)</summary>



<dl>

<dt><code>state: "expecting-transfer"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>transferFrom: string</code></dt>
<dd>The name of the Worker to transfer the namespace from.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



</details>

<details>

<summary>state: "expecting-transfer", (state reference)</summary>



<code>state</code>Required<a href="#config-transfer-destination-exports-durableobject-expecting-transfer-state">Link to state</a>

<code>state: "expecting-transfer"</code>

The lifecycle state of the class.

</details>

<details>

<summary>storage: "sqlite", (storage reference)</summary>



<code>storage</code>Required<a href="#config-transfer-destination-exports-durableobject-expecting-transfer-storage">Link to storage</a>

<code>storage: "sqlite" | "legacy-kv"</code>

The SQLite storage backend, recommended for new classes. The key-value storage backend, for namespaces that already use it.

</details>

<details>

<summary>transferFrom: "source-worker", (transferFrom reference)</summary>



<code>transferFrom</code>Required<a href="#config-transfer-destination-exports-durableobject-expecting-transfer-transferfrom">Link to transferFrom</a>

<code>transferFrom: string</code>

The name of the Worker to transfer the namespace from.

</details>

}),

},

},

});

Then deploy the source Worker with a transfer tombstone:

Select a highlighted line to show its type and description below it.

source/cloudflare.config.ts

Expand allCopy

import { defineConfig, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-transfer-source-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-transfer-source-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "source-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-transfer-source-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-transfer-source-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-transfer-source-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-transfer-source-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>Counter: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-transfer-source-exports-durableobject-transferred">Link to durableObject</a>

<code>durableObject(options: DurableObjectTransferredExportOptions): DurableObjectTransferredExport;</code>

A Durable Object class whose namespace is <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#transfer-a-durable-object-class-between-workers">transferred</a> to another Worker in the same account. The other Worker must first deploy an <code>"expecting-transfer"</code> entry.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>state: "transferred"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>transferredTo: string</code></dt>
<dd>The name of the Worker to transfer the namespace to.</dd></dl></details>



</details>

<details>

<summary>state: "transferred", (state reference)</summary>



<code>state</code>Required<a href="#config-transfer-source-exports-durableobject-transferred-state">Link to state</a>

<code>state: "transferred"</code>

The lifecycle state of the class.

</details>

<details>

<summary>transferredTo: "destination-worker", (transferredTo reference)</summary>



<code>transferredTo</code>Required<a href="#config-transfer-source-exports-durableobject-transferred-transferredto">Link to transferredTo</a>

<code>transferredTo: string</code>

The name of the Worker to transfer the namespace to.

</details>

}),

},

},

});

Lifecycle changes take effect when a version is deployed, not when it is uploaded. Deploy an export-changing version to 100% of traffic before you split traffic with other versions. The platform rejects split deployments whose versions disagree about `exports`.

### Attach a Container

Define a Container once. Reference it from a Durable Object export and add it to the top-level `containers` array.

Select a highlighted line to show its type and description below it.

cloudflare.config.ts

Expand allCopy

import { bindings, defineConfig, defineContainer, exports } from "cf/config";

import \* as entrypoint from "./src/index.ts" with { type: "cf-worker" };

<details>

<summary>const imageProcessor = defineContainer({ (defineContainer reference)</summary>



<code>defineContainer</code>Function<a href="#config-container-definecontainer">Link to defineContainer</a>

<code>defineContainer&lt;T extends ConfigInput&lt;ContainerConfig&gt;&gt;(config: T): T;</code>

Defines a Container application that you can list in <code>containers</code> in <code>defineConfig()</code> or attach to a Durable Object export with its <code>container</code> option.

</details>

name: "image-processor",

image: { dockerfile: "./Dockerfile" },

instanceType: "lite",

maxInstances: 1,

});

<details>

<summary>export default defineConfig({ (defineConfig reference)</summary>



<code>defineConfig</code>Function<a href="#config-container-defineconfig">Link to defineConfig</a>

<code>defineConfig&lt;T extends ConfigInput&lt;CloudflareConfig&gt;&gt;(config: T): T;</code>

Defines the default export of <code>cloudflare.config.ts</code>. Pass a configuration object, a promise that resolves to one, or a function that receives the config context (<code>isPreview</code> and <code>mode</code>) and returns either.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>accountId?: string</code></dt>
<dd>The ID of the Cloudflare account to use. The <code>CLOUDFLARE_ACCOUNT_ID</code> environment variable takes precedence, but a deploy fails if they differ.</dd>

<dt><code>complianceRegion?: "public" | "fedramp-high"</code></dt>
<dd>The compliance region to use for API requests. The <code>CLOUDFLARE_COMPLIANCE_REGION</code> environment variable takes precedence.</dd>

<dt><code>worker?: ConfigInput&lt;WorkerConfig&gt;</code></dt>
<dd>The project's Worker.</dd>

<dt><code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code></dt>
<dd>The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.</dd>

</dl></details>



</details>

<details>

<summary>worker: { (worker reference)</summary>



<code>worker</code>Optional<a href="#config-container-cloudflareconfig-worker">Link to worker</a>

<code>worker?: ConfigInput&lt;WorkerConfig&gt;</code>

The project's Worker.

</details>

<details>

<summary>name: "image-worker", (name reference)</summary>



<code>name</code>Required<a href="#config-container-workerconfig-name">Link to name</a>

<code>name: string</code>

The name of the Worker.

</details>

<details>

<summary>entrypoint, (entrypoint reference)</summary>



<code>entrypoint</code>Optional<a href="#config-container-workerconfig-entrypoint">Link to entrypoint</a>

<code>entrypoint?: string | WorkerModule</code>

The Worker's entrypoint module. Import it with the <code>cf-worker</code> import attribute so that types are inferred from it, or set its path. Omit it for a Worker that only serves static assets.

</details>

<details>

<summary>compatibilityDate: "&lt;COMPATIBILITY_DATE&gt;", (compatibilityDate reference)</summary>



<code>compatibilityDate</code>Required<a href="#config-container-workerconfig-compatibilitydate">Link to compatibilityDate</a>

<code>compatibilityDate: string</code>

The <a href="https://developers.cloudflare.com/workers/configuration/compatibility-dates/">compatibility date</a> in <code>yyyy-mm-dd</code> format. The Worker gets the runtime behavior changes made up to this date.

</details>

<details>

<summary>exports: { (exports reference)</summary>



<code>exports</code>Optional<a href="#config-container-workerconfig-exports">Link to exports</a>

<code>exports?: Record&lt;string, Export&gt;</code>

Settings for the Worker's exports, keyed by export name: <code>default</code> or the name of an exported class. Create entries with <code>exports.worker()</code>, <code>exports.durableObject()</code>, or <code>exports.workflow()</code>. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-exports">Declare exports</a>.

</details>

<details>

<summary>ImageProcessor: exports.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-container-exports-durableobject-created">Link to durableObject</a>

<code>durableObject&lt;TContainer extends ContainerDefinition | undefined = undefined&gt;(options: DurableObjectCreatedExportOptions&lt;TContainer&gt;): DurableObjectCreatedExport&lt;TContainer&gt;;</code>

A <a href="https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/#define-a-durable-object-class">Durable Object</a> class that the Worker exports.

<details>

<summary>Options (4)</summary>



<dl>

<dt><code>state?: "created"</code></dt>
<dd>The lifecycle state of the class.</dd>

<dt><code>storage: "sqlite"</code></dt>
<dd>The SQLite storage backend, recommended for new classes.</dd>

<dt><code>container?: TContainer</code></dt>
<dd>The Container application to attach to the Durable Object, from <code>defineContainer()</code>.</dd>

<dt><code>storage: "legacy-kv"</code></dt>
<dd>The key-value storage backend, for namespaces that already use it.</dd></dl></details>



</details>

<details>

<summary>storage: "sqlite", (storage reference)</summary>



<code>storage</code>Required<a href="#config-container-exports-durableobject-created-storage">Link to storage</a>

<code>storage: "sqlite" | "legacy-kv"</code>

The SQLite storage backend, recommended for new classes. The key-value storage backend, for namespaces that already use it.

</details>

<details>

<summary>container: imageProcessor, (container reference)</summary>



<code>container</code>Optional<a href="#config-container-exports-durableobject-created-container">Link to container</a>

<code>container?: TContainer</code>

The Container application to attach to the Durable Object, from <code>defineContainer()</code>.

</details>

}),

},

<details>

<summary>env: { (env reference)</summary>



<code>env</code>Optional<a href="#config-container-workerconfig-env">Link to env</a>

<code>env?: Record&lt;string, Binding | false | null | undefined&gt;</code>

Bindings on the Worker's <code>env</code> object, keyed by name. Create entries with the <code>bindings</code> methods, such as <code>bindings.kv()</code>. Entries set to <code>false</code>, <code>null</code>, or <code>undefined</code> are omitted, so bindings can be included conditionally. Refer to <a href="https://developers.cloudflare.com/cf/projects/cloudflare-config/#declare-bindings">Declare bindings</a>.

</details>

<details>

<summary>IMAGE_PROCESSOR: bindings.durableObject({ (durableObject reference)</summary>



<code>durableObject</code>Builder<a href="#config-container-bindings-durableobject-all">Link to durableObject</a>

<code>durableObject&lt;TWorker extends WorkerReference, TExportName extends DurableObjectExportName&lt;TWorker&gt;&gt;(options: DurableObjectBindingOptions&lt;TWorker, TExportName&gt;): DurableObjectBinding&lt;TWorker, NoInfer&lt;TExportName&gt;&gt;;</code>

A binding to a <a href="https://developers.cloudflare.com/durable-objects/api/">Durable Object</a> class.

<details>

<summary>Options (2)</summary>



<dl>

<dt><code>worker: TWorker</code></dt>
<dd>The name or definition of the Worker that exports the class. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.</dd>

<dt><code>exportName: TExportName</code></dt>
<dd>The exported class name of the Durable Object.</dd></dl></details>



</details>

<details>

<summary>worker: "image-worker", (worker reference)</summary>



<code>worker</code>Required<a href="#config-container-bindings-durableobject-all-worker">Link to worker</a>

<code>worker: TWorker</code>

The name or definition of the Worker that exports the class. Pass the definition for typed bindings. For this Worker's own exports, use <code>ctx.exports</code> instead.

</details>

<details>

<summary>exportName: "ImageProcessor", (exportName reference)</summary>



<code>exportName</code>Required<a href="#config-container-bindings-durableobject-all-exportname">Link to exportName</a>

<code>exportName: TExportName</code>

The exported class name of the Durable Object.

</details>

}),

},

},

<details>

<summary>containers: [imageProcessor], (containers reference)</summary>



<code>containers</code>Optional<a href="#config-container-cloudflareconfig-containers">Link to containers</a>

<code>containers?: ConfigInput&lt;ContainerConfig&gt;[]</code>

The project's <a href="https://developers.cloudflare.com/containers/">Container</a> applications. Link each one to a Durable Object with the <code>container</code> option of <code>exports.durableObject()</code>.

</details>

});

Container names must be unique. Each Container can be linked to only one Durable Object export.

`cf deploy` applies supported Container application changes. `cf workers versions create` prepares images for Durable Object-managed Containers, but it does not apply Container applications.

## Set account defaults

Set `accountId` and `complianceRegion` at the top level of the default export. Supported compliance regions are `public` and `fedramp-high`.

For API commands, `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_COMPLIANCE_REGION` override these values. When neither the environment nor the configuration sets an account, `cf` resolves one from your credentials. For the full order, refer to [Select an account](https://developers.cloudflare.com/cf/get-started/#select-an-account).

For commands that deploy Build Output (`cf deploy`, `cf previews deploy`, `cf workers versions create`, and `cf workers triggers deploy`), `cf` reads `accountId` and `complianceRegion` from the Build Output instead of re-evaluating `cloudflare.config.ts`. If `CLOUDFLARE_ACCOUNT_ID` or `CLOUDFLARE_COMPLIANCE_REGION` is set to a different value from what Build Output recorded, the command fails before making any API requests, including with `--dry-run`.

`cf` searches from the current directory toward the filesystem root and uses the nearest `cloudflare.config.ts` file.

When an API command reads account defaults, `cf` executes the module and resolves the default export. If the default export is a function, `cf` calls it with `isPreview: false` and the mode passed with `--mode`. Without `--mode`, the mode is `undefined`, while a Vite build of the same project uses `production`. If `accountId` depends on the mode, pass `--mode` explicitly to API commands so they target the same account as your builds.

API commands do not evaluate nested `worker` or `containers` factories, and they do not validate Worker fields. Syntax errors, import errors, and top-level runtime errors in the module still break them.

## Select a mode

Pass `--mode <NAME>`, or `-m <NAME>`, to evaluate function-form configuration for a named mode. Project commands also pass the mode to the build:

```sh
cf build --mode staging
cf deploy --mode staging
```

When you omit `--mode`, the default depends on the tool that evaluates the configuration:

| Command | Default mode |
| --- | --- |
| `cf dev` with the Cloudflare Vite plugin | `development` |
| `cf build`, `cf deploy`, and other commands that build with Vite | `production` |
| `vitest` with the Workers Vitest integration | `test` |
| Commands that build with Wrangler | `undefined` |
| API commands, such as `cf d1 list` | `undefined` |

When `cf` runs a framework's own command, only Vite and Astro accept `--mode`. For other frameworks, the command stops with an error that says the detected command does not currently support `--mode`.

Build Output records the mode in its root `config.json`. A deploy with `--prebuilt` uses the recorded mode unless you pass `--mode`, which must match it. For the rule and examples, refer to [Deploy a prebuilt build](https://developers.cloudflare.com/cf/projects/#deploy-a-prebuilt-build).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cf/projects/cloudflare-config/#page","headline":"Programmatic configuration","description":"Configure Workers projects with a typed cloudflare.config.ts file.","url":"https://developers.cloudflare.com/cf/projects/cloudflare-config/","inLanguage":"en","image":"https://developers.cloudflare.com/cf/projects/cloudflare-config/og.png?v=b3958a991af163a7","dateModified":"2026-09-29","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
