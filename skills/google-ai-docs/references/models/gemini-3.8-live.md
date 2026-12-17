> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.8 Live

> **Note:**
>
> [Gemini Live 1](/docs/models/gemini-live-1) (`gemini-live-1`) is now available
> as the recommended production Live model on both the Live Interactions API
> (WebRTC and WebSocket) and `BidiGenerateContent`, with configurable thinking
> levels and over 2,000 expressive voices. See the
> [migration guide](/docs/models/gemini-live-1#migrating).

Gemini 3.8 Live (`gemini-3.8-live`) is the default option for low-latency,
audio-to-audio voice agent experiences and real-time dialogue without
reasoning-induced delays. It supports interleaved reasoning, asynchronous and
synchronous function calling, full-session client content updates, and built-in
proactive audio.

For complex agentic tasks requiring multi-step reasoning and configurable
thinking budgets, see
[Gemini 3.8 Live Extended Thinking](/docs/models/gemini-3.8-live-extended-thinking).

[Try in Google AI Studio](https://aistudio.google.com/live?model=gemini-3.8-live)

> **Info:**
>
> Use your coding agent to migrate to Gemini 3.8 Live:
>
> ```prompt
> Migrate this project's Live API code to gemini-3.8-live using https://aistudio.google.com/docs/models/gemini-3.8-live.md and https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-live-api-dev/SKILL.md. Ask me to confirm which files or directories to edit first.
> ```

## Documentation {#documentation}

Visit the [Live API](/docs/live-api) guide for full coverage of features,
streaming configurations, and tool integrations.

## gemini-3.8-live {#gemini-38-live}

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

`gemini-3.8-live`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, images, audio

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

[**Thinking**](/docs/thinking)

Supported (interleaved reasoning)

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

*     Stable: `gemini-3.8-live`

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

Model card

</td>
<td>

[Model card](https://deepmind.google/models/model-cards/gemini-3-8-audio/)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-3.8-live#pricing) below.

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

## Migrating from Gemini 3.1 Flash Live {#migrating}

Gemini 3.8 Live delivers ultra-low latency audio-to-audio interactions and
expands support for asynchronous workflows. When migrating from
`gemini-3.1-flash-live-preview`, review the following updates:

*   **Model string**: Update your model string from
    `gemini-3.1-flash-live-preview` to `gemini-3.8-live`.
*   **Thinking configuration**: `thinking_level` is not supported in
    `gemini-3.8-live` because interleaved reasoning is built in. Omit
    `thinking_level` and `thinking_config` from your session setup. If your
    application requires configurable background reasoning (`low`, `medium`, or
    `high`), use
    [`gemini-3.8-live-extended-thinking`](/docs/models/gemini-3.8-live-extended-thinking).
    See [Thinking in the Live API](/docs/live-api/thinking).
*   **Asynchronous function calling**: Asynchronous execution (`behavior:
    NON_BLOCKING`) is the default function calling mode. You can still use
    synchronous blocking mode for backward compatibility by setting `behavior:
    BLOCKING` on your tool declarations. Function scheduling options (`SILENT`,
    `WHEN_IDLE`, and `INTERRUPTED`) are also supported. See
    [Asynchronous function calling](/docs/live-api/tools#async-function-calling).
*   **Client content updates**: `send_client_content` is supported throughout
    the entire session lifecycle (both initial history seeding and mid-turn
    context updates) with explicit roles (`user` or `model`). Setting
    `turn_complete=true` unconditionally interrupts active model generation. If
    you send content without `turn_complete`, the server waits for subsequent
    messages before responding. See
    [Incremental content updates](/docs/live-api/capabilities#incremental-updates).
*   **Proactive audio**: Proactive audio is permanently enabled. Setting
    `proactive_audio: false` returns an error, so omit `proactive_audio` if you
    are migrating code that disables it.
*   **Affective dialogue**: Affective dialogue is removed from the API. Remove
    any `enable_affective_dialog` configurations from your setup.
*   **Turn coverage**: Defaults to
    [`TURN_INCLUDES_AUDIO_ACTIVITY_AND_ALL_VIDEO`](/api-reference/live#RealtimeInputConfig).
    Video frames are sent to the model by default, so send frames only when
    needed to manage context and cost.
*   **Voice language and regional accents**: Set `speech_config.language_code`
    (for example, `en-GB` or `en-AU`) to preserve non-US English accents.
    Without it, voice conditioning defaults to US English. Omitting a voice uses
    the default voice (Zephyr) with your chosen locale. See
    [Change voice and language](/docs/live-api/capabilities#change-voice-and-language).
*   **Response modalities**: Audio is the only supported response modality
    (`response_modalities=["AUDIO"]`). Enable `output_audio_transcription` if
    your application requires a text transcript. See
    [Audio transcriptions](/docs/live-api/capabilities#audio-transcription).

For a feature comparison across all Live API models, see the
[Model comparison](/docs/live-api/capabilities#model-comparison) table in the
capabilities guide.
