---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Mount R2 buckets as local filesystem paths with the Sandbox SDK 0.x to persist data across sandbox lifecycles.
title: Data persistence with R2
image: https://developers.cloudflare.com/sandbox/sdk/tutorials/persistent-storage/og.png?v=42d5bb0a0353b54c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Data persistence with R2

Note

This page documents Sandbox SDK 0.x for existing applications. For new applications, refer to [Mount an R2 bucket](https://developers.cloudflare.com/sandbox/files/mount-an-r2-bucket/). To move an existing application to `@cloudflare/sandbox` 1.0, refer to [Migrate from Sandbox SDK 0.x](https://developers.cloudflare.com/sandbox/sdk/migrate/).

Mount object storage buckets as local filesystem paths to persist data across sandbox lifecycles. This tutorial uses Cloudflare R2, but the same approach works with any S3-compatible provider.

This tutorial shows how to persist an external data directory mounted at `/data`. If you want the working project in `/workspace` to persist, refer to [Backup and restore](https://developers.cloudflare.com/sandbox/sdk/guides/backup-restore/).

**Time to complete:** 20 minutes

## What you'll build

A Worker that processes data, stores results in an R2 bucket mounted as a local directory, and demonstrates that data persists even after the sandbox is destroyed and recreated.

**Key concepts you'll learn**:

- Mounting R2 buckets as filesystem paths
- Automatic data persistence across sandbox lifecycles
- Working with mounted storage using standard file operations

## Prerequisites

1. Sign up for a [Cloudflare account ↗︎](https://dash.cloudflare.com/sign-up/workers-and-pages).
2. Install [`Node.js` ↗︎](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

<details>

<summary>

Node.js version manager

</summary>

Use <a href="https://viteplus.dev/guide/env">Vite+ (<code>vp env</code>) ↗︎</a> to install and manage Node.js versions.

For supported Node.js versions, refer to the <a href="https://developers.cloudflare.com/workers/wrangler/install-and-update/#install-wrangler">Wrangler system requirements</a>.

</details>

You'll also need:

- [Docker ↗︎](https://www.docker.com/) running locally
- An R2 bucket (create one in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/r2))

## 1. Create your project

Create a project from the Wrangler-based Sandbox SDK 0.12 template:

npmyarnpnpm

```
npm create cloudflare@latest -- data-pipeline --template=cloudflare/sandbox-sdk/examples/minimal#v0 --no-deploy
```

```
yarn create cloudflare data-pipeline --template=cloudflare/sandbox-sdk/examples/minimal#v0 --no-deploy
```

```
pnpm create cloudflare@latest data-pipeline --template=cloudflare/sandbox-sdk/examples/minimal#v0 --no-deploy
```

```sh
cd data-pipeline
```

## 2. Configure R2 binding

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

The template uses Wrangler by default. Install `cf` as a dev dependency so `cloudflare.config.ts` can import `cf/config`:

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

Then replace `wrangler.jsonc` with `cloudflare.config.ts`:

Wrangler

The template includes a `wrangler.jsonc` file. Add the `r2_buckets` binding to `wrangler.jsonc` while keeping the template's `containers` and `migrations` entries:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const sandbox = defineContainer({
  name: "data-pipeline-sandbox",
  image: { dockerfile: "./Dockerfile" },
  instanceType: "lite",
  maxInstances: 1,
});

export default defineConfig({
  worker: {
  	name: "data-pipeline",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	compatibilityFlags: ["nodejs_compat"],
  	observability: { enabled: true },
  	exports: {
  		Sandbox: exports.durableObject({
  			storage: "sqlite",
  			container: sandbox,
  		}),
  	},
  	env: {
  		Sandbox: bindings.durableObject({
  			worker: "data-pipeline",
  			exportName: "Sandbox",
  		}),
  		DATA_BUCKET: bindings.r2({ name: "my-data-bucket" }),
  		AWS_ACCESS_KEY_ID: bindings.secret(),
  		AWS_SECRET_ACCESS_KEY: bindings.secret(),
  	},
  },
  containers: [sandbox],
});
```

Wrangler

```jsonc
{
	"name": "data-pipeline",
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"durable_objects": {
		"bindings": [{ "name": "Sandbox", "class_name": "Sandbox" }],
	},
	"r2_buckets": [
		{
			"binding": "DATA_BUCKET",
			"bucket_name": "my-data-bucket",
		},
	],
}
```

```toml
name = "data-pipeline"
# Set this to today's date
compatibility_date = "2026-12-08"

[[durable_objects.bindings]]
name = "Sandbox"
class_name = "Sandbox"

[[r2_buckets]]
binding = "DATA_BUCKET"
bucket_name = "my-data-bucket"
```

Replace `my-data-bucket` in your configuration and in the `mountBucket()` call with the name of the R2 bucket you created.

## 3. Build the data processor

The template's default image does not include Python. In `Dockerfile`, add `-python` to the existing image tag. Keep the same version number:

```dockerfile
FROM docker.io/cloudflare/sandbox:0.12.14-python
```

Replace `src/index.ts` with code that mounts R2 and processes data:

```js
import { getSandbox } from "@cloudflare/sandbox";

export { Sandbox } from "@cloudflare/sandbox";

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		const sandbox = getSandbox(env.Sandbox, "data-processor");

		// Mount R2 bucket to /data directory
		await sandbox.mountBucket("my-data-bucket", "/data", {
			endpoint: "https://YOUR_ACCOUNT_ID.r2.cloudflarestorage.com",
		});

		if (url.pathname === "/process") {
			// Process data and save to mounted R2
			const result = await sandbox.exec("python3", {
				args: [
					"-c",
					`
import json
import os
from datetime import datetime

# Read input (or create sample data)
data = [
    {'id': 1, 'value': 42},
    {'id': 2, 'value': 87},
    {'id': 3, 'value': 15}
]

# Process: calculate sum and average
total = sum(item['value'] for item in data)
avg = total / len(data)

# Save results to mounted R2 (/data is the mounted bucket)
result = {
    'timestamp': datetime.now().isoformat(),
    'total': total,
    'average': avg,
    'processed_count': len(data)
}

os.makedirs('/data/results', exist_ok=True)
with open('/data/results/latest.json', 'w') as f:
    json.dump(result, f, indent=2)

print(json.dumps(result))
				`,
				],
			});

			return Response.json({
				message: "Data processed and saved to R2",
				result: JSON.parse(result.stdout),
			});
		}

		if (url.pathname === "/results") {
			// Read results from mounted R2
			const result = await sandbox.exec("cat", {
				args: ["/data/results/latest.json"],
			});

			if (!result.success) {
				return Response.json(
					{ error: "No results found yet" },
					{ status: 404 },
				);
			}

			return Response.json({
				message: "Results retrieved from R2",
				data: JSON.parse(result.stdout),
			});
		}

		if (url.pathname === "/destroy") {
			// Destroy sandbox to demonstrate persistence
			await sandbox.destroy();
			return Response.json({
				message: "Sandbox destroyed. Data persists in R2!",
			});
		}

		return new Response(
			`
Data Pipeline with Persistent Storage

Endpoints:
- POST /process  - Process data and save to R2
- GET /results   - Retrieve results from R2
- POST /destroy  - Destroy sandbox (data survives!)

Try this flow:
1. POST /process  (processes and saves to R2)
2. POST /destroy  (destroys sandbox)
3. GET /results   (data still accessible from R2)
		`,
			{ headers: { "Content-Type": "text/plain" } },
		);
	},
};
```

```typescript
import { getSandbox, type Sandbox } from '@cloudflare/sandbox';

