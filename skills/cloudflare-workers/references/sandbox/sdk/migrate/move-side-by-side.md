---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run a Sandbox SDK 1.0 class next to the 0.12 class in one Worker, move each sandbox with its files, and delete the 0.12 class when none remain.
title: Move sandboxes side by side
image: https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/og.png?v=3df9cb914e5d6b93
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Move sandboxes side by side

Run a Sandbox SDK 1.0 class next to your 0.12 class in the same Worker, and move each sandbox the first time a request reaches it. Commands and connections in sandboxes that have not moved keep running. When no sandbox needs the 0.12 class, delete it.

## Before you start

- Your application runs `@cloudflare/sandbox` 0.12.14, with a class and binding named `Sandbox`.
- Your 1.0 class is written under a new name, such as `SandboxV1`. Choose a name you want to keep, because renaming a class later is another class migration. For the class, refer to [Replace the Sandbox class](https://developers.cloudflare.com/sandbox/sdk/migrate/replace-the-sandbox-class/).
- You have a staging copy of the Worker with its own configuration file, a different Worker `name`, and a different `name` for each container.

The code on this page copies `/workspace` from the 0.12 container into the 1.0 container as one archive. A stopped 0.12 container has no files to copy. The archive travels base64-encoded in one RPC message, which is limited to 32 MiB. For larger workspaces, save a 0.12 backup and convert it as [Move backups](https://developers.cloudflare.com/sandbox/sdk/migrate/backups/#convert-backups-that-012-created) describes.

Keep the 0.12 exports, variables, and secrets that other migration pages tell you to remove, such as `ContainerProxy`, `SANDBOX_TRANSPORT`, and `R2_ACCESS_KEY_ID`, until you delete the 0.12 class. The 0.12 class still reads them.

## Add the 1.0 class

1. Install version 1 of the package, and keep 0.12 under the alias `sandbox-0x`:npmyarnpnpmbun

   ```
   npm i @cloudflare/sandbox sandbox-0x@npm:@cloudflare/sandbox@0.12.14
   ```

   ```
   yarn add @cloudflare/sandbox sandbox-0x@npm:@cloudflare/sandbox@0.12.14
   ```

   ```
   pnpm add @cloudflare/sandbox sandbox-0x@npm:@cloudflare/sandbox@0.12.14
   ```

   ```
   bun add @cloudflare/sandbox sandbox-0x@npm:@cloudflare/sandbox@0.12.14
   ```

   Your package manager can save a version range. In `package.json`, set `sandbox-0x` to `npm:@cloudflare/sandbox@0.12.14`, so the 0.12 code stays on that version. In your 0.12 code, change each import from `@cloudflare/sandbox` to `sandbox-0x`.
2. Give the 0.12 class a method that reports whether its container runs, and one that returns the storage that your 1.0 code reads. If your code exports the class from the package, replace that export with a subclass:

   *src/index.tsts*



   ```ts
   import { getSandbox, Sandbox as SandboxBase } from "sandbox-0x";

   // Preview tokens, named tunnels, and outbound rules set at runtime.
   const STORAGE_0X = [
   	"portTokens",
   	"tunnels",
   	"tunnels:meta",
   	"OUTBOUND_CONFIGURATION",
   ];

   export class Sandbox extends SandboxBase<Env> {
   	// A 0.12 container keeps its files only while it runs.
   	isRunning(): boolean {
   		return this.ctx.container?.running ?? false;
   	}

   	exportStorage(): Promise<Map<string, unknown>> {
   		return this.ctx.storage.get(STORAGE_0X);
   	}
   }
   ```

   If you already have a subclass, add the constant and the methods to it.
3. Create a `Dockerfile.v1` for the 1.0 class. Keep your 0.12 `Dockerfile` until you delete the 0.12 class:

   *Dockerfile.v1dockerfile*



   ```dockerfile
   FROM node:24-trixie-slim

   COPY --from=docker.io/cloudflare/sandbox:1.0.1 /usr/local/bin/sandbox-shim /usr/local/bin/sandbox-shim

   WORKDIR /workspace
   CMD ["sleep", "infinity"]
   ```

   The copy step needs `tar`, `gzip`, and `base64`, which this image includes. Add the tools your commands use. When another migration page adds a line to your `Dockerfile`, such as the `cloudflared` copy on Move tunnels, add it to `Dockerfile.v1`.
4. Add the 1.0 class to your Worker configuration, with its own container and Durable Object declaration. Leave the `Sandbox` entries as they are. Replace `my-worker-sandbox-v1` with a name that your account does not use yet:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { defineConfig, defineContainer, exports } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   const sandbox = defineContainer({
   	name: "my-worker-sandbox",
   	image: {
   		dockerfile: "./Dockerfile",
   	},
   	// Your other 0.12 settings, unchanged.
   });

   const sandboxV1 = defineContainer({
   	name: "my-worker-sandbox-v1",
   	schedulingPolicy: "durable-object",
   	images: {
   		sandbox: {
   			dockerfile: "./Dockerfile.v1",
   		},
   	},
   });

   export default defineConfig({
   	worker: {
   		name: "my-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-08",
   		compatibilityFlags: ["nodejs_compat"],
   		exports: {
   			Sandbox: exports.durableObject({
   				storage: "sqlite",
   				container: sandbox,
   			}),
   			SandboxV1: exports.durableObject({
   				storage: "sqlite",
   				container: sandboxV1,
   			}),
   		},
   	},
   	containers: [sandbox, sandboxV1],
   });
   ```

   Wrangler

   ```jsonc
   {
   	"containers": [
   		{
   			"class_name": "Sandbox",
   			"image": "./Dockerfile",
   			// Your other 0.12 settings, unchanged.
   		},
   		{
   			"class_name": "SandboxV1",
   			"name": "my-worker-sandbox-v1",
   			"scheduling_policy": "durable_object",
   			"images": {
   				"sandbox": {
   					"dockerfile": "./Dockerfile.v1",
   				},
   			},
   		},
   	],
   	"durable_objects": {
   		"bindings": [
   			{ "class_name": "Sandbox", "name": "Sandbox" },
   			{ "class_name": "SandboxV1", "name": "SandboxV1" },
   		],
   	},
   	"migrations": [
   		{ "new_sqlite_classes": ["Sandbox"], "tag": "v1" },
   		{ "new_sqlite_classes": ["SandboxV1"], "tag": "v2" },
   	],
   }
   ```

   ```toml
   [[containers]]
   class_name = "Sandbox"
   image = "./Dockerfile"

   [[containers]]
   class_name = "SandboxV1"
   name = "my-worker-sandbox-v1"
   scheduling_policy = "durable_object"

   [containers.images.sandbox]
   dockerfile = "./Dockerfile.v1"

   [[durable_objects.bindings]]
   class_name = "Sandbox"
   name = "Sandbox"

   [[durable_objects.bindings]]
   class_name = "SandboxV1"
   name = "SandboxV1"

   [[migrations]]
   new_sqlite_classes = [ "Sandbox" ]
   tag = "v1"

   [[migrations]]
   new_sqlite_classes = [ "SandboxV1" ]
   tag = "v2"
   ```

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   With `cloudflare.config.ts`, keep both classes in `worker.exports`. The following steps access these namespaces through `ctx.exports` without adding `worker.env` bindings.

   Wrangler

   If your Worker declares its classes with `exports` in the Wrangler configuration, add an entry there instead of a migration:

   *wrangler.jsoncjsonc*



   ```jsonc
   {
   	"exports": {
   		"Sandbox": { "type": "durable-object", "storage": "sqlite" },
   		"SandboxV1": { "type": "durable-object", "storage": "sqlite" },
   	},
   }
   ```

5. Add methods to the 1.0 class that move one sandbox. The copy runs once for each name, and stores `moved` so that later requests skip it:

   The example uses `this.env.Sandbox` for Wrangler. With `cf`, change the `namespace` assignment to `const namespace = this.ctx.exports.Sandbox;`.

   *src/index.tsts*



   ```ts
   export class SandboxV1 extends DurableObject<Env> {
   	// ...

   	private moving: Promise<void> | null = null;

   	async moveFrom0x(name: string): Promise<void> {
   		// Requests that arrive during the copy wait for the same copy.
   		this.moving ??= this.copyFrom0x(name).finally(() => {
   			this.moving = null;
   		});
   		await this.moving;
   	}

   	private async copyFrom0x(name: string): Promise<void> {
   		if (await this.ctx.storage.get("moved")) {
   			return;
   		}

   		const namespace = this.env.Sandbox;
   		const stub0x = namespace.getByName(name);
   		const stored = await stub0x.exportStorage();
   		await this.ctx.storage.put(Object.fromEntries(stored));

   		if (await stub0x.isRunning()) {
   			const legacy = getSandbox(namespace, name);
   			// Stop the background processes, so no file changes during the copy.
   			await legacy.killAllProcesses();

   			const path = "/tmp/workspace.tar.gz";
   			const packed = await legacy.exec(`tar -czf ${path} -C /workspace .`);

   			if (!packed.success) {
   				throw new Error(packed.stderr);
   			}

   			const archive = await legacy.readFile(path, {
   				encoding: "base64",
   			});

   			await this.ensureRunning();
   			const extract = await this.container.exec(
   				["sh", "-c", "base64 -d | tar -xzf - -C /workspace"],
   				{ stdin: new Blob([archive.content]).stream() },
   			);
   			const result = await extract.output();

   			if (result.exitCode !== 0) {
   				const stderr = new TextDecoder().decode(result.stderr);
   				throw new Error(stderr);
   			}

   			// destroy() would delete named tunnels and DNS records.
   			await legacy.stop();
   			await this.ctx.storage.put("moved", true);
   			return;
   		}

   		await this.ctx.storage.put("moved", true);
   	}
   }
   ```

   `ensureRunning()` and `container` are the helpers from your 1.0 class that start the container and return `this.ctx.container`. The method copies the 0.12 storage first, so preview URLs, named tunnels, and outbound rules move even when the 0.12 container has stopped. If the copy or `stop()` fails, the method throws before it stores `moved`, and the next request runs the move again.

   The copy holds the files as they are when `tar` runs. `killAllProcesses()` stops the processes that 0.12 `startProcess()` started. A command that another request runs through 0.12 can still write files, so send no other requests to the 0.12 class for the sandbox while it moves. Requests that go through `sandboxFor()` in the next step wait for the move.

   0.12 `stop()` keeps the storage of the 0.12 class, and the tunnels and DNS records in your account. 0.12 `destroy()` deletes the preview tokens, the tunnel entries, and each named tunnel with its DNS record. Processes end with the 0.12 container, so start the ones your application needs in the 1.0 container, as [Move background processes](https://developers.cloudflare.com/sandbox/sdk/migrate/background-processes/#start-processes-again-after-the-switch) describes. To start the same commands, read them from `legacy.listProcesses()` before `killAllProcesses()`.
6. Send every request through the move. Add this function to your Worker:

   *src/index.tsts*



   ```ts
   async function sandboxFor(namespace: DurableObjectNamespace<SandboxV1>, name: string) {
   	const sandbox = namespace.getByName(name);
   	await sandbox.moveFrom0x(name);
   	return sandbox;
   }
   ```

   Replace each call to `getSandbox()` for the 0.12 namespace with the call for your configuration:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   Use `ctx`, the third argument of your Worker's `fetch()` handler:

   ```ts
   const sandbox = await sandboxFor(ctx.exports.SandboxV1, name);
   ```

   Wrangler

   ```ts
   const sandbox = await sandboxFor(env.SandboxV1, name);
   ```

   New sandboxes start on the 1.0 class, because no 0.12 container runs for their names.

   Pass the name that 0.12 used. If your Worker passed `normalizeId: true` to `getSandbox()`, lowercase the name before you call `sandboxFor()`, so that both classes use the 0.12 Durable Object of the sandbox.
7. Generate types, and deploy:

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

   The deploy reports no changes to the 0.12 container application. Running 0.12 containers keep their files and processes.

## Check the move

Send a request for a sandbox whose 0.12 container runs and has files in `/workspace`. The first request copies the files and returns a result from the 1.0 container. A second request for the same name skips the copy and returns faster. Send a request for a new name, which starts only a 1.0 container.

## Delete the 0.12 class

1. Move the remaining sandboxes. Your Worker cannot list Durable Objects, so use the records of your application to send one request for each sandbox that has not moved.
2. Remove the 0.12 code. Delete the 0.12 class, `STORAGE_0X`, the `sandbox-0x` import, and the `moving` field, `moveFrom0x()`, and `copyFrom0x()` from the 1.0 class. Replace `sandboxFor()` with `env.SandboxV1.getByName(name)` for Wrangler or `ctx.exports.SandboxV1.getByName(name)` for `cf`. Also remove the 0.12 exports, variables, and secrets that you kept, such as `ContainerProxy`, `SANDBOX_TRANSPORT`, and `R2_ACCESS_KEY_ID`.
3. Remove the `Sandbox` container (and its binding, if using Wrangler) from your Worker configuration, and mark the `Sandbox` class as deleted:

   Caution

   Deleting the class deletes its Durable Objects and their storage, including any 0.12 backup handles. You cannot undo it. With `migrations`, Wrangler refuses a rollback past this deploy. With `exports`, a rollback deploys, and every call to the old class fails with `Durable Object Namespace was deleted`.

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { defineConfig, defineContainer, exports } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   const sandboxV1 = defineContainer({
   	name: "my-worker-sandbox-v1",
   	schedulingPolicy: "durable-object",
   	images: {
   		sandbox: {
   			dockerfile: "./Dockerfile.v1",
   		},
   	},
   });

   export default defineConfig({
   	worker: {
   		name: "my-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-08",
   		compatibilityFlags: ["nodejs_compat"],
   		exports: {
   			Sandbox: exports.durableObject({ state: "deleted" }),
   			SandboxV1: exports.durableObject({
   				storage: "sqlite",
   				container: sandboxV1,
   			}),
   		},
   	},
   	containers: [sandboxV1],
   });
   ```

   Wrangler

   ```jsonc
   {
   	"migrations": [
   		{ "new_sqlite_classes": ["Sandbox"], "tag": "v1" },
   		{ "new_sqlite_classes": ["SandboxV1"], "tag": "v2" },
   		{ "deleted_classes": ["Sandbox"], "tag": "v3" },
   	],
   }
   ```

   ```toml
   [[migrations]]
   new_sqlite_classes = [ "Sandbox" ]
   tag = "v1"

   [[migrations]]
   new_sqlite_classes = [ "SandboxV1" ]
   tag = "v2"

   [[migrations]]
   deleted_classes = [ "Sandbox" ]
   tag = "v3"
   ```

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   `exports.durableObject({ state: "deleted" })` records the deletion tombstone in `cloudflare.config.ts`.

   Wrangler

   If your Worker uses `exports` in the Wrangler configuration, mark the class as deleted instead:

   *wrangler.jsoncjsonc*



   ```jsonc
   {
   	"exports": {
   		"Sandbox": { "type": "durable-object", "state": "deleted" },
   		"SandboxV1": { "type": "durable-object", "storage": "sqlite" },
   	},
   }
   ```

4. Remove the alias, generate types, and deploy:npmyarnpnpmbun

   ```
   npm uninstall sandbox-0x
   ```

   ```
   yarn remove sandbox-0x
   ```

   ```
   pnpm remove sandbox-0x
   ```

   ```
   bun remove sandbox-0x
   ```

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

5. Deleting the class does not delete its container application. List the applications to find it (for example, `my-worker-sandbox`):

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf containers applications list
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler containers list
   ```

   ```
   yarn wrangler containers list
   ```

   ```
   pnpm wrangler containers list
   ```

6. Delete the old application. Replace `<OLD_APPLICATION_ID>` with its ID from the list:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf containers applications delete <OLD_APPLICATION_ID>
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler containers delete <OLD_APPLICATION_ID>
   ```

   ```
   yarn wrangler containers delete <OLD_APPLICATION_ID>
   ```

   ```
   pnpm wrangler containers delete <OLD_APPLICATION_ID>
   ```

   The old application runs its containers, and bills for them, until you delete it.

## Related resources

- [Plan the move to Sandbox SDK 1.0](https://developers.cloudflare.com/sandbox/sdk/migrate/plan-the-move/)
- [Replace the Sandbox class](https://developers.cloudflare.com/sandbox/sdk/migrate/replace-the-sandbox-class/)
- [Durable Objects migrations](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/)
- [Durable Object Container API](https://developers.cloudflare.com/containers/api/durable-object-container/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/#page","headline":"Move sandboxes side by side","description":"Run a Sandbox SDK 1.0 class next to the 0.12 class in one Worker, move each sandbox with its files, and delete the 0.12 class when none remain.","url":"https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/og.png?v=3df9cb914e5d6b93","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
