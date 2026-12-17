> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.6 Flash

> **Note:**
>
> Gemini 3.6 Flash (`gemini-3.6-flash`) is a previous-generation Flash model that
> remains available for production use. For our newest Flash model, see
> [Gemini 3.8 Flash](/docs/models/gemini-3.8-flash).

Gemini 3.6 Flash provides sustained frontier-level intelligence optimized for
real-world tasks at a higher speed and lower cost. Designed for the agentic era,
it excels at code generation, agentic execution, and spatial reasoning. This model is particularly effective for rapid agentic loops involving
complex coding cycles and iterations.

[Try in Google AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-3.6-flash)

## Documentation {#documentation}

Visit the
[What's new in Gemini 3.6 Flash and 3.5 Flash-Lite](/docs/whats-new-gemini-3.6)
page for full coverage of features and capabilities.

## gemini-3.6-flash {#gemini-36-flash}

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

`gemini-3.6-flash`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, Video, Audio, and PDF

**Output**
Text

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
1,048,576

**Output token limit**
65,536

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Audio generation**](/docs/speech-generation)

not-supported

[**Code execution**](/docs/code-execution)

supported

[**Computer use**](/docs/computer-use)

supported

[**Context caching**](/docs/caching)

supported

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

supported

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

*   Stable: `gemini-3.6-flash`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

July 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-6-flash/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-3.6-flash#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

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

Free of charge

</th>
<th>

$0.75 through December 31, 2026.   
$1.50 starting January 1, 2027.

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Free of charge

</td>
<td>

$3.75 through December 31, 2026.   
$7.50 starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Free of charge

</td>
<td>

$0.075 through December 31, 2026.   
$0.15 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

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

$0.375 through December 31, 2026.   
$0.75 starting January 1, 2027.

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

$1.875 through December 31, 2026.   
$3.75 starting January 1, 2027.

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

$0.0375 through December 31, 2026.   
$0.075 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

[Yes](/docs/terms)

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

$0.375 through December 31, 2026.   
$0.75 starting January 1, 2027.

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

$1.875 through December 31, 2026.   
$3.75 starting January 1, 2027.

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

$0.0375 through December 31, 2026.   
$0.075 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

[Yes](/docs/terms)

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

Free of charge

</th>
<th>

$1.35 through December 31, 2026.   
$2.70 starting January 1, 2027.

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Free of charge

</td>
<td>

$6.75 through December 31, 2026.   
$13.50 starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Free of charge

</td>
<td>

$0.135 through December 31, 2026.   
$0.27 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

[Yes](/docs/terms)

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

** Can be tested in Google AI Studio.
