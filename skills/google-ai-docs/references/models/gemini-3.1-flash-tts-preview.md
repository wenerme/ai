> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.1 Flash TTS (text-to-speech) preview

> **Warning:**
>
>  `gemini-3.1-flash-tts-preview` shuts down on
> January 30, 2027 at 9:00 AM PT, and requests will return errors. Migrate to
> [Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts)
> (`gemini-3.8-flash-tts`) or
> [Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts)
> (`gemini-3.8-flash-lite-tts`). See the
> [deprecations schedule](/docs/deprecations#gemini-3-preview-models) and
> [migration guide](/docs/speech-generation#migration).

The Gemini 3.1 Flash TTS Preview model provides powerful, low-latency speech
generation with natural outputs, steerable prompts, and expressive audio
tags for precise narration control.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-3.1-flash-tts-preview)

## Documentation {#documentation}

The Gemini 3.1 Flash TTS Preview model introduces expressive [audio tags](/docs/speech-generation#controllable)
for controlling narration, as well as overall improvements to naturalness,
controllability, and multilinguality.

Visit the [Text-to-Speech](/docs/speech-generation) guide for full
coverage of features and capabilities.

## gemini-3.1-flash-tts-preview {#gemini-31-flash-tts-preview}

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

`gemini-3.1-flash-tts-preview`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text

**Output**
Audio

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
8,192

**Output token limit**
16,384

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Audio generation**](/docs/speech-generation)

supported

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

not-supported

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

*   `gemini-3.1-flash-tts-preview`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

April 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-1-flash-audio/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-3.1-flash-tts-preview#pricing) below.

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

$1.00 (text)

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Free of charge

</td>
<td>

$20.00 (audio)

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

$0.50 (text)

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

$10.00 (audio)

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
