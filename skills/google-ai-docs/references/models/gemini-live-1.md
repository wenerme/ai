> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Live 1

Gemini Live 1 (`gemini-live-1`) is Google's production real-time conversational audio and video model. It runs on both the [Live Interactions API](/docs/live-api/live-interactions) (WebRTC and WebSocket) and the existing [Live API](/docs/live-api) (`BidiGenerateContent` WebSocket).

*   Fast default mode (omit `thinking_level` or set `minimal`): Low-latency conversational voice turns across more than 70 languages and over 2,000 expressive preset voices.
*   Configurable reasoning (`thinking_level` set to `low`, `medium`, or `high`): Runs background reasoning for complex multi-step tasks and tool calling while speaking smooth progress narration.
*   Production reliability: Improved multi-step tool completion and voice consistency in long sessions compared with [Gemini 4 Live](/docs/models/gemini-4-live).
*   Two transports: Connect directly from browsers and mobile apps over WebRTC on the Live Interactions API, or keep existing WebSocket and [third-party partner integrations](/docs/live-api#partner-integrations) on `BidiGenerateContent`.

[Try in Google AI Studio](https://aistudio.google.com/live?model=gemini-live-1)

> **Note:**
>
> Storage: `gemini-live-1` requires `"store": false` on Live Interactions sessions. See [Rate limits](/docs/rate-limits#gemini-live-1) for Free and Paid tier quotas.

## Documentation {#documentation}

Read the [Live API overview](/docs/live-api), [Live Interactions API guide](/docs/live-api/live-interactions), [Live API capabilities](/docs/live-api/capabilities), and [Thinking in the Live API](/docs/live-api/thinking) guides for WebRTC and WebSocket setup, voice configuration, and tool use.

> **Note:**
>
> Partner frameworks: [Third-party partner integrations](/docs/live-api#partner-integrations) connect to `gemini-live-1` through `BidiGenerateContent`.

## gemini-live-1 {#gemini-live-1}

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

`gemini-live-1`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, images, audio, video

**Output**
Text (transcripts) and audio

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

Supported (Implicit only)

Note: Explicit caching is not supported.

[**File search**](/docs/file-search)

not-supported

[**Function calling**](/docs/function-calling)

supported

[**Grounding with Google Maps**](/docs/maps-grounding)

not-supported

[**Grounding with Google Search**](/docs/google-search)

supported

[**Image generation**](/docs/image-generation)

not-supported

[**Live API**](/docs/live-api)

Live Interactions & Bidi

[**Structured outputs**](/docs/structured-output)

not-supported

[**Thinking**](/docs/live-api/thinking)

Supported (configurable)

[**URL context**](/docs/url-context)

not-supported

[**Voice replication**](/docs/voice-replication)

Supported (Tier 3)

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

*     Stable: `gemini-live-1`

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

See [Pricing](/docs/models/gemini-live-1#pricing) below and
[Rate limits](/docs/rate-limits#gemini-live-1).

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

$0.75 (text)    
$3.00 or $0.005/min (audio)    
$1.00 or ~$0.015/min (image/video at 1 FPS)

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

$4.50 (text)    
$12.00 or $0.018/min (audio)

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Free of charge

</td>
<td>

$0.0375 (text)    
$0.15 (audio)    
$0.05 (image/video)    
Implicit caching only (95% discount; explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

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

* A customer-submitted request to Gemini may result in one or
more queries to Google Search. You will be charged for each individual search
query performed.

## Limitations {#limitations}

*   **Inline media only:** Images, audio, and video must be sent inline (base64); File API URIs are not supported.
*   **History seeding:** On the Live Interactions API, you can seed prior context at session creation by passing `input` with `input_mode: "silent"` (chaining via `previous_interaction_id` is not supported). On `BidiGenerateContent`, `setup.history_config` and `role: "model"` turns in `client_content.turns` are not supported yet.
*   **Storage and session retention:** Live Interactions sessions require `"store": false`, and in-memory session state lasts up to 24 hours from creation while active. Disconnected sessions are evicted from memory after **1 hour** with no connected client (and do not survive host task restarts), including on `BidiGenerateContent`. For Zero Data Retention guidance, see [Zero data retention](/docs/zdr).
*   **Connection lifetime and single client:** Server connections drain periodically; handle `interaction.requires_reconnection` (Live Interactions) or `GoAway` (`BidiGenerateContent`) to reconnect cleanly. Live Interactions allows one active transport per `interaction.id` at a time.

For protocol-level details, see [Live Interactions API limitations](/docs/live-api/live-interactions#limitations).

## Upgrade to Gemini Live 1 {#migrating}

`gemini-live-1` is the recommended production upgrade from
[Gemini 4 Live](/docs/models/gemini-4-live),
[Gemini 3.8 Live](/docs/models/gemini-3.8-live), and
[Gemini 3.8 Live Extended Thinking](/docs/models/gemini-3.8-live-extended-thinking).
It keeps the same paid-tier list prices and adds discounted billing for cached input.

### Upgrade on `BidiGenerateContent` {#upgrade-bidi}

1.  Replace your model string with `gemini-live-1`. Your existing WebSocket
    code and [third-party partner integrations](/docs/live-api#partner-integrations) keep working.
2.  Pick a thinking level. Omit `thinking_level` (or set `minimal`) for the
    fastest voice turns. Set `low`, `medium`, or `high` for multi-step
    reasoning and tool calls. When thinking is on, the model can speak short
    progress updates before its final answer; see
    [Thinking](/docs/live-api/thinking) for how turn signals work.
3.  Check the differences below before you switch production traffic.

| If your app... | On `gemini-live-1` | What to do |
| --- | --- | --- |
| Seeds conversation history (`setup.history_config` or `role: "model"` turns) | Not supported on `BidiGenerateContent` (Live Interactions supports create-time `input` with `input_mode: "silent"`) | Use Live Interactions silent seeding, or stay on `gemini-4-live` if you require `BidiGenerateContent` history seeding |
| Sends media by File API URI | Not supported; media must be sent inline | Send images, audio, and video inline (base64) |

### Move to the Live Interactions API (optional) {#upgrade-interactions}

To stream audio and video from browsers and mobile apps over WebRTC, move to
the [Live Interactions API](/docs/live-api/live-interactions). Sessions use
interaction-scoped `auth_tokens` and require `"store": false`.

### Staying on Gemini 4 Live {#stay}

`gemini-4-live` remains available with no announced shutdown date.

For a side-by-side comparison across all Live models, see [Choosing a Live model](/docs/live-api#choose-a-model) and [Live API capabilities](/docs/live-api/capabilities#model-comparison).
