> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.1 Flash image

**Nano Banana 2** provides high-quality image generation and conversational
editing at a mainstream price point and low latency. It serves as the
high-efficiency counterpart to [Gemini 3 Pro Image](/docs/models/gemini-3-pro-image), optimized for speed and
high-volume developer use cases.

**Key updates:**

* New output resolution options:
  * New support for 0.5K, 2K and 4K, default 1K

* New Image Search Grounding:
  * Integration of both text and image search results to inform generation with
    real-time web data

  * Supported with Thinking on or off


* New 1:4, 4:1, 1:8 and 8:1 aspect ratios
* Improved aspect ratio adherence
* Improved image quality and consistency
* Improved i18n text rendering

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-3.1-flash-image)

## Documentation {#documentation}

Visit the [Image generation](/docs/image-generation) page for full
coverage of features and capabilities.

## gemini-3.1-flash-image {#gemini-31-flash-image}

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

`gemini-3.1-flash-image`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, Video, and PDF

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
131,072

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

*   Stable: `gemini-3.1-flash-image`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

February 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-1-flash-image/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-3.1-flash-image#pricing) below.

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

$0.50 (text/image)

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

$3 (text and thinking)    
$60.00 (images)    
Equivalent to $0.045 per 0.5K image    
$0.067 per 1K image,    
$0.101 per 2K image,    
and $0.151 per 4K image.

</td>
</tr>
<tr>
<td>

Grounding with Google Web and Image Search**

</td>
<td>

Not available***

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests for text and image-based grounding (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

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

* Image output is priced at $60 per 1,000,000 tokens. Output
images at 0.5K (512px) consume 747 tokens and are equivalent to $0.045 per
image. Output images at 1K (1024x1024px) consume 1120 tokens and are equivalent
to $0.067 per image. Output images at 2K (2048x2048px) consume 1680 tokens and
are equivalent to $0.101 per image. Output images at 4K (4096x4096px) consume
2520 tokens and are equivalent to $0.151 per image.

** A customer-submitted request to Gemini may result in one
or more queries to Google Search. You will be charged for each individual search
query performed. Retrieved context (text or images) provided by Grounding with
Google Search is not charged as input tokens.

*** Can be tested in Google AI Studio.
