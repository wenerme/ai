> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Text-to-speech generation (TTS)

The Gemini API can transform text input into single-speaker or multi-speaker
audio using Gemini text-to-speech (TTS) generation capabilities.
Text-to-speech generation is
*[controllable](/docs/speech-generation#controllable)*, meaning you can combine
structured turn metadata (`speech_metadata`) and inline vocal tags to guide the
*style*, *accent*, *pace*, and *tone* of the audio.

The TTS capability differs from speech generation provided through the
[Live API](/docs/live-api), which is designed for interactive,
unstructured audio, and multimodal inputs and outputs. While the Live API excels
in dynamic conversational contexts, TTS through the Gemini API
is tailored for scenarios that require exact text recitation with fine-grained
control over style and sound, such as podcast or audiobook generation.

This guide shows you how to generate single-speaker and multi-speaker audio from
text using [Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts)
(`gemini-3.8-flash-tts`) and
[Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts)
(`gemini-3.8-flash-lite-tts`).

## Before you begin {#before-you-begin .hide-from-toc}

Ensure you use a Gemini TTS model listed in the
[Supported models](/docs/speech-generation#supported-models) section, and
upgrade to the latest Google GenAI SDK (`google-genai >= 2.25.0` for Python or
`@google/genai >= 2.24.0` for JavaScript/TypeScript) or use the REST API. For
optimal results, review
[When to use which model](/docs/speech-generation#when-to-use-which-model) to
select the best model for your workload.

> **Important:**
>
> `google-genai >= 3.0.0` (Python) and `@google/genai >= 3.0.0` (JavaScript/TypeScript)
> default to API version `v1`. Gemini TTS requires `v1beta`. Always pin `v1beta`
> when initializing the client
> (`genai.Client(http_options={"api_version": "v1beta"})` or
> `new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } })`). Omitting `v1beta`
> returns `404` `not_found` for TTS models (for example,
> `Model 'gemini-3.8-flash-tts' not found. If this model or capability is only available in v1beta, set the API version to 'v1beta'`).
> It returns `400` `invalid_request` for `v1beta`-only fields (for example,
> `The field 'speech_config' at 'generation_config' is only available in v1beta`).

You may find it useful to
[test the Gemini TTS models in AI Studio](https://aistudio.google.com/generate-speech)
before you start building.

> **Note:**
>
> TTS models accept text-only inputs and produce audio-only outputs. For a
> complete list of restrictions specific to TTS models, review the
> [Limitations](/docs/speech-generation#limitations) section.

## Single-speaker TTS {#single-speaker}

To convert text to single-speaker audio with Gemini 3.8 TTS models, pass the
verbatim transcript in `input`, attach turn-level styling using a
`speech_metadata` annotation, and configure your voice in
`generation_config.speech_config`. You can choose a voice from the prebuilt
[voice options](/docs/speech-generation#voices), the Extended Voice Library
(`GET /v1beta/voices`), a custom [Voice design](/docs/voice-design) or
[Voice remixing](/docs/voice-remixing) ID (`voice_...`), or a
[Voice replication](/docs/voice-replication) ID (`voice_...`, or optional
stateless `voicekey_...`).

This example saves the output audio from the model in a WAV file:

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    model="gemini-3.8-flash-tts",
    input=[{
        "type": "user_input",
        "content": [{
            "type": "text",
            "text": "Have a wonderful day!",
            "annotations": [{
                "type": "speech_metadata",
                "style": "cheerful and friendly",
            }],
        }],
    }],
    response_format={"type": "audio"},
    generation_config={
        "speech_config": [
            {"voice": "Kore"},
        ]
    },
)

with open("out.wav", "wb") as f:
    f.write(base64.b64decode(interaction.output_audio.data))
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'node:fs';

async function main() {
   const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

   const interaction = await client.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input: [{
         type: 'user_input',
         content: [{
            type: 'text',
            text: 'Have a wonderful day!',
            annotations: [{
               type: 'speech_metadata',
               style: 'cheerful and friendly',
            }],
         }],
      }],
      response_format: { type: 'audio' },
      generation_config: {
         speech_config: [
            { voice: 'Kore' },
         ],
      },
   });

   if (interaction.output_audio?.data) {
      const audioBuffer = Buffer.from(interaction.output_audio.data, 'base64');
      fs.writeFileSync('out.wav', audioBuffer);
   }
}
await main();
```

REST

```sh
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-3.8-flash-tts",
    "input": [{
      "type": "user_input",
      "content": [{
        "type": "text",
        "text": "Have a wonderful day!",
        "annotations": [{
          "type": "speech_metadata",
          "style": "cheerful and friendly"
        }]
      }]
    }],
    "response_format": {
       "type": "audio"
     },
    "generation_config": {
      "speech_config": [
        { "voice": "Kore" }
      ]
    }
  }' | jq -r '[.steps[] | select(.type=="model_output") | .content[] | select(.type=="audio")] | last | .data' | base64 --decode > out.wav
```

CLI

```bash
# Requires gemini-api v0.5.0+ for --style.
gemini-api tts 'Have a wonderful day!' \
  --voice Kore \
  --style 'cheerful and friendly' \
  --out out.wav
```

In the Python and JavaScript SDKs, you can retrieve generated audio data by
using the `interaction.output_audio` convenience property, which returns the
last generated audio block (in raw REST JSON responses, the base64-encoded audio
is stored in `steps[].content[].data`).

## Multi-speaker TTS {#multi-speaker}

For multi-speaker dialogue, configure two speakers in `speech_config.speakers`
and pass each turn as a separate text item with a `speech_metadata` annotation
specifying the `speaker` and optional turn-level `style`. Notice that
`speech_config` accepts an array (`[{"voice": "..."}]`) for single-speaker
generation and an object (`{"speakers": [...]}`) for multi-speaker generation:

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    model="gemini-3.8-flash-tts",
    input=[{
        "type": "user_input",
        "content": [
            {
                "type": "text",
                "text": "How's it going today Jane?",
                "annotations": [{
                    "type": "speech_metadata",
                    "speaker": "Joe",
                    "style": "cheerful and friendly",
                }],
            },
            {
                "type": "text",
                "text": "Not too bad, how about you? Ready to test these new voices?",
                "annotations": [{
                    "type": "speech_metadata",
                    "speaker": "Jane",
                    "style": "calm and relaxed",
                }],
            },
        ],
    }],
    response_format={"type": "audio"},
    generation_config={
        "speech_config": {
            "speakers": [
                {"speaker": "Joe", "voice": "Puck"},
                {"speaker": "Jane", "voice": "Kore"},
            ],
        }
    },
)

with open("out.wav", "wb") as f:
    f.write(base64.b64decode(interaction.output_audio.data))
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'node:fs';

async function main() {
   const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

   const interaction = await client.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input: [{
         type: 'user_input',
         content: [
            {
               type: 'text',
               text: "How's it going today Jane?",
               annotations: [{
                  type: 'speech_metadata',
                  speaker: 'Joe',
                  style: 'cheerful and friendly',
               }],
            },
            {
               type: 'text',
               text: 'Not too bad, how about you? Ready to test these new voices?',
               annotations: [{
                  type: 'speech_metadata',
                  speaker: 'Jane',
                  style: 'calm and relaxed',
               }],
            },
         ],
      }],
      response_format: { type: 'audio' },
      generation_config: {
         speech_config: {
            speakers: [
               { speaker: 'Joe', voice: 'Puck' },
               { speaker: 'Jane', voice: 'Kore' },
            ],
         },
      },
   });

   if (interaction.output_audio?.data) {
      const audioBuffer = Buffer.from(interaction.output_audio.data, 'base64');
      fs.writeFileSync('out.wav', audioBuffer);
   }
}

await main();
```

REST

```sh
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "model": "gemini-3.8-flash-tts",
  "input": [{
    "type": "user_input",
    "content": [
      {
        "type": "text",
        "text": "How'\''s it going today Jane?",
        "annotations": [{
          "type": "speech_metadata",
          "speaker": "Joe",
          "style": "cheerful and friendly"
        }]
      },
      {
        "type": "text",
        "text": "Not too bad, how about you? Ready to test these new voices?",
        "annotations": [{
          "type": "speech_metadata",
          "speaker": "Jane",
          "style": "calm and relaxed"
        }]
      }
    ]
  }],
  "response_format": {
       "type": "audio"
     },
  "generation_config": {
    "speech_config": {
      "speakers": [
        { "speaker": "Joe", "voice": "Puck" },
        { "speaker": "Jane", "voice": "Kore" }
      ]
    }
  }
}'
```

CLI

```bash
# Requires gemini-api v0.5.0+ for per-turn [style] annotations.
gemini-api tts "Joe [cheerful and friendly]: How's it going today Jane? Jane [calm and relaxed]: Not too bad, how about you? Ready to test these new voices?" \
  --multi-speaker "Joe=Puck,Jane=Kore" --out out.wav
```

## Control speech style with metadata and tags {#controllable}

Gemini 3.8 TTS treats the `text` field strictly as a verbatim transcript. To
control delivery without having stage directions read aloud, split your
instructions by scope:

*   **Sustained turn-level delivery (`speech_metadata.style`):** Put emotions,
    delivery style, prosody, pacing, and volume that apply across an entire turn
    in the `style` field (for example, `"style": "whispered urgently"`,
    `"style": "out of breath"`, or `"style": "warm and enthusiastic"`).
*   **Point-in-time events (inline tags):** Place momentary non-speech vocal
    bursts or pauses directly inside the transcript using angle brackets (for
    example, `"Wait... <short pause> did you hear that? <sigh>"` or
    `"Excuse me <cough> as I was saying..."`).

See the [Prompting guide](/docs/speech-generation#prompting-guide) for
comprehensive best practices.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    model="gemini-3.8-flash-tts",
    input=[{
        "type": "user_input",
        "content": [
            {
                "type": "text",
                "text": "Wait... <short pause> look under that fallen log! Is that a blue-spotted salamander?",
                "annotations": [{
                    "type": "speech_metadata",
                    "speaker": "Dr. Anya",
                    "style": "whispered urgently",
                }],
            },
            {
                "type": "text",
                "text": "<gasp> No way! <laugh> We've been searching for this species all season!",
                "annotations": [{
                    "type": "speech_metadata",
                    "speaker": "Liam",
                    "style": "warm and enthusiastic",
                }],
            },
        ],
    }],
    response_format={"type": "audio"},
    generation_config={
        "speech_config": {
            "speakers": [
                {"speaker": "Dr. Anya", "voice": "Kore"},
                {"speaker": "Liam", "voice": "Puck"},
            ],
        }
    },
)

with open("out.wav", "wb") as f:
    f.write(base64.b64decode(interaction.output_audio.data))
```

JavaScript

```javascript
import * as fs from 'node:fs';
import {GoogleGenAI} from '@google/genai';

async function main() {
   const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

   const interaction = await client.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input: [{
         type: 'user_input',
         content: [
            {
               type: 'text',
               text: 'Wait... <short pause> look under that fallen log! Is that a blue-spotted salamander?',
               annotations: [{
                  type: 'speech_metadata',
                  speaker: 'Dr. Anya',
                  style: 'whispered urgently',
               }],
            },
            {
               type: 'text',
               text: "<gasp> No way! <laugh> We've been searching for this species all season!",
               annotations: [{
                  type: 'speech_metadata',
                  speaker: 'Liam',
                  style: 'warm and enthusiastic',
               }],
            },
         ],
      }],
      response_format: { type: 'audio' },
      generation_config: {
         speech_config: {
            speakers: [
               { speaker: 'Dr. Anya', voice: 'Kore' },
               { speaker: 'Liam', voice: 'Puck' },
            ],
         },
      },
   });

   if (interaction.output_audio?.data) {
      const audioBuffer = Buffer.from(interaction.output_audio.data, 'base64');
      fs.writeFileSync('out.wav', audioBuffer);
   }
}