export { Sandbox } from '@cloudflare/sandbox';

interface Env {
	Sandbox: DurableObjectNamespace<Sandbox>;
	DATA_BUCKET: R2Bucket;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const sandbox = getSandbox(env.Sandbox, 'data-processor');

		// Mount R2 bucket to /data directory
		await sandbox.mountBucket('my-data-bucket', '/data', {
			endpoint: 'https://YOUR_ACCOUNT_ID.r2.cloudflarestorage.com'
		});

		if (url.pathname === '/process') {
			// Process data and save to mounted R2
			const result = await sandbox.exec('python3', {
				args: ['-c', `
import json
import os
from datetime import datetime

# Read input (or create sample data)
data = [
    {'id': 1, 'value': 42},
    {'id': 2, 'value': 87},
    {'id': 3, 'value': 15}
]

# Process: calculate sum and average
total = sum(item['value'] for item in data)
avg = total / len(data)

# Save results to mounted R2 (/data is the mounted bucket)
result = {
    'timestamp': datetime.now().isoformat(),
    'total': total,
    'average': avg,
    'processed_count': len(data)
}

os.makedirs('/data/results', exist_ok=True)
with open('/data/results/latest.json', 'w') as f:
    json.dump(result, f, indent=2)

print(json.dumps(result))
				`]
			});

			return Response.json({
				message: 'Data processed and saved to R2',
				result: JSON.parse(result.stdout)
			});
		}

		if (url.pathname === '/results') {
			// Read results from mounted R2
			const result = await sandbox.exec('cat', {
				args: ['/data/results/latest.json']
			});

			if (!result.success) {
				return Response.json({ error: 'No results found yet' }, { status: 404 });
			}

			return Response.json({
				message: 'Results retrieved from R2',
				data: JSON.parse(result.stdout)
			});
		}

		if (url.pathname === '/destroy') {
			// Destroy sandbox to demonstrate persistence
			await sandbox.destroy();
			return Response.json({ message: 'Sandbox destroyed. Data persists in R2!' });
		}

