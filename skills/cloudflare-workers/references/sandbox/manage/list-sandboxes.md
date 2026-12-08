---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Record each user's sandboxes in a Durable Object, and report which ones are running.
title: List a user's sandboxes
image: https://developers.cloudflare.com/sandbox/manage/list-sandboxes/og.png?v=be39d7aa50959554
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# List a user's sandboxes

Each user gets a registry, a Durable Object that records the sandboxes of that user. In this example, the Worker adds a sandbox to the registry when the sandbox first runs a command. To report which sandboxes are running, the Worker asks the Durable Object of each sandbox whether its container is running.

## Prerequisites

- A Worker with a Durable Object that starts a container with the [Durable Object scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/#use-the-durable-object-scheduling-policy). To create one, refer to [Run a Linux command](https://developers.cloudflare.com/sandbox/get-started/).

## List the sandboxes

1. Declare the registry class in your Worker configuration:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { defineConfig, defineContainer, exports } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   const myContainer = defineContainer({
   	name: "sandbox-linux-mycontainer",
   	schedulingPolicy: "durable-object",
   });

   export default defineConfig({
   	worker: {
   		name: "sandbox-linux",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-08",
   		observability: {
   			enabled: true,
   		},
   		exports: {
   			MyContainer: exports.durableObject({
   				storage: "sqlite",
   				container: myContainer,
   			}),
   			SandboxDirectory: exports.durableObject({
   				storage: "sqlite",
   			}),
   		},
   	},
   	containers: [myContainer],
   });
   ```

   Wrangler

   ```jsonc
   {
   	"durable_objects": {
   		"bindings": [
   			{
   				"class_name": "MyContainer",
   				"name": "MY_CONTAINER",
   			},
   			{
   				"class_name": "SandboxDirectory",
   				"name": "SANDBOX_DIRECTORY",
   			},
   		],
   	},
   	"exports": {
   		"MyContainer": {
   			"type": "durable-object",
   			"storage": "sqlite",
   		},
   		"SandboxDirectory": {
   			"type": "durable-object",
   			"storage": "sqlite",
   		},
   	},
   }
   ```

   ```toml
   [[durable_objects.bindings]]
   class_name = "MyContainer"
   name = "MY_CONTAINER"

   [[durable_objects.bindings]]
   class_name = "SandboxDirectory"
   name = "SANDBOX_DIRECTORY"

   [exports.MyContainer]
   type = "durable-object"
   storage = "sqlite"

   [exports.SandboxDirectory]
   type = "durable-object"
   storage = "sqlite"
   ```

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf workers types
   ```

   Wrangler

   If your Worker declares its classes with a `migrations` array instead, add a migration with a new `tag` and `"new_sqlite_classes": ["SandboxDirectory"]`. For more information, refer to [Durable Object class migrations (legacy)](https://developers.cloudflare.com/durable-objects/reference/durable-object-class-migrations-legacy/).npmyarnpnpm

   ```
   npx wrangler types
   ```

   ```
   yarn wrangler types
   ```

   ```
   pnpm wrangler types
   ```

2. Add the registry class to your Worker. Each user gets one `SandboxDirectory`, which stores the user's sandbox sessions in SQLite:

   *src/index.tsts*



   ```ts
   export class SandboxDirectory extends DurableObject<Env> {
   	constructor(ctx: DurableObjectState, env: Env) {
   		super(ctx, env);
   		ctx.storage.sql.exec(
   			"CREATE TABLE IF NOT EXISTS sandboxes (session TEXT PRIMARY KEY, created_at INTEGER NOT NULL)",
   		);
   	}

   	add(session: string) {
   		// Keep the time of the first command when the same session runs again
   		this.ctx.storage.sql.exec(
   			"INSERT OR IGNORE INTO sandboxes (session, created_at) VALUES (?, ?)",
   			session,
   			Date.now(),
   		);
   	}

   	remove(session: string) {
   		this.ctx.storage.sql.exec("DELETE FROM sandboxes WHERE session = ?", session);
   	}

   	list() {
   		return this.ctx.storage.sql
   			.exec<{ session: string }>("SELECT session FROM sandboxes ORDER BY created_at")
   			.toArray()
   			.map((row) => row.session);
   	}
   }
   ```

3. In `MyContainer`, set an inactivity timeout, and add methods that report and stop the container. Define the timeout at the top of the file, and add a constructor that sets it when a restarted Durable Object finds the container running:

   *src/index.tsts*



   ```ts
   const INACTIVITY_TIMEOUT_MS = 10 * 60 * 1000;

   export class MyContainer extends DurableObject<Env> {
   	constructor(ctx: DurableObjectState, env: Env) {
   		super(ctx, env);
   		const container = ctx.container;
   		if (container?.running) {
   			void ctx.blockConcurrencyWhile(() =>
   				container.setInactivityTimeout(INACTIVITY_TIMEOUT_MS),
   			);
   		}
   	}
   }
   ```

   In `exec()`, set the timeout after `start()`, inside the `if (!container.running)` block:

   *src/index.tsts*



   ```ts
   await container.setInactivityTimeout(INACTIVITY_TIMEOUT_MS);
   ```

   Then add the two methods to `MyContainer`:

   *src/index.tsts*



   ```ts
   export class MyContainer extends DurableObject<Env> {
   	// ...

   	isRunning() {
   		// Reading `running` does not start the container
   		return this.ctx.container?.running ?? false;
   	}

   	async destroy() {
   		await this.ctx.container?.destroy();
   	}
   }
   ```

   A listing request can wake a restarted Durable Object, which starts without the timeout that `exec()` set. The constructor sets the timeout again, so the sandbox does not stop shortly after the listing request ends. For more information, refer to [Sandbox lifetime](https://developers.cloudflare.com/sandbox/concepts/lifetime/#the-timeout-does-not-survive-a-restart).
4. Add routes to your Worker that name each sandbox `<OWNER>/<SESSION>`, record the session before running a command, list the sessions with their state, and remove a session after stopping its container:

   *src/index.jsjs*



   ```js
   export default {
   	async fetch(request, _env, ctx) {
   		const url = new URL(request.url);
   		const [, users, owner, sandboxes, session] = url.pathname.split("/");

   		if (users !== "users" || !owner || sandboxes !== "sandboxes") {
   			return new Response("Not found", { status: 404 });
   		}

   		const directory = ctx.exports.SandboxDirectory.getByName(owner);

   		if (request.method === "GET" && !session) {
   			const sessions = await directory.list();
   			// Call the Durable Object of every session in parallel
   			const list = await Promise.all(
   				sessions.map(async (name) => ({
   					session: name,
   					running: await ctx.exports.MyContainer.getByName(
   						`${owner}/${name}`,
   					).isRunning(),
   				})),
   			);
   			return Response.json(list);
   		}

   		if (!session) {
   			return new Response("Not found", { status: 404 });
   		}

   		const sandbox = ctx.exports.MyContainer.getByName(`${owner}/${session}`);

   		if (request.method === "POST") {
   			const { argv } = await request.json();
   			await directory.add(session);
   			return Response.json(await sandbox.exec(argv));
   		}

   		if (request.method === "DELETE") {
   			await sandbox.destroy();
   			await directory.remove(session);
   			return new Response(null, { status: 204 });
   		}

   		return new Response("Not found", { status: 404 });
   	},
   };
   ```

   *src/index.tsts*



   ```ts
   export default {
   	async fetch(
   		request: Request,
   		_env: Env,
   		ctx: ExecutionContext,
   	): Promise<Response> {
   		const url = new URL(request.url);
   		const [, users, owner, sandboxes, session] = url.pathname.split("/");

   		if (users !== "users" || !owner || sandboxes !== "sandboxes") {
   			return new Response("Not found", { status: 404 });
   		}

   		const directory = ctx.exports.SandboxDirectory.getByName(owner);

   		if (request.method === "GET" && !session) {
   			const sessions = await directory.list();
   			// Call the Durable Object of every session in parallel
   			const list = await Promise.all(
   				sessions.map(async (name) => ({
   					session: name,
   					running: await ctx.exports.MyContainer.getByName(
   						`${owner}/${name}`,
   					).isRunning(),
   				})),
   			);
   			return Response.json(list);
   		}

   		if (!session) {
   			return new Response("Not found", { status: 404 });
   		}

   		const sandbox = ctx.exports.MyContainer.getByName(`${owner}/${session}`);

   		if (request.method === "POST") {
   			const { argv } = (await request.json()) as { argv: string[] };
   			await directory.add(session);
   			return Response.json(await sandbox.exec(argv));
   		}

   		if (request.method === "DELETE") {
   			await sandbox.destroy();
   			await directory.remove(session);
   			return new Response(null, { status: 204 });
   		}

   		return new Response("Not found", { status: 404 });
   	},
   };
   ```

   A sandbox whose container stopped stays in the list with `running: false` until the Worker removes its session.

   Authenticate callers first, and derive the owner from their identity rather than from the URL. Otherwise anyone can list, use, or stop another user's sandboxes. For more information, refer to [Sandbox security](https://developers.cloudflare.com/sandbox/concepts/security/#the-sandbox-name-decides-what-a-request-reaches).
5. Deploy your Worker:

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

6. Start two sandboxes for the user `ada`, on the `workers.dev` URL printed by the deploy command:

   ```sh
   curl https://<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev/users/ada/sandboxes/notes --request POST --json '{"argv":["uname","-s"]}'
   curl https://<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev/users/ada/sandboxes/tests --request POST --json '{"argv":["uname","-s"]}'
   ```

7. List them:

   ```sh
   curl https://<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev/users/ada/sandboxes
   ```

   ```json
   [
   	{ "session": "notes", "running": true },
   	{ "session": "tests", "running": true }
   ]
   ```

8. Stop one of them, and list again:

   ```sh
   curl https://<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev/users/ada/sandboxes/tests --request DELETE
   curl https://<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev/users/ada/sandboxes
   ```

   ```json
   [{ "session": "notes", "running": true }]
   ```

## List sandboxes across the account

The registry lists only the sandboxes that your Worker recorded. The Containers API lists every sandbox that a Container application started, including sandboxes that failed or that the registry missed. For each sandbox, the list of instances returns the name passed to `getByName()` and the state.

First, find the Container application ID:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf containers applications list
```

Wrangler

npmyarnpnpm

```
npx wrangler containers list
```

```
yarn wrangler containers list
```

```
pnpm wrangler containers list
```

Then list its instances:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf containers applications instances list --application-id <APPLICATION_ID>
```

Wrangler

npmyarnpnpm

```
npx wrangler containers instances <APPLICATION_ID>
```

```
yarn wrangler containers instances <APPLICATION_ID>
```

```
pnpm wrangler containers instances <APPLICATION_ID>
```

- The application is named after the Worker and the Durable Object class (or the `name` you configured in `defineContainer()`), such as `sandbox-linux-mycontainer`.
- Stopped sandboxes stay in the list. With `cf`, pass `--name-prefix "ada/"` to filter by the start of the name and `--state active` to return only sandboxes that are starting, running, or stopping.
- To filter by prefix or state from a script or when using Wrangler, query the Containers REST API with an [API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) that has the **Containers Read** permission (for administration and cleanup, not in routes that users call):

  ```sh
  curl "https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/containers/applications/<APPLICATION_ID>/instances?name_prefix=ada/&state=active" \
  	--header "Authorization: Bearer <API_TOKEN>"
  ```

- A new sandbox can take a few seconds to appear, and sandboxes that run locally under `wrangler dev` or `cf dev` do not appear.

## Related resources

- [Sandbox lifetime](https://developers.cloudflare.com/sandbox/concepts/lifetime/): what keeps a sandbox running, and what stops it.
- [Run code when a sandbox stops](https://developers.cloudflare.com/sandbox/manage/run-code-when-a-sandbox-stops/): record when and why each sandbox stops.
- [`destroy()`](https://developers.cloudflare.com/containers/api/durable-object-container/#destroy)
- [SQLite storage API](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/manage/list-sandboxes/#page","headline":"List a user's sandboxes","description":"Record each user's sandboxes in a Durable Object, and report which ones are running.","url":"https://developers.cloudflare.com/sandbox/manage/list-sandboxes/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/manage/list-sandboxes/og.png?v=be39d7aa50959554","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