await main();
```

REST

```sh
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-3.8-flash-tts",
    "input": [{
      "type": "user_input",
      "content": [
        {
          "type": "text",
          "text": "Wait... <short pause> look under that fallen log! Is that a blue-spotted salamander?",
          "annotations": [{
            "type": "speech_metadata",
            "speaker": "Dr. Anya",
            "style": "whispered urgently"
          }]
        },
        {
          "type": "text",
          "text": "<gasp> No way! <laugh> We'\''ve been searching for this species all season!",
          "annotations": [{
            "type": "speech_metadata",
            "speaker": "Liam",
            "style": "warm and enthusiastic"
          }]
        }
      ]
    }],
    "response_format": {
      "type": "audio"
    },
    "generation_config": {
      "speech_config": {
        "speakers": [
          { "speaker": "Dr. Anya", "voice": "Kore" },
          { "speaker": "Liam", "voice": "Puck" }
        ]
      }
    }
  }'
```

## Streaming speech generation {#streaming}

You can stream the generated audio as it is being synthesized by setting
`stream: true`. Unlike unary requests (which return a complete WAV file with a
RIFF header), **streaming requests return headerless raw 16-bit signed
little-endian linear PCM (`audio/l16`, 24 kHz, mono) chunks by default** so
audio chunks can be played or concatenated continuously without container
headers.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

stream = client.interactions.create(
    model="gemini-3.8-flash-tts",
    input=[{
        "type": "user_input",
        "content": [{
            "type": "text",
            "text": "Have a wonderful day!",
            "annotations": [{
                "type": "speech_metadata",
                "style": "cheerful and friendly",
            }],
        }],
    }],
    response_format={"type": "audio"},
    generation_config={
        "speech_config": [
            {"voice": "Kore"},
        ]
    },
    stream=True,
)

for event in stream:
    if event.event_type == "step.delta":
        if event.delta.type == "audio":
            audio_data = base64.b64decode(event.delta.data)
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';

async function main() {
   const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

   const stream = await client.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input: [{
         type: 'user_input',
         content: [{
            type: 'text',
            text: 'Have a wonderful day!',
            annotations: [{
               type: 'speech_metadata',
               style: 'cheerful and friendly',
            }],
         }],
      }],
      response_format: { type: 'audio' },
      generation_config: {
         speech_config: [
            { voice: 'Kore' },
         ],
      },
      stream: true,
   });

   for await (const event of stream) {
      if (event.event_type === 'step.delta') {
         if (event.delta.type === 'audio' && event.delta.data) {
            const audioBuffer = Buffer.from(event.delta.data, 'base64');
            // Process the audio buffer
         }
      }
   }
}
await main();
```

