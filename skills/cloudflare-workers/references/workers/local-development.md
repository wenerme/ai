---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Develop and test HTTP, TCP, and gRPC Workers locally.
title: Local development
image: https://developers.cloudflare.com/workers/local-development/og.png?v=f54ca19c6e1d7c99
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Local development

You can build, run, and test your Worker code on your own local machine before deploying it to Cloudflare's network. This is made possible through [Miniflare](https://developers.cloudflare.com/workers/testing/miniflare/), a simulator that executes your Worker code in a local [`workerd` ↗︎](https://github.com/cloudflare/workerd) process. `workerd` also powers the hosted Workers platform.

[By default](https://developers.cloudflare.com/workers/local-development/#defaults), your Worker's bindings [connect to locally simulated resources](https://developers.cloudflare.com/workers/local-development/#bindings-during-local-development), but can be configured to interact with the real, production resource with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings).

## Security considerations

Miniflare is not a hardened sandbox

Do not use Miniflare to run untrusted or potentially malicious Worker code directly on your machine. Run the entire development process inside an appropriate secure sandbox, such as a virtual machine.

Miniflare starts a local [`workerd` ↗︎](https://github.com/cloudflare/workerd#warning-workerd-is-not-a-hardened-sandbox) process. This warning applies to default local execution with `wrangler dev`, `vite dev`, `vite preview`, direct Miniflare use, and Miniflare-based testing tools. Setting `remote: true` on a binding changes which resource your code accesses, but your Worker code still executes locally. By contrast, legacy `wrangler dev --remote` executes your Worker code on Cloudflare.

Miniflare is not a security boundary for untrusted code. Although `workerd` attempts to restrict Worker code to configured resources, an implementation bug could allow code to escape those restrictions. The hosted Workers platform applies [additional layers of defense in depth](https://developers.cloudflare.com/workers/reference/security-model/) that Miniflare does not provide locally.

## Core concepts

### Worker execution vs Bindings

When developing Workers, it's important to understand two distinct concepts:

- **Worker execution**: Where your Worker code actually runs (on your local machine vs on Cloudflare's infrastructure).
- [**Bindings**](https://developers.cloudflare.com/workers/runtime-apis/bindings/): How your Worker interacts with Cloudflare resources (like [KV namespaces](https://developers.cloudflare.com/kv), [R2 buckets](https://developers.cloudflare.com/r2), [D1 databases](https://developers.cloudflare.com/d1), [Queues](https://developers.cloudflare.com/queues/), [Durable Objects](https://developers.cloudflare.com/durable-objects/), etc). In your Worker code, these are accessed via the `env` object (such as `env.MY_KV`).

## Start a local development server

You can start a local development server using:

1. The [Cloudflare CLI ( `cf`)](https://developers.cloudflare.com/cf/get-started/) or [Wrangler](https://developers.cloudflare.com/workers/wrangler/), using [`cf dev`](https://developers.cloudflare.com/cf/get-started/first-worker/) or [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev).

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf dev
```

Wrangler

npmyarnpnpm

```
npx wrangler dev
```

```
yarn wrangler dev
```

```
pnpm wrangler dev
```

2. [**Vite** ↗︎](https://vite.dev/), using the [**Cloudflare Vite plugin**](https://developers.cloudflare.com/workers/vite-plugin/).

npmyarnpnpm

```
npx vite dev
```

```
yarn vite dev
```

```
pnpm vite dev
```

Both Wrangler and the Cloudflare Vite plugin use [Miniflare](https://developers.cloudflare.com/workers/testing/miniflare/) under the hood, and are developed and maintained by the Cloudflare team. For guidance on choosing when to use Wrangler versus Vite, see our guide [Choosing between Wrangler & Vite](https://developers.cloudflare.com/workers/local-development/wrangler-vs-vite/).

- [Get started with Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- [Get started with the Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/get-started/)

### Inbound TCP and gRPC

If your Worker implements a gRPC service in a `fetch()` handler, [test it with gRPC-Web](https://developers.cloudflare.com/workers/runtime-apis/grpc/#test-locally-with-grpc-web) on the development server's HTTP port. You only need a TCP listener if your Worker handles the raw connection.

To receive raw TCP connections locally, export a [`connect()` handler](https://developers.cloudflare.com/workers/runtime-apis/handlers/connect/) and configure a TCP listener:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, triggers } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-23",
  	triggers: [triggers.connect({ protocol: "tcp", port: 8788 })],
  },
});
```

Wrangler

```jsonc
{
	"connect": [{ "protocol": "tcp", "port": 8788 }],
}
```

```toml
[[connect]]
protocol = "tcp"
port = 8_788
```

Connect TCP or gRPC clients to `localhost:8788`. The port comes from this configuration; exporting the handler alone does not create a listener.

Refer to [Bidirectional gRPC with Workers and Containers](https://developers.cloudflare.com/containers/examples/bidirectional-grpc/) for an example that uses the local TCP listener to test a gRPC server running in a Container.

### Defaults

By default, running `wrangler dev` / `vite dev` (when using the [Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/get-started/)) means that:

- Your Worker code runs on your local machine.
- Bindings in your [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/) use local resources where supported.
- The local `workerd` runtime runs with `TZ=UTC` so that `Date` and `Intl` APIs inside your Worker observe UTC, matching the production Cloudflare runtime regardless of your machine's timezone.

### Bindings during local development

[Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/) are interfaces that allow your Worker to interact with various Cloudflare resources (like [KV namespaces](https://developers.cloudflare.com/kv), [R2 buckets](https://developers.cloudflare.com/r2), [D1 databases](https://developers.cloudflare.com/d1), [Queues](https://developers.cloudflare.com/queues/), [Durable Objects](https://developers.cloudflare.com/durable-objects/), etc). In your Worker code, these are accessed via the `env` object (such as `env.MY_KV`).

During local development, your Worker code interacts with these bindings using the exact same API calls (such as `env.MY_KV.put()`) as it would in a deployed environment. These local resources are initially empty, but you can populate them with data, as documented in [Adding local data](https://developers.cloudflare.com/workers/local-development/local-data/).

- By default, bindings connect to **local resource simulations** where supported. Bindings with no local simulation — such as [Workers AI](https://developers.cloudflare.com/workers-ai/configuration/bindings/), [Vectorize](https://developers.cloudflare.com/vectorize/), [Media Transformations](https://developers.cloudflare.com/stream/transform-videos/bindings/), and [mTLS](https://developers.cloudflare.com/workers/wrangler/configuration/#mtls-certificates) — require a remote binding connection. Refer to [Supported bindings per development mode](https://developers.cloudflare.com/workers/local-development/bindings-per-env/) for the full breakdown.
- You can override this default behavior and **connect to the remote resource** on a per-binding basis with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings). This lets you connect to real, production resources while still running your Worker code locally.
- Run `wrangler dev --local` to disable all [remote binding connections](#remote-bindings). Bindings without local support do not work in this mode. The flag does not block outbound network requests from your Worker. Use it when you are offline or not logged in and your configuration would otherwise connect to a remote binding, such as Workers AI, Media Transformations, or a binding that supports `remote: true` and has it enabled. Without the flag, Wrangler can exit before starting the local server with `Failed to start the remote proxy session`.

## Remote bindings

**Remote bindings** are bindings that are configured to connect to the deployed, remote resource during local development *instead* of the locally simulated resource. Remote bindings are supported by [**Wrangler**](https://developers.cloudflare.com/workers/wrangler/), the [**Cloudflare Vite plugin**](https://developers.cloudflare.com/workers/vite-plugin/), and the `@cloudflare/vitest-plugin` package. You can configure remote bindings by setting `remote: true` in the binding definition.

### Example configuration

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-12-23",

	"r2_buckets": [
		{
			"bucket_name": "screenshots-bucket",
			"binding": "screenshots_bucket",
			"remote": true,
		},
	],
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-12-23"

[[r2_buckets]]
bucket_name = "screenshots-bucket"
binding = "screenshots_bucket"
remote = true
```

With remote bindings, your Worker still **runs locally**. For a binding that supports remote connections, `remote: true` routes calls such as `env.MY_KV.put()` to the deployed resource. When you omit `remote`, each binding uses its default behavior. For example, KV uses its local simulation, while Workers AI uses the remote service.

### Integration with environments

Remote Bindings work well together with [Workers Environments](https://developers.cloudflare.com/workers/wrangler/environments). To protect production data, you can create a development or staging environment and specify different resources in your [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/) than you would use for production.

**For example:**

```jsonc
{
	"name": "my-worker",
	// Set this to today's date
	"compatibility_date": "2026-12-23",

	"env": {
		"production": {
			"r2_buckets": [
				{
					"bucket_name": "screenshots-bucket",
					"binding": "screenshots_bucket",
				},
			],
		},
		"staging": {
			"r2_buckets": [
				{
					"bucket_name": "preview-screenshots-bucket",
					"binding": "screenshots_bucket",
					"remote": true,
				},
			],
		},
	},
}
```

```toml
name = "my-worker"
# Set this to today's date
compatibility_date = "2026-12-23"

[[env.production.r2_buckets]]
bucket_name = "screenshots-bucket"
binding = "screenshots_bucket"

[[env.staging.r2_buckets]]
bucket_name = "preview-screenshots-bucket"
binding = "screenshots_bucket"
remote = true
```

Running `wrangler dev -e staging` (or `CLOUDFLARE_ENV=staging vite dev`) with the above configuration means that:

- Your Worker code runs locally
- All calls made to `env.screenshots_bucket` will use the `preview-screenshots-bucket` resource, rather than the production `screenshots-bucket`.

### Recommended remote bindings

We recommend configuring specific bindings to connect to their remote counterparts. These services rely on Cloudflare's network infrastructure or have complex backends that are not simulated (or are only partially simulated) locally.

If you need to run automated tests completely offline without Cloudflare credentials or remote usage charges, refer to [Offline and local binding support](https://developers.cloudflare.com/workers/testing/vitest-integration/#offline-and-local-binding-support).

The following bindings are recommended to have `remote: true` in your Wrangler configuration:

#### [Browser Run](https://developers.cloudflare.com/workers/wrangler/configuration/#browser-run):

Use a remote binding to access Cloudflare's managed Browser Run service. By default, local development runs Puppeteer, Playwright, Chrome DevTools Protocol (CDP), and `.quickAction()` calls against local Chrome with [limited feature support](https://developers.cloudflare.com/browser-run/faq/#does-local-development-support-all-browser-run-features).

```jsonc
{
	"browser": {
		"binding": "MY_BROWSER",
		"remote": true
	},
}
```

```toml
[browser]
binding = "MY_BROWSER"
remote = true
```

#### [Workers AI](https://developers.cloudflare.com/workers/wrangler/configuration/#workers-ai):

To utilize actual AI models deployed on Cloudflare's network for inference. There is no current local simulation for Workers AI.

```jsonc
{
	"ai": {
		"binding": "AI",
		"remote": true
	},
}
```

```toml
[ai]
binding = "AI"
remote = true
```

#### [Vectorize](https://developers.cloudflare.com/workers/wrangler/configuration/#vectorize-indexes):

To connect to your production Vectorize indexes for accurate vector search and similarity operations. There is no current local simulation for Vectorize.

```jsonc
{
	"vectorize": [
		{
			"binding": "MY_VECTORIZE_INDEX",
			"index_name": "my-prod-index",
			"remote": true
		}
	],
}
```

```toml
[[vectorize]]
binding = "MY_VECTORIZE_INDEX"
index_name = "my-prod-index"
remote = true
```

#### [Media Transformations](https://developers.cloudflare.com/stream/transform-videos/bindings/):

Use the remote binding to transform videos while your Worker runs locally. Media Transformations has no local simulation.

```jsonc
{
	"media": {
		"binding": "MEDIA",
		"remote": true
	}
}
```

```toml
[media]
binding = "MEDIA"
remote = true
```

#### [mTLS](https://developers.cloudflare.com/workers/wrangler/configuration/#mtls-certificates):

To verify that the certificate exchange and validation process work as expected. There is no current local simulation for mTLS bindings.

```jsonc
{
	"mtls_certificates": [
		{
			"binding": "MY_CLIENT_CERT_FETCHER",
			"certificate_id": "<YOUR_UPLOADED_CERT_ID>",
			"remote": true
			}
	]
}
```

```toml
[[mtls_certificates]]
binding = "MY_CLIENT_CERT_FETCHER"
certificate_id = "<YOUR_UPLOADED_CERT_ID>"
remote = true
```

#### [Images](https://developers.cloudflare.com/workers/wrangler/configuration/#images):

To connect to a high-fidelity version of the Images API, and verify that all transformations work as expected. Local simulation for Cloudflare Images is [limited with only a subset of features](https://developers.cloudflare.com/images/optimization/binding/#interact-with-your-images-binding-locally).

```jsonc
{
	"images": {
		"binding": "IMAGES" ,
		"remote": true
	}
}
```

```toml
[images]
binding = "IMAGES"
remote = true
```

Note

Workers AI and Media Transformations use remote resources by default. If you omit `remote`, Wrangler warns that the binding uses a remote resource. Set `remote: true` to suppress the warning.

Vectorize and mTLS require `remote: true` to connect. If you omit `remote`, Wrangler warns and does not connect either binding. Wrangler rejects `remote: false` for all four binding types because none have a local simulation.

#### [Hyperdrive](https://developers.cloudflare.com/hyperdrive/configuration/local-development/):

Set `remote: true` to use your deployed Hyperdrive configuration while your Worker runs locally. To connect directly to a database instead, configure `localConnectionString` without `remote: true`.

#### [Dispatch Namespaces](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/reference/local-development/):

Workers for Platforms users can configure `remote: true` in dispatch namespace binding definitions:

```jsonc
{
	"dispatch_namespaces": [
		{
			"binding": "DISPATCH_NAMESPACE",
			"namespace": "testing",
			"remote":true
		}
	]
}
```

```toml
[[dispatch_namespaces]]
binding = "DISPATCH_NAMESPACE"
namespace = "testing"
remote = true
```

This allows you to run your [dynamic dispatch Worker](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dynamic-dispatch-worker) locally, while connecting it to your remote dispatch namespace binding. This allows you to test changes to your core dispatching logic against real, deployed [user Workers](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#user-workers).

### Unsupported remote bindings

Certain bindings are not supported for remote connections (with `remote: true`) during local development. Most of these use local simulations or local values.

Wrangler ignores `remote: true` on most of these bindings and usually warns about an unexpected field. Version Metadata ignores it without a warning, and Queues continues routing to the local queue without a warning. Refer to [Supported bindings per development mode](https://developers.cloudflare.com/workers/local-development/bindings-per-env/).

- [**Durable Objects**](https://developers.cloudflare.com/workers/wrangler/configuration/#durable-objects): Enabling remote connections for Durable Objects may be supported in the future, but currently will always run locally. However, using Durable Objects in combination with remote bindings is possible. Refer to [Using remote resources with Durable Objects and Workflows](#using-remote-resources-with-durable-objects-and-workflows) below.
- [**Workflows**](https://developers.cloudflare.com/workflows/): Enabling remote connections for Workflows may be supported in the future, but currently will only run locally. However, using Workflows in combination with remote bindings is possible. Refer to [Using remote resources with Durable Objects and Workflows](#using-remote-resources-with-durable-objects-and-workflows) below.
- [**Containers**](https://developers.cloudflare.com/containers/guides/local-dev/): Container instances run locally through your local Docker-compatible engine during development and do not support remote binding connections.
- [**Environment Variables ( `vars`)**](https://developers.cloudflare.com/workers/wrangler/configuration/#environment-variables): Environment variables are intended to be distinct between local development and deployed environments. They are easily configurable locally (such as in a `.dev.vars` file or directly in Wrangler configuration).
- [**Secrets**](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets): Like environment variables, secrets are expected to have different values in local development versus deployed environments for security reasons. Use `.dev.vars` for local secret management.
- [**Static Assets**](https://developers.cloudflare.com/workers/wrangler/configuration/#assets) Static assets are always served from your local disk during development for speed and direct feedback on changes.
- [**Version Metadata**](https://developers.cloudflare.com/workers/runtime-apis/bindings/version-metadata/): Since your Worker code is running locally, version metadata (like commit hash, version tags) associated with a specific deployed version is not applicable or accurate.
- [**Queues**](https://developers.cloudflare.com/queues/configuration/local-development/): Producer bindings send messages to the local queue, even if you set `remote: true`.
- [**Rate Limiting**](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/#configuration): Local development sessions typically should not share or affect rate limits of your deployed Workers. Rate limiting logic should be tested against local simulations.
- [**Federated credentials**](https://developers.cloudflare.com/workers/configuration/federated-credentials/) and [**OIDC tokens**](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/): Neither binding has a local signer. Wrangler 4.173.1 rejects `remote: true` for both. Remote development ( `wrangler dev --remote`) is a separate mode and lacks a deployed Worker identity. [Inject a fake binding](https://developers.cloudflare.com/workers/testing/vitest-integration/#test-federated-credentials-and-oidc-tokens-offline) for offline tests or [configure a Preview](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#previews) to test a real trust policy.

Note

If you have use-cases for connecting to any of the remote resources above, please [open a feature request ↗︎](https://github.com/cloudflare/workers-sdk/issues) in our [`workers-sdk` repository ↗︎](https://github.com/cloudflare/workers-sdk).

#### Using remote resources with Durable Objects and Workflows

While Durable Object and Workflow bindings cannot currently be remote, you can still use them during local development and have them interact with remote resources.

There are two recommended patterns for this:

- **Local Durable Objects/Workflows with remote bindings:**

  When you enable remote bindings in your [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration), your locally running Durable Objects and Workflows can access remote resources. This allows such bindings, although run locally, to interact with remote resources during local development.
- **Accessing remote Durable Objects/Workflows via service bindings:**

  To interact with remote Durable Object or Workflow instances, deploy a Worker that defines those. Then, in your local Worker, configure a remote [service binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) pointing to the deployed Worker. Your local Worker will be then able to interact with the remote deployed Worker, which in turn can communicate with the remote Durable Objects/Workflows. Using this method, you can create a communication channel via the remote service binding, effectively using the deployed Worker as a proxy interface to the remote bindings during local development.

### Important Considerations

- [Cloudflare Access](https://developers.cloudflare.com/workers/configuration/cloudflare-access/): If your Worker is protected by Cloudflare Access, Wrangler must authenticate with Access when connecting to remote bindings. Refer to [Connect to Access-protected Workers](#connect-to-access-protected-workers).
- **Data modification**: Operations (writes, deletes, updates) on bindings connected remotely will affect your actual data in the targeted Cloudflare resource (be it preview or production).
- **Billing**: Interactions with remote Cloudflare services through these connections will incur standard operational costs for those services (such as KV operations, R2 storage/operations, AI requests, D1 usage).
- **Network latency**: Expect network latency for operations on these remotely connected bindings, as they involve communication over the internet.

### Connect to Access-protected Workers

If your Worker is protected by [Cloudflare Access](https://developers.cloudflare.com/workers/configuration/cloudflare-access/), Wrangler must authenticate with Access when connecting to your remote bindings. This applies whether Access protects the Worker itself, all Workers in the account, a `workers.dev` hostname, a Custom Domain, or another hostname or path that routes to the Worker.

There are two ways you can authenticate against Access:

- **Interactive login** (local development): If you have a policy defined that accepts user login, then Wrangler launches the interactive `cloudflared access login` flow in your browser. No additional setup is required beyond being signed in to the correct account. If the policy only allows service token authentication, Wrangler will skip the interactive flow and throw an error indicating that service token credentials are required.
- **Service token** (CI / non-interactive environments): In CI/CD pipelines and other non-interactive contexts, or where the policy only allows service token authentication, Wrangler cannot trigger the interactive flow via the browser. Authentication must be via a [Cloudflare Access service token](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/) instead. If you do not configure a service token in a non-interactive environment, Wrangler will throw an error rather than attempting the interactive flow.

To set up service token authentication:

1. **Create a service token.**

   In the Cloudflare dashboard, go to **Zero Trust** > **Access** > **Service Auth** > **Service Tokens** and create a new token. Refer to [Service tokens](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/) for the full reference. You will be shown a Client ID and a Client Secret — save them somewhere safe, as the secret is not shown again.
2. **Add a Service Auth policy to the Access application that protects your Worker.**

   Open the *existing* Access application that already protects the Worker or the hostname you use for remote bindings, and attach a new policy with:
   - **Action**: Service Auth
   - **Include**: The service token you created, or "Any Access Service Token" if you want to allow any service token to access the Worker.

   Caution

   Do not create a separate Access application for the same Worker or hostname only to add service token authentication. Doing so can conflict with the Access application that already protects the Worker. Attach the Service Auth policy to the existing application instead.
3. **Expose the credentials to Wrangler.**

   Set the `CLOUDFLARE_ACCESS_CLIENT_ID` and `CLOUDFLARE_ACCESS_CLIENT_SECRET` [system environment variables](https://developers.cloudflare.com/workers/wrangler/system-environment-variables/) in the environment that runs Wrangler:

   ```sh
   export CLOUDFLARE_ACCESS_CLIENT_ID=<CLIENT_ID>
   export CLOUDFLARE_ACCESS_CLIENT_SECRET=<CLIENT_SECRET>
   ```

   In CI, store the values as secrets and expose them as environment variables to the step that runs Wrangler.

### Programmatic API

For tooling authors integrating remote bindings with [Miniflare](https://developers.cloudflare.com/workers/testing/miniflare/), refer to the [Remote bindings proxy API](https://developers.cloudflare.com/workers/wrangler/api/#remote-bindings-proxy-api) in the Wrangler API reference (`startRemoteProxySession`, `unstable_convertConfigBindingsToStartWorkerBindings`, and `maybeStartOrUpdateRemoteProxySession`).

## `wrangler dev --remote` (Legacy)

Separate from Miniflare-powered local development, Wrangler also offers a fully remote development mode via [`wrangler dev --remote`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev). Remote development is [**not** supported in the Vite plugin](https://developers.cloudflare.com/workers/local-development/wrangler-vs-vite/).

npmyarnpnpm

```
npx wrangler dev --remote
```

```
yarn wrangler dev --remote
```

```
pnpm wrangler dev --remote
```

During **remote development**, all of your Worker code is uploaded to a temporary preview environment on Cloudflare's infrastructure, and changes to your code are automatically uploaded as you save.

When using remote development, all bindings automatically connect to their remote resources. Unlike local development, you cannot configure bindings to use local simulations - they will always use the deployed resources on Cloudflare's network.

### When to use Remote development

- For most development tasks, the most efficient and productive experience will be local development along with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings) when needed.
- You may want to use `wrangler dev --remote` for testing features or behaviors that are highly specific to Cloudflare's network and cannot be adequately simulated locally or tested via remote bindings.

### Considerations

- Iteration is significantly slower than local development due to the upload/deployment step for each change.

### Limitations

- When you run a remote development session using the `--remote` flag, a limit of 50 [routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) per zone is enforced. Learn more in [Workers platform limits](https://developers.cloudflare.com/workers/platform/limits/#routes-and-domains-when-using-wrangler-dev---remote).
- [Python Workers](https://developers.cloudflare.com/workers/languages/python/) do not support the `--remote` flag. Use remote bindings instead.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/workers/local-development/#page","headline":"Local development","description":"Develop and test HTTP, TCP, and gRPC Workers locally.","url":"https://developers.cloudflare.com/workers/local-development/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/local-development/og.png?v=f54ca19c6e1d7c99","dateModified":"2026-12-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
