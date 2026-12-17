---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.tavily.com/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Quickstart

> Integrate Tavily's powerful APIs natively in your JavaScript/TypeScript projects.

Use `@tavily/core` to call Tavily Search, Extract, and Crawl from your JavaScript and TypeScript programs. For every method and parameter, see the [JavaScript SDK reference](https://docs.tavily.com/sdk/javascript/reference.md).

**1. Get an API key**

Get a free [Tavily API key](https://app.tavily.com). You get 1,000 free API credits every month, and no credit card is required.

**2. Install the SDK**

```bash theme={null}
npm i @tavily/core
```

**3. Make your first search**

```javascript theme={null}
const { tavily } = require("@tavily/core");

const tvly = tavily({ apiKey: "tvly-YOUR_API_KEY" });
const response = await tvly.search("Who is Leo Messi?");

console.log(response);
```

## More examples

Extract content from URLs:

```javascript theme={null}
const { tavily } = require("@tavily/core");

const tvly = tavily({ apiKey: "tvly-YOUR_API_KEY" });
const response = await tvly.extract(
  "https://en.wikipedia.org/wiki/Lionel_Messi"
);

console.log(response);
```

Run a smart crawl starting at a given URL:

```javascript theme={null}
const { tavily } = require("@tavily/core");

const tvly = tavily({ apiKey: "tvly-YOUR_API_KEY" });
const response = await tvly.crawl("https://docs.tavily.com", { instructions: "Find all pages on the Python SDK" });

console.log(response);
```

## Features

Our JavaScript SDK supports the full feature range of our [REST API](../../documentation/api-reference/endpoint/search.md). Our JavaScript client is asynchronous by default.

* The `search` function lets you harness the full power of Tavily Search.
* The `extract` function allows you to easily retrieve web content with Tavily Extract.

## Resources

> [card] [GitHub](https://github.com/tavily-ai/tavily-js)
>
> `/tavily-ai/tavily-js`
>
> ![GitHub Repo stars](https://img.shields.io/github/stars/tavily-ai/tavily-js?style=social)

> [card] [NPM](https://www.npmjs.com/package/@tavily/core)
>
> `@tavily/core`
>
> ![npm downloads](https://img.shields.io/npm/dt/@tavily/core)
