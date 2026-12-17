---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.tavily.com/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Rate Limits

> Learn about Tavily's API rate limits by plan.

Rate limits are set per organization, or per user for personal accounts. All API keys in the same organization or account share one limit, and the limit depends on your plan. Each request counts once, regardless of its parameters, such as the search depth or the number of URLs.

> [card] [Get your API key](https://app.tavily.com)
>
> Create an API key to get started.

## Requests per Minute by Plan

| Plan | Requests per minute (RPM) |
| - | - |
| Researcher (free) | 100 |
| PAYGO enabled | 1,000 |
| Project / Bootstrap / Startup | 1,000 |
| Growth | 1,500 |
| Scale | 1,500 |
| Enterprise | Custom |

Need a higher limit? [Contact us](https://tavily.com/enterprise).

## Endpoint Limits

The following endpoints have their own lower limit, which is the same on every plan.

| Endpoint | Requests per minute (RPM) |
| - | - |
| `/crawl` | 100 |
| `/map` | 100 |
| `/research` | 20 |

For example, an organization with a 1,500 RPM limit can send up to 1,500 search requests per minute, but no more than 100 crawl requests per minute.

## Usage Endpoint Rate Limits

The usage endpoint has a separate rate limit of 10 requests per 10 minutes.

## Handling Rate Limit Responses

When an API-key request exceeds a rate limit, the API returns `429 Too Many Requests`. If the response includes `Retry-After`, wait the indicated number of seconds before retrying. For example:

```http theme={null}
HTTP/2 429 Too Many Requests
Content-Type: application/json
Retry-After: 60

{
  "detail": {
    "error": "Your request has been blocked due to excessive requests. Please reduce the rate of requests."
  }
}
```

The 60-second delay is an example; use the value returned in the response. Error messages can vary by the limit reached; use the HTTP status and header for retry handling rather than matching the message text. [Keyless access](https://docs.tavily.com/documentation/keyless.md) uses a different error format and separate limits.

## Flex Tier Capacity

On non-paying plans, search requests that set `max_age_hours` are served under a flex tier. While Tavily is under heavy load, these requests are refused with `434 Flex tier capacity exceeded`. Retry shortly, or omit `max_age_hours` to be served from cache.

```http theme={null}
HTTP/2 434 Flex tier capacity exceeded
Content-Type: application/json

{
  "detail": {
    "error": "Live content fetching is temporarily unavailable on your plan due to high demand. Retry shortly, or omit max_age_hours/fetch_timeout to be served from cache."
  }
}
```

> [!TIP]
>
> When using the REST API, include your API key in the request header so the request is counted against your organization's limit. More information about plans and Pay as you go can be found [here](https://docs.tavily.com/guides/api-credits.md).
