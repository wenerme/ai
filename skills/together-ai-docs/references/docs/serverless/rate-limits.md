---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.together.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Rate limits

> Understand serverless performance, how to handle rate limits during high demand, and options for throughput guarantees.

In most cases, you can use Together AI [serverless inference](https://docs.together.ai/docs/serverless/overview.md) without encountering rate limits. Rate limiting may occasionally occur with high request volumes or large bursts of traffic.

## Demand and performance

Response times can vary depending on the model and current demand.

Together aims to maintain high performance for serverless requests, including:

* **Tokens per second (TPS):** The speed at which a model generates output tokens.
* **Time to first token (TTFT):** The time between sending a request and receiving the first output token.

When demand is high, Together may limit requests to maintain these performance goals. You may receive a `429 Too Many Requests` or `503 Service Unavailable` response.

Serverless performance is best-effort. For committed throughput and reliability guarantees, see [provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md).

## Handle errors during high demand

The response code tells you how to adjust your requests:

* **`429 Too Many Requests`:** Reduce your request rate. Spread requests out over time and avoid sending large bursts. Use exponential backoff when retrying.
* **`503 Service Unavailable`:** Wait briefly, then retry. Use exponential backoff if the error continues.

Limit retries to fit your application's latency needs. For workloads that need committed throughput and reliability, consider [provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md).

## Get throughput guarantees

If your workload needs committed throughput and reliability guarantees, [provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md) reserves capacity for a selected model or model family with a defined service level agreement (SLA). [Contact sales](https://www.together.ai/contact-sales-pt) to discuss your workload and capacity requirements.

## Contract and model-specific limits

* **Enterprise and Scale contracts:** If you have an active Enterprise or Scale contract, your purchased rate limits stay in place until the contract expires. Nothing changes during your current term.
* **Model-specific limits:** When a model is in especially high demand, Together may apply custom rate limits or access restrictions to that model.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
