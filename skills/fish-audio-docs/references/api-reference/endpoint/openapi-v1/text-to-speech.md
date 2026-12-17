---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fish.audio/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Text to Speech API

> Convert text to speech

> [!WARNING]
>
> This endpoint only accepts `application/json` and `application/msgpack`.
>
> For best results, upload reference audio using the [create model](../model/create-model.md) before using this one. This improves speech quality and reduces latency.
>
> To upload audio clips directly, without pre-uploading, serialize the request body with MessagePack as per the [instructions](https://docs.fish.audio/features/text-to-speech.md#direct-api-messagepack).

> [!NOTE]
>
> Audio formats supported:
>
> * WAV / PCM
>   * Sample Rate: 8kHz, 16kHz, 24kHz, 32kHz, 44.1kHz
>   * Default Sample Rate: 44.1kHz
>   * 16-bit, mono
> * MP3
>   * Sample Rate: 32kHz, 44.1kHz
>   * Default Sample Rate: 44.1kHz
>   * mono
>   * Bitrate: 64kbps, 128kbps (default), 192kbps
> * Opus
>   * Sample Rate: 48kHz
>   * Default Sample Rate: 48kHz
>   * mono
>   * Bitrate: -1000 (auto), 24kbps, 32kbps (default), 48kbps, 64kbps

```bash cURL theme={null}
# Sarah is a public voice from the Voice Library.
curl --fail --request POST https://api.fish.audio/v1/tts \
  --header "Authorization: Bearer $FISH_API_KEY" \
  --header "Content-Type: application/json" \
  --header "model: s3-pro" \
  --data '{
    "text": "Hello! Welcome to Fish Audio.",
    "reference_id": "933563129e564b19a115bedd57b7406a",
    "format": "mp3"
  }' \
  --output speech.mp3
```

```python Python theme={null}
from pathlib import Path

from fishaudio import FishAudio

client = FishAudio()  # reads FISH_API_KEY

# Sarah is a public voice from the Voice Library.
audio = client.tts.convert(
    text="Hello! Welcome to Fish Audio.",
    reference_id="933563129e564b19a115bedd57b7406a",
    model="s3-pro",
    format="mp3",
)
Path("speech.mp3").write_bytes(audio)
print("Wrote speech.mp3")
```

```typescript TypeScript theme={null}
import { FishAudioClient } from "fish-audio";
import { writeFile } from "node:fs/promises";

// Reads FISH_API_KEY from the environment.
const client = new FishAudioClient();

// Sarah is a public voice from the Voice Library.
const stream = await client.textToSpeech.convert(
  {
    text: "Hello! Welcome to Fish Audio.",
    reference_id: "933563129e564b19a115bedd57b7406a",
    format: "mp3",
  },
  "s3-pro"
);
await writeFile("speech.mp3", stream);
console.log("Wrote speech.mp3");
```

```go Go theme={null}
package main

import (
	"context"
	"fmt"
	"log"
	"os"

	"github.com/fishaudio/fish-audio-go"
)

func main() {
	client := fishaudio.NewClient() // reads FISH_API_KEY
	ctx := context.Background()
	// Sarah is a public voice from the Voice Library.
	params := &fishaudio.ConvertParams{
		Text:        "Hello! Welcome to Fish Audio.",
		ReferenceID: "933563129e564b19a115bedd57b7406a",
		Model:       "s3-pro",
		Format:      "mp3",
	}
	audio, err := client.TTS.Convert(ctx, params)
	if err != nil {
		log.Fatal(err)
	}
	err = os.WriteFile("speech.mp3", audio, 0o644)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println("Wrote speech.mp3")
}
```

```text 200 theme={null}
Content-Type: audio/mpeg

(the MP3 audio bytes)
```

```json 400 Unknown reference_id theme={null}
{
  "message": "Reference not found",
  "status": 400
}
```

```json 400 Missing text theme={null}
{
  "message": "Failed to parse json request body: missing field `text` at line 1 column 2",
  "status": 400
}
```

```json 401 theme={null}
{
  "status": 401,
  "message": "Invalid Token"
}
```


## OpenAPI

````yaml post /v1/tts
openapi: 3.1.0
info:
  title: FishAudio OpenAPI
  version: '1'
servers:
  - description: Fish Audio API
    url: https://api.fish.audio
security: []
tags: []
paths:
  /v1/tts:
    post:
      tags:
        - OpenAPI v1
      summary: Text to Speech
      parameters:
        - in: header
          name: model
          description: >-
            Specify which TTS model to use. Use `s3-pro-free` for the free
            developer tier. If omitted or set to an unrecognized value, the
            request falls back to `s3-pro`.
          required: false
          schema:
            default: s3-pro
            enum:
              - s1
              - s2-pro
              - s2.1-pro
              - s2.1-pro-free
              - drama-3
              - s3-pro
              - s3-pro-free
            title: Model
            type: string
          deprecated: false
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/TTSRequest'
          application/msgpack:
            schema:
              $ref: '#/components/schemas/TTSRequest'
      responses:
        '200':
          description: Request fulfilled, document follows
          headers:
            Transfer-Encoding:
              schema:
                type: string
              description: chunked
        '401':
          description: No permission -- see authorization schemes
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  status:
                    title: Status
                    type: integer
                  message:
                    title: Message
                    type: string
                  reason:
                    anyOf:
                      - type: string
                      - type: 'null'
                    default: null
                    title: Reason
                required:
                  - status
                  - message
                type: object
        '402':
          description: No payment -- see charging schemes
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  status:
                    title: Status
                    type: integer
                  message:
                    title: Message
                    type: string
                  reason:
                    anyOf:
                      - type: string
                      - type: 'null'
                    default: null
                    title: Reason
                required:
                  - status
                  - message
                type: object
        '403':
          description: Request forbidden -- authorization will not help
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  status:
                    title: Status
                    type: integer
                  message:
                    title: Message
                    type: string
                  reason:
                    anyOf:
                      - type: string
                      - type: 'null'
                    default: null
                    title: Reason
                required:
                  - status
                  - message
                type: object
        '503':
          description: The server cannot process the request due to a high load
          headers: {}
          content:
            application/json:
              schema:
                properties:
                  status:
                    title: Status
                    type: integer
                  message:
                    title: Message
                    type: string
                  reason:
                    anyOf:
                      - type: string
                      - type: 'null'
                    default: null
                    title: Reason
                required:
                  - status
                  - message
                type: object
      security:
        - BearerAuth: []
      x-codeSamples:
        - lang: bash
          label: Single Speaker
          source: |-
            curl --request POST \
              --url https://api.fish.audio/v1/tts \
              --header "Authorization: Bearer ${FISH_API_KEY}" \
              --header 'Content-Type: application/json' \
              --header 'model: s3-pro' \
              --data '{
                "text": "Hello! Welcome to Fish Audio.",
                "reference_id": "model-id",
                "temperature": 0.7,
                "top_p": 0.7,
                "prosody": {
                  "speed": 1,
                  "volume": 0,
                  "normalize_loudness": true
                },
                "chunk_length": 300,
                "normalize": true,
                "format": "mp3",
                "sample_rate": 44100,
                "mp3_bitrate": 128,
                "latency": "normal",
                "max_new_tokens": 1024,
                "repetition_penalty": 1.2,
                "min_chunk_length": 50,
                "condition_on_previous_chunks": true,
                "early_stop_threshold": 1
              }'
        - lang: bash
          label: Multi Speaker (not available on s1)
          source: |-
            curl --request POST \
              --url https://api.fish.audio/v1/tts \
              --header "Authorization: Bearer ${FISH_API_KEY}" \
              --header 'Content-Type: application/json' \
              --header 'model: s3-pro' \
              --data '{
                "text": "<|speaker:0|>Hello!<|speaker:1|>Hi there!",
                "reference_id": ["speaker-a-id", "speaker-b-id"],
                "temperature": 0.7,
                "top_p": 0.7,
                "prosody": {
                  "speed": 1,
                  "volume": 0,
                  "normalize_loudness": true
                },
                "chunk_length": 300,
                "normalize": true,
                "format": "mp3",
                "sample_rate": 44100,
                "mp3_bitrate": 128,
                "latency": "normal",
                "max_new_tokens": 1024,
                "repetition_penalty": 1.2,
                "min_chunk_length": 50,
                "condition_on_previous_chunks": true,
                "early_stop_threshold": 1
              }'
