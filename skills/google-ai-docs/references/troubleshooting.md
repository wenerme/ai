> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Troubleshooting guide

Use this guide to help you diagnose and resolve common issues that arise when
you call the Gemini API. You may encounter issues from either
the Gemini API backend service or the client SDKs. Our client SDKs are
open sourced in the following repositories:

* [python-genai](https://github.com/googleapis/python-genai)
* [js-genai](https://github.com/googleapis/js-genai)
* [go-genai](https://github.com/googleapis/go-genai)

If you encounter API key issues, verify that you have set up
your API key correctly per the [API key setup guide](/docs/api-key).

## Error codes {#error-codes}

For a complete reference of all error codes, including HTTP status codes,
generation blocked codes, and content error codes, see the
[API errors](/docs/api-errors) page.

## Tool retrieval errors {#tool-retrieval-errors}

Requests that use [tool retrieval](/docs/tool-retrieval) return `400` in these
cases:

*   A tool sets `defer_loading: true`, but the request has no server-side
    `{"type": "tool_search"}` tool. Add one, or remove `defer_loading`.
    `defer_loading` doesn't work with a client-side `tool_search`. On follow-up
    requests, send the full `tools` array again, including `tool_search`.
*   The `tools` array declares more than one `tool_search`. Declare exactly
    one.
*   A client-side `tool_search` is missing the required `name` or
    `description` field, or a server-side `tool_search` sets `name`,
    `description`, or `parameters`.
*   A function sets `short_description` without `defer_loading: true`.
*   The model doesn't support deferred loading. See
    [supported models](/docs/tool-retrieval#supported-models).
*   In a stateless request (`store=false`), the history is missing the
    `tool_search_call` and `tool_search_result` steps for a deferred tool. This
    error appears on the second call, after you send a `function_result`. Send
    back every retrieval step unchanged, including its `signature`. See
    [Stateless conversations](/docs/tool-retrieval#stateless).
*   In a stateless request, a `tool_search_call` or `tool_search_result` step
    is missing its `signature` field (`Tool call part is missing
    thought_signature.` or `Tool response part is missing
    thought_signature.`). Send the steps back with their `signature` values
    unchanged.
*   The model called a deferred function that no search loaded, and you sent
    back its `function_result`. This usually happens when the function's name
    appears in your system instructions or in another tool's output. Don't
    defer tools that you mention by name. See
    [Best practices](/docs/tool-retrieval#best-practices).

See [Common errors](/docs/tool-retrieval#errors) for example error messages and
fixes.

Some problems don't return an error. In a multi-turn conversation, the model
might stop finding deferred tools, keep calling only the tools it used in
earlier turns, call functions that the request doesn't declare, or return steps
for internal calls with names that start with `retriever:`. In each case, check
that every request sends the full `tools` array, including chained requests
that use `previous_interaction_id`. The API doesn't store tool declarations
between requests. See
[Send the full tools array on every request](/docs/tool-retrieval#resend-tools).

## Retry strategy {#retry-strategy}

If you receive an error indicating that you should retry your request (such as a `429 RESOURCE_EXHAUSTED` or `503 UNAVAILABLE`), we recommend implementing an exponential backoff strategy. This means you wait a short time before the first retry, and then gradually increase the wait time between subsequent retries.

The official client SDKs for the Gemini API, such as the [Python SDK](https://github.com/googleapis/python-genai), include automatic retry logic with exponential backoff by default for handling transient errors like timeouts, network issues, and rate limits (`429` and `5xx` status codes). For example, the Python SDK automatically retries transient errors up to four times with an initial delay of approximately 1 second and a maximum delay of 60 seconds.

If you are making direct REST API requests or customizing your retry logic, follow these best practices to increase the likelihood of a successful request and prevent overwhelming the service:

* **Use exponential backoff:** Wait a short time before the first retry (for example, 1 second), then increase the delay exponentially (for example, 2s, 4s, 8s).
* **Add jitter:** Add random "jitter" to the delay to help prevent all clients from retrying at the exact same time.
* **Retry on specific errors:** Only retry on transient errors (like `429`, `408`, or `5xx`). Do not retry on client errors (like `400`, `402`, or `403`) as they indicate issues like invalid API keys, depleted Prepay credits, or bad syntax.
* **Set maximum retries:** Define a maximum number of retry attempts to prevent infinite loops.

## Check your API calls for model parameter errors {#check-api}

Verify that your model parameters are within the following values:

| **Model parameter** | **Values (range)** |
| :--- | :--- |
| Candidate count | 1-8 (integer, unsupported on Gemini 3 and 4) |
| Temperature | 0.0-2.0. Gemini 3.5 Flash, Gemini 3.5 Flash-Lite, Gemini 3.6 Flash, Gemini 3.7 Flash, Gemini 3.8 Flash, and Gemini 4 models silently ignore in-range values (HTTP `200` with no warning). Keep at default on earlier Gemini 3 models. |
| Max output tokens | Use the [models page](/docs/models) to determine the maximum number of tokens for the model you are using. |
| TopP | 0.0-1.0. Gemini 3.5 Flash, Gemini 3.5 Flash-Lite, Gemini 3.6 Flash, Gemini 3.7 Flash, Gemini 3.8 Flash, and Gemini 4 models silently ignore in-range values (HTTP `200` with no warning). Keep at default on earlier Gemini 3 models. |
| TopK | Non-negative integer (`generateContent` only). Gemini 3.5 Flash, Gemini 3.5 Flash-Lite, Gemini 3.6 Flash, Gemini 3.7 Flash, Gemini 3.8 Flash, and Gemini 4 models silently ignore in-range values (HTTP `200` with no warning). The Interactions API returns `400` for `top_k`. Keep at default on earlier Gemini 3 models. |

In addition to checking parameter values, make sure you're using the correct
[API version](/api-reference/api-versions) (e.g., `/v1` or `/v1beta`) and
model that supports the features you need. For example, if a feature is in Beta
release, it will only be available in the `/v1beta` API version.

## Check if you have the right model {#check-if}

Verify that you are using a supported model listed on our [models
page](/docs/models).

## Higher latency or token usage with thinking models {#high-latency-or-token-usage}

Higher latency or token usage often occurs because Gemini 3.x models have
thinking enabled by default. Deprecated Gemini 2.5 models also use default
thinking.

Thinking models generate internal reasoning tokens to improve quality. This
reasoning process increases both response latency and total token consumption.

If you prioritize lower latency or need to minimize costs, you can lower the
thinking level or turn off thinking.

For configuration details and code samples, see the
[thinking guide](/docs/thinking#thinking-levels).

## Safety issues {#safety-issues}

If you see a prompt was blocked because of a safety setting in your API call,
review the prompt with respect to the filters you set in the API call.

If you see `BlockedReason.OTHER`, the query or response may violate the [terms
of service](/docs/terms) or be otherwise unsupported.

## Recitation issue {#recitation-issue}

If you see the model stops generating output due to the RECITATION reason, this
means the model output may resemble certain data. To fix this, try to make
prompt / context as unique as possible. For earlier models that support
sampling parameters, you can also use a higher temperature.

> **Note:**
>
> Gemini 3.5 Flash, Gemini 3.5 Flash-Lite, Gemini 3.6 Flash, Gemini 3.7 Flash,
> Gemini 3.8 Flash, all Gemini 4 models, and future releases deprecate
> `temperature`, `top_p`, and `top_k`. These models silently ignore in-range
> custom values with HTTP `200` and no warning (on the Interactions API, `top_k`
> returns `400`). Out-of-range values return `400`, and future models may return
> `400` for any custom value. Remove these parameters from your requests, or keep
> defaults on earlier Gemini 3 models.

## Repetitive tokens issue {#repetitive-tokens}

If you see repeated output tokens, try the following suggestions to help
reduce or eliminate them. Temperature adjustments apply only to earlier models
that support sampling parameters; for Gemini 3 and Gemini 4 models, use the
prompt and system instruction workarounds instead.

| Description | Cause | Suggested workaround |
| :--- | :--- | :--- |
| Repeated hyphens in Markdown tables | This can occur when the contents of the table are long as the model tries to create a visually aligned Markdown table. However, the alignment in Markdown is not necessary for correct rendering. | Add instructions in your prompt to give the model specific guidelines for generating Markdown tables. Provide examples that follow those guidelines. For earlier models that support sampling parameters, you can also try adjusting the temperature (>= 0.8). The following is an example set of guidelines you can add to your prompt to prevent this issue: # Markdown Table Format * Separator line: Markdown tables must include a separator line below the header row. The separator line must use only 3 hyphens per column, for example: \|---\|---\|---\|. Using more hypens like ----, -----, ------ can result in errors. Always use \|:---\|, \|---:\|, or \|---\| in these separator strings. For example: \| Date \| Description \| Attendees \| \|---\|---\|---\| \| 2024-10-26 \| Annual Conference \| 500 \| \| 2025-01-15 \| Q1 Planning Session \| 25 \| * Alignment: Do not align columns. Always use \|---\|. For three columns, use \|---\|---\|---\| as the separator line. For four columns use \|---\|---\|---\|---\| and so on. * Conciseness: Keep cell content brief and to the point. * Never pad column headers or other cells with lots of spaces to match with width of other content. Only a single space on each side is needed. For example, always do "\| column name \|" instead of "\| column name \|". Extra spaces are wasteful. A markdown renderer will automatically take care displaying the content in a visually appealing form. |
| Repeated tokens in Markdown tables | Similar to the repeated hyphens, this occurs when the model tries to visually align the contents of the table. The alignment in Markdown is not required for correct rendering. | Try adding instructions like the following to your system prompt: FOR TABLE HEADINGS, IMMEDIATELY ADD ' \|' AFTER THE TABLE HEADING. For earlier models that support sampling parameters, try a higher temperature (>= 0.8) to reduce repetitions in the output. |
| Repeated newlines (`\n`) in structured output | When the model input contains unicode or escape sequences like `\u` or `\t`, it can lead to repeated newlines. | Check for and replace forbidden escape sequences with UTF-8 characters in your prompt. For example, `\u` escape sequence in your JSON examples can cause the model to use them in its output too. Instruct the model on allowed escapes. Add a system instruction like this: In quoted strings, the only allowed escape sequences are \\, \n, and \". Instead of \u escapes, use UTF-8. |
| Repeated text in using structured output | When the model output has a different order for the fields than the defined structured schema, this can lead to repeating text. | Don't specify the order of fields in your prompt. Make all output fields required. |
| Repetitive tool calling | This can occur if the model loses the context of previous thoughts and/or call an unavailable endpoint that it's forced to. | Instruct the model to maintain state within its thought process. Add this to the end of your system instructions: When thinking silently: ALWAYS start the thought with a brief (one sentence) recap of the current progress on the task. In particular, consider whether the task is already done. |
| Repetitive text that's not part of structured output | This can occur if the model gets stuck on a request that it can't resolve. | If thinking is turned on, avoid giving explicit orders for how to think through a problem in the instructions. Just ask for the final output. For earlier models that support sampling parameters, try a higher temperature >= 0.8. Add instructions like "Be concise", "Don't repeat yourself", or "Provide the answer once". |

## Project restricted or unavailable {#project-unavailable}

Your API requests may return `403 PERMISSION_DENIED` ("Your project has been
denied access"). Your project status in
[Google AI Studio](https://aistudio.google.com/) may also show **Verification
needed**, **Restricted**, **Free tier unavailable**, **Billing issue**, or
**Unavailable**. The following sections describe how to troubleshoot
each type. Refer to the section that applies to your project:

### Project or account verification required {#verification-required}

If your project shows **Verification needed** or returns `403 PERMISSION_DENIED`
with `FREE_TIER_VERIFICATION_REQUIRED`, or if Google AI Studio asks you to
verify your account after unusual activity, do one of the following:

*   Follow [Project and account verification](/docs/verification) to verify
    with a mobile device in Google AI Studio.
*   [Set up billing](/docs/billing#setup-billing) to use the paid tier without
    verifying a device.

### Gemini API free tier unavailability {#free-tier-unavailable}

Not all Google Cloud projects or accounts are eligible for the Gemini API free
tier. If your project is restricted from using the free tier:

*   **Creating a new API key in the same project won't resolve the error.**
    Google evaluates eligibility at the Google Cloud project level.
*   **To use the Gemini API with this project, you must upgrade to the paid
    tier** by linking an active
    [Cloud Billing account](https://aistudio.google.com/billing).
*   Note: Upgrading a project to the paid tier doesn't unlock free-tier quota.
    Google bills paid-tier usage according to
    [Gemini API pricing](/docs/pricing), or deducts it from eligible Google
    Cloud credits.

### Cloud Billing account payment or verification issue {#payment-needed}

If your project is already linked to a Cloud Billing account and shows **Billing
issue** (or returns `403 PERMISSION_DENIED` citing a payment or verification
issue):

*   Visit the [AI Studio Billing page](https://aistudio.google.com/billing) or
    the [Google Cloud Billing Console](https://console.cloud.google.com/billing)
    to review any verification prompts, update your payment method, or resolve
    a past-due balance.
*   Once your billing account is back in good standing, your project regains
    API access automatically.

### Leaked or blocked API keys {#api-key-leaked-or-blocked}

If the `403 PERMISSION_DENIED` error states that your API key was reported as
leaked or blocked:

*   Go to the [AI Studio API Keys page](https://aistudio.google.com/apikeys) to
    generate a new API key and update your application credentials.
*   Never embed API keys directly in client-side code or public repositories.

### Project or billing account policy suspension {#policy-suspension}

If Google suspends your Google Cloud project or Cloud Billing account for a
policy violation, check the associated email address. Visit the
[Google Cloud Console](https://console.cloud.google.com/) to review any
suspension notices and follow the
[Project Suspension Guidelines](https://cloud.google.com/resource-manager/docs/project-suspension-guidelines).

> **Note:**
>
> Read-only metadata endpoints such as `models.list` (`GET /v1beta/models`) only
> validate that your API key exists and don't check project tier eligibility or
> billing status. A `200 OK` response from `models.list` doesn't guarantee that
> inference calls (`generateContent`, `streamGenerateContent`, or `interactions`)
> are enabled for your project.

## Blocked or non-working API keys {#api-keys-not-working}

This section describes how to check whether your Gemini API key is blocked
and what to do about it.

### Understand why keys are blocked

We have identified a vulnerability where some API keys may have been publicly
exposed. To protect your data and prevent unauthorized access, we have
proactively blocked these known leaked keys from accessing the Gemini API.

### Confirm if your keys are affected

If your key is known to be leaked, you can no longer use that key with the
Gemini API. You can use [Google AI Studio](/docs/api-key) to see if any of
your API keys are blocked from calling the Gemini API and generate new
keys. You may also see the following error returned when attempting to use
these keys:

```none
Your API key was reported as leaked. Please use another API key.
```

### Action for blocked API keys

You should generate new API keys for your Gemini API integrations using [Google
AI Studio](/docs/api-key). We strongly recommend reviewing your API
key management practices to ensure that your new keys are kept secure and are
not publicly exposed.

### Unexpected charges due to vulnerability

[Submit a billing support case](https://console.cloud.google.com/support/chat).
Our billing team is working on this, and we will communicate updates as soon as
possible.

### Google's security measures for leaked keys

**How is Google going to help secure my account from cost overrun and abuse if
my API keys are leaked?**

- We are moving towards issuing API keys when you request a new key using
  [Google AI Studio](/docs/api-key) that will by default be
  limited to only Google AI Studio and not accept keys from other services.
  This will help prevent any unintended cross-key usage.
- We are defaulting to blocking API keys that are leaked and used with the
  Gemini API, helping prevent abuse of cost and your application data.
- You will be able to find the status of your API keys within [Google AI
  Studio](/docs/api-key) and we will work on communicating
  proactively when we identify your API keys are leaked for immediate action.

## Improve model output {#improve-model}

For higher quality model outputs, explore writing more structured prompts. The
[prompt engineering guide](/docs/prompting-strategies) page
introduces some basic concepts, strategies, and best practices to get you
started.

## Understand token limits {#understand-token}

Read through our [Token guide](/docs/tokens) to better understand how
to count tokens and their limits.

## Known issues {#known-issues}

* The API supports only a number of select languages. Submitting prompts in
  unsupported languages can produce unexpected or even blocked responses. See
  [model detail pages](/docs/models) for
  updates.

## File a bug {#file-bug}

Join the discussion on the
[Google AI developer forum](https://discuss.ai.google.dev)
if you have questions.
