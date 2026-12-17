> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Lyria 3 Pro preview

Lyria 3 Pro Preview is a previous-generation music generation model optimized
for generating full-length songs with complex structural coherence, including
multiple verses, choruses, and bridges. It generates 44.1 kHz stereo MP3 audio
from text prompts or image inputs. For new full-length song generation and
editing, use [Lyria 4](/docs/models/lyria-4) (or
[Lyria 3.5](/docs/models/lyria-3.5) for image-to-music).

[Try in Google AI Studio](https://aistudio.google.com/prompts/new_chat?model=lyria-3-pro-preview)

## Documentation {#documentation}

Visit the [Music Generation](/docs/music-generation) guide for full
coverage of features and capabilities.

## lyria-3-pro-preview {#lyria-3-pro-preview}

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

`lyria-3-clip-preview`, `lyria-3-pro-preview`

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
Supported

[**Code execution**](/docs/code-execution)
Not supported

[**Context caching**](/docs/caching)
Not supported

[**File search**](/docs/file-search)
Not supported

[**Function calling**](/docs/function-calling)
Not supported

[**Grounding with Google Maps**](/docs/maps-grounding)
Not supported

[**Grounding with Google Search**](/docs/google-search)
Not supported

[**Image generation**](/docs/image-generation)
Not supported

[**Live API**](/docs/live-api)
Not supported

[**Structured outputs**](/docs/structured-output)
Not supported

[**Thinking**](/docs/thinking)
Not supported

[**URL context**](/docs/url-context)
Not supported

</td>
</tr>
<tr>
<td>

Consumption options

</td>
<td>

[**Batch API**](/docs/batch-api)
Not supported

[**Flex inference**](/docs/flex-inference)
Not supported

[**Priority inference**](/docs/priority-inference)
Not supported

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.
Preview: `lyria-3-clip-preview`
Preview: `lyria-3-pro-preview`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

March 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See Pricing below.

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

Lyria 3 Clip Preview (30s)

</th>
<th>

Not available

</th>
<th>

$0.04 per song

</th>
</tr>
<tr>
<td>

Lyria 3 Pro Preview (Full Song)

</td>
<td>

Not available

</td>
<td>

$0.08 per song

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
