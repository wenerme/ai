---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use a configuration file to customize the development and deployment setup for your Worker project and other Developer Platform products.
title: Configuration
image: https://developers.cloudflare.com/workers/wrangler/configuration/og.png?v=757cd9bbad5852dd
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Configuration

Wrangler optionally uses a configuration file to customize the development and deployment setup for a Worker.

Note

As of Wrangler v3.91.0 Wrangler supports both JSON (`wrangler.json` or `wrangler.jsonc`) and TOML (`wrangler.toml`) for its configuration file. Prior to that version, only `wrangler.toml` was supported.

Cloudflare recommends using `wrangler.jsonc` for new projects, and some newer Wrangler features will only be available to projects using a JSON config file.

The format of Wrangler's configuration file is exactly the same across both languages, only the syntax differs.

You can use one of the many available online converters to easily switch between the two.

Throughout this page and the rest of Cloudflare's documentation, configuration snippets are provided as both JSON and TOML.

It is best practice to treat Wrangler's configuration file as the [source of truth](#source-of-truth) for configuring a Worker.

## Sample Wrangler configuration

```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	// Top-level configuration
	"name": "my-worker",
	"main": "src/index.js",
	"upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-12-22",
	"workers_dev": false,
	"route": {
		"pattern": "example.org/*",
		"zone_name": "example.org",
	},
	"kv_namespaces": [
		{
			"binding": "<MY_NAMESPACE>",
			"id": "<KV_ID>",
		},
	],
	"env": {
		"staging": {
			"name": "my-worker-staging",
			"route": {
				"pattern": "staging.example.org/*",
				"zone_name": "example.org",
			},
			"kv_namespaces": [
				{
					"binding": "<MY_NAMESPACE>",
					"id": "<STAGING_KV_ID>",
				},
			],
		},
	},
}
```

```toml
"$schema" = "./node_modules/wrangler/config-schema.json"
name = "my-worker"
main = "src/index.js"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-22"
workers_dev = false

[route]
pattern = "example.org/*"
zone_name = "example.org"

[[kv_namespaces]]
binding = "<MY_NAMESPACE>"
id = "<KV_ID>"

[env.staging]
name = "my-worker-staging"

  [env.staging.route]
  pattern = "staging.example.org/*"
  zone_name = "example.org"

  [[env.staging.kv_namespaces]]
  binding = "<MY_NAMESPACE>"
  id = "<STAGING_KV_ID>"
```

## Environments