REST

```sh
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  --no-buffer \
  -d '{
    "model": "gemini-3.8-flash-tts",
    "input": [{
      "type": "user_input",
      "content": [{
        "type": "text",
        "text": "Have a wonderful day!",
        "annotations": [{
          "type": "speech_metadata",
          "style": "cheerful and friendly"
        }]
      }]
    }],
    "response_format": {
      "type": "audio"
    },
    "generation_config": {
      "speech_config": [
        { "voice": "Kore" }
      ]
    },
    "stream": true
  }'
```

## Audio output formats {#audio-output-formats}

Gemini 3.8 TTS models use different default audio formats depending on whether
the request is unary or streaming:

*   **Unary requests (`stream=False`):** Return complete **WAV (`audio/wav`)**
    audio with a RIFF header (24 kHz, mono, 16-bit signed little-endian PCM).
    You can write the decoded base64 bytes directly to a `.wav` file without
    manually adding a WAV container.
*   **Streaming requests (`stream=True`):** Return **headerless raw Linear PCM
    (`audio/l16`)** chunks (24 kHz, mono, 16-bit signed little-endian PCM) by
    default so chunks can be streamed or concatenated continuously without
    container headers on each chunk.

You can override the output audio encoding and sample rate in `response_format`:

| `mime_type` value | Format | Description |
| :--- | :--- | :--- |
| `"audio/wav"` *(unary default)* | WAV | Complete WAV file with a RIFF header (24 kHz, mono, 16-bit PCM). |
| `"audio/l16"` *(streaming default)* | Linear PCM | Headerless raw 16-bit signed little-endian linear PCM (24 kHz, mono). Default for streaming requests. |
| `"audio/mulaw"` | μ-law | G.711 μ-law companded audio. Commonly used in North American and Japanese telephony (8 kHz). |
| `"audio/alaw"` | A-law | G.711 A-law companded audio. Commonly used in European and international telephony (8 kHz). |

You can also optionally specify `sample_rate` (for example, `24000`, `16000`, or
`8000` Hz; defaults to `24000` Hz).

The following example requests headerless raw 16-bit PCM (`audio/l16`) at
24 kHz:

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    model="gemini-3.8-flash-tts",
    input=[{
        "type": "user_input",
        "content": [{
            "type": "text",
            "text": "Have a wonderful day!",
            "annotations": [{
                "type": "speech_metadata",
                "style": "cheerful and friendly",
            }],
        }],
    }],
    response_format={
        "type": "audio",
        "mime_type": "audio/l16",
        "sample_rate": 24000,
    },
    generation_config={
        "speech_config": [
            {"voice": "Kore"},
        ]
    },
)

with open("out.pcm", "wb") as f:
    f.write(base64.b64decode(interaction.output_audio.data))
```

JavaScript

```javascript
import {GoogleGenAI} from '@google/genai';
import * as fs from 'node:fs';

