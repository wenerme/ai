---
title: AI Gateway Rate Limits
description: Handle HTTP 429 responses from AI Gateway and upstream providers. Compare free and paid tier limits and retry requests using Retry-After or exponential backoff.
url: "https://vercel.com/docs/ai-gateway/rate-limits"
docs_index: /llms.txt
lastUpdated: 2026-12-13
navTitle: "Rate Limits"
type: reference
related:
  - /docs/ai-gateway/observability-and-spend/budgets
  - /docs/ai-gateway/authentication-and-byok/byok
  - /docs/ai-gateway/pricing
  - /docs/ai-gateway/faq
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](https://vercel.com/llms.txt).

AI Gateway returns HTTP `429` when a request exceeds a rate limit. The free tier has lower per-model limits. Purchasing AI Gateway Credits removes those limits, but your provider can still rate limit requests on either tier.

## How rate limits work

If you exceed a free-tier limit, AI Gateway rejects further requests to that model until your request rate drops. Provider limits apply whether you use Vercel's credentials or your own provider keys. Limits can change over time.

Providers can return their own error body with a `429`. Use the HTTP status to decide when to [retry](#retry-a-rate-limited-request).

## Free tier and paid tier

|               | Free tier                                                     | Paid tier                                             |
| ------------- | ------------------------------------------------------------- | ----------------------------------------------------- |
| Model access  | [Free-tier-eligible models](https://vercel.com/ai-gateway/models?freeTier=true) | All available models                                  |
| Rate limits   | Lower limit per model                                         | Free tier limits removed; provider limits still apply |
| Higher limits | Not available                                                 | Available on request                                  |
| Credit basis  | Monthly included credit                                       | Purchased AI Gateway Credits                          |

## When a request exceeds a limit

When AI Gateway enforces a rate limit, the HTTP `429` response includes a JSON error:

```json title="Error response"
{
  "error": {
    "message": "Rate limit exceeded",
    "type": "rate_limit_exceeded"
  }
}
```

You can retry the same request without changing its body. If the response includes a `Retry-After` header, wait for the specified number of seconds or until the specified HTTP date.

## Retry a rate-limited request

The AI SDK retries rate-limited requests with exponential backoff. Its `maxRetries` option defaults to `2`. For a direct HTTP client, set `AI_GATEWAY_API_KEY` and use the following helper in `retry.ts`. It honors a valid `Retry-After` header and uses exponential backoff otherwise:

```typescript title="retry.ts"
// `retry-after` is either a number of seconds or an HTTP date. Anything that
// doesn't parse falls through to exponential backoff, so a malformed header
// can't collapse the wait to zero and turn the loop into a burst of requests.
function retryAfterMs(header: string | null): number | null {
  if (!header) return null;

  const seconds = Number(header);
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;

  const date = Date.parse(header);
  if (Number.isNaN(date)) return null;

  return Math.max(0, date - Date.now());
}

async function chatWithRetry(body: string, maxAttempts = 4): Promise<Response> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const response = await fetch(
      'https://ai-gateway.vercel.sh/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.AI_GATEWAY_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body,
      },
    );

    if (response.status !== 429) {
      return response;
    }

    // Don't sleep after the final attempt.
    if (attempt === maxAttempts - 1) break;

    const delayMs =
      retryAfterMs(response.headers.get('retry-after')) ?? 2 ** attempt * 1000;
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }

  throw new Error('Request still rate limited after all retries');
}
```

The helper returns the first response with a status other than `429`, including other errors. Check `response.ok` before using the result. If all attempts return `429`, the helper throws. Keep retries bounded and [request a higher limit](#raise-a-limit) if the problem persists.

## Rate limits versus budgets

Rate limits and budgets both reject requests, but for different reasons:

|                   | Rate limit               | Budget                                         |
| ----------------- | ------------------------ | ---------------------------------------------- |
| What it limits    | Request rate for a model | Spend in dollars                               |
| Who sets it       | Vercel, per tier         | You, per team, project, API key, or user       |
| Response when hit | `429`                    | `402` with `quota_for_entity_exceeded`         |
| Recovery          | Retry after a short wait | Wait for the refresh period or raise the limit |

AI Gateway checks [budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets) before each request. The request that crosses a spending limit can still finish.

## Rate limits with BYOK

[BYOK](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok) requests use your own provider credentials, so the provider's own rate limits apply to them. When a BYOK request fails and falls back to Vercel's provider keys, the fallback attempt is subject to AI Gateway rate limits, and its usage is billed to your AI Gateway Credits.

## Raise a limit

Purchase [AI Gateway Credits](pricing.md#top-up-your-ai-gateway-credits) to move your team to the paid tier, which removes the free tier's rate limits. If an AI Gateway or provider-side limit still constrains a paid-tier workload, [contact sales](https://vercel.com/contact/sales) to request higher limits.

## Next steps

- [AI Gateway Pricing](pricing.md) for tiers, credits, and model rates
- [Budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets) to limit spend by team, project, API key, or team member
- [Troubleshoot request errors](https://vercel.com/docs/ai-gateway/faq#why-did-my-ai-gateway-request-fail) by status code, type, and message

---

For a semantic overview of all documentation, see [/sitemap.md](https://vercel.com/sitemap.md)

For an index of all available documentation, see [/llms.txt](https://vercel.com/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](https://vercel.com/agents.md)
