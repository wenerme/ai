> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 2.5 Flash text-to-speech

> **Warning:**
>
>  `gemini-2.5-flash-preview-tts` shuts down on
> January 30, 2027 at 9:00 AM PT, and requests will return errors. Migrate to
> [Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts)
> (`gemini-3.8-flash-lite-tts`) or
> [Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts)
> (`gemini-3.8-flash-tts`). See the
> [deprecations schedule](/docs/deprecations#audio-preview-models) and
> [migration guide](/docs/speech-generation#migration).

Our fastest engine for high-fidelity speech synthesis, offering low-latency and
cost-efficient audio generation. Gemini 2.5 Flash TTS is best for real-time
assistants, high-volume narration, and conversational use cases that require
fine-grained control over voice style and pacing.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-2.5-flash-preview-tts)

## Documentation {#documentation}

Visit the [Text-to-Speech](/docs/speech-generation) guide for full
coverage of features and capabilities.

## gemini-2.5-flash-preview-tts {#gemini-25-flash-preview-tts}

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

`gemini-2.5-flash-preview-tts`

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

not-supported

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

*   `gemini-2.5-flash-preview-tts`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

December 2025

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-2.5-flash-preview-tts#pricing) below.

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

$0.50 (text)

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

$0.25 (text)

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

$5.00 (audio)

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