components:
  schemas:
    TTSRequest:
      description: >-
        Request body for text-to-speech synthesis. Supports single-speaker
        synthesis on all compatible TTS models. Multi-speaker dialogue synthesis
        is available with `s3-pro`, `s3-pro-free`, the S2 family (`s2-pro`,
        `s2.1-pro`), and `drama-3`, not `s1`.


        ## Single Speaker

        Provide either `reference_id` (string) pointing to a voice model, or
        `references` (array of ReferenceAudio) for zero-shot cloning.


        ## Multiple Speakers (Dialogue — `s3-pro`, `s3-pro-free`, S2 family and
        `drama-3`)

        For multi-speaker synthesis, provide:

        - `reference_id`: array of voice model IDs, e.g., ["speaker-0-id",
        "speaker-1-id"]

        - `text`: use speaker tags `<|speaker:0|>`, `<|speaker:1|>`, etc. to
        indicate speaker changes, e.g., "<|speaker:0|>Hello!<|speaker:1|>Hi
        there!"


        Alternatively, for zero-shot multi-speaker:

        - `references`: 2D array where each inner array contains references for
        one speaker

        - `reference_id`: array of identifiers (can be arbitrary strings for
        zero-shot)


        ## Example (Multi-Speaker with Model IDs)

        ```json

        {
          "text": "<|speaker:0|>Good morning!<|speaker:1|>Good morning! How are you?<|speaker:0|>I'm great, thanks!",
          "reference_id": ["model-id-alice", "model-id-bob"]
        }

        ```
      properties:
        text:
          description: Text to convert to speech.
          title: Text
          type: string
        temperature:
          default: 0.7
          description: >-
            Controls expressiveness. Higher is more varied, lower is more
            consistent.
          maximum: 1
          minimum: 0
          title: Temperature
          type: number
        top_p:
          default: 0.7
          description: Controls diversity via nucleus sampling.
          maximum: 1
          minimum: 0
          title: Top P
          type: number
        references:
          anyOf:
            - description: 'Single speaker: array of reference audio samples'
              items:
                $ref: '#/components/schemas/ReferenceAudio'
              type: array
            - description: >-
                Multiple speakers: array of arrays, where each inner array
                contains reference samples for one speaker
              items:
                items:
                  $ref: '#/components/schemas/ReferenceAudio'
                type: array
              type: array
            - type: 'null'
          description: >-
            Inline voice references for zero-shot cloning. Requires MessagePack
            (not JSON). For single speaker, provide an array of ReferenceAudio
            objects. For multiple speakers, provide an array of arrays where
            each inner array contains references for one speaker.
            **Multi-speaker is available with `s3-pro`, `s3-pro-free`, the S2
            family (`s2-pro`, `s2.1-pro`), and `drama-3`, not `s1`.** The
            speaker index corresponds to the index in reference_id array.
            Example for multi-speaker: [[{audio, text}], [{audio, text}, {audio,
            text}]] for 2 speakers where speaker 1 has 2 reference samples.
          title: References
        reference_id:
          anyOf:
            - description: 'Single speaker: voice model ID string'
              type: string
            - description: 'Multiple speakers: array of voice model IDs, one per speaker'
              items:
                type: string
              type: array
            - type: 'null'
          default: null
          description: >-
            Voice model ID(s) from Fish Audio library or your custom models. For
            single-speaker synthesis, provide a string. For multi-speaker
            synthesis (dialogue), provide an array of model IDs. **Multi-speaker
            is available with `s3-pro`, `s3-pro-free`, the S2 family (`s2-pro`,
            `s2.1-pro`), and `drama-3`, not `s1`.** When using multiple
            speakers, use speaker tags in your text like `<|speaker:0|>` and
            `<|speaker:1|>` to indicate speaker changes. Example:
            `<|speaker:0|>Hello!<|speaker:1|>Hi there!<|speaker:0|>How are you?`
            with `reference_id: ["speaker-a-id", "speaker-b-id"]`.
          title: Reference Id
        prosody:
          anyOf:
            - $ref: '#/components/schemas/ProsodyControl'
            - type: 'null'
          default: null
          description: Speed and volume adjustments for the output.
        chunk_length:
          default: 300
          description: Text segment size for processing.
          maximum: 300
          minimum: 100
          title: Chunk Length
          type: integer
        normalize:
          default: true
          description: >-
            Rewrites numbers, dates, units and symbols as spoken words before
            synthesis, improving stability. Uses `language` when it is set and
            otherwise detects the language of each text chunk.
          title: Normalize
          type: boolean
        language:
          anyOf:
            - maxLength: 35
              pattern: ^[A-Za-z0-9_-]*$
              type: string
            - type: 'null'
          default: null
          description: >-
            BCP-47 language tag of the text, for example `en`, `es-MX` or
            `zh-CN`. Case-insensitive, and `_` is read as `-`. Used only by text
            normalization (how numbers, dates, units and symbols are spelled out
            before synthesis) and by word-timestamp alignment. It is not passed
            to the speech model and does not change the voice, accent or audio
            quality; a wrong tag only changes how those tokens are spelled out.
            Omit it, or send `auto` or an empty string, to detect the language
            per chunk. A tag without dedicated normalization rules skips
            normalization instead of failing. Without a region, Spanish follows
            Spain conventions; send `es-MX` for Mexican readings. When
            `normalize` is false it only affects word timestamps. For text that
            mixes languages, leave it unset.
          examples:
            - en
            - es-MX
            - zh-CN
          title: Language
        format:
          default: mp3
          description: Output audio format.
          enum:
            - wav
            - pcm
            - mp3
            - opus
          title: Format
          type: string
        sample_rate:
          anyOf:
            - type: integer
            - type: 'null'
          default: null
          description: >-
            Audio sample rate in Hz. When null, uses the format's default (44100
            Hz for most formats, 48000 Hz for opus).
          title: Sample Rate
        mp3_bitrate:
          default: 128
          description: MP3 bitrate in kbps. Only applies when format is mp3.
          enum:
            - 64
            - 128
            - 192
          title: Mp3 Bitrate
          type: integer
        opus_bitrate:
          default: -1000
          description: >-
            Opus bitrate in bps. -1000 for automatic. Only applies when format
            is opus.
          enum:
            - -1000
            - 24000
            - 32000
            - 48000
            - 64000
          title: Opus Bitrate
          type: integer
        latency:
          default: balanced
          description: >-
            Latency-quality trade-off. normal: best quality, balanced: reduced
            latency, low: lowest latency.
          enum:
            - low
            - normal
            - balanced
          title: Latency
          type: string
        max_new_tokens:
          default: 1024
          description: Maximum audio tokens to generate per text chunk.
          title: Max New Tokens
          type: integer
        repetition_penalty:
          default: 1.2
          description: >-
            Penalty for repeating audio patterns. Values above 1.0 reduce
            repetition.
          title: Repetition Penalty
          type: number
        min_chunk_length:
          default: 50
          description: Minimum characters before splitting into a new chunk.
          maximum: 100
          minimum: 0
          title: Min Chunk Length
          type: integer
        condition_on_previous_chunks:
          default: true
          description: Use previous audio as context for voice consistency.
          title: Condition On Previous Chunks
          type: boolean
        early_stop_threshold:
          default: 1
          description: Early stopping threshold for batch processing.
          maximum: 1
          minimum: 0
          title: Early Stop Threshold
          type: number
        features:
          default: []
          description: >-
            Optional request-scoped TTS feature flags forwarded verbatim to the
            inference backend. Use ["quality-guard"] to enable the quality guard
            for this synthesis request. Feature availability is determined by
            the inference backend.
          items:
            type: string
          title: Features
          type: array
        pronunciation_dictionary:
          anyOf:
            - description: >-
                Reference form: list of pointers to platform pronunciation
                dictionaries. Each entry identifies a dictionary by `id` and
                `version`; the server resolves the contents from the platform
                service before forwarding them to the inference engine.
              items:
                $ref: '#/components/schemas/PronunciationDictionaryRef'
              maxItems: 3
              type: array
            - description: >-
                Inline form: list of literal pronunciation dictionaries. Each
                dictionary carries an `items` array of `{key, value, type?,
                case_sensitive?}` entries.
              items:
                $ref: '#/components/schemas/PronunciationDictionaryInline'
              maxItems: 3
              type: array
            - type: 'null'
          default: null
          description: >-
            Optional list of up to 3 pronunciation dictionaries to apply during
            synthesis. Provide either references to platform-managed
            dictionaries OR inline literal dictionaries (the two forms are
            mutually exclusive in a single request). The server resolves and
            merges the dictionaries, then forwards the full merged dictionary to
            the inference engine, which performs the substitution. Each entry
            sets `type` to `phoneme` (default: the value is spoken as a phonetic
            form) or `alias` (plain text replacement). Usage is billed on the
            text actually synthesized, with alias replacements counted: an alias
            that expands a key is billed for the longer text, one that shortens
            it is billed for the shorter text; phoneme rules never change
            billing. Matching is plain substring matching, leftmost-longest, and
            case-insensitive unless an entry sets `case_sensitive`. Missing or
            unresolvable references are silently dropped — the request still
            succeeds. Use `application/json` or `application/msgpack`
            content-type; nested arrays are not representable in
            `multipart/form-data`.
          title: Pronunciation Dictionary
      required:
        - text
      title: TTSRequest
      type: object
    ReferenceAudio:
      description: >-
        A voice sample with its transcript, used for zero-shot voice cloning.
        The model will attempt to match the voice characteristics from the audio
        sample.
      properties:
        audio:
          description: >-
            Raw audio bytes of the voice sample. Supported formats: WAV, MP3,
            FLAC. For best results, use 10-30 seconds of clear speech with
            minimal background noise.
          format: binary
          title: Audio
          type: string
        text:
          description: >-
            The exact transcript of what is spoken in the audio sample. Accuracy
            is important for voice cloning quality.
          title: Text
          type: string
      required:
        - audio
        - text
      title: ReferenceAudio
      type: object
    ProsodyControl:
      description: >-
        Controls for adjusting the prosody (rhythm and intonation) of generated
        speech.
      properties:
        speed:
          default: 1
          description: >-
            Speaking rate multiplier. Valid range: 0.5 to 2.0. 1.0 = normal
            speed, 0.5 = half speed, 2.0 = double speed. Useful for adjusting
            pacing without regenerating audio.
          title: Speed
          type: number
        volume:
          default: 0
          description: >-
            Volume adjustment in decibels (dB). 0 = no change, positive values =
            louder, negative values = quieter.
          title: Volume
          type: number
        normalize_loudness:
          default: true
          description: >-
            Normalize output loudness for more consistent perceived volume.
            Applies to the S2 family (`s2-pro`, `s2.1-pro`, `s2.1-pro-free`); on
            `s1` it is accepted but has no effect.
          title: Normalize Loudness
          type: boolean
      title: ProsodyControl
      type: object
    PronunciationDictionaryRef:
      additionalProperties: false
      description: >-
        Reference to a server-managed pronunciation dictionary. The server
        resolves contents via the platform pronunciation-dictionaries API and
        forwards the full merged dictionary to the inference engine, which
        performs the substitution.
      properties:
        id:
          description: Dictionary identifier as registered on the platform.
          pattern: ^[A-Za-z0-9_-]{1,128}$
          title: Id
          type: string
        version:
          description: >-
            Immutable version identifier for the dictionary. Version is required
            — there is no implicit `latest`.
          pattern: ^[A-Za-z0-9_-]{1,128}$
          title: Version
          type: string
      required:
        - id
        - version
      title: PronunciationDictionaryRef
      type: object
    PronunciationDictionaryInline:
      additionalProperties: false
      description: >-
        Inline literal pronunciation dictionary. The server forwards the entries
        directly to the inference engine without contacting the platform.
      properties:
        items:
          description: >-
            Replacement entries for this dictionary. See the top-level
            `pronunciation_dictionary` field description for replacement
            semantics.
          items:
            $ref: '#/components/schemas/PronunciationItem'
          maxItems: 5000
          title: Items
          type: array
      required:
        - items
      title: PronunciationDictionaryInline
      type: object
    PronunciationItem:
      additionalProperties: false
      description: >-
        A single key/value entry in a pronunciation dictionary. The inference
        engine replaces every occurrence of `key` in the request text with
        `value` during synthesis. With the default `type: "phoneme"` the value
        is spoken as a phonetic form; with `type: "alias"` it is substituted as
        plain text.
      properties:
        key:
          description: >-
            Source substring to match. Pure substring match — no tokenization,
            no regex. Overlapping matches resolve leftmost-longest. For CJK text
            include enough context to disambiguate. For `type: "alias"` the key
            must not start or end with whitespace and must not contain control
            characters, `<`, `>`, `(`, `)`, `[` or `]`.
          maxLength: 256
          minLength: 1
          title: Key
          type: string
        value:
          description: >-
            Replacement for the key during synthesis. For `type: "phoneme"` this
            is a phonetic representation; dictionary authors should NOT include
            the `<|phoneme_start|>` / `<|phoneme_end|>` markers themselves,
            because the inference engine wraps the value with those markers
            internally so the body is treated as phonemes rather than
            orthographic text. For `type: "alias"` this is plain text
            substituted verbatim (then normalized with the rest of the request
            text) and must not contain `<|` or `|>`. Requests whose key or value
            contain either phoneme marker are rejected.
          maxLength: 1024
          minLength: 1
          title: Value
          type: string
        type:
          default: phoneme
          description: >-
            How `value` replaces `key`. `phoneme` (default) speaks the value as
            a phonetic form. `alias` substitutes the literal text, which then
            goes through the same text normalization as the rest of the request.
            Omitted or `null` means `phoneme`, so existing dictionaries and
            clients keep their behaviour. Any other value is rejected. Usage is
            billed on the text actually synthesized, with alias replacements
            counted: an alias that expands a key is billed for the longer text,
            one that shortens it is billed for the shorter text; phoneme rules
            never change billing.
          enum:
            - phoneme
            - alias
          title: Type
          type: string
        case_sensitive:
          default: false
          description: >-
            When true the match is case-sensitive; when false ASCII case folding
            is applied.
          title: Case Sensitive
          type: boolean
      required:
        - key
        - value
      title: PronunciationItem
      type: object
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
