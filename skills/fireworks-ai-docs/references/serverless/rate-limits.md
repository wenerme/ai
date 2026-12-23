---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fireworks.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Serverless rate limits

> How per-model adaptive rate limits work on Fireworks serverless inference: bounds, adjustment logic, and how limits grow and shrink with your recent usage of each model.

When using Serverless, you may experience `429 Too Many Requests` or `503 Service Overloaded`. To avoid 429s, you need to stay below our adaptive rate limits. To reduce the likelihood of 503s, you can upgrade to [Priority tier](https://docs.fireworks.ai/serverless/serverless-modes.md). [Spot](https://docs.fireworks.ai/guides/spot-serverless.md) has its own limit, which adjusts with available capacity and can be 0. When Spot capacity is unavailable, requests can return 429 or 503. Treat both as retryable, or send the request to Standard.

**Rate limits are per account and per model — there is no single account-wide token pool.** Each model has its own TPM limits, and each model's adaptive limit grows, shrinks, and resets based only on your usage of that model. Using one model does not consume another model's limit, and hitting a limit on one model does not rate limit your traffic to other models.

## What are your rate limits?

There are three metrics we use to rate limit each account, separately for each model:

* **Total Prompt TPM** — input tokens per minute (cached + uncached).
* **Uncached Prompt TPM** — uncached input tokens per minute.
* **Generated TPM** — output tokens per minute.

All limits are measured and enforced in **tokens per minute (TPM)**, per model. For example, exhausting your Total Prompt TPM on one model returns `429`s for that model only — your other models keep their own, unaffected Total Prompt TPM limits.

Base adaptive rate limit ceilings depend on the model's total parameter count. Smaller models get higher base ceilings:

<table>
  <colgroup>
    <col />

    <col />

    <col />

    <col />

    <col />
  </colgroup>

  <thead>
    <tr>
      <th>Tier</th>
      <th>Total parameters</th>
      <th>Total\
      Prompt TPM</th>
      <th>Uncached\
      Prompt TPM</th>
      <th>Generated\
      TPM</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>**Small**</td>
      <td>\< 800B</td>
      <td>216M</td>
      <td>54M</td>
      <td>2.16M</td>
    </tr>

    <tr>
      <td>**Medium**</td>
      <td>800B – \< 1.6T</td>
      <td>129.6M</td>
      <td>32.4M</td>
      <td>1.296M</td>
    </tr>

    <tr>
      <td>**Large**</td>
      <td>≥ 1.6T</td>
      <td>64.8M</td>
      <td>16.2M</td>
      <td>648k</td>
    </tr>
  </tbody>
</table>

Fast, Ultra-fast, Priority, and US-only variants of a model share the same tier and ceilings as the base model. The exception is Ultra-fast models in Preview, such as Kimi K3.1 Pro Ultra-fast (Preview), DeepSeek V4.1 Flash 1214 Ultra-fast (Preview), and GLM 5.3 Flash Ultra-fast (Preview), which use ceilings of 21.6M Total Prompt TPM, 5.4M Uncached Prompt TPM, and 216k Generated TPM. Spot has its own limit, which adjusts with available capacity and can be 0. Models without a known parameter count use ceilings of 21.6M Total Prompt TPM, 5.4M Uncached Prompt TPM, and 216k Generated TPM.

### Models by tier

| Tier | Models |
| - | - |
| **Small** | DeepSeek V4.1 Flash, DeepSeek V4.1 Flash 1017, DeepSeek V4.1 Flash 1214, GLM 5.3, GLM 5.3 Flash, HY4 Flash, Inkling 2 Mini, Inkling 2 Small, MiniMax M3, Muse Glimmer 30B (LoRA adapters through [Specialized Model Inference](https://docs.fireworks.ai/serverless/specialized-model-inference/overview.md) only), NVIDIA Nemotron 3 Ultra (Preview), NVIDIA Nemotron 3.5 Lightning 30B A3B, Qwen 3.8 27B (LoRA adapters through [Specialized Model Inference](https://docs.fireworks.ai/serverless/specialized-model-inference/overview.md) only), Rune 26B-A4B |
| **Medium** | Muse Spark Open |
| **Large** | Ember-1, Kimi K3, Kimi K3.1 Pro, MiniMax M4, Qwen 3.8 Max, Qwen 4 Max |

Models not listed here are tiered by total parameter count using the thresholds above.

Based on your usage, your adaptive limits will grow and shrink within these base ceilings. Enterprise and [Tier 3](https://docs.fireworks.ai/guides/quotas_usage/account-quotas.md#spending-tiers)+ accounts may also receive temporary capacity above the base ceiling through [Elastic Burst](#elastic-burst). If your traffic ramps up too quickly, you will get 429s.

![kimi-k2p6 usage and rate limits](https://mintcdn.com/fireworksai/YH2uwOIOrmQeCBpB/images/serverless/ratelimit-example.png?fit=max\&auto=format\&n=YH2uwOIOrmQeCBpB\&q=85\&s=c50f8e058fb94ba05c8d77e283a917c0)

Historical limit samples for each model are in the [Serverless dashboard](https://app.fireworks.ai/dashboard/serverless). See [Checking your current limit](#checking-your-current-limit).

Adaptive rate limits have an upper and lower bound. A higher account [Spending Tier](https://docs.fireworks.ai/guides/quotas_usage/account-quotas.md#spending-tiers) correlates with higher upper bound rate limits; **enterprise accounts** get higher upper bounds automatically.

## How do adaptive limits change?

Adaptive rate limiting is also **per model**: each model's limit adapts independently, based only on your recent usage of that model. Ramping up one model does not raise another model's limit, and going idle on one model does not shrink another model's limit.

Your limit for each model starts at a default value and grows in steps as you use it. If your recent one-minute usage is above 50% of your current limit, the limit increases by 25%, and no more than once every 15 minutes, until it reaches your base ceiling. If you stop using it, the limit shrinks slowly and eventually resets. [Elastic Burst](#elastic-burst) can move the current limit above that ceiling, and back toward it, independently of the schedule below.

Each of the three metrics (Total Prompt TPM, Uncached Prompt TPM, and Generated TPM) has its own standard adaptive limit and changes on its own. Heavy usage on one metric does not change the other standard limits. Under Elastic Burst, high usage on one of these metrics can reduce burst capacity on the others.

### Your base ceiling

The base ceiling is the highest your standard adaptive limit can grow without Elastic Burst. Two things set it:

* **Model size** picks the row in the [table above](#model-size-tiers).
* **Your [spending tier](https://docs.fireworks.ai/guides/quotas_usage/account-quotas.md#spending-tiers)** sets how much of that row you can reach. The table shows the maximum ceilings, available at Tier 3 and above. Tiers below Tier 3 have lower ceilings.

### Elastic Burst

Elastic Burst can temporarily raise an Enterprise or [Tier 3](https://docs.fireworks.ai/guides/quotas_usage/account-quotas.md#spending-tiers)+ account's current limit above its base ceiling when spare capacity is available. It applies to Total Prompt TPM, Uncached Prompt TPM, and Generated TPM.

For these accounts, Elastic Burst applies automatically to all serverless models on the existing Serverless endpoint; no request or client changes are required.

That extra capacity is not guaranteed, and it can change independently of the standard schedule below. If your current limit drops, pace traffic against the new limit. For `429` responses, honor the `Retry-After` header; if it is absent, retry with exponential backoff and jitter. Elastic Burst does not change your base ceiling or any [Reserved Throughput](https://docs.fireworks.ai/serverless/reserved-throughput.md). Elastic Burst has no separate enablement fee or burst premium. Usage is billed at your applicable Serverless token rates.

To opt out, contact your Fireworks account representative. The opt-out is account-wide and applies across all models for Total Prompt TPM, Uncached Prompt TPM, and Generated TPM.

### When limits go up, down, or reset

| Change | When it happens | Amount |
| - | - | - |
| **Increase** | Your recent usage is above 50% of your current limit. Increases happen at most once every 15 minutes. | Up 25%, capped at your base ceiling |
| **Decrease** | Your highest sampled 15-minute usage over the past 3 days stayed below 33% of your current limit, and at least 24 hours have passed since the limit last changed. | Down 20%, never below the lower bound |
| **Reset** | You send no traffic to the model for more than 72 hours. | Back to the starting default |
| **Elastic Burst** | Your usage is above 50% of your current limit and spare capacity is available. It moves back toward your base ceiling when burst headroom goes unused or capacity is needed elsewhere | Increases and decreases vary with available capacity, burst won't affect your base ceiling |

A few details:

* A decrease is skipped if your recent usage would be at least 50% of the lower limit. This keeps the limit from dropping and then immediately climbing back up.
* With [Reserved Throughput](https://docs.fireworks.ai/serverless/reserved-throughput.md), the increase, decrease, and reset thresholds apply to usage above your reservation and to the adaptive portion of your limit. Usage within the reservation does not count toward the thresholds.
* Resets do not apply to accounts with a custom limit or a reservation for that model.
* Elastic Burst example: if your current limit is 100M TPM, Elastic Burst can raise it once your usage is above 50M TPM and spare capacity is available.

### How slowly limits shrink

The steps below follow the standard **Decrease** row. Elastic Burst capacity can leave without waiting for these daily steps.

Say your Total Prompt TPM limit is 10,000,000 and your traffic drops to a steady 1,000,000 tokens per minute:

| Day | Limit (tokens per minute) | What happens |
| - | - | - |
| 0 to 3 | 10,000,000 | No change. Your earlier, heavier traffic is still in the 3 day window. |
| 3 | 8,000,000 | First decrease, once the heavy traffic ages out of the window. |
| 4 | 6,400,000 | |
| 5 | 5,120,000 | |
| 6 | 4,096,000 | |
| 7 | 3,276,800 | |
| 8 | 2,621,440 | Last decrease. 1,000,000 is now more than one third of the limit. |

If you stop sending traffic completely, you don't go through these steps. After more than 72 hours with no traffic, the limit resets to the starting default.

### Example: ramping up

Say your current Total Prompt TPM limit is 1,000,000.

1. Send more than 500,000 but less than 1,000,000 prompt tokens per minute. This keeps you above half your limit without hitting 429s.
2. More than 15 minutes later, your limit rises to 1,250,000.
3. Raise your traffic to match, staying between 625,000 and 1,250,000.
4. Repeat until your limit stops rising.

At this pace, you reach your base ceiling in a few hours. If you are using more than half your limit and it has stopped rising after an increase interval, the standard adaptive limit is at the base ceiling for your spending tier. Moving to a higher spending tier, up to Tier 3, raises the base ceiling, and that limit keeps growing in the same 25% steps. Elastic Burst does not follow these steps.

A short traffic spike does not lock in a higher limit. If you go 72 hours without traffic, the limit resets to the default.

### Checking your current limit

The [Serverless dashboard](https://app.fireworks.ai/dashboard/serverless) shows historical limit samples, not an instantaneous reading.

A Serverless response can include the latest known effective limit in these headers when that limit is known. The value can lag a recent change.

* `X-Ratelimit-Limit-Tokens-Prompt` for Total Prompt TPM
* `X-Ratelimit-Limit-Tokens-Uncached-Prompt` for Uncached Prompt TPM
* `X-Ratelimit-Limit-Tokens-Generated` for Generated TPM

These headers are not present on every response. Header values are tokens per minute. Elastic Burst can put these three above the published base ceilings. `X-Ratelimit-Limit-Tokens-Cache-Adjusted-Prompt` is a separate limit and does not include Elastic Burst. See [response headers](https://docs.fireworks.ai/serverless/overview.md#response-headers).

## FAQ

> [accordion] Am I guaranteed successful responses up to my rate limit?
>
> **No.** Staying within your rate limits does not guarantee that every request succeeds. When a deployment is busy, your traffic can still be **load shed**, and those responses are **`503 Service Overloaded`**. To **decrease the chance** of being load shed, you can use [Priority tier](https://docs.fireworks.ai/serverless/serverless-modes.md), which is prioritized during high load. [Spot](https://docs.fireworks.ai/guides/spot-serverless.md) is best-effort: under high load it is served after Standard and Elastic Burst traffic, and throughput can drop to zero. When Spot capacity is unavailable, requests can return 429 or 503. Treat both as retryable, or send the request to Standard.

> [accordion] How are rate limits scoped?
>
> Rate limits — including adaptive rate limiting — are scoped **per account** and **per model**. Each model has its own TPM limits and its own adaptive limit, which grows, shrinks, and resets based only on your usage of that model. Traffic to one model does not consume, raise, or lower another model's limits. **Fast** and **regular** model variants have **separate** limits. **Priority tier** and **regular** requests share the **same** rate limits for a given model. **Spot** has its own limit, which adjusts with available capacity and can be 0.

> [accordion] How is my model's ceiling tier determined?
>
> Ceiling tiers are based on the model's **total parameter count**: **Small** (\< 800B), **Medium** (800B – \< 1.6T), or **Large** (≥ 1.6T). See [Model size tiers](#model-size-tiers) for the ceiling values and [Models by tier](#models-by-tier) for where each Serverless model falls.

> [accordion] What should I do first when I see 429s?
>
> Honor the response's `Retry-After` header. If it is absent, retry with **exponential backoff and jitter**.

> [accordion] How do I get higher limits sooner?
>
> Reach out to [inquiries@fireworks.ai](mailto:inquiries@fireworks.ai) for a custom solution if either of these applies:
>
> * **You need higher than the defaults from day one.** Your launch traffic exceeds the starting limit and you can't wait for the adaptive ramp.
> * **You're ramping past the highest base ceiling.** You are already at the highest account Spending Tier and the standard adaptive limit is not growing.