You can define different configurations for a Worker using Wrangler [environments](https://developers.cloudflare.com/workers/wrangler/environments/). There is a default (top-level) environment and you can create named environments that provide environment-specific configuration.

These are defined under `[env.<name>]` keys, such as `[env.staging]` which you can then preview or deploy with the `-e` / `--env` flag in the `wrangler` commands like `npx wrangler deploy --env staging`.

The majority of keys are inheritable, meaning that top-level configuration can be used in environments. [Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/), such as `vars` or `kv_namespaces`, are not inheritable and need to be defined explicitly.

Further, there are a few keys that can *only* appear at the top-level.

Note

If you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), you select the environment at dev or build time via the `CLOUDFLARE_ENV` environment variable rather than the `--env` flag. Otherwise, environments are defined in your Worker config file as usual. For more detail on using environments with the Cloudflare Vite plugin, refer to the [plugin documentation](https://developers.cloudflare.com/workers/vite-plugin/reference/cloudflare-environments/).

## Automatic provisioning

Wrangler can automatically provision resources for you when you deploy your Worker without you having to create them ahead of time.

This currently works for the following resources: KV, R2, D1, Flagship, AI Search, Agent Memory, Dispatch Namespaces and Queues.

To use this feature, add bindings to your configuration file *without* adding resource IDs, or in the case of R2, a bucket name. Resources will be created with the name of your worker as the prefix.

```jsonc
{
	"kv_namespaces": [
		{
			"binding": "<MY_KV_NAMESPACE>",
		},
	],
}
```

```toml
[[kv_namespaces]]
binding = "<MY_KV_NAMESPACE>"
```

When you run `wrangler dev`, local resources will automatically be created which persist between runs. When you run `wrangler deploy`, resources will be created for you, and their IDs will be written back to your configuration file.

If you deploy a worker with resources and no resource IDs from the dashboard (for example, via GitHub), resources will be created, but their IDs will only be accessible via the dashboard. Currently, these resource IDs will not be written back to your repository.

## Top-level only keys

Top-level keys apply to the Worker as a whole (and therefore all environments). They cannot be defined within named environments.

- `keep_vars` `boolean` optional
  - Whether Wrangler should keep variables configured in the dashboard on deploy. Refer to [source of truth](#source-of-truth).
- `addresses` `string[]` optional
  - A list of inbound email addresses that [Email Routing](https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/#configure-rules-with-wrangler) routes to this Worker. Each entry is either a literal recipient address (for example, `support@example.com`) or a `*@domain` catch-all (for example, `*@example.com`). Catch-all entries support apex domains only. When you deploy the Worker or its triggers, Wrangler reconciles the Worker's managed Email Routing rules with this list.
- `send_metrics` `boolean` optional
  - Whether Wrangler should send usage data to Cloudflare for this project. Defaults to `true`. You can learn more about this in our [data policy ↗︎](https://github.com/cloudflare/workers-sdk/tree/main/packages/wrangler/telemetry.md).
- `dependencies_instrumentation` `object` optional
  - Configures npm package dependency instrumentation when deploying or uploading a Worker version. Defaults to enabled.
  - `enabled` `boolean` — Whether Wrangler should collect and send npm package dependency metadata (package names and versions). Defaults to `true`.
- `site` `object` optional deprecated
  - Refer to the [Workers Sites](#workers-sites) section below for more information. Use [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) instead.
  - This is not supported by the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).

## Inheritable keys

Inheritable keys are configurable at the top-level, and can be inherited (or overridden) by environment-specific configuration.

Note

At a minimum, the `name`, `main` and `compatibility_date` keys are required to deploy a Worker.

The `main` key is optional for assets-only Workers.

- `name` `string` required
  - The name of your Worker. Alphanumeric characters ( `a`, `b`, `c`, etc.) and dashes ( `-`) only. Do not use underscores ( `_`). Worker names can be up to 255 characters. If you plan to use a [`workers.dev` subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/), the name must be 63 characters or less and cannot start or end with a dash.
- `main` `string` required
  - The path to the entrypoint of your Worker that will be executed. For example: `./src/index.ts`.
- `compatibility_date` `string` required
  - A date in the form `yyyy-mm-dd`, which will be used to determine which version of the Workers runtime is used. Refer to [Compatibility dates](https://developers.cloudflare.com/workers/configuration/compatibility-dates/).
- `account_id` `string` optional
  - This is the ID of the account associated with your zone. You might have more than one account, so make sure to use the ID of the account associated with the zone/route you provide, if you provide one. It can also be specified through the `CLOUDFLARE_ACCOUNT_ID` environment variable.
- `compatibility_flags` `string[]` optional
  - A list of flags that enable features from upcoming features of the Workers runtime, usually used together with `compatibility_date`. Refer to [compatibility dates](https://developers.cloudflare.com/workers/configuration/compatibility-dates/).
- `workers_dev` `boolean` optional
  - Enables use of `*.workers.dev` subdomain to deploy your Worker. If you have a Worker that is only for `scheduled` events, you can set this to `false`. Defaults to `true` when the configuration has no `route` or `routes`, and `false` otherwise. Refer to [types of routes](#types-of-routes).
- `preview_urls` `boolean` optional
  - Enables Version URLs and `workers.dev` Preview URLs. If omitted, Wrangler does not change an existing setting. If no setting exists, its initial value depends on `workers_dev`. Refer to [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) and [Previews](https://developers.cloudflare.com/workers/previews/).
- `route` `Route` optional
  - A route that your Worker should be deployed to. Only one of `routes` or `route` is required. Refer to [types of routes](#types-of-routes).
- `routes` `Route[]` optional
  - An array of routes that your Worker should be deployed to. Only one of `routes` or `route` is required. Refer to [types of routes](#types-of-routes).
- `tsconfig` `string` optional
  - Path to a custom `tsconfig`.
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `triggers` `object` optional
  - Cron definitions to trigger a Worker's `scheduled` function. Refer to [triggers](#triggers).
- `rules` `Rule` optional
  - An ordered list of rules that define which modules to import, and what type to import them as. Wrangler appends built-in default rules for `Text` ( `**/*.txt`, `**/*.html`, `**/*.sql`), `Data` ( `**/*.bin`), and `CompiledWasm` ( `**/*.wasm`, `**/*.wasm?module`), so standard text, binary, and Wasm imports do not require custom rules. Add `rules` for non-default file extensions (such as `**/*.md`) or to override how a module is treated (for example, treating a `.js` file as an `ESModule` instead of `CommonJS`). Refer to [Bundling](#bundling).
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `build` `Build` optional
  - Configures a custom build step to be run by Wrangler when building your Worker. Refer to [Custom builds](#custom-builds).
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `no_bundle` `boolean` optional
  - Skip Wrangler's internal bundling and transpilation steps and deploy your Worker script directly. Your entry point must be ready to run in the Workers runtime without Wrangler transpiling TypeScript or bundling npm dependencies. Relative imports can still target supported modules uploaded alongside the entry point (matched by `rules`, with `find_additional_modules` defaulting to `true`). Refer to [Unbundled Workers](#unbundled-workers).
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `find_additional_modules` `boolean` optional
  - If true then Wrangler will traverse the file tree below `base_dir`. Any files that match `rules` will be included in the deployed Worker. Defaults to true if `no_bundle` is true, otherwise false. Can only be used with Module format Workers (not Service Worker format).
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `base_dir` `string` optional
  - The directory in which module "rules" should be evaluated when including additional files (via `find_additional_modules`) into a Worker deployment. Defaults to the directory containing the `main` entry point of the Worker if not specified.
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `preserve_file_names` `boolean` optional
  - Determines whether Wrangler will preserve the file names of additional modules bundled with the Worker. The default is to prepend filenames with a content hash. For example, `34de60b44167af5c5a709e62a4e20c4f18c9e3b6-favicon.ico`.
  - Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).
- `minify` `boolean` optional
  - Minify the Worker script before uploading.
  - If you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), `minify` is replaced by Vite's [`build.minify` ↗︎](https://vite.dev/config/build-options.html#build-minify).
- `keep_names` `boolean` optional
  - Wrangler uses esbuild to process the Worker code for development and deployment. This option allows you to specify whether esbuild should apply its [keepNames ↗︎](https://esbuild.github.io/api/#keep-names) logic to the code or not. Defaults to `true`.
- `logpush` `boolean` optional
  - Enables Workers Trace Events Logpush for a Worker. Any scripts with this property will automatically get picked up by the Workers Logpush job configured for your account. Defaults to `false`. Refer to [Workers Logpush](https://developers.cloudflare.com/workers/observability/logs/logpush/).
- `limits` `Limits` optional
  - Configures limits to be imposed on execution at runtime. Refer to [Limits](#limits).

* `observability` `object` optional
  - Configures automatic observability settings for telemetry data emitted from your Worker. Refer to [Observability](#observability).
* `assets` `Assets` optional
  - Configures static assets that will be served. Refer to [Assets](https://developers.cloudflare.com/workers/static-assets/binding/) for more details.
* `exports` `object` optional
  - Declares the Durable Object classes this Worker exports and their lifecycle state ( `created`, `deleted`, `renamed`, `transferred`, `expecting-transfer`). Refer to [Durable Object class exports](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/). Durable Object entries are mutually exclusive with `migrations`.
  - Declares the Workflows this Worker defines. Refer to [Workflow exports](#workflow-exports).
* `migrations` `object` optional
  - Legacy imperative configuration that maps a Durable Object from a class name to a runtime state. For new Workers, prefer [`exports`](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/). Refer to [Durable Object class migrations (legacy)](https://developers.cloudflare.com/durable-objects/reference/durable-object-class-migrations-legacy/).
* `placement` `object` optional
  - Configures where your Worker runs to minimize latency to back-end services. Refer to [Placement](https://developers.cloudflare.com/workers/configuration/placement/).
  - `mode` `string` — Set to `"smart"` to automatically place your Worker near back-end services based on observed latency.
  - `region` `string` — Specify a cloud region (for example, `"aws:us-east-1"`, `"gcp:europe-west1"`, or `"azure:westeurope"`) to place your Worker near infrastructure in that region.
  - `host` `string` — Specify a hostname and port for a single-homed layer 4 service (for example, `"my_database_host.com:5432"`) to place your Worker near that service.
  - `hostname` `string` — Specify a hostname for a single-homed layer 7 service (for example, `"my_api_server.com"`) to place your Worker near that service.

## Non-inheritable keys

Non-inheritable keys are configurable at the top-level, but cannot be inherited by environments and must be specified for each environment.

- `define` `Record<string, string>` optional
  - A map of values to substitute when deploying your Worker.
  - If you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), `define` is replaced by Vite's [`define` ↗︎](https://vite.dev/config/shared-options.html#define).
- `vars` `object` optional
  - A map of environment variables to set when deploying your Worker. Refer to [Environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/).
- `durable_objects` `object` optional
  - A list of Durable Objects that your Worker should be bound to. Refer to [Durable Objects](#durable-objects).
- `kv_namespaces` `object` optional
  - A list of KV namespaces that your Worker should be bound to. Refer to [KV namespaces](#kv-namespaces).
- `r2_buckets` `object` optional
  - A list of R2 buckets that your Worker should be bound to. Refer to [R2 buckets](#r2-buckets).
- `analytics` `object` optional
  - An Analytics SQL binding. Refer to [Analytics SQL](#analytics-sql).
- `ai_search_namespaces` `object` optional
  - A list of AI Search namespaces that your Worker should be bound to. Refer to [AI Search namespaces](#ai-search-namespaces).
- `ai_search` `object` optional
  - A list of AI Search instance bindings bound directly to pre-existing instances in the default namespace. Refer to [AI Search instances](#ai-search-instances).
- `vectorize` `object` optional
  - A list of Vectorize indexes that your Worker should be bound to. Refer to [Vectorize indexes](#vectorize-indexes).
- `services` `object` optional
  - A list of service bindings that your Worker should be bound to. Refer to [service bindings](#service-bindings).
- `queues` `object` optional
  - A list of Queue producers and consumers that your Worker should be bound to. Refer to [Queues](#queues).
- `workflows` `object` optional
  - A list of Workflows that your Worker should be bound to. Refer to [Workflows](#workflows).
- `tail_consumers` `object` optional
  - A list of the Tail Workers your Worker sends data to. Refer to [Tail Workers](https://developers.cloudflare.com/workers/observability/logs/tail-workers/).
- `secrets` `object` optional
  - Declares the secret names your Worker requires. Used for validation during local development and deploy, and as the source of truth for type generation. Refer to [Secrets](#secrets).
  - `required` `string[]` optional — A list of secret names that must be set to deploy your Worker.
- `secrets_store_secrets` `object` optional
  - A list of Secrets Store bindings that your worker should be bound to. Refer to [Secrets Store](https://developers.cloudflare.com/secrets-store/).
- `flagship` `object` optional
  - A list of Flagship apps that your Worker should be bound to. Refer to [Flagship](#flagship).
- `federated_credentials` `object` optional
  - A list of federated credential bindings that authenticate outbound requests to supported cloud and AI providers without exposing tokens to Worker code. Refer to [Federated credentials](#federated-credentials).
- `oidc_tokens` `object` optional
  - A list of OIDC token bindings that issue short-lived OpenID Connect JWTs for your Worker identity. Refer to [OIDC tokens](#oidc-tokens).

## Types of routes

There are three types of [routes](https://developers.cloudflare.com/workers/configuration/routing/): [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [routes](https://developers.cloudflare.com/workers/configuration/routing/routes/), and [`workers.dev`](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).

### Custom Domains

[Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) allow you to connect your Worker to a domain or subdomain, without having to make changes to your DNS settings or perform any certificate management.

- `pattern` `string` required
  - The pattern that your Worker should be run on, for example, `"example.com"`.
- `custom_domain` `boolean` optional
  - Whether the Worker should be on a Custom Domain as opposed to a route. Defaults to `false`.

Example:

```jsonc
{
	"routes": [
		{
			"pattern": "shop.example.com",
			"custom_domain": true,
		},
	],
}
```

```toml
[[routes]]
pattern = "shop.example.com"
custom_domain = true
```

### Routes

[Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) allow users to map a URL pattern to a Worker. A route can be configured as a zone ID route, a zone name route, or a simple route.

#### Zone ID route

- `pattern` `string` required
  - The pattern that your Worker can be run on, for example, `"example.com/*"`.
- `zone_id` `string` required
  - The ID of the zone that your `pattern` is associated with. Refer to [Find zone and account IDs](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

Example:

```jsonc
{
	"routes": [
		{
			"pattern": "subdomain.example.com/*",
			"zone_id": "<YOUR_ZONE_ID>",
		},
	],
}
```

```toml
[[routes]]
pattern = "subdomain.example.com/*"
zone_id = "<YOUR_ZONE_ID>"
```

#### Zone name route

- `pattern` `string` required
  - The pattern that your Worker should be run on, for example, `"example.com/*"`.
- `zone_name` `string` required
  - The name of the zone that your `pattern` is associated with. If you are using API tokens, this will require the `Account` scope.

Example:

```jsonc
{
	"routes": [
		{
			"pattern": "subdomain.example.com/*",
			"zone_name": "example.com",
		},
	],
}
```

```toml
[[routes]]
pattern = "subdomain.example.com/*"
zone_name = "example.com"
```

#### Simple route

This is a simple route that only requires a pattern.

Example:

```jsonc
{
	"route": "example.com/*",
}
```

```toml
route = "example.com/*"
```

### `workers.dev`

Cloudflare Workers accounts come with a `workers.dev` subdomain that is configurable in the Cloudflare dashboard.

- `workers_dev` `boolean` optional
  - Whether the Worker runs on a custom `workers.dev` account subdomain. Defaults to `true` when the configuration has no `route` or `routes`, and `false` otherwise. To keep the `workers.dev` URL alongside routes, set `workers_dev` to `true`. For more information, refer to [`workers.dev`](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).

```jsonc
{
	"workers_dev": false,
}
```

```toml
workers_dev = false
```

## Triggers

Triggers allow you to define the `cron` expression to invoke your Worker's `scheduled` function. Refer to [Supported cron expressions](https://developers.cloudflare.com/workers/configuration/cron-triggers/#supported-cron-expressions).

- `crons` `string[]` required
  - An array of `cron` expressions.
  - To disable a Cron Trigger, set `crons = []`. Commenting out the `crons` key will not disable a Cron Trigger.

Example:

```jsonc
{
	"triggers": {
		"crons": ["* * * * *"],
	},
}
```

```toml
[triggers]
crons = [ "* * * * *" ]
```

## Observability

The [Observability](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) setting allows you to automatically ingest, store, filter, and analyze logging and tracing data emitted from Cloudflare Workers directly from your Cloudflare Worker's dashboard.

- `enabled` `boolean` optional
  - Shorthand for `logs.enabled`. Turns on logs only ( `traces.enabled` defaults to `false`). Defaults to `true` for newly created Workers.
- `head_sampling_rate` `number` optional
  - Shorthand for `logs.head_sampling_rate`. A number between `0` and `1`, where `0` indicates zero out of one hundred requests are logged and `1` indicates every request is logged. Defaults to `1`. Refer to [Head-based sampling](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#head-based-sampling).
- `redact_query_string` `boolean` optional
  - Whether to remove query strings from request URLs in both logs and traces. Defaults to `false`.
- `logs` `object` optional
  - `enabled` `boolean` optional Whether [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) is enabled for the Worker.
  - `head_sampling_rate` `number` optional A number between `0` and `1` controlling the fraction of invocations logged. Defaults to `1`.
  - `invocation_logs` `boolean` optional Whether [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs) are emitted for each Worker invocation. Defaults to `true`.
  - `persist` `boolean` optional Whether logs are stored in Cloudflare. Defaults to `true`. Set to `false` to export logs only to external `destinations`.
  - `destinations` `string[]` optional Array of [OpenTelemetry export](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) destination names to receive Worker logs.
- `traces` `object` optional
  - `enabled` `boolean` optional Whether [Workers Traces](https://developers.cloudflare.com/workers/observability/traces/) is enabled for the Worker. Defaults to `false`.
  - `head_sampling_rate` `number` optional A number between `0` and `1` controlling the fraction of invocations traced. Defaults to `1` when `traces.enabled` is `true`.
  - `persist` `boolean` optional Whether traces are stored in Cloudflare. Defaults to `true`. Set to `false` to export traces only to external `destinations`.
  - `destinations` `string[]` optional Array of [OpenTelemetry export](https://developers.cloudflare.com/workers/observability/opentelemetry-export/) destination names to receive Worker traces.

Example:

```jsonc
{
	"observability": {
		"redact_query_string": true,
		"logs": {
			"enabled": true,
			"head_sampling_rate": 0.1, // 10% of requests are logged
			"invocation_logs": true,
			"persist": true,
			"destinations": ["logs-destination-name"],
		},
		"traces": {
			"enabled": true,
			"head_sampling_rate": 0.05, // 5% of requests are traced
			"persist": true,
			"destinations": ["tracing-destination-name"],
		},
	},
}
```

```toml
[observability]
redact_query_string = true

  [observability.logs]
  enabled = true
  head_sampling_rate = 0.1
  invocation_logs = true
  persist = true
  destinations = [ "logs-destination-name" ]

  [observability.traces]
  enabled = true
  head_sampling_rate = 0.05
  persist = true
  destinations = [ "tracing-destination-name" ]
```

### Issues

Requires Wrangler 4.134.0 or later.

Set `observability.issues.enabled` to `true` to detect and group production failures for a Worker. Set it to `false` and deploy the Worker to stop detecting new failures. Refer to [Workers Issues](https://developers.cloudflare.com/workers/observability/issues/) for supported signals, retention, and behavior.

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "observability": {
    "issues": {
      "enabled": true
    }
  }
}
```

```toml
[observability.issues]
enabled = true
```

## Custom builds

Note

Not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).

You can configure a custom build step that will be run before your Worker is deployed. Refer to [Custom builds](https://developers.cloudflare.com/workers/wrangler/custom-builds/).

- `command` `string` optional
  - The command used to build your Worker. On Linux and macOS, the command is executed in the `sh` shell and the `cmd` shell for Windows. The `&&` and `||` shell operators may be used.
- `cwd` `string` optional
  - The directory in which the command is executed.
- `watch_dir` `string | string[]` optional
  - The directory to watch for changes while using `wrangler dev`. Defaults to the current working directory.

Example:

```jsonc
{
	"build": {
		"command": "npm run build",
		"cwd": "build_cwd",
		"watch_dir": "build_watch_dir",
	},
}
```

```toml
[build]
command = "npm run build"
cwd = "build_cwd"
watch_dir = "build_watch_dir"
```

## Limits

You can impose limits on your Worker's behavior at runtime. Limits are only supported for the [Standard Usage Model](https://developers.cloudflare.com/workers/platform/pricing/#example-pricing-standard-usage-model). Limits are only enforced when deployed to Cloudflare's network, not in local development. The CPU limit can be set to a maximum of 300,000 milliseconds (5 minutes).

Each [isolate](https://developers.cloudflare.com/workers/reference/how-workers-works/#isolates) has some built-in flexibility to allow for cases where your Worker infrequently runs over the configured limit. If your Worker starts hitting the limit consistently, its execution will be terminated according to the limit configured.



- `cpu_ms` `number` optional
  - The maximum CPU time allowed per invocation, in milliseconds.
- `subrequests` `number` optional
  - The maximum number of subrequests allowed per invocation. This value defaults to 50 for free accounts and 10,000 for paid accounts. The free account maximum is 50 and the paid account maximum is 10,000,000. Refer to [subrequest limits](https://developers.cloudflare.com/workers/platform/limits/#subrequests) for more information.

Example:

```jsonc
{
	"limits": {
		"cpu_ms": 100,
		"subrequests": 150,
	},
}
```

```toml
[limits]
cpu_ms = 100
subrequests = 150
```

## Bindings

### Browser Run

The [Workers Browser Run API](https://developers.cloudflare.com/browser-run/) allows developers to programmatically control and interact with a headless browser instance and create automation flows for their applications and products.

A [browser binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/) will provide your Worker with an authenticated endpoint to interact with a dedicated Chromium browser instance.

- `binding` `string` required
  - The binding name used to refer to the browser binding. The value (string) you set will be used to reference this headless browser in your Worker. The binding must be [a valid JavaScript variable name ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables). For example, `binding = "HEAD_LESS"` or `binding = "simulatedBrowser"` would both be valid names for the binding.

Example:

```jsonc
{
	"browser": {
		"binding": "<BINDING_NAME>",
	},
}
```

```toml
[browser]
binding = "<BINDING_NAME>"
```

### D1 databases

[D1](https://developers.cloudflare.com/d1/) is Cloudflare's serverless SQL database. A Worker can query a D1 database (or databases) by creating a [binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/) to each database for [D1 Workers Binding API](https://developers.cloudflare.com/d1/worker-api/).

To bind D1 databases to your Worker, assign an array of the below object to the `[[d1_databases]]` key.

- `binding` `string` required
  - The binding name used to refer to the D1 database. The value (string) you set will be used to reference this database in your Worker. The binding must be [a valid JavaScript variable name ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables). For example, `binding = "MY_DB"` or `binding = "productionDB"` would both be valid names for the binding.
- `database_name` `string` required
  - The name of the database. This is a human-readable name that allows you to distinguish between different databases, and is set when you first create the database.
- `database_id` `string` required
  - The ID of the database. The database ID is available when you first use `wrangler d1 create` or when you call `wrangler d1 list`, and uniquely identifies your database.
- `preview_database_id` `string` optional
  - The preview ID of this D1 database. If provided, `wrangler dev` uses this ID. Otherwise, it uses `database_id`. This option is recommended when using `wrangler dev --remote` to avoid using your production database.
- `migrations_dir` `string` optional
  - The migration directory containing the migration files. By default, `wrangler d1 migrations create` creates a folder named `migrations`. You can use `migrations_dir` to specify a different folder containing the migration files (for example, if you have a mono-repo setup, and want to use a single D1 instance across your apps/packages).
  - For more information, refer to [D1 Wrangler `migrations` commands](https://developers.cloudflare.com/workers/wrangler/commands/d1/#d1-migrations-create) and [D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/).
- `migrations_pattern` `string` optional
  - A glob pattern (relative to your Wrangler config file) used to discover migration files. Defaults to `migrations/*.sql`.
  - Use this to opt in to nested layouts produced by ORMs like Drizzle (for example, `migrations/*/migration.sql`).
  - When `migrations_pattern` is set, `migrations_dir` must also be set, and `migrations_pattern` must start with whatever `migrations_dir` is set to. Each migration is recorded in the migrations table as a path relative to `migrations_dir`.

Note

When using Wrangler in the default local development mode, files will be written to local storage instead of the preview or production database. Refer to [Local development](https://developers.cloudflare.com/workers/local-development/) for more details.

Example:

```jsonc
{
	"d1_databases": [
		{
			"binding": "<BINDING_NAME>",
			"database_name": "<DATABASE_NAME>",
			"database_id": "<DATABASE_ID>",
		},
	],
}
```

```toml
[[d1_databases]]
binding = "<BINDING_NAME>"
database_name = "<DATABASE_NAME>"
database_id = "<DATABASE_ID>"
```

### Dispatch namespace bindings (Workers for Platforms)

Dispatch namespace bindings allow for communication between a [dynamic dispatch Worker](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dynamic-dispatch-worker) and a [dispatch namespace](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dispatch-namespace). Dispatch namespace bindings are used in [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/). Workers for Platforms helps you deploy serverless functions programmatically on behalf of your customers.

- `binding` `string` required
  - The binding name. The value (string) you set will be used to reference this database in your Worker. The binding must be [a valid JavaScript variable name ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables). For example, `binding = "MY_NAMESPACE"` or `binding = "productionNamespace"` would both be valid names for the binding.
- `namespace` `string` required
  - The name of the [dispatch namespace](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dispatch-namespace).
- `outbound` `object` optional
  - `service` `string` required The name of the [outbound Worker](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/outbound-workers/) to bind to.
  - `parameters` array optional A list of parameters to pass data from your [dynamic dispatch Worker](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dynamic-dispatch-worker) to the [outbound Worker](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/outbound-workers/).

```jsonc
{
	"dispatch_namespaces": [
		{
			"binding": "<BINDING_NAME>",
			"namespace": "<NAMESPACE_NAME>",
			"outbound": {
				"service": "<WORKER_NAME>",
				"parameters": ["params_object"],
			},
		},
	],
}
```

```toml
[[dispatch_namespaces]]
binding = "<BINDING_NAME>"
namespace = "<NAMESPACE_NAME>"

  [dispatch_namespaces.outbound]
  service = "<WORKER_NAME>"
  parameters = [ "params_object" ]
```

### Durable Objects

[Durable Objects](https://developers.cloudflare.com/durable-objects/) provide low-latency coordination and consistent storage for the Workers platform.

To bind Durable Objects to your Worker, assign an array of the below object to the `durable_objects.bindings` key.

- `name` `string` required
  - The name of the binding used to refer to the Durable Object.
- `class_name` `string` required
  - The exported class name of the Durable Object.
- `script_name` `string` optional
  - The name of the Worker where the Durable Object is defined, if it is external to this Worker. This option can be used both in local and remote development. In local development, you must run the external Worker in a separate process (via `wrangler dev`). In remote development, the appropriate remote binding must be used.
- `environment` `string` optional
  - The environment of the `script_name` to bind to.

Example:

```jsonc
{
	"durable_objects": {
		"bindings": [
			{
				"name": "<BINDING_NAME>",
				"class_name": "<CLASS_NAME>",
			},
		],
	},
}
```

```toml
[[durable_objects.bindings]]
name = "<BINDING_NAME>"
class_name = "<CLASS_NAME>"
```

#### Exports

The `exports` field declares the Durable Object classes this Worker exports and their lifecycle state. Refer to [Durable Object class exports](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/).

Each entry in `exports` is keyed by Durable Object class name. The fields on each entry are:

- `type` `string` required
  - For Durable Object class entries, set this to `"durable-object"`.
- `state` `string` optional
  - The lifecycle state. One of `"created"` (the default — a live class), `"deleted"`, `"renamed"`, `"transferred"`, or `"expecting-transfer"`.
- `storage` `string` conditional
  - Required when `state` is `"created"` or `"expecting-transfer"`. One of `"sqlite"` (recommended; required for new namespaces) or `"legacy-kv"` (only for existing key-value-backed namespaces).
- `renamed_to` `string` conditional
  - Required when `state` is `"renamed"`. The destination class name, which must also appear as a live entry in the same `exports` map.
- `transferred_to` `string` conditional
  - Required when `state` is `"transferred"`. The name of the target Worker that will receive the namespace.
- `transfer_from` `string` conditional
  - Required when `state` is `"expecting-transfer"`. The name of the source Worker the namespace is being transferred from.
- `container` `string` optional
  - Attaches a [Container](#containers) to this Durable Object. Must match the `name` of an entry in the top-level `containers` array, and requires `storage` to be `"sqlite"`. Only allowed when `state` is `"created"` or `"expecting-transfer"`. Use this instead of setting `class_name` on the Container entry.

Example:

```jsonc
{
	"exports": {
		"MyDurableObject": {
			"type": "durable-object",
			"storage": "sqlite",
		},
		"OldClass": {
			"type": "durable-object",
			"state": "deleted",
		},
		"OldName": {
			"type": "durable-object",
			"state": "renamed",
			"renamed_to": "NewName",
		},
		"NewName": {
			"type": "durable-object",
			"storage": "sqlite",
		},
	},
}
```

```toml
[exports.MyDurableObject]
type = "durable-object"
storage = "sqlite"

[exports.OldClass]
type = "durable-object"
state = "deleted"

[exports.OldName]
type = "durable-object"
state = "renamed"
renamed_to = "NewName"

[exports.NewName]
type = "durable-object"
storage = "sqlite"
```

#### Migrations

Note

`migrations` is the legacy imperative configuration for managing Durable Object class lifecycle. For new Workers, prefer the declarative [`exports`](#exports) field. `migrations` and Durable Object entries in `exports` are mutually exclusive.

When making changes to your Durable Object classes on a Worker that uses the legacy `migrations` array, you must perform a migration. Refer to [Durable Object class migrations (legacy)](https://developers.cloudflare.com/durable-objects/reference/durable-object-class-migrations-legacy/).

- `tag` `string` required
  - A unique identifier for this migration.
- `new_sqlite_classes` `string[]` optional
  - New Durable Object classes being defined with the SQLite storage backend.
- `new_classes` `string[]` optional
  - New Durable Object classes being defined with the legacy key-value storage backend.
- `renamed_classes` `{from: string, to: string}[]` optional
  - The Durable Object classes being renamed.
- `deleted_classes` `string[]` optional
  - The Durable Object classes being removed.
- `transferred_classes` `{from: string, from_script: string, to: string}[]` optional
  - The Durable Object classes being transferred from another Worker.

Example:

```jsonc
{
	"migrations": [
		{
			"tag": "v1",
			"new_sqlite_classes": [
				// Array of new classes
				"DurableObjectExample",
			],
		},
		{
			"tag": "v2", // Should be unique for each entry
			"renamed_classes": [
				// Array of rename directives
				{
					"from": "DurableObjectExample",
					"to": "UpdatedName",
				},
			],
			"deleted_classes": [
				// Array of deleted class names
				"DeprecatedClass",
			],
		},
	],
}
```

```toml
[[migrations]]
tag = "v1"
new_sqlite_classes = [ "DurableObjectExample" ]

[[migrations]]
tag = "v2"
deleted_classes = [ "DeprecatedClass" ]

  [[migrations.renamed_classes]]
  from = "DurableObjectExample"
  to = "UpdatedName"
```

### Email bindings

Use [Email Service send bindings](https://developers.cloudflare.com/email-service/configuration/send-bindings/) (`send_email`) to send emails from your Worker.

To send emails with Email Sending, onboard a [sending domain](https://developers.cloudflare.com/email-service/configuration/domains/) on Email Service. Outbound sending does not require enabling inbound Email Routing. On the Workers Paid plan, your Worker can send to any recipient. On the Workers Free plan, your Worker can send only to [verified destination addresses](https://developers.cloudflare.com/email-service/configuration/destination-addresses/) in your account. Domains configured with only Email Routing (without Email Sending enabled) can still use `send_email` bindings to send to verified destination addresses. Refer to [Limits](https://developers.cloudflare.com/email-service/platform/limits/#verified-destination-addresses) for details.

Assign an array of binding objects to the send\_email key with the options you need:

- `name` `string` required
  - The binding name.
- `destination_address` `string` optional
  - The [chosen email address](https://developers.cloudflare.com/email-service/configuration/send-bindings/#binding-types) you send emails to.
- `allowed_destination_addresses` `string[]` optional
  - The [allowlist of destination email addresses](https://developers.cloudflare.com/email-service/configuration/send-bindings/#binding-types) you send emails to.
- `allowed_sender_addresses` `string[]` optional
  - The [allowlist of sender email addresses](https://developers.cloudflare.com/email-service/configuration/send-bindings/#binding-types) your Worker can send emails from.
- `remote` `boolean` optional
  - During local development, email bindings are simulated locally by default and do not send real emails. Set `remote` to `true` to send real emails through Email Service during `wrangler dev`. Refer to [Remote bindings](https://developers.cloudflare.com/email-service/observability/local-development/sending/#remote-bindings-recommended).

You can configure one or more email bindings in your Wrangler configuration file:

```jsonc
{
	"send_email": [
		{
			"name": "<NAME_FOR_BINDING1>",
		},
		{
			"name": "<NAME_FOR_BINDING2>",
			"destination_address": "<YOUR_EMAIL>@example.com",
		},
		{
			"name": "<NAME_FOR_BINDING3>",
			"allowed_destination_addresses": [
				"<YOUR_EMAIL>@example.com",
				"<YOUR_EMAIL2>@example.com",
			],
		},
		{
			"name": "<NAME_FOR_BINDING4>",
			"allowed_sender_addresses": [
				"<SENDER_EMAIL>@example.com",
				"<SENDER_EMAIL2>@example.com",
			],
		},
		{
			"name": "<NAME_FOR_BINDING5>",
			"remote": true,
		},
	],
}
```

```toml
[[send_email]]
name = "<NAME_FOR_BINDING1>"

[[send_email]]
name = "<NAME_FOR_BINDING2>"
destination_address = "<YOUR_EMAIL>@example.com"

[[send_email]]
name = "<NAME_FOR_BINDING3>"
allowed_destination_addresses = [ "<YOUR_EMAIL>@example.com", "<YOUR_EMAIL2>@example.com" ]

[[send_email]]
name = "<NAME_FOR_BINDING4>"
allowed_sender_addresses = [ "<SENDER_EMAIL>@example.com", "<SENDER_EMAIL2>@example.com" ]

[[send_email]]
name = "<NAME_FOR_BINDING5>"
remote = true
```

### Environment variables

[Environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/) are a type of binding that allow you to attach text strings or JSON values to your Worker.

Example:

```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	"name": "my-worker-dev",
	"vars": {
		"API_HOST": "example.com",
		"API_ACCOUNT_ID": "example_user",
		"SERVICE_X_DATA": {
			"URL": "service-x-api.dev.example",
			"MY_ID": 123
		}
	}
}
```

```toml
"$schema" = "./node_modules/wrangler/config-schema.json"
name = "my-worker-dev"

[vars]
API_HOST = "example.com"
API_ACCOUNT_ID = "example_user"

  [vars.SERVICE_X_DATA]
  URL = "service-x-api.dev.example"
  MY_ID = 123
```

### Flagship

[Flagship](https://developers.cloudflare.com/flagship/) is Cloudflare's feature flag service. Bind a Flagship app to evaluate flags from your Worker.

- `binding` `string` required
  - The binding name used to refer to the Flagship app. The binding must be [a valid JavaScript variable name ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables).
- `app_id` `string` optional
  - The ID of the Flagship app.
- `remote` `boolean` optional
  - During local development, Flagship bindings use a [local flag store](https://developers.cloudflare.com/flagship/configuration/#local-development) by default. Set `remote` to `true` to evaluate against the remote app instead.

Example:

```jsonc
{
	"flagship": [
		{
			"binding": "FLAGS",
			"app_id": "<APP_ID>",
		},
	],
}
```

```toml
[[flagship]]
binding = "FLAGS"
app_id = "<APP_ID>"
```

### Hyperdrive

[Hyperdrive](https://developers.cloudflare.com/hyperdrive/) bindings allow you to interact with and query any Postgres database from within a Worker.

- `binding` `string` required
  - The binding name.
- `id` `string` required
  - The ID of the Hyperdrive configuration.

Example:

```jsonc
{
	// required for database drivers to function
	"compatibility_flags": ["nodejs_compat_v2"],
	"hyperdrive": [
		{
			"binding": "<BINDING_NAME>",
			"id": "<ID>",
		},
	],
}
```

```toml
compatibility_flags = [ "nodejs_compat_v2" ]

[[hyperdrive]]
binding = "<BINDING_NAME>"
id = "<ID>"
```

### Images

[Cloudflare Images](https://developers.cloudflare.com/images/optimization/transformations/transform-via-workers/) lets you make transformation requests to optimize, resize, and manipulate images stored in remote sources.

To bind Images to your Worker, assign an array of the below object to the `images` key.

`binding` (required). The name of the binding used to refer to the Images API.

```jsonc
{
	"images": {
		"binding": "IMAGES", // i.e. available in your Worker on env.IMAGES
	},
}
```

```toml
[images]
binding = "IMAGES"
```

### KV namespaces

[Workers KV](https://developers.cloudflare.com/kv/api/) is a global, low-latency, key-value data store. It stores data in a small number of centralized data centers, then caches that data in Cloudflare’s data centers after access.

To bind KV namespaces to your Worker, assign an array of the below object to the `kv_namespaces` key.

- `binding` `string` required
  - The binding name used to refer to the KV namespace.
- `id` `string` required
  - The ID of the KV namespace.
- `preview_id` `string` optional
  - The preview ID of this KV namespace. This option is **required** when using `wrangler dev --remote` to develop against remote resources (but is not required with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings)). If developing locally, this is an optional field. `wrangler dev` will use this ID for the KV namespace. Otherwise, `wrangler dev` will use `id`.

Note

When using Wrangler in the default local development mode, files will be written to local storage instead of the preview or production namespace. Refer to [Local development](https://developers.cloudflare.com/workers/local-development/) for more details.

Example:

```jsonc
{
	"kv_namespaces": [
		{
			"binding": "<BINDING_NAME1>",
			"id": "<NAMESPACE_ID1>",
		},
		{
			"binding": "<BINDING_NAME2>",
			"id": "<NAMESPACE_ID2>",
		},
	],
}
```

```toml
[[kv_namespaces]]
binding = "<BINDING_NAME1>"
id = "<NAMESPACE_ID1>"

[[kv_namespaces]]
binding = "<BINDING_NAME2>"
id = "<NAMESPACE_ID2>"
```

### AI Search namespaces

[AI Search](https://developers.cloudflare.com/ai-search/) is Cloudflare's managed search service. A [namespace](https://developers.cloudflare.com/ai-search/concepts/namespaces/) is a logical grouping of AI Search instances. The binding grants full access to all instances within the namespace.

To bind AI Search namespaces to your Worker, assign an array of the below object to the `ai_search_namespaces` key.

- `binding` `string` required
  - The binding name used to refer to the AI Search namespace.
- `namespace` `string` required
  - The name of the AI Search namespace. A `default` namespace is created automatically for every account. If the namespace does not exist, Wrangler creates it on deploy.

Example:

```jsonc
{
	"ai_search_namespaces": [
		{
			"binding": "<BINDING_NAME>",
			"namespace": "default",
		},
	],
}
```

```toml
[[ai_search_namespaces]]
binding = "<BINDING_NAME>"
namespace = "default"
```

### AI Search instances

To bind directly to a pre-existing [AI Search](https://developers.cloudflare.com/ai-search/) instance in the [default namespace](https://developers.cloudflare.com/ai-search/concepts/namespaces/#default-namespace), assign an array of the below object to the `ai_search` key. This binding does not support namespace-level operations like `list()`, `create()`, or `delete()`.

- `binding` `string` required
  - The binding name used to refer to the AI Search instance.
- `instance_name` `string` required
  - The name of the AI Search instance. Must exist in the default namespace at deploy time.

Example:

```jsonc
{
	"ai_search": [
		{
			"binding": "<BINDING_NAME>",
			"instance_name": "<INSTANCE_NAME>",
		},
	],
}
```

```toml
[[ai_search]]
binding = "<BINDING_NAME>"
instance_name = "<INSTANCE_NAME>"
```

### Queues

[Queues](https://developers.cloudflare.com/queues/) is Cloudflare's global message queueing service, providing [guaranteed delivery](https://developers.cloudflare.com/queues/reference/delivery-guarantees/) and [message batching](https://developers.cloudflare.com/queues/configuration/batching-retries/). To interact with a queue with Workers, you need a producer Worker to send messages to the queue and a consumer Worker to pull batches of messages out of the Queue. A single Worker can produce to and consume from multiple Queues.

To bind Queues to your producer Worker, assign an array of the below object to the `[[queues.producers]]` key.

- `queue` `string` required
  - The name of the queue, used on the Cloudflare dashboard.
- `binding` `string` required
  - The binding name used to refer to the queue in your Worker. The binding must be [a valid JavaScript variable name ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables). For example, `binding = "MY_QUEUE"` or `binding = "productionQueue"` would both be valid names for the binding.
- `delivery_delay` `number` optional
  - The number of seconds to [delay messages sent to a queue](https://developers.cloudflare.com/queues/configuration/batching-retries/#delay-messages) for by default. This can be overridden on a per-message or per-batch basis.

Example:

```jsonc
{
	"queues": {
		"producers": [
			{
				"binding": "<BINDING_NAME>",
				"queue": "<QUEUE_NAME>",
				"delivery_delay": 60, // Delay messages by 60 seconds before they are delivered to a consumer
			},
		],
	},
}
```

```toml
[[queues.producers]]
binding = "<BINDING_NAME>"
queue = "<QUEUE_NAME>"
delivery_delay = 60
```

To bind Queues to your consumer Worker, assign an array of the below object to the `[[queues.consumers]]` key.

- `queue` `string` required
  - The name of the queue, used on the Cloudflare dashboard.
- `max_batch_size` `number` optional
  - The maximum number of messages allowed in each batch.
- `max_batch_timeout` `number` optional
  - The maximum number of seconds to wait for messages to fill a batch before the batch is sent to the consumer Worker.
- `max_retries` `number` optional
  - The maximum number of retries for a message, if it fails or [`retryAll()`](https://developers.cloudflare.com/queues/configuration/javascript-apis/#messagebatch) is invoked.
- `dead_letter_queue` `string` optional
  - The name of another queue to send a message if it fails processing at least `max_retries` times.
  - If a `dead_letter_queue` is not defined, messages that repeatedly fail processing will be discarded.
  - If there is no queue with the specified name, it will be created automatically.
- `max_concurrency` `number` optional
  - The maximum number of concurrent consumers allowed to run at once. Leaving this unset will mean that the number of invocations will scale to the [currently supported maximum](https://developers.cloudflare.com/queues/platform/limits/).
  - Refer to [Consumer concurrency](https://developers.cloudflare.com/queues/configuration/consumer-concurrency/) for more information on how consumers autoscale, particularly when messages are retried.
- `retry_delay` `number` optional
  - The number of seconds to [delay retried messages](https://developers.cloudflare.com/queues/configuration/batching-retries/#delay-messages) for by default, before they are re-delivered to the consumer. This can be overridden on a per-message or per-batch basis [when retrying messages](https://developers.cloudflare.com/queues/configuration/batching-retries/#explicit-acknowledgement-and-retries).

Example:

```jsonc
{
	"queues": {
		"consumers": [
			{
				"queue": "my-queue",
				"max_batch_size": 10,
				"max_batch_timeout": 30,
				"max_retries": 10,
				"dead_letter_queue": "my-queue-dlq",
				"max_concurrency": 5,
				"retry_delay": 120, // Delay retried messages by 2 minutes before re-attempting delivery
			},
		],
	},
}
```

```toml
[[queues.consumers]]
queue = "my-queue"
max_batch_size = 10
max_batch_timeout = 30
max_retries = 10
dead_letter_queue = "my-queue-dlq"
max_concurrency = 5
retry_delay = 120
```

### R2 buckets

[Cloudflare R2 Storage](https://developers.cloudflare.com/r2) allows developers to store large amounts of unstructured data without the costly egress bandwidth fees associated with typical cloud storage services.

To bind R2 buckets to your Worker, assign an array of the below object to the `r2_buckets` key.

- `binding` `string` required
  - The binding name used to refer to the R2 bucket.
- `bucket_name` `string` optional
  - The name of this R2 bucket.
- `jurisdiction` `string` optional
  - The jurisdiction where this R2 bucket is located, if a jurisdiction has been specified. Refer to [Jurisdictional Restrictions](https://developers.cloudflare.com/r2/reference/data-location/#jurisdictional-restrictions).
- `remote` `boolean` optional
  - Connect this binding to the deployed bucket during local development. Defaults to `false`. Refer to [R2 remote bindings](https://developers.cloudflare.com/r2/local-development/#connect-to-a-remote-bucket).
- `local_dev` `object` optional
  - Settings that apply only to local development.
  - `experimental_s3_credentials` `object` optional
    - Serve this local bucket through the experimental S3-compatible endpoint at `/cdn-cgi/local/r2/s3`. Requires Wrangler 4.115.0 or later. Ignored when `remote` is `true`.
    - `accessKeyId` `string` required
      - An access key ID you choose for local AWS Signature Version 4 authentication.
    - `secretAccessKey` `string` required
      - A secret access key you choose for local AWS Signature Version 4 authentication. These local credentials do not grant access to deployed R2 buckets.
    - Refer to [Serve buckets over the S3 API](https://developers.cloudflare.com/r2/local-development/#serve-buckets-over-the-s3-api) for configuration and client examples.
- `preview_bucket_name` `string` optional
  - The preview name of this R2 bucket. If provided, `wrangler dev` will use this name for the R2 bucket. Otherwise, it will use `bucket_name`. This option is required when using `wrangler dev --remote` (but is not required with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings)).

Note

When using Wrangler in the default local development mode, files will be written to local storage instead of the preview or production bucket. Refer to [Local development](https://developers.cloudflare.com/workers/local-development/) for more details.

Example:

```jsonc
{
	"r2_buckets": [
		{
			"binding": "<BINDING_NAME1>",
			"bucket_name": "<BUCKET_NAME1>",
		},
		{
			"binding": "<BINDING_NAME2>",
			"bucket_name": "<BUCKET_NAME2>",
		},
	],
}
```

```toml
[[r2_buckets]]
binding = "<BINDING_NAME1>"
bucket_name = "<BUCKET_NAME1>"

[[r2_buckets]]
binding = "<BINDING_NAME2>"
bucket_name = "<BUCKET_NAME2>"
```

### Vectorize indexes

A [Vectorize index](https://developers.cloudflare.com/vectorize/) allows you to insert and query vector embeddings for semantic search, classification and other vector search use-cases.

To bind Vectorize indexes to your Worker, assign an array of the below object to the `vectorize` key.

- `binding` `string` required
  - The binding name used to refer to the bound index from your Worker code.
- `index_name` `string` required
  - The name of the index to bind.

Example:

```jsonc
{
	"vectorize": [
		{
			"binding": "<BINDING_NAME>",
			"index_name": "<INDEX_NAME>",
		},
	],
}
```

```toml
[[vectorize]]
binding = "<BINDING_NAME>"
index_name = "<INDEX_NAME>"
```

### Service bindings

A service binding allows you to send HTTP requests to another Worker without those requests going over the Internet. The request immediately invokes the downstream Worker, reducing latency as compared to a request to a third-party service. Refer to [About Service Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/).

To bind other Workers to your Worker, assign an array of the below object to the `services` key.

- `binding` `string` required
  - The binding name used to refer to the bound Worker.
- `service` `string` required
  - The name of the Worker.
  - To bind to a Worker in a specific [environment](https://developers.cloudflare.com/workers/wrangler/environments), you need to append the environment name to the Worker name. This should be in the format `<worker-name>-<environment-name>`. For example, to bind to a Worker called `worker-name` in its `staging` environment, `service` should be set to `worker-name-staging`.
- `entrypoint` `string` optional
  - The name of the [entrypoint](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints) to bind to. If you do not specify an entrypoint, the default export of the Worker will be used.

Example:

```jsonc
{
	"services": [
		{
			"binding": "<BINDING_NAME>",
			"service": "<WORKER_NAME>",
			"entrypoint": "<ENTRYPOINT_NAME>",
		},
	],
}
```

```toml
[[services]]
binding = "<BINDING_NAME>"
service = "<WORKER_NAME>"
entrypoint = "<ENTRYPOINT_NAME>"
```

### Static assets

Refer to [Assets](#assets).

### Analytics Engine Datasets

[Workers Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/) provides analytics, observability and data logging from Workers. Write data points to your Worker binding then query the data using the [SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/).

To bind Analytics Engine datasets to your Worker, assign an array of the below object to the `analytics_engine_datasets` key.

- `binding` `string` required
  - The binding name used to refer to the dataset.
- `dataset` `string` optional
  - The dataset name to write to. This will default to the same name as the binding if it is not supplied.
- `remote` `boolean` optional
  - Whether the binding should write to the remote dataset during local development. Data points are discarded locally by default. Refer to [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings).

Example:

```jsonc
{
	"analytics_engine_datasets": [
		{
			"binding": "<BINDING_NAME>",
			"dataset": "<DATASET_NAME>",
		},
	],
}
```

```toml
[[analytics_engine_datasets]]
binding = "<BINDING_NAME>"
dataset = "<DATASET_NAME>"
```

### Analytics SQL

The [Analytics SQL binding](https://developers.cloudflare.com/analytics/sql-api/workers-binding/) queries analytics datasets without an API token. It requires Wrangler 4.145.0 or later. Assign an object with the following fields to the `analytics` key:

- `binding` `string` required
  - The binding name used to query Analytics SQL from your Worker.
- `remote` `boolean` optional
  - Set to `true` to acknowledge that local development connects to the remote service and suppress the remote resource warning. Analytics SQL has no local implementation and always uses the remote service.

Example:

```jsonc
{
	"analytics": {
		"binding": "ANALYTICS_SQL"
	}
}
```

```toml
[analytics]
binding = "ANALYTICS_SQL"
```

### mTLS Certificates

To communicate with origins that require client authentication, a Worker can present a certificate for mTLS in subrequests. Wrangler provides the `mtls-certificate` [command](https://developers.cloudflare.com/workers/wrangler/commands#mtls-certificate) to upload and manage these certificates.

To create a [binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/) to an mTLS certificate for your Worker, assign an array of objects with the following shape to the `mtls_certificates` key.

- `binding` `string` required
  - The binding name used to refer to the certificate.
- `certificate_id` `string` required
  - The ID of the certificate. Wrangler displays this via the `mtls-certificate upload` and `mtls-certificate list` commands.

Example of a Wrangler configuration file that includes an mTLS certificate binding:

```jsonc
{
	"mtls_certificates": [
		{
			"binding": "<BINDING_NAME1>",
			"certificate_id": "<CERTIFICATE_ID1>",
		},
		{
			"binding": "<BINDING_NAME2>",
			"certificate_id": "<CERTIFICATE_ID2>",
		},
	],
}
```

```toml
[[mtls_certificates]]
binding = "<BINDING_NAME1>"
certificate_id = "<CERTIFICATE_ID1>"

[[mtls_certificates]]
binding = "<BINDING_NAME2>"
certificate_id = "<CERTIFICATE_ID2>"
```

mTLS certificate bindings can then be used at runtime to communicate with secured origins via their [`fetch` method](https://developers.cloudflare.com/workers/runtime-apis/bindings/mtls).

### Federated credentials

[Federated credential bindings](https://developers.cloudflare.com/workers/configuration/federated-credentials/) authenticate outbound requests to AWS, Google Cloud, Anthropic, and OpenAI using short-lived OpenID Connect (OIDC) federation without exposing tokens or provider credentials to Worker code.

Assign an array of provider objects to the `federated_credentials` key. Each entry requires `binding` and `provider`, plus provider-specific fields.

- `binding` `string` required
  - The binding name exposed on `env`.
- `provider` `string` required
  - Target provider: `"aws"`, `"gcp"`, `"anthropic"`, or `"openai"`.
- `audience` `string` optional
  - Overrides the JWT `aud` claim ( `1` to `2,048` printable ASCII characters, no whitespace).

Provider-specific fields:

- **AWS ( `provider = "aws"`):**
  - `role_arn` `string` required — IAM role ARN ( `arn:aws:iam::<12-digit-account-id>:role/<role-name>`).
  - `region` `string` required — AWS region for the STS exchange (for example, `"eu-west-1"`).
- **Google Cloud ( `provider = "gcp"`):**
  - `workload_identity_provider` `string` required — Resource name using the numeric project number ( `projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/<POOL_ID>/providers/<PROVIDER_ID>`). Pool and provider IDs must be 4 to 32 characters of `[a-z0-9-]` and cannot start with `gcp-`.
  - `service_account` `string` optional — Service account email for impersonation, domain-wide delegation, or Cloud Run. Required with `subject` or `target_url`.
  - `scopes` `string[]` optional — 1 to 20 OAuth scopes under `https://www.googleapis.com/auth/`. For access tokens, defaults to `["https://www.googleapis.com/auth/cloud-platform"]`. Required with `subject`. Omit with `target_url`.
  - `subject` `string` optional — Workspace user email for keyless domain-wide delegation (requires `service_account` and `scopes`). Omit with `target_url`.
  - `target_url` `string` optional — HTTPS origin of a [private Cloud Run service](https://developers.cloudflare.com/workers/configuration/federated-credentials/google-cloud/#call-a-private-cloud-run-service) ( `targetUrl` in `cloudflare.config.ts`). Use the `run.app` service URL, not a tag URL or custom domain. Omit the port, path, trailing slash, query, and fragment. Requires `service_account` and cannot be combined with `scopes` or `subject`. The binding sends an ID token instead of an access token.
- **Anthropic ( `provider = "anthropic"`):**
  - `organization_id` `string` required — Lowercase Anthropic organization UUID.
  - `federation_rule_id` `string` required — Federation rule ID ( `fdrl_...`).
  - `workspace_id` `string` optional — Workspace ID ( `wrkspc_...`). Required when the rule applies to multiple workspaces or all workspaces.
  - `service_account_id` `string` optional — Service account ID ( `svac_...`). Optional check that the rule targets that exact service account.
- **OpenAI ( `provider = "openai"`):**
  - `identity_provider_id` `string` required — [OpenAI Workload Identity Provider ID](https://developers.cloudflare.com/workers/configuration/federated-credentials/openai/#1-configure-workload-identity-federation-in-openai). Copy the exact value from OpenAI.
  - `service_account_id` `string` required — OpenAI service account ID from the provider mapping. Copy the exact value without changing its prefix.

Example:

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "federated_credentials": [
    {
      "binding": "ORDERS_AWS",
      "provider": "aws",
      "role_arn": "arn:aws:iam::123456789012:role/orders-worker",
      "region": "eu-west-1"
    },
    {
      "binding": "ANALYTICS_GCP",
      "provider": "gcp",
      "workload_identity_provider": "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
      "service_account": "analytics@my-project.iam.gserviceaccount.com"
    }
  ]
}
```

```toml
[[federated_credentials]]
binding = "ORDERS_AWS"
provider = "aws"
role_arn = "arn:aws:iam::123456789012:role/orders-worker"
region = "eu-west-1"

[[federated_credentials]]
binding = "ANALYTICS_GCP"
provider = "gcp"
workload_identity_provider = "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare"
service_account = "analytics@my-project.iam.gserviceaccount.com"
```

To configure federated credential bindings for [Previews](https://developers.cloudflare.com/workers/previews/), declare them under `previews.federated_credentials`.

### OIDC tokens

[OIDC token bindings](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) issue short-lived OpenID Connect JWTs (each with a unique `jti`) for your Worker identity through `env.<BINDING>.getToken()`. Each binding is scoped to one fixed audience.

- `binding` `string` required
  - The binding name exposed on `env`.
- `audience` `string` required
  - The `aud` claim of every issued JWT ( `1` to `2,048` printable ASCII characters, no whitespace).
- `alg` `string` optional
  - Signing algorithm: `"ES256"` (default) or `"RS256"`.

Example:

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "oidc_tokens": [
    {
      "binding": "API_TOKEN",
      "audience": "https://api.example.com"
    },
    {
      "binding": "AZURE_OIDC",
      "audience": "api://AzureADTokenExchange",
      "alg": "RS256"
    }
  ]
}
```

```toml
[[oidc_tokens]]
binding = "API_TOKEN"
audience = "https://api.example.com"

[[oidc_tokens]]
binding = "AZURE_OIDC"
audience = "api://AzureADTokenExchange"
alg = "RS256"
```

To configure OIDC token bindings for [Previews](https://developers.cloudflare.com/workers/previews/), declare them under `previews.oidc_tokens`.

### Workers AI

[Workers AI](https://developers.cloudflare.com/workers-ai/) allows you to run machine learning models, on the Cloudflare network, from your own code – whether that be from Workers, Pages, or anywhere via REST API.

Workers AI local development usage charges

Using Workers AI always accesses your Cloudflare account in order to run AI models and will incur usage charges even in local development.

Unlike other bindings, this binding is limited to one AI binding per Worker project.

- `binding` `string` required
  - The binding name.

Example:

```jsonc
{
	"ai": {
		"binding": "AI", // available in your Worker code on `env.AI`
	},
}
```

```toml
[ai]
binding = "AI"
```

### Workflows

[Workflows](https://developers.cloudflare.com/workflows/) allow you to build durable, multi-step applications using the Workers platform. A Workflow binding enables your Worker to create and manage Workflow instances programmatically.

To bind Workflows to your Worker, assign an array of the below object to the `workflows` key.

- `binding` `string` required
  - The binding name used to refer to the Workflow in your Worker. The binding must be [a valid JavaScript variable name ↗︎](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#variables). For example, `binding = "MY_WORKFLOW"` would be a valid name for the binding.
- `name` `string` required
  - The name of the Workflow.
- `class_name` `string` required
  - The name of the exported Workflow class. The `class_name` must match the name of the Workflow class exported from your Worker code.
- `script_name` `string` optional
  - The name of the Worker script where the Workflow class is defined. Only required if the Workflow is defined in a different Worker than the one the binding is configured on.
- `schedules` `string[]` optional
  - A list of cron schedules that create new instances of this Workflow automatically.
  - Use this when you want to run a Workflow on a recurring interval without defining top-level `triggers.crons` and a separate `scheduled` handler.
  - Use a Wrangler release that supports Workflow schedules. If your local schema does not recognize `schedules`, update Wrangler first.
- `default_retention` `object` optional
  - How long to retain the state of instances of this Workflow after they finish. Applied to instances that do not set their own [`retention`](https://developers.cloudflare.com/workflows/build/workers-api/#workflowinstancecreateoptions) when they are created.
  - `success_retention` `string | number` optional — How long to retain instances that complete successfully or are terminated, as a duration string such as `"3 days"` or a whole number of milliseconds.
  - `error_retention` `string | number` optional — How long to retain instances that end in an errored state, as a duration string such as `"7 days"` or a whole number of milliseconds.
  - Retention is capped at the [retention limit](https://developers.cloudflare.com/workflows/reference/limits/) for your account.
- `concurrency` `object` optional
  - `limit` `number` optional — The maximum number of instances of this Workflow that can run at the same time. Must be a positive integer, no higher than your account's [concurrency limit](https://developers.cloudflare.com/workflows/reference/limits/). Instances above the limit are queued. Refer to [Concurrency limits](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits).
  - Cannot be combined with `script_name`.
  - Requires Wrangler 4.127.0 or above.
- `jurisdiction` `string` optional
  - The jurisdiction that the instances of this Workflow run and store data in. Valid values: `"eu"`, `"fedramp"`, `"us"`. Refer to [Data location](https://developers.cloudflare.com/workflows/reference/data-location/).
  - Set when the Workflow is created, and cannot be changed afterwards. Cannot be combined with `script_name`.
  - Requires Wrangler 4.152.0 or above.

Example:

```jsonc
{
	"workflows": [
		{
			"binding": "<BINDING_NAME>",
			"name": "<WORKFLOW_NAME>",
			"class_name": "<CLASS_NAME>",
		},
	],
}
```

```toml
[[workflows]]
binding = "<BINDING_NAME>"
name = "<WORKFLOW_NAME>"
class_name = "<CLASS_NAME>"
```

#### Workflow exports

Note

Requires Wrangler 4.139.0 or above.

The `exports` field declares the Workflows this Worker defines, without a binding. Refer to [Declare Workflows in `exports`](https://developers.cloudflare.com/workflows/build/workers-api/#declare-workflows-in-exports).

Each Workflow entry in `exports` is keyed by the name of a class that extends `WorkflowEntrypoint`. The fields on each entry are:

- `type` `string` required
  - For Workflow entries, set this to `"workflow"`.
- `name` `string` required
  - The name of the Workflow. Two entries in `exports` cannot use the same name.
- `limits` `object` optional
  - `steps` `number` optional — The maximum number of steps a Workflow instance can run. Refer to [Workflow step limits](https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits).
- `concurrency` `object` optional
  - `limit` `number` optional — The maximum number of instances of this Workflow that can run at the same time. Accepts the same values as the [`workflows` binding](#workflows). Refer to [Concurrency limits](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits).
- `schedules` `string | string[]` optional
  - One or more cron schedules that create new instances of this Workflow automatically. Refer to [Schedule a Workflow directly](https://developers.cloudflare.com/workflows/build/trigger-workflows/#schedule-a-workflow-directly).
- `default_retention` `object` optional
  - How long to retain the state of instances of this Workflow after they finish. Accepts the same `success_retention` and `error_retention` fields as the [`workflows` binding](#workflows).
- `jurisdiction` `string` optional
  - The jurisdiction that the instances of this Workflow run and store data in. Accepts the same values as the [`workflows` binding](#workflows).
  - Requires Wrangler 4.152.0 or above.

A Workflow declared in `exports` does not need a `workflows` binding. If your configuration already has one, Wrangler still accepts it, as long as the binding uses the same class. From Wrangler 4.162.0, that binding cannot set `limits`, `concurrency`, `schedules`, `default_retention`, or `jurisdiction`. Set them on the export.

A `workflows` binding to a Workflow in another Worker cannot use the same `name` as a Workflow export in this Worker. Workflow names are unique per account.

Example:

```jsonc
{
	"exports": {
		"MyWorkflow": {
			"type": "workflow",
			"name": "my-workflow",
			"limits": {
				"steps": 25000,
			},
			"schedules": ["0 * * * *"],
		},
	},
}
```

```toml
[exports.MyWorkflow]
type = "workflow"
name = "my-workflow"
schedules = [ "0 * * * *" ]

  [exports.MyWorkflow.limits]
  steps = 25_000
```

The Worker calls each Workflow declared in `exports` through [`ctx.exports`](https://developers.cloudflare.com/workflows/build/workers-api/#call-a-workflow-through-ctxexports), keyed by class name.

## Assets

[Static assets](https://developers.cloudflare.com/workers/static-assets/) allows developers to run front-end websites on Workers. You can configure the directory of assets, an optional runtime binding, and routing configuration options.

You can only configure one collection of assets per Worker.

The following options are available under the `assets` key.

- `directory` `string` optional
  - Folder of static assets to be served.
  - Not required if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), which will automatically point to the client build output.
- `binding` `string` optional
  - The binding name used to refer to the assets. Optional, and only useful when a Worker script is set with `main`.
- `base_path` `string` optional, defaults to "/"
  - The URL path prefix where static assets are available. For example, set this to `/docs` to serve the root of `assets.directory` from `/docs/`. Refer to [Serving a subdirectory](https://developers.cloudflare.com/workers/static-assets/routing/advanced/serving-a-subdirectory/).
- `run_worker_first` `boolean | string[]` optional, defaults to false
  - Controls whether static assets are fetched directly, or a Worker script is invoked. Can be a boolean ( `true`/ `false`) or an array of route pattern strings with support for glob patterns ( `*`) and exception patterns ( `!` prefix). Patterns must begin with `/` or `!/`. Supports at most 100 entries (duplicates count toward the limit). Learn more about fetching assets when using [`run_worker_first`](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/#run-your-worker-script-first).
- `html_handling`: `"auto-trailing-slash" | "force-trailing-slash" | "drop-trailing-slash" | "none"` optional, defaults to "auto-trailing-slash"
  - Determines the redirects and rewrites of requests for HTML content. Learn more about the various options in [assets routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).
- `not_found_handling`: `"single-page-application" | "404-page" | "none"` optional, defaults to "none"
  - Determines the handling of requests that do not map to an asset. Learn more about the various options for [routing behavior](https://developers.cloudflare.com/workers/static-assets/#routing-behavior).

Example:

```jsonc
{
	"assets": {
		"directory": "./public",
		"binding": "ASSETS",
		"base_path": "/docs",
		"html_handling": "force-trailing-slash",
		"not_found_handling": "404-page",
	},
}
```

```toml
[assets]
directory = "./public"
binding = "ASSETS"
base_path = "/docs"
html_handling = "force-trailing-slash"
not_found_handling = "404-page"
```

You can also configure `run_worker_first` with an array of route patterns:

```jsonc
{
	"assets": {
		"directory": "./public",
		"binding": "ASSETS",
		"run_worker_first": [
			"/api/*", // API calls go to Worker first
			"!/api/docs/*", // EXCEPTION: For /api/docs/*, try static assets first
		],
	},
}
```

```toml
[assets]
directory = "./public"
binding = "ASSETS"
run_worker_first = [ "/api/*", "!/api/docs/*" ]
```

## Containers

You can define [Containers](https://developers.cloudflare.com/containers) to run alongside your Worker using the `containers` field.

Each Container application has a [scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/) that determines whether image and instance configuration is managed centrally or supplied by Durable Object code at runtime. The policy is immutable after the application is created.

Note

Each Container application must link to a Durable Object defined in the same Worker. Set `class_name` on the Container entry, or set `name` and reference that name from [`exports.<Class>.container`](#exports). Configure exactly one of these linkage directions.

### `default` scheduling policy

The `default` policy stores the image and instance configuration on the Container application and manages deployments as rollouts. It is used when `scheduling_policy` is omitted or set to `"default"`.

The following options are available:

- `scheduling_policy` `string` optional
  - Set to `"default"`, or omit this field.
- `image` `string` required
  - The image to use for the container. This can either be a local path to a `Dockerfile`, in which case `wrangler deploy` will build and push the image, or it can be an image reference. Supported registries are the Cloudflare Registry, Docker Hub, Amazon ECR, and Google Artifact Registry. For more information, refer to [Image Management](https://developers.cloudflare.com/containers/guides/image-management/).
- `class_name` `string` conditional
  - The corresponding Durable Object class name. This will make this Durable Object a container-enabled Durable Object and allow each instance to control a container. Refer to the [Durable Object Container API](https://developers.cloudflare.com/containers/api/durable-object-container/) for details.
  - Omit this field when the Container is linked by `name` from `exports.<Class>.container`.
- `name` `string` conditional
  - The name of your container. Used as an identifier. This will default to a combination of your Worker name, the class name, and your environment.
  - Required when `class_name` is omitted so that `exports.<Class>.container` can reference the Container.
- `instance_type` `string | object` optional
  - The instance type determines the amount of memory, CPU, and disk given to the container instance. Supported values are `"lite"`, `"basic"`, `"standard-1"`, `"standard-2"`, `"standard-3"`, and `"standard-4"`. The default is `"lite"`. For more information, refer to [Limits and Instance Types](https://developers.cloudflare.com/containers/platform/limits/#instance-types).
  - To specify a custom instance type, refer to [Custom instance types](#custom-instance-types).
- `max_instances` `number` optional
  - The maximum number of concurrent container instances. Stopped containers do not count towards this - you may have more container instances than this number overall, but only this many actively running containers at once. If a request to start a container will exceed this limit, that request will error.
  - Defaults to 20.
  - This value is only enforced when running in production on Cloudflare's network. This limit does not apply during local development, so you may run more instances than specified.
- `image_build_context` `string` optional
  - The build context of the application, by default it is the directory of `image`.
- `image_vars` `Record<string, string>` optional
  - Build-time variables, equivalent to using `--build-arg` with `docker build`. If you want to provide environment variables to your container at *runtime*, you should [pass them to `ctx.container.start()`](https://developers.cloudflare.com/containers/examples/env-vars-and-secrets/).
- `rollout_active_grace_period` `number` optional
  - During a [rollout](https://developers.cloudflare.com/containers/configuration/rollouts/), minimum seconds a container instance must already have been connected to its Durable Object before it may be replaced. Defaults to `0`. Still applies with `--containers-rollout=immediate`.
- `rollout_step_percentage` `number | number[]` optional
  - Percentage of container instances to update at each [rollout](https://developers.cloudflare.com/containers/configuration/rollouts/) step. A single number uses that step size ( `5`, `10`, `20`, `25`, `50`, or `100`). An array must contain ascending integer values from `10` through `100`, end in `100`, contain at most 10 entries, and contain no more entries than `max_instances`; its values are cumulative. Defaults to `100` if `max_instances` is omitted or less than `2`; otherwise defaults to `[10, 100]`. Override for one deploy with `--containers-rollout=immediate` (single 100% step; does not override grace period).
- `observability` `object` optional
  - Overrides the root Worker observability configuration for this Container application.
- `unsafe.configuration.experimental_flags` `string[]` optional
  - Experimental application flags.
- `ssh` `object` optional
  - Configuration for SSH through Wrangler. Refer to [SSH](#ssh).
- `wrangler_ssh` `object` optional; deprecated, use \`ssh\`
  - Deprecated alias for `ssh`. Still supported for backward compatibility.
- `authorized_keys` `object[]` optional
  - Public keys that should be added to the Container's `authorized_keys` file.
- `constraints` `object` optional
  - Placement constraints for the container. Refer to [Containers placement](https://developers.cloudflare.com/containers/concepts/placement/) for details.
- `constraints.regions` `string[]` optional
  - Limit container placement to specific geographic regions. Valid values: `"ENAM"`, `"WNAM"`, `"EEUR"`, `"WEUR"`, `"APAC"`, `"SAM"`, `"ME"`, `"OC"`, `"AFR"`.
- `constraints.jurisdiction` `string` optional
  - Restrict containers to compliance boundaries. Valid values: `"eu"`, `"fedramp"`.
- `observability` `object` optional
  - Configures observability for this container application when deploying with `wrangler deploy`.
  - If omitted, Wrangler uses the top-level [`observability`](#observability) setting as a fallback for that container.
  - If set, it overrides the top-level `observability` setting for that container.
- `observability.enabled` `boolean` optional
  - Shorthand for `observability.logs.enabled`.
- `observability.logs.enabled` `boolean` optional
  - Whether logs for this container are persisted to Cloudflare's observability platform.
- `observability.target_instance_percentage` `number` optional
  - Apply application-level observability changes to this percentage of running instances.
  - Must be an integer from `1` to `99`.
  - Cannot be used with `observability.target_instance_count`.
  - Requires observability to be enabled for the container.
- `observability.target_instance_count` `number` optional
  - Apply application-level observability changes to this many running instances.
  - Must be a positive integer.
  - Cannot be used with `observability.target_instance_percentage`.
  - Requires observability to be enabled for the container.

```jsonc
{
	"containers": [
		{
			"class_name": "MyContainer",
			"scheduling_policy": "default", // Optional, defaults to "default". Cannot be changed after the application is created.
			"image": "./Dockerfile",
			"max_instances": 10,
			"instance_type": "basic", // Optional, defaults to "lite"
			"observability": {
				"enabled": true,
				"target_instance_percentage": 25,
			},
			"image_vars": {
				"FOO": "BAR",
			},
			"constraints": {
				"regions": ["ENAM", "WNAM"],
				"jurisdiction": "fedramp",
			},
		},
	],
	"durable_objects": {
		"bindings": [
			{
				"name": "MY_CONTAINER",
				"class_name": "MyContainer",
			},
		],
	},
	"exports": {
		"MyContainer": {
			"type": "durable-object",
			"storage": "sqlite",
		},
	},
}
```

```toml
[[containers]]
class_name = "MyContainer"
scheduling_policy = "default"
image = "./Dockerfile"
max_instances = 10
instance_type = "basic"

  [containers.observability]
  enabled = true
  target_instance_percentage = 25

  [containers.image_vars]
  FOO = "BAR"

  [containers.constraints]
  regions = [ "ENAM", "WNAM" ]
  jurisdiction = "fedramp"

[[durable_objects.bindings]]
name = "MY_CONTAINER"
class_name = "MyContainer"

[exports.MyContainer]
type = "durable-object"
storage = "sqlite"
```

### `durable_object` scheduling policy

The `durable_object` policy is in beta. It lets each Durable Object supply its Container image or snapshot and instance size to `ctx.container.start()`. Set `scheduling_policy` to `"durable_object"` explicitly. The linked Durable Object must use SQLite storage.

A `durable_object` entry accepts only the following options. Wrangler rejects every other Container application field for this policy, including `image`, `instance_type`, `max_instances`, rollout settings, and placement constraints.

- `scheduling_policy` `string` required
  - Must be set to `"durable_object"`.
- `images` `Record<string, object>` optional
  - Named images that Durable Object code can access through `ctx.container.images`. A configuration can contain up to 100 named images, and each name must contain 1-128 characters.
  - Each named image must set exactly one of `dockerfile` or `image`.
- `images.<name>.dockerfile` `string` conditional
  - Path to a local Dockerfile. `wrangler deploy` builds and pushes the image.
- `images.<name>.build_context` `string` optional
  - Build context, relative to the Wrangler configuration file. Defaults to the directory of `dockerfile`. Only valid with `dockerfile`. Equivalent to `image_build_context` in the `default` policy.
- `images.<name>.build_vars` `Record<string, string>` optional
  - Build-time variables, equivalent to `image_vars` in the `default` policy. Only valid with `dockerfile`.
- `images.<name>.image` `string` conditional
  - A digest-pinned image reference in the Cloudflare Registry.
- `class_name` `string` conditional
  - The corresponding Durable Object class name.
  - Omit this field when the Container is linked by `name` from `exports.<Class>.container`.
- `name` `string` conditional
  - The name of the Container application. Defaults to a combination of your Worker name and the class name.
  - Required when `class_name` is omitted so that `exports.<Class>.container` can reference the Container.
- `observability` `object` optional
  - Set either `observability.enabled` or `observability.logs.enabled` to enable or disable application-wide Container logs.
  - Instance targeting with `target_instance_count` or `target_instance_percentage` is not supported. If you omit `observability`, Wrangler preserves the application's existing setting instead of inheriting the root Worker setting.
- `unsafe.configuration.experimental_flags` `string[]` optional
  - Experimental application flags. This is the only `unsafe` setting accepted with the `durable_object` policy.
- `ssh` `object` optional
  - Configuration for SSH through Wrangler. Refer to [SSH](#ssh). The deprecated `wrangler_ssh` alias is not accepted with the `durable_object` policy.
- `authorized_keys` `object[]` optional
  - Public keys that should be added to the Container's `authorized_keys` file. Refer to [Authorized keys](#authorized-keys).

Name one or more images and select one from Durable Object code when the Container starts:

```jsonc
{
	"containers": [
		{
			"class_name": "AgentComputer",
			"scheduling_policy": "durable_object",
			"images": {
				"base": {
					"dockerfile": "./container/Dockerfile",
					"build_context": ".",
					"build_vars": {
						"APP_ENV": "production",
					},
				},
			},
		},
	],
	"durable_objects": {
		"bindings": [
			{
				"name": "AGENT_COMPUTER",
				"class_name": "AgentComputer",
			},
		],
	},
	"exports": {
		"AgentComputer": {
			"type": "durable-object",
			"storage": "sqlite",
		},
	},
}
```

```toml
[[containers]]
class_name = "AgentComputer"
scheduling_policy = "durable_object"

[containers.images.base]
dockerfile = "./container/Dockerfile"
build_context = "."

  [containers.images.base.build_vars]
  APP_ENV = "production"

[[durable_objects.bindings]]
name = "AGENT_COMPUTER"
class_name = "AgentComputer"

[exports.AgentComputer]
type = "durable-object"
storage = "sqlite"
```

Configure the startup image or snapshot and instance size in `ctx.container.start()`. Refer to [Scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/) for a code example.

### Custom instance types

In Wrangler configuration, custom instance types apply only to the `default` scheduling policy. With the `durable_object` policy, pass a custom instance object to `ctx.container.start()` instead. Refer to [Scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/).

In place of the [named instance types](https://developers.cloudflare.com/containers/platform/limits/#instance-types), you can set a custom instance type by individually configuring vCPU, memory, and disk. See the [limits documentation](https://developers.cloudflare.com/containers/platform/limits/#custom-instance-types) for constraints on custom instance types.

The following options are available:

- `vcpu` `number` optional
  - The vCPU to be used by your container. Defaults to `0.0625` (1/16 vCPU).
- `memory_mib` `number` optional
  - The memory to be used by your container, in MiB. Defaults to `256`.
- `disk_mb` `number` optional
  - The disk to be used by your container, in MB. Defaults to `2000` (2GB).

```jsonc
{
	"containers": [
		{
			"image": "./Dockerfile",
			"instance_type": {
				"vcpu": 1,
				"memory_mib": 3072,
				"disk_mb": 4000,
			},
		},
	],
}
```

```toml
[[containers]]
image = "./Dockerfile"

  [containers.instance_type]
  vcpu = 1
  memory_mib = 3_072
  disk_mb = 4_000
```

### SSH

Configuration for SSH access to a Container instance through Wrangler. SSH configuration applies to both the `default` and `durable_object` scheduling policies. For a guide on connecting to Containers via SSH, refer to [SSH](https://developers.cloudflare.com/containers/guides/ssh/).

The following options are available:

- `enabled` `boolean` optional
  - Whether `wrangler containers ssh` can connect. Defaults to `true`. Set to `false` to turn off shell and SSH access.
- `port` `number` optional
  - The port for the SSH service to run on. Defaults to `22`. Only [OpenSSH connections](https://developers.cloudflare.com/containers/guides/ssh/#connect-with-openssh) use it.

### Authorized keys

An authorized key is a public key that can be used to [connect to a Container with OpenSSH](https://developers.cloudflare.com/containers/guides/ssh/#connect-with-openssh). A shell opened with `wrangler containers ssh` does not need one.

The following are properties of a key:

- `name` `string` required
  - The display name of the key.
- `public_key` `string` required
  - The public key itself.
  - Currently only the `ssh-ed25519` key type is supported.

## Bundling

Note

Wrangler bundling is not applicable if you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).

Wrangler can operate in two modes: the default bundling mode and `--no-bundle` mode. In bundling mode, Wrangler will traverse all the imports of your code and generate a single JavaScript "entry-point" file. Imported source code is "inlined/bundled" into this entry-point file.

It is also possible to include additional modules into your Worker, which are uploaded alongside the entry-point. Wrangler automatically appends built-in default rules for standard text, binary, and Wasm modules:

| Module type | Default globs |
| --- | --- |
| `Text` | `**/*.txt`, `**/*.html`, `**/*.sql` |
| `Data` | `**/*.bin` |
| `CompiledWasm` | `**/*.wasm`, `**/*.wasm?module` |

You only need to configure the `rules` key for non-default extensions (such as `**/*.md`) or to override how Wrangler treats a matching module (for example, loading `.js` files as `ESModule` instead of `CommonJS`). Wrangler evaluates custom rules before built-in defaults. To keep the default rules for the same module type, set `fallthrough: true` on the custom rule. For example, a `Text` rule for `**/*.md` needs `fallthrough: true` to keep the default `.txt`, `.html`, and `.sql` rules. Omit `fallthrough` if you intend to replace later rules for that type. The `rules` key accepts an array of objects with the following properties:

- `type` `string` required
  - The type of module. Must be one of: `ESModule`, `CommonJS`, `CompiledWasm`, `Text` or `Data`.
- `globs` `string[]` required
  - An array of glob rules (for example, `["**/*.md"]`). Refer to [glob ↗︎](https://man7.org/linux/man-pages/man7/glob.7.html).
- `fallthrough` `boolean` optional
  - When set to `true` on a rule, this allows you to have multiple rules for the same `Type`.

Example:

```jsonc
{
	"rules": [
		{
			"type": "Text",
			"globs": ["**/*.md"],
			"fallthrough": true,
		},
	],
}
```

```toml
[[rules]]
type = "Text"
globs = [ "**/*.md" ]
fallthrough = true
```

### Importing modules within a Worker

You can import and refer to these modules within your Worker, like so:

*index.jsjs*

```js
import markdown from "./example.md";

export default {
	async fetch() {
		return new Response(markdown);
	},
};
```

### Find additional modules

Normally Wrangler will only include additional modules that are statically imported in your source code as in the example above. By setting `find_additional_modules` to `true` in your configuration file, Wrangler will traverse the file tree below `base_dir`. Any files that match `rules` will also be included as unbundled, external modules in the deployed Worker. `base_dir` defaults to the directory containing your `main` entrypoint.

See [https://developers.cloudflare.com/workers/wrangler/bundling/ ↗︎](https://developers.cloudflare.com/workers/wrangler/bundling/) for more details and examples.

### Unbundled Workers

When `no_bundle` is `true`, Wrangler skips esbuild bundling and transpilation, so your entry point must already be runnable JavaScript without unbundled npm dependencies. Because `find_additional_modules` defaults to `true` in this mode, Wrangler searches recursively under `base_dir` and uploads modules that match your configured `rules` or its built-in defaults alongside the entry point.

Wrangler uploads the JavaScript entry point without a module rule. To include additional JavaScript modules, add an `ESModule` rule that matches the files you import, or a `CommonJS` rule for modules written in CommonJS.

To upload a plain JavaScript entry point with a relative ES module import, configure `no_bundle` and an `ESModule` rule:

```jsonc
{
	"main": "src/index.js",
	"no_bundle": true,
	"rules": [
		{
			"type": "ESModule",
			"globs": ["**/*.js"],
			"fallthrough": true,
		},
	],
}
```

```toml
main = "src/index.js"
no_bundle = true

[[rules]]
type = "ESModule"
globs = [ "**/*.js" ]
fallthrough = true
```

*src/dependency.jsjs*

```js
export function greet(name) {
	return `Hello, ${name}!`;
}
```

*src/index.jsjs*

```js
import { greet } from "./dependency.js";

export default {
	fetch() {
		return new Response(greet("world"));
	},
};
```

Wrangler keeps the `./dependency.js` import in `src/index.js` and uploads `src/dependency.js` as a separate ES module.

### Python Workers

By default, Python Workers bundle the files and folders in `python_modules` at the root of your Worker (alongside your wrangler config file). The files in this directory represent your vendored packages and is where the pywrangler tool copies packages into. In some cases, you may find that the files in this folder are too large and if your worker doesn't require them then they just grow your bundle size for no reason.

To fix this, you can exclude certain files from being included. To do this use the `python_modules.exclude` option, for example:

```jsonc
{
	"python_modules": {
		"exclude": ["**/*.pyc", "**/__pycache__"],
	},
}
```

```toml
[python_modules]
exclude = [ "**/*.pyc", "**/__pycache__" ]
```

This will exclude any .pyc files and `__pycache__` directories inside any subdirectory in `python_modules`.

By default, `python_modules.exclude` is set to `["**/*.pyc"]`, so be sure to include this when setting it to a different value.

## Local development settings

Note

If you're using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), you should use Vite's [server options ↗︎](https://vite.dev/config/server-options.html) instead.

You can configure various aspects of local development, such as the local protocol or port.

- `ip` `string` optional

* IP address for the local dev server to listen on. Defaults to `localhost`.

- `port` `number` optional

* Port for the local dev server to listen on. Defaults to `8787`.

- `inspector_port` `number` optional
  - Port for the local dev server's inspector (DevTools) to listen on. Defaults to `9229`. If you do not set this and the default port is in use, Wrangler picks another available port. Set this when you run several dev servers at once and need each inspector on a predictable port. The [`--inspector-port`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#dev) flag overrides this value.
- `inspector_ip` `string` optional
  - IP address for the local dev server's inspector to listen on. Defaults to `127.0.0.1`.
- `local_protocol` `string` optional
  - Protocol that local dev server listens to requests on. Defaults to `http`.
- `upstream_protocol` `string` optional
  - Protocol that the local dev server forwards requests on. Defaults to `https`.
- `host` `string` optional
  - Host to forward requests to, defaults to the host of the first `route` of the Worker.
- `enable_containers` `boolean` optional
  - Determines whether to enable containers during a local dev session, if they have been configured. Defaults to `true`. If set to `false`, you can develop the rest of your application without requiring Docker or other container tool, as long as you do not invoke any code that interacts with containers.
- `container_engine` `string` optional
  - Used for local development of [Containers](https://developers.cloudflare.com/containers/guides/local-dev). Wrangler will attempt to automatically find the correct socket to use to communicate with your container engine. If that does not work (usually surfacing as an `internal error` when attempting to connect to your Container), you can try setting the socket path using this option. You can also set this via the environment variable `DOCKER_HOST`.
- `generate_types` `boolean` optional
  - Generate types from your Worker configuration. Defaults to `false`.

```jsonc
{
	"dev": {
		"ip": "192.168.1.1",
		"port": 8080,
		"inspector_port": 9230,
		"local_protocol": "http",
	},
}
```

```toml
[dev]
ip = "192.168.1.1"
port = 8_080
inspector_port = 9_230
local_protocol = "http"
```

## Secrets

[Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) are a type of binding that allow you to [attach encrypted text values](https://developers.cloudflare.com/workers/wrangler/commands/general/#secret) to your Worker.

### `secrets` configuration property

The `secrets` configuration property lets you declare the secret names your Worker requires in your Wrangler configuration file. Required secrets are validated during local development and deploy, and used as the source of truth for type generation.

```jsonc
{
	"secrets": {
		"required": ["API_KEY", "DB_PASSWORD"],
	},
}
```

```toml
[secrets]
required = [ "API_KEY", "DB_PASSWORD" ]
```

**Type generation**

When `secrets` is defined at any config level, `wrangler types` generates typed bindings from the names listed in `secrets.required` and no longer infers secret names from `.dev.vars` or `.env` files. This lets you run type generation in environments where those files are not present.

Per-environment secrets are supported. Each named environment produces its own interface, and the aggregated `Env` type marks secrets that only appear in some environments as optional.

**Deploy**

When `secrets` is defined, `wrangler deploy` and `wrangler versions upload` validate that all secrets in `secrets.required` are configured on the Worker before the operation succeeds. If any required secrets are missing, the command fails with an error listing which secrets need to be set.

### Local development

Caution

Do not use `vars` to store sensitive information in your Worker's Wrangler configuration file. Use secrets instead.

Put secrets for use in local development in either a `.dev.vars` file or a `.env` file, in the same directory as the Wrangler configuration file.

Note

You can use the [`secrets` configuration property](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property) to declare which secret names your Worker requires. When defined, Wrangler loads keys from `.dev.vars` or `.env` that are listed in `secrets.required` or that override an existing entry in `vars`. Undeclared keys that are not in `secrets.required` or `vars` are excluded, and missing required secrets produce a warning.

Note

Choose to use either `.dev.vars` or `.env` but not both. When Wrangler selects a `.dev.vars` (or `.dev.vars.<environment-name>`) file, it skips `.env` loading and does not read from `process.env` — including automatic `process.env` lookup for `secrets.required`.

These files should be formatted using the [dotenv ↗︎](https://hexdocs.pm/dotenvy/dotenv-file-format.html) syntax. For example:

*.dev.vars / .envbash*

```bash
SECRET_KEY="value"
API_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
```

When `secrets.required` is configured alongside `vars`, local files can supply both declared secrets and overrides for configured `vars`, while unrelated keys are ignored:

```jsonc
{
	"vars": {
		"LOG_LEVEL": "info",
	},
	"secrets": {
		"required": ["API_TOKEN"],
	},
}
```

```toml
[vars]
LOG_LEVEL = "info"

[secrets]
required = [ "API_TOKEN" ]
```

*.env / .dev.varsbash*

```bash
API_TOKEN="local-token"     # Loaded (declared in secrets.required)
LOG_LEVEL="debug"           # Loaded (overrides configured vars.LOG_LEVEL)
UNDECLARED_KEY="ignored"    # Excluded (not in secrets.required or vars)
```

Do not commit secrets to git

The `.dev.vars` and `.env` files should not be committed to git. Add `.dev.vars*` and `.env*` to your project's `.gitignore` file.

To set different secrets for each Cloudflare environment, create files named `.dev.vars.<environment-name>` or `.env.<environment-name>`.

When you select a Cloudflare environment in your local development, the corresponding environment-specific file will be loaded ahead of the generic `.dev.vars` (or `.env`) file.

- When using `.dev.vars.<environment-name>` files, all secrets must be defined per environment. If `.dev.vars.<environment-name>` exists then only this will be loaded; the `.dev.vars` file will not be loaded.
- In contrast, all matching `.env` files are loaded and the values are merged. For default file selection, each key takes the value from the highest-precedence file that defines it, in the following order (highest to lowest):
  - `.env.<environment-name>.local` (most specific)
  - `.env.<environment-name>`
  - `.env.local`
  - `.env` (least specific)

Controlling \`.env\` handling

It is possible to control how `.env` files are loaded in local development by setting environment variables on the process running the tools.

- To disable loading local dev vars from `.env` files without providing a `.dev.vars` file, set the `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV` environment variable to `"false"`.
- To include every environment variable defined in your system's process environment as a local development variable, ensure no `.dev.vars` file is selected and set `CLOUDFLARE_INCLUDE_PROCESS_ENV` to `"true"`.
- When you use the [`secrets` configuration property](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property), Wrangler automatically includes matching `secrets.required` keys from `process.env` only when it takes the enabled `.env` (dotenv) path — that is, when no `.dev.vars` (or `.dev.vars.<environment-name>`) file is selected and `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV` is not `"false"`. If a `.dev.vars` file is selected, shell values in `process.env` do not fill in missing keys; either add all required values to that `.dev.vars` file or switch to `.env` files instead.

## Module Aliasing

Note

If you are using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) or the [Workers Vitest integration](https://developers.cloudflare.com/workers/testing/vitest-integration/), `alias` is replaced by Vite's [`resolve.alias` ↗︎](https://vite.dev/config/shared-options.html#resolve-alias).

You can configure Wrangler to replace all calls to import a particular package with a module of your choice, by configuring the `alias` field:

```jsonc
{
	"alias": {
		"foo": "./replacement-module-filepath",
	},
}
```

```toml
[alias]
foo = "./replacement-module-filepath"
```

*replacement-module-filepath.jsjs*

```js
export const bar = "baz";
```

With the configuration above, any calls to `import` or `require()` the module `foo` will be aliased to point to your replacement module:

```js
import { bar } from "foo";

console.log(bar); // returns "baz"
```

### Bundling issues

When Wrangler bundles your Worker, it might fail to resolve dependencies. Setting up an alias for such dependencies is a simple way to fix the issue.

However, before doing so, verify that the package is correctly installed in your project, either as a direct dependency in `package.json` or as a transitive dependency.

If an alias is the correct solution for your dependency issue, you have several options:

- **Alternative implementation** — Implement the module's logic in a Worker-compatible manner, ensuring that all the functionality remains intact.
- **No-op module** — If the module's logic is unused or irrelevant, point the alias to an empty file. This makes the module a no-op while fixing the bundling issue.
- **Runtime error** — If the module's logic is unused and the Worker should not attempt to use it (for example, because of security vulnerabilities), point the alias to a file with a single top-level `throw` statement. This fixes the bundling issue while ensuring the module is never actually used.

### Example: Aliasing dependencies from NPM

You can use module aliasing to provide an implementation of an NPM package that does not work on Workers — even if you only rely on that NPM package indirectly, as a dependency of one of your Worker's dependencies.

For example, some NPM packages depend on [`node-fetch` ↗︎](https://www.npmjs.com/package/node-fetch), a package that provided a polyfill of the [`fetch()` API](https://developers.cloudflare.com/workers/runtime-apis/fetch/), before it was built into Node.js.

`node-fetch` isn't needed in Workers, because the `fetch()` API is provided by the Workers runtime. And `node-fetch` doesn't work on Workers, because it relies on currently unsupported Node.js APIs from the `http`/`https` modules.

You can alias all imports of `node-fetch` to instead point directly to the `fetch()` API that is built into the Workers runtime:

```jsonc
{
	"alias": {
		"node-fetch": "./fetch-polyfill",
	},
}
```

```toml
[alias]
node-fetch = "./fetch-polyfill"
```

*./fetch-polyfilljs*

```js
export default fetch;
```

### Example: Aliasing Node.js APIs

You can use module aliasing to provide your own polyfill implementation of a Node.js API that is not yet available in the Workers runtime.

For example, let's say the NPM package you rely on calls [`fs.readFile` ↗︎](https://nodejs.org/api/fs.html#fsreadfilepath-options-callback). You can alias the fs module by adding the following to your Worker's Wrangler configuration file:

```jsonc
{
	"alias": {
		"fs": "./fs-polyfill",
	},
}
```

```toml
[alias]
fs = "./fs-polyfill"
```

*./fs-polyfilljs*

```js
export function readFile() {
	// ...
}
```

In many cases, this allows you to work provide just enough of an API to make a dependency work. You can learn more about Cloudflare Workers' support for Node.js APIs on the [Cloudflare Workers Node.js API documentation page](https://developers.cloudflare.com/workers/runtime-apis/nodejs/).

## Source maps

[Source maps](https://developers.cloudflare.com/workers/observability/source-maps/) translate compiled and minified code back to the original code that you wrote. Source maps are combined with the stack trace returned by the JavaScript runtime to present you with a stack trace.

Source maps are uploaded by default for JavaScript and TypeScript Workers. Frameworks and custom builds must also [generate maps](https://developers.cloudflare.com/workers/observability/source-maps/#frameworks-and-custom-builds).

- `upload_source_maps` `boolean` optional
  - Controls whether Wrangler generates and uploads source map files when you run [`wrangler deploy`](https://developers.cloudflare.com/workers/wrangler/commands/general/#deploy), [`wrangler versions upload`](https://developers.cloudflare.com/workers/wrangler/commands/general/#versions-upload), or [`wrangler preview`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#preview).
  - When unset, Wrangler uploads source maps and skips any it cannot resolve. This is the default from Wrangler 4.150.0. Earlier versions only upload source maps when this is set to `true`.
  - When set to `true`, Wrangler fails the upload if a source map cannot be resolved.
  - When set to `false`, Wrangler does not upload source maps.

Example:

```jsonc
{
	"upload_source_maps": false,
}
```

```toml
upload_source_maps = false
```

## Workers Sites

Use Workers Static Assets Instead

You should use [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) to host full-stack applications instead of Workers Sites. It has been deprecated in Wrangler v4, and the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) does not support Workers Sites. Do not use Workers Sites for new projects.

[Workers Sites](https://developers.cloudflare.com/workers/configuration/sites/) allows you to host static websites, or dynamic websites using frameworks like Vue or React, on Workers.

- `bucket` `string` required
  - The directory containing your static assets. It must be a path relative to your Wrangler configuration file.
- `include` `string[]` optional
  - An exclusive list of `.gitignore`-style patterns that match file or directory names from your bucket location. Only matched items will be uploaded.
- `exclude` `string[]` optional
  - A list of `.gitignore`-style patterns that match files or directories in your bucket that should be excluded from uploads.

Example:

```jsonc
{
	"site": {
		"bucket": "./public",
		"include": ["upload_dir"],
		"exclude": ["ignore_dir"],
	},
}
```

```toml
[site]
bucket = "./public"
include = [ "upload_dir" ]
exclude = [ "ignore_dir" ]
```

## Proxy support

Corporate networks will often have proxies on their networks and this can sometimes cause connectivity issues. To configure Wrangler with the appropriate proxy details, [add the following environmental variables](https://developers.cloudflare.com/workers/configuration/environment-variables/):

- `https_proxy`
- `HTTPS_PROXY`
- `http_proxy`
- `HTTP_PROXY`

To configure this on macOS, add `HTTP_PROXY=http://<YOUR_PROXY_HOST>:<YOUR_PROXY_PORT>` before your Wrangler commands.

Example:

```sh
$ HTTP_PROXY=http://localhost:8080 wrangler dev
```

If your IT team has configured your computer's proxy settings, be aware that the first non-empty environment variable in this list will be used when Wrangler makes outgoing requests.

For example, if both `https_proxy` and `http_proxy` are set, Wrangler will only use `https_proxy` for outgoing requests.

## Source of truth

We recommend treating your Wrangler configuration file as the source of truth for your Worker configuration, and to avoid making changes to your Worker via the Cloudflare dashboard if you are using Wrangler.

If you need to make changes to your Worker from the Cloudflare dashboard, the dashboard will generate a TOML snippet for you to copy into your Wrangler configuration file, which will help ensure your Wrangler configuration file is always up to date.

If you change your environment variables in the Cloudflare dashboard, Wrangler will override them the next time you deploy. If you want to disable this behavior, add `keep_vars = true` to your Wrangler configuration file.

If you change your routes in the dashboard, Wrangler will override them in the next deploy with the routes you have set in your Wrangler configuration file. To manage routes via the Cloudflare dashboard only, remove any route and routes keys from your Wrangler configuration file. Then add `workers_dev = false` to your Wrangler configuration file. For more information, refer to [Deprecations](https://developers.cloudflare.com/workers/wrangler/deprecations/#other-deprecated-behavior).

Wrangler will not delete your secrets (encrypted environment variables) unless you run `wrangler secret delete <key>`.

## Generated Wrangler configuration

Note

This section describes a feature that can be implemented by frameworks and other build tools that are integrating with Wrangler.

It is unlikely that an application developer will need to use this feature, but it is documented here to help you understand when Wrangler is using a generated configuration rather than the original, user's configuration.

For example, when using the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), an output Worker configuration file is generated as part of the build. This is then used for preview and deployment.

Some framework tools, or custom pre-build processes, generate a modified Wrangler configuration to be used to deploy the Worker code. In this case, the tool may also create a special `.wrangler/deploy/config.json` file that redirects Wrangler to use the generated configuration rather than the original, user's configuration.

Wrangler uses this generated configuration only for the following deploy and dev related commands:

- `wrangler deploy`
- `wrangler dev`
- `wrangler versions upload`
- `wrangler versions deploy`
- `wrangler pages deploy`
- `wrangler pages functions build`

When running these commands, Wrangler looks up the directory tree from the current working directory for a file at the path `.wrangler/deploy/config.json`. This file must contain only a single JSON object of the form:

```json
{ "configPath": "../../path/to/wrangler.jsonc" }
```

When this `config.json` file exists, Wrangler will follow the `configPath` (relative to the `.wrangler/deploy/config.json` file) to find the generated Wrangler configuration file to load and use in the current command. Wrangler will display messaging to the user to indicate that the configuration has been redirected to a different file than the user's configuration file.

The generated configuration file should not include any [environments](#environments). This is because such a file, when required, should be created as part of a build step, which should already target a specific environment. These build tools should generate distinct deployment configuration files for different environments.

### Custom build tool example

A common example of using a redirected configuration is where a custom build tool, or framework, wants to modify the user's configuration to be used when deploying, by generating a new configuration in a `dist` directory.

- First, the user writes code that uses Cloudflare Workers resources, configured via a user's Wrangler configuration file like the following:

  ```jsonc
  {
  	"$schema": "./node_modules/wrangler/config-schema.json",
  	"name": "my-worker",
  	"main": "src/index.ts",
      "upload_source_maps": true,
  	"vars": {
  		"MY_VARIABLE": "production variable",
  	},
  	"env": {
  		"staging": {
  			"vars": {
  				"MY_VARIABLE": "staging variable",
  			},
  		},
  	},
  }
  ```

  ```toml
  "$schema" = "./node_modules/wrangler/config-schema.json"
  name = "my-worker"
  main = "src/index.ts"
  upload_source_maps = true

  [vars]
  MY_VARIABLE = "production variable"

  [env.staging.vars]
  MY_VARIABLE = "staging variable"
  ```

  This configuration points `main` at the user's code entry-point and defines the `MY_VARIABLE` variable in two different environments.
- Then, the user runs a custom build for a given environment (for example `staging`). This will read the user's Wrangler configuration file to find the source code entry-point and environment specific settings:

  ```bash
  > my-tool build --env=staging
  ```

- `my-tool` generates a `dist` directory that contains both compiled code and a new generated deployment configuration file, containing only the settings for the given environment. It also creates a `.wrangler/deploy/config.json` file that redirects Wrangler to the new, generated deployment configuration file:
  - dist/
    - index.js
    - wrangler.jsonc
  - .wrangler/
    - deploy/
      - config.json

The generated `dist/wrangler.jsonc` might contain:

```json
{
	"name": "my-worker",
	"main": "./index.js",
	"vars": {
		"MY_VARIABLE": "staging variable"
	}
}
```

Now, the `main` property points to the generated code entry-point, no environment is defined, and the `MY_VARIABLE` variable is resolved to the staging environment value.

And the `.wrangler/deploy/config.json` contains the path to the generated configuration file:

```json
{
	"configPath": "../../dist/wrangler.jsonc"
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/wrangler/configuration/#page","headline":"Configuration","description":"Use a configuration file to customize the development and deployment setup for your Worker project and other Developer Platform products.","url":"https://developers.cloudflare.com/workers/wrangler/configuration/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/wrangler/configuration/og.png?v=757cd9bbad5852dd","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
