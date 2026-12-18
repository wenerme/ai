# Transcription Sessions

## Create transcription session

**post** `/realtime/transcription_sessions`

For new integrations, use [Realtime client secrets](/api/docs/guides/realtime#beta-to-ga-migration) via `POST /v1/realtime/client_secrets`.
Set `session.type` to `transcription` and `session.audio.input.transcription.model` to `gpt-live-transcribe`.

This legacy route uses the older session format. The example uses WebSocket transcription after a committed turn.
Create an ephemeral API token for use in client-side applications with the
Realtime API specifically for realtime transcriptions.
Can be configured with the same session parameters as the `transcription_session.update` client event.

It responds with a session object, plus a `client_secret` key which contains
a usable ephemeral API token that can be used to authenticate browser clients
for the Realtime API.

Returns the created Realtime transcription session object, plus an ephemeral key.

### Body Parameters

Content type: `application/json`

- `include: optional array of "item.input_audio_transcription.logprobs"`

  The set of items to include in the transcription. Current available items are:
  `item.input_audio_transcription.logprobs`

  - `"item.input_audio_transcription.logprobs"`

- `input_audio_format: optional "pcm16" or "g711_ulaw" or "g711_alaw" (default: "pcm16")`

  The format of input audio. Options are `pcm16`, `g711_ulaw`, or `g711_alaw`.
  For `pcm16`, input audio must be 16-bit PCM at a 24kHz sample rate,
  single channel (mono), and little-endian byte order.

  - `"pcm16"`

  - `"g711_ulaw"`

  - `"g711_alaw"`

- `input_audio_noise_reduction: optional object { type }`

  Configuration for input audio noise reduction. This can be set to `null` to turn off.
  Noise reduction filters audio added to the input audio buffer before it is sent to VAD and the model.
  Filtering the audio can improve VAD and turn detection accuracy (reducing false positives) and model performance by improving perception of the input audio.

  - `type: optional NoiseReductionType`

    Type of noise reduction. `near_field` is for close-talking microphones such as headphones, `far_field` is for far-field microphones such as laptop or conference room microphones.

    - `"near_field"`

    - `"far_field"`

- `input_audio_transcription: optional AudioTranscription`

  Configuration for input audio transcription. The client can optionally set the language and prompt for transcription, these offer additional guidance to the transcription service.

  - `delay: optional "minimal" or "low" or "medium" or 2 more`

    Controls how long the model waits before emitting transcription text.
    Higher values can improve transcription accuracy at the cost of latency.
    Only supported with `gpt-realtime-whisper` in GA Realtime sessions.

    - `"minimal"`

    - `"low"`

    - `"medium"`

    - `"high"`

    - `"xhigh"`

  - `keywords: optional array of string`

    Words or phrases to guide transcription of the input audio. Supported by `gpt-transcribe` and `gpt-live-transcribe`.

  - `language: optional string`

    An ISO-639-1 language code for models that accept a single hint. For
    `gpt-transcribe` and `gpt-live-transcribe`, use `languages` instead.
    Do not send both fields.

  - `languages: optional array of string`

    Possible languages of the input audio, in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) format. Supported by `gpt-transcribe` and `gpt-live-transcribe`.

    `minItems: 1`

  - `model: optional string or "gpt-live-transcribe" or "gpt-transcribe" or "gpt-realtime-whisper"`

    Use `gpt-live-transcribe` for [live transcription](/api/docs/guides/realtime-transcription).
    This model does not support voice activity detection (VAD). To update a
    transcription session over WebSocket, send `session.update` with `session.type`
    set to `transcription`. Set `session.audio.input.transcription` to the model
    and language configuration and `session.audio.input.turn_detection` to `null`.
    If you omit `turn_detection`, models that support VAD keep the current
    setting. Switching to `gpt-live-transcribe` disables VAD even
    when you omit the field.
    Use `gpt-transcribe` for committed audio over WebSocket.
    The legacy Whisper 1 and GPT-4o transcription
    models are scheduled to shut down on February 26, 2027.

    - `string`

    - `"gpt-live-transcribe" or "gpt-transcribe" or "gpt-realtime-whisper"`

      Use `gpt-live-transcribe` for [live transcription](/api/docs/guides/realtime-transcription).
      This model does not support voice activity detection (VAD). To update a
      transcription session over WebSocket, send `session.update` with `session.type`
      set to `transcription`. Set `session.audio.input.transcription` to the model
      and language configuration and `session.audio.input.turn_detection` to `null`.
      If you omit `turn_detection`, models that support VAD keep the current
      setting. Switching to `gpt-live-transcribe` disables VAD even
      when you omit the field.
      Use `gpt-transcribe` for committed audio over WebSocket.
      The legacy Whisper 1 and GPT-4o transcription
      models are scheduled to shut down on February 26, 2027.

      - `"gpt-live-transcribe"`

      - `"gpt-transcribe"`

      - `"gpt-realtime-whisper"`

  - `prompt: optional string`

    Provide context about the recording, such as its topic or setting, for
    `gpt-live-transcribe` or `gpt-transcribe`.
    Use `keywords` for specific terms. The `gpt-realtime-whisper` model does not support prompts.
    For legacy `whisper-1` requests, supply a [list of keywords](/api/docs/guides/speech-to-text#prompting).

- `turn_detection: optional object { prefix_padding_ms, silence_duration_ms, threshold, type }`

  Set `turn_detection` to `null` to disable voice activity detection (VAD).
  On a session update, omitting this field preserves the current setting
  for models that support VAD. Switching to `gpt-live-transcribe`
  disables VAD even when you omit this field.
  Server VAD detects when speech starts and stops based on audio volume.

  - `prefix_padding_ms: optional integer`

    Amount of audio to include before the VAD detected speech (in
    milliseconds). Defaults to 300ms.

  - `silence_duration_ms: optional integer`

    Duration of silence to detect speech stop (in milliseconds). Defaults
    to 500ms. With shorter values the model will respond more quickly,
    but may jump in on short pauses from the user.

  - `threshold: optional number`

    Activation threshold for VAD (0.0 to 1.0), this defaults to 0.5. A
    higher threshold will require louder audio to activate the model, and
    thus might perform better in noisy environments.

  - `type: optional "server_vad"`

    Type of turn detection. Only `server_vad` is currently supported for transcription sessions.

    - `"server_vad"`

### Returns

- `client_secret: object { expires_at, value }`

  Ephemeral key returned by the API. Only present when the session is
  created on the server via REST API.

  - `expires_at: integer`

    Timestamp for when the token expires. Currently, all tokens expire
    after one minute.

    `format: unixtime`

  - `value: string`

    Ephemeral key usable in client environments to authenticate connections
    to the Realtime API. Use this in client-side environments rather than
    a standard API token, which should only be used server-side.

- `input_audio_format: optional string`

  The format of input audio. Options are `pcm16`, `g711_ulaw`, or `g711_alaw`.

- `input_audio_transcription: optional object { keywords, language, languages, 2 more }`

  Configuration of the transcription model.

  - `keywords: optional array of string`

    Words or phrases configured to guide transcription of the input audio.

  - `language: optional string or null`

    The language of the input audio.

  - `languages: optional array of string`

    The possible input audio languages configured for transcription, in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) format.

    `minItems: 1`

  - `model: optional string or "gpt-live-transcribe" or "gpt-transcribe" or "gpt-realtime-whisper"`

    Use `gpt-live-transcribe` for [live transcription](/api/docs/guides/realtime-transcription).
    This model does not support voice activity detection (VAD). To update a
    transcription session over WebSocket, send `session.update` with `session.type`
    set to `transcription`. Set `session.audio.input.transcription` to the model
    and language configuration and `session.audio.input.turn_detection` to `null`.
    If you omit `turn_detection`, models that support VAD keep the current
    setting. Switching to `gpt-live-transcribe` disables VAD even
    when you omit the field.
    Use `gpt-transcribe` for committed audio over WebSocket.
    The legacy Whisper 1 and GPT-4o transcription
    models are scheduled to shut down on February 26, 2027.

    - `string`

    - `"gpt-live-transcribe" or "gpt-transcribe" or "gpt-realtime-whisper"`

      Use `gpt-live-transcribe` for [live transcription](/api/docs/guides/realtime-transcription).
      This model does not support voice activity detection (VAD). To update a
      transcription session over WebSocket, send `session.update` with `session.type`
      set to `transcription`. Set `session.audio.input.transcription` to the model
      and language configuration and `session.audio.input.turn_detection` to `null`.
      If you omit `turn_detection`, models that support VAD keep the current
      setting. Switching to `gpt-live-transcribe` disables VAD even
      when you omit the field.
      Use `gpt-transcribe` for committed audio over WebSocket.
      The legacy Whisper 1 and GPT-4o transcription
      models are scheduled to shut down on February 26, 2027.

      - `"gpt-live-transcribe"`

      - `"gpt-transcribe"`

      - `"gpt-realtime-whisper"`

  - `prompt: optional string`

    The prompt configured for input audio transcription, when present.

