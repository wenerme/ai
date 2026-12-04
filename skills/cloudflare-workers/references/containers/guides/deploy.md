---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Deploy from your machine or Workers Builds, including how images and container instances update.
title: Deploy Containers
image: https://developers.cloudflare.com/containers/guides/deploy/og.png?v=e911f81b77c0f8dc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Deploy Containers

## Deploy from your machine

1. If your container configuration points to a Dockerfile ( `dockerfile` in `cloudflare.config.ts`, or `image` / `dockerfile` in Wrangler), start [Docker ↗︎](https://www.docker.com/) or another Docker-compatible engine. Specify the Dockerfile itself, not its directory. If you use a registry image reference (Cloudflare Registry, Docker Hub, Amazon ECR, or Google Artifact Registry), you do not need Docker at deploy time. Refer to [Image management](https://developers.cloudflare.com/containers/guides/image-management/).
2. From your project directory, run:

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

3. Wait for the command to finish.

`cf deploy` and `wrangler deploy` build Dockerfile images before uploading the Worker. The remaining steps depend on the [scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/):

- **`default`:** The CLI activates the Worker, then pushes the image if needed and applies the container configuration. If you specify a registry image, the CLI uses that reference instead of building or pushing an image.
- **Durable Object-managed:** The CLI prepares named images before uploading the Worker. This can include pushing images and waiting for them to be ready. The CLI applies Container application settings after activating the Worker.

Deploys are not transactional. If a post-activation image push or container update fails, the new Worker can remain active.

For an existing container application using the `default` scheduling policy, deploy starts a rollout when the effective container configuration changes. The command does not wait for every container instance to be replaced, so new Worker code may briefly talk to containers that still run the previous image. The first deploy creates the container application directly, and a deploy with no effective container changes starts no rollout.

First deploy

The first deploy can take several minutes while Cloudflare provisions the image. The Worker URL may respond before container routes succeed.

For rollout flags and step configuration, refer to [Rollouts](https://developers.cloudflare.com/containers/configuration/rollouts/).

## Deploy with Workers Builds

[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) runs the build and deploy commands you configure for the Worker that is connected to your Git repository.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

| Git branch | Deploy command | Containers |
| --- | --- | --- |
| Production branch | `cf deploy` | Publishes the image when needed and applies Container application changes. Dockerfile builds can run in the Workers Builds environment. |
| Other branches (if [non-production branch builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) are enabled) | `cf workers versions create` | Uploads a Worker version without activating it or rolling out container instances. May publish named images for Durable Object-managed Containers. |

Wrangler

| Git branch | Default deploy command | Containers |
| --- | --- | --- |
| Production branch | `npx wrangler deploy` | Publishes the image when needed and rolls out container instances. Dockerfile builds can run in the Workers Builds environment. |
| Other branches (if [non-production branch builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) are enabled) | `npx wrangler versions upload` | Uploads a Worker version without activating it or rolling out container instances. May publish named images for Durable Object-managed Containers. |

### Production

1. In the Cloudflare dashboard, go to **Workers & Pages**, open the Worker you want to deploy, then go to **Settings** > **Builds**. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Set **Deploy command** to `cf deploy` (for `cloudflare.config.ts` projects) or `npx wrangler deploy` (for Wrangler projects), or to a package script that runs a full deploy.
3. Keep your `cloudflare.config.ts` or Wrangler config and Dockerfile or image reference under the Workers Builds [root directory](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).
4. Push to your [production branch](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/).
5. Confirm the build succeeds, then [check the deploy](#check-your-deploy).

To connect a repository, refer to [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

### Before production

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

- **`cf deploy`** builds and publishes container images (when needed) and applies Container application changes for the Worker you deploy.
- **`cf workers versions create`** uploads a new Worker version without activating it or rolling out container instances. It can still publish and prepare named images for Durable Object-managed Containers.
- **[Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) are not generated for Workers that implement [Durable Objects](https://developers.cloudflare.com/durable-objects/)**, and [Worker Previews](https://developers.cloudflare.com/cf/projects/#deploy-a-preview) do not support Durable Object-managed Containers.

| Goal | What to do |
| --- | --- |
| Change Worker and container together on your machine | [Local development](https://developers.cloudflare.com/containers/guides/local-dev/) with `cf dev` |
| Share a deployed environment with its own image and container instances | Connect a separate staging Worker to Workers Builds. Set the staging Worker name in your [`cloudflare.config.ts` mode](https://developers.cloudflare.com/cf/projects/#modes) and use a full deploy command such as `cf deploy --mode staging`. |
| Update production | Merge to the production branch (or run `cf deploy` locally) |

Caution

Do not run a full `cf deploy` for feature branches on a build connected to your production Worker. Workers Builds targets the connected Worker even if you pass `--mode staging`. Use local development or connect a separate staging Worker to Workers Builds.

Wrangler

- **`wrangler deploy`** publishes container images (when needed) and rolls out container instances for the Worker you deploy.
- **`wrangler versions upload`** (the default non-production branch deploy command in Workers Builds) uploads a new Worker version without activating it or rolling out container instances. It can still publish and prepare named images for Durable Object-managed Containers.
- **[Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) are not generated for Workers that implement [Durable Objects](https://developers.cloudflare.com/durable-objects/)**, which includes Containers Workers. A successful non-production Workers Builds run still creates a Worker version, but not a full-app Version URL.

| Goal | What to do |
| --- | --- |
| Change Worker and container together on your machine | [Local development](https://developers.cloudflare.com/containers/guides/local-dev/) with `wrangler dev` |
| Share a deployed environment with its own image and container instances | A [Wrangler environment](https://developers.cloudflare.com/workers/wrangler/environments/) or a separate Worker, each connected to Workers Builds with a full deploy command such as `npx wrangler deploy --env staging`. Refer to [Workers Builds and Wrangler environments](https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/#wrangler-environments). |
| Update production | Merge to the production branch (or run `wrangler deploy` locally) |

Caution

Do not set the Workers Builds **non-production branch deploy command** on your production Worker to `wrangler deploy` only to try a new image from a feature branch. That command deploys the same Worker that already serves production traffic, so it can roll the container instances users already hit. Use local development, or connect a separate staging Worker or Wrangler environment to Workers Builds instead.

## Check your deploy

After `cf deploy`, `wrangler deploy`, or a production Workers Builds deploy:

1. Confirm the new Worker deployment is active in the dashboard.
2. Send a request that must reach the container and confirm the behavior you expect.
3. Optionally list your applications and images from the CLI, or open the Containers dashboard:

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

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf containers images list
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler containers images list
   ```

   ```
   yarn wrangler containers images list
   ```

   ```
   pnpm wrangler containers images list
   ```

   [Go to **Containers** ↗](https://dash.cloudflare.com/?to=/:account/workers/containers)

For gradual steps, grace periods, and rollout modes, refer to [Rollouts](https://developers.cloudflare.com/containers/configuration/rollouts/).

## Troubleshooting

| Problem | What to do |
| --- | --- |
| Non-production Workers Builds run succeeds but you cannot fully preview the app | Use [local development](https://developers.cloudflare.com/containers/guides/local-dev/) or a staging Worker or environment with `cf deploy` or `wrangler deploy`. Refer to [Before production](#before-production). |
| Deploy or Workers Builds run succeeds but container instances look unchanged | A gradual rollout may still be running, or the command did not update containers (`cf workers versions create`, `wrangler versions upload`, or `--containers-rollout=none`). Refer to [Rollouts](https://developers.cloudflare.com/containers/configuration/rollouts/). |
| Deploy fails because Docker is missing | Start Docker, use Workers Builds, or switch to a [registry image](https://developers.cloudflare.com/containers/guides/image-management/#use-pre-built-container-images). For a Worker-only deploy, refer to [Docker requirements with rollout mode `none`](https://developers.cloudflare.com/containers/configuration/rollouts/#none). |
| First deploy: Worker works, container routes error | Wait several minutes for provisioning, then check logs. |

## Related

- [Rollouts](https://developers.cloudflare.com/containers/configuration/rollouts/)
- [Image management](https://developers.cloudflare.com/containers/guides/image-management/)
- [Local development](https://developers.cloudflare.com/containers/guides/local-dev/)
- [Develop, build, and deploy with `cf`](https://developers.cloudflare.com/cf/projects/)
- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
- [Wrangler environments](https://developers.cloudflare.com/workers/wrangler/environments/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/containers/guides/deploy/#page","headline":"Deploy Containers","description":"Deploy from your machine or Workers Builds, including how images and container instances update.","url":"https://developers.cloudflare.com/containers/guides/deploy/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/guides/deploy/og.png?v=e911f81b77c0f8dc","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
