---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Develop and test Cloudflare Workflows locally using the Cloudflare CLI (cf) or Wrangler.
title: Local Development
image: https://developers.cloudflare.com/workflows/build/local-development/og.png?v=168744ed4679b9f1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workflows/llms.txt
> Use this file to discover all available pages before exploring further.

# Local Development

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Workflows support local development using the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/). Local development runs an emulated version of Workflows compared to the one that Cloudflare runs globally.

Wrangler

Workflows support local development using [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/), the command-line interface for Workers. Wrangler runs an emulated version of Workflows compared to the one that Cloudflare runs globally.

## Prerequisites

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To develop locally with Workflows using `cf`, you need:

- [Install `cf`](https://developers.cloudflare.com/cf/get-started/) and meet its [requirements](https://developers.cloudflare.com/cf/get-started/#requirements).
- If you are new to Workflows or Cloudflare Workers, refer to the [Workflows Guide](https://developers.cloudflare.com/workflows/get-started/guide/) to create and deploy your first Workflow.

Wrangler

To develop locally with Workflows, you will need:

- [Wrangler v3.89.0 ↗︎](https://blog.cloudflare.com/wrangler3/) or later.
- A [Node.js version supported by Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/#install-wrangler).

  Use [Vite+ ( `vp env`) ↗︎](https://viteplus.dev/guide/env) to install and manage Node.js versions.
- If you are new to Workflows and/or Cloudflare Workers, refer to the [Workflows Guide](https://developers.cloudflare.com/workflows/get-started/guide/) to install `wrangler` and deploy their first Workflows.

## Start a local development session

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Open your terminal and run `cf dev` in your project directory to start a local development session:

```sh
cf dev
```

`cf dev` starts your project's local development server (Vite with the Cloudflare Vite plugin, or Wrangler) and prints its local URL (by default `http://localhost:5173/` in Vite projects, or `http://127.0.0.1:8787/` when using the Wrangler bundler).

For more information on how `cf dev` runs your project, refer to [Start development](https://developers.cloudflare.com/cf/projects/#start-development).

Wrangler

Open your terminal and run the following command to start a local development session:

```sh
# Start a local dev session:
npx wrangler dev
```

```sh
------------------
Your worker has access to the following bindings:
- Workflows:
  - MY_WORKFLOW: MyWorkflow
⎔ Starting local server...
[wrangler:inf] Ready on http://127.0.0.1:8787/
```

Refer to the [`wrangler dev` documentation](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) to learn more about how to configure a local development session.

Local development sessions create a standalone, local-only environment that mirrors the production environment Workflows runs in so you can test your Workflows *before* you deploy to production.

## Manage Workflows locally

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

[`cf workflows` commands](https://developers.cloudflare.com/workflows/reference/cli-commands/) operate on deployed Workflows via the Cloudflare API (`--local` is not currently supported for Workflows in `cf`).

While a `cf dev` session is running, use [Local Explorer](#local-explorer) (`/cdn-cgi/local/explorer`) to list Workflows, trigger instances, inspect step history, send events, and pause, terminate, restart, or delete local instances. You can also trigger and query instances through your Worker's `fetch` handler.

Wrangler

Note

The `--local` flag for `wrangler workflows` commands requires Wrangler version `4.79.0` or greater. Use `npx wrangler@latest` to always use the latest version.

While a `wrangler dev` session is running, you can use all [`wrangler workflows` commands](https://developers.cloudflare.com/workers/wrangler/commands/workflows/) with the `--local` flag to interact with your local Workflow instances.

The `--local` flag also works with Workflows declared only in the [`exports`](https://developers.cloudflare.com/workflows/build/workers-api/#declare-workflows-in-exports) field of your Wrangler configuration, without a `workflows` binding. This requires Wrangler 4.142.0 or above.

For example, to list your local Workflows:

```sh
npx wrangler workflows list --local
```

To trigger a Workflow locally:

```sh
npx wrangler workflows trigger my-workflow --local
```

To inspect a specific instance:

```sh
npx wrangler workflows instances describe my-workflow <INSTANCE_ID> --local
```

All commands accept `--port` to target a specific `wrangler dev` session (defaults to `8787`).

## Local Explorer

[Local Explorer](https://developers.cloudflare.com/workers/local-development/local-explorer/) is a browser-based interface for viewing and managing your local Workflow instances during development. Instead of running CLI commands, you can open Local Explorer in your browser and interact with your Workflows directly.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

While a `cf dev` session is running, append `/cdn-cgi/local/explorer` to the local URL that `cf dev` prints (for example, `http://localhost:5173/cdn-cgi/local/explorer` in a Vite project).

Wrangler

While a `wrangler dev` session is running, press `e` in your terminal to open Local Explorer, or go to `http://localhost:8787/cdn-cgi/local/explorer` in your browser.

With Local Explorer you can:

- View all Workflows defined in your project and their instances.
- Inspect the step history and current status of each instance.
- Trigger new Workflow runs and send events to running instances.
- Pause, resume, terminate, and restart instances.
- Delete specific instances or clear all of them at once.

Local Explorer requires Wrangler version `4.82.1` or later, or [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) version `1.32.0` or later.

Local Explorer also lists Workflows declared only in `exports`, with Wrangler version `4.142.0` or later, or Cloudflare Vite plugin version `1.61.0` or later.

## Known Issues

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Workflows are not supported as [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings) (`dev: { remote: true }` in `cloudflare.config.ts`).

Wrangler

Workflows are not supported as [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings) or when using `npx wrangler dev --remote`.

Local development ignores the [`jurisdiction`](https://developers.cloudflare.com/workflows/reference/data-location/) setting of a Workflow.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workflows/build/local-development/#page","headline":"Local Development","description":"Develop and test Cloudflare Workflows locally using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/workflows/build/local-development/","inLanguage":"en","image":"https://developers.cloudflare.com/workflows/build/local-development/og.png?v=168744ed4679b9f1","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
