---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Give your agent a web search tool backed by the Cloudflare Web Search API. Use Pi Durable, AI SDK, TanStack AI, or your own harness.
title: Web search
image: https://developers.cloudflare.com/agents/tools/web-search/og.png?v=d32bfef30de0079d
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/agents/llms.txt
> Use this file to discover all available pages before exploring further.

# Web search

Give your agent a `web_search` tool to find pages on the Internet. The tool calls the [Cloudflare Web Search API](https://developers.cloudflare.com/web-search/) through [AI Gateway](https://developers.cloudflare.com/ai-gateway/), via the Workers AI binding.

The `web_search` tool works with any harness. The Agents SDK provides built-in adapters for [Pi Durable](https://developers.cloudflare.com/agents/harnesses/pi/), the AI SDK, or TanStack AI. If you're using a different harness, or need to use the `web_search` tool without calling a model, use the search sources and renderer in [`agents/websearch` ↗︎](https://github.com/cloudflare/agents/tree/main/packages/agents/src/web/search).

## When to use it

| Tool | Use it to |
| --- | --- |
| `web_search` | Find pages on a topic when the agent does not have a URL, such as current events, recent releases, or documentation the model was not trained on. |
| [`web_fetch`](https://developers.cloudflare.com/agents/tools/web-fetch/) | Read a page or document at a known URL, including the URLs that `web_search` returns. |
| [Browser](https://developers.cloudflare.com/agents/tools/browser/) | Use pages that need JavaScript, a login, or interaction. |

The `web_search` tool description tells the model to read result URLs with `web_fetch` when that tool is available.

## Why use the tool

You could call the Web Search API from a tool of your own. The `web_search` tool adds what a model needs around each search:

- **You control the cost.** The model chooses only the query and a result count, up to the limit you set. Your application chooses the provider, gateway, and billing. Multiple search providers are supported, including Ceramic.ai, Exa, and Linkup. Refer to [Providers](https://developers.cloudflare.com/web-search/providers/) for the full list.
- **The model gets a short list and your application gets everything.** The model reads titles, URLs, and trimmed descriptions, so a search uses a few kilobytes of context. Your application receives the full API response.
- **Failures tell the model what to do next.** The model is guided to fix its query, retry, or continue without search. Your application receives a structured error.
- **One tool for every harness.** The same options work with Pi Durable, AI SDK, and TanStack AI, and the same search sources work without a model.

## Add the tool to your harness

These examples require Agents SDK 0.27.0 or later and an existing harness. For a new Pi Durable agent, start with the [Pi harness guide](https://developers.cloudflare.com/agents/harnesses/pi/).

1. Update the Agents SDK and Wrangler in your Worker project:npmyarnpnpmbun

   ```
   npm i agents@latest wrangler@latest
   ```

   ```
   yarn add agents@latest wrangler@latest
   ```

   ```
   pnpm add agents@latest wrangler@latest
   ```

   ```
   bun add agents@latest wrangler@latest
   ```

   The Workers AI binding gained web search in workerd 1.20260924.1, which ships with Wrangler 4.141.0 and `@cloudflare/vite-plugin` 1.60.2. On an older runtime, searches fail with the `web_search_unsupported_runtime` error code.
2. In your Wrangler configuration, add a Workers AI binding:

   ```jsonc
   {
     "$schema": "./node_modules/wrangler/config-schema.json",
     "ai": {
       "binding": "AI",
       "remote": true
     }
   }
   ```

   ```toml
   [ai]
   binding = "AI"
   remote = true
   ```

3. Make sure the account the Worker runs in can pay for searches, with AI Gateway credits or a [provider key stored on the gateway](https://developers.cloudflare.com/web-search/how-to-use/#bring-your-own-key-byok). Searches go through the `default` gateway unless you set `gateway`. Searches during local development also run against, and bill, the account you are logged in to.
4. Register the tool with your harness using one of the examples that follow.

### Pi Durable

In your [Pi harness factory](https://developers.cloudflare.com/agents/harnesses/pi/extensions/#install-an-extension), install the tool on the registry before passing it to `Harness.open()`:

```js
import { webSearchTool } from "agents/websearch/pi";

// Inside the harness factory, before Harness.open():
this.registry.install({
	name: "web-tools",
	tools: [webSearchTool({ binding: this.env.AI })],
});
```

```ts
import { webSearchTool } from "agents/websearch/pi";

// Inside the harness factory, before Harness.open():
this.registry.install({
	name: "web-tools",
	tools: [webSearchTool({ binding: this.env.AI })],
});
```

Ask your agent a question that needs current information. The model can call `web_search` with a `query` and an optional `limit`.

The Pi tool is marked `replay: "safe"`. If an eviction interrupts a search, Pi reruns only that search when the session recovers, which is a second billed search. Finished calls already have their results in the transcript. The tool does not cache results, so when the model repeats a search, it makes and bills a new one. The tool also honors Pi's abort signal when you cancel a running call.

In [Pi's code mode](https://developers.cloudflare.com/agents/tools/browser/#use-it-in-pis-code-mode), a script calls `tools.web_search({ query, limit })` and gets the results as an object instead of the model's text:

```ts
{ query, items: [{ title, url, description?, lastModifiedDate? }] }
```

Descriptions are trimmed as they are for the model. A failed search rejects with the model's text. To search, then read the results in the same script, refer to [Web fetch](https://developers.cloudflare.com/agents/tools/web-fetch/#pi-durable).

From Agents SDK v0.38.0, the script's result also records each call's `{ query }` as its `subject`. To read it, refer to [Read what a code mode script called](https://developers.cloudflare.com/agents/harnesses/pi/extensions/#read-what-a-code-mode-script-called).

### AI SDK

Add the tool to the `tools` object in your existing `streamText()` or `generateText()` call:

```js
import { streamText } from "ai";
import { webSearchTool } from "agents/websearch/ai-sdk";

const tools = {
	web_search: webSearchTool({ binding: env.AI }),
};

const result = streamText({ model, messages, tools });
```

```ts
import { streamText } from "ai";
import { webSearchTool } from "agents/websearch/ai-sdk";

const tools = {
	web_search: webSearchTool({ binding: env.AI }),
};

const result = streamText({ model, messages, tools });
```

If you convert UI messages yourself, pass the same `tools` to `convertToModelMessages(messages, { tools })`. Otherwise, the model reads earlier searches as the full JSON response instead of the trimmed list.

### TanStack AI

Add the server tool to your existing `chat()` call:

```js
import { chat } from "@tanstack/ai";
import { webSearchTool } from "agents/websearch/tanstack-ai";

const stream = chat({
	adapter,
	messages,
	tools: [webSearchTool({ binding: env.AI })],
});
```

```ts
import { chat } from "@tanstack/ai";
import { webSearchTool } from "agents/websearch/tanstack-ai";

const stream = chat({
	adapter,
	messages,
	tools: [webSearchTool({ binding: env.AI })],
});
```

The tool is named `web_search` unless you pass a `name` option.

### Other harnesses

Create a search source with `createAIWebSearch()` and call it inside your harness's tool handler. Use `renderWebSearchResults()` to give the model the same text as the supplied adapters:

```js
import { createAIWebSearch, renderWebSearchResults } from "agents/websearch";

const MAX_RESULTS = 5;

// Register this handler with your harness's tool interface.
// Forward the harness's cancellation signal when it provides one.
async function searchWeb(input, env, signal) {
	const search = createAIWebSearch({ binding: env.AI });
	const response = await search.search(
		{
			query: input.query,
			limit: Math.min(input.limit ?? MAX_RESULTS, MAX_RESULTS),
		},
		{ signal },
	);
	return renderWebSearchResults(response);
}
```

```ts
import {
	createAIWebSearch,
	renderWebSearchResults,
	type WebSearchToolInput,
} from "agents/websearch";

const MAX_RESULTS = 5;

// Register this handler with your harness's tool interface.
// Forward the harness's cancellation signal when it provides one.
async function searchWeb(
	input: WebSearchToolInput,
	env: { AI: Ai },
	signal?: AbortSignal,
) {
	const search = createAIWebSearch({ binding: env.AI });
	const response = await search.search(
		{
			query: input.query,
			limit: Math.min(input.limit ?? MAX_RESULTS, MAX_RESULTS),
		},
		{ signal },
	);
	return renderWebSearchResults(response);
}
```

Define the tool's input schema with a required `query` of 1 to 1,024 characters and an optional positive integer `limit`. Map `WebSearchError` to your harness's error result. The `WEB_SEARCH_TOOL_NAME` and `WEB_SEARCH_TOOL_DESCRIPTION` exports give you the adapters' tool name and description.

## Read search results

The model receives a numbered list. Each result has a title, a URL, and a description trimmed at a word boundary:

```txt
3 results for "cloudflare web search api":

1. Introducing the Web Search API
https://blog.cloudflare.com/introducing-web-search-api/
Today we are launching the Web Search API in open beta…

2. …
```

Some providers return descriptions of several thousand characters per result. Trimming keeps a five-result search to a few kilobytes of the model's context. When a result includes a last modified date, the model sees that too.

Your application receives the full API response as `WebSearchToolOutput`: `items` with complete descriptions and every documented field, `metadata` with the AI Gateway `requestId` and `latencyMs`, and the `provider` that ran the search. Results without a URL are dropped, and a missing title falls back to the URL. Pi stores the output in `details.output`. The AI SDK returns it from `execute`. TanStack AI returns the formatted text.

The Web Search API does not paginate. The tool description tells the model to search again with a rephrased query when it needs more or different results.

Search results are for finding pages. To let the model read the pages it finds, add the [`web_fetch` tool](https://developers.cloudflare.com/agents/tools/web-fetch/) next to `web_search`.

## Control searches

The model chooses `query` and `limit`. Your application chooses everything that affects cost and data handling when creating the tool:

```js
import { webSearchTool } from "agents/websearch/pi";

const search = webSearchTool({
	binding: env.AI,
	gateway: "research-agent",
	provider: "exa",
	limit: 8,
	maxDescriptionChars: 300,
	timeoutMs: 15_000,
});
```

```ts
import { webSearchTool } from "agents/websearch/pi";

const search = webSearchTool({
	binding: env.AI,
	gateway: "research-agent",
	provider: "exa",
	limit: 8,
	maxDescriptionChars: 300,
	timeoutMs: 15_000,
});
```

| Option | Default | Effect |
| --- | --- | --- |
| `gateway` | `"default"` | AI Gateway ID that routes and bills the search. |
| `provider` | Platform default | Search provider that runs the search, such as `"exa"`. The model cannot choose or change it. Refer to [Providers](https://developers.cloudflare.com/web-search/providers/). |
| `byokAlias` | None | Alias of a provider key stored on the gateway. When omitted, AI Gateway uses the provider's key with the `default` alias if there is one, otherwise your AI Gateway credits. When set to an alias the gateway does not have, the search fails instead of falling back to credits. |
| `limit` | `5` | Results per search when the model does not ask for a count, and the most it gets when it asks for more. Accepts integers from `1` to `10`. |
| `maxDescriptionChars` | `600` | Maximum characters per result description in the model's view. `Infinity` passes descriptions through whole. |
| `timeoutMs` | `30000` | Deadline in milliseconds before the search fails with a retryable `web_search_timeout` error. |
| `description` | Built-in | Replaces the tool description the model sees. |

An invalid `limit`, `maxDescriptionChars`, `timeoutMs`, or `byokAlias` throws a `RangeError` when you create the tool. A `limit` from the model above your `limit` is capped, not rejected.

To add caching, logging, or a test fake, supply a `WebSearchSource` through the `source` option instead of `binding`. The source owns the gateway, provider, and billing, so those options are not accepted with it. When you wrap an existing source, spread it so its `provider` is kept:

```js
import { createAIWebSearch } from "agents/websearch";
import { webSearchTool } from "agents/websearch/ai-sdk";

const source = createAIWebSearch({ binding: env.AI, provider: "linkup" });

const tool = webSearchTool({
	source: {
		...source,
		async search(request, options) {
			console.log("web_search", request.query);
			return source.search(request, options);
		},
	},
});
```

```ts
import { createAIWebSearch } from "agents/websearch";
import { webSearchTool } from "agents/websearch/ai-sdk";

const source = createAIWebSearch({ binding: env.AI, provider: "linkup" });

const tool = webSearchTool({
	source: {
		...source,
		async search(request, options) {
			console.log("web_search", request.query);
			return source.search(request, options);
		},
	},
});
```

## Search without a model

`createAIWebSearch()` and `createHTTPWebSearch()` return the same sources the tool uses. Call `search()` from a scheduled job, a test, or code outside Workers. `createHTTPWebSearch()` uses the REST API with an account ID and an API token, so it can also search through a gateway in another account:

```js
import { createHTTPWebSearch } from "agents/websearch";

const search = createHTTPWebSearch({
	accountId: env.CF_ACCOUNT_ID,
	apiToken: env.CF_API_TOKEN,
	provider: "linkup",
});

const { items } = await search.search({
	query: "cloudflare agents sdk",
	limit: 3,
});
```

```ts
import { createHTTPWebSearch } from "agents/websearch";

const search = createHTTPWebSearch({
	accountId: env.CF_ACCOUNT_ID,
	apiToken: env.CF_API_TOKEN,
	provider: "linkup",
});

const { items } = await search.search({
	query: "cloudflare agents sdk",
	limit: 3,
});
```

Store the API token as a [secret](https://developers.cloudflare.com/workers/configuration/secrets/), not in your Wrangler configuration.

## Handle errors

A failed search becomes a `WebSearchError` with `status`, `code`, `retryable`, and `requestId`, which you can look up in the AI Gateway logs. Every error has a `code`: the API's own code when it sends one, such as `web_search_payment_required`, or one derived from the HTTP status, such as `web_search_rate_limited` or `web_search_unavailable`.

The error `message` is written for you and can tell you to add credits or configure a provider key. The model gets different text that tells it what to do next: fix the query, retry once, or continue without search.

Pi returns failures in `details` with `ok: false`. The AI SDK and TanStack AI adapters throw `WebSearchError`, with the model's text as its `message` and the original error as its `cause`. Every adapter entry point re-exports `WebSearchError`. Cancellation propagates as an abort rather than a failed search.

## Related resources

- [Web Search API](https://developers.cloudflare.com/web-search/) — providers, the Workers binding, the REST API, and limits.
- [Web fetch](https://developers.cloudflare.com/agents/tools/web-fetch/) — let the model read the pages it finds.
- [Browser](https://developers.cloudflare.com/agents/tools/browser/) — for pages that need JavaScript, a login, or interaction.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/agents/tools/web-search/#page","headline":"Web search","description":"Give your agent a web search tool backed by the Cloudflare Web Search API. Use Pi Durable, AI SDK, TanStack AI, or your own harness.","url":"https://developers.cloudflare.com/agents/tools/web-search/","inLanguage":"en","image":"https://developers.cloudflare.com/agents/tools/web-search/og.png?v=d32bfef30de0079d","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
