> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.5 Live translate

> **Note:**
>
> [Gemini 4 Live Translate](/docs/models/gemini-4-live-translate)
> (`gemini-4-live-translate`) is now available with roughly half the initial wait
> time, over 2,000 selectable preset voices, and improved echo handling. See the
> [migration guide](/docs/models/gemini-4-live-translate#migrating).

Gemini 3.5 Live Translate is our low-latency, audio-to-audio model optimized for
real-time translation of spoken conversations. It enables seamless,
bidirectional translation with high accuracy and natural voice output.

[Try in Google AI Studio](https://aistudio.google.com/live?model=gemini-3.5-live-translate-preview)

## Documentation {#documentation}

Visit the [Live Translation](/docs/live-api/live-translate) guide for full
coverage of features and capabilities.

## gemini-3.5-live-translate-preview {#gemini-35-live-translate-preview}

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

`gemini-3.5-live-translate-preview`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Audio (speech)

**Output**
Audio (translated speech) and Text (transcript)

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

supported

[**Live translation**](/docs/live-api/live-translate)

supported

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

Read the [model version patterns](/docs/models#model-versions) for more
details.

*   Preview: `gemini-3.5-live-translate-preview`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

June 2026

</td>
</tr>
<tr>
<td>

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-5-audio/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-3.5-live-translate-preview#pricing) below.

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

$3.50 or $0.0053/min* (audio)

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

$21.00 or $0.0315/min* (audio)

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

* Billing is based on total input and output audio token
consumption, calculated at a rate of 25 tokens per second of audio, equating to
an effective price of approximately $0.0368 per minute.
