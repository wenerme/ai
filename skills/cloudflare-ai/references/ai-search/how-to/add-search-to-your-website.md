---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create an AI Search instance that indexes your website, then add a search bar, chat bubble, and search modal to your React site with the UI snippet components.
title: Add search to your website
image: https://developers.cloudflare.com/ai-search/how-to/add-search-to-your-website/og.png?v=14764cbfbe4d2898
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-search/llms.txt
> Use this file to discover all available pages before exploring further.

# Add search to your website

This tutorial creates an AI Search instance that indexes your website, then adds a working search bar, chat bubble, and search modal to your site's frontend. It uses the [UI snippets](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/embed-search-snippets/), pre-built web components that connect to your instance's public endpoint, so you add search with only a few lines of frontend code.

**What you will build:** An AI Search instance that indexes your website, and a search bar, chat bubble, and search modal added to your site's frontend that query that content.

![The AI Search modal opened over a site, showing a search input, keyboard navigation hints, and a Powered by Cloudflare AI Search label.](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1842,height=806,format=webp/_astro/ui-snippet-search-modal.nSXbvcsi.png)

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

This tutorial adds search to an existing React app. If you are starting a new project, scaffold one first with the [React framework guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/), then follow the next steps. The snippets are framework-agnostic web components, so the same approach works in other frameworks or plain HTML, as shown in [UI snippets](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/embed-search-snippets/).

## 1. Create an AI Search instance

