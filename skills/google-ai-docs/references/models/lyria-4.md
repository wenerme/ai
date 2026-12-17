> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Lyria 4

Lyria 4 (`lyria-4`) is Google's music generation and editing model. It creates
48 kHz stereo songs (roughly 45 seconds to 5 minutes) alongside a labeled song
plan and lyrics. It accepts purely instrumental audio references and supports
multi-turn editing on the [Interactions API](/docs/interactions-overview) and
the `generateContent` API.

**Key updates:**

*   Full-length 48 kHz stereo songs (roughly 45 seconds to 5 minutes) with
    default 192 kbps MP3 and opt-in 48 kHz WAV output
*   Purely instrumental audio references (WAV or MP3, 3-second minimum, up to
    ~5 minutes uploaded, ~30-second style window)
*   Multi-turn song editing by using `previous_interaction_id` (Interactions
    API) or `Part.thought_signature` (`generateContent`): extend, inpaint,
    cover, or edit lyrics
*   Single-stem edits to isolate, add, remove, or swap one stem per call
*   Direct editing of uploaded purely instrumental tracks without a prior turn
*   Automatic SynthID audio watermarking and C2PA provenance metadata on every
    output

[Try in Google AI Studio](https://ai.studio/lyria4)

## Documentation {#documentation}

Visit the [Music generation](/docs/music-generation) guide and the
[Lyria prompt guide](/docs/lyria-prompt-guide) for full coverage of features,
editing patterns, and capabilities.

> **Important:**
>
> **`v1beta` required:** `lyria-4` is available on API version `v1beta`. Recent Google Gen AI SDKs default to `v1`, so pin `v1beta` when initializing your client to avoid `404` errors. See [Configure API version](/docs/api-versions#configure-api-version).

## lyria-4 {#lyria-4}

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

`lyria-4`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text and Audio (purely instrumental uploads only; no vocal uploads or image
inputs)

**Output**
Audio (48 kHz stereo MP3 or WAV), Text (Song plan and lyrics)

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

[**Audio generation**](/docs/music-generation)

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

Read the [model version patterns](/docs/models#model-versions) for more
details.

*   Stable: `lyria-4`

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

See [Pricing](/docs/models/lyria-4#pricing) below.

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

Lyria 4 (Full Song)

</th>
<th>

Not available

</th>
<th>

$0.10 per song*

</th>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

Not available

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

* Billed per request, including each editing turn. Blocked requests aren't billed. See [Pricing and billing](/docs/music-generation#billing).
