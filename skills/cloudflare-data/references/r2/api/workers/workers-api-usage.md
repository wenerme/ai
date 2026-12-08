---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Bind an R2 bucket to a Worker and perform read, write, and list operations.
title: Use R2 from Workers
image: https://developers.cloudflare.com/r2/api/workers/workers-api-usage/og.png?v=f165a52a3dcb3a35
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/r2/llms.txt
> Use this file to discover all available pages before exploring further.

# Use R2 from Workers

## 1. Create a new Worker project

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Create a new Workers project using the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/):

```sh
cf init r2-worker
```

Wrangler

C3 (`create-cloudflare-cli`) is a command-line tool designed to help you set up and deploy Workers & Pages applications to Cloudflare as fast as possible.

To get started, open a terminal window and run:

npmyarnpnpm

```
npm create cloudflare@latest -- r2-worker
```

```
yarn create cloudflare r2-worker
```

```
pnpm create cloudflare@latest r2-worker
```

For setup, select the following options:

- For *What would you like to start with?*, choose `Hello World example`.
- For *Which template would you like to use?*, choose `Worker only`.
- For *Which language do you want to use?*, choose `JavaScript`.
- For *Do you want to use git for version control?*, choose `Yes`.
- For *Do you want to add an AGENTS.md file to help AI coding tools understand Cloudflare APIs?*, choose `Yes`.
- For *Do you want to deploy your application?*, choose `No` (we will be making some changes before deploying).

Then, move into your newly created directory:

```sh
cd r2-worker
```

## 2. Create your bucket

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf deploy` automatically provisions R2 buckets declared with `bindings.r2()` in `cloudflare.config.ts`, so you can continue directly to [step 3](#3-bind-your-bucket-to-a-worker).

If you want to create a bucket with a specific name ahead of time, run:

```sh
cf r2 buckets create --name <YOUR_BUCKET_NAME>
```

To verify that your bucket was created, run:

```sh
cf r2 buckets list
```

Wrangler

Create your bucket by running:

```sh
npx wrangler r2 bucket create <YOUR_BUCKET_NAME>
```

To check that your bucket was created, run:

```sh
npx wrangler r2 bucket list
```

After running the `list` command, you will see all bucket names, including the one you have just created.

## 3. Bind your bucket to a Worker

You will need to bind your bucket to a Worker.

Bindings

A binding is how your Worker interacts with external resources such as [KV Namespaces](https://developers.cloudflare.com/kv/concepts/kv-namespaces/), [Durable Objects](https://developers.cloudflare.com/durable-objects/), or [R2 Buckets](https://developers.cloudflare.com/r2/buckets/). A binding is a runtime variable that the Workers runtime provides to your code. You can declare a variable name in your Worker configuration (`cloudflare.config.ts` or your Wrangler configuration file) that will be bound to these resources at runtime, and interact with them through this variable. Every binding's variable name and behavior is determined by you when deploying the Worker. Refer to the [Environment Variables](https://developers.cloudflare.com/workers/configuration/environment-variables/) documentation for more information.

To bind your R2 bucket to your Worker, add the following to your Worker configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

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
  		MY_BUCKET: bindings.r2(),
  	},
  },
});
```

Wrangler

```jsonc
{
	"r2_buckets": [
		{
			"binding": "MY_BUCKET", // <~ valid JavaScript variable name
			"bucket_name": "<YOUR_BUCKET_NAME>"
		}
	]
}
```

```toml
[[r2_buckets]]
binding = "MY_BUCKET"
bucket_name = "<YOUR_BUCKET_NAME>"
```

