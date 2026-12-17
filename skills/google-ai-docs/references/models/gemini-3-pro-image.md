> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3 Pro image

**Nano Banana Pro** is a sophisticated reasoning-driven engine for
professional-grade image editing and generation, offering studio-quality
precision and advanced creative control. Nano Banana Pro is best for complex
graphic design, high-fidelity product mockups, and factual data visualizations
that require accurate text rendering and real-world grounding via Google Search.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-3-pro-image)

## Documentation {#documentation}

Visit the [Image generation](/docs/image-generation) page for full
coverage of features and capabilities.

## gemini-3-pro-image {#gemini-3-pro-image}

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

`gemini-3-pro-image`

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

supported

[**Image generation**](/docs/image-generation)

supported

[**Live API**](/docs/live-api)

not-supported

[**Structured outputs**](/docs/structured-output)

not-supported

[**Thinking**](/docs/thinking)

supported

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

*   Stable: `gemini-3-pro-image`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

November 2025

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-pro-image/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-3-pro-image#pricing) below.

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

Not available

</th>
<th>

$2.00 (text/image),    
equivalent to $0.0011 per image*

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

$12.00 (text and thinking)    
$120.00 (images)    
Equivalent to $0.134 per 1K/2K image    
and $0.24 per 4K image

</td>
</tr>
<tr>
<td>

Grounding with Google Search***

</td>
<td>

Not available****

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

N/A

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

* Image input is set at 560 tokens or $0.0011 per image.

** Image output is priced at $120 per 1,000,000 tokens.
Output images from 1024x1024px (1K) and up to 2048x2048px (2K) consume 1120
tokens and are equivalent to $0.134 per image. Output images up to 4096x4096px
(4K) consume 2000 tokens and are equivalent to $0.24 per image.

*** A customer-submitted request to Gemini may result in one
or more queries to Google Search. You will be charged for each individual search
query performed.

**** Can be tested in Google AI Studio.
