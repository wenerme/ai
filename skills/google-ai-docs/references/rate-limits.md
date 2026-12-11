> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Rate limits

Rate limits regulate the number of requests you can make to the Gemini API
within a given timeframe. These limits help maintain fair usage, protect against
abuse, and help maintain system performance for all users.

{% button href="https://aistudio.google.com/rate-limit?timeRange=last-28-days" variant="primary" %}View your active rate limits in AI Studio{% /button %}

## How rate limits work  {% id="how-rate-limits-work" %}

Rate limits are usually measured across three dimensions:

* Requests per minute (**RPM**)
* Tokens per minute (input) (**TPM**)
* Requests per day (**RPD**)

Your usage is evaluated against each limit, and exceeding any of them will
trigger a rate limit error. For example, if your RPM limit is 20, making 21
requests within a minute will result in an error, even if you haven't exceeded
your TPM or other limits.

Rate limits are applied per project, not per API key. Requests per day (**RPD**)
quotas reset at midnight Pacific time.

Limits vary depending on the specific model being used, and some limits only
apply to specific models. For example, Images per minute, or IPM, is only
calculated for models capable of generating images (Nano Banana), but is
conceptually similar to TPM. Other models might have a token per day limit
(TPD). Built-in tools also have specific rate limits. For example, Grounding
with Google Search on Gemini 3 and newer models is subject to a default limit of
1,500 requests per day (RPD) per project on the Gemini Developer API (see
[Grounding with Google Search](/docs/google-search#pricing)).

Rate limits are more restricted for experimental and preview models.

### Spend-based rate limits  {% id="spend-rate-limits" %}

In addition to requests per minute (RPM) and tokens per minute (TPM) limits, the
Gemini API enforces spend-based rate limits to protect against unexpected
charges. Whether these limits apply to your account depends on your billing
history and [usage tier](/docs/rate-limits#usage-tiers).

The following table shows the spend-based rate limits for each
[usage tier](/docs/rate-limits#usage-tiers). These limits are evaluated on a rolling 10-minute
window. Whether these limits apply to your account depends on your billing
history and account standing.

| Usage tier | Spend rate limit (per 10 minutes) |
| :--- | :--- |
| **Free** | N/A |
| **Tier 1** | $10 |
| **Tier 2** | $200 |
| **Tier 3** | $200 |

Toward the rolling 10-minute spend limit, cache-hit input tokens
(`cached_content_token_count` or `total_cached_tokens`) count at the discounted
cached token rate, while uncached input tokens and output tokens count at their
standard rates. By contrast, standard tokens per minute (TPM) limits count
cached input tokens at a 1:1 ratio toward total input tokens.

If you hit a spend-based rate limit, the API returns a `429 RESOURCE_EXHAUSTED`
error. To resolve this:

* Wait and retry after a short period.
* Reduce the rate of expensive requests, for example by using smaller context
  windows or shorter outputs.
* If you consistently hit this limit during normal usage,
  [request a rate limit increase](/docs/rate-limits#request-rate-limit-increase).

## Usage tiers  {% id="usage-tiers" %}

Rate limits are tied to your billing account's usage tier. As you meet the
qualification criteria, your account upgrades automatically to a higher tier
with higher rate limits.

* **Prepay:** Upgrades to Tiers 2 and 3 are based on total credits added to your
  Prepay balance (manual purchases and auto-reloads, minus any chargebacks or
  reversals). Credits count as soon as the payment clears. You don't need to
  spend them first, and there is no waiting period.
* **Postpay:** Qualifications for Tiers 2 and 3 are based on total cumulative
  payments on Google Cloud services (including, but not limited to, the Gemini
  API) and time elapsed since the first successful payment for the billing
  account linked to your project.

| Usage tier | [Prepay](/docs/billing#prepay) qualification | [Postpay](/docs/billing#postpay) qualification | [Billing tier cap](/docs/billing#tier-spend-caps) |
| :--- | :--- | :--- | :--- |
| **Free** | [Active project](/docs/api-key#google-cloud-projects) or free trial; some projects need [verification](/docs/verification) | Same as Prepay | N/A |
| **Tier 1** | [Set up billing](/docs/billing#setup-billing) and add at least $5 to your Prepay balance | [Set up and link an active billing account](/docs/billing#setup-billing) | $250 |
| **Tier 2** | Add $100 total to your Prepay balance (no waiting period) | Paid $100 + 3 days from first successful payment | $2,000 |
| **Tier 3** | Add $1,000 total to your Prepay balance (no waiting period) | Paid $1,000 + 30 days from first successful payment | $20,000 - $100,000+ |

While meeting the stated qualification criteria is generally
sufficient for approval, in rare cases an upgrade request may be denied based on
other factors identified during the review process.

This system helps maintain the security and integrity of the Gemini API platform
for all users.

## Gemini API rate limits  {% id="current-rate-limits" %}

Rate limits depend on a variety of factors (such as your usage tier) and can be
viewed in Google AI Studio. As your tier and account status change over time,
your rate limits will automatically update.

{% button href="https://aistudio.google.com/rate-limit?timeRange=last-28-days" variant="primary" %}View your active rate limits in AI Studio{% /button %}

Specified rate limits are not guaranteed and actual capacity may vary.

### Gemini Transcribe 1 rate limits  {% id="gemini-transcribe-1" %}

The following standard interactive rate limits apply to
[`gemini-transcribe-1`](/docs/models/gemini-transcribe-1) on the
[Interactions API](/docs/transcribe) and
[`generateContent`](/docs/transcribe?generate-content=true) API:

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Tokens per minute (TPM)
  * Requests per day (RPD)

  ---

  * Free
  * 30
  * 100,000
  * 300

  ---

  * Tier 1
  * 150
  * 1,000,000
  * 1,500

  ---

  * Tier 2
  * 1,000
  * 2,000,000
  * Unlimited

  ---

  * Tier 3
  * 4,000
  * 5,000,000
  * Unlimited
{% /table %}

Gemini Transcribe 1 doesn't support the [Batch API](/docs/batch-api),
[Flex inference](/docs/flex-inference), or
[Priority inference](/docs/priority-inference).

### Gemini Transcribe Live 1 rate limits  {% id="gemini-transcribe-live-1" %}

The following standard interactive rate limits apply to
[`gemini-transcribe-live-1`](/docs/models/gemini-transcribe-live-1) on the
[Gemini Live API](/docs/live-api/live-transcribe):

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Tokens per minute (TPM)
  * Requests per day (RPD)

  ---

  * Free
  * Not set
  * 50,000
  * Not set

  ---

  * Tier 1
  * Not set
  * 200,000
  * Not set

  ---

  * Tier 2
  * Not set
  * 1,000,000
  * Not set

  ---

  * Tier 3
  * Not set
  * 2,000,000
  * Not set
{% /table %}

### Gemini Nano Banana 3 rate limits  {% id="gemini-nano-banana-3" %}

The following standard interactive rate limits apply to
[`gemini-nano-banana-3`](/docs/models/gemini-nano-banana-3):

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Tokens per minute (TPM)
  * Requests per day (RPD)

  ---

  * Free
  * Not supported
  * Not supported
  * Not supported

  ---

  * Tier 1
  * 100
  * 500,000
  * 1,000

  ---

  * Tier 2
  * 1,000
  * 1,000,000
  * 15,000

  ---

  * Tier 3
  * 5,000
  * 10,000,000
  * Unlimited
{% /table %}

### Gemini 4 Live rate limits  {% id="gemini-4-live" %}

The following standard interactive rate limits apply to
[`gemini-4-live`](/docs/models/gemini-4-live) on the
[Gemini Live API](/docs/live-api):

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Tokens per minute (TPM)
  * Requests per day (RPD)

  ---

  * Free
  * Not set
  * 65,000
  * Not set

  ---

  * Tier 1
  * Not set
  * 250,000
  * Not set

  ---

  * Tier 2
  * Not set
  * 600,000
  * Not set

  ---

  * Tier 3
  * Not set
  * 15,000,000
  * Not set
{% /table %}

### Gemini 4 Live Translate rate limits  {% id="gemini-4-live-translate" %}

The following standard interactive rate limits apply to
[`gemini-4-live-translate`](/docs/models/gemini-4-live-translate) on the
[Gemini Live API](/docs/live-api/live-translate):

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Tokens per minute (TPM)
  * Requests per day (RPD)

  ---

  * Free
  * Not set
  * 20,000
  * Not set

  ---

  * Tier 1
  * Not set
  * 100,000
  * Not set

  ---

  * Tier 2
  * Not set
  * 1,000,000
  * Not set

  ---

  * Tier 3
  * Not set
  * 5,000,000
  * Not set
{% /table %}

### Gemini Omni Flash rate limits  {% id="gemini-omni-flash-rate-limits" %}

The following standard interactive rate limits apply to
[`gemini-omni-1.2-flash`](/docs/models/gemini-omni-flash):

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Requests per day (RPD)

  ---

  * Free
  * Not supported
  * Not supported

  ---

  * Tier 1
  * 8
  * 40

  ---

  * Tier 2
  * 16
  * 200

  ---

  * Tier 3
  * 40
  * 2,000
{% /table %}

### Genie 4 rate limits  {% id="genie-4" %}

The following concurrent session and daily request limits apply to
[`genie-4`](/docs/models/genie-4) on the [Interactions API](/docs/genie):

{% table %}
  * Usage tier
  * Concurrent active sessions
  * Requests per day (RPD)

  ---

  * Free
  * Not supported
  * Not supported

  ---

  * Tier 1
  * 2
  * 50

  ---

  * Tier 2
  * 5
  * 250

  ---

  * Tier 3
  * 10
  * 1,000
{% /table %}

Real-time in-session control messages (`user_action` and mid-session `input`
events) do not consume separate RPM or RPD quota. Genie 4 doesn't support the
[Batch API](/docs/batch-api), [Flex inference](/docs/flex-inference), or
[Priority inference](/docs/priority-inference).

### Gemini Decision 1 rate limits  {% id="gemini-decision" %}

The following standard interactive rate limits apply to
[Gemini Decision 1](/docs/models/gemini-decision-1) on the
[Decisions API](/docs/decisions-api):

{% table %}
  * Usage tier
  * Requests per minute (RPM)
  * Tokens per minute (TPM)
  * Requests per day (RPD)

  ---

  * Free
  * 200
  * 50,000
  * 10,000

  ---

  * Tier 1
  * 4,500
  * 3,000,000
  * 150,000

  ---

  * Tier 2
  * 15,000
  * 12,000,000
  * Unlimited

  ---

  * Tier 3
  * 90,000
  * 60,000,000
  * Unlimited
{% /table %}

Gemini Decision 1 doesn't support the [Batch API](/docs/batch-api).

## Priority inference rate limits  {% id="priority" %}

[Priority](/docs/priority-inference) consumption holds its own rate
limits even though consumption is counted towards overall interactive traffic
rate limits. **Default rate limits are: 0.3x the [standard rate limit](https://aistudio.google.com/rate-limit) for each model and tier**

## Batch API rate limits  {% id="batch-api" %}

[Batch API](/docs/batch-api) requests are subject to their own rate
limits, separate from the non-batch API calls.

* **Concurrent batch requests:** 100
* **Input file size limit:** 2GB
* **File storage limit:** 20GB
* **Enqueued tokens per model:** The **Batch enqueued tokens** table lists the
  maximum number of tokens that can be enqueued for batch processing across
  all your active batch jobs for a given model.

{% tabs %}
  {% tab title="Tier 1" %}
  {% table %}
  * Model
  * Batch enqueued tokens

  ---

  * Gemini 4 Carbon
  * 5,000,000

  ---

  * Gemini 4 Argon
  * 5,000,000

  ---

  * Gemini 4 Neon
  * 5,000,000

  ---

  * Gemini 4 Hydrogen
  * 3,000,000

  ---

  * Gemini 3.1 Pro Preview
  * 5,000,000

  ---

  * Gemini 3.8 Flash
  * 3,000,000

  ---

  * Gemini 3.6 Flash
  * 3,000,000

  ---

  * Gemini 3.5 Flash-Lite
  * 10,000,000

  ---

  * Gemini 3.1 Flash Lite
  * 10,000,000

  ---

  * Gemini 3.1 Flash Lite Preview
  * 10,000,000

  ---

  * Gemini 2.5 Pro TTS
  * 25,000

  ---

  * Gemini 2.5 Flash Image Preview
  * 3,000,000

  ---

  * Gemini 2.5 Flash TTS
  * 100,000

  ---

  * Gemini 2.5 Flash Lite
  * 10,000,000

  ---

  * Gemini 2.5 Flash Lite Preview
  * 10,000,000

  ---

  * Gemini 2.0 Flash
  * 10,000,000

  ---

  * Gemini 2.0 Flash Image
  * 3,000,000

  ---

  * Gemini 2.0 Flash Lite
  * 10,000,000

  ---

  * Gemini Nano Banana 3 🍌
  * 2,000,000

  ---

  * Gemini 3.1 Flash Image Preview 🍌
  * 1,000,000

  ---

  * Gemini 3.1 Flash Lite Image 🍌
  * 2,000,000

  ---

  * Gemini 3 Pro Image Preview 🍌
  * 2,000,000

  ---

  * Gemini Embedding
  * 500,000
  {% /table %}

  {% /tab %}

  {% tab title="Tier 2" %}
  {% table %}
  * Model
  * Batch enqueued tokens

  ---

  * Gemini 4 Carbon
  * 500,000,000

  ---

  * Gemini 4 Argon
  * 500,000,000

  ---

  * Gemini 4 Neon
  * 500,000,000

  ---

  * Gemini 4 Hydrogen
  * 400,000,000

  ---

  * Gemini 3.1 Pro Preview
  * 500,000,000

  ---

  * Gemini 3.5 Flash-Lite
  * 500,000,000

  ---

  * Gemini 3.1 Flash Lite
  * 500,000,000

  ---

  * Gemini 3.1 Flash Lite Preview
  * 500,000,000

  ---

  * Gemini 3.8 Flash
  * 400,000,000

  ---

  * Gemini 3.6 Flash
  * 400,000,000

  ---

  * Gemini 2.5 Pro TTS
  * 100,000

  ---

  * Gemini 2.5 Flash Image Preview
  * 400,000,000

  ---

  * Gemini 2.5 Flash TTS
  * 100,000

  ---

  * Gemini 2.5 Flash Lite
  * 500,000,000

  ---

  * Gemini 2.5 Flash Lite Preview
  * 500,000,000

  ---

  * Gemini 2.0 Flash
  * 1,000,000,000

  ---

  * Gemini 2.0 Flash Image
  * 400,000,000

  ---

  * Gemini 2.0 Flash Lite
  * 1,000,000,000

  ---

  * Gemini Nano Banana 3 🍌
  * 400,000,000

  ---

  * Gemini 3.1 Flash Image Preview 🍌
  * 250,000,000

  ---

  * Gemini 3.1 Flash Lite Image 🍌
  * 270,000,000

  ---

  * Gemini 3 Pro Image Preview 🍌
  * 270,000,000

  ---

  * Gemini Embedding
  * 5,000,000
  {% /table %}

  {% /tab %}

  {% tab title="Tier 3" %}
  {% table %}
  * Model
  * Batch enqueued tokens

  ---

  * Gemini 4 Carbon
  * 1,000,000,000

  ---

  * Gemini 4 Argon
  * 1,000,000,000

  ---

  * Gemini 4 Neon
  * 1,000,000,000

  ---

  * Gemini 4 Hydrogen
  * 1,000,000,000

  ---

  * Gemini 3.1 Pro Preview
  * 1,000,000,000

  ---

  * Gemini 3.5 Flash-Lite
  * 1,000,000,000

  ---

  * Gemini 3.1 Flash Lite
  * 1,000,000,000

  ---

  * Gemini 3.1 Flash Lite Preview
  * 1,000,000,000

  ---

  * Gemini 3.8 Flash
  * 1,000,000,000

  ---

  * Gemini 3.6 Flash
  * 1,000,000,000

  ---

  * Gemini 2.5 Pro TTS
  * 1,000,000

  ---

  * Gemini 2.5 Flash Image Preview
  * 1,000,000,000

  ---

  * Gemini 2.5 Flash TTS
  * 4,000,000

  ---

  * Gemini 2.5 Flash Lite
  * 1,000,000,000

  ---

  * Gemini 2.5 Flash Lite Preview
  * 1,000,000,000

  ---

  * Gemini 2.0 Flash
  * 5,000,000,000

  ---

  * Gemini 2.0 Flash Image
  * 1,000,000,000

  ---

  * Gemini 2.0 Flash Lite
  * 5,000,000,000

  ---

  * Gemini Nano Banana 3 🍌
  * 1,000,000,000

  ---

  * Gemini 3.1 Flash Image Preview 🍌
  * 750,000,000

  ---

  * Gemini 3.1 Flash Lite Image 🍌
  * 1,000,000,000

  ---

  * Gemini 3 Pro Image Preview 🍌
  * 1,000,000,000

  ---

  * Gemini Embedding
  * 10,000,000
  {% /table %}

  {% /tab %}

{% /tabs %}

## How to upgrade to the next tier  {% id="how-to-upgrade-to-the-next-tier" %}

To transition from the Free tier to a paid tier, you must first
[set up billing in AI Studio](/docs/billing).

Once your billing account meets the [specified criteria](/docs/rate-limits#usage-tiers),
it upgrades automatically to the next tier. On Prepay, adding enough credits to
reach Tier 2 ($100 total) or Tier 3 ($1,000 total) triggers the upgrade with no
waiting period once the payment clears. Card payments typically clear right
away, while bank transfers can take several days. Upgrades from Free to Tier 1
typically take effect instantly, and subsequent tier upgrades usually reflect
within 10 minutes. Navigate to the
[Projects page](https://aistudio.google.com/projects) or
[Billing page](https://aistudio.google.com/billing) in AI Studio to check your
tiers.

## Request a rate limit increase  {% id="request-rate-limit-increase" %}

Each model variation has an associated rate limit (requests per minute, RPM).
For details on those rate limits, see the
[AI Studio Rate Limit](https://aistudio.google.com/rate-limit) page.

If you need an unlimited billing tier cap or custom rate limits beyond Tier 3,
submit a request using the form below.

{% button href="https://forms.gle/ETzX94k8jf7iSotH9" variant="primary" %}Request paid tier rate limit increase{% /button %}

We offer no guarantees about increasing your rate limit, but we'll do our best
to review your request.