		return new Response(`
Data Pipeline with Persistent Storage

Endpoints:
- POST /process  - Process data and save to R2
- GET /results   - Retrieve results from R2
- POST /destroy  - Destroy sandbox (data survives!)

Try this flow:
1. POST /process  (processes and saves to R2)
2. POST /destroy  (destroys sandbox)
3. GET /results   (data still accessible from R2)
		`, { headers: { 'Content-Type': 'text/plain' } });
	}
};
```

Replace YOUR\_ACCOUNT\_ID

Replace `YOUR_ACCOUNT_ID` in the endpoint URL with your Cloudflare account ID. Find it in the [dashboard ↗︎](https://dash.cloudflare.com/) under **R2** > **Overview**.

## 4. Deploy to production

**Generate R2 API tokens:**

1. Go to **R2** > **Overview** in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/)
2. Select **Manage R2 API Tokens**
3. Create a token with **Object Read & Write** permissions
4. Copy the **Access Key ID** and **Secret Access Key**

**Deploy your Worker and set its secrets:**

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Put `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` in an uncommitted JSON or `.env` file, then [sign in to `cf`](https://developers.cloudflare.com/cf/get-started/#sign-in) and deploy with [`cf deploy --secrets-file`](https://developers.cloudflare.com/cf/projects/#deploy):

```sh
cf deploy --secrets-file <SECRETS_FILE>
```

Wrangler

Deploy your Worker:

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

Then set the R2 credentials as Worker secrets:

npmyarnpnpm

```
npx wrangler secret put AWS_ACCESS_KEY_ID
```

```
yarn wrangler secret put AWS_ACCESS_KEY_ID
```

```
pnpm wrangler secret put AWS_ACCESS_KEY_ID
```

npmyarnpnpm

```
npx wrangler secret put AWS_SECRET_ACCESS_KEY
```

```
yarn wrangler secret put AWS_SECRET_ACCESS_KEY
```

```
pnpm wrangler secret put AWS_SECRET_ACCESS_KEY
```

After deployment, note your Worker URL (for example, `https://data-pipeline.yourname.workers.dev`).

Worker secrets are encrypted and only accessible to your deployed Worker. The SDK automatically detects these credentials when `mountBucket()` is called.

## 5. Test the persistence flow

Now test against your deployed Worker. Replace `YOUR_WORKER_URL` with your Worker's hostname:

```sh
# 1. Process data (saves to R2)
curl -X POST https://YOUR_WORKER_URL/process
# Returns: { "message": "Data processed...", "result": { "total": 144, "average": 48, ... } }

# 2. Verify data is accessible
curl https://YOUR_WORKER_URL/results
# Returns the same results from R2

# 3. Destroy the sandbox
curl -X POST https://YOUR_WORKER_URL/destroy
# Returns: { "message": "Sandbox destroyed. Data persists in R2!" }

# 4. Access results again (from new sandbox)
curl https://YOUR_WORKER_URL/results
# Still works! Data persisted across sandbox lifecycle
```

The key insight: After destroying the sandbox, the next request creates a new sandbox instance, mounts the same R2 bucket, and finds the data still there.

## What you learned

In this tutorial, you built a data pipeline that demonstrates filesystem persistence through R2 bucket mounting:

- **Mounting buckets**: Use `mountBucket()` to make R2 accessible as a local directory
- **Standard file operations**: Access mounted buckets using familiar filesystem commands ( `cat`, Python `open()`, etc.)
- **Automatic persistence**: Data written to mounted directories survives sandbox destruction
- **Choose the right persistence model**: Use bucket mounts for external storage directories such as `/data`, and consider backup and restore when you need a persistent workspace under `/workspace`
- **Credential management**: Configure R2 access using environment variables or explicit credentials

## Next steps

- [Mount buckets guide](https://developers.cloudflare.com/sandbox/sdk/guides/mount-buckets/) - Comprehensive mounting reference
- [Storage API](https://developers.cloudflare.com/sandbox/sdk/api/storage/) - Complete API documentation
- [Environment variables](https://developers.cloudflare.com/sandbox/sdk/configuration/environment-variables/) - Credential configuration options

## Related resources

- [R2 documentation](https://developers.cloudflare.com/r2/) - Learn about Cloudflare R2
- [Background processes guide](https://developers.cloudflare.com/sandbox/sdk/guides/background-processes/) - Long-running data processing
- [Sandboxes concept](https://developers.cloudflare.com/sandbox/sdk/concepts/sandboxes/) - Understanding sandbox lifecycle

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/tutorials/persistent-storage/#page","headline":"Data persistence with R2","description":"Mount R2 buckets as local filesystem paths with the Sandbox SDK 0.x to persist data across sandbox lifecycles.","url":"https://developers.cloudflare.com/sandbox/sdk/tutorials/persistent-storage/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/tutorials/persistent-storage/og.png?v=42d5bb0a0353b54c","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