In `cloudflare.config.ts`, omitting `name` lets `cf deploy` automatically provision a bucket on first deploy. Pass `{ name: "<YOUR_BUCKET_NAME>" }` if you created a named bucket in [step 2](#2-create-your-bucket). In a Wrangler configuration file, update `binding` to a valid JavaScript variable identifier and `bucket_name` to the `<YOUR_BUCKET_NAME>` you created in [step 2](#2-create-your-bucket).

For more detailed information on configuring your Worker (for example, if you are using [jurisdictions](https://developers.cloudflare.com/r2/reference/data-location/#jurisdictional-restrictions)), refer to the [Cloudflare CLI configuration reference](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or the [Wrangler Configuration documentation](https://developers.cloudflare.com/workers/wrangler/configuration/).

## 4. Access your R2 bucket from your Worker

Within your Worker code, your bucket is now available under the `MY_BUCKET` variable and you can begin interacting with it.

Local development mode

By default, `cf dev` and `wrangler dev` run in local development mode. In this mode, all operations performed by your local Worker operate against local storage on your machine.

If you want R2 operations during development to target a real R2 bucket, set `dev: { remote: true }` on `bindings.r2()` in `cloudflare.config.ts` or `"remote": true` in your Wrangler configuration file. For more information, refer to [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings).

An R2 bucket is able to READ, LIST, WRITE, and DELETE objects. The following example shows all four operations using the Module Worker syntax. Add the snippet to your project's entrypoint file (`src/index.ts` or `src/index.js`):

```ts
import { WorkerEntrypoint } from "cloudflare:workers";

export default class extends WorkerEntrypoint<Env> {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const key = url.pathname.slice(1);

    switch (request.method) {
      case "PUT": {
        await this.env.MY_BUCKET.put(key, request.body, {
          onlyIf: request.headers,
          httpMetadata: request.headers,
        });
        return new Response(`Put ${key} successfully!`);
      }
      case "GET": {
        const object = await this.env.MY_BUCKET.get(key, {
          onlyIf: request.headers,
        });

        if (object === null) {
          return new Response("Object Not Found", { status: 404 });
        }

        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set("etag", object.httpEtag);

        // When no body is present, preconditions have failed
        return new Response("body" in object ? object.body : undefined, {
          status: "body" in object ? 200 : 412,
          headers,
        });
      }
      case "DELETE": {
        await this.env.MY_BUCKET.delete(key);
        return new Response("Deleted!");
      }
      default:
        return new Response("Method Not Allowed", {
          status: 405,
          headers: {
            Allow: "PUT, GET, DELETE",
          },
        });
    }
  }
};
```

```js
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const key = url.pathname.slice(1);

    switch (request.method) {
      case "PUT": {
        await env.MY_BUCKET.put(key, request.body, {
          onlyIf: request.headers,
          httpMetadata: request.headers,
        });
        return new Response(`Put ${key} successfully!`);
      }
      case "GET": {
        const object = await env.MY_BUCKET.get(key, {
          onlyIf: request.headers,
        });

        if (object === null) {
          return new Response("Object Not Found", { status: 404 });
        }

        const headers = new Headers();
        object.writeHttpMetadata(headers);
        headers.set("etag", object.httpEtag);

        // When no body is present, preconditions have failed
        return new Response("body" in object ? object.body : undefined, {
          status: "body" in object ? 200 : 412,
          headers,
        });
      }
      case "DELETE": {
        await env.MY_BUCKET.delete(key);
        return new Response("Deleted!");
      }
      default:
        return new Response("Method Not Allowed", {
          status: 405,
          headers: {
            Allow: "PUT, GET, DELETE",
          },
        });
    }
  }
}
```

```py
from workers import WorkerEntrypoint, Response
from urllib.parse import urlparse


class Default(WorkerEntrypoint):
	async def fetch(self, request):
		url = urlparse(request.url)
		key = url.path[1:]

		if request.method == "PUT":
			await self.env.MY_BUCKET.put(
				key,
				request.body,
				onlyIf=request.headers,
				httpMetadata=request.headers,
			)
			return Response(f"Put {key} successfully!")
		elif request.method == "GET":
			obj = await self.env.MY_BUCKET.get(
				key,
				onlyIf=request.headers,
			)

			if obj is None:
				return Response("Object Not Found", status=404)

			# When no body is present, preconditions have failed
			body = obj.body if hasattr(obj, "body") else None
			status = 200 if hasattr(obj, "body") else 412

			headers = {"etag": obj.httpEtag}
			return Response(body, status=status, headers=headers)
		elif request.method == "DELETE":
			await self.env.MY_BUCKET.delete(key)
			return Response("Deleted!")
		else:
			return Response(
				"Method Not Allowed",
				status=405,
				headers={"Allow": "PUT, GET, DELETE"},
			)
```

Prevent potential errors when accessing request.body

The body of a [Request ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/Request) can only be accessed once. If you previously used `request.formData()` in the same request, you may encounter a TypeError when attempting to access `request.body`.

To avoid errors, create a clone of the Request object with `request.clone()` for each subsequent attempt to access a Request's body. Keep in mind that Workers have a [memory limit of 128 MB per Worker](https://developers.cloudflare.com/workers/platform/limits/#memory) and loading particularly large files into a Worker's memory multiple times may reach this limit. To ensure memory usage does not reach this limit, consider using [Streams](https://developers.cloudflare.com/workers/runtime-apis/streams/).

### Handle range requests

Pass `request.headers` as the `range` option to let R2 parse a single HTTP byte range. Use the returned `offset` and `length` to build the `Content-Range` header for a `206 Partial Content` response. This example returns `200 OK` whenever it sends the whole object, including for a range that covers the whole object. It ignores `Range` whenever the request includes `If-Range`.

If R2 cannot satisfy the range, `get()` throws an error whose message ends with `(10039)`. Call `head()` only for this error to look up the object size, then return `416 Range Not Satisfiable` with `Content-Range: bytes */<size>`. For more information, refer to [Error codes](https://developers.cloudflare.com/r2/api/error-codes/) and [Ranged reads](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/#ranged-reads).

*src/index.jsjs*

```js
export default {
	async fetch(request, env) {
		if (request.method !== "GET") {
			return new Response("Method Not Allowed", {
				status: 405,
				headers: { Allow: "GET" },
			});
		}

		const url = new URL(request.url);
		const key = url.pathname.slice(1);
		const rangeHeaders = request.headers.has("If-Range")
			? undefined
			: request.headers;

		let object;
		try {
			object = await env.MY_BUCKET.get(key, { range: rangeHeaders });
		} catch (error) {
			if (error instanceof Error && error.message.endsWith("(10039)")) {
				const head = await env.MY_BUCKET.head(key);
				if (head === null) {
					return new Response("Object Not Found", { status: 404 });
				}
				return new Response("Range Not Satisfiable", {
					status: 416,
					headers: {
						"Content-Range": `bytes */${head.size}`,
					},
				});
			}
			throw error;
		}

		if (object === null) {
			return new Response("Object Not Found", { status: 404 });
		}

		const headers = new Headers();
		object.writeHttpMetadata(headers);
		headers.set("etag", object.httpEtag);
		headers.set("Accept-Ranges", "bytes");

		const range = object.range;
		if (
			range &&
			"offset" in range &&
			typeof range.offset === "number" &&
			typeof range.length === "number" &&
			range.length > 0 &&
			range.length < object.size
		) {
			const end = range.offset + range.length - 1;
			headers.set(
				"Content-Range",
				`bytes ${range.offset}-${end}/${object.size}`,
			);
			return new Response(object.body, { status: 206, headers });
		}

		return new Response(object.body, { headers });
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method !== "GET") {
			return new Response("Method Not Allowed", {
				status: 405,
				headers: { Allow: "GET" },
			});
		}

		const url = new URL(request.url);
		const key = url.pathname.slice(1);
		const rangeHeaders = request.headers.has("If-Range")
			? undefined
			: request.headers;

		let object: R2ObjectBody | null;
		try {
			object = await env.MY_BUCKET.get(key, { range: rangeHeaders });
		} catch (error) {
			if (error instanceof Error && error.message.endsWith("(10039)")) {
				const head = await env.MY_BUCKET.head(key);
				if (head === null) {
					return new Response("Object Not Found", { status: 404 });
				}
				return new Response("Range Not Satisfiable", {
					status: 416,
					headers: {
						"Content-Range": `bytes */${head.size}`,
					},
				});
			}
			throw error;
		}

		if (object === null) {
			return new Response("Object Not Found", { status: 404 });
		}

		const headers = new Headers();
		object.writeHttpMetadata(headers);
		headers.set("etag", object.httpEtag);
		headers.set("Accept-Ranges", "bytes");

		const range = object.range;
		if (
			range &&
			"offset" in range &&
			typeof range.offset === "number" &&
			typeof range.length === "number" &&
			range.length > 0 &&
			range.length < object.size
		) {
			const end = range.offset + range.length - 1;
			headers.set("Content-Range", `bytes ${range.offset}-${end}/${object.size}`);
			return new Response(object.body, { status: 206, headers });
		}

		return new Response(object.body, { headers });
	},
} satisfies ExportedHandler<Env>;
```

## 5. Bucket access and privacy

With the above code added to your Worker, every incoming request has the ability to interact with your bucket. This means your bucket is publicly exposed and its contents can be accessed and modified by undesired actors.

You must now define authorization logic to determine who can perform what actions to your bucket. This logic lives within your Worker's code, as it is your application's job to determine user privileges. The following is a short list of resources related to access and authorization practices:

1. [Basic Authentication](https://developers.cloudflare.com/workers/examples/basic-auth/): Shows how to restrict access using the HTTP Basic schema.
2. [Using Custom Headers](https://developers.cloudflare.com/workers/examples/auth-with-headers/): Allow or deny a request based on a known pre-shared key in a header.

Continuing with your newly created bucket and Worker, you will need to protect all bucket operations.

For `PUT` and `DELETE` requests, you will make use of a new `AUTH_KEY_SECRET` environment variable, which you will define later as a secret.

For `GET` requests, you will ensure that only a specific file can be requested. All of this custom logic occurs inside of an `authorizeRequest` function, with the `hasValidHeader` function handling the custom header logic. If all validation passes, then the operation is allowed.

```js
const ALLOW_LIST = ["cat-pic.jpg"];

// Check requests for a pre-shared secret
const hasValidHeader = (request, env) => {
	return request.headers.get("X-Custom-Auth-Key") === env.AUTH_KEY_SECRET;
};

function authorizeRequest(request, env, key) {
	switch (request.method) {
		case "PUT":
		case "DELETE":
			return hasValidHeader(request, env);
		case "GET":
			return ALLOW_LIST.includes(key);
		default:
			return false;
	}
}

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		const key = url.pathname.slice(1);

		if (!authorizeRequest(request, env, key)) {
			return new Response("Forbidden", { status: 403 });
		}

		// ...
	},
};
```

```py
from workers import WorkerEntrypoint, Response
from urllib.parse import urlparse

ALLOW_LIST = ["cat-pic.jpg"]

# Check requests for a pre-shared secret
def has_valid_header(request, env):
	return request.headers.get("X-Custom-Auth-Key") == env.AUTH_KEY_SECRET

def authorize_request(request, env, key):
	if request.method in ["PUT", "DELETE"]:
		return has_valid_header(request, env)
	elif request.method == "GET":
		return key in ALLOW_LIST
	else:
		return False

class Default(WorkerEntrypoint):
	async def fetch(self, request):
		url = urlparse(request.url)
		key = url.path[1:]

		if not authorize_request(request, self.env, key):
			return Response("Forbidden", status=403)

		# ...
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

For this to work, declare the secret binding in `cloudflare.config.ts`:

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "r2-worker",
		entrypoint,
		compatibilityDate: "<COMPATIBILITY_DATE>",
		env: {
			MY_BUCKET: bindings.r2(),
			AUTH_KEY_SECRET: bindings.secret(),
		},
	},
});
```

Create a local secrets file (for example, `.secrets.json`) with your secret value to upload when you deploy in the next step. Do not commit this file to version control:

*.secrets.jsonjson*

```json
{
	"AUTH_KEY_SECRET": "<YOUR_SECRET_VALUE>"
}
```

Wrangler

For this to work, you need to create a secret via Wrangler:

```sh
npx wrangler secret put AUTH_KEY_SECRET
```

This command will prompt you to enter a secret in your terminal:

```txt
Enter the secret text you'd like assigned to the variable AUTH_KEY_SECRET on the script named <YOUR_WORKER_NAME>:
*********
🌀  Creating the secret for script name <YOUR_WORKER_NAME>
✨  Success! Uploaded secret AUTH_KEY_SECRET.
```

This secret is now available as `AUTH_KEY_SECRET` on the `env` parameter in your Worker.

## 6. Deploy your Worker

With your Worker and bucket set up, deploy to Cloudflare's global network:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy --secrets-file .secrets.json
```

For more information on uploading secrets during deployment, refer to [Deploy](https://developers.cloudflare.com/cf/projects/#deploy) and [Local variables and secrets](https://developers.cloudflare.com/cf/projects/#local-variables-and-secrets).

Wrangler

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

You can verify your authorization logic is working through the following commands, using your deployed Worker endpoint:

Caution

When uploading files to R2 via `curl`, ensure you use **[`--data-binary` ↗︎](https://everything.curl.dev/http/post/binary.html)** instead of `--data` or `-d`. Files will otherwise be truncated.

```sh
# Attempt to write an object without providing the "X-Custom-Auth-Key" header
curl https://your-worker.dev/cat-pic.jpg -X PUT --data-binary 'test'
#=> Forbidden
# Expected because header was missing

# Attempt to write an object with the wrong "X-Custom-Auth-Key" header value
curl https://your-worker.dev/cat-pic.jpg -X PUT --header "X-Custom-Auth-Key: hotdog" --data-binary 'test'
#=> Forbidden
# Expected because header value did not match the AUTH_KEY_SECRET value

# Attempt to write an object with the correct "X-Custom-Auth-Key" header value
# Note: Assume that "*********" is the value of your AUTH_KEY_SECRET secret
curl https://your-worker.dev/cat-pic.jpg -X PUT --header "X-Custom-Auth-Key: *********" --data-binary 'test'
#=> Put cat-pic.jpg successfully!

# Attempt to read object called "foo"
curl https://your-worker.dev/foo
#=> Forbidden
# Expected because "foo" is not in the ALLOW_LIST

# Attempt to read an object called "cat-pic.jpg"
curl https://your-worker.dev/cat-pic.jpg
#=> test
# Note: This is the value that was successfully PUT above
```

By completing this guide, you have created an R2 bucket and deployed a Worker connected to it.

## Related resources

1. [Workers Tutorials](https://developers.cloudflare.com/workers/tutorials/)
2. [Workers Examples](https://developers.cloudflare.com/workers/examples/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/r2/api/workers/workers-api-usage/#page","headline":"Use R2 from Workers","description":"Bind an R2 bucket to a Worker and perform read, write, and list operations.","url":"https://developers.cloudflare.com/r2/api/workers/workers-api-usage/","inLanguage":"en","image":"https://developers.cloudflare.com/r2/api/workers/workers-api-usage/og.png?v=f165a52a3dcb3a35","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
