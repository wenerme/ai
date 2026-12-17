---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.tavily.com/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Quickstart

> Integrate Tavily's powerful APIs natively in your Python apps.

Use `tavily-python` to call Tavily Search, Extract, Crawl, and Map from your Python programs. For every method and parameter, see the [Python SDK reference](https://docs.tavily.com/sdk/python/reference.md).

**1. Get an API key**

Get a free [Tavily API key](https://app.tavily.com). You get 1,000 free API credits every month, and no credit card is required.

**2. Install the SDK**

```bash theme={null}
pip install tavily-python
```

**3. Make your first search**

```python theme={null}
from tavily import TavilyClient

tavily_client = TavilyClient(api_key="tvly-YOUR_API_KEY")
response = tavily_client.search("Who is Leo Messi?")

print(response)
```

## More examples

Extract content from URLs:

```python theme={null}
from tavily import TavilyClient

tavily_client = TavilyClient(api_key="tvly-YOUR_API_KEY")
response = tavily_client.extract("https://en.wikipedia.org/wiki/Lionel_Messi")

print(response)
```

Run a smart crawl starting at a given URL:

```python theme={null}
from tavily import TavilyClient

tavily_client = TavilyClient(api_key="tvly-YOUR_API_KEY")
response = tavily_client.crawl("https://docs.tavily.com", instructions="Find all pages on the Python SDK")

print(response)
```

## Features

Our Python SDK supports the full feature range of our [REST API](../../documentation/api-reference/endpoint/search.md), and more. We offer both a synchronous and an asynchronous client, for increased flexibility.

* The `search` function lets you harness the full power of Tavily Search.
* The `extract` function allows you to easily retrieve web content with Tavily Extract.
* The `crawl` and `map` functions allow you to intelligently traverse websites and extract content.

For more details, head to the [Python SDK Reference](https://docs.tavily.com/sdk/python/reference.md).

## Resources

> [card] [GitHub](https://github.com/tavily-ai/tavily-python)
>
> `/tavily-ai/tavily-python`
>
> ![GitHub Repo stars](https://img.shields.io/github/stars/tavily-ai/tavily-python?style=social)

> [card] [PyPI](https://pypi.org/project/tavily-python)
>
> `tavily-python`
>
> ![PyPI downloads](https://img.shields.io/pypi/dm/tavily-python)
