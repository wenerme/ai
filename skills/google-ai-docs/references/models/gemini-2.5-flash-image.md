> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 2.5 Flash image (Nano Banana)

Our best engine for high-velocity visual creation, offering state-of-the-art
speed and efficiency. Gemini 2.5 Flash Image, also known as Nano Banana, is best
for high-volume generation, conversational image editing, and low-latency
creative workflows that require native multimodal understanding.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-2.5-flash-image)

## Documentation {#documentation}

Visit the [Image generation](/docs/image-generation) guide for full
coverage of features and capabilities.

## gemini-2.5-flash-image {#gemini-25-flash-image}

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

`gemini-2.5-flash-image`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Image and Text

**Output**
Image and Text

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
65,536

**Output token limit**
32,768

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

not-supported

[**Context caching**](/docs/caching)

not-supported

[**File search**](/docs/file-search)

not-supported

[**Function calling**](/docs/function-calling)

not-supported

[**Grounding with Google Maps**](/docs/maps-grounding)

not-supported

[**Grounding with Google Search**](/docs/google-search)

not-supported

[**Image generation**](/docs/image-generation)

supported

[**Live API**](/docs/live-api)

not-supported

[**Structured outputs**](/docs/structured-output)

not-supported

[**Thinking**](/docs/thinking)

not-supported

[**URL context**](/docs/url-context)

not-supported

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

not-supported

[**Priority inference**](/docs/priority-inference)

not-supported

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   Stable: `gemini-2.5-flash-image`
*   Deprecated: `gemini-2.5-flash-image-preview`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

October 2025

</td>
</tr>
<tr>
<td>

Knowledge cutoff

</td>
<td>

June 2025

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-2.5-flash-image#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

Text output is priced at $2.50 per 1M tokens ($1.25 per 1M tokens for Batch and
Flex, and $4.50 per 1M tokens for Priority).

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

$0.30 (text / image)

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Not available

</td>
<td>

$0.039 per image*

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

$0.15 (text / image)

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Not available

</td>
<td>

$0.0195 per image*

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

$0.15 (text / image)

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Not available

</td>
<td>

$0.0195 per image*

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

Not available

</th>
<th>

$0.54 (text / image)

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Not available

</td>
<td>

$0.0702 per image*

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

* Image output is priced at $30 per 1,000,000 tokens. Output
images up to 1024x1024px consume 1290 tokens and are equivalent to $0.039 per
image.
