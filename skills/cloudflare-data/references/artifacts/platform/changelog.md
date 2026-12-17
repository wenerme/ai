---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review recent changes to Artifacts.
title: Changelog
image: https://developers.cloudflare.com/artifacts/platform/changelog/og.png?v=e190861fe23451a0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# Changelog

[Subscribe to RSS](https://developers.cloudflare.com/changelog/rss/artifacts.xml)

## 2026-12-17


**Introducing the Artifacts SDK**

You can now add repository browsers, file viewers, commit logs, and diffs to your app with the [`@cloudflare/artifacts` ↗︎](https://www.npmjs.com/package/@cloudflare/artifacts) SDK and the drop-in Kumo [`Artifacts` ↗︎](https://kumo-ui.com/blocks/artifacts/) React component. Try the components live at [artifacts.cloudflare.app ↗︎](https://artifacts.cloudflare.app/).

![The Kumo Artifacts component displaying a repository file tree, branch selector, and syntax-highlighted TypeScript file](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=2560,height=1400,format=webp/_astro/artifacts-ui-component.D1q7qTEz.png)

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

Add the Kumo component to your React app:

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

#### New read APIs and bindings

Artifacts now also supports:

- **`repo.listRefs()` and `GET /refs`** — List `HEAD`, branches, and tags with prefix filtering, cursor pagination, and `peeledHash` for annotated tags.
- **Path-based `repo.readTree(opts?)` and `GET /tree`** — List directories by `ref` and `path` with optional recursion, file sizes, and cursor pagination. `readTree(hash)` also resolves commit hashes to their root tree.
- **CORS-enabled [browser `/content` routes](https://developers.cloudflare.com/artifacts/api/rest-api/#browser-and-cors-access)** — Read refs, commit history, trees, blobs, and raw files directly from browsers over `/content/:namespace/:repo/*` using repo-scoped Bearer tokens.

Get started with the [Artifacts SDK guide](https://developers.cloudflare.com/artifacts/guides/artifacts-sdk/), explore the [live demo ↗︎](https://artifacts.cloudflare.app/), or review the [Workers binding](https://developers.cloudflare.com/artifacts/api/workers-binding/) and [REST API](https://developers.cloudflare.com/artifacts/api/rest-api/) docs.

## 2026-12-10


**Artifacts is now generally available and on the Workers Free tier**

[Cloudflare Artifacts](https://developers.cloudflare.com/artifacts/), Cloudflare's versioned storage that speaks Git, is now generally available (GA) to all Cloudflare customers — including those on the Workers Free plan.

#### Included on Workers Free

| Unit | Workers Free | Workers Paid |
| --- | --- | --- |
| Operations (1,000 operations) | 1,000 per day | First 10,000 per month + $0.15 per additional 1,000 operations |
| Storage | 100 MB total (up to 32 MB per repo) | First 1 GB per month + $0.50 per additional GB-mo |
| Repositories (coming soon) | Up to 1,000 repositories | First 100,000 per month + $0.01 per additional repository |

#### What's new with Artifacts

- **Local development** — You can now develop and test [Artifacts locally](https://developers.cloudflare.com/artifacts/guides/local-development/). Create repos, import Git repositories over HTTPS, issue repo tokens, and clone or push with Git on your machine before deploying to Cloudflare's global network. Local development now also supports Git [event subscriptions](https://developers.cloudflare.com/artifacts/guides/event-subscriptions/) — including `cf.artifacts.repo.pushed`, `cf.artifacts.repo.cloned`, and `cf.artifacts.repo.fetched` — alongside repo lifecycle and token events.
- **Shallow fork** — Use the [shallow fork API](https://developers.cloudflare.com/artifacts/api/rest-api/#shallow-fork-a-repo) to copy a single commit's files into an empty target repository without bringing along earlier commit history, branches, or tags. Great for platforms that start projects from [template repos](https://developers.cloudflare.com/artifacts/guides/fork-from-templates/).

To learn more, read the [announcement blog post ↗︎](https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/), review [Artifacts pricing](https://developers.cloudflare.com/artifacts/platform/pricing/), or get started with the [Artifacts documentation](https://developers.cloudflare.com/artifacts/).

## 2026-12-08


**Fork a repo at one commit with shallow fork**

[Artifacts](https://developers.cloudflare.com/artifacts/) now supports [**shallow fork**](https://developers.cloudflare.com/artifacts/api/rest-api/#shallow-fork-a-repo), which copies the files of one commit into a new repo without any history.

This is great for [platforms that offer starter apps or templates](https://developers.cloudflare.com/artifacts/guides/fork-from-templates/) because it allows you to give every new customer a clean copy of a template at the exact version you choose.

The new repo starts with a single commit. Nothing else from the source is copied: no earlier commits, no other branches or tags, and no deleted files. The copy happens inside Artifacts, so you do not need to download a large repo and push it back in pieces.

For example, here is how to create a customer's repo from the latest version of a `storefront` template. First create an empty repo named `site-123`, then shallow fork the template commit into it:

```bash
curl --request POST "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces/customers/repos" \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--header "Content-Type: application/json" \
	--data '{ "name": "site-123" }'

curl --request POST "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces/customers/repos/site-123/shallow-fork" \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--header "Content-Type: application/json" \
	--data '{
	  "source": { "namespace": "templates", "name": "storefront" },
	  "commit": "9f2c1e7a4b8d3f6e0a1c5b9d2e7f4a8c3b6d1e0f"
	}'
```

## 2026-11-16


**Artifacts now supports local development**

You can now develop and test [Artifacts](https://developers.cloudflare.com/artifacts/) locally. Create repos, import Git repositories over HTTPS, issue repo tokens, and clone or push with Git on your machine before deploying to Cloudflare's global network. Local repos are separate from your deployed repos, so you can test changes without affecting production data.

Local repos also emit the same [Artifacts events](https://developers.cloudflare.com/artifacts/guides/event-subscriptions/) as production when a repo is created, imported, forked, or deleted, or when a repo token is created or revoked. This lets you test the Workflows that react to them before you deploy.

To use local repos when you run your Worker locally, add an Artifacts binding to your Wrangler configuration file:

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "artifacts-worker",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-17",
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
# Set this to today's date
compatibility_date = "2026-12-17"

[[artifacts]]
binding = "ARTIFACTS"
namespace = "default"
```

Run `npx wrangler dev`, then use the binding the same way you would in production:

```js
const created = await env.ARTIFACTS.create("starter-repo");

return Response.json({
	remote: created.remote,
	token: created.token,
});
```

```ts
const created = await env.ARTIFACTS.create("starter-repo");

return Response.json({
	remote: created.remote,
	token: created.token,
});
```

The returned `remote` points to your local dev session, so you can use it with a standard Git client to clone and push.

Local development requires the latest version of Wrangler and Git 2.32 or later on your `PATH`.

When you develop with `npx wrangler dev`, the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), or the [Workers Vitest integration](https://developers.cloudflare.com/workers/testing/vitest-integration/), Artifacts bindings use the local simulator by default. To use your deployed repos instead, set `remote = true` on the binding.

To learn more, refer to [Local development](https://developers.cloudflare.com/artifacts/guides/local-development/).

## 2026-10-01


**Artifacts is now in open beta**

[Artifacts](https://developers.cloudflare.com/artifacts/), Cloudflare's versioned file system that speaks Git, is now in open beta. Artifacts is built for scale, so you can create a repository per project, user, session, or task.

With Artifacts, you can:

- **Deploy repositories to Workers** — Connect an Artifacts repository through [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/artifacts-integration/). Pushes to the production branch deploy the updated Worker, while other branches create or update [Worker Previews](https://developers.cloudflare.com/workers/previews/).
- **Programmatically manage repositories** — Use an [Artifacts binding](https://developers.cloudflare.com/artifacts/api/workers-binding/) from a Worker to create or fork repos, inspect files and commits, read files by path, and issue repo-scoped Git tokens.
- **React to repository changes** — [Subscribe to events](https://developers.cloudflare.com/artifacts/guides/event-subscriptions/) when a repository is created, imported, forked, deleted, pushed to, cloned, or fetched.
- **Control where repository data is stored** — Choose to [store and process](https://developers.cloudflare.com/artifacts/guides/data-localization/) your data in the US or EU.
- **Monitor repository usage** — View total operations, pulls, pushes, errors, and error rates in the Cloudflare dashboard or [via API for analytics](https://developers.cloudflare.com/artifacts/observability/metrics/).

Artifacts is available for customers on the Workers Paid plan. Cloudflare will begin [billing](https://developers.cloudflare.com/artifacts/platform/pricing/) for Artifacts on October 14, 2026.

#### Build the next GitHub on Cloudflare

We are hosting a competition to see who can build the next GitHub on Cloudflare using Workers and Artifacts.

[Apply today ↗︎](https://www.cloudflare.com/git-competition/) — submissions are open until October 14, 2026.

The first-place team will receive $25,000 in Cloudflare credits. The top three teams will be flown to San Francisco to present what they built at Cloudflare Connect.

Get started with the [Artifacts documentation](https://developers.cloudflare.com/artifacts/).

## 2026-09-29


**1 GB storage limit for new Artifacts repos**

Starting September 29, 2026, [Artifacts](https://developers.cloudflare.com/artifacts/) will enforce a **1 GB storage limit per repo** for repos created on or after that date.

Repos created before September 29, 2026, will retain their 10 GB storage limit.

For more information, refer to [Artifacts limits](https://developers.cloudflare.com/artifacts/platform/limits/).

## 2026-08-13


**Data localization support for Artifacts**

Artifacts now supports jurisdictions, allowing you to select the European Union or the United States as the only location where repo data is stored and processed.

Select a jurisdiction when you create a namespace. Every repo in that namespace automatically uses the selected jurisdiction.

```bash
curl --request POST \
  "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "namespace": "my-eu-namespace",
    "jurisdiction": "eu"
  }'
```

Jurisdictions cannot be changed after namespace creation. If you omit the jurisdiction, Artifacts creates an unrestricted namespace.

For supported jurisdictions and usage details, refer to [Data localization](https://developers.cloudflare.com/artifacts/guides/data-localization/).

## 2026-06-17


**Manage Artifacts from the Cloudflare dashboard**

You can now configure [Artifacts](https://developers.cloudflare.com/artifacts/concepts/how-artifacts-works/) namespaces, repos, and tokens directly from the Cloudflare dashboard.

Artifacts is Git-compatible storage that lets you store repos on Cloudflare and interact with them using standard Git workflows.

You can view and create [namespaces](https://developers.cloudflare.com/artifacts/concepts/namespaces/#use-namespaces-as-containers), which are top-level containers for repos:

![Artifacts namespaces dashboard showing namespace search and create namespace controls](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1804,height=598,format=webp/_astro/dashboard-namespaces.0BJelWZh.png)

You can view, create, fork, and search repos within a namespace:

![Artifacts repositories dashboard showing repo source, access, and created columns](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1874,height=592,format=webp/_astro/dashboard-repositories.M9P9JUL_.png)

You can open a repo to view its files and copy its Git remote URL.

![Artifacts repository overview showing files, commits, token management, and quick actions](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=2194,height=806,format=webp/_astro/dashboard-repo-overview.CSHxrCW2.png)

You can also provision tokens directly from the dashboard to scope Git access to a single repo, with read tokens for clone, fetch, and pull workflows, or write tokens when a client needs to push changes.

To get started, go to the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/) and select **Storage & databases** > **Artifacts**.

If you are enrolled in the Artifacts beta, you can use the dashboard to set up Artifacts. If you would like to join the beta, complete the [request form ↗︎](https://forms.gle/DwBoPRa3CWQ8ajFp7).

## 2026-05-18


**Manage Artifacts namespaces and repos with Wrangler CLI**

You can now manage [Artifacts](https://developers.cloudflare.com/artifacts/) namespaces, repos, and repo-scoped tokens directly from Wrangler CLI.

Available commands:

- `wrangler artifacts namespaces list` — List Artifacts namespaces in your account.
- `wrangler artifacts namespaces get` — Get metadata for a namespace.
- `wrangler artifacts repos create` — Create a repo in a namespace.
- `wrangler artifacts repos list` — List repos in a namespace.
- `wrangler artifacts repos get` — Get metadata for a repo.
- `wrangler artifacts repos delete` — Delete a repo.
- `wrangler artifacts repos issue-token` — Issue a repo-scoped token for Git access.

To get started, refer to the [Wrangler Artifacts commands documentation](https://developers.cloudflare.com/workers/wrangler/commands/artifacts/).

## 2026-04-16


**Artifacts now in beta: versioned filesystem with Git access**

[Artifacts](https://developers.cloudflare.com/artifacts/) is now in private beta. Artifacts is Git-compatible storage built for scale: create tens of millions of repos, fork from any remote, and hand off a URL to any Git client. It provides a versioned filesystem for storing and exchanging file trees across Workers, the REST API, and any Git client, running locally or within an agent.

You can [read the announcement blog ↗︎](https://blog.cloudflare.com/artifacts-git-for-agents-beta/) to learn more about what Artifacts does, how it works, and how to create repositories for your agents to use.

Artifacts has three API surfaces:

- Workers bindings (for creating and managing repositories)
- REST API (for creating and managing repos from any other compute platform)
- Git protocol (for interacting with repos)

As an example: you can use the Workers binding to create a repo and read back its remote URL:

```ts
# Create a thousand, a million or ten million repos: one for every agent, for every upstream branch, or every user.
const created = await env.PROD_ARTIFACTS.create("agent-007");
const remote = (await created.repo.info())?.remote;
```

Or, use the REST API to create a repo inside a namespace from your agent(s) running on any platform:

```bash
curl --request POST "https://artifacts.cloudflare.net/v1/api/namespaces/some-namespace/repos" --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" --header "Content-Type: application/json" --data '{"name":"agent-007"}'
```

Any Git client that speaks smart HTTP can use the returned remote URL:

```bash
# Agents know git.
# Every repository can act as a git repo, allowing agents to interact with Artifacts the way they know best: using the git CLI.
git clone https://x:${REPO_TOKEN}@artifacts.cloudflare.net/some-namespace/agent-007.git
```

To learn more, refer to [Get started](https://developers.cloudflare.com/artifacts/get-started/), [Workers binding](https://developers.cloudflare.com/artifacts/api/workers-binding/), and [Git protocol](https://developers.cloudflare.com/artifacts/api/git-protocol/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://developers.cloudflare.com/artifacts/platform/changelog/#page","headline":"Changelog","description":"Review recent changes to Artifacts.","url":"https://developers.cloudflare.com/artifacts/platform/changelog/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/platform/changelog/og.png?v=e190861fe23451a0","dateModified":"2026-04-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
