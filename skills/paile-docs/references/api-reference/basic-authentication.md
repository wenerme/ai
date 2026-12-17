---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.ppio.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Authentication

> Authenticate API requests by sending your API key as a Bearer token in the Authorization header; keys are managed on the settings page.

The `PPIO` API uses API keys in the `request headers` to authenticate requests. You can view and manage your API keys in [settings page](https://console.ppio.ai/api-keys).

```js theme={null}
{
    "Authorization": "Bearer {{API Key}}"
}
```


## Related topics

- [Sandbox CLI Authentication](https://docs.ppio.ai/sandbox/cli-auth.md)
- [API Keys](https://docs.ppio.ai/platform/api-keys/manage.md)
- [API Reference Overview](https://docs.ppio.ai/api-reference/introduction.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
