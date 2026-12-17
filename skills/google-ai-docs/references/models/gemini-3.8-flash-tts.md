> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini 3.8 Flash TTS

Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`) is Google's flagship creative
text-to-speech model, engineered for studio-grade voice fidelity, expressive
acting, authentic regional accents, and rock-solid long-form multi-turn
stability.

[Try in Google AI Studio](https://aistudio.google.com?model=gemini-3.8-flash-tts)

> **Info:**
>
> Use your coding agent to migrate to Gemini 3.8 Flash TTS:
>
> ```prompt
> Migrate this project's speech generation code to gemini-3.8-flash-tts using https://aistudio.google.com/docs/models/gemini-3.8-flash-tts.md and https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-api-dev/SKILL.md. Ask me to confirm which files or directories to edit first.
> ```

## Overview and capabilities {#overview-and-capabilities}

Gemini 3.8 Flash TTS sets a new benchmark for expressive audio generation:

*   **High acoustic fidelity and acting nuance:** Delivers rich emotional range,
    natural cadence, and precise adherence to turn-level `style` directions and
    inline vocal events (`<laugh>`, `<sigh>`, `<short pause>`).
*   **Long-form multi-turn stability:** Maintains consistent voice identity,
    timbre, volume, and acoustic room tone across extended dialogues and
    multi-minute narrations without voice drift.
*   **Authentic regional accents and pronunciation:** Supports regional accents
    and minority dialects.
*   **Full voice ecosystem support:** Works seamlessly with prebuilt voices, the
    Extended Voice Library (`GET /v1beta/voices`), custom
    [Voice design](/docs/voice-design) personas,
    [Voice replication](/docs/voice-replication) (persistent stored voices by
    default, plus optional stateless keys), and
    [Voice remixing](/docs/voice-remixing). You can also design, replicate, and
    remix voices interactively in
    [Google AI Studio](https://aistudio.google.com/generate-speech).

Visit the [Text-to-speech](/docs/speech-generation) guide for full coverage of
features, prompting best practices, and code examples.

> **Note:**
>
> **`v1beta` required:** This model uses speech generation features that are
> currently only available in the `v1beta` API. The latest Google Gen AI SDKs use
> `v1` by default, so set the API version to `v1beta` when you create your client
> or call the REST API. See
> [Configure the API version](/docs/api-versions#configure-api-version).

## When to use which TTS model {#when-to-use-which-tts-model}

Both Gemini 3.8 TTS models share the same API schema and prompting structure.
Choose the model that fits your workload:

| Feature / workload | Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`) | Gemini 3.8 Flash-Lite TTS (`gemini-3.8-flash-lite-tts`) |
| :--- | :--- | :--- |
| **Primary strength** | Maximum voice fidelity, acting nuance, and dialect coverage | High throughput, low latency, and cost efficiency |
| **Best use cases** | Audiobooks, studio narration, complex multi-speaker dialogue, heavy vocal-burst acting, difficult pronunciation, regional dialects | High-volume production, real-time voice agent cascades, read-aloud features, voice replication, everyday single-speaker generation |
| **Supported languages** | 130 languages | 101 languages |
| **Recommended replacement for** | New flagship creative tier | `gemini-3.1-flash-tts-preview` |

## Migration guide {#migration-guide}

If you are migrating from `gemini-3.1-flash-tts-preview` or earlier Gemini TTS
models, update your requests for the Gemini 3.8 TTS schema:

1.  **Move turn-level directions into `speech_metadata`:** Gemini 3.8 TTS treats
    input text strictly as a verbatim transcript. Inline text directions like
    `"Say cheerfully: Hello!"` or `"Speaker 1: Hello!"` may be spoken aloud.
    Move sustained delivery instructions (`style`) and speaker labels
    (`speaker`) into structured metadata:
    *   **Interactions API:** Attach an annotation with `"type":
        "speech_metadata"`, `"speaker"`, and `"style"` to each text content
        block.
    *   **GenerateContent API:** Attach `"speech_metadata": {"speaker": "...",
        "style": "..."}` to each `part`.

2.  **Use angle-bracket inline tags only for point-in-time vocal events:** Keep
    momentary non-speech vocalizations and pauses inline in the transcript using
    angle brackets (such as `<laugh>`, `<sigh>`, `<cough>`, `<breath>`, or
    `<short pause>`). Put delivery styles like whispering in
    `speech_metadata.style`.
3.  **Specify `speaker` on every turn in multi-speaker requests:** Every turn in
    a multi-speaker request must explicitly include `speaker` inside
    `speech_metadata` matching one of the configured speakers.
4.  **Design personas upfront with Voice design:** Replace long legacy Audio
    Profile / Director's Notes blocks with a custom voice created in
    [Voice design](/docs/voice-design), then carry that `voice_...` ID through
    your TTS requests with minimal or empty `style` strings.
