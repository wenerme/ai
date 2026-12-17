> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 2.5 Flash-Lite

> **Note:**
>
> To ensure reliable performance for everyone, we are limiting access to the 2.5
> models to users who have actively used them in the past. `gemini-2.5-flash-lite`
> is not deprecated and will continue to be served until further notice through
> the API. For any new projects, use our latest models: Gemini 4 Hydrogen or 3.5
> Flash-Lite. This helps us maintain sufficient capacity for both ongoing legacy
> workflows and new applications.

Our most cost-efficient multimodal model, offering the fastest performance for
high-frequency, lightweight tasks. Gemini 2.5 Flash-Lite is best for high-volume
classification, simple data extraction, and extremely low-latency applications
where budget and speed are the primary constraints.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-2.5-flash-lite)

## gemini-2.5-flash-lite {#gemini-25-flash-lite}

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

`gemini-2.5-flash-lite`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, image, video, audio, PDF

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

*   Stable: `gemini-2.5-flash-lite`
*   Shut down: [gemini-2.5-flash-lite-preview-09-2025](/docs/models/gemini-2.5-flash-lite-preview-09-2025)

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

July 2025

</td>
</tr>
<tr>
<td>

Knowledge cutoff

</td>
<td>

January 2025

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-2.5-flash-lite#pricing) below.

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

Input price (text, image, video)

</th>
<th>

Free of charge

</th>
<th>

$0.10 (text / image / video)    
$0.30 (audio)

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

$0.40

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

$0.01 (text / image / video)    
$0.03 (audio)    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search

</td>
<td>

Free of charge, up to 500 RPD (limit shared with Flash RPD)

</td>
<td>

1,500 RPD (free, limit shared with Flash RPD), then $35 / 1,000 grounded
prompts

</td>
</tr>
<tr>
<td>

Grounding with Google Maps

</td>
<td>

500 RPD

</td>
<td>

1,500 RPD (free), then $25 / 1,000 grounded prompts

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

Input price (text, image, video)

</th>
<th>

Not available

</th>
<th>

$0.05 (text / image / video)    
$0.15 (audio)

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

$0.20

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

$0.01 (text / image / video)    
$0.03 (audio)    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search

</td>
<td>

Not available

</td>
<td>

1,500 RPD (free, limit shared with Flash RPD), then $35 / 1,000 grounded
prompts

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

Not available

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

Input price (text, image, video)

</th>
<th>

Not available

</th>
<th>

$0.05 (text / image / video)    
$0.15 (audio)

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

$0.20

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

$0.01 (text / image / video)    
$0.03 (audio)    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search

</td>
<td>

Not available

</td>
<td>

1,500 RPD (free, limit shared with Flash RPD), then $35 / 1,000 grounded
prompts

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

Not available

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

Input price (text, image, video)

</th>
<th>

Free of charge

</th>
<th>

$0.18 (text / image / video)    
$0.54 (audio)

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

$0.72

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

$0.018 (text / image / video)    
$0.054 (audio)    
$1.80 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search

</td>
<td>

Free of charge, up to 500 RPD (limit shared with Flash RPD)

</td>
<td>

1,500 RPD (free, limit shared with Flash RPD), then $35 / 1,000 grounded
prompts

</td>
</tr>
<tr>
<td>

Grounding with Google Maps

</td>
<td>

500 RPD

</td>
<td>

1,500 RPD (free), then $25 / 1,000 grounded prompts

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
