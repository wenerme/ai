---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use R2 from Cloudflare Workers with the Workers API.
title: Workers API
image: https://developers.cloudflare.com/r2/get-started/workers-api/og.png?v=5497e0b0b68f0765
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/r2/llms.txt
> Use this file to discover all available pages before exploring further.

# Workers API

[Workers](https://developers.cloudflare.com/workers/) let you run code at the edge. When you bind an R2 bucket to a Worker, you can read and write objects directly using the [Workers API](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/).

## 1. Create a bucket

A bucket stores your objects in R2. To create a new R2 bucket:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

1. Log in to your Cloudflare account:

   ```sh
   cf auth login
   ```

2. Create a bucket named `my-bucket`:

   ```sh
   cf r2 buckets create --name my-bucket
   ```

3. Verify the bucket was created:

   ```sh
   cf r2 buckets list
   ```

Wrangler

1. Log in to your Cloudflare account:

   ```sh
   npx wrangler login
   ```

2. Create a bucket named `my-bucket`:

   ```sh
   npx wrangler r2 bucket create my-bucket
   ```

   If prompted, select the account you want to create the bucket in.
3. Verify the bucket was created:

   ```sh
   npx wrangler r2 bucket list
   ```

1) In the Cloudflare dashboard, go to **R2 object storage**. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/r2/overview)
2) Select **Create bucket**.
3) Enter a name for your bucket.
4) Select a [location](https://developers.cloudflare.com/r2/reference/data-location/) for your bucket and a [default storage class](https://developers.cloudflare.com/r2/buckets/storage-classes/).
5) Select **Create bucket**.

## 2. Create a Worker with an R2 binding

1. Create a new Worker project:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf init r2-worker
   ```

   Wranglernpmyarnpnpm

   ```
   npm create cloudflare@latest -- r2-worker
   ```

   ```
   yarn create cloudflare r2-worker
   ```

   ```
   pnpm create cloudflare@latest r2-worker
   ```

   When prompted, select **Hello World example** and **JavaScript** (or TypeScript) as your template.
2. Move into the project directory:

   ```sh
   cd r2-worker
   ```

3. Add an R2 binding to your Worker configuration. Replace `my-bucket` with your bucket name:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "r2-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-08",
   		env: {
   			MY_BUCKET: bindings.r2({ name: "my-bucket" }),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "r2_buckets": [
       {
         "binding": "MY_BUCKET",
         "bucket_name": "my-bucket"
       }
     ]
   }
   ```

   ```toml
   [[r2_buckets]]
   binding = "MY_BUCKET"
   bucket_name = "my-bucket"
   ```

4. (Optional) If you are using TypeScript, regenerate types:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf workers types
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler types
   ```

   ```
   yarn wrangler types
   ```

   ```
   pnpm wrangler types
   ```

## 3. Read and write objects

Use the binding to interact with your bucket. This example stores and retrieves objects based on the URL path:

*src/index.jsjs*

```js
export default {
	async fetch(request, env) {
		// Get the object key from the URL path
		// For example: /images/cat.png -> images/cat.png
		const url = new URL(request.url);
		const key = url.pathname.slice(1);

		// PUT: Store the request body in R2
		if (request.method === "PUT") {
			await env.MY_BUCKET.put(key, request.body);
			return new Response(`Put ${key} successfully!`);
		}

		// GET: Retrieve the object from R2
		const object = await env.MY_BUCKET.get(key);
		if (object === null) {
			return new Response("Object not found", { status: 404 });
		}
		return new Response(object.body);
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(request, env): Promise<Response> {
		// Get the object key from the URL path
		// For example: /images/cat.png -> images/cat.png
		const url = new URL(request.url);
		const key = url.pathname.slice(1);

		// PUT: Store the request body in R2
		if (request.method === "PUT") {
			await env.MY_BUCKET.put(key, request.body);
			return new Response(`Put ${key} successfully!`);
		}

		// GET: Retrieve the object from R2
		const object = await env.MY_BUCKET.get(key);
		if (object === null) {
			return new Response("Object not found", { status: 404 });
		}
		return new Response(object.body);
	},
} satisfies ExportedHandler<Env>;
```

## 4. Test and deploy

1. Test your Worker locally:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf dev
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler dev
   ```

   ```
   yarn wrangler dev
   ```

   ```
   pnpm wrangler dev
   ```

   Local development

   By default, `cf dev` and `wrangler dev` use a local R2 simulation. Objects you store during development exist only on your machine (in `.cloudflare/state` for `cf dev`, or `.wrangler/state` for `wrangler dev`) and do not affect your production bucket.

   To connect to your real R2 bucket during development, add `dev: { remote: true }` to `bindings.r2()` in `cloudflare.config.ts`, or `"remote": true` to your R2 binding in your Wrangler configuration file. Refer to [R2 local development](https://developers.cloudflare.com/r2/local-development/) for local data, HTTP endpoints, and remote binding setup.
2. Once the dev server is running, test storing and retrieving objects:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   # Store an object
   curl -X PUT http://localhost:5173/my-file.txt -d 'Hello, R2!'

   # Retrieve the object
   curl http://localhost:5173/my-file.txt
   ```

   Wrangler

   ```sh
   # Store an object
   curl -X PUT http://localhost:8787/my-file.txt -d 'Hello, R2!'

   # Retrieve the object
   curl http://localhost:8787/my-file.txt
   ```

3. Deploy to production:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf deploy
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler deploy
   ```

   ```
   yarn wrangler deploy
   ```

   ```
   pnpm wrangler deploy
   ```

4. After deploying, the CLI outputs your Worker's URL (for example, `https://r2-worker.<YOUR_SUBDOMAIN>.workers.dev`). Test storing and retrieving objects:

   ```sh
   # Store an object
   curl -X PUT https://r2-worker.<YOUR_SUBDOMAIN>.workers.dev/my-file.txt -d 'Hello, R2!'

   # Retrieve the object
   curl https://r2-worker.<YOUR_SUBDOMAIN>.workers.dev/my-file.txt
   ```

Refer to the [Workers R2 API documentation](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/) for the complete API reference.

## Next steps

### [Presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)

Generate temporary URLs for private object access.

### [Public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/)

Serve files directly over HTTP with a public bucket.

### [CORS](https://developers.cloudflare.com/r2/buckets/cors/)

Configure CORS for browser-based uploads.

### [Object lifecycles](https://developers.cloudflare.com/r2/buckets/object-lifecycles/)

Set up lifecycle rules to automatically delete old objects.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/r2/get-started/workers-api/#page","headline":"Workers API","description":"Use R2 from Cloudflare Workers with the Workers API.","url":"https://developers.cloudflare.com/r2/get-started/workers-api/","inLanguage":"en","image":"https://developers.cloudflare.com/r2/get-started/workers-api/og.png?v=5497e0b0b68f0765","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