async function main() {
   const client = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

   const interaction = await client.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input: [{
         type: 'user_input',
         content: [{
            type: 'text',
            text: 'Have a wonderful day!',
            annotations: [{
               type: 'speech_metadata',
               style: 'cheerful and friendly',
            }],
         }],
      }],
      response_format: {
         type: 'audio',
         mime_type: 'audio/l16',
         sample_rate: 24000,
      },
      generation_config: {
         speech_config: [
            { voice: 'Kore' },
         ],
      },
   });

   if (interaction.output_audio?.data) {
      const audioBuffer = Buffer.from(interaction.output_audio.data, 'base64');
      fs.writeFileSync('out.pcm', audioBuffer);
   }
}
await main();
```

REST

```sh
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-3.8-flash-tts",
    "input": [{
      "type": "user_input",
      "content": [{
        "type": "text",
        "text": "Have a wonderful day!",
        "annotations": [{
          "type": "speech_metadata",
          "style": "cheerful and friendly"
        }]
      }]
    }],
    "response_format": {
      "type": "audio",
      "mime_type": "audio/l16",
      "sample_rate": 24000
    },
    "generation_config": {
      "speech_config": [
        { "voice": "Kore" }
      ]
    }
  }'
```

## Voice options {#voices}

Gemini 3.8 TTS supports five ways to select or create voices:

1.  **Prebuilt studio voices:** 30 curated voices listed in the following table.
2.  **Extended Voice Library:** Hundreds of additional voices across languages,
    accents, and character archetypes accessible using `client.voices.list()`
    (`GET /v1beta/voices`).
3.  **[Voice design](/docs/voice-design):** Generate a custom vocal persona from
    a natural-language description in
    [Google AI Studio](https://aistudio.google.com/generate-speech) or using
    `POST /v1beta/voices` (`type="prompted"`, which returns a persistent
    `voice_...` ID and a `sample_audio` WAV preview in `CreateVoice` and
    `GetVoice`).
4.  **[Voice replication](/docs/voice-replication):** Replicate a speaker's
    voice from reference and consent audio in
    [Google AI Studio](https://aistudio.google.com/generate-speech) or using
    `POST /v1beta/voices` (`type="replicated"`, persistent `store=True` by
    default or optional stateless `store=False`).
5.  **[Voice remixing](/docs/voice-remixing):** Modify a prebuilt or designed
    `base_voice` using natural-language instructions in
    [Google AI Studio](https://aistudio.google.com/generate-speech) or using
    `POST /v1beta/voices` (`type="prompted"`, `prompted.base_voice`, which
    stores a new independent `voice_...` resource and returns a `sample_audio`
    WAV preview).

### Custom voice limits and TTL {#custom-voice-limits}

| Voice type | Storage mode | Quota / limit | Retention (TTL) |
| :--- | :--- | :--- | :--- |
| **Stateful voices** (`voice_...`, prompted or replicated) | `store=True` | **200 voices per project** (shared across prompted and replicated voices) | **1 year from last use*** |
| **Stateless voice keys** (`voicekey_...`, replicated) | `store=False` | Client-managed | **7 days** |

* **TTL extension:** The 1-year retention window resets each time the voice is actively used (either by synthesizing speech with the voice or using it as a base voice for remixing). Voices with no activity for 1 year are automatically deleted.

### Prebuilt voices {#prebuilt-voices}

<table>
<thead>
<tr>
<th>

**Zephyr** -- *Bright*

</th>
<th>

**Puck** -- *Upbeat*

</th>
<th>

**Charon** -- *Informative*

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

**Kore** -- *Firm*

</th>
<th>

**Fenrir** -- *Excitable*

</th>
<th>

**Leda** -- *Youthful*

</th>
</tr>
<tr>
<td>

**Orus** -- *Firm*

</td>
<td>

**Aoede** -- *Breezy*

</td>
<td>

**Callirrhoe** -- *Easy-going*

</td>
</tr>
<tr>
<td>

**Autonoe** -- *Bright*

</td>
<td>

**Enceladus** -- *Breathy*

</td>
<td>

**Iapetus** -- *Clear*

</td>
</tr>
<tr>
<td>

**Umbriel** -- *Easy-going*

</td>
<td>

**Algieba** -- *Smooth*

</td>
<td>

**Despina** -- *Smooth*

</td>
</tr>
<tr>
<td>

**Erinome** -- *Clear*

</td>
<td>

**Algenib** -- *Gravelly*

</td>
<td>

**Rasalgethi** -- *Informative*

</td>
</tr>
<tr>
<td>

**Laomedeia** -- *Upbeat*

</td>
<td>

**Achernar** -- *Soft*

</td>
<td>

**Alnilam** -- *Firm*

</td>
</tr>
<tr>
<td>

**Schedar** -- *Even*

</td>
<td>

**Gacrux** -- *Mature*

</td>
<td>

**Pulcherrima** -- *Forward*

</td>
</tr>
<tr>
<td>

**Achird** -- *Friendly*

</td>
<td>

**Zubenelgenubi** -- *Casual*

</td>
<td>

**Vindemiatrix** -- *Gentle*

</td>
</tr>
<tr>
<td>

**Sadachbia** -- *Lively*

</td>
<td>

**Sadaltager** -- *Knowledgeable*

</td>
<td>

**Sulafat** -- *Warm*

</td>
</tr>
</tbody>
</table>

### Extended Voice Library and filtering {#voice-library}

Beyond the 30 featured studio voices in the preceding table, the **Extended
Voice Library** provides hundreds of additional voices across languages, regional accents,
character personas, and domains. You can browse, filter, and audition the full
Voice Library interactively in
[Google AI Studio](https://aistudio.google.com/generate-speech), or query it
programmatically using `client.voices.list()` (`GET /v1beta/voices`, using
`google-genai` 2.25.0+ / `@google/genai` 2.24.0+).

`ListVoices` returns your custom stored voices (ordered newest first) followed
by prebuilt catalog voices matching your filter criteria. When multiple values
are passed for a list filter, voices matching **any** value in that filter are
returned (`OR`), while distinct filter parameters combine with `AND`:

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `language_code` | `list[str]` | BCP-47 language tag(s) (for example, `["en-US", "en-GB"]`). Case-insensitive exact match. |
| `region_code` | `list[str]` | ISO 3166-1 alpha-2 or UN M.49 region code(s) (for example, `["US", "GB"]`). |
| `accent` | `list[str]` | Regional accent descriptor(s) (for example, `["American", "British"]`). |
| `gender` | `list[str]` | Perceived gender presentation (`"female"`, `"male"`, or `"neutral"`). |
| `pitch` | `list[str]` | Vocal pitch classification (`"low"`, `"medium"`, or `"high"`). |
| `persona` | `list[str]` | Vocal persona or character archetype (for example, `["Warm, Friendly"]`, `["Narrator"]`). |
| `contexts` (`context` in REST) | `list[str]` | Optimal usage domain (for example, `["Audiobook", "Conversational", "News"]`). |
| `type` (`type_` in Python) | `list[str]` | Filter by voice source: `"prebuilt"`, `"prompted"` ([Voice design](/docs/voice-design) and [Voice remixing](/docs/voice-remixing)), or `"replicated"` ([Voice replication](/docs/voice-replication)). |
| `search` | `str` | Free-text substring search matched case-insensitively against both `display_name` and `description`. |
| `page_size` | `int` | Maximum number of voices returned per page (default `50`, maximum `1000`). |
| `page_token` | `str` | Token from `response.next_page_token` to fetch the next page of results. |

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

# Filter the Voice Library by language, gender, pitch, domain context, and keyword
response = client.voices.list(
    language_code=["en-US", "en-GB"],
    gender=["female"],
    pitch=["medium", "low"],
    contexts=["Audiobook", "Conversational"],
    type_=["prebuilt"],
    search="warm",
    page_size=50,
)

for voice in response.voices or []:
    print(
        f"{voice.id} | {voice.display_name} ({voice.language_code},"
        f" {voice.accent}, {voice.gender}, pitch={voice.pitch}):"
        f" {voice.description}"
    )
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

// Filter the Voice Library by language, gender, pitch, domain context, and keyword
const response = await ai.voices.list({
  language_code: ["en-US", "en-GB"],
  gender: ["female"],
  pitch: ["medium", "low"],
  contexts: ["Audiobook", "Conversational"],
  type: ["prebuilt"],
  search: "warm",
  page_size: 50,
});

for (const voice of response.voices ?? []) {
  console.log(
    `${voice.id} | ${voice.display_name} (${voice.language_code}, ${voice.accent}, ${voice.gender}, pitch=${voice.pitch}): ${voice.description}`
  );
}
```

