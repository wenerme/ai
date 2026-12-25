---
title: AI Gateway Pricing
description: Understand AI Gateway token pricing, free and paid credits, BYOK costs, add-on charges, and payment fees. Manage credit top-ups and spending budgets.
url: "https://vercel.com/docs/ai-gateway/pricing"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Pricing"
type: reference
related:
  - /docs/ai-gateway/rate-limits
  - /docs/ai-gateway/observability-and-spend/budgets
  - /docs/plans/enterprise
  - /docs/ai-gateway/pricing/discounts
  - /docs/ai-gateway/authentication-and-byok/byok
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](https://vercel.com/llms.txt).

**AI Gateway charges no markup and no platform fee on tokens.** You pay the provider's list price on a pay-as-you-go basis. Purchase [AI Gateway Credits](#top-up-your-ai-gateway-credits) and Vercel automatically deducts charges from your balance.

## Free and paid tiers

Every Vercel team account gets access to both a free tier and a paid tier for AI Gateway Credits. **For the paid tier, AI Gateway provides tokens with zero markup, including when you bring your own key.**

|  | Free tier | Paid tier |
| --- | --- | --- |
| Monthly credit | $5/month included | Pay as you go with purchased credits |
| Model access | [Free Tier eligible models](https://vercel.com/ai-gateway/models?freeTier=true) | All available models |
| Token pricing | Provider list rates, zero markup | Provider list rates, zero markup |
| Rate limits | Lower limits per model | Custom limits available |
| Bring Your Own Key (BYOK) | Not available | Available |
| Commitment | None | None, pay as you go via credits |

You can use free credits with [free-tier models](https://vercel.com/ai-gateway/models?freeTier=true). To use any other model, purchase AI Gateway Credits.

Free tier requests are also rate limited per model, with lower limits than the paid tier. If you exceed a limit, AI Gateway returns a `429` error and you can retry after a short wait. Purchasing AI Gateway Credits moves your team to the paid tier, which raises your rate limits. See [Rate Limits](rate-limits.md) for the `429` response shape and retry guidance.

Your free credits start when you make your first AI Gateway request. To run larger workloads, you can purchase AI Gateway Credits at any time with no obligation to renew. Once you purchase credits, your team moves to the paid tier and the monthly free credit no longer applies.

## AI Gateway rates

Whether you use a free or paid account, you pay the AI Gateway rates listed in the Models section of the [**AI Gateway**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway\&title=Go+to+AI+Gateway) tab for each request. AI Gateway bases its rates on the provider's list price.

The charge for each request depends on the AI provider and model you select, and the number of input and output tokens processed. **You're responsible for any payment processing fees that may apply.**

Set [budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets) for your team, a project, an API key, or a team member. AI Gateway checks spend before each request, so the request that crosses a limit can still finish.

[Enterprise](https://vercel.com/docs/plans/enterprise) teams can pay for AI Gateway by invoice instead, which has no payment processing fees. [Contact sales](https://vercel.com/contact/sales) to set up invoiced billing.

### Volume discounts

For volume spend, custom [discounts on token spend](https://vercel.com/docs/ai-gateway/pricing/discounts) are also available.

### Finding model pricing

You can find the most up-to-date pricing for all models in two places:

- [**AI Gateway Model List**](../../ai-gateway/models.md): Browse all available models with pricing information
- [**AI Gateway Dashboard**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fmodels\&title=AI+Gateway+Models): View models directly in your Vercel dashboard

Select a model to compare rates across providers.

## Bring Your Own Key (BYOK)

AI Gateway also supports [Bring Your Own Key (BYOK)](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok) for providers in the [AI Gateway catalog](../../ai-gateway/models.md). With BYOK, AI Gateway adds no markup to inference, and you pay the provider directly. Every [add-on surcharge](#add-on-surcharges) you have turned on still applies to BYOK requests and is charged to your AI Gateway Credits. That includes team-wide provider and model restrictions, [team-wide inference region pinning](https://vercel.com/docs/ai-gateway/security-and-compliance/regional-inference#team-wide-region-pinning), [regional hosting](#regional-hosting), and ZDR or Audited ZDR. Fallback to Vercel's provider keys is on by default. If you turn on [No Fallback to Vercel Keys](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok#turn-off-fallback-to-vercel-keys), AI Gateway also charges a [BYOK without fallback](#byok-without-fallback) fee.

BYOK is available on the paid tier. When a request with your credentials fails, AI Gateway retries it with Vercel's provider keys for reliability, and that fallback usage is charged against your credits balance. With **No Fallback to Vercel Keys** on, failed requests don't fall back to Vercel's provider keys. To use your own provider keys, you'll need purchased AI Gateway Credits and a positive credit balance.

### API credits from provider subscriptions

API credits claimed through eligible [ChatGPT subscriptions](https://vercel.com/i/chatgpt-api-credits-ai-gateway) or [Claude subscriptions](https://vercel.com/i/claude-api-credits-ai-gateway) stay in the linked provider organization. Use that organization's key with BYOK for eligible provider-billed requests. These grants don't top up your AI Gateway Credits balance or replace the purchased-credit requirement for BYOK.

Exhausting a grant doesn't necessarily stop requests. Your provider can use a purchased balance or automatic recharge to fund further usage, and AI Gateway can charge its own balance after a fallback to Vercel's provider keys. By default, [AI Gateway budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets#budgets-and-credits) exclude usage billed to your provider. You can include that usage in an API key's quota. The [BYOK without fallback](#byok-without-fallback) fee always counts. Configure spending controls with your provider as well.

## Add-on surcharges

Some AI Gateway restrictions are off by default. When you turn one on in the **Restrictions** card of [AI Gateway **Settings**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fsettings\&title=AI+Gateway+Settings) and save, it incurs additional charges beyond the per-token rates, deducted from your AI Gateway Credits balance. Toggle the restriction off in the **Restrictions** card and select **Save** to stop the charges.

Per-request surcharges apply to each request AI Gateway bills. That includes a request billed without completing normally, such as a response the provider blocks on safety grounds and still charges for. Requests that AI Gateway doesn't bill aren't charged a surcharge. Surcharges apply to [BYOK](#bring-your-own-key-byok) requests too.

### Custom Reporting

[Custom Reporting](https://vercel.com/docs/ai-gateway/observability-and-spend/custom-reporting) lets you attach tags, user IDs, and quota entity IDs to requests, then query that data through the reporting endpoint.

| Charge type | Cost                                              |
| ----------- | ------------------------------------------------- |
| Write       | $0.075 / 1,000 tag/user ID/quota entity ID writes |
| Query       | $5 / 1,000 queries to the reporting endpoint      |

> **Note:**
>
> Each unique tag, user ID, or quota entity ID within a single request scope
> counts as one write.

### Provider Allowlist

The [Providers restriction](https://vercel.com/docs/ai-gateway/security-and-compliance/provider-allowlist) lets you allow or exclude providers team-wide for every request, and the `only` parameter in `providerOptions` applies the same kind of restriction per request at no additional cost. Both controls remove failover to disallowed providers, so reserve them for when you need to name the exact providers that can serve traffic. When the requirement is about data handling, [zero data retention](https://vercel.com/docs/ai-gateway/security-and-compliance/zdr), [disallow prompt training](https://vercel.com/docs/ai-gateway/security-and-compliance/disallow-prompt-training), and [regional inference](https://vercel.com/docs/ai-gateway/security-and-compliance/regional-inference) filter by that requirement while keeping every qualifying provider eligible. Regional inference passes through the provider's [regional price](https://vercel.com/docs/ai-gateway/security-and-compliance/regional-inference#regional-pricing), which can be higher.

| Option                                                     | Cost                            | Availability                                               |
| ---------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------- |
| Per-request `only` filter                                  | No additional cost              | All plans                                                  |
| Team-wide provider or model restriction (allow or exclude) | $0.10 per 1,000 billed requests | Pro (not during a trial), Enterprise, or purchased credits |

If both [Models](https://vercel.com/docs/ai-gateway/security-and-compliance/model-allowlist) and [Providers](https://vercel.com/docs/ai-gateway/security-and-compliance/provider-allowlist) restrictions apply to a request, you pay the $0.10 per 1,000 billed requests fee at most once per request. [Provider Headquarters](https://vercel.com/docs/ai-gateway/security-and-compliance/provider-headquarters) is billed separately at $0.10 per 1,000 billed requests with the same availability.

### Zero Data Retention (ZDR)

[Zero Data Retention (ZDR)](https://vercel.com/docs/ai-gateway/security-and-compliance/zdr) routes requests to providers that have agreed not to retain or train on prompt data.

| Option                          | Cost                            | Availability                                                                  |
| ------------------------------- | ------------------------------- | ----------------------------------------------------------------------------- |
| Per-request zero data retention | No additional cost              | Pro (not during a trial), Enterprise, purchased credits, or active Token Pass |
| Team-wide ZDR or Audited ZDR    | $0.10 per 1,000 billed requests | Pro (not during a trial), Enterprise, purchased credits, or active Token Pass |

Hobby teams and teams on a Pro trial need [purchased credits](#top-up-your-ai-gateway-credits) (free credits don't count) or an active [Token Pass](https://vercel.com/docs/ai-gateway/token-pass) to use ZDR or [Audited ZDR](https://vercel.com/docs/ai-gateway/security-and-compliance/audited-zdr). Audited ZDR (standard or strict) uses the same $0.10 per 1,000 billed requests ZDR rate, and the ZDR fee never applies twice: if both regular ZDR and Audited ZDR apply to a request, you pay only one ZDR fee.

### Regional Hosting

With [Regional Hosting](https://vercel.com/docs/ai-gateway/security-and-compliance/regional-hosting), you send requests to a regional endpoint (`eu.ai-gateway.vercel.sh` or `us.ai-gateway.vercel.sh`) to control where AI Gateway receives them: in the EU or in the US.

| Option                          | Cost                 | Availability       |
| ------------------------------- | -------------------- | ------------------ |
| Requests to a regional endpoint | 5% of inference cost | Pro and Enterprise |

The 5% is of the request's inference cost at market rate. It applies to every request sent to a regional endpoint, wherever inference runs. That includes BYOK requests, embedding, image, and other non-language requests, WebSocket sessions, and async batch and video jobs submitted to the endpoint. For a BYOK request, the provider bills you for inference, and the 5% is of what the request would cost at AI Gateway's market rate, charged to your AI Gateway Credits. Hobby teams and teams on a Pro trial can't use regional endpoints, and their requests to one fail with HTTP 403.

To stop the charge, send requests to `https://ai-gateway.vercel.sh`.

### BYOK without fallback

AI Gateway charges $0.20 per 1,000 [BYOK](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok) requests while [No Fallback to Vercel Keys](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok#turn-off-fallback-to-vercel-keys) is on. The restriction is off by default, so BYOK requests have no fee until you turn it on. With **No Fallback to Vercel Keys** on, requests that your credentials serve can't fall back to Vercel-provided inference, meaning a catalog model that AI Gateway serves with Vercel's provider keys. [Private model](https://vercel.com/docs/ai-gateway/security-and-compliance/private-inference) requests incur the same fee by default, because a private model request has no Vercel-provided fallback unless you add one. To avoid the fee, add a Vercel-provided fallback to the request's model chain and keep **No Fallback to Vercel Keys** off. See [Fees for private models without a fallback](https://vercel.com/docs/ai-gateway/security-and-compliance/private-inference#fees-for-private-models-without-a-fallback).

| BYOK request                             | Cost                     |
| ---------------------------------------- | ------------------------ |
| No Fallback to Vercel Keys off (default) | No additional cost       |
| No Fallback to Vercel Keys on            | $0.20 per 1,000 requests |

| Private model request                                                       | Cost                     |
| --------------------------------------------------------------------------- | ------------------------ |
| Vercel-provided fallback in the model chain, No Fallback to Vercel Keys off | No additional cost       |
| No Vercel-provided fallback in the model chain                              | $0.20 per 1,000 requests |
| Any request while No Fallback to Vercel Keys is on                          | $0.20 per 1,000 requests |

AI Gateway charges the fee as follows:

- The fee applies to all inference requests that your BYOK credentials or private models serve, across all routes.
- AI Gateway doesn't charge requests that fail, for example because of a provider error or rate limit.
- AI Gateway deducts the fee from your AI Gateway Credits balance, and the fee counts toward your [budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets), even though BYOK token spend doesn't.
- Turning on **No Fallback to Vercel Keys** requires a paid Pro (not during a trial) or Enterprise plan, or [purchased AI Gateway credits](#top-up-your-ai-gateway-credits) on Hobby or Pro-trial plans (free credits don't count). The fee applies at list price; [Enterprise](https://vercel.com/docs/plans/enterprise) teams can [contact sales](https://vercel.com/contact/sales) for custom rates.
- At list price, 1,000,000 requests that incur the fee cost $200. Your provider bills you directly for tokens.

To stop the charges, toggle off **No Fallback to Vercel Keys** in the **Restrictions** card of [AI Gateway **Settings**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fsettings\&title=AI+Gateway+Settings) and select **Save**, and give private model requests a Vercel-provided fallback.

## Trace Drains

[Trace Drains](https://vercel.com/docs/ai-gateway/observability-and-spend/trace-drains) forward an OpenTelemetry trace of every AI Gateway request to your own observability tool. They're available on Pro and Enterprise plans and bill on two meters, the number of trace events delivered to your drains and the volume of trace data transferred.

| Resource | Price |
| --- | --- |
| [AI Gateway Traces](https://vercel.com/docs/ai-gateway/observability-and-spend/trace-drains#usage-and-pricing) | $0.05 per 1,000 traces |
| [Trace egress](https://vercel.com/docs/drains#usage-and-pricing) | $0.50 per 1 GB |

Vercel bills these two meters through Drains usage on your plan, not against your AI Gateway Credits balance. Track them on the [Usage dashboard](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fusage\&title=Usage) under **Drains → AI Gateway Traces**.

Pro plans include no allowance for either meter, so charges begin with the first delivered trace and first byte of trace egress. Increasing the [sampling rate](https://vercel.com/docs/drains/reference/traces#sampling-rate) can increase both charges. To stop future charges, [pause or delete the trace drain](https://vercel.com/docs/drains/using-drains#managing-your-active-drains).

## View your AI Gateway Credits balance

To view your balance:

1. Go to the [**AI Gateway**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway\&title=Go+to+AI+Gateway) section in your Vercel dashboard sidebar.
2. Check your AI Gateway Credits balance in the upper right corner.

You can also view your balance under **AI Gateway Credit** in [**Team Settings → Billing**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fbilling%23ai-credits\&title=Go+to+Billing), including before your team makes its first AI Gateway request.

## Top up your AI Gateway Credits

To add AI Gateway Credits:

1. Go to the [**AI Gateway**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway\&title=Go+to+AI+Gateway) section in your Vercel dashboard sidebar.
2. Select the button that shows your AI Gateway Credits balance in the upper right corner, or select **Buy Credit** in the setup checklist before your team's first request.
3. Select the amount of AI Gateway Credits to add.
4. Select **Continue to Payment**.
5. Choose your payment method and select **Confirm and Pay** to complete your purchase.

You can also purchase AI Gateway Credits from [**Team Settings → Billing**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fbilling%23ai-credits\&title=Go+to+Billing) under **AI Gateway Credit**.

## Configure auto top-up

When you enable auto top-up, AI Gateway charges your payment method whenever your balance falls below the threshold you set. Each charge restores your balance to the target amount, subject to your monthly auto top-up limit.

1. Go to the [**AI Gateway**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway\&title=Go+to+AI+Gateway) section in your Vercel dashboard sidebar.
2. Select the button that shows your AI Gateway Credits balance in the upper right corner.
3. Select **Change** next to the **Auto-reload** status (disabled by default).
4. Turn on auto-reload, then set **When Balance Falls Below** and **Reload to Target Balance**.
5. Optionally, set **Maximum Monthly Auto Top-up Limit**.
6. Select **Save** to apply your settings.

You can also manage **Auto-reload** from [**Team Settings → Billing**](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fbilling%23ai-credits\&title=Go+to+Billing) under **AI Gateway Credit**.

The **Maximum Monthly Auto Top-up Limit** sets how much auto top-up can charge your payment method each month. Once auto top-ups reach that amount, they pause until you raise the limit or the next month starts. Manual top-ups don't count toward the limit, and you can still add credits manually after auto top-ups pause. The limit doesn't stop requests, which keep drawing on your remaining AI Gateway Credits. To limit how much your team, a project, an API key, or a team member spends on requests, set a [budget](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets).

---

For a semantic overview of all documentation, see [/sitemap.md](https://vercel.com/sitemap.md)

For an index of all available documentation, see [/llms.txt](https://vercel.com/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](https://vercel.com/agents.md)
