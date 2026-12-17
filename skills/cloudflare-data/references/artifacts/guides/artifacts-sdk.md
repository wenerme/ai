---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Build repository browsers, file viewers, and diff UIs on top of Artifacts with @cloudflare/artifacts and the Kumo Artifacts component.
title: Artifacts SDK
image: https://developers.cloudflare.com/artifacts/guides/artifacts-sdk/og.png?v=ed2da8967375d9c8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# Artifacts SDK

Use [`@cloudflare/artifacts` ↗︎](https://www.npmjs.com/package/@cloudflare/artifacts) and the drop-in Kumo [`Artifacts` ↗︎](https://kumo-ui.com/blocks/artifacts/) component to add repository lists, file browsers, commit logs, and diff views to your web app.

To try the SDK and component live in your browser, open the interactive demo at [artifacts.cloudflare.app ↗︎](https://artifacts.cloudflare.app/).

![The Kumo Artifacts component displaying a repository file tree, branch selector, and syntax-highlighted TypeScript file](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=2560,height=1400,format=webp/_astro/artifacts-ui-component.D1q7qTEz.png)

## Prerequisites

- Node.js 20 or later (or any runtime with `fetch` and Web Streams).
- React 18 or 19 if you use `@cloudflare/artifacts/react` or the Kumo `Artifacts` component.
- A Worker with an [Artifacts binding](https://developers.cloudflare.com/artifacts/api/workers-binding/), or a [Cloudflare API token](https://developers.cloudflare.com/artifacts/guides/authentication/) with **Artifacts** > **Read** (and **Edit** for writes).

## Quick install

Install the SDK:

npmyarnpnpmbun

```
npm i @cloudflare/artifacts
```

```
yarn add @cloudflare/artifacts
```

```
pnpm add @cloudflare/artifacts
```

```
bun add @cloudflare/artifacts
```

Add the drop-in Kumo `Artifacts` component to your React project:

npmyarnpnpm

```
npx @cloudflare/kumo add Artifacts
```

```
yarn dlx @cloudflare/kumo add Artifacts
```

```
pnpx @cloudflare/kumo add Artifacts
```

## 1. Proxy Artifacts from a Worker

Browsers cannot hold Cloudflare API tokens or access Workers bindings directly. Serve the SDK's server handler from a Worker so credentials stay on the server and every request passes your app's authorization check.

First, add an Artifacts binding to your Worker configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "artifacts-ui",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-17",
  	env: {
  		ARTIFACTS: bindings.artifacts({
  			namespace: "my-namespace",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "artifacts-ui",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-17",
  "artifacts": [
    {
      "binding": "ARTIFACTS",
      "namespace": "my-namespace"
    }
  ]
}
```

```toml
name = "artifacts-ui"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-17"

[[artifacts]]
binding = "ARTIFACTS"
namespace = "my-namespace"
```

### Read-only proxy

For a read-only repository viewer behind Cloudflare Access or your app's session middleware, mount `handleArtifacts` from `@cloudflare/artifacts/server`. It accepts only `GET` and `HEAD` requests and rejects writes and token routes with `405`.

*src/index.jsjs*

```js
import { handleArtifacts } from "@cloudflare/artifacts/server";

async function isAuthorized(_request) {
	// Replace with real authentication (for example, verify your session cookie or a Cloudflare Access JWT signature, aud, iss, and expiry).
	return false;
}

export default {
	async fetch(request, env) {
		if (!(await isAuthorized(request))) {
			return new Response("Unauthorized", { status: 401 });
		}
		return handleArtifacts(request, {
			bindings: { "my-namespace": env.ARTIFACTS },
			basePath: "/api/artifacts",
		});
	},
};
```

*src/index.tsts*

```ts
import { handleArtifacts } from "@cloudflare/artifacts/server";
import type { ArtifactsWorkerBinding } from "@cloudflare/artifacts/server";

interface Env {
	ARTIFACTS: ArtifactsWorkerBinding;
}

async function isAuthorized(_request: Request): Promise<boolean> {
	// Replace with real authentication (for example, verify your session cookie or a Cloudflare Access JWT signature, aud, iss, and expiry).
	return false;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (!(await isAuthorized(request))) {
			return new Response("Unauthorized", { status: 401 });
		}
		return handleArtifacts(request, {
			bindings: { "my-namespace": env.ARTIFACTS },
			basePath: "/api/artifacts",
		});
	},
};
```

Caution

Always place `handleArtifacts` behind your own authentication check (such as Cloudflare Access or `authorize`). Without an access check, anyone who can reach `/api/artifacts` can read every repository in the configured bindings.

### Read and write proxy with per-route authorization

When your app also performs writes — such as creating or deleting repositories — use `createArtifactsHandler`. It requires an `authorize` rule for every route and method, and refuses anything not listed. The following example allows reading repositories and creating or deleting repos while keeping `tokens`, `fork`, `import`, and `from-template` turned off. Replace `false` with an authorization check to allow those routes too.

*src/index.jsjs*

```js
import { createArtifactsHandler } from "@cloudflare/artifacts/server";

const handlers = new WeakMap();

async function canRead(_request) {
	// Replace with real authentication (for example, verify your session cookie or a Cloudflare Access JWT signature, aud, iss, and expiry).
	return false;
}

async function canWrite(_request) {
	// Replace with an explicit write-permission check (for example, verify the user's role or write membership) rather than reusing canRead.
	return false;
}

export default {
	fetch(request, env) {
		let handler = handlers.get(env.ARTIFACTS);
		if (!handler) {
			handler = createArtifactsHandler({
				namespaces: { "my-namespace": env.ARTIFACTS },
				basePath: "/api/artifacts",
				authorize: {
					namespaces: false,
					namespace: false,
					tokens: false,
					fork: false,
					import: false,
					"from-template": false,
					repos: { GET: canRead, POST: canWrite },
					repo: { GET: canRead, DELETE: canWrite },
					log: { GET: canRead },
					refs: { GET: canRead },
					paths: { GET: canRead },
					commit: { GET: canRead },
					tree: { GET: canRead },
					blob: { GET: canRead },
					file: { GET: canRead },
					raw: { GET: canRead },
				},
			});
			handlers.set(env.ARTIFACTS, handler);
		}
		return handler(request);
	},
};
```

*src/index.tsts*

```ts
import { createArtifactsHandler } from "@cloudflare/artifacts/server";
import type { ArtifactsWorkerBinding } from "@cloudflare/artifacts/server";

interface Env {
	ARTIFACTS: ArtifactsWorkerBinding;
}

const handlers = new WeakMap<
	ArtifactsWorkerBinding,
	(request: Request) => Promise<Response>
>();

async function canRead(_request: Request): Promise<boolean> {
	// Replace with real authentication (for example, verify your session cookie or a Cloudflare Access JWT signature, aud, iss, and expiry).
	return false;
}

async function canWrite(_request: Request): Promise<boolean> {
	// Replace with an explicit write-permission check (for example, verify the user's role or write membership) rather than reusing canRead.
	return false;
}

export default {
	fetch(request: Request, env: Env): Promise<Response> {
		let handler = handlers.get(env.ARTIFACTS);
		if (!handler) {
			handler = createArtifactsHandler({
				namespaces: { "my-namespace": env.ARTIFACTS },
				basePath: "/api/artifacts",
				authorize: {
					namespaces: false,
					namespace: false,
					tokens: false,
					fork: false,
					import: false,
					"from-template": false,
					repos: { GET: canRead, POST: canWrite },
					repo: { GET: canRead, DELETE: canWrite },
					log: { GET: canRead },
					refs: { GET: canRead },
					paths: { GET: canRead },
					commit: { GET: canRead },
					tree: { GET: canRead },
					blob: { GET: canRead },
					file: { GET: canRead },
					raw: { GET: canRead },
				},
			});
			handlers.set(env.ARTIFACTS, handler);
		}
		return handler(request);
	},
};
```

If your server runs outside Workers (for example, in Node.js) or needs access across multiple namespaces without bindings, pass `{ accountId, apiToken }` in place of `namespaces`.

## 2. Render the drop-in Kumo Artifacts component

The Kumo `Artifacts` block provides a complete repository browser with built-in views for repository lists, folder trees, file and Markdown previews, branch and tag switching, commit history, and commit or branch diffs.

1. Add the component source to your project:npmyarnpnpm

   ```
   npx @cloudflare/kumo add Artifacts
   ```

   ```
   yarn dlx @cloudflare/kumo add Artifacts
   ```

   ```
   pnpx @cloudflare/kumo add Artifacts
   ```

2. Wrap your app in `ArtifactsProvider` and pass `useArtifactsLoaders()` into `<Artifacts />`:

   *src/App.tsxtsx*



   ```tsx
   import {
   	ArtifactsProvider,
   	useArtifactsLoaders,
   } from "@cloudflare/artifacts/react";
   import { Artifacts } from "./components/kumo/artifacts/artifacts";

   function RepositoryBrowser() {
   	return <Artifacts {...useArtifactsLoaders()} />;
   }

   export function App({ user }: { user: { id: string } }) {
   	return (
   		<ArtifactsProvider
   			baseUrl="/api/artifacts"
   			namespace="my-namespace"
   			sessionKey={user.id}
   		>
   			<RepositoryBrowser />
   		</ArtifactsProvider>
   	);
   }
   ```

Pass `sessionKey={user.id}` whenever your app supports signing in as different users. Changing `sessionKey` clears the query cache, client object cache, and active session tokens so a new user never sees cached data from the previous session.

## 3. Build custom UIs with React hooks

To build your own interface instead of using the full Kumo block, use the hooks in `@cloudflare/artifacts/react`. Every hook renders inside `<ArtifactsProvider>` and accepts a single options object.

*src/RepoView.tsxtsx*

```tsx
import { createArtifactsClient } from "@cloudflare/artifacts";
import {
	ArtifactsProvider,
	useCommits,
	useFile,
	useRefs,
} from "@cloudflare/artifacts/react";

const client = createArtifactsClient({ baseUrl: "/api/artifacts" });

function RepoView({ repo }: { repo: string }) {
	const refs = useRefs({ repo });
	const log = useCommits({ repo, limit: 10 });
	const head = log.data?.items[0];
	const readme = useFile({
		repo,
		ref: head?.hash,
		path: "README.md",
		enabled: Boolean(head),
	});

	if (log.isLoading) return <p>Loading...</p>;
	if (log.error && !log.data) return <p>{log.error.message}</p>;

	return (
		<div>
			<h2>{refs.data?.defaultBranch}</h2>
			<ul>
				{log.data?.items.map((commit) => (
					<li key={commit.hash}>{commit.message.split("\n")[0]}</li>
				))}
			</ul>
			{log.data?.hasMore && (
				<button disabled={log.isFetching} onClick={log.loadOlder}>
					Load older
				</button>
			)}
			<pre>{readme.data?.file.contents}</pre>
		</div>
	);
}

export function App() {
	return (
		<ArtifactsProvider client={client} namespace="my-namespace">
			<RepoView repo="starter-repo" />
		</ArtifactsProvider>
	);
}
```

Key patterns to follow when using hooks:

- **Pin file reads to commit hashes**: Pass `head?.hash` instead of a branch name so immutable object reads stay cached.
- **Gate dependent queries with `enabled`**: Pass `enabled: false` while a required parameter (such as `head?.hash`) is not yet available. A missing required field while `enabled` is `true` returns a `400` error immediately.
- **Browse folders incrementally**: Use `useTree` to load one directory at a time as a user expands folders, or `useFilePaths` to fetch the complete path index in a single proxy request.
- **Show commit and branch diffs**: Use `useCommitDiff` for a single commit, `useCompareBranches` for pull-request style diffs from the merge base, or `useCompareCommits` to diff two exact commits.
- **Refresh after external pushes**: Call `useInvalidateArtifacts()` with `{ tags: [artifactsTags.repo(namespace, repo)] }` to refresh cached views after a `git push` or background job.
- **Pass code selections to agents**: Use `useCodeSelection` and `useAgentContextTray` to turn selected file line ranges into structured prompt context for coding agents.

## 4. Prototype locally with mock data

To build and test your UI without an Artifacts account or backend Worker, pass `createMockArtifactsTransport()` from `@cloudflare/artifacts/mock` to `createArtifactsClient`. The mock transport serves seeded repositories directly in memory.

```tsx
import { createArtifactsClient } from "@cloudflare/artifacts";
import { createMockArtifactsTransport } from "@cloudflare/artifacts/mock";
import { ArtifactsProvider } from "@cloudflare/artifacts/react";

const client = createArtifactsClient({
	transport: createMockArtifactsTransport(),
});

export function DemoApp({ children }: { children: React.ReactNode }) {
	return (
		<ArtifactsProvider client={client} namespace="acme-agents">
			{children}
		</ArtifactsProvider>
	);
}
```

When you are ready to test against real Git repositories locally, run your Worker against the [local Artifacts simulator](https://developers.cloudflare.com/artifacts/guides/local-development/), or start from the [`artifacts-starter` ↗︎](https://github.com/cloudflare/artifacts-sdk/tree/main/templates/artifacts-starter) template (a single Worker and Kumo app protected by Cloudflare Access).

## Package entry points

`@cloudflare/artifacts` ships six entry points so browser bundles stay small and server-only code stays on the server:

| Entry point | Purpose |
| --- | --- |
| `@cloudflare/artifacts` | Promise client (`createArtifactsClient`), read-only loaders (`createArtifactsLoaders`), browser-safe transports, diff and template helpers, TypeScript types. |
| `@cloudflare/artifacts/react` | `ArtifactsProvider`, `useArtifactsLoaders`, query and mutation hooks (`useRepos`, `useRefs`, `useCommits`, `useTree`, `useFile`, `useCompareBranches`, `useCreateRepo`), cache invalidation, and agent context hooks. |
| `@cloudflare/artifacts/server` | Server-only proxy handlers (`handleArtifacts`, `createArtifactsHandler`), Workers binding transport (`createBindingTransport`), and Cloudflare REST API transport (`createCloudflareTransport`). |
| `@cloudflare/artifacts/store` | Framework-free query cache (`createArtifactsStore`) and query/mutation definitions for Vue, Solid, Svelte, plain TypeScript, or TanStack Query. |
| `@cloudflare/artifacts/effect` | Effect v4 services and layers (`ArtifactsService`, `makeArtifactsLayer`, `makeTransportLayer`). |
| `@cloudflare/artifacts/mock` | In-memory mock transport (`createMockArtifactsTransport`) for tests, Storybook, and local demos. |

## Next steps

### [Interactive demo](https://artifacts.cloudflare.app/)

Explore the Artifacts SDK and Kumo components live in your browser.

### [Kumo Artifacts component docs](https://kumo-ui.com/blocks/artifacts/)

Review props, customization options, and examples for the Kumo Artifacts block.

### [Artifacts SDK on GitHub](https://github.com/cloudflare/artifacts-sdk)

Browse full guides, the Effect client, non-React store adapters, and starter templates.

### [Workers binding reference](https://developers.cloudflare.com/artifacts/api/workers-binding/)

Inspect the Workers binding methods that power the SDK, including listRefs() and path-based readTree().

### [REST API (browser content routes)](https://developers.cloudflare.com/artifacts/api/rest-api/#browser-and-cors-access)

Read repository refs, trees, commits, and files directly over CORS-enabled HTTP with repo-scoped tokens.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/guides/artifacts-sdk/#page","headline":"Artifacts SDK","description":"Build repository browsers, file viewers, and diff UIs on top of Artifacts with @cloudflare/artifacts and the Kumo Artifacts component.","url":"https://developers.cloudflare.com/artifacts/guides/artifacts-sdk/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/guides/artifacts-sdk/og.png?v=ed2da8967375d9c8","dateModified":"2026-12-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
