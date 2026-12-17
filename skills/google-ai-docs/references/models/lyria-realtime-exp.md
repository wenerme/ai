> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Lyria RealTime experimental

> **Warning:**
>
> Lyria RealTime (`lyria-realtime-exp`) is
> [deprecated](/docs/deprecations#lyria-deprecated-models) and was shut down on
> December 15, 2026. It is no longer available in the Gemini API or Google AI
> Studio, and the API doesn't automatically reroute requests. Live Music API
> sessions fail with WebSocket close errors, and REST calls to
> `lyria-realtime-exp` return HTTP `4xx` errors.
>
> The [Live Music API](/api-reference/live-music) (`BidiGenerateMusic` endpoint)
> supported only the `lyria-realtime-exp` model. Real-time streaming music
> generation and the Google GenAI SDK `live.music.connect` methods are no longer
> available.
>
> Remove or disable calls to `lyria-realtime-exp`. For non-real-time music
> generation, use [`lyria-4`](/docs/models/lyria-4),
> [`lyria-3.5`](/docs/models/lyria-3.5), or
> [`lyria-3-clip-preview`](/docs/models/lyria-3-clip-preview). See
> [Generate and edit music with Lyria](/docs/music-generation).

Lyria RealTime (`lyria-realtime-exp`) was an experimental model for real-time
streaming music generation that was shut down on December 15, 2026. It streamed
48 kHz stereo PCM audio over WebSockets with weighted prompt steering,
generating instrumental audio by default with an optional `VOCALIZATION`
generation mode.

## Documentation {#documentation}

The
[Real-time music generation using Lyria RealTime](/docs/realtime-music-generation)
guide remains available as archived reference documentation after the December
15, 2026 shutdown. For non-real-time music generation alternatives using
[`lyria-4`](/docs/models/lyria-4), [`lyria-3.5`](/docs/models/lyria-3.5), and
[`lyria-3-clip-preview`](/docs/models/lyria-3-clip-preview), see
[Generate and edit music with Lyria](/docs/music-generation).

## lyria-realtime-exp {#lyria-realtime-exp}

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

**Gemini API**
`lyria-realtime-exp`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Input**
Text (Weighted prompts)
**Output**
Audio (Raw 16-bit PCM)

</td>
</tr>
<tr>
<td>

Streaming limits

</td>
<td>

**Sample rate**
48kHz (Stereo)
**Control latency**
Maximum 2 seconds

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   *Shut down*: `lyria-realtime-exp`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

May 2025

</td>
</tr>
</tbody>
</table>