- `modalities: optional array of "text" or "audio"`

  The set of modalities the model can respond with. To disable audio,
  set this to ["text"].

  - `"text"`

  - `"audio"`

- `turn_detection: optional object { prefix_padding_ms, silence_duration_ms, threshold, type }`

  This field is `null` when voice activity detection (VAD) is disabled.
  Server VAD detects when speech starts and stops based on audio volume.

  - `prefix_padding_ms: optional integer`

    Amount of audio to include before the VAD detected speech (in
    milliseconds). Defaults to 300ms.

  - `silence_duration_ms: optional integer`

    Duration of silence to detect speech stop (in milliseconds). Defaults
    to 500ms. With shorter values the model will respond more quickly,
    but may jump in on short pauses from the user.

  - `threshold: optional number`

    Activation threshold for VAD (0.0 to 1.0), this defaults to 0.5. A
    higher threshold will require louder audio to activate the model, and
    thus might perform better in noisy environments.

  - `type: optional string`

    Type of turn detection, only `server_vad` is currently supported.

### Example

```http
curl -X POST https://api.openai.com/v1/realtime/transcription_sessions \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "input_audio_transcription": { "model": "gpt-transcribe" }
  }'
```

#### Response example

```json
{
  "id": "sess_BBwZc7cFV3XizEyKGDCGL",
  "object": "realtime.transcription_session",
  "modalities": ["audio", "text"],
  "input_audio_format": "pcm16",
  "input_audio_transcription": {
    "model": "gpt-transcribe"
  },
  "client_secret": {
    "value": "ek_abc123",
    "expires_at": 1742188264
  }
}
```

