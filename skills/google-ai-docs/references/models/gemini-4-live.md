> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 4 Live

Gemini 4 Live (`gemini-4-live`) is a unified real-time audio model on the
[Gemini Live API](/docs/live-api). It runs fast voice conversations by default
and adds deeper reasoning on the same endpoint when you set `thinking_level`.

*   **Fast default mode** (omit `thinking_level` or set `MINIMAL`): Cuts Time to
    First Audio by over 3x compared to Gemini 3.8 Live. Supports both
    asynchronous (`NON_BLOCKING`) and synchronous (`BLOCKING`) function calls,
    as well as function response scheduling.
*   **Deeper thinking mode** (`thinking_level` set to `LOW`, `MEDIUM`, or
    `HIGH`): Runs background reasoning for multi-step tasks while speaking
    updates. Requires `NON_BLOCKING` function declarations and
    `server_content.interaction_status` tracking. Does not support `BLOCKING`
    calls or function response scheduling.

Gemini 4 Live also adds the extended voice library (over 2,000 preset voices),
custom [voice replication](/docs/voice-replication) for
[Tier 3 projects](/docs/rate-limits#usage-tiers), Proactive Video, mid-session
instruction and tool updates (`send_context_update`), and upgraded telephony
Voice Activity Detection (VAD). Designed voices are not supported.

[Try in Google AI Studio](https://aistudio.google.com/live?model=gemini-4-live)

> **Note:**
>
> [Gemini Live 1](/docs/models/gemini-live-1) (`gemini-live-1`) is now the
> recommended production Live model. For full-duplex audio and video, see
> [Gemini Live Duplex 1](/docs/models/gemini-live-duplex-1). `gemini-4-live`
> remains available with no announced shutdown date for existing
> `BidiGenerateContent` integrations.

## Documentation {#documentation}

Read the [Live API](/docs/live-api),
[Live API capabilities](/docs/live-api/capabilities), and
[Thinking in the Live API](/docs/live-api/thinking) guides for streaming setup,
voice selection, Proactive Video, and tool use.

## gemini-4-live {#gemini-4-live}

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

`gemini-4-live`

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
Text and audio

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

supported

[**Grounding with Google Maps**](/docs/maps-grounding)

not-supported

[**Grounding with Google Search**](/docs/google-search)

supported

[**Image generation**](/docs/image-generation)

not-supported

[**Live API**](/docs/live-api)

supported

[**Structured outputs**](/docs/structured-output)

not-supported

[**Thinking**](/docs/live-api/thinking)

Supported (configurable)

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

*     Stable: `gemini-4-live`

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

See [Pricing](/docs/models/gemini-4-live#pricing) below and
[Rate limits](/docs/rate-limits#gemini-4-live).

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
$1.00 or $0.002/min (image/video)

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

## Migrating from Gemini 3.8 Live {#migrating}

Gemini 4 Live replaces both [Gemini 3.8 Live](/docs/models/gemini-3.8-live) and
[Gemini 3.8 Live Extended Thinking](/docs/models/gemini-3.8-live-extended-thinking)
with a single `gemini-4-live` endpoint. Token pricing stays the same, and
paid-tier TPM limits increase.

*   **From `gemini-3.8-live`:** Change your model string to `gemini-4-live`.
    Omit `thinking_level` or set `MINIMAL` to keep the same `turnComplete`
    lifecycle and function calling behavior.
*   **From `gemini-3.8-live-extended-thinking`:** Change your model string to
    `gemini-4-live` and keep `thinking_level` set to `LOW`, `MEDIUM`, or `HIGH`.
    Keep `behavior: "NON_BLOCKING"` on function declarations and continue
    checking `server_content.interaction_status`. Note that `thinking_budget`
    and `XHIGH` are not supported.
*   **New capabilities to adopt:**
    *   **Extended voice library and custom voice replication:** Browse over
        2,000 preset voices in Google AI Studio or query
        `GET /v1beta/voices?type=prebuilt`, or use
        [Voice replication](/docs/voice-replication) (Tier 3 projects). Pass a
        preset voice name in
        `speech_config.voice_config.prebuilt_voice_config`, or pass a preset
        name, replicated `voice_...` ID, or stateless `voicekey_...` in
        `speech_config.voice_config.voice`. Designed voices are not supported.
    *   **Proactive Video:** Set `proactive_video=True` in
        `proactivity` config so the model speaks unprompted when a camera or
        screen feed changes. See
        [Proactive video](/docs/live-api/capabilities#proactive-video).
    *   **Mid-session instruction and tool updates:** Call
        `send_context_update` (`BidiGenerateContentContextUpdate`) to update
        `system_instruction` or swap `tools` without reconnecting. See
        [Mid-session updates](/docs/live-api/session-management#context-updates).


For a full comparison across Live API models, see
[Model comparison](/docs/live-api/capabilities#model-comparison).
