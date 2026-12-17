> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Genie 4

Genie 4 (`genie-4`) is a real-time interactive world generation model on
the [Interactions API](/docs/interactions-overview). Seed a world from a text
prompt, a 16:9 reference image, or both, then explore and steer the live 24 fps
video and 48 kHz stereo audio stream in real time using keyboard movement
controls (`WASD` and arrow keys) and mid-session text events.

For offline, fixed-duration clip generation, multi-turn video editing, and
upsampling up to 4K, use
[Gemini Omni 1.2 Flash](/docs/models/gemini-omni-flash) instead.

[Try in Google AI Studio](https://aistudio.google.com/live?model=genie-4)

## Documentation {#documentation}

*   [Interactive world generation with Genie 4](/docs/genie): End-to-end setup
    with `@google/genai` (WebRTC and WebSocket) and `google-genai` (async
    WebSocket), ephemeral session tokens, event protocol, and media stream
    decoding.
*   [Genie 4 prompt and controls guide](/docs/genie-prompting): Tested prompt
    patterns for causal object rules, custom key-bound action verbs, 16:9
    landscape painting seeds, broadband Foley audio, and Google AI Studio Live
    playground controls.

## genie-4 {#genie-4}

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

`genie-4`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text (`world_setup` and mid-session `input` steering), 16:9 Reference Image (`world_setup`), Keyboard and camera controls (`user_action`)

**Output**
Streaming Video (16:9, 24 fps) with synchronized 48 kHz stereo Audio

</td>
</tr>
<tr>
<td>

Stream & session limits

</td>
<td>

**Output video**
1280x720 (720p, 16:9, 24 fps), 240 video output tokens per frame (5,760 tokens/sec)

**Max session duration**
Up to 120 seconds per session (visual coherence and object permanence are strongest during the first 45-90 seconds)

**Output audio**
48 kHz stereo (16-bit PCM over WebSocket; Opus over WebRTC), bundled into video output tokens

**Reference image**
Single 16:9 image in `world_setup` (keep compressed JPEG under 48 KB on WebRTC so the base64 JSON event stays within the 64 KB SCTP data channel limit)

**Serving regions**
United States, Western Europe, and Japan (< 150 ms RTT in North America, Western/Central Europe, and East Asia; higher latency outside these regions delays steering and can reduce frame rate)

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Interactive world generation**](/docs/genie)

supported

[**Audio generation**](/docs/genie)

Supported (bundled Foley & speech)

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

Uses Interactions API

[**Structured outputs**](/docs/structured-output)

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

*     Stable: `genie-4`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

November 2026

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/genie-4#pricing) below.

</td>
</tr>
<tr>
<td>

Rate limits

</td>
<td>

[Rate limits](/docs/rate-limits#genie-4)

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

$1.50 (text / reference image)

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

$9.00 (text)    
$17.50 (video, audio included)*

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

Not available

</td>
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

* Billing is based on emitted video output tokens at `240`
tokens per frame (`5,760` tokens per second at `24 fps`), with `48 kHz` stereo
audio bundled into the video token rate. Under Standard pricing (`$17.50` per 1M
video output tokens), this equates to an effective rate of approximately `$0.10`
per second (`~$6.05` per minute). Always call `complete()` to end an active
session and stop billing. Genie 4 does not support the Free tier, Batch API,
Flex inference, or Priority inference.
