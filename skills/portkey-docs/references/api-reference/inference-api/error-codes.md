---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.portkey.ai/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Errors

Portkey uses conventional response codes to indicate the success or failure of an API request. In general: Codes in the `2xx` range indicate success. Codes in the `4xx` range indicate an error that failed given the information provided. Codes in the `5xx` range indicate an error with Portkey’s servers (these are rare).

## Common Errors

During request processing, you may encounter error codes from either Portkey or the LLM provider:

| Status Code | Description | Source |
| - | - | - |
| `408` | Request timed out | Portkey OR Provider |
| `412` | Budget exhausted | Portkey OR Provider |
| `429` | Request rate limited | Portkey OR Provider |
| `446` | Guardrail checks failed (request denied) | Portkey |
| `246` | Guardrail checks failed (request successful) | Portkey |

> [!NOTE]
>
> Provider-specific error codes are passed through by Portkey. For debugging these errors, refer to our [Error Library](https://portkey.ai/error-library).

***

> [card] [Portkey is now PRISMA AIRS AI Gateway. See it in action.](https://www.paloaltonetworks.in/ai-security/ai-gateway?utm_source=portkey\&utm_medium=referral\&utm_campaign=prisma_airs\&utm_content=docs_nav#contact)
>
> Contact Us


## Related topics

- [Errors](https://docs.portkey.ai/docs/api-reference/admin-api/error.md)
- [Common Errors & Resolutions](https://docs.portkey.ai/docs/support/common-errors-and-resolutions.md)
- [Get errors data](https://docs.portkey.ai/docs/api-reference/admin-api/control-plane/analytics/graphs-time-series-data/get-errors-data.md)
- [Get error rate data](https://docs.portkey.ai/docs/api-reference/admin-api/control-plane/analytics/graphs-time-series-data/get-error-rate-data.md)
- [Unified LLM API with Automatic Failover & Error Handling](https://docs.portkey.ai/docs/guides/use-cases/enterprise-ready-unified-api.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
