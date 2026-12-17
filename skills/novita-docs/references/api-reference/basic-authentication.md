---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.novita.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Authentication

> Authenticate Novita AI API requests by sending your API key as a Bearer token in the Authorization header; keys are managed on the settings page.

The `Novita AI` API uses API keys in the `request headers` to authenticate requests. You can view and manage your API keys in [settings page](https://novita.ai/settings/key-management?utm_source=getstarted).

```js theme={"system"}
{
    "Authorization": "Bearer {{API Key}}"
}
```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
