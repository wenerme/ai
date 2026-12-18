> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Rate limits

Rate limits regulate the number of requests you can make to the Gemini API
within a given timeframe. These limits help maintain fair usage, protect against
abuse, and help maintain system performance for all users.

[View your active rate limits in AI Studio](https://aistudio.google.com/rate-limit?timeRange=last-28-days)

## How rate limits work {#how-rate-limits-work}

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

### Spend-based rate limits {#spend-rate-limits}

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

## Usage tiers {#usage-tiers}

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
| **Tier 1** | [Set up billing](/docs/billing#setup-billing) and make the [minimum Prepay purchase](/docs/billing#buy-credits) (usually $5) | [Set up and link an active billing account](/docs/billing#setup-billing) | $250 |
| **Tier 2** | Add $100 total to your Prepay balance (no waiting period) | Paid $100 + 3 days from first successful payment | $2,000 |
| **Tier 3** | Add $1,000 total to your Prepay balance (no waiting period) | Paid $1,000 + 30 days from first successful payment | $20,000 - $100,000+ |

While meeting the stated qualification criteria is generally
sufficient for approval, in rare cases an upgrade request may be denied based on
other factors identified during the review process.

This system helps maintain the security and integrity of the Gemini API platform
for all users.

## Gemini API rate limits {#current-rate-limits}

Rate limits depend on a variety of factors (such as your usage tier) and can be
viewed in Google AI Studio. As your tier and account status change over time,
your rate limits will automatically update.

[View your active rate limits in AI Studio](https://aistudio.google.com/rate-limit?timeRange=last-28-days)

Specified rate limits are not guaranteed and actual capacity may vary.

### Gemini Transcribe 1 rate limits {#gemini-transcribe-1}

The following standard interactive rate limits apply to
[`gemini-transcribe-1`](/docs/models/gemini-transcribe-1) on the
[Interactions API](/docs/transcribe) and
[`generateContent`](/docs/transcribe?generate-content=true) API:

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

30

</th>
<th>

100,000

</th>
<th>

300

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

150

</td>
<td>

1,000,000

</td>
<td>

1,500

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

1,000

</td>
<td>

2,000,000

</td>
<td>

Unlimited

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

4,000

</td>
<td>

5,000,000

</td>
<td>

Unlimited

</td>
</tr>
</tbody>
</table>

Gemini Transcribe 1 doesn't support the [Batch API](/docs/batch-api),
[Flex inference](/docs/flex-inference), or
[Priority inference](/docs/priority-inference).

### Gemini Transcribe Live 1 rate limits {#gemini-transcribe-live-1}

The following standard interactive rate limits apply to
[`gemini-transcribe-live-1`](/docs/models/gemini-transcribe-live-1) on the
[Gemini Live API](/docs/live-api/live-transcribe):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not set

</th>
<th>

50,000

</th>
<th>

Not set

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

Not set

</td>
<td>

200,000

</td>
<td>

Not set

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

Not set

</td>
<td>

1,000,000

</td>
<td>

Not set

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

Not set

</td>
<td>

2,000,000

</td>
<td>

Not set

</td>
</tr>
</tbody>
</table>

### Gemini Nano Banana 3 rate limits {#gemini-nano-banana-3}

The following standard interactive rate limits apply to
[`gemini-nano-banana-3`](/docs/models/gemini-nano-banana-3):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not supported

</th>
<th>

Not supported

</th>
<th>

Not supported

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

100

</td>
<td>

500,000

</td>
<td>

1,000

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

1,000

</td>
<td>

1,000,000

</td>
<td>

15,000

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

5,000

</td>
<td>

10,000,000

</td>
<td>

Unlimited

</td>
</tr>
</tbody>
</table>

### Lyria 4 rate limits {#lyria-4}

The following standard interactive rate limits apply to
[`lyria-4`](/docs/models/lyria-4):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not supported

</th>
<th>

Not supported

</th>
<th>

Not supported

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

150

</td>
<td>

4,000,000

</td>
<td>

500

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

500

</td>
<td>

10,000,000

</td>
<td>

Unlimited

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

5,000

</td>
<td>

30,000,000

</td>
<td>

Unlimited

</td>
</tr>
</tbody>
</table>

Lyria 4 doesn't support the [Batch API](/docs/batch-api),
[Flex inference](/docs/flex-inference), or
[Priority inference](/docs/priority-inference).

### Gemini Live 1 rate limits {#gemini-live-1}

[`gemini-live-1`](/docs/models/gemini-live-1) enforces the following standard
interactive rate limits on the
[Live Interactions API](/docs/live-api/live-interactions) and
`BidiGenerateContent` (alongside shared concurrent-session caps of 5 on the
Free tier and 100 / 250 / 1,000 across Paid Tiers 1 to 3; check live per-project
limits in the
[Google AI Studio rate limits dashboard](https://aistudio.google.com/rate-limit)):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

5

</th>
<th>

65,000

</th>
<th>

20

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

150

</td>
<td>

250,000

</td>
<td>

5,000

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

300

</td>
<td>

600,000

</td>
<td>

15,000

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

1,000

</td>
<td>

5,000,000

</td>
<td>

50,000

</td>
</tr>
</tbody>
</table>

### Gemini Live Duplex 1 rate limits {#gemini-live-duplex-1}

[`gemini-live-duplex-1`](/docs/models/gemini-live-duplex-1) (released on `v1beta`)
enforces tiered concurrent-session and rate limits on the
[Live Interactions API](/docs/live-api/live-interactions). Exceeding a
concurrent-session or token limit returns a `RESOURCE_EXHAUSTED` error (HTTP
`429` on REST and WebRTC handshakes, WebSocket close code `1011`, or a JSON
`error` event with code `rate_limit_exceeded`, `quota_exceeded`, or
`too_many_requests`). Check your project's active per-project concurrent-session
and token limits in the
[Google AI Studio rate limits dashboard](https://aistudio.google.com/rate-limit).

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Concurrent active sessions

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

1

</th>
<th>

5

</th>
<th>

65,000

</th>
<th>

5

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

10

</td>
<td>

10

</td>
<td>

200,000

</td>
<td>

500

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

25

</td>
<td>

25

</td>
<td>

1,000,000

</td>
<td>

Unlimited

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

50

</td>
<td>

50

</td>
<td>

2,000,000

</td>
<td>

Unlimited

</td>
</tr>
</tbody>
</table>

### Gemini 4 Live rate limits {#gemini-4-live}

The following standard interactive rate limits apply to
[`gemini-4-live`](/docs/models/gemini-4-live) on the
[Gemini Live API](/docs/live-api):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not set

</th>
<th>

65,000

</th>
<th>

Not set

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

Not set

</td>
<td>

250,000

</td>
<td>

Not set

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

Not set

</td>
<td>

600,000

</td>
<td>

Not set

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

Not set

</td>
<td>

15,000,000

</td>
<td>

Not set

</td>
</tr>
</tbody>
</table>

### Gemini 4 Live Translate rate limits {#gemini-4-live-translate}

The following standard interactive rate limits apply to
[`gemini-4-live-translate`](/docs/models/gemini-4-live-translate) on the
[Gemini Live API](/docs/live-api/live-translate):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not set

</th>
<th>

20,000

</th>
<th>

Not set

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

Not set

</td>
<td>

100,000

</td>
<td>

Not set

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

Not set

</td>
<td>

1,000,000

</td>
<td>

Not set

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

Not set

</td>
<td>

5,000,000

</td>
<td>

Not set

</td>
</tr>
</tbody>
</table>

### Gemini Omni Flash rate limits {#gemini-omni-flash-rate-limits}

The following standard interactive rate limits apply to
[`gemini-omni-1.2-flash`](/docs/models/gemini-omni-flash):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not supported

</th>
<th>

Not supported

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

8

</td>
<td>

40

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

16

</td>
<td>

200

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

40

</td>
<td>

2,000

</td>
</tr>
</tbody>
</table>

### Genie 4 rate limits {#genie-4}

The following concurrent session and daily request limits apply to
[`genie-4`](/docs/models/genie-4) on the [Interactions API](/docs/genie):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Concurrent active sessions

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

Not supported

</th>
<th>

Not supported

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

2

</td>
<td>

50

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

5

</td>
<td>

250

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

10

</td>
<td>

1,000

</td>
</tr>
</tbody>
</table>

Real-time in-session control messages (`user_action` and mid-session `input`
events) do not consume separate RPM or RPD quota. Genie 4 doesn't support the
[Batch API](/docs/batch-api), [Flex inference](/docs/flex-inference), or
[Priority inference](/docs/priority-inference).

### Gemini Decision 2 rate limits {#gemini-decision-2}

The following standard interactive rate limits apply to
[Gemini Decision 2](/docs/models/gemini-decision-2) on the
[Decisions API](/docs/decisions-api):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

200

</th>
<th>

50,000

</th>
<th>

10,000

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

4,500

</td>
<td>

3,000,000

</td>
<td>

150,000

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

15,000

</td>
<td>

12,000,000

</td>
<td>

Unlimited

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

90,000

</td>
<td>

60,000,000

</td>
<td>

Unlimited

</td>
</tr>
</tbody>
</table>

Gemini Decision 2 doesn't support the [Batch API](/docs/batch-api) or Flex or
Priority inference.

### Gemini Decision 1 rate limits {#gemini-decision}

The following standard interactive rate limits apply to
[Gemini Decision 1](/docs/models/gemini-decision-1) on the
[Decisions API](/docs/decisions-api):

<table>
<thead>
<tr>
<th>

Usage tier

</th>
<th>

Requests per minute (RPM)

</th>
<th>

Tokens per minute (TPM)

</th>
<th>

Requests per day (RPD)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Free

</th>
<th>

200

</th>
<th>

50,000

</th>
<th>

10,000

</th>
</tr>
<tr>
<td>

Tier 1

</td>
<td>

4,500

</td>
<td>

3,000,000

</td>
<td>

150,000

</td>
</tr>
<tr>
<td>

Tier 2

</td>
<td>

15,000

</td>
<td>

12,000,000

</td>
<td>

Unlimited

</td>
</tr>
<tr>
<td>

Tier 3

</td>
<td>

90,000

</td>
<td>

60,000,000

</td>
<td>

Unlimited

</td>
</tr>
</tbody>
</table>

Gemini Decision 1 doesn't support the [Batch API](/docs/batch-api) or Flex or
Priority inference.

## Priority inference rate limits {#priority}

[Priority](/docs/priority-inference) consumption holds its own rate
limits even though consumption is counted towards overall interactive traffic
rate limits. **Default rate limits are: 0.3x the [standard rate limit](https://aistudio.google.com/rate-limit) for each model and tier**

## Batch API rate limits {#batch-api}

[Batch API](/docs/batch-api) requests are subject to their own rate
limits, separate from the non-batch API calls.

* **Concurrent batch requests:** 100
* **Input file size limit:** 2GB
* **File storage limit:** 20GB
* **Enqueued tokens per model:** The **Batch enqueued tokens** table lists the
  maximum number of tokens that can be enqueued for batch processing across
  all your active batch jobs for a given model.

Tier 1

<table>
<thead>
<tr>
<th>

Model

</th>
<th>

Batch enqueued tokens

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Gemini 4 Carbon

</th>
<th>

5,000,000

</th>
</tr>
<tr>
<td>

Gemini 4 Neon

</td>
<td>

5,000,000

</td>
</tr>
<tr>
<td>

Gemini Helium

</td>
<td>

3,000,000

</td>
</tr>
<tr>
<td>

Gemini 4 Hydrogen

</td>
<td>

3,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Pro Preview

</td>
<td>

5,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.8 Flash

</td>
<td>

3,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.6 Flash

</td>
<td>

3,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.5 Flash-Lite

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite Preview

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Pro TTS

</td>
<td>

25,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Image Preview

</td>
<td>

3,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash TTS

</td>
<td>

100,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Lite

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Lite Preview

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash Image

</td>
<td>

3,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash Lite

</td>
<td>

10,000,000

</td>
</tr>
<tr>
<td>

Gemini Nano Banana 3 🍌

</td>
<td>

2,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Image Preview 🍌

</td>
<td>

1,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite Image 🍌

</td>
<td>

2,000,000

</td>
</tr>
<tr>
<td>

Gemini 3 Pro Image Preview 🍌

</td>
<td>

2,000,000

</td>
</tr>
<tr>
<td>

Gemini Embedding

</td>
<td>

500,000

</td>
</tr>
</tbody>
</table>

Tier 2

<table>
<thead>
<tr>
<th>

Model

</th>
<th>

Batch enqueued tokens

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Gemini 4 Carbon

</th>
<th>

500,000,000

</th>
</tr>
<tr>
<td>

Gemini 4 Neon

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini Helium

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 4 Hydrogen

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Pro Preview

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.5 Flash-Lite

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite Preview

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.8 Flash

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.6 Flash

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Pro TTS

</td>
<td>

100,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Image Preview

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash TTS

</td>
<td>

100,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Lite

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Lite Preview

</td>
<td>

500,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash Image

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash Lite

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini Nano Banana 3 🍌

</td>
<td>

400,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Image Preview 🍌

</td>
<td>

250,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite Image 🍌

</td>
<td>

270,000,000

</td>
</tr>
<tr>
<td>

Gemini 3 Pro Image Preview 🍌

</td>
<td>

270,000,000

</td>
</tr>
<tr>
<td>

Gemini Embedding

</td>
<td>

5,000,000

</td>
</tr>
</tbody>
</table>

Tier 3

<table>
<thead>
<tr>
<th>

Model

</th>
<th>

Batch enqueued tokens

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Gemini 4 Carbon

</th>
<th>

1,000,000,000

</th>
</tr>
<tr>
<td>

Gemini 4 Neon

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini Helium

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 4 Hydrogen

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Pro Preview

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.5 Flash-Lite

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite Preview

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.8 Flash

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.6 Flash

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Pro TTS

</td>
<td>

1,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Image Preview

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash TTS

</td>
<td>

4,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Lite

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.5 Flash Lite Preview

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash

</td>
<td>

5,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash Image

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 2.0 Flash Lite

</td>
<td>

5,000,000,000

</td>
</tr>
<tr>
<td>

Gemini Nano Banana 3 🍌

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Image Preview 🍌

</td>
<td>

750,000,000

</td>
</tr>
<tr>
<td>

Gemini 3.1 Flash Lite Image 🍌

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini 3 Pro Image Preview 🍌

</td>
<td>

1,000,000,000

</td>
</tr>
<tr>
<td>

Gemini Embedding

</td>
<td>

10,000,000

</td>
</tr>
</tbody>
</table>

## How to upgrade to the next tier {#how-to-upgrade-to-the-next-tier}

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

## Request a rate limit increase {#request-rate-limit-increase}

Each model variation has an associated rate limit (requests per minute, RPM).
For details on those rate limits, see the
[AI Studio Rate Limit](https://aistudio.google.com/rate-limit) page.

If you need an unlimited billing tier cap or custom rate limits beyond Tier 3,
submit a request using the form below.

[Request paid tier rate limit increase](https://forms.gle/ETzX94k8jf7iSotH9)

We offer no guarantees about increasing your rate limit, but we'll do our best
to review your request.
