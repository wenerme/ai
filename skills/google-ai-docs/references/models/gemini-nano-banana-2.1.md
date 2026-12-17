> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Nano Banana 2.1

**Gemini Nano Banana 2.1** (`gemini-nano-banana-2.1`) is a high-efficiency image
generation and conversational editing model. An update to Nano Banana 2
([Gemini 3.1 Flash Image](/docs/models/gemini-3.1-flash-image)), it maintains
Flash-level speed and cost efficiency while delivering significant improvements
in visual quality, prompt adherence, multi-turn character consistency, and text
rendering. It serves as the more efficient counterpart to
[Gemini 3 Pro Image](/docs/models/gemini-3-pro-image) (Nano Banana Pro). For new
projects that need native alpha transparency, layer decomposition, or object
segmentation, use [Gemini Nano Banana 3](/docs/models/gemini-nano-banana-3)
(`gemini-nano-banana-3`).

**Key updates:**

*   Improved visual quality and realism across `1K`, `2K`, and `4K` output
    resolutions (default `1K`)
*   Fixed tiling artifacts on wide and panoramic aspect ratios (`1:4`, `4:1`,
    `1:8`, `8:1`) at `2K` and `4K` resolutions
*   Enhanced text rendering and infographic layout accuracy
*   Multi-image fusion supporting up to 14 reference images (character
    consistency for up to 4 characters and object fidelity for up to 10 objects)
*   Grounding with Google Web and Image Search
*   Configurable Thinking levels (`minimal`, `medium` default, and `high`)

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-nano-banana-2.1)

> **Info:**
>
> Use your coding agent to migrate to Gemini Nano Banana 2.1:
>
> ```prompt
> Migrate this project's image generation code to gemini-nano-banana-2.1 using https://aistudio.google.com/docs/models/gemini-nano-banana-2.1.md and https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-api-dev/SKILL.md. Ask me to confirm which files or directories to edit first.
> ```

## Documentation {#documentation}

Visit the [Image generation](/docs/image-generation) page for full coverage of
features and capabilities.

## gemini-nano-banana-2.1 {#gemini-nano-banana-2-1}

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

`gemini-nano-banana-2.1`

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

Read the [model version patterns](/docs/models#model-versions) for more
details.

*   Stable: `gemini-nano-banana-2.1`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

October 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-nano-banana-2.1#pricing) below.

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

$1.50 (text/image/video)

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

$7.50 (text and thinking)    
$30.00 (images)    
Equivalent to $0.0336 per 1K image,    
$0.0504 per 2K image,    
and $0.113 per 4K image*.

</td>
</tr>
<tr>
<td>

Grounding with Google Web and Image Search**

</td>
<td>

Not available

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

$0.75 (text/image/video)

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

$3.75 (text and thinking)    
$15.00 (images)    
Equivalent to $0.0168 per 1K image,    
$0.0252 per 2K image,    
and $0.0567 per 4K image*.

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

* Image output is priced at $30 per 1,000,000 tokens
(Standard) and $15 per 1,000,000 tokens (Batch). Output images at 1K
(1024x1024px) consume 1120 tokens and are equivalent to $0.0336 per image.
Output images at 2K (2048x2048px) consume 1680 tokens and are equivalent to
$0.0504 per image. Output images at 4K (4096x4096px) consume 3780 tokens and are
equivalent to $0.113 per image.

** A customer-submitted request to Gemini may result in one
or more queries to Google Search. You will be charged for each individual search
query performed. Retrieved context (text or images) provided by Grounding with
Google Search is not charged as input tokens.
