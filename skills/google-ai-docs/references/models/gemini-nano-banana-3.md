> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Nano Banana 3

Gemini Nano Banana 3 (`gemini-nano-banana-3`) is Google's image generation and
editing model with native alpha transparency, layer decomposition, and object
segmentation. The model supports `1K`, `2K`, `4K`, and `8K` output on the
[Interactions API](/docs/interactions-overview) and the `generateContent` API.

**Key updates:**

* Native alpha transparency for RGBA PNG generation and alpha-preserving edits
  with the `response_format.background` field (`"auto"`, `"opaque"`, or
  `"transparent"`) in the Interactions API or the `imageConfig.background` field
  in the `generateContent` API
* Layer decomposition that splits an image into 3 to 6 full-canvas raster
  layers in one request
* Object segmentation for single-object, multi-object, and visual-markup
  cutouts onto transparent backgrounds
* Promptable dense visual perception for pixel-aligned RGB maps, including
  dense instance segmentation, steerable monocular metric depth, and
  camera-space 3D surface normals
* Direct upsampling to `2K`, `4K`, or `8K` while preserving composition and
  aspect ratio with `generation_config.image_config.task: "upscale"` in the
  Interactions API or `imageConfig.task: "UPSCALE"` in the `generateContent` API
* Layered SVG generation returning self-contained editable `image/svg+xml`
  (with live `<text>` and `<g>` groups) plus a flattened PNG preview with
  `generation_config.image_config.task: "svg_layering"` in the Interactions API
  or `imageConfig.task: "SVG_LAYERING"` in the `generateContent` API
* Hard mask-based editing that preserves unmasked pixels using binary PNG masks
  with `ImageMetadata` (`reference_type: "base_image"` and `"mask"` in the
  Interactions API, or `Part.image_metadata.reference_type: "BASE_IMAGE"` and
  `"MASK"` in the `generateContent` API)
* `1K` (default), `2K`, `4K`, and `8K` output resolutions
* Grounding with Google Web and Image Search
* Configurable Thinking levels (`minimal`, `medium` default, and `high`)

[Try in Google AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-nano-banana-3)

## Documentation {#documentation}

Visit the [Image generation](/docs/image-generation) page for full
coverage of features and capabilities.

## gemini-nano-banana-3 {#gemini-nano-banana-3}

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

`gemini-nano-banana-3`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, and Video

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

*   Stable: `gemini-nano-banana-3`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

December 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See the [Pricing](/docs/models/gemini-nano-banana-3#pricing) section.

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
$0.113 per 4K image,    
and $0.3402 per 8K image.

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
$0.0567 per 4K image,    
and $0.1701 per 8K image.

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
(1024x1024px) consume 1,120 tokens ($0.0336 per image for Standard, $0.0168 for
Batch). Output images at 2K (2048x2048px) consume 1,680 tokens ($0.0504 per
image for Standard, $0.0252 for Batch). Output images at 4K (4096x4096px)
consume 3,780 tokens ($0.113 per image for Standard, $0.0567 for Batch). Output
images at 8K (8192x8192px) consume 11,340 tokens ($0.3402 per image for
Standard, $0.1701 for Batch). Layered SVG outputs (`svg_layering` /
`SVG_LAYERING`) share the standard text ($7.50 / 1M Standard, $3.75 / 1M Batch)
and image ($30.00 / 1M Standard, $15.00 / 1M Batch) output token rates rather
than a separate pricing tier.

** A customer-submitted request to Gemini may result in one
or more queries to Google Search. You will be charged for each individual search
query performed. Retrieved context (text or images) provided by Grounding with
Google Search is not charged as input tokens.