REST

```sh
curl -G "https://generativelanguage.googleapis.com/v1beta/voices" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  --data-urlencode "language_code=en-US" \
  --data-urlencode "language_code=en-GB" \
  --data-urlencode "gender=female" \
  --data-urlencode "pitch=medium" \
  --data-urlencode "context=Audiobook" \
  --data-urlencode "type=prebuilt" \
  --data-urlencode "search=warm" \
  --data-urlencode "page_size=50"
```

## Supported languages {#languages}

The TTS models detect the input language automatically.
[Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts)
(`gemini-3.8-flash-tts`) supports **over 130 languages**, and
[Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts)
(`gemini-3.8-flash-lite-tts`) supports **over 100 languages**:

| Language | Gemini 3.8 Flash TTS | Gemini 3.8 Flash-Lite TTS |
| :--- | :--- | :--- |
| Acehnese (Arab script) | ✔️ | ✔️ |
| Afrikaans | ✔️ | ✔️ |
| Akan | ✔️ | ✔️ |
| Amharic | ✔️ | ✔️ |
| Armenian | ✔️ | ✔️ |
| Assamese | ✔️ | ✔️ |
| Awadhi | ✔️ | ✔️ |
| Balinese | ✔️ | ✔️ |
| Bangla | ✔️ | ✔️ |
| Banjar (Arab script) | ✔️ | — |
| Banjar (Latn script) | ✔️ | ✔️ |
| Bashkir | ✔️ | — |
| Basque | ✔️ | ✔️ |
| Belarusian | ✔️ | ✔️ |
| Bemba | ✔️ | — |
| Bhojpuri | ✔️ | ✔️ |
| Bosnian | ✔️ | ✔️ |
| Buginese | ✔️ | ✔️ |
| Bulgarian | ✔️ | ✔️ |
| Burmese | ✔️ | — |
| Cantonese | ✔️ | ✔️ |
| Catalan | ✔️ | ✔️ |
| Cebuano | ✔️ | ✔️ |
| Central Kurdish | ✔️ | ✔️ |
| Chhattisgarhi | ✔️ | ✔️ |
| Chinese (Hans script) | ✔️ | ✔️ |
| Chinese (Hant script) | ✔️ | ✔️ |
| Crimean Tatar | ✔️ | — |
| Croatian | ✔️ | ✔️ |
| Czech | ✔️ | ✔️ |
| Danish | ✔️ | ✔️ |
| Dutch | ✔️ | ✔️ |
| Dyula | ✔️ | — |
| Dzongkha | ✔️ | — |
| Egyptian Arabic | ✔️ | ✔️ |
| English | ✔️ | ✔️ |
| Estonian | ✔️ | ✔️ |
| Filipino | ✔️ | ✔️ |
| Finnish | ✔️ | — |
| French | ✔️ | ✔️ |
| Galician | ✔️ | ✔️ |
| Ganda | ✔️ | ✔️ |
| Georgian | ✔️ | ✔️ |
| German | ✔️ | ✔️ |
| Greek | ✔️ | ✔️ |
| Guarani | ✔️ | — |
| Gujarati | ✔️ | ✔️ |
| Haitian Creole | ✔️ | ✔️ |
| Halh Mongolian | ✔️ | ✔️ |
| Hausa | ✔️ | ✔️ |
| Hebrew | ✔️ | ✔️ |
| Hindi | ✔️ | ✔️ |
| Hungarian | ✔️ | ✔️ |
| Icelandic | ✔️ | ✔️ |
| Igbo | ✔️ | — |
| Iloko | ✔️ | ✔️ |
| Indonesian | ✔️ | ✔️ |
| Iranian Persian | ✔️ | ✔️ |
| Italian | ✔️ | ✔️ |
| Japanese | ✔️ | ✔️ |
| Javanese | ✔️ | ✔️ |
| Kabyle | ✔️ | — |
| Kamba | ✔️ | ✔️ |
| Kannada | ✔️ | ✔️ |
| Kashmiri (Arab script) | ✔️ | ✔️ |
| Kashmiri (Deva script) | ✔️ | ✔️ |
| Kazakh | ✔️ | ✔️ |
| Khmer | ✔️ | ✔️ |
| Kikuyu | ✔️ | ✔️ |
| Kinyarwanda | ✔️ | ✔️ |
| Kongo | ✔️ | ✔️ |
| Korean | ✔️ | ✔️ |
| Kyrgyz | ✔️ | ✔️ |
| Lao | ✔️ | ✔️ |
| Latgalian | ✔️ | — |
| Lingala | ✔️ | ✔️ |
| Lithuanian | ✔️ | — |
| Luxembourgish | ✔️ | — |
| Macedonian | ✔️ | ✔️ |
| Magahi | ✔️ | ✔️ |
| Maithili | ✔️ | ✔️ |
| Malayalam | ✔️ | ✔️ |
| Maltese | ✔️ | ✔️ |
| Manipuri | ✔️ | ✔️ |
| Marathi | ✔️ | ✔️ |
| Minangkabau (Arab script) | ✔️ | ✔️ |
| Minangkabau (Latn script) | ✔️ | — |
| Mizo | ✔️ | ✔️ |
| Nepali (individual language) | ✔️ | ✔️ |
| Nigerian Fulfulde | ✔️ | ✔️ |
| North Azerbaijani | ✔️ | ✔️ |
| Northern Sotho | ✔️ | ✔️ |
| Northern Uzbek | ✔️ | ✔️ |
| Norwegian Bokmål | ✔️ | ✔️ |
| Norwegian Nynorsk | ✔️ | ✔️ |
| Nyanja | ✔️ | ✔️ |
| Occitan | ✔️ | — |
| Odia (individual language) | ✔️ | ✔️ |
| Pangasinan | ✔️ | — |
| Persian (Afghanistan) | ✔️ | ✔️ |
| Polish | ✔️ | ✔️ |
| Portuguese | ✔️ | ✔️ |
| Punjabi | ✔️ | ✔️ |
| Romanian | ✔️ | ✔️ |
| Russian | ✔️ | ✔️ |
| Santali | ✔️ | ✔️ |
| Serbian | ✔️ | ✔️ |
| Sindhi | ✔️ | — |
| Sinhala | ✔️ | ✔️ |
| Slovak | ✔️ | ✔️ |
| Slovenian | ✔️ | — |
| Somali | ✔️ | — |
| South Azerbaijani | ✔️ | ✔️ |
| Southern Pashto | ✔️ | ✔️ |
| Southern Sotho | ✔️ | — |
| Spanish | ✔️ | ✔️ |
| Standard Arabic (Arab script) | ✔️ | ✔️ |
| Standard Arabic (Latn script) | ✔️ | ✔️ |
| Standard Latvian | ✔️ | ✔️ |
| Standard Malay | ✔️ | ✔️ |
| Swahili (individual language) | ✔️ | — |
| Swati | ✔️ | — |
| Swedish | ✔️ | — |
| Tajik | ✔️ | — |
| Tamil | ✔️ | ✔️ |
| Telugu | ✔️ | ✔️ |
| Thai | ✔️ | — |
| Tigrinya | ✔️ | — |
| Tosk Albanian | ✔️ | — |
| Turkish | ✔️ | ✔️ |
| Uyghur | ✔️ | — |
| Vietnamese | ✔️ | ✔️ |