5.  **Account for default WAV (`audio/wav`) output on unary requests:** Unlike
    `gemini-3.1-flash-tts-preview` and earlier TTS models (which returned
    headerless raw PCM `audio/l16` by default), Gemini 3.8 TTS returns WAV audio
    (`audio/wav` / `AUDIO_WAV`) with a standard RIFF header by default for unary
    requests.
    *   If your code previously wrapped raw PCM bytes in a WAV header (for
        example, using Python's `wave` module or `ffmpeg`), remove the manual
        header wrapper and write the returned bytes directly to a `.wav` file.
    *   If your pipeline requires headerless raw PCM, mu-law, or A-law audio,
        explicitly set `response_format.mime_type` to `"audio/l16"`,
        `"audio/mulaw"`, or `"audio/alaw"` (for example, `{"response_format":
        {"type": "audio", "mime_type": "audio/l16"}}` in the Interactions API,
        or `AUDIO_L16`, `AUDIO_MULAW`, or `AUDIO_ALAW` in `generateContent`).
        See
        [Audio output formats](/docs/speech-generation#audio-output-formats).


## gemini-3.8-flash-tts {#gemini-38-flash-tts}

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

`gemini-3.8-flash-tts`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text

**Output**
Audio

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
8,192

**Output token limit**
16,384 (Gemini API serving limit)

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

supported

[**Flex inference**](/docs/flex-inference)

supported

[**Priority inference**](/docs/priority-inference)

supported

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   `gemini-3.8-flash-tts`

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

See [Pricing](/docs/models/gemini-3.8-flash-tts#pricing) below.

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

$0.50 (text) through December 31, 2026.   
$1.00 (text) starting January 1, 2027.

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Free of charge

</td>
<td>

$9.00 (audio) through December 31, 2026.   
$18.00 (audio) starting January 1, 2027.   
Equivalent to $0.00225 per 10s audio through December 31, 2026.   
Equivalent to $0.0045 per 10s audio starting January 1, 2027.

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

Batch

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

$0.25 (text) through December 31, 2026.   
$0.50 (text) starting January 1, 2027.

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

$4.50 (audio) through December 31, 2026.   
$9.00 (audio) starting January 1, 2027.   
Equivalent to $0.001125 per 10s audio through December 31, 2026.   
Equivalent to $0.00225 per 10s audio starting January 1, 2027.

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

Flex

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

$0.25 (text) through December 31, 2026.   
$0.50 (text) starting January 1, 2027.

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

$4.50 (audio) through December 31, 2026.   
$9.00 (audio) starting January 1, 2027.   
Equivalent to $0.001125 per 10s audio through December 31, 2026.   
Equivalent to $0.00225 per 10s audio starting January 1, 2027.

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

Priority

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

$0.90 (text) through December 31, 2026.   
$1.80 (text) starting January 1, 2027.

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Free of charge

</td>
<td>

$16.20 (audio) through December 31, 2026.   
$32.40 (audio) starting January 1, 2027.   
Equivalent to $0.00405 per 10s audio through December 31, 2026.   
Equivalent to $0.0081 per 10s audio starting January 1, 2027.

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

* Audio tokens correspond to 25 tokens per second of audio.

## Supported languages {#supported-languages}

`gemini-3.8-flash-tts` detects the input language automatically and supports
**over 130 languages**:

| Language | Language | Language |
| :--- | :--- | :--- |
| Acehnese (Arab script) | Greek | Nepali (individual language) |
| Afrikaans | Guarani | Nigerian Fulfulde |
| Akan | Gujarati | North Azerbaijani |
| Amharic | Haitian Creole | Northern Sotho |
| Armenian | Halh Mongolian | Northern Uzbek |
| Assamese | Hausa | Norwegian Bokmål |
| Awadhi | Hebrew | Norwegian Nynorsk |
| Balinese | Hindi | Nyanja |
| Bangla | Hungarian | Occitan |
| Banjar (Arab script) | Icelandic | Odia (individual language) |
| Banjar (Latn script) | Igbo | Pangasinan |
| Bashkir | Iloko | Persian (Afghanistan) |
| Basque | Indonesian | Polish |
| Belarusian | Iranian Persian | Portuguese |
| Bemba | Italian | Punjabi |
| Bhojpuri | Japanese | Romanian |
| Bosnian | Javanese | Russian |
| Buginese | Kabyle | Santali |
| Bulgarian | Kamba | Serbian |
| Burmese | Kannada | Sindhi |
| Cantonese | Kashmiri (Arab script) | Sinhala |
| Catalan | Kashmiri (Deva script) | Slovak |
| Cebuano | Kazakh | Slovenian |
| Central Kurdish | Khmer | Somali |
| Chhattisgarhi | Kikuyu | South Azerbaijani |
| Chinese (Hans script) | Kinyarwanda | Southern Pashto |
| Chinese (Hant script) | Kongo | Southern Sotho |
| Crimean Tatar | Korean | Spanish |
| Croatian | Kyrgyz | Standard Arabic (Arab script) |
| Czech | Lao | Standard Arabic (Latn script) |
| Danish | Latgalian | Standard Latvian |
| Dutch | Lingala | Standard Malay |
| Dyula | Lithuanian | Swahili (individual language) |
| Dzongkha | Luxembourgish | Swati |
| Egyptian Arabic | Macedonian | Swedish |
| English | Magahi | Tajik |
| Estonian | Maithili | Tamil |
| Filipino | Malayalam | Telugu |
| Finnish | Maltese | Thai |
| French | Manipuri | Tigrinya |
| Galician | Marathi | Tosk Albanian |
| Ganda | Minangkabau (Arab script) | Turkish |
| Georgian | Minangkabau (Latn script) | Uyghur |
| German | Mizo | Vietnamese |
