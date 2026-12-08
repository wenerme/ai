---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create an Artifacts repo from a Worker.
title: Workers
image: https://developers.cloudflare.com/artifacts/get-started/workers/og.png?v=880a8c41de9190da
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# Workers

Create an Artifacts repo from a Worker and use a standard Git client to push and pull content.

By the end of this guide, you will create a Worker, bind it to Artifacts, create a repo through the Workers binding, push a commit, and clone the same repo back with a standard Git client.

Start by reading [Namespaces](https://developers.cloudflare.com/artifacts/concepts/namespaces/), then choose the namespace name you will use. This guide uses `default` in the examples.

## Set up with your coding agent

Copy this prompt into your coding agent to set up your first Artifacts repository and start pushing code to it.

![](https://developers.cloudflare.com/icons/agents/claude/light.svg)![](https://developers.cloudflare.com/icons/agents/claude/dark.svg)![](https://developers.cloudflare.com/icons/agents/codex/light.svg)![](https://developers.cloudflare.com/icons/agents/codex/dark.svg)![](https://developers.cloudflare.com/icons/agents/cursor/light.svg)![](https://developers.cloudflare.com/icons/agents/cursor/dark.svg)![](https://developers.cloudflare.com/icons/agents/opencode/light.svg)![](https://developers.cloudflare.com/icons/agents/opencode/dark.svg)Copy promptPrompt copied!

To set up Artifacts manually, complete the following steps.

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

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

You also need the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) installed. You do not need Cloudflare credentials to develop with Artifacts locally. Authenticate `cf` with `cf auth login` or set `CLOUDFLARE_API_TOKEN` before you deploy or use a remote binding. For details, refer to [Sign in](https://developers.cloudflare.com/cf/get-started/#sign-in) and [Use cf in CI](https://developers.cloudflare.com/cf/ci/).

Wrangler

You also need Wrangler installed. You do not need Cloudflare credentials to develop with Artifacts locally. Authenticate Wrangler before you deploy or use a remote binding. For local OAuth authentication or CI setup, refer to [`wrangler login`](https://developers.cloudflare.com/workers/wrangler/commands/general/#login) and [Running Wrangler in CI/CD](https://developers.cloudflare.com/workers/ci-cd/).

In addition, make sure you have:

- Access to Artifacts on the [Workers Paid plan](https://developers.cloudflare.com/artifacts/platform/pricing/) for the deployment step.
- A namespace name, for example `default`.
- Git 2.32 or newer installed on your development machine and available on `PATH`. The local simulator checks the Git version at startup.
- `jq`, if you want to extract response fields automatically.

## 1. Create a Worker project

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

1. Create a new Worker project with `cf init`:

   ```sh
   cf init artifacts-worker
   ```

2. Move into the project directory:

   ```sh
   cd artifacts-worker
   ```

Wrangler

1. Create a new Worker project with C3:npmyarnpnpm

   ```
   npm create cloudflare@latest -- artifacts-worker
   ```

   ```
   yarn create cloudflare artifacts-worker
   ```

   ```
   pnpm create cloudflare@latest artifacts-worker
   ```

   For setup, select the following options:
   - For *What would you like to start with?*, choose `Hello World example`.
   - For *Which template would you like to use?*, choose `Worker only`.
   - For *Which language do you want to use?*, choose `TypeScript`.
   - For *Do you want to use git for version control?*, choose `Yes`.
   - For *Do you want to add an AGENTS.md file to help AI coding tools understand Cloudflare APIs?*, choose `Yes`.
   - For *Do you want to deploy your application?*, choose `No` (we will be making some changes before deploying).
2. Move into the project directory:

   ```sh
   cd artifacts-worker
   ```

## 2. Add the Artifacts binding

Open your Worker configuration file and add the Artifacts binding:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "artifacts-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	env: {
  		ARTIFACTS: bindings.artifacts({
  			namespace: "default",
  			// To use deployed Artifacts during local development, set dev: { remote: true }.
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "artifacts-worker",
  "main": "src/index.ts",
  "upload_source_maps": true,
  // Set this to today's date
  "compatibility_date": "2026-12-08",
  "artifacts": [
    {
      "binding": "ARTIFACTS",
      "namespace": "default"
    }
  ]
}
```

```toml
name = "artifacts-worker"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-08"

[[artifacts]]
binding = "ARTIFACTS"
namespace = "default"
# To use deployed Artifacts during local development, set remote = true.
```

This exposes Artifacts as `env.ARTIFACTS` inside your Worker. During local development, omitting `remote` (or `dev.remote` in `cloudflare.config.ts`) uses local storage. Set `remote = true` (or `dev: { remote: true }`) only if you want to use deployed Artifacts. Local and deployed repos do not synchronize. For prerequisites, persistence, and migration from implicit remote bindings, refer to [Local development](https://developers.cloudflare.com/artifacts/guides/local-development/).

If you are using TypeScript, regenerate your local binding types:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf workers types
```

Wrangler

npmyarnpnpm

```
npx wrangler types
```

```
yarn wrangler types
```

```
pnpm wrangler types
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf` adds an `Artifacts` type to your generated `.cloudflare/types/index.d.ts` file. In a `cf init` project, the Cloudflare Vite plugin also updates this file during `cf dev` and `cf build`.

Wrangler

Wrangler adds an `Artifacts` type to your generated `worker-configuration.d.ts` file.

## 3. Write your Worker

Replace `src/index.ts` with the following code:

*src/index.jsjs*

```js
export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (request.method === "POST" && url.pathname === "/repos") {
			// Read the repo name from the request body so the route is reusable.
			const body = await request.json().catch(() => ({}));

			const repoName = body.name ?? "starter-repo";

			// Create the repo and return the remote URL plus initial write token.
			const created = await env.ARTIFACTS.create(repoName);

			return Response.json({
				name: created.name,
				remote: created.remote,
				token: created.token,
			});
		}

		return new Response("Use POST /repos to create an Artifacts repo.", {
			status: 405,
			headers: { Allow: "POST" },
		});
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(request, env): Promise<Response> {
		const url = new URL(request.url);

		if (request.method === "POST" && url.pathname === "/repos") {
			// Read the repo name from the request body so the route is reusable.
			const body = (await request.json().catch(() => ({}))) as {
				name?: string;
			};

			const repoName = body.name ?? "starter-repo";

			// Create the repo and return the remote URL plus initial write token.
			const created = await env.ARTIFACTS.create(repoName);

			return Response.json({
				name: created.name,
				remote: created.remote,
				token: created.token,
			});
		}

		return new Response("Use POST /repos to create an Artifacts repo.", {
			status: 405,
			headers: { Allow: "POST" },
		});
	},
} satisfies ExportedHandler<Env>;
```

This Worker creates an Artifacts repo and returns the remote URL and token your Git client needs to push and pull.

Protect token-issuing routes

This example omits authentication so it can focus on the Artifacts flow. In production, authorize the caller before creating repos or returning write tokens.

For the demo, the Worker returns the initial write token. In production, mint short-lived read tokens for clone and pull flows, and mint write tokens only for operations that need push access.

## 4. Invoke your Worker to create a repo

Start local development:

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

Then, open a second terminal and send a request to your Worker to create a new Artifacts repo:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

The Vite dev server defaults to `http://localhost:5173`. If `cf dev` prints a different port, substitute that URL:

```bash
curl http://localhost:5173/repos \
  --header "Content-Type: application/json" \
  --data '{
    "name": "starter-repo"
  }'
```

```bash
RESPONSE=$(curl --silent http://localhost:5173/repos \
  --header "Content-Type: application/json" \
  --data '{"name":"starter-repo"}')

export ARTIFACTS_REMOTE=$(printf '%s' "$RESPONSE" | jq -r '.remote')
export ARTIFACTS_TOKEN=$(printf '%s' "$RESPONSE" | jq -r '.token')
```

Wrangler

```bash
curl http://localhost:8787/repos \
  --header "Content-Type: application/json" \
  --data '{
    "name": "starter-repo"
  }'
```

```bash
RESPONSE=$(curl --silent http://localhost:8787/repos \
  --header "Content-Type: application/json" \
  --data '{"name":"starter-repo"}')

export ARTIFACTS_REMOTE=$(printf '%s' "$RESPONSE" | jq -r '.remote')
export ARTIFACTS_TOKEN=$(printf '%s' "$RESPONSE" | jq -r '.token')
```

Your Worker calls `env.ARTIFACTS.create()` and returns three values you need for Git operations:

```json
{
	"name": "starter-repo",
	"remote": "http://127.0.0.1:<PORT>/git/default/starter-repo.git",
	"token": "<REPO_TOKEN>"
}
```

- `name`: the repo name. Must be unique within the namespace.
- `remote`: the local Git URL. Use the returned port rather than copying the placeholder. A deployed Worker instead returns an HTTPS URL for your account.
- `token`: a repo-scoped credential for Git operations. Keep its full value private.

If you used the **Manual** command, copy the `remote` and `token` values into local shell variables:

```sh
export ARTIFACTS_REMOTE="<PASTE_REMOTE_FROM_RESPONSE>"
read -rs ARTIFACTS_TOKEN # Paste the token without saving it in your shell history.
printf '\n'
```

## 5. Push your first commit with git

In the previous step, your Worker created an empty Artifacts repo. Now you will create a local Git repo, add a file, and push it to Artifacts — the same way you would push to any Git remote.

```sh
mkdir artifacts-demo
cd artifacts-demo
git init -b main
printf '# Artifacts demo\n' > README.md
git add README.md
git commit -m "Initial commit"
git remote add origin "$ARTIFACTS_REMOTE"
git -c http.extraHeader="Authorization: Bearer $ARTIFACTS_TOKEN" push -u origin main
```

The `-c http.extraHeader` flag passes the token as a request header, which keeps it out of your Git config and shell history.

For other authentication options, refer to [Git protocol](https://developers.cloudflare.com/artifacts/api/git-protocol/).

## 6. Pull the repo with a regular Git client

Clone the same repo into a second directory:

```sh
cd ..
git -c http.extraHeader="Authorization: Bearer $ARTIFACTS_TOKEN" clone "$ARTIFACTS_REMOTE" artifacts-clone
git -C artifacts-clone log --oneline -1
```

You should see the commit you pushed in the previous step.

The local Git port is saved with your local state and reused after a dev-server restart. If it changes because another process took it, use the new `remote` URL returned by your Worker.

## 7. Deploy your Worker

Switch back to your Worker project directory:

```sh
cd artifacts-worker
```

Deploy the Worker so you can create repos without running a local dev server:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy
```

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

The CLI prints your `workers.dev` URL. Use the same `curl` request against that URL to create additional repos from production.

## Next steps

### [Local development](https://developers.cloudflare.com/artifacts/guides/local-development/)

Configure local Artifacts, persistence, Git, and explicit remote opt-in.

### [Workers binding reference](https://developers.cloudflare.com/artifacts/api/workers-binding/)

Review the binding surface, return types, and method-by-method examples.

### [Best practices](https://developers.cloudflare.com/artifacts/concepts/best-practices/)

Use repo isolation, least-privilege tokens, and namespace separation effectively.

### [Git protocol](https://developers.cloudflare.com/artifacts/api/git-protocol/)

Use standard git-over-HTTPS remotes with either URL-based auth or \`http.extraHeader\`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/get-started/workers/#page","headline":"Workers","description":"Create an Artifacts repo from a Worker.","url":"https://developers.cloudflare.com/artifacts/get-started/workers/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/get-started/workers/og.png?v=880a8c41de9190da","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
