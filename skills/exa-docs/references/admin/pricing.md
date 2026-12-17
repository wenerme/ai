# Pricing

> Pay-as-you-go rates for Exa Search, Contents, Answer, Monitors, Agent, and Websets

***

Exa charges per request, at the rates below. On the Developer plan (pay as you go), you load prepaid credits with no subscription or minimum spend.

> [!TIP]
>
> **Start for free.** The Starter plan gives you \$10 in credits (up to 2,500 Lite searches) the day you sign up, and your free balance resets to \$10 on the first of every month. No payment method required. Complete onboarding in the dashboard and your first team earns a one-time \$10 bonus. Get an API key and start building.
>
> **Scaling up?** The [Growth plan](#growth) adds [Zero Data Retention](https://exa.ai/docs/admin/security/zero-data-retention.md) and 50 QPS ([upgrade to Growth](https://dashboard.exa.ai/billing/enterprise-plan?from=docs)). For high volume, custom indexes, custom rate limits, or SLAs, [talk to us](https://exa.ai/contact/sales) about an [Enterprise plan](#enterprise) with volume discounts.

> [card] [Get your Exa API key](https://dashboard.exa.ai/api-keys?utm_source=docs\&utm_medium=docs\&utm_campaign=get_key_card)
>
> Create a key in the dashboard. New accounts start with free credits.

## Products

> [card] [Search](../search/quickstart.md)
>
> From **\$4** / 1k requests
>
> Real-time search with token-efficient page contents.

> [card] [Deep Search](https://exa.ai/docs/search/deep-search.md)
>
> **\$12–15** / 1k requests
>
> Multi-step research with structured outputs and citations.

> [card] [Contents](../contents/quickstart.md)
>
> **\$1** / 1k pages
>
> Full page text, highlights, and summaries for known URLs.

> [card] [Answer](https://exa.ai/docs/reference/answer.md)
>
> **\$5** / 1k requests
>
> An LLM answer to a question, with citations.

> [card] [Monitors](https://exa.ai/docs/monitors/quickstart.md)
>
> **\$2** / 1k requests
>
> Scheduled searches that surface new events on the web.

> [card] [Agent](https://exa.ai/docs/agent/quickstart.md)
>
> **\$0.012–\$1.00** / fixed-effort run, or usage-based
>
> Async deep research, list building, and enrichment.

> [card] [Websets](https://exa.ai/docs/websets/pricing.md)
>
> **\$0.10** / ACU + **\$5** / 1k searches
>
> Build verified datasets from the web with usage-based pricing.

## Search, Contents, Answer, and Monitors

Each endpoint has a base price per request that includes up to 10 results. Additional results and Exa-generated page summaries are billed on top.

| Endpoint | Base price (up to 10 results) | Each result above 10 | AI page summaries |
| - | - | - | - |
| `/search` (`lite`) | \$4 / 1k requests | \$1 / 1k results | — |
| `/search` (`instant`) | \$4 / 1k requests | \$1 / 1k results | \$1 / 1k pages |
| `/search` (`auto`, `fast`) | \$7 / 1k requests | \$1 / 1k results | \$1 / 1k pages |
| `/answer` | \$5 / 1k requests | — | — |
| `/monitors` | \$2 / 1k requests | \$1 / 1k results | \$1 / 1k pages |
| `/contents` | \$1 / 1k pages, per content type | — | \$1 / 1k pages |

`instant` and `fast` are [legacy search types](../search/quickstart.md#legacy-search-types) and keep these prices.

## Agent

Set a fixed `effort` on [Agent](https://exa.ai/docs/agent/quickstart.md) for a predictable per-request price. `auto` is the default metered mode; [`ultra`](https://exa.ai/docs/agent/agent-ultra) is also metered and uses the same usage rates:

| Effort | Price |
| - | - |
| `minimal` | \$0.012 / request |
| `low` | \$0.025 / request |
| `medium` | \$0.10 / request |
| `high` | \$0.50 / request |
| `xhigh` | \$1.00 / request |

Metered runs bill actual usage up to their per-run cap. `auto` defaults to a \$5 cap; `ultra` defaults to a \$20 cap:

| Usage component | Price |
| - | - |
| Agent Compute Units | \$0.10 / ACU |
| Search tool calls | \$0.005 / search |
| Email contact enrichment | \$0.02 / email |
| Phone contact enrichment | \$0.07 / phone number |

### Connect providers

Runs that use [Exa Connect](https://exa.ai/docs/agent/connect/overview.md) data sources
additionally bill each provider call — for example
[Fiber.ai](https://exa.ai/docs/agent/connect/fiber.md#pricing) at \$0.02 per credit and
[Baselayer](https://exa.ai/docs/agent/connect/baselayer.md#pricing) at a rate that varies by
operation. See
[Connect pricing](https://exa.ai/docs/agent/connect/overview.md#pricing) for all
provider rates.

## Deep Search

Set with `type` on [`/search`](https://exa.ai/docs/search/deep-search). Additional results and AI page summaries cost the same as standard search.

| Type | Base price (up to 10 results) | Latency | Best for |
| - | - | - | - |
| `deep-lite` | \$12 / 1k requests | \~4 seconds | Lightweight synthesis |
| `deep` | \$12 / 1k requests | 4–15 seconds | Multi-step reasoning with structured outputs |
| `deep-reasoning` | \$15 / 1k requests | 12–40 seconds | Harder research tasks |

`deep-reasoning` is a [legacy search type](../search/quickstart.md#legacy-search-types) and keeps this price.

## Growth

For teams that need Zero Data Retention, 50 QPS, and a DPA. The plan is billed annually and paid upfront as prepaid credits. See [Growth plan pricing](https://exa.ai/pricing#growth) for the current price.

> [card] [Upgrade from the dashboard](https://dashboard.exa.ai/billing/enterprise-plan?from=docs)
>
> A team owner can upgrade to Growth from the dashboard

## Enterprise

For high volume, custom datasets, and stricter security requirements. Enterprise plans include everything in Growth.

> [card] Powerful search
>
> Up to 1,000 results per search, requests above 25 results, custom rate limits (QPS), tailored moderation, and custom indexes.

> [card] Enterprise support
>
> SLAs, a custom MSA and DPA, [HIPAA compliance](https://exa.ai/docs/admin/security/hipaa.md), and 1:1 onboarding and support.

> [card] Custom pricing
>
> Volume discounts and postpaid invoice billing.

> [card] [Talk to us](https://exa.ai/contact/sales)
>
> Get a quote for enterprise volume and terms

## Cost glossary

> [accordion] Request
>
> One API call to an endpoint. Prices are quoted per 1,000 requests, so a \$7 / 1k rate is \$0.007 per call.

> [accordion] Result
>
> One search result returned in a response. The base price covers the first 10 results in a request; every result above 10 adds \$1 / 1k results. Requesting `numResults: 20` therefore costs the base price plus 10 additional results.

> [accordion] Page and content type
>
> A page is one URL that Exa returns content for. A content type is one view of that page: `text`, `highlights`, or `summary`. `/contents` bills each content type separately, so one page with `text` and `highlights` counts as two.

> [accordion] AI page summary
>
> An Exa-generated summary of a page, produced by an extra LLM call on our side. Billed at \$1 / 1k pages on any endpoint that returns one.

> [accordion] Agent Compute Unit (ACU)
>
> The unit of model computation an Agent run consumes, reported as `usage.agentComputeUnits`. Longer runs, larger `input.data`, and more reasoning steps consume more ACUs.

> [accordion] Effort
>
> The Agent parameter that trades cost and latency against thoroughness. `auto` bills by consumption (ACUs plus tool calls) up to a default \$5 cap; `ultra` uses the same usage rates up to a default \$20 cap. Fixed efforts bill a flat price per request. See [Agent effort modes](https://exa.ai/docs/agent/quickstart.md#effort).

> [accordion] Contact enrichment
>
> An Agent lookup that returns an email address or phone number for a person or company. Billed per contact found, on top of the run's other costs.

> [accordion] Credits
>
> Prepaid dollar balance on your account. Usage draws down credits at the rates above.

> [card] [Billing](billing.md)
>
> Add credits, set up auto recharge, and find your invoices