## Supported models {#supported-models}

| Model | Single speaker | Multi-speaker | Voice design | Voice replication | Voice remixing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts) (`gemini-3.8-flash-tts`) | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| [Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts) (`gemini-3.8-flash-lite-tts`) | ✔️ | ✔️ | ✔️ | ✔️ | ✔️ |
| [Gemini 3.1 Flash TTS Preview](/docs/models/gemini-3.1-flash-tts-preview) | ✔️ | ✔️ | — | — | — |
| [Gemini 2.5 Pro Preview TTS](/docs/models/gemini-2.5-pro-preview-tts) | ✔️ | ✔️ | — | — | — |

### When to use which model {#when-to-use-which-model}

Both Gemini 3.8 TTS models share the exact same API schema and prompting format,
allowing you to switch between them with a single parameter change:

*   **Use [Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts)
    (`gemini-3.8-flash-tts`)** when maximum acoustic fidelity, nuanced acting,
    and expressive control are top priority. It is ideal for studio-grade
    creative work, complex multi-speaker dialogue, heavy vocal-burst tags,
    difficult pronunciations, regional or minority dialects, and long-form
    narrations requiring rock-solid voice and room-tone stability.
*   **Use [Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts)
    (`gemini-3.8-flash-lite-tts`)** as your fast, cost-efficient workhorse
    replacement for `gemini-3.1-flash-tts-preview`. It is optimized for
    high-volume bulk production, conversational voice agent cascades, read-aloud
    features, reliable voice replication, and everyday single-speaker speech
    across major languages.

### Migration guide {#migration}

When upgrading from earlier preview models (`gemini-3.1-flash-tts-preview` or
`gemini-2.5-pro-preview-tts`) to Gemini 3.8 TTS (`gemini-3.8-flash-tts` or
`gemini-3.8-flash-lite-tts`), review these five key changes:

1.  **Separate style from transcript:** Move sustained acting, tone, prosody,
    and pacing instructions (such as `"whispering"`, `"out of breath"`, or
    `"speaking slowly"`) out of plain text and into `speech_metadata.style`.
    Keep `text` strictly as the verbatim transcript plus inline vocal tags.
2.  **Design personas upfront with Voice design:** Replace multi-paragraph
    `"Audio Profile"` or `"Director's Notes"` blocks with a custom voice created
    in [Voice design](/docs/voice-design), then carry that `voice_...` ID
    through your TTS requests with minimal or empty `style` strings.
