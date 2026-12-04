---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: How container instances update after a deploy, including step percentages, grace periods, and rollout modes.
title: Rollouts
image: https://developers.cloudflare.com/containers/configuration/rollouts/og.png?v=3d0c4ea5b7db40b1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Rollouts

Note

Rollouts apply to Container applications that use the [`default` scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/). Durable Object-managed Container instances do not participate in application-wide rollouts; application code selects their image when it calls `ctx.container.start()`.

## How rollouts work

A **rollout** applies a target container application configuration after you [deploy](https://developers.cloudflare.com/containers/guides/deploy/) a Worker that uses Containers. The target can change the image, instance type, limits, placement, or other container settings.

A **container instance** is one running copy of your container image on Cloudflare's network. It runs the process your image starts (`ENTRYPOINT`/`CMD` in the Dockerfile, or the base image default). When the target changes the image, the rollout replaces container instances with copies that run the target image. Rollouts do not change Durable Object storage.

When an existing container application's effective configuration changes, `cf deploy` or `wrangler deploy`:

1. Builds the image if the container configuration specifies a Dockerfile.
2. Uploads and activates the new Worker version, including Durable Object class code.
3. Pushes the built image if needed, or uses the configured registry image reference.
4. Starts a rollout to apply the target container configuration.

The Worker is active before the image push and rollout begin. These steps are not transactional, so the Worker can remain active if either step fails. Deploy success means the rollout started, not that every container instance has finished replacing. The first deploy creates the container application directly, and a deploy with no effective container changes starts no rollout.

When the image changes, new Worker code can still reach container instances on the previous image until the rollout finishes. Prefer Worker and image changes that work together during that window, or choose [immediate](#immediate) when you need the shortest mixed window the platform allows.

Field names and allowed values are listed under [Programmatic configuration (`cloudflare.config.ts`)](https://developers.cloudflare.com/cf/projects/cloudflare-config/#attach-a-container) and [Wrangler Containers configuration](https://developers.cloudflare.com/workers/wrangler/configuration/#containers).

## Defaults

| Setting | Default |
| --- | --- |
| `maxInstances` (`max_instances` in Wrangler) | `20` |
| `rollout.stepPercentage` (`rollout_step_percentage` in Wrangler) | `[10, 100]` when the instance limit is at least `2`. Otherwise, one `100` step. |
| `rollout.activeGracePeriod` (`rollout_active_grace_period` in Wrangler) | `0` seconds |
| Stop sequence when replacing a container instance | `SIGTERM` to the main process, then `SIGKILL` after 15 minutes if it has not exited |

## Gradual rollouts

If you do not configure rollout steps, `cf` and Wrangler request `[10, 100]` when the instance limit is at least `2`. If the limit is lower, the default is a single `100` step. The two-step plan works as follows:

1. Request a target of about 10% of container instances with the new configuration. The platform raises this percentage when necessary so the step represents at least one instance at the configured maximum instance count.
2. Target 100% of container instances with the new configuration.

Configure the steps with `rollout.stepPercentage` in `cloudflare.config.ts` or `rollout_step_percentage` in Wrangler. Override the default plan for one deploy with [`--containers-rollout`](#rollout-modes).

## How a container instance is replaced

When the rollout selects a container instance to update:

1. **Grace period (if configured).** If `rollout.activeGracePeriod` ( `rollout_active_grace_period` in Wrangler) is greater than `0`, container instances that only recently became connected to their [Durable Object](https://developers.cloudflare.com/durable-objects/) are skipped until they pass that window. Default `0` means no extra wait. Refer to [Rollout active grace period](#rollout-active-grace-period).
2. **Signal stop.** The platform sends `SIGTERM` to the main process in the container so it can stop accepting new work and finish in-flight work. Handle `SIGTERM` in your image if that process needs cleanup before exit.
3. **Drain.** The process has up to 15 minutes to exit after `SIGTERM`.
4. **Force stop if needed.** If the process is still running after 15 minutes, the platform sends `SIGKILL`.
5. **Start a new container instance** with the target image. Disk is [ephemeral](https://developers.cloudflare.com/containers/faq/#is-disk-persistent-what-happens-to-my-disk-when-my-container-sleeps) unless you store data outside the container filesystem.

Each selected container instance follows this sequence on its own schedule. The fleet does not restart in a single moment.

### Requests while a container instance starts

The new container instance must start its process. Startup often takes on the order of seconds, depending on image size and what runs at start. Refer to [cold starts](https://developers.cloudflare.com/containers/concepts/architecture/#starting-a-container).

A request that needs that container instance may wait until the container is ready, or fail if a client or Worker timeout is shorter than startup. Keep startup work fast, use port readiness checks if you configure them, and set timeouts with startup in mind.

## Rollout active grace period

`rollout.activeGracePeriod` (`rollout_active_grace_period` in Wrangler) applies only during a rollout, when the platform chooses which container instances to replace.

Containers are [backed by Durable Objects](https://developers.cloudflare.com/containers/concepts/architecture/#worker-to-durable-object). Each running container instance is associated with a Durable Object instance that starts it and sends it traffic. The grace period is how long that connection must already have been up before a rollout may shut the container down. It is not measured from deploy completion.

| Value | Effect |
| --- | --- |
| `0` (default) | No extra protection. Selected container instances may be replaced as soon as the rollout reaches them. |
| Greater than `0` (for example `300`) | Container instances connected to their Durable Object for less than this many seconds are left alone until they pass the window. |

Use a non-zero value when short sessions should finish before a rollout replaces the container. Container instances that have been connected longer can still be replaced once they pass the window.

`rollout.activeGracePeriod` (`rollout_active_grace_period`) applies in every rollout mode, including [immediate](#immediate).

## Rollout modes

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`--containers-rollout` applies to [`cf deploy`](https://developers.cloudflare.com/cf/projects/#deploy) only. It does not apply to `cf workers versions create`.

Wrangler

`--containers-rollout` applies to [`wrangler deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy) only. It does not apply to [`wrangler versions upload`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions).

| Mode | Flag | Container instances |
| --- | --- | --- |
| Gradual (default) | omit flag | Use configured rollout steps, which can contain one or multiple steps |
| Immediate | `--containers-rollout=immediate` | Target 100% of container instances in one step |
| None | `--containers-rollout=none` | Leave images and running container instances unchanged; deploy Worker code only |

### Immediate

Immediate sets the rollout plan to a single step that targets 100% of container instances. There is no intermediate percentage hold.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy --containers-rollout=immediate
```

Wrangler

npmyarnpnpm

```
npx wrangler deploy --containers-rollout=immediate
```

```
yarn wrangler deploy --containers-rollout=immediate
```

```
pnpm wrangler deploy --containers-rollout=immediate
```

Use immediate to shorten the time that old and new container instances serve traffic together. Keep the new Worker compatible with both image versions during the rollout.

Behavior:

- The CLI activates the new Worker version before it pushes the image or starts the rollout.
- The rollout then replaces container instances toward 100% using the same [replace sequence](#how-a-container-instance-is-replaced) as gradual mode, including grace period when configured.
- Replacements complete over wall-clock time. How long depends on how many container instances are running, how long each takes to stop and start, and any grace period.
- When the image changes, immediate minimizes but does not eliminate the period when the new Worker can reach instances on the previous image.
- Deploy success means the rollout started, not that replacements finished.

### None

None leaves images and running container instances unchanged and deploys Worker code only.

Use none when the deploy should not publish a new image or start a container instance rollout. Wrangler also skips building Dockerfile images with this flag. `cf deploy` still builds the project and needs Docker when the project uses a Dockerfile.

## Example configuration

An active grace period of 300 seconds (five minutes) and steps `[10, 100]`:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
  name: "my-container",
  image: { dockerfile: "./Dockerfile" },
  maxInstances: 10,
  rollout: {
  	activeGracePeriod: 300,
  	stepPercentage: [10, 100],
  },
});

export default defineConfig({
  worker: {
  	name: "my-container-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-04",
  	exports: {
  		MyContainer: exports.durableObject({
  			storage: "sqlite",
  			container: myContainer,
  		}),
  	},
  },
  containers: [myContainer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"max_instances": 10,
			"class_name": "MyContainer",
			"image": "./Dockerfile",
			"rollout_active_grace_period": 300,
			"rollout_step_percentage": [10, 100],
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
max_instances = 10
class_name = "MyContainer"
image = "./Dockerfile"
rollout_active_grace_period = 300
rollout_step_percentage = [ 10, 100 ]

[[durable_objects.bindings]]
name = "MY_CONTAINER"
class_name = "MyContainer"

[exports.MyContainer]
type = "durable-object"
storage = "sqlite"
```

## Related

- [Deploy Containers](https://developers.cloudflare.com/containers/guides/deploy/)
- [Lifecycle of a Container](https://developers.cloudflare.com/containers/concepts/architecture/)
- [Image management](https://developers.cloudflare.com/containers/guides/image-management/)
- [Configure Containers](https://developers.cloudflare.com/containers/configuration/wrangler/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/containers/configuration/rollouts/#page","headline":"Rollouts","description":"How container instances update after a deploy, including step percentages, grace periods, and rollout modes.","url":"https://developers.cloudflare.com/containers/configuration/rollouts/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/configuration/rollouts/og.png?v=3d0c4ea5b7db40b1","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
