---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Choose how to switch live Sandbox SDK 0.12 sandboxes to 1.0, prepare your code for the deploy that cannot be undone, and remove what 0.12 leaves behind.
title: Plan the move to Sandbox SDK 1.0
image: https://developers.cloudflare.com/sandbox/sdk/migrate/plan-the-move/og.png?v=3758c9f5660c5104
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Plan the move to Sandbox SDK 1.0

This page compares the two ways to move sandboxes from Sandbox SDK 0.12 to 1.0, and then moves every sandbox in one deploy. You cannot undo the deploy that switches your sandboxes to 1.0.

## Before you start

- Your application runs `@cloudflare/sandbox` 0.12.14.
- Your 1.0 class is written. For the class, refer to [Replace the Sandbox class](https://developers.cloudflare.com/sandbox/sdk/migrate/replace-the-sandbox-class/).
- You have a staging copy of the Worker with its own configuration file. Set a different Worker `name` and a different `name` for each container in that file (with Wrangler, the `--name` option of `wrangler deploy` does not rename container applications).

## Choose a path

You can move in one of two ways:

| Path | What happens | Suits |
| --- | --- | --- |
| In place | One deploy moves every sandbox to 1.0. Commands that run in 0.12 containers end, and files in those containers do not carry over. | Sandboxes that are short-lived or cheap to create again |
| [Side by side](https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/) | A 1.0 class runs next to the 0.12 class in the same Worker. Your code moves each sandbox, and you delete the 0.12 class when none remain. | Long-lived sandboxes that users return to |

Neither path can split traffic with a gradual deployment. Cloudflare rejects a deployment that mixes the two versions with this error:

```txt
All Worker Versions in a multi-version deployment must declare identical Durable Object-managed Container applications.
```

Rehearse your path on the staging Worker, with sandboxes running in it, before you follow it in production. The rest of this page moves in place. For the other path, refer to [Move sandboxes side by side](https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/).

## What the switch does to live sandboxes

The switch happens when the deploy that moves your class to `scheduling_policy: "durable_object"` goes live. Each part of a 0.12 sandbox changes as follows:

| Part | At the switch |
| --- | --- |
| Running containers | Keep running in the old container application. For a short time after the deploy, your Durable Object still reports `running` as `true`, and `exec()` and `getTcpPort()` reach the 0.12 container. After that, `running` is `false`, and your code starts a 1.0 container. |
| Files | Stay in the old containers. New containers start without them. |
| Running commands | End shortly after. A command that returns its result when it finishes fails with HTTP 500. Streamed output stops with HTTP 200 and no error. |
| WebSockets | Stop delivering data. Clients receive no close frame. |
| Pending alarms | Call your 1.0 `alarm()` handler once for each sandbox that was active. |
| `schedule()` callbacks | Never run. |
| 0.12 storage keys | Stay in Durable Object storage. The pages that move preview URLs, tunnels, and outbound rules read `portTokens`, `tunnels`, `tunnels:meta`, and `OUTBOUND_CONFIGURATION`. |

## Move every sandbox in one deploy

1. Make your `alarm()` handler check its own state before it acts. 0.12 keeps an alarm set while a container runs, and after the switch that alarm calls your handler. If the handler throws, the platform retries it with backoff. In this example, the handler returns unless its `nextCheckpoint` time has passed:

   *src/index.tsts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	async alarm(): Promise<void> {
   		// A 0.12 alarm can call this handler once after the switch.
   		const due = await this.ctx.storage.get<number>("nextCheckpoint");

   		if (due === undefined || due > Date.now()) {
   			return;
   		}

   		await this.checkpoint();
   	}
   }
   ```

   If your class has no `alarm()` handler, each pending alarm fails once with an internal error in your logs and then clears.
2. Replace `schedule()` calls. 0.12 stores scheduled callbacks in a table that 1.0 does not read. Set the next run with `this.ctx.storage.setAlarm()` from your class, and do the work in `alarm()`. A Durable Object has one alarm, so this is the handler from step 1. To replace several schedules, store the time of each, set the alarm to the earliest, and run every task that is due in `alarm()`. For more information, refer to [Alarms](https://developers.cloudflare.com/durable-objects/api/alarms/).
3. Prepare clients for sockets that go silent. Open terminals and preview WebSockets stop receiving data at the switch, and the browser does not see them close. Have your client reconnect when a socket receives nothing for a set time, or tell users to reload after the deploy.
4. Save the files that users need. Once a 0.12 container stops, its files are gone, and the short time after the deploy when 1.0 code still reaches it is no way to copy them. Before you deploy, save the files with 0.12 `createBackup()`. After the switch, restore them as [Move backups](https://developers.cloudflare.com/sandbox/sdk/migrate/backups/#convert-backups-that-012-created) describes.
5. Rehearse on the staging Worker first. With sandboxes running there and a client connected, follow step 6 using your staging configuration. Check that requests from your application work after the switch.
6. Deploy when no long-running commands are active.

   Caution

   You cannot undo this deploy. After it, rolling back to a 0.12 version either fails or deploys 0.12 code that cannot start containers. If something breaks, fix it and deploy again.

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   Deploy the Worker and create the new container application:

   ```sh
   cf deploy
   ```

   Wrangler

   If your Wrangler configuration declares the sandbox class in `exports`, deploy directly:npmyarnpnpm

   ```
   npx wrangler deploy
   ```

   ```
   yarn wrangler deploy
   ```

   ```
   pnpm wrangler deploy
   ```

   Otherwise, upload the 1.0 version first so Wrangler builds the 1.0 image and creates the new container application without changing traffic, then deploy that version at 100% (replacing `<VERSION_ID>` with the ID printed by the upload):npmyarnpnpm

   ```
   npx wrangler versions upload
   ```

   ```
   yarn wrangler versions upload
   ```

   ```
   pnpm wrangler versions upload
   ```

   npmyarnpnpm

   ```
   npx wrangler versions deploy <VERSION_ID>@100% -y
   ```

   ```
   yarn wrangler versions deploy <VERSION_ID>@100% -y
   ```

   ```
   pnpm wrangler versions deploy <VERSION_ID>@100% -y
   ```

## Check the move

Send requests from your application to a sandbox, such as a command and a file read. Each Durable Object starts a 1.0 container on its first request once `running` is `false`. For a short time after the deploy, a request can still reach the 0.12 container, where a command runs in the 0.12 image. Wait a few minutes after the deploy before you check. List the container applications in your account:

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

The list shows the new application with the `name` you set. The old application is still there (for example, `my-worker-sandbox`).

## Clean up

Delete the old container application. Replace `<OLD_APPLICATION_ID>` with its ID from the list:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf containers applications delete <OLD_APPLICATION_ID>
```

