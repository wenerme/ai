> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 4 Carbon

Gemini 4 Carbon (`gemini-4-carbon`) is our most capable reasoning model, built for complex software engineering, mathematical and scientific problem solving, high factual accuracy, autonomous multi-step agents, and long decode up to 1M tokens.

[Try in Google AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-4-carbon)

> **Info:**
>
> Use your coding agent to migrate to Gemini 4 Carbon:
>
> ```prompt
> Migrate this project to gemini-4-carbon using https://aistudio.google.com/docs/models/gemini-4-carbon.md and https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-api-dev/SKILL.md. Ask me to confirm which files or directories to edit first.
> ```

## Documentation {#documentation}

Visit the [What's new in Gemini 4 Carbon](/docs/whats-new-gemini-4-carbon) page
for full coverage of features, API changes, and migration guidance, or read [Choosing a model](/docs/choosing-a-model) to compare Carbon against Neon, Hydrogen, and Flash-Lite.

## gemini-4-carbon {#gemini-4-carbon}

<table>
<thead>
<tr>
<th>

Property

</th>
<th>

Description

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Model code

</th>
<th>

`gemini-4-carbon`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, Video, Audio, and [Documents](/docs/document-processing) (PDF, Office, OpenDocument)

**Output**
Text

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Context window (unified input and output token limit)**
1,048,576

**Max output**
65,536 (default synchronous) / up to 1,048,576 (with [long decode](/docs/long-decode))

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Agentic video understanding**](/docs/video-understanding#agentic-video-understanding)

Supported (defaults to static)

[**Audio generation**](/docs/speech-generation)

not-supported

[**Code execution**](/docs/code-execution)

supported

[**Computer use**](/docs/computer-use)

supported

[**Context caching**](/docs/caching)

Supported (Implicit only)

Note: Explicit caching is not supported.

[**File search**](/docs/file-search)

supported

[**Function calling**](/docs/function-calling)

supported

[**Grounding with Google Maps**](/docs/maps-grounding)

supported

[**Grounding with Google Search**](/docs/google-search)

supported

[**Image generation**](/docs/image-generation)

not-supported

[**Live API**](/docs/live-api)

not-supported

[**Structured outputs**](/docs/structured-output)

supported

[**Thinking**](/docs/thinking)

Supported (low, medium, high)

[**Tool retrieval**](/docs/tool-retrieval)

Supported (Preview)

[**URL context**](/docs/url-context)

supported

</td>
</tr>
<tr>
<td>

Consumption options

</td>
<td>

[**Batch API**](/docs/batch-api)

supported

[**Flex inference**](/docs/flex-inference)

supported

[**Priority inference**](/docs/priority-inference)

supported

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   Stable: `gemini-4-carbon`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

November 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-4-carbon/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-4-carbon#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

> **Note:**
>
> Gemini 4 Carbon is not available on the Free tier. Every token the model processes is counted and billed, including thinking tokens and internal tool system instructions and function declarations when using grounding.

Standard

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$4.00

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$20.00

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.20   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

</td>
</tr>
<tr>
<td>

Grounding with Google Maps

</td>
<td>

Not available

</td>
<td>

5,000 requests per month (free, shared across all Gemini 3 and newer models), then $14 / 1,000
search queries.

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

Not available

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

* A customer-submitted request to Gemini may result in one or
more queries to Google Search. You will be charged for each individual search
query performed.


Batch

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$2.00

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$10.00

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.10   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

Not available

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

Flex

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$2.00

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$10.00

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.10   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

Not available

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

Priority

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$7.20

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$36.00

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.36   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

</td>
</tr>
<tr>
<td>

Grounding with Google Maps

</td>
<td>

Not available

</td>
<td>

5,000 requests per month (free, shared across all Gemini 3 and newer models), then $14 / 1,000
search queries.

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

Not available

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

* A customer-submitted request to Gemini may result in one or
more queries to Google Search. You will be charged for each individual search
query performed.


Contributor

> **Note:**
>
> The Gemini API Contributor Tier is invite-only and gives you 50% off Standard
> token rates. In exchange, Google may use your prompts and responses on
> participating models to improve our products. Speed and reliability match
> [Standard Tier inference](/docs/optimization). If you're eligible, you'll
> receive an email invite and see a banner in Google AI Studio.

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD*

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$2.00

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$10.00

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.10   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

Not available

</td>
<td>

[Yes](/docs/logs-policy#contributor-tier)

</td>
</tr>
</tbody>
</table>

* Discounts and model availability are subject to change.
