---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: A guide for migrating from Cloudflare Pages to Cloudflare Workers. Includes a compatibility matrix for comparing the features of Cloudflare Workers and Pages.
title: Migrate from Pages to Workers
image: https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/og.png?v=edab3eb43a5d9092
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Migrate from Pages to Workers

You can deploy full-stack applications, including front-end static assets and back-end APIs, as well as server-side rendered pages (SSR), with [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/).

Like Pages, requests for static assets on Workers are free, and [Pages Functions](#pages-functions) invocations are charged at the same rate as Workers, so you can expect [a similar cost structure](https://developers.cloudflare.com/workers/platform/pricing/#workers).

Unlike Pages, Workers has a broader set of features available, including Durable Objects, Workflows, Containers, Cron Triggers, and comprehensive Observability. A complete list is in the [compatibility matrix](#compatibility-matrix).

## Migration

Migrating from Cloudflare Pages to Cloudflare Workers is often straightforward. The following are the most common steps to migrate your project.

### Deployments and asset availability

Each Worker version has its own set of static assets. HTML and asset requests can use different versions while a deployment change spreads across the network, or during a gradual deployment. Older pages can also request files after a newer release starts serving traffic.

Review [Version skew and static assets](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/) when migrating your release process. How long a file stays cached is separate from which versions can serve it. The Pages cache-retention description does not tell you how long Workers stores assets.

### Frameworks

If your Pages project uses [a popular framework](https://developers.cloudflare.com/workers/framework-guides/), most frameworks already have adapters available for Cloudflare Workers. Switch out any Pages-specific adapters for the Workers equivalent and follow the framework guide.

For supported frameworks without an existing Workers configuration file, Wrangler can detect your framework, install the Workers adapter, and generate a `wrangler.jsonc` file with [`wrangler setup`](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/).

`wrangler setup` refuses to run while a Pages configuration file with `pages_build_output_dir` is present. If Wrangler does not detect a framework, a `functions/` directory also identifies the project as Pages. For a supported framework, save the Pages configuration for rollback and move it out of the project before running setup. Otherwise, follow the [framework guide](https://developers.cloudflare.com/workers/framework-guides/) or migrate the Pages Functions manually.

### Project configuration

If your project does not already have one, create a [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) (either `wrangler.jsonc`, `wrangler.json`, or `wrangler.toml`) in the root of your project. The two mandatory fields are:

- [`name`](https://developers.cloudflare.com/workers/wrangler/configuration/#inheritable-keys)

  Set this to the name of the Worker you want to deploy to. This can be the same as your existing Pages project name, as long as it conforms to Workers' name restrictions (for example, max length).
- [`compatibility_date`](https://developers.cloudflare.com/workers/configuration/compatibility-dates/)

  If you were already using [Pages Functions](https://developers.cloudflare.com/pages/functions/wrangler-configuration/#inheritable-keys), set this to the same date configured there. Otherwise, set it to the current date.

#### Build output directory

Where you previously configured a build output directory for Pages (in either a [Wrangler configuration file](https://developers.cloudflare.com/pages/functions/wrangler-configuration/#inheritable-keys) or in [the Cloudflare dashboard](https://developers.cloudflare.com/pages/configuration/build-configuration/#build-commands-and-directories)), set the [`assets.directory`](https://developers.cloudflare.com/workers/static-assets/binding/#directory) value for a Worker project.

Before, with **Cloudflare Pages**:

```jsonc
{
	"name": "my-pages-project",
	"pages_build_output_dir": "./dist/client/"
}
```

```toml
name = "my-pages-project"
pages_build_output_dir = "./dist/client/"
```

Now, with **Cloudflare Workers**:

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"assets": {
		"directory": "./dist/client/"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"

[assets]
directory = "./dist/client/"
```

Note

If your Worker only contains assets and no Worker script, remove the `"binding": "ASSETS"` field from your configuration file, because it is only valid if you have a Worker script indicated by a `"main"` property. Refer to the [Assets binding](#assets-binding) section.

#### Serving behavior

Pages would automatically attempt to determine the type of project you deployed. It would look for `404.html` and `index.html` files as signals for whether the project was likely a [Single Page Application (SPA)](https://developers.cloudflare.com/pages/configuration/serving-pages/#single-page-application-spa-rendering) or if it should [serve custom 404 pages](https://developers.cloudflare.com/pages/configuration/serving-pages/#not-found-behavior).

In Workers, to prevent accidental misconfiguration, this behavior is explicit and [must be set up manually](https://developers.cloudflare.com/workers/static-assets/routing/).

For a Single Page Application (SPA):

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"assets": {
		"directory": "./dist/client/",
		"not_found_handling": "single-page-application"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"

[assets]
directory = "./dist/client/"
not_found_handling = "single-page-application"
```

For custom 404 pages:

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"assets": {
		"directory": "./dist/client/",
		"not_found_handling": "404-page"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"

[assets]
directory = "./dist/client/"
not_found_handling = "404-page"
```

##### Ignoring assets

Pages would automatically exclude some files and folders from being uploaded as static assets such as `node_modules`, `.DS_Store`, and `.git`. If you wish to also avoid uploading these files to Workers, you can create an [`.assetsignore` file](https://developers.cloudflare.com/workers/static-assets/binding/#ignoring-assets) in your project's static asset directory.

*dist/client/.assetsignoretxt*

```txt
**/node_modules
**/.DS_Store
**/.git
```

#### Pages Functions

##### Full-stack framework

If you use a full-stack framework powered by [Pages Functions](https://developers.cloudflare.com/pages/functions/), ensure you have [updated your framework](#frameworks) to target Workers instead of Pages.

| Framework | Pages setup | Workers equivalent |
| --- | --- | --- |
| [Astro](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) | `@astrojs/cloudflare` targeting Pages | `@astrojs/cloudflare` targeting Workers with `wrangler.jsonc` |
| [SvelteKit](https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/) | `@sveltejs/adapter-cloudflare` targeting Pages | `@sveltejs/adapter-cloudflare` with `wrangler.jsonc` |
| [Nuxt](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/nuxt/) | Nitro `cloudflare_pages` preset | Nitro `cloudflare_module` preset with `wrangler.jsonc` |
| [Remix v2](https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/) | `@remix-run/cloudflare-pages` | Upgrade to React Router v7 with [`@cloudflare/vite-plugin`](https://developers.cloudflare.com/workers/vite-plugin/). |
| [Next.js](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) | `@cloudflare/next-on-pages` | [vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) or [OpenNext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) |
| [Hono](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/hono/) | `hono/cloudflare-pages` adapter | Standard `hono` Worker entrypoint with [`@cloudflare/vite-plugin`](https://developers.cloudflare.com/workers/vite-plugin/) |
| [SolidStart](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/solid/) | Nitro `cloudflare_pages` preset | Nitro Workers output with `wrangler.jsonc` |

##### Pages Functions with an "advanced mode" `_worker.js` file

If you use Pages Functions with an ["advanced mode" `_worker.js` file](https://developers.cloudflare.com/pages/functions/advanced-mode/), ensure this script does not get uploaded as a static asset. Either move `_worker.js` out of the static asset directory (recommended), or create [an `.assetsignore` file](https://developers.cloudflare.com/workers/static-assets/binding/#ignoring-assets) in the static asset directory and include `_worker.js` within it.

*dist/client/.assetsignoretxt*

```txt
_worker.js
```

Then, update your configuration file's `main` field to point to the location of this Worker script. If your script calls `env.ASSETS.fetch()`, configure the `ASSETS` binding as shown below:

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"main": "./dist/client/_worker.js",
	"upload_source_maps": true,
	"assets": {
		"directory": "./dist/client/",
		"binding": "ASSETS"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
main = "./dist/client/_worker.js"
upload_source_maps = true

[assets]
directory = "./dist/client/"
binding = "ASSETS"
```

##### Pages Functions with a `functions/` folder

If you use **Pages Functions with a [folder of `functions/`](https://developers.cloudflare.com/pages/functions/)**, you must first compile these functions into a single Worker script with the [`wrangler pages functions build`](https://developers.cloudflare.com/workers/wrangler/commands/pages/#pages-functions-build) command.

npmyarnpnpm

```
npx wrangler pages functions build --outdir=./dist/worker/
```

```
yarn wrangler pages functions build --outdir=./dist/worker/
```

```
pnpm wrangler pages functions build --outdir=./dist/worker/
```

The standalone Pages build command does not read compatibility settings from your Workers configuration. Pass the original Pages project's compatibility date with `--compatibility-date` and any compatibility flags with `--compatibility-flags`.

Although this command will remain available to you to run at any time, we do recommend considering using another framework if you wish to continue to use file-based routing. [HonoX ↗︎](https://github.com/honojs/honox) is one popular option.

Set `main` to the compiled Worker script and configure the `ASSETS` binding. The compiled script uses `env.ASSETS.fetch()` when no Function handles a request or middleware passes the request through without a response:

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"main": "./dist/worker/index.js",
	"upload_source_maps": true,
	"assets": {
		"directory": "./dist/client/",
		"binding": "ASSETS"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
main = "./dist/worker/index.js"
upload_source_maps = true

[assets]
directory = "./dist/client/"
binding = "ASSETS"
```

##### `_routes.json` and Pages Functions middleware

If you authored [a `_routes.json` file](https://developers.cloudflare.com/pages/functions/routing/#create-a-_routesjson-file) in your Pages project, or used [middleware](https://developers.cloudflare.com/pages/functions/middleware/) in Pages Functions, review how your Worker script routes requests. Pages defaults to running Pages Functions ahead of static assets, and `_routes.json` and middleware customize that behavior.

By default, Workers serves a matching static asset before invoking your Worker script. Set [`assets.run_worker_first`](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/#run-your-worker-script-first) to `true` to run your script before static assets on every request.

If you pass an array of route patterns (such as `["/api", "/api/*", "!/api/docs", "!/api/docs/*"]`), positive matches run your Worker script first and negative (`!`) matches go directly to static assets. Paths that match neither keep the default behavior: a request can still invoke your Worker script if no asset matches and [`not_found_handling`](https://developers.cloudflare.com/workers/static-assets/#routing-behavior) does not serve a fallback. In Pages `_routes.json`, `/api/*` also matches `/api`, but in `run_worker_first` it does not. List the bare path separately for any include or exclude that needs to match it.

Unlike `_routes.json`, an array does not limit Worker invocations to the listed paths. To preserve where your Pages Functions and middleware run, apply the original include and exclude rules in your Worker before dispatching to the compiled Functions. For requests outside that scope, return `env.ASSETS.fetch(request)` without dispatching to the Functions.

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"main": "./dist/worker/index.js",
	"upload_source_maps": true,
	"assets": {
		"directory": "./dist/client/",
		"binding": "ASSETS",
		"run_worker_first": ["/api", "/api/*", "!/api/docs", "!/api/docs/*"]
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
main = "./dist/worker/index.js"
upload_source_maps = true

[assets]
directory = "./dist/client/"
binding = "ASSETS"
run_worker_first = [ "/api", "/api/*", "!/api/docs", "!/api/docs/*" ]
```

After migrating your routing rules, remove `_routes.json` from your static asset directory or add `/_routes.json` to [`.assetsignore`](https://developers.cloudflare.com/workers/static-assets/binding/#ignoring-assets). Workers does not exclude this file from static asset uploads by default.

##### Starting from scratch

You can also start a new Worker script from scratch and use Wrangler's latest runtime features, such as [`WorkerEntrypoint`](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/), [TypeScript support](https://developers.cloudflare.com/workers/languages/typescript/), and [bundling](https://developers.cloudflare.com/workers/wrangler/bundling/):

*./worker/index.jsjs*

```js
import { WorkerEntrypoint } from "cloudflare:workers";

export default class extends WorkerEntrypoint {
	async fetch(request) {
		return new Response("Hello, world!");
	}
}
```

*./worker/index.tsts*

```ts
import { WorkerEntrypoint } from "cloudflare:workers";

export default class extends WorkerEntrypoint {
	async fetch(request: Request) {
		return new Response("Hello, world!");
	}
}
```

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"main": "./worker/index.ts",
	"upload_source_maps": true,
	"assets": {
		"directory": "./dist/client/"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
main = "./worker/index.ts"
upload_source_maps = true

[assets]
directory = "./dist/client/"
```

##### Translate Pages Functions, middleware, and Pages Plugins

When rewriting `functions/` handlers into a native Worker instead of compiling them with `wrangler pages functions build`, map the Pages `EventContext` API to the standard Workers `fetch(request, env, ctx)` handler:

| Pages Functions (`EventContext`) | Cloudflare Workers (`fetch(request, env, ctx)`) |
| --- | --- |
| `context.request` | `request` |
| `context.env` | `env` (configure `assets.binding` for `env.ASSETS.fetch(request)`) |
| `context.waitUntil(promise)` | `ctx.waitUntil(promise)` |
| `context.passThroughOnException()` | To preserve an intentional static asset fallback, catch the error and return `env.ASSETS.fetch(request)`. `ctx.passThroughOnException()` falls back to an origin server on a [Worker Route](https://developers.cloudflare.com/workers/configuration/routing/routes/), not to Worker assets. |
| `context.next()` | `env.ASSETS.fetch(request)` (or `await next()` in [Hono](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/hono/) middleware) |
| `context.params` and `context.data` | Framework router (such as Hono `c.req.param()` and `c.set()` / `c.get()`) or `URLPattern` |

For example, a Pages `_middleware.ts` file that wraps static assets with a custom response header:

*functions/\_middleware.jsjs*

```js
export const onRequest = async (context) => {
	const response = await context.next();
	const updated = new Response(response.body, response);
	updated.headers.set("X-Frame-Options", "DENY");
	return updated;
};
```

*functions/\_middleware.tsts*

```ts
export const onRequest: PagesFunction = async (context) => {
	const response = await context.next();
	const updated = new Response(response.body, response);
	updated.headers.set("X-Frame-Options", "DENY");
	return updated;
};
```

Becomes a Workers `fetch` handler (with `assets.binding` set to `"ASSETS"` and `assets.run_worker_first` configured for the paths you want to intercept):

*src/index.jsjs*

```js
export default {
	async fetch(request, env) {
		const response = await env.ASSETS.fetch(request);
		const updated = new Response(response.body, response);
		updated.headers.set("X-Frame-Options", "DENY");
		return updated;
	},
};
```

*src/index.tsts*

```ts
interface Env {
	ASSETS: Fetcher;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const response = await env.ASSETS.fetch(request);
		const updated = new Response(response.body, response);
		updated.headers.set("X-Frame-Options", "DENY");
		return updated;
	},
} satisfies ExportedHandler<Env>;
```

If your project uses [Pages Plugins](https://developers.cloudflare.com/pages/functions/plugins/) (`@cloudflare/pages-plugin-*`), `wrangler pages functions build` compiles them into the generated Worker as a transition step. When moving to a native Worker, replace plugins with standard Workers integrations, such as calling the [Turnstile siteverify API](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), validating [Cloudflare Access JWTs](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/), or using framework middleware.

#### Assets binding

Pages automatically provided [an `ASSETS` binding](https://developers.cloudflare.com/pages/functions/api-reference/#envassetsfetch) to access static assets from Pages Functions. In Workers, the name of this binding is customizable and it must be manually configured:

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"main": "./worker/index.ts",
	"upload_source_maps": true,
	"assets": {
		"directory": "./dist/client/",
		"binding": "ASSETS"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
main = "./worker/index.ts"
upload_source_maps = true

[assets]
directory = "./dist/client/"
binding = "ASSETS"
```

#### Runtime

If you had customized [placement](https://developers.cloudflare.com/workers/configuration/placement/), or set a [compatibility date](https://developers.cloudflare.com/workers/configuration/compatibility-dates/) or any [compatibility flags](https://developers.cloudflare.com/workers/configuration/compatibility-flags/) in your Pages project, you can define the same in your Wrangler configuration file:

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"compatibility_flags": ["nodejs_compat"],
	"main": "./worker/index.ts",
	"upload_source_maps": true,
	"placement": {
		"mode": "smart"
	},
	"assets": {
		"directory": "./dist/client/",
		"binding": "ASSETS"
	}
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
compatibility_flags = [ "nodejs_compat" ]
main = "./worker/index.ts"
upload_source_maps = true

[placement]
mode = "smart"

[assets]
directory = "./dist/client/"
binding = "ASSETS"
```

### Variables, secrets and bindings

[Variables](https://developers.cloudflare.com/workers/configuration/environment-variables/) and [bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/) can be set in your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/) and are made available in your Worker's environment (`env`). [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) can be uploaded with Wrangler or defined in the Cloudflare dashboard for [production](https://developers.cloudflare.com/workers/configuration/secrets/#adding-secrets-to-your-project) and [`.dev.vars` for local development](https://developers.cloudflare.com/workers/configuration/secrets/#local-development-with-secrets).

If you are [using Workers Builds](#builds), ensure you also [configure any variables relevant to the build environment there](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/). Unlike Pages, Workers does not share the same set of runtime and build-time variables.

### Wrangler commands

Where previously you used [`wrangler pages dev`](https://developers.cloudflare.com/workers/wrangler/commands/pages/#pages-dev) and [`wrangler pages deploy`](https://developers.cloudflare.com/workers/wrangler/commands/pages/#pages-deploy), now instead use [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#dev) and [`wrangler deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy). Additionally, if you are using a Vite-powered framework, the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) may be able to offer you an even simpler development experience.

Wrangler uses a different default port for local development

`wrangler pages dev` exposes the local development server at `http://localhost:8788` by default, whereas `wrangler dev` exposes it at `http://localhost:8787/`.

You can customize the port using `--port`.

### Builds

If you are using Pages' built-in CI/CD system, you can swap this for Workers Builds by first [connecting your repository to Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/#get-started) and then [disabling automatic deployments on your Pages project](https://developers.cloudflare.com/pages/configuration/git-integration/#disable-automatic-deployments).

#### Build environment variables

If your build scripts read default Cloudflare Pages build environment variables, update them to the [Workers Builds default variables](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#environment-variables):

| Pages build variable | Workers Builds equivalent | Notes |
| --- | --- | --- |
| `CF_PAGES` | `WORKERS_CI` | Set to `1` during CI builds. |
| `CF_PAGES_BRANCH` | `WORKERS_CI_BRANCH` | Branch name from the push event. |
| `CF_PAGES_COMMIT_SHA` | `WORKERS_CI_COMMIT_SHA` | Full SHA-1 hash of the commit being built. |
| `CF_PAGES_URL` | None | Workers Builds does not inject a deployment URL at build time. Use a [custom environment variable](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#environment-variables) for canonical site URLs, or use `WORKERS_CI_BUILD_UUID` to identify a build. |

#### CI/CD feature mapping

| Pages feature | Workers Builds equivalent |
| --- | --- |
| [Deploy Hooks](https://developers.cloudflare.com/pages/configuration/deploy-hooks/) | [Workers Builds Deploy Hooks](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks/) |
| [Build watch paths](https://developers.cloudflare.com/pages/configuration/build-watch-paths/) | [Workers Builds watch paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/) |
| [Monorepos](https://developers.cloudflare.com/pages/configuration/monorepos/) | [Workers Builds monorepos](https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/#monorepos) |
| [Build caching](https://developers.cloudflare.com/pages/configuration/build-caching/) | [Workers Builds caching](https://developers.cloudflare.com/workers/ci-cd/builds/build-caching/) |
| [Custom branch aliases](https://developers.cloudflare.com/pages/how-to/custom-branch-aliases/) | [Custom domain Preview URLs](https://developers.cloudflare.com/workers/previews/custom-domains/) |

### Preview environment

Pages automatically creates a preview environment for each project, and can be independently configured.

To get a similar experience in Workers:

1. Add a `previews` block and enable `workers.dev` Preview URLs in your Wrangler configuration file.

   ```jsonc
   {
       "name": "my-worker",
       // Set this to today's date
       "compatibility_date": "2026-11-30",
       "main": "./worker/index.ts",
       "upload_source_maps": true,
       "assets": {
           "directory": "./dist/client/"
       },
       "preview_urls": true,
       "previews": {}
   }
   ```

   ```toml
   name = "my-worker"
   # Set this to today's date
   compatibility_date = "2026-11-30"
   main = "./worker/index.ts"
   upload_source_maps = true
   preview_urls = true
   previews = { }

   [assets]
   directory = "./dist/client/"
   ```

2. [Enable preview builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/#configure-preview-builds) in Workers Builds.
3. If an existing Workers Builds project still uses the previous preview model, complete the [one-time switch to Worker Previews](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/#existing-workers-connected-to-builds).

Optionally, you can also [protect these Preview URLs with Cloudflare Access](https://developers.cloudflare.com/workers/previews/#access-control).

Note

Previews support different runtime settings for preview builds and production builds. Use [Preview settings](https://developers.cloudflare.com/workers/previews/configuration/) or the `previews` block in your Wrangler configuration to point preview builds at test bindings, variables, secrets, and resources.

For new Workers created with Workers Builds, preview builds use `wrangler preview` by default. Existing projects may need to update their [Preview command](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#preview-command) to `npx wrangler preview`.

### Headers and redirects

[`_headers`](https://developers.cloudflare.com/workers/static-assets/headers/) and [`_redirects`](https://developers.cloudflare.com/workers/static-assets/redirects/) files are supported natively in Workers with static assets. Ensure that, just like for Pages, these files are included in the static asset directory of your project.

### Caching and Cache Rules

Static assets on Workers are cached automatically across Cloudflare's network. By default, matching assets are served without invoking your Worker script.

On Pages, zone-level [Cache Rules](https://developers.cloudflare.com/cache/how-to/cache-rules/) on a custom domain can cache responses from Pages Functions or an [advanced mode `_worker.js`](https://developers.cloudflare.com/pages/functions/advanced-mode/). On Workers, your Worker runs [before the zone cache](https://developers.cloudflare.com/workers/reference/how-the-cache-works/), so Cache Rules do not cache the responses it generates. To cache eligible Worker-generated responses, enable [Workers Cache](https://developers.cloudflare.com/workers/cache/) with `"cache": { "enabled": true }` in Wrangler and set appropriate `Cache-Control` headers on the responses you want to cache.

Cache Rules still apply to subrequests made with `fetch()`. Whether your Worker's cache settings override those rules depends on its compatibility flags. Refer to [How Workers interact with Cache Rules](https://developers.cloudflare.com/cache/interaction-cloudflare-products/workers-cache-rules/).

### pages.dev

Where previously you were offered a `pages.dev` subdomain for your Pages project, you can now configure a personalized `workers.dev` subdomain for all of your Worker projects. You can [configure this subdomain in the Cloudflare dashboard](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#configure-workersdev), and opt-in to using it with the [`workers_dev` option](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#disabling-workersdev-in-the-wrangler-configuration-file) in your configuration file.

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-11-30",
	"main": "./worker/index.ts",
	"upload_source_maps": true,
	"workers_dev": true
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-11-30"
main = "./worker/index.ts"
upload_source_maps = true
workers_dev = true
```

### Custom domains

If your domain's nameservers are managed by Cloudflare, you can, like Pages, configure a [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) for your Worker. Additionally, you can configure a [route](https://developers.cloudflare.com/workers/configuration/routing/routes/) if you only want a subset of paths to be served by your Worker.

Note

Unlike Pages, Workers does not support any domain whose nameservers are not managed by Cloudflare.

#### Migrate a live custom domain

The dashboard cannot add a Workers [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) on a hostname that already has a `CNAME` record, including a Pages custom domain. Wrangler can replace an existing record during Custom Domain setup. Review the DNS change before proceeding, regardless of which tool you use.

To move a live custom domain from Pages to Workers with minimal disruption:

1. Deploy your Worker and verify it on its `*.workers.dev` subdomain or a [Preview URL](https://developers.cloudflare.com/workers/previews/). Record the existing DNS record and Pages custom domain settings so you can restore them if needed.
2. (Optional) To test production traffic before changing DNS records, add a temporary [Worker Route](https://developers.cloudflare.com/workers/configuration/routing/routes/) matching your custom domain (for example, `example.com/*`) while the Pages custom domain is still active. Verify traffic reaches your Worker. At this stage, you can remove the route to return traffic to Pages.
3. For a dashboard cutover, delete the Pages `CNAME` in **DNS** > **Records**, then [remove the custom domain from Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/#delete-a-custom-domain). Plan for a possible interruption between deleting the record and adding the Worker Custom Domain.
4. Immediately add the [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#migrate-from-routes) to your Worker, remove the temporary Route if you created one, and verify traffic on the hostname again.

Keep the Pages project until you have verified the cutover. To roll back after the move, remove the Worker Custom Domain and restore the Pages custom domain and DNS configuration you recorded.

### Rollout

Once you have validated the behavior of your Worker, are satisfied with the development workflows, and have migrated all of your production traffic, you can delete your Pages project in the Cloudflare dashboard or with Wrangler:

npmyarnpnpm

```
npx wrangler pages project delete
```

```
yarn wrangler pages project delete
```

```
pnpm wrangler pages project delete
```

## Migrate your project using an AI coding assistant

You can add the following [migration prompt](https://developers.cloudflare.com/workers/prompts/pages-to-workers.txt) in your coding assistant (for example, Claude Code or Cursor) to help migrate your project to Workers:

```txt
https://developers.cloudflare.com/workers/prompts/pages-to-workers.txt
```

You can also connect the [Cloudflare documentation MCP server](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) (`https://docs.mcp.cloudflare.com/mcp`) in your coding assistant so your agent has up-to-date context when migrating from Pages to Workers.

## Compatibility matrix

This compatibility matrix compares the features of Workers and Pages. Unless otherwise stated, what works in Pages works in Workers, and what works in Workers works in Pages. Think something is missing from this list? [Open a pull request ↗︎](https://github.com/cloudflare/cloudflare-docs/edit/production/src/content/docs/workers/static-assets/migration-guides/migrate-from-pages.mdx) or [create a GitHub issue ↗︎](https://github.com/cloudflare/cloudflare-docs/issues/new).

**Legend**
 ✅: Supported
 🟡: Unsupported, workaround available
 ❌: Unsupported

|  | Workers | Pages |
| --- | --- | --- |
| **Writing, Testing, and Deploying Code** |  | |
| [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) | ✅ | ❌ |
| [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) | ✅ | ✅ |
| [Gradual Deployments](https://developers.cloudflare.com/workers/versions-and-deployments/) | ✅ | ❌ |
| [Preview URLs](https://developers.cloudflare.com/workers/previews/) | ✅ | ✅ |
| [Testing tools](https://developers.cloudflare.com/workers/testing/) | ✅ | ✅ |
| [Local Development](https://developers.cloudflare.com/workers/local-development/) | ✅ | ✅ |
| [Remote Development (`--remote`)](https://developers.cloudflare.com/workers/wrangler/commands/) | ✅ | ❌ |
| [Quick Editor in Dashboard ↗︎](https://blog.cloudflare.com/improved-quick-edit) | ✅ | ❌ |
| **Static Assets** |  | |
| [Early Hints](https://developers.cloudflare.com/pages/configuration/early-hints/) | 🟡 <sup>[1](#user-content-fn-1)</sup> | ✅ |
| [Custom HTTP headers for static assets](https://developers.cloudflare.com/workers/static-assets/headers/) | ✅ | ✅ |
| [Middleware](https://developers.cloudflare.com/workers/static-assets/binding/#run_worker_first) | ✅ <sup>[2](#user-content-fn-2)</sup> | ✅ |
| [Redirects](https://developers.cloudflare.com/workers/static-assets/redirects/) | ✅ | ✅ |
| [Smart Placement](https://developers.cloudflare.com/workers/configuration/placement/) | ✅ | ✅ |
| [Serve assets on a path](https://developers.cloudflare.com/workers/static-assets/routing/advanced/serving-a-subdirectory/) | ✅ | ❌ |
| **Observability** |  | |
| [Workers Logs](https://developers.cloudflare.com/workers/observability/) | ✅ | ❌ |
| [Logpush](https://developers.cloudflare.com/workers/observability/logs/logpush/) | ✅ | ❌ |
| [Tail Workers](https://developers.cloudflare.com/workers/observability/logs/tail-workers/) | ✅ | ❌ |
| [Real-time logs](https://developers.cloudflare.com/workers/observability/logs/real-time-logs/) | ✅ | ✅ |
| [Source Maps](https://developers.cloudflare.com/workers/observability/source-maps/) | ✅ | ✅ <sup>[3](#user-content-fn-3)</sup> |
| **Runtime APIs & Compute Models** |  | |
| [Node.js Compatibility Mode](https://developers.cloudflare.com/workers/runtime-apis/nodejs/) | ✅ | ✅ |
| [Durable Objects](https://developers.cloudflare.com/durable-objects/api/) | ✅ | 🟡 <sup>[4](#user-content-fn-4)</sup> |
| [Workflows](https://developers.cloudflare.com/workflows/) | ✅ | 🟡 <sup>[5](#user-content-fn-5)</sup> |
| [Containers](https://developers.cloudflare.com/containers/) | ✅ | ❌ |
| [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) | ✅ | ❌ |
| **Bindings** |  | |
| [AI](https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/#2-connect-your-worker-to-workers-ai) | ✅ | ✅ |
| [Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/) | ✅ | ✅ |
| [Assets](https://developers.cloudflare.com/workers/static-assets/binding/) | ✅ | ✅ |
| [Browser Run](https://developers.cloudflare.com/browser-run/) | ✅ | ✅ |
| [D1](https://developers.cloudflare.com/d1/worker-api/) | ✅ | ✅ |
| [Email Workers](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) | ✅ | ❌ |
| [Environment Variables](https://developers.cloudflare.com/workers/configuration/environment-variables/) | ✅ | ✅ |
| [Hyperdrive](https://developers.cloudflare.com/hyperdrive/) | ✅ | ✅ |
| [Image Resizing](https://developers.cloudflare.com/images/optimization/binding/) | ✅ | ❌ |
| [KV](https://developers.cloudflare.com/kv/) | ✅ | ✅ |
| [mTLS](https://developers.cloudflare.com/workers/runtime-apis/bindings/mtls/) | ✅ | ✅ |
| [Queue Producers](https://developers.cloudflare.com/queues/configuration/configure-queues/#producer-worker-configuration) | ✅ | ✅ |
| [Queue Consumers](https://developers.cloudflare.com/queues/configuration/configure-queues/#consumer-worker-configuration) | ✅ | ❌ |
| [R2](https://developers.cloudflare.com/r2/) | ✅ | ✅ |
| [Rate Limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) | ✅ | ❌ |
| [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) | ✅ | ✅ |
| [Secrets Store](https://developers.cloudflare.com/secrets-store/) | ✅ | ❌ |
| [Service bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) | ✅ | ✅ |
| [Vectorize](https://developers.cloudflare.com/vectorize/get-started/intro/#3-bind-your-worker-to-your-index) | ✅ | ✅ |
| **Builds (CI/CD)** |  | |
| [Monorepos](https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/) | ✅ | ✅ |
| [Build Watch Paths](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/) | ✅ | ✅ |
| [Build Caching](https://developers.cloudflare.com/workers/ci-cd/builds/build-caching/) | ✅ | ✅ |
| [Deploy Hooks](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks/) | ✅ | ✅ |
| [Branch Deploy Controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/) | 🟡 <sup>[6](#user-content-fn-6)</sup> | ✅ |
| [Custom Branch Aliases](https://developers.cloudflare.com/pages/how-to/custom-branch-aliases/) | ✅ <sup>[7](#user-content-fn-7)</sup> | ✅ |
| **Pages Functions** |  | |
| [File-based Routing](https://developers.cloudflare.com/pages/functions/routing/) | 🟡 <sup>[8](#user-content-fn-8)</sup> | ✅ |
| [Pages Plugins](https://developers.cloudflare.com/pages/functions/plugins/) | 🟡 <sup>[9](#user-content-fn-9)</sup> | ✅ |
| **Domain Configuration** |  | |
| [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#add-a-custom-domain) | ✅ | ✅ |
| [Custom subdomains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#set-up-a-custom-domain-in-the-dashboard) | ✅ | ✅ |
| [Custom domains outside Cloudflare zones](https://developers.cloudflare.com/pages/configuration/custom-domains/#add-a-custom-cname-record) | ❌ | ✅ |
| [Non-root routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) | ✅ | ❌ |

## Footnotes

1. Workers can use Early Hints when the zone setting is turned on. Your Worker must send the appropriate `Link` headers. For more information, refer to the [103 Early Hints](https://developers.cloudflare.com/workers/examples/103-early-hints/) example. [↩](#user-content-fnref-1)
2. The [`run_worker_first`](https://developers.cloudflare.com/workers/static-assets/binding/#run_worker_first) option controls whether your Worker script runs before static assets. With an array of patterns, a request that matches none of the patterns can still invoke the script if no asset matches and `not_found_handling` does not serve a fallback. Requests routed to the Worker script are billed as normal Worker invocations. [↩](#user-content-fnref-2)
3. [Pages Functions source maps](https://developers.cloudflare.com/pages/functions/source-maps/) require explicit opt-in ( `upload_source_maps: true` or `--upload-source-maps`) and only apply to real-time logs. [Workers source maps](https://developers.cloudflare.com/workers/observability/source-maps/) upload by default starting in Wrangler 4.150.0. On earlier versions, set `upload_source_maps: true` to opt in. Workers also supports source maps for Tail Workers and [Workers Issues](https://developers.cloudflare.com/workers/observability/issues/). [↩](#user-content-fnref-3)
4. To [use Durable Objects with your Cloudflare Pages project](https://developers.cloudflare.com/pages/functions/bindings/#durable-objects), you must create a separate Worker with a Durable Object and then declare a binding to it in both your Production and Preview environments. Using Durable Objects with Workers is simpler and recommended. [↩](#user-content-fnref-4)
5. To [call Workflows from Pages](https://developers.cloudflare.com/workflows/build/call-workflows-from-pages/), you must deploy your Workflow in a separate Worker and invoke it via a Service Binding or `fetch()`. Defining Workflows directly inside a Static Assets Worker is simpler and recommended. [↩](#user-content-fnref-5)
6. Workers Builds supports enabling [preview builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/#configure-preview-builds), though it does not have the same level of configurability as Pages. [↩](#user-content-fnref-6)
7. Use [custom domain Preview URLs](https://developers.cloudflare.com/workers/previews/custom-domains/) to serve branch Previews on your own domain. Unlike Pages, where you can point any hostname at a branch, Workers serves each Preview at `<preview-name>.<your-domain>`, and the Preview name defaults to the branch name. Cloudflare creates a wildcard DNS record and certificate for the domain you choose. [↩](#user-content-fnref-7)
8. Workers [supports popular frameworks](https://developers.cloudflare.com/workers/framework-guides/), many of which implement file-based routing. Additionally, you can use Wrangler to [compile your folder of `functions/`](#pages-functions-with-a-functions-folder) into a Worker to help ease the migration from Pages to Workers. [↩](#user-content-fnref-8)
9. As with file-based routing, Wrangler can [compile your Pages Functions into a Worker](#pages-functions-with-a-functions-folder). Or if you are starting from scratch, everything that is possible with Pages Functions can also be achieved by adding code to your Worker or by using framework-specific plugins for relevant third-party tools. [↩](#user-content-fnref-9)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/#page","headline":"Migrate from Pages to Workers","description":"A guide for migrating from Cloudflare Pages to Cloudflare Workers. Includes a compatibility matrix for comparing the features of Cloudflare Workers and Pages.","url":"https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/og.png?v=edab3eb43a5d9092","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