Wrangler

npmyarnpnpm

```
npx wrangler containers delete <OLD_APPLICATION_ID>
```

```
yarn wrangler containers delete <OLD_APPLICATION_ID>
```

```
pnpm wrangler containers delete <OLD_APPLICATION_ID>
```

The old application runs its containers, and bills for them, until you delete it. Deleting it stops the containers that 0.12 started and deletes their files. Durable Objects and their storage stay.

The keys that 0.12 wrote stay in the storage of each Durable Object. Keep `portTokens`, `tunnels`, `tunnels:meta`, and `OUTBOUND_CONFIGURATION` while your class reads them, as the pages that move preview URLs, tunnels, and outbound rules do. If you delete other keys, name each key in a `delete()` call. Do not call `deleteAll()`, which also deletes your own keys and any 0.12 backup handles that you still need to convert.

## Related resources

- [Move sandboxes side by side](https://developers.cloudflare.com/sandbox/sdk/migrate/move-side-by-side/)
- [Replace the Sandbox class](https://developers.cloudflare.com/sandbox/sdk/migrate/replace-the-sandbox-class/)
- [Changes in Sandbox SDK 1.0](https://developers.cloudflare.com/sandbox/sdk/migrate/changes-in-1-0/)
- [Gradual deployments](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/migrate/plan-the-move/#page","headline":"Plan the move to Sandbox SDK 1.0","description":"Choose how to switch live Sandbox SDK 0.12 sandboxes to 1.0, prepare your code for the deploy that cannot be undone, and remove what 0.12 leaves behind.","url":"https://developers.cloudflare.com/sandbox/sdk/migrate/plan-the-move/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/migrate/plan-the-move/og.png?v=3758c9f5660c5104","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