## Domain Types

### Transcription Session Create Response

- `TranscriptionSessionCreateResponse object { client_secret, input_audio_format, input_audio_transcription, 2 more }`

  A new Realtime transcription session configuration.

  When a session is created on the server via REST API, the session object
  also contains an ephemeral key. Default TTL for keys is 10 minutes. This
  property is not present when a session is updated via the WebSocket API.

  - `client_secret: object { expires_at, value }`

    Ephemeral key returned by the API. Only present when the session is
    created on the server via REST API.

    - `expires_at: integer`

      Timestamp for when the token expires. Currently, all tokens expire
      after one minute.

      `format: unixtime`

    - `value: string`

      Ephemeral key usable in client environments to authenticate connections
      to the Realtime API. Use this in client-side environments rather than
      a standard API token, which should only be used server-side.

  - `input_audio_format: optional string`

    The format of input audio. Options are `pcm16`, `g711_ulaw`, or `g711_alaw`.

  - `input_audio_transcription: optional object { keywords, language, languages, 2 more }`

    Configuration of the transcription model.

    - `keywords: optional array of string`

      Words or phrases configured to guide transcription of the input audio.

    - `language: optional string or null`

      The language of the input audio.

    - `languages: optional array of string`

      The possible input audio languages configured for transcription, in [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) format.

      `minItems: 1`

    - `model: optional string or "gpt-live-transcribe" or "gpt-transcribe" or "gpt-realtime-whisper"`

      Use `gpt-live-transcribe` for [live transcription](/api/docs/guides/realtime-transcription).
      This model does not support voice activity detection (VAD). To update a
      transcription session over WebSocket, send `session.update` with `session.type`
      set to `transcription`. Set `session.audio.input.transcription` to the model
      and language configuration and `session.audio.input.turn_detection` to `null`.
      If you omit `turn_detection`, models that support VAD keep the current
      setting. Switching to `gpt-live-transcribe` disables VAD even
      when you omit the field.
      Use `gpt-transcribe` for committed audio over WebSocket.
      The legacy Whisper 1 and GPT-4o transcription
      models are scheduled to shut down on February 26, 2027.

      - `string`

      - `"gpt-live-transcribe" or "gpt-transcribe" or "gpt-realtime-whisper"`

        Use `gpt-live-transcribe` for [live transcription](/api/docs/guides/realtime-transcription).
        This model does not support voice activity detection (VAD). To update a
        transcription session over WebSocket, send `session.update` with `session.type`
        set to `transcription`. Set `session.audio.input.transcription` to the model
        and language configuration and `session.audio.input.turn_detection` to `null`.
        If you omit `turn_detection`, models that support VAD keep the current
        setting. Switching to `gpt-live-transcribe` disables VAD even
        when you omit the field.
        Use `gpt-transcribe` for committed audio over WebSocket.
        The legacy Whisper 1 and GPT-4o transcription
        models are scheduled to shut down on February 26, 2027.

        - `"gpt-live-transcribe"`

        - `"gpt-transcribe"`

        - `"gpt-realtime-whisper"`

    - `prompt: optional string`

      The prompt configured for input audio transcription, when present.

  - `modalities: optional array of "text" or "audio"`

    The set of modalities the model can respond with. To disable audio,
    set this to ["text"].

    - `"text"`

    - `"audio"`

  - `turn_detection: optional object { prefix_padding_ms, silence_duration_ms, threshold, type }`

    This field is `null` when voice activity detection (VAD) is disabled.
    Server VAD detects when speech starts and stops based on audio volume.

    - `prefix_padding_ms: optional integer`

      Amount of audio to include before the VAD detected speech (in
      milliseconds). Defaults to 300ms.

    - `silence_duration_ms: optional integer`

      Duration of silence to detect speech stop (in milliseconds). Defaults
      to 500ms. With shorter values the model will respond more quickly,
      but may jump in on short pauses from the user.

    - `threshold: optional number`

      Activation threshold for VAD (0.0 to 1.0), this defaults to 0.5. A
      higher threshold will require louder audio to activate the model, and
      thus might perform better in noisy environments.

    - `type: optional string`

      Type of turn detection, only `server_vad` is currently supported.
