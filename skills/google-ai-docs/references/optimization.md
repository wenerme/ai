> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini API optimization and inference

The Gemini API offers a variety of optimization mechanisms to help you balance
speed, cost, and reliability based on your specific workload needs.
Whether you're building real-time conversational bots or running heavy offline
data-processing pipelines, choosing the right paradigm can significantly cut
costs or boost performance. For help picking the right underlying model first, see [Choosing a model](/docs/choosing-a-model).

| Feature | Standard | Flex | Priority | Batch | Caching |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pricing** | Full Price | 50% discount | 75% to 100% more than standard | 50% discount | 95% off on Gemini 4, 90% off on Gemini 3 and 2.5 (no storage fee for implicit, prorated storage for explicit) |
| **Latency** | Seconds to minutes | Minutes (1–15 min target) | Seconds | Up to 24 hours | Faster time-to-first-token |
| **Reliability** | High / Medium-high | Best-effort (Sheddable) | High (Non-sheddable) | High (for throughput) | N/A |
| **Interface** | Synchronous | Synchronous | Synchronous | Asynchronous | Saved state |
| **Best use case** | General application workflows | Non-urgent sequential chains | Production, user-facing apps | Massive datasets, offline evals | Recurring queries over same file |

## Inference service tiers (Synchronous) {#inference-tiers}

You can shift between reliability-optimized and cost-optimized synchronous
traffic by passing the `service_tier` parameter in your standard generation
calls.

### Standard inference (Default) {#standard}

The standard tier is the default option for sequential content generation.
It provides normal response times without extra premiums or heavy queuing.

* **Reliability:** Standard criticality
* **Price:** Standard pricing.
* **Best For:** Most interactive day-to-day applications.

### Priority inference (Latency-optimized) {#priority}

[Priority](/docs/priority-inference) processing routes your requests
to high-criticality compute queues.
This traffic is strictly non-sheddable (never preempted by other tiers) and
offers the highest reliability. If you exceed dynamic Priority limits,
the system will gracefully downgrade the request to Standard processing instead
of failing with an error.

* **Reliability:** Highest criticality
* **Price:** 75% to 100% over Standard rates.
* **Best for:** Customer chatbots, real-time fraud detection, and
  business-critical copilots.

### Flex inference (Cost-optimized) {#flex}

[Flex inference](/docs/flex-inference) offers a 50% discount
compared to standard rates by utilizing
opportunistic, off-peak compute capacity. Requests are processed
synchronously, meaning you don't need to rewrite code to manage batch objects.
Because it is "sheddable" traffic, requests may be preempted if the system
experiences standard traffic spikes.

* **Reliability:** Non-guaranteed, sheddable criticality
* **Price:** 50% of Standard Pricing (billed per token).
* **Best for:** Multi-step agentic workflows where call N+1 depends on the
  output of call N, background CRM updates, and offline evaluations.

## Batch API (Bulk, asynchronous) {#batch}

[The Batch API](/docs/batch-api) is designed to process large volumes
of requests asynchronously at
50% of the standard cost. You can submit requests either as in-line dictionaries
or using a JSONL input file (up to 2GB). It processes requests using background
throughput queues with a target turnaround time of 24 hours.

* **Reliability:** Sheddable but with 24h automated retries and queuing system
* **Price:** 50% of Standard pricing.
* **Best for:** Pre-processing massive datasets, running periodic regression
  test suites, and high-volume image or embedding generations.

## Context caching (Input savings) {#caching}

[Context caching](/docs/caching) reduces input token costs when requests reuse a
shared prompt prefix such as tools, system instructions, documents, or
conversation history.

* **Implicit caching:** Enabled by default on Gemini 2.5 and newer models with
  no setup calls or storage fees. Matching prefixes of at least 4,096 tokens on
  Gemini 4 (`gemini-4-carbon`, `gemini-4-neon`, `gemini-helium`, and
  `gemini-4-hydrogen`) receive a 95% input discount. Gemini 3 (4,096-token
  minimum) and Gemini 2.5 (2,048-token minimum) receive a 90% discount. See
  [Prompt-prefix engineering for Gemini 4](/docs/caching#prompt-prefix-engineering)
  for prefix ordering rules.

* **Explicit caching:** Available on Gemini 3 and Gemini 2.5 models on
  `generateContent` when you need a manual cache object with a custom
  time to live (TTL). Explicit caching is not supported on Gemini 4 models or
  the Interactions API.

* **Price:** 95% off cached input tokens on Gemini 4 and 90% off on Gemini 3 and
  2.5. Implicit caching has no storage fees, and explicit caching on Gemini 3
  and 2.5 adds prorated storage billing based on TTL.

* **Best for:** Multi-turn agent loops, large tool libraries, static system
  instructions, and recurring queries over long documents or videos.


## Reduce video input costs with agentic processing {#agentic-video-processing}

For long-form video content or targeted queries, agentic processing can reduce input token costs by
up to 88% while improving response quality. [Gemini Helium](/docs/models/gemini-helium) defaults to [auto processing](/docs/video-understanding#agentic-video-understanding) (routing short clips statically and long videos agentically), while earlier models default to static processing (extracting frames at 1 FPS). With agentic video understanding, the model inspects the video transcript first and dynamically loads visual segments at higher frame rates and resolutions only where needed. For
short clips or broad full-video summaries, static processing avoids the internal reasoning (`total_thought_tokens`) and tool round-trips (`total_tool_use_tokens`) of timeline navigation for a faster Time to First Token (TTFT) and lower token overhead.

To use auto or agentic processing with Gemini 4 Carbon, Gemini 4 Neon, Gemini Helium, Gemini 4 Hydrogen, 3.8 Flash, 3.6 Flash, or 3.5 Flash Lite,
set `processing: "auto"` or `"agentic"` (Interactions API) or
`media_processing: "AUTO"` or `"AGENTIC"` (GenerateContent API) on your video input. If the
model does not support agentic processing, it will return an error.

For more information, see
[Agentic video understanding](/docs/video-understanding#agentic-video-understanding).