3.  **Use structured dialogue turns:** For multi-speaker dialogue, pass one
    `content` item per speaker turn with `speech_metadata.speaker` instead of
    embedding `Speaker: ...` prefixes inside a single text block.
4.  **Use angle brackets for inline vocal tags:** Use angle brackets (`<laugh>`,
    `<sigh>`, `<cough>`, `<breath>`, `<short pause>`) for point-in-time human
    vocalizations and pauses. Avoid non-vocal sound-effect tags (such as
    applause or thuds).
5.  **Account for default WAV (`audio/wav`) output on unary requests:** Unlike
    `gemini-3.1-flash-tts-preview` (which returned headerless raw PCM
    `audio/l16` by default), Gemini 3.8 TTS models return complete **WAV
    (`audio/wav`)** audio with a RIFF header (24 kHz, mono, 16-bit PCM) on unary
    requests. You can write decoded audio bytes directly to a `.wav` file
    without manually wrapping them with Python's `wave` module or Node's `wav`
    package. If your existing pipeline expects headerless raw PCM, mu-law, or
    A-law audio, explicitly set `response_format.mime_type` to `"audio/l16"`,
    `"audio/mulaw"`, or `"audio/alaw"` (for example, `{"response_format":
    {"type": "audio", "mime_type": "audio/l16"}}` in the Interactions API, or
    `AUDIO_L16` in `generateContent`; see
    [Audio output formats](/docs/speech-generation#audio-output-formats)).

## Prompting guide {#prompting-guide}

Gemini 3.8 TTS models treat input text strictly as a **verbatim transcript**.
Unlike earlier preview models where stage directions were embedded in plain
text, Gemini 3.8 TTS separates sustained turn-level directions
(`speech_metadata`) from point-in-time inline vocal tags.

### Style field versus inline tags {#style-vs-inline-tags}

Split your performance instructions by scope:

*   **Turn-level delivery (`speech_metadata.style`):** Put sustained delivery
    attributes—such as emotion, prosody, overall pace, or delivery style (like
    `"whispering"`, `"out of breath"`, `"muttering"`, or `"sarcastic"`)—into the
    `style` field of `speech_metadata`. To create a stable character and
    performance across turns, design the persona upfront in
    [Voice design](/docs/voice-design) and use `style` only for optional
    turn-level tweaks.
*   **Point-in-time events (inline tags):** Put momentary non-speech vocal
    bursts, breaths, or pauses inline inside the transcript using angle brackets
    (`<cough>`, `<breath>`, `<sigh>`, `<short pause>`). Use angle brackets
    (`<...>`) for highest audio quality, and stick to human vocalizations rather
    than non-vocal sound effects.

| Scope | Where to place | Examples |
| :--- | :--- | :--- |
| **Turn-level** (sustained across the turn) | `speech_metadata.style` | `"angry tone"`, `"speaking rapidly"`, `"out of breath"`, `"whispers"`, `"sarcastic"` |
| **Point-in-time** (occurs at a specific word) | Inline in `text` (`<...>`) | `"<cough> Thank you all for coming tonight! <throat-clearing> As I was saying..."` |

### Pacing and pauses {#pacing-and-pauses}

You can control rhythm and silence at three levels of granularity:

*   **Punctuation and ellipses:** Use commas, dashes (`--`), and ellipses
    (`...`) for natural conversational hesitation.

*   **Inline pause tags:** Insert `<short pause>` or `<long pause>` at exact
    points in the script where a speaker should pause:

    ```text
    Hold on, let me think... <short pause> Alright, I've got it.
    ```

*   **Turn-level pace:** Set `"style": "speaking rapidly"` or `"style":
    "speaking slowly"` in `speech_metadata` to control the speaking rate across
    the whole turn.


### Prosody and pitch {#prosody-and-pitch}

Use **`speech_metadata.style`** to control prosody, pitch, and inflection across
a turn (for example, `"style": "high pitch, cheerful and excited inflection"` or
`"style": "monotone and flat"`). If the emotion or prosody shifts mid-dialogue,
split the script into separate turns with distinct `style` values for each turn.

### Emphasis {#emphasis}

Capitalize specific words in the transcript, combined with punctuation and
inline vocal tags, to place natural vocal stress on key words:

```text
This is a VERY important point!
It was a VERY long day <sigh> ... nobody listens anymore.
```

### Vocal bursts and non-speech sounds {#vocal-bursts}

Place non-speech human vocalizations inline using angle brackets (`<...>`) at
the exact point where the sound should occur. Recommended vocal tags include:

<table>
<thead>
<tr>
<th>

`<argh>`

</th>
<th>

`<breath>`

</th>
<th>

`<heavy breath>`

</th>
<th>

`<exhales>`

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

`<cackle>`

</th>
<th>

`<cheer>`

</th>
<th>

`<chuckle>` / `<chuckles>`

</th>
<th>

`<cough>`

</th>
</tr>
<tr>
<td>

`<cry>`

</td>
<td>

`<gasp>`

</td>
<td>

`<giggle>`

</td>
<td>

`<groan>`

</td>
</tr>
<tr>
<td>

`<growl>`

</td>
<td>

`<grunt>`

</td>
<td>

`<grr>`

</td>
<td>

`<hiss>`

</td>
</tr>
<tr>
<td>

`<laugh>` / `<laughter>`

</td>
<td>

`<moan>`

</td>
<td>

`<pant>`

</td>
<td>

`<pff>` / `<phew>`

</td>
</tr>
<tr>
<td>

`<scream>`

</td>
<td>

`<shout>`

</td>
<td>

`<shriek>`

</td>
<td>

`<sigh>` / `<sighs>`

</td>
</tr>
<tr>
<td>

`<sneeze>`

</td>
<td>

`<snicker>`

</td>
<td>

`<snort>`

</td>
<td>

`<sob>`

</td>
</tr>
<tr>
<td>

`<throat-clearing>`

</td>
<td>

`<tsk>`

</td>
<td>

`<whimper>`

</td>
<td>

`<whispers>` / `<whispering>`

</td>
</tr>
<tr>
<td>

`<yawn>`

</td>
<td>

`<short pause>`

</td>
<td>

`<long pause>`

</td>
</tr>
</tbody>
</table>

> **Note:**
>
> If your transcript is in a non-English language,
> continue to use English inline tags for best results.

### Backchannels and overlapping speech {#backchannels}

In multi-speaker dialogue, wrap listener reactions in pipe characters
(`|reaction|`) inside a speaker's turn to create natural backchannels or
overlapping speech without breaking into a separate turn per reaction.

*   **Short backchannel exchanges:** Layer brief listener reactions (`|oh hmm|`,
    `|oh really?|`, `|absolutely|`) inside the active speaker's turn:
    *   **Turn 1 (Speaker A):** `"So the launch is Thursday |oh hmm| Are we
        actually ready?"`
    *   **Turn 2 (Speaker B):** `"Ready enough |oh really?| The last blocker
        cleared this morning."`
    *   **Turn 3 (Speaker A):** `"Then let's ship it |absolutely| and watch the
        dashboards."`

*   **Overlapping and interleaved speech:** Use multiple pipe segments to
    simulate simultaneous or interleaved speech between two speakers (works best
    with `gemini-3.8-flash-tts`):
    *   **Simultaneous countdown/chorus:** `"Let's surprise him on three |ok|
        ready?"` followed by `"one. two. three. |happy| happy |birthday|
        birthday!"`
    *   **Full speaker overlap:** `"Hello |oh| there |my| it |goodness| must
        |gracious| be |would| almost |you| time |look| for |at that| dinner"`


### Consistency across generations and what to avoid {#consistency-and-what-to-avoid}

Follow these guidelines to keep vocal identity stable across turns:

*   **Design personas upfront in Voice design instead of long style blocks:**
    Long-form `"Audio Profile"` paragraphs and multi-bullet `"Director's Notes"`
    carried over from earlier models are the most common cause of voice drift.
    Use that same creative intuition upfront in
    [Voice design](/docs/voice-design) to generate a persistent custom
    `voice_...` persona, then carry that voice ID through your TTS calls.
*   **Rely on the voice reference for stability (omit meta-instructions):**
    Gemini 3.8 TTS models are trained to anchor on the audio reference first. Do
    not include instructions telling the model to hold the voice steady (such as
    `"do not switch speaker identity"` or `"maintain identical timbre"`)—extra
    prompt text increases drift. Drop unnecessary style instructions and let the
    model vary naturally around the stable point provided by the voice
    reference.
*   **Do not try to change immutable speaker traits in `style`:** Avoid putting
    age, gender, names, or permanent accent changes in `speech_metadata.style`.
    Instead, pick a regional voice from the Extended Voice Library or create one
    with [Voice design](/docs/voice-design).

### Recommended workflow {#recommended-workflow}

1.  **Build the character once:** Create your character in
    [Voice design](/docs/voice-design) or select a regional voice from the
    Extended Voice Library that matches your target language and persona.
2.  **Write natural spoken transcripts with disfluencies:** For maximum
    naturalness, write the `text` as a real spoken transcript—including natural
    conversational disfluencies and hesitations (for example, `"Oh uh yeah I
    think... hm, so that's interesting"`).
3.  **Test plain TTS first:** Synthesize your transcript with an empty `style`
    field first—most requests need no `style` instruction at all.
4.  **Add short `style` prompts only for tweaks:** Add a concise `style` string
    (such as `"casual, friendly"` or `"muttering, then reassuring"`) only for
    turns that need a specific delivery adjustment, and reuse that exact short
    string across turns when you want a consistent baseline.

### Multi-turn dialogue and voice agents {#multi-turn-and-voice-agents}

When building real-time conversational voice agents or multi-turn applications:

*   Make **one TTS call per turn** as LLM text chunks arrive.
*   Let the configured `voice` (prebuilt, designed `voice_...`, or replicated
    `voice_...` / `voicekey_...`) carry the speaker's identity across
    turns—never re-send a long character persona on each turn.
*   Leave the per-turn `style` field empty, or send one short constant string
    (such as `"casual, friendly"`) for the whole conversation.
*   Split long agent responses into shorter turns rather than reaching for
    stronger style prompts.

## Limitations {#limitations}

*   TTS models accept text-only inputs and generate audio-only outputs.
*   Single-request multi-speaker generation (`speech_config.speakers`) supports
    up to 2 speakers using prebuilt voices. To combine custom designed
    (`voice_...`) or replicated (`voice_...` / `voicekey_...`) voices in
    multi-character dialogue, synthesize each speaker's turn individually.
    Because unary requests return `audio/wav` with a 44-byte RIFF header by
    default, request raw PCM (`{"type": "audio", "mime_type": "audio/l16"}`) or
    strip the WAV header from each turn before concatenating the 24kHz PCM
    audio frames.
*   **Custom voice storage limits and TTL:**
    *   **Stateful voices (`store=True`, prompted or replicated):** Maximum of
        **200 voices per project** with a **1-year TTL** (time-to-live).
    *   **Stateless voice keys (`store=False`, `voicekey_...`):** **7-day TTL**
        (time-to-live).

*   Review the [Supported languages](/docs/speech-generation#languages) section
    for language coverage.

## What's next {#whats-next}

*   Create custom vocal personas from natural language with
    [Voice design](/docs/voice-design).
*   Replicate an existing speaker's voice in
    [Voice replication](/docs/voice-replication).
*   Edit and refine prebuilt or custom voices with
    [Voice remixing](/docs/voice-remixing).
*   Compare model specifications on the
    [Gemini 3.8 Flash TTS](/docs/models/gemini-3.8-flash-tts) and
    [Gemini 3.8 Flash-Lite TTS](/docs/models/gemini-3.8-flash-lite-tts) model
    pages.
*   Explore interactive bidirectional audio with the [Live API](/docs/live-api).
