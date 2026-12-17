> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Lyria 3.5

Lyria 3.5 is a previous-generation music generation model optimized for
generating full-length songs with complex structural coherence, including
multiple verses, choruses, and bridges. It generates 44.1 kHz stereo audio from
text prompts or image inputs. For 48 kHz audio, instrumental audio references,
and multi-turn song and stem editing, see [Lyria 4](/docs/models/lyria-4).

[Try in Google AI Studio](https://aistudio.google.com/prompts/new_chat?model=lyria-3.5)

## Documentation {#documentation}

Visit the [Music Generation](/docs/music-generation) guide for full coverage of
features and capabilities.

## lyria-3.5 {#lyria-35}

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

`lyria-3.5`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text and Image

**Output**
Audio (MP3), Text (Lyrics)

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
131,072

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Music generation**](/docs/music-generation)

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

*   Stable: `lyria-3.5`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

September 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/lyria-3.5#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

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

Paid Tier, per request in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Lyria 3.5 (Full Song)

</th>
<th>

Not available

</th>
<th>

$0.08 per song

</th>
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