Create an instance from the [command line](https://developers.cloudflare.com/ai-search/cli-commands/). To index a website you own, connect it as a data source so AI Search crawls and indexes it automatically:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf ai-search create my-search --type web-crawler --source <YOUR_DOMAIN>
```

Wrangler

npmyarnpnpm

```
npx wrangler ai-search create my-search --type web-crawler --source <YOUR_DOMAIN>
```

```
yarn wrangler ai-search create my-search --type web-crawler --source <YOUR_DOMAIN>
```

```
pnpm wrangler ai-search create my-search --type web-crawler --source <YOUR_DOMAIN>
```

Replace `<YOUR_DOMAIN>` with a domain [onboarded to your Cloudflare account](https://developers.cloudflare.com/ai-search/configuration/data-source/website/).

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To create an instance without a data source and upload files yourself instead, run `cf ai-search create my-search` and upload content with `cf ai-search items upload my-search --file <PATH>` or from the [dashboard](https://developers.cloudflare.com/ai-search/get-started/dashboard/#upload-content).

Wrangler

To create an instance without a data source and upload files yourself instead, run `npx wrangler ai-search create my-search --type builtin` and add content from the [dashboard](https://developers.cloudflare.com/ai-search/get-started/dashboard/#upload-content).

Check indexing progress:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf ai-search stats my-search
```

Wrangler

npmyarnpnpm

```
npx wrangler ai-search stats my-search
```

```
yarn wrangler ai-search stats my-search
```

```
pnpm wrangler ai-search stats my-search
```

Once indexing completes, test a query from the command line:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf ai-search search my-search 'What is this site about?'
```

Wrangler

npmyarnpnpm

```
npx wrangler ai-search search my-search --query 'What is this site about?'
```

```
yarn wrangler ai-search search my-search --query 'What is this site about?'
```

```
pnpm wrangler ai-search search my-search --query 'What is this site about?'
```

## 2. Enable the public endpoint

The UI snippets connect to your instance through its public endpoint.

1. Go to **AI Search** in the Cloudflare dashboard. [Go to **AI Search** ↗](https://dash.cloudflare.com/?to=/:account/ai/ai-search)
2. Select your `my-search` instance.
3. Go to **Settings** > **Public Endpoint**.
4. Turn on **Enable Public Endpoint**.
5. Copy the public endpoint ID from the URL, `https://<PUBLIC_ENDPOINT_ID>.search.ai.cloudflare.com/`. You will use it in the next steps.

## 3. Install the snippet library

In your website's project, install the [AI Search UI snippet library](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/embed-search-snippets/):

npmyarnpnpmbun

```
npm i @cloudflare/ai-search-snippet
```

```
yarn add @cloudflare/ai-search-snippet
```

```
pnpm add @cloudflare/ai-search-snippet
```

```
bun add @cloudflare/ai-search-snippet
```

## 4. Add the search components

Import the snippet library in one of your components and add the tags where you want search to appear. Importing the package once registers the components with the browser. The following example adds a search bar, a floating chat bubble, and a search modal that opens with `Cmd/Ctrl+K` to the app's root component. Replace `<PUBLIC_ENDPOINT_ID>` with your public endpoint ID from step two.

*src/App.tsxtsx*

```tsx
import type { CSSProperties } from "react";
import "@cloudflare/ai-search-snippet";

export default function App() {
	return (
		<div>
			<search-bar-snippet
				api-url="https://<PUBLIC_ENDPOINT_ID>.search.ai.cloudflare.com/"
				placeholder="Search..."
				max-results={50}
				max-render-results={10}
				show-url="true"
				show-date="true"
			/>
			<chat-bubble-snippet
				api-url="https://<PUBLIC_ENDPOINT_ID>.search.ai.cloudflare.com/"
				style={
					{
						"--search-snippet-primary-color": "#F6821F",
					} as CSSProperties
				}
			/>
			<search-modal-snippet
				api-url="https://<PUBLIC_ENDPOINT_ID>.search.ai.cloudflare.com/"
				placeholder="Search documentation..."
				shortcut="k"
				show-url="true"
				show-date="true"
			/>
		</div>
	);
}
```

### Add TypeScript declarations for the custom elements

The snippet package ships type definitions for its classes, but it does not tell TypeScript that `<search-bar-snippet>` and the other tags are valid JSX elements. The Vite development server does not type-check, so the app runs without this step, but adding a declaration file keeps `.tsx` type checks and editors from reporting errors on the custom tags.

Create a declaration file such as `src/ai-search-snippet.d.ts`:

*src/ai-search-snippet.d.tsts*

```ts
import type { HTMLAttributes } from "react";

// Register the snippet web components as valid JSX elements. The index
// signature allows their custom attributes (such as api-url and placeholder).
type SnippetElement = HTMLAttributes<HTMLElement> & {
	[attribute: string]: unknown;
};

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"search-bar-snippet": SnippetElement;
			"chat-bubble-snippet": SnippetElement;
			"search-modal-snippet": SnippetElement;
		}
	}
}
```

This types the tags loosely so any attribute is allowed. For stricter, per-component types, refer to the [React demo declarations ↗︎](https://github.com/cloudflare/ai-search-snippet/blob/main/apps/demo-react/index.d.ts) in the snippet repository.

## 5. Allow your local origin

The public endpoint uses CORS to control which sites can call it. Add the origin your site runs on during local development so the browser can reach the endpoint. A Vite app runs on `http://localhost:5173`.

1. In your AI Search instance, go to **Settings** > **Public Endpoint**.
2. Under **Authorized hosts**, add your local origin, for example `http://localhost:5173`.
3. Select **Save**.

## 6. Test it

Start your development server:

npmyarnpnpm

```
npm run dev
```

```
yarn run dev
```

```
pnpm run dev
```

Open your site in the browser (a Vite app runs on `http://localhost:5173`). Type in the search bar to see results in a dropdown, select the chat bubble in the corner to ask a question, or press `Cmd/Ctrl+K` to open the search modal. For the full set of components, attributes, and theming options, refer to [UI snippets](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/embed-search-snippets/).

## 7. Go to production

The snippets work anywhere your site is served. When you deploy your site to its production domain, return to **Settings** > **Public Endpoint** and add that origin to **Authorized hosts** (as in step five), so the browser can reach the endpoint in production.

## Next steps

### [UI snippets](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/embed-search-snippets/)

All snippet components, attributes, and CSS theming options.

### [CLI commands](https://developers.cloudflare.com/ai-search/cli-commands/)

Manage AI Search instances from the command line.

### [Public endpoint settings](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/)

Rate limiting, CORS, and tool description for the public endpoint.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-search/how-to/add-search-to-your-website/#page","headline":"Add search to your website","description":"Create an AI Search instance that indexes your website, then add a search bar, chat bubble, and search modal to your React site with the UI snippet components.","url":"https://developers.cloudflare.com/ai-search/how-to/add-search-to-your-website/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-search/how-to/add-search-to-your-website/og.png?v=14764cbfbe4d2898","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
