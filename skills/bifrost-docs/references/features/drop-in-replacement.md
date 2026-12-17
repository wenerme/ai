---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.getbifrost.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Drop-in Replacement

> Replace your existing AI SDK connections with Bifrost by changing just the base URL. Keep your code, gain advanced features like fallbacks, load balancing, and governance.

## Zero Code Changes

The Bifrost Gateway acts as a drop-in replacement for popular AI SDKs. This means you can point your existing OpenAI, Anthropic, or Google GenAI client to Bifrost's HTTP gateway and instantly gain access to advanced features without rewriting your application.

The magic happens with a single line change: update your `base_url` to point to Bifrost's gateway, and everything else stays exactly the same.

## How It Works

Bifrost provides **100% compatible endpoints** for popular AI SDKs by acting as a protocol adapter. Your existing SDK code continues to work unchanged, but now benefits from Bifrost's multi-provider support, automatic failovers, semantic caching, and governance features.

> [!NOTE]
>
> If Bifrost is served under a path prefix (`server.base_path`), include it in `base_url`, for example `https://example.com/bifrost/openai`. See [Serving under a path prefix](https://docs.getbifrost.ai/deployment-guides/how-to/nginx-reverse-proxy.md#serving-under-a-path-prefix).

> [tab] OpenAI SDK
>
> ```python theme={null}
> # Before: Direct to OpenAI
> client = openai.OpenAI(
>     api_key="<YOUR-OPENAI-API-KEY>"
> )
>
> # After: Through Bifrost
> client = openai.OpenAI(
>     base_url="http://localhost:8080/openai",  # Only change needed
>     api_key="<YOUR-BIFROST-VIRTUAL-KEY>"  # Replace with your actual Bifrost virtual key.
> )
> ```

> [tab] Anthropic SDK
>
> ```python theme={null}
> # Before: Direct to Anthropic
> client = anthropic.Anthropic(
>     api_key="<YOUR-ANTHROPIC-API-KEY>"
> )
>
> # After: Through Bifrost
> client = anthropic.Anthropic(
>     base_url="http://localhost:8080/anthropic",  # Only change needed
>     api_key="<YOUR-BIFROST-VIRTUAL-KEY>"  # Replace with your actual Bifrost virtual key.
> )
> ```

## Instant Advanced Features

Once your SDK points to Bifrost, you automatically get:

* **Multi-provider support** with automatic failovers
* **Load balancing** across multiple API keys
* **Semantic caching** for faster responses
* **Governance controls** for usage monitoring and budgets
* **Request/response logging** and analytics
* **Rate limiting** and circuit breakers

and so much more! All without changing a **single line** of your application logic.

## Complete Integration Support

Bifrost provides drop-in compatibility for multiple popular AI SDKs and frameworks:

* **[OpenAI SDK](https://docs.getbifrost.ai/integrations/openai-sdk)**
* **[Anthropic SDK](https://docs.getbifrost.ai/integrations/anthropic-sdk)**
* **[Google GenAI SDK](https://docs.getbifrost.ai/integrations/genai-sdk)**
* **[LiteLLM](https://docs.getbifrost.ai/integrations/litellm-sdk.md)**
* **[LangChain](https://docs.getbifrost.ai/integrations/langchain-sdk.md)**

**For detailed setup instructions and compatibility information:** [Complete Integration Guide](https://docs.getbifrost.ai/integrations/what-is-an-integration.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
