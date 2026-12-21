> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Live Duplex 1

Gemini Live Duplex 1 (`gemini-live-duplex-1`) is a full-duplex audio-visual model released on `v1beta` via the [Live Interactions API](/docs/live-api/live-interactions). It listens, sees, thinks, and speaks on a single continuous timeline so users can backchannel, barge in smoothly, and collaborate over live 1 FPS camera or screen feeds without turn boundaries.

> **Warning:**
>
> `gemini-live-duplex-1` (released on `v1beta`) is available on both the Free and Paid tiers with tiered concurrent-session caps. Don't use it in always-on applications: it listens continuously and can capture bystander audio and video, so notify end users and get any consent required by law. See [Rate limits](/docs/rate-limits#gemini-live-duplex-1) and [Current limitations](/docs/live-api/duplex#limitations) for full constraints (including concurrent-session caps, language optimization, and unsupported features such as voice replication and cross-session resumption).

[Try in Google AI Studio](https://aistudio.google.com/live?model=gemini-live-duplex-1)

## Documentation {#documentation}

*   [Full-duplex audio and video with Duplex 1](/docs/live-api/duplex): Peer versus assistant mental model, WebRTC quickstart, Rolling Captions UI pattern, WebSocket silence keepalive, prompting recipes, [backchannel and interruption tuning](/docs/live-api/duplex#tuning-duplex-behavior), and current limitations.
*   [Live Interactions API](/docs/live-api/live-interactions): WebRTC and WebSocket setup, interaction-scoped ephemeral `auth_tokens`, configuration options, REST endpoints, and wire events.
*   [Choosing a Live model](/docs/live-api#choose-a-model): Side-by-side comparison of `gemini-live-duplex-1`, `gemini-live-1`, and `gemini-4-live`.

## gemini-live-duplex-1 {#gemini-live-duplex-1}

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

`gemini-live-duplex-1`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Streaming 16 kHz PCM audio (or WebRTC Opus RTP) and 1 FPS JPEG video (or WebRTC video track); optional create-time silent history seeding via `input` with `input_mode: "silent"`. Mid-session discrete text turns, static files, and URIs are not supported.

**Output**
Continuous 24 kHz PCM audio (or WebRTC Opus RTP) and streaming user and model transcripts (`output.transcript.*`). Generated audio outputs are watermarked with [SynthID](https://deepmind.google/models/synthid/).

</td>
</tr>
<tr>
<td>

Session context

</td>
<td>

Session context is managed automatically through server-side compaction (older audio and video frames are summarized during long sessions).

</td>
</tr>
<tr>
<td>

Stream and session requirements

</td>
<td>

**API surface**
Live Interactions API (`/v1beta/interactions/{id}:webrtc` and `wss://generativelanguage.googleapis.com/v1beta/interactions/live`) only.

**Storage and session retention**
`"store": false` required on all sessions, which disables cross-session persistence and long-term session resumption. In-memory session state lasts up to 24 hours from creation while actively connected, does not survive host task restarts, and terminates after the **60-second** `session_idle_timeout` when idle or detached without a connected client; mid-call maintenance reconnection to the same active `interaction.id` is still supported via `interaction.requires_reconnection`.

**WebSocket keepalive**
Stream continuous zero-PCM silence chunks every 100 ms to 500 ms over direct WebSockets so full-duplex inference does not stall or hit the 60-second `session_idle_timeout`. Use WebRTC to avoid manual keepalive loops.

**Language**
Optimized for English with preset voices. Performance, consistency, and voice quality in other languages may vary. For full coverage across 70+ languages, use [Gemini Live 1](/docs/models/gemini-live-1).

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Audio generation**](/docs/live-api/duplex)

Full-duplex audio

[**Code execution**](/docs/code-execution)

not-supported

[**Context caching**](/docs/caching)

Supported (Implicit only)

Note: Explicit caching is not supported.

[**File search**](/docs/file-search)

not-supported

[**Function calling**](/docs/live-api/live-interactions#tools)

Supported (async)

[**Grounding with Google Maps**](/docs/maps-grounding)

not-supported

[**Grounding with Google Search**](/docs/live-api/live-interactions#tools)

supported

[**Image generation**](/docs/image-generation)

not-supported

[**Live Interactions API**](/docs/live-api/live-interactions)

WebRTC & WebSocket

[**Structured outputs**](/docs/structured-output)

not-supported

[**Thinking**](/docs/live-api/duplex#async-tools)

low, medium, high

[**URL context**](/docs/url-context)

not-supported

[**Voice replication**](/docs/voice-replication)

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

*     Released on `v1beta`: `gemini-live-duplex-1`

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

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-live-duplex-1/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-live-duplex-1#pricing) below and
[Rate limits](/docs/rate-limits#gemini-live-duplex-1).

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

Paid Tier, in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Session time: audio

</th>
<th>

Free of charge

</th>
<th>

$0.09 per minute, billed per second*

</th>
</tr>
<tr>
<td>

Session time: audio + video (1 FPS)

</td>
<td>

Free of charge

</td>
<td>

$0.105 per minute, billed per second ($0.09 audio + $0.015 video)*

</td>
</tr>
<tr>
<td>

Session time: standby

</td>
<td>

Not available

</td>
<td>

$0.02 per minute (see [Standby billing](/docs/models/gemini-live-duplex-1#standby-billing))

</td>
</tr>
<tr>
<td>

Thinking input (text)

</td>
<td>

Free of charge

</td>
<td>

$1.50 per 1M tokens

</td>
</tr>
<tr>
<td>

Thinking output (including thoughts and function calls)

</td>
<td>

Free of charge

</td>
<td>

$7.50 per 1M tokens

</td>
</tr>
<tr>
<td>

Context caching (thinking input)

</td>
<td>

Free of charge

</td>
<td>

$0.075 per 1M tokens (implicit caching only, 95% discount)

</td>
</tr>
<tr>
<td>

Grounding with Google Search

</td>
<td>

Supported

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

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

* `gemini-live-duplex-1` (released on `v1beta`) is available
on both the Free and Paid tiers and is not intended for always-on applications.
See [Rate limits](/docs/rate-limits#gemini-live-duplex-1) for concurrent-session
limits.

### How billing works {#duplex-billing}

`gemini-live-duplex-1` bills on two meters: **session time** for the live
conversation and **thinking tokens** for background reasoning and tool calls.

*   **Session time:** You pay per second (rounded down to whole seconds) from
    the moment the session connects until it disconnects. This covers
    everything the model hears, sees, and says, including silence while the
    session is open. Each second with an active 1 FPS video frame bills at the
    audio + video rate instead of the audio rate.
*   **Thinking tokens:** When the model reasons in the background or calls a
    tool, you pay for that reasoning as text input, cached input, and output
    tokens (including thoughts and function calls). Audio and video the model
    already processes in the session aren't billed again as tokens.
*   **Grounding with Google Search:** Billed per search query at the rates
    above.

| Situation | What you pay |
| --- | --- |
| Connected, talking or silent | Audio (or audio + video) rate, per second |
| Ended (`interaction.complete`) or detached (`interaction.disconnect`) | $0 |
| WebRTC session ends with no conversation | 15-second minimum, charged once per `interaction.id` |
| WebSocket session | Exact whole seconds (no minimum) |
| Setup fails (capacity, auth, or invalid request) | $0 |

**Example:** A 10-minute audio-only call costs $0.90 for session time plus the
thinking tokens it uses.

**Track your usage:** The server reports cumulative `total_audio_seconds`,
`total_audio_video_seconds`, and thinking token counts on
`interaction.status_update` (about every 15 seconds) and on the terminal
`interaction.completed` or `interaction.cancelled` event.

### Standby billing {#standby-billing}

Standby bills an idle session at a lower rate ($0.02 per minute). To opt in, set
`generation_config.audio_config.standby_config.idle_timeout_seconds` (5 to 60
seconds). After the conversation has been quiet for that long, the session
enters standby and emits `media.standby`. It wakes automatically and emits
`media.active` when the user speaks or your app sends input. Standby is available for WebRTC sessions, with WebSocket support
to follow.

Without standby, an open session bills at the full session rate even when
nobody is speaking. To control cost, call `interaction.complete`
(`session.complete()`) when the conversation ends or the user leaves (idle or
detached `gemini-live-duplex-1` sessions also terminate automatically after the
60-second `session_idle_timeout`).
