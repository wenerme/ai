> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Audio transcription

The Gemini API converts speech in audio files into text using [Gemini Transcribe 1](/docs/models/gemini-transcribe-1) (`gemini-transcribe-1`). It transcribes recordings up to 8 hours long across up to 93 languages with word-level timestamps, speaker diarization (up to 8 speakers), custom vocabulary (up to 1,000 terms), and [Smart transcription](/docs/transcribe#transcription-modes) with voice editing.

To transcribe an audio file, upload the audio and pass it to `gemini-transcribe-1`:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/sample.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
)

print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
});

console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/sample.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
# First upload the file via the Files API, then pass its URI:
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ]
  }'
```

> **Note:**
>
> For real-time streaming transcription, see [Live transcription](/docs/live-api/live-transcribe) with `gemini-transcribe-live-1`.

## Overview {#overview}

Gemini Transcribe 1 handles pre-recorded audio with diverse accents, background noise, and multilingual speech:

*   **Long-form audio:** Transcribes recordings up to 8 hours in a single request.
*   **Automatic speech recognition (ASR):** Detects up to [93 languages](/docs/transcribe#supported-languages) automatically and handles code-switching.
*   **Custom vocabulary:** Biases recognition toward up to 1,000 domain terms, acronyms, and proper nouns.
*   **Speaker diarization:** Separates and labels up to 8 speakers on recordings up to 15 minutes.
*   **Word-level timestamps:** Returns start and end offsets for each word across recordings up to 8 hours.
*   **Smart transcription:** Removes filler words and applies structured formatting.
*   **Voice editing:** Enabled by default in Smart mode to edit, rewrite, or format dictated speech or `source_text` using spoken instructions.
*   **Formatting and normalization:** Applies capitalization, punctuation, and inverse text normalization (such as converting "twenty six million dollars" to "$26M").
*   **Silence filtering:** Ignores background silence and transcribes speech faithfully.

For general audio reasoning or question answering over audio content, use [Audio understanding](/docs/audio). For text-to-speech audio synthesis, use [Text-to-speech](/docs/speech-generation).

## Language detection and hints {#language-detection}

By default, the model detects the spoken language automatically. It switches between languages dynamically when speakers code-switch.

To use automatic detection, omit `language_codes` or provide an empty list:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/sample.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "language_codes": [],
        }
    },
)

print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      language_codes: [],
    },
  },
});

console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/sample.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
            GenerationConfig: &interactions.GenerationConfig{
                TranscriptionConfig: &interactions.TranscriptionConfig{
                    LanguageCodes: []string{},
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ],
    "generation_config": {
      "transcription_config": {
        "language_codes": []
      }
    }
  }'
```

If you know the language in advance, specify BCP-47 language codes in `language_codes` to improve transcription accuracy (see [Supported languages](/docs/transcribe#supported-languages)):

Python

```python
generation_config = {
    "transcription_config": {
        "language_codes": ["es-ES"],
    }
}
```

JavaScript

```javascript
const generationConfig = {
  transcription_config: {
    language_codes: ["es-ES"],
  },
};
```

Go

```go
package main

import (
    "google.golang.org/genai/interactions/models/interactions"
)

func main() {
    generationConfig := &interactions.GenerationConfig{
        TranscriptionConfig: &interactions.TranscriptionConfig{
            LanguageCodes: []string{"es-ES"},
        },
    }
    _ = generationConfig
}
```

REST

```json
{
  "generation_config": {
    "transcription_config": {
      "language_codes": ["es-ES"]
    }
  }
}
```

## Custom vocabulary {#custom-vocabulary}

Pass up to 1,000 uncommon terms, acronyms, brand names, or proper nouns in `custom_vocabulary` to improve recognition accuracy:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/sample.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "custom_vocabulary": ["Gemini", "Kubernetes", "BigQuery"],
        }
    },
)

print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      custom_vocabulary: ["Gemini", "Kubernetes", "BigQuery"],
    },
  },
});

console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/sample.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
            GenerationConfig: &interactions.GenerationConfig{
                TranscriptionConfig: &interactions.TranscriptionConfig{
                    CustomVocabulary: []string{"Gemini", "Kubernetes", "BigQuery"},
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ],
    "generation_config": {
      "transcription_config": {
        "custom_vocabulary": ["Gemini", "Kubernetes", "BigQuery"]
      }
    }
  }'
```

## Speaker diarization {#speaker-diarization}

Speaker diarization identifies different voices and tags each segment with a speaker label such as `spk:0` or `spk:1`. Gemini Transcribe 1 supports up to 8 speakers on recordings up to 15 minutes.

> **Note:**
>
> Speaker diarization supports recordings up to 15 minutes. For longer audio, disable diarization or split recordings into segments of 15 minutes or less.

Enable diarization by setting `diarization_mode` to `"speaker"` within `mode`:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/sample.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "mode": {
                "type": "verbatim",
                "diarization_mode": "speaker",
            }
        }
    },
)

print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      mode: {
        type: "verbatim",
        diarization_mode: "speaker",
      },
    },
  },
});

console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/sample.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
            GenerationConfig: &interactions.GenerationConfig{
                TranscriptionConfig: &interactions.TranscriptionConfig{
                    Mode: genai.Ptr(interactions.NewTranscriptionConfigMode(interactions.NewTranscriptionMode(interactions.VerbatimTranscriptionMode{
                        DiarizationMode: genai.Ptr("speaker"),
                    }))),
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ],
    "generation_config": {
      "transcription_config": {
        "mode": {
          "type": "verbatim",
          "diarization_mode": "speaker"
        }
      }
    }
  }'
```

## Word-level timestamps {#word-timestamps}

Word-level timestamps provide start and end offsets for every recognized word in recordings up to 8 hours long, enabling synced captions, searchable transcripts, and audio playback navigation.

Enable timestamps by setting `timestamp_granularities` to `["word"]` within `mode`:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/sample.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "mode": {
                "type": "verbatim",
                "timestamp_granularities": ["word"],
            }
        }
    },
)

print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      mode: {
        type: "verbatim",
        timestamp_granularities: ["word"],
      },
    },
  },
});

console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/sample.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
            GenerationConfig: &interactions.GenerationConfig{
                TranscriptionConfig: &interactions.TranscriptionConfig{
                    Mode: genai.Ptr(interactions.NewTranscriptionConfigMode(interactions.NewTranscriptionMode(interactions.VerbatimTranscriptionMode{
                        TimestampGranularities: []string{"word"},
                    }))),
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ],
    "generation_config": {
      "transcription_config": {
        "mode": {
          "type": "verbatim",
          "timestamp_granularities": ["word"]
        }
      }
    }
  }'
```

For recordings up to 15 minutes, you can combine `diarization_mode` and `timestamp_granularities` in a single request to receive both speaker labels and word timestamps:

Python

```python
generation_config = {
    "transcription_config": {
        "mode": {
            "type": "verbatim",
            "diarization_mode": "speaker",
            "timestamp_granularities": ["word"],
        },
    }
}
```

JavaScript

```javascript
const generationConfig = {
  transcription_config: {
    mode: {
      type: "verbatim",
      diarization_mode: "speaker",
      timestamp_granularities: ["word"],
    },
  },
};
```

Go

```go
package main

import (
    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
)

func main() {
    generationConfig := &interactions.GenerationConfig{
        TranscriptionConfig: &interactions.TranscriptionConfig{
            Mode: genai.Ptr(interactions.NewTranscriptionConfigMode(interactions.NewTranscriptionMode(interactions.VerbatimTranscriptionMode{
                DiarizationMode:        genai.Ptr("speaker"),
                TimestampGranularities: []string{"word"},
            }))),
        },
    }
    _ = generationConfig
}
```

REST

```json
{
  "generation_config": {
    "transcription_config": {
      "mode": {
        "type": "verbatim",
        "diarization_mode": "speaker",
        "timestamp_granularities": ["word"]
      }
    }
  }
}
```

## Transcription modes {#transcription-modes}

Gemini Transcribe 1 supports two transcription modes via the `mode` parameter:

*   **`verbatim` (default)**: Returns a literal transcript of spoken audio. Required when using timestamps or speaker diarization.
*   **`smart` (Smart transcription)**: Optimizes the transcript for reading by applying post-processing:
    *   **Disfluency removal**: Strips conversational filler words, stuttering, and false starts.
    *   **Inline self-corrections**: Resolves spoken corrections directly (for example, *"Let's meet on Tuesday, actually no, Wednesday at two"* becomes *"Let's meet on Wednesday at 2:00 PM"*).
    *   **Automatic structured formatting**: Structures spoken thoughts into paragraphs, numbered lists, bullet points, formatted dates, currencies, and numbers.
    *   **Grammatical cleanup**: Applies natural punctuation, sentence casing, and flow.
    *   **Voice editing (enabled by default)**: Applies spoken editing, rewriting, and formatting commands to dictated speech or existing reference text (`source_text`).


<table>
<thead>
<tr>
<th>

Spoken audio

</th>
<th>

`verbatim` output

</th>
<th>

`smart` (Smart transcription) output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

"Um, so for the meeting, I think we should, uh, invite Alice and, wait no, Bob and Carol."

</th>
<th>

"Um so for the meeting I think we should uh invite Alice and wait no Bob and Carol."

</th>
<th>

"For the meeting, I think we should invite Bob and Carol."

</th>
</tr>
<tr>
<td>

"First item review budget second item finalize timeline third item send recap"

</td>
<td>

"first item review budget second item finalize timeline third item send recap"

</td>
<td>

1. Review budget
2. Finalize timeline
3. Send recap

</td>
</tr>
</tbody>
</table>

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/sample.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "mode": "smart",
        }
    },
)
print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      mode: "smart",
    },
  },
});
console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/sample.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
            GenerationConfig: &interactions.GenerationConfig{
                TranscriptionConfig: &interactions.TranscriptionConfig{
                    Mode: genai.Ptr(interactions.NewTranscriptionConfigMode(interactions.TranscriptionConfigModeEnumSmart)),
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ],
    "generation_config": {
      "transcription_config": {
        "mode": "smart"
      }
    }
  }'
```

> **Note:**
>
> Smart transcription (`"smart"`) is incompatible with `timestamp_granularities` and `diarization_mode`. If you need word timestamps or speaker diarization, use verbatim mode (default).

### Voice editing {#voice-editing}

Voice editing is enabled by default whenever Smart transcription mode (`mode: "smart"`) is active. Speakers can dictate text and give spoken editing instructions within the same recording, or pass existing text in the optional `source_text` field to edit, rewrite, or format that text using voice commands. Instead of only transcribing spoken words verbatim, the model applies the spoken instructions and returns the complete updated text in `response.output_text` (or `steps[0].content[0].text` in raw REST responses).

#### Enable voice editing {#enable-voice-editing}

Setting `"mode": "smart"` enables voice editing by default for new dictation. To edit or rewrite pre-existing text, set `mode` in `transcription_config` to an object with `"type": "smart"` and provide the text to modify in `"source_text"` (up to 64 KiB):

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

audio_file = client.files.upload(file="path/to/edit_command.mp3")

response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": audio_file.uri,
            "mime_type": audio_file.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "mode": {
                "type": "smart",
                "source_text": "The meeting is at 2:00 PM tomorrow in building 42.",
            }
        }
    },
)

print(response.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
  file: "path/to/edit_command.mp3",
  config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: audioFile.uri,
      mime_type: audioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      mode: {
        type: "smart",
        source_text: "The meeting is at 2:00 PM tomorrow in building 42.",
      },
    },
  },
});

console.log(response.output_text);
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    audioFile, err := client.Files.UploadFromPath(ctx, "path/to/edit_command.mp3", nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-transcribe-1"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.AudioContent{
                    URI:      genai.Ptr(audioFile.URI),
                    MimeType: interactions.AudioContentMimeType(audioFile.MIMEType).ToPointer(),
                }),
            }),
            GenerationConfig: &interactions.GenerationConfig{
                TranscriptionConfig: &interactions.TranscriptionConfig{
                    Mode: genai.Ptr(interactions.NewTranscriptionConfigMode(interactions.NewTranscriptionMode(interactions.SmartTranscriptionMode{
                        SourceText: genai.Ptr("The meeting is at 2:00 PM tomorrow in building 42."),
                    }))),
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if text := res.Interaction.GetOutputText(); text != nil {
        fmt.Println(*text)
    }
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-transcribe-1",
    "input": [
      {
        "type": "audio",
        "uri": "YOUR_FILE_URI",
        "mime_type": "audio/mp3"
      }
    ],
    "generation_config": {
      "transcription_config": {
        "mode": {
          "type": "smart",
          "source_text": "The meeting is at 2:00 PM tomorrow in building 42."
        }
      }
    }
  }'
```

#### Voice edit prompt examples {#voice-edit-prompt-examples}

Voice editing supports targeted word replacements, tone adjustments, structural formatting, appending new dictated text, and deletions:

<table>
<thead>
<tr>
<th>

Edit type

</th>
<th>

`source_text`

</th>
<th>

Spoken audio prompt

</th>
<th>

Output (`output_text`)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

**Targeted replacement**

</th>
<th>

"The meeting is at 2:00 PM tomorrow in building 42."

</th>
<th>

"Change the time to 3:30 PM and mention video conferencing is available."

</th>
<th>

"The meeting is at 3:30 PM tomorrow in building 42, with video conferencing available."

</th>
</tr>
<tr>
<td>

**Tone and style transfer**

</td>
<td>

"The new park downtown is finally open, and I've heard it has some really cool features."

</td>
<td>

"Make it sound more formal."

</td>
<td>

"The new downtown park has officially opened and reportedly features several impressive amenities."

</td>
</tr>
<tr>
<td>

**Structural formatting**

</td>
<td>

"We need to review the Q3 budget, finalize the launch timeline, and send the recap email."

</td>
<td>

"Format the action items as a numbered list."

</td>
<td>

We need to:

1. Review the Q3 budget
2. Finalize the launch timeline
3. Send the recap email

</td>
</tr>
<tr>
<td>

**Appending dictation**

</td>
<td>

"Hi Alex, thanks for sending over the design doc."

</td>
<td>

"Add a sentence asking if we can review the latency numbers tomorrow morning."

</td>
<td>

"Hi Alex, thanks for sending over the design doc. Can we review the latency numbers tomorrow morning?"

</td>
</tr>
<tr>
<td>

**Deletion**

</td>
<td>

"Let's schedule the sync for Monday afternoon. We also need to invite the security team."

</td>
<td>

"Delete the second sentence."

</td>
<td>

"Let's schedule the sync for Monday afternoon."

</td>
</tr>
</tbody>
</table>

#### Multi-turn voice editing {#multi-turn-voice-editing}

Because each unary `interactions.create` request is independent, `source_text` is not persisted automatically between separate unary API calls. To apply sequential voice edits across multiple turns, pass the `output_text` returned from each turn as the `source_text` in the next request:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

current_text = "The new park downtown is finally open, and I've heard it has some really cool features."

# Turn 1: Spoken instruction "Make it more professional."
turn1_audio = client.files.upload(file="path/to/turn1_edit.mp3")
turn1_response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": turn1_audio.uri,
            "mime_type": turn1_audio.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "mode": {
                "type": "smart",
                "source_text": current_text,
            }
        }
    },
)
current_text = turn1_response.output_text
print("After Turn 1:", current_text)

# Turn 2: Pass Turn 1's output_text as source_text for the next spoken edit
# Spoken instruction "Add a sentence inviting the team to visit on Friday."
turn2_audio = client.files.upload(file="path/to/turn2_edit.mp3")
turn2_response = client.interactions.create(
    model="gemini-transcribe-1",
    input=[
        {
            "type": "audio",
            "uri": turn2_audio.uri,
            "mime_type": turn2_audio.mime_type,
        }
    ],
    generation_config={
        "transcription_config": {
            "mode": {
                "type": "smart",
                "source_text": current_text,
            }
        }
    },
)
current_text = turn2_response.output_text
print("After Turn 2:", current_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

let currentText =
  "The new park downtown is finally open, and I've heard it has some really cool features.";

// Turn 1: Spoken instruction "Make it more professional."
const turn1AudioFile = await ai.files.upload({
  file: "path/to/turn1_edit.mp3",
  config: { mimeType: "audio/mp3" },
});
const turn1Response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: turn1AudioFile.uri,
      mime_type: turn1AudioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      mode: {
        type: "smart",
        source_text: currentText,
      },
    },
  },
});
currentText = turn1Response.output_text;
console.log("After Turn 1:", currentText);

// Turn 2: Pass Turn 1's output_text as source_text for the next spoken edit
const turn2AudioFile = await ai.files.upload({
  file: "path/to/turn2_edit.mp3",
  config: { mimeType: "audio/mp3" },
});
const turn2Response = await ai.interactions.create({
  model: "gemini-transcribe-1",
  input: [
    {
      type: "audio",
      uri: turn2AudioFile.uri,
      mime_type: turn2AudioFile.mimeType,
    },
  ],
  generation_config: {
    transcription_config: {
      mode: {
        type: "smart",
        source_text: currentText,
      },
    },
  },
});
currentText = turn2Response.output_text;
console.log("After Turn 2:", currentText);
```

> **Note:**
>
> In bidirectional streaming sessions using the [Live API](/docs/live-api/live-transcribe#voice-editing), multi-turn voice editing is enabled by default in Smart mode (`mode: "SMART"`). You can start dictating from an empty text box or provide initial `source_text` once during session setup, and the server automatically updates the active source text to the latest finalized transcript after each turn.

## Parsing transcription output {#parsing-output}

The complete transcript text is returned in `response.output_text`.

In `verbatim` mode, the API also returns `word_info` annotations attached to the interaction content. When `timestamp_granularities` is set to `["word"]`, each `word_info` entry corresponds to a single word with `start_offset` and `end_offset`. When `timestamp_granularities` is omitted (plain verbatim or diarization-only), each `word_info` entry spans a full segment (`text` holds the segment text, with `speaker` and/or `language_code` and no timestamp offsets).

> **Note:**
>
> `start_index` and `end_index` on `word_info` are **UTF-8 byte offsets** into `content.text`, not character or UTF-16 code-unit indices. Encode `content.text` to UTF-8 bytes before slicing by these offsets when handling non-ASCII text.

Here is how to extract and iterate over word timestamps and speaker turns:

Python

```python
def extract_word_annotations(response):
    words = []
    for step in getattr(response, "steps", []) or []:
        for content in getattr(step, "content", []) or []:
            for annotation in getattr(content, "annotations", []) or []:
                if getattr(annotation, "type", None) == "word_info":
                    words.append(annotation)
    return words

words = extract_word_annotations(response)

for w in words:
    speaker = f"[{w.speaker}] " if getattr(w, "speaker", None) else ""
    start = getattr(w, "start_offset", "")
    end = getattr(w, "end_offset", "")
    timing = f"({start} -> {end}) " if start and end else ""
    print(f"{speaker}{timing}{w.text}")
```

JavaScript

```javascript
function extractWordAnnotations(response) {
  const words = [];
  for (const step of response.steps ?? []) {
    for (const content of step.content ?? []) {
      for (const annotation of content.annotations ?? []) {
        if (annotation.type === "word_info") {
          words.push(annotation);
        }
      }
    }
  }
  return words;
}

const words = extractWordAnnotations(response);

for (const w of words) {
  const speaker = w.speaker ? `[${w.speaker}] ` : "";
  const timing = (w.start_offset && w.end_offset) ? `(${w.start_offset} -> ${w.end_offset}) ` : "";
  console.log(`${speaker}${timing}${w.text}`);
}
```

Go

```go
package main

import (
    "fmt"

    "google.golang.org/genai/interactions/models/interactions"
)

func extractWordAnnotations(interaction *interactions.Interaction) []*interactions.WordInfo {
    var words []*interactions.WordInfo
    if interaction == nil {
        return words
    }
    for _, step := range interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, content := range step.ModelOutputStep.Content {
                if content.TextContent != nil {
                    for _, annotation := range content.TextContent.Annotations {
                        if annotation.WordInfo != nil {
                            words = append(words, annotation.WordInfo)
                        }
                    }
                }
            }
        }
    }
    return words
}

func main() {
    var interaction *interactions.Interaction
    words := extractWordAnnotations(interaction)

    for _, w := range words {
        speaker := ""
        if w.Speaker != nil && *w.Speaker != "" {
            speaker = fmt.Sprintf("[%s] ", *w.Speaker)
        }
        timing := ""
        if w.StartOffset != nil && w.EndOffset != nil {
            timing = fmt.Sprintf("(%s -> %s) ", *w.StartOffset, *w.EndOffset)
        }
        fmt.Printf("%s%s%s\n", speaker, timing, w.GetText())
    }
}
```

REST

```json
{
  "id": "interactions/abc123xyz",
  "status": "completed",
  "steps": [
    {
      "id": "step_001",
      "type": "model_output",
      "content": [
        {
          "type": "text",
          "text": "Hello world",
          "annotations": [
            {
              "type": "word_info",
              "text": "Hello",
              "speaker": "spk:0",
              "language_code": "en",
              "start_offset": "0.100s",
              "end_offset": "0.400s"
            },
            {
              "type": "word_info",
              "text": "world",
              "speaker": "spk:0",
              "language_code": "en",
              "start_offset": "0.500s",
              "end_offset": "0.800s"
            }
          ]
        }
      ]
    }
  ]
}
```

## Supported languages {#supported-languages}

Gemini Transcribe 1 supports automatic language detection and code-switching across up to 93 languages, including the following BCP-47 locales:

| Language | BCP-47 code | Language | BCP-47 code |
| :--- | :--- | :--- | :--- |
| Afrikaans | `af-ZA` | Japanese | `ja-JP` |
| Amharic | `am-ET` | Javanese | `jv-ID` |
| Arabic (Egypt) | `ar-EG` | Kabuverdianu | `kea-CV` |
| Armenian | `hy-AM` | Kannada | `kn-IN` |
| Assamese | `as-IN` | Kazakh | `kk-KZ` |
| Azerbaijani | `az-AZ` | Korean | `ko-KR` |
| Belarusian | `be-BY` | Kyrgyz | `ky-KG` |
| Bengali (Bangladesh) | `bn-BD` | Latvian | `lv-LV` |
| Bengali (India) | `bn-IN` | Lingala | `ln-CD` |
| Bosnian | `bs-BA` | Lithuanian | `lt-LT` |
| Bulgarian | `bg-BG` | Macedonian | `mk-MK` |
| Bulgarian (Aromanian) | `rup-BG` | Malay | `ms-MY` |
| Burmese | `my-MM` | Malayalam | `ml-IN` |
| Cantonese (Traditional) | `yue-Hant-HK` | Maltese | `mt-MT` |
| Catalan | `ca-ES` | Mandarin Chinese (Simplified) | `cmn-Hans-CN` |
| Cebuano | `ceb` | Marathi | `mr-IN` |
| Central Khmer | `km-KH` | Mongolian | `mn-MN` |
| Croatian | `hr-HR` | Nepali | `ne-NP` |
| Czech | `cs-CZ` | Norwegian | `nb-NO` |
| Danish | `da-DK` | Oriya | `or-IN` |
| Dutch | `nl-NL` | Polish | `pl-PL` |
| English (Great Britain) | `en-GB` | Portuguese (Brazil) | `pt-BR` |
| English (India) | `en-IN` | Portuguese (Portugal) | `pt-PT` |
| English (United States) | `en-US` | Punjabi | `pa-IN` |
| Estonian | `et-EE` | Punjabi (Gurmukhi script) | `pa-Guru-IN` |
| Farsi | `fa-IR` | Romanian | `ro-RO` |
| Filipino | `fil-PH` | Russian | `ru-RU` |
| Finnish | `fi-FI` | Serbian | `sr-RS` |
| French | `fr-FR` | Sindhi (Arabic script) | `sd-Arab-IN` |
| Galician | `gl-ES` | Slovak | `sk-SK` |
| Georgian | `ka-GE` | Slovenian | `sl-SI` |
| German | `de-DE` | Spanish (Latin America) | `es-419` |
| Greek | `el-GR` | Spanish (United States) | `es-US` |
| Gujarati | `gu-IN` | Swahili (Kenya) | `sw-KE` |
| Hausa | `ha-NG` | Swedish | `sv-SE` |
| Hebrew | `he-IL` | Tajik | `tg-TJ` |
| Hindi | `hi-IN` | Telugu | `te-IN` |
| Hungarian | `hu-HU` | Thai | `th-TH` |
| Icelandic | `is-IS` | Turkish | `tr-TR` |
| Indonesian | `id-ID` | Ukrainian | `uk-UA` |
| Italian | `it-IT` | Uzbek | `uz-UZ` |
| Vietnamese | `vi-VN` |  |  |

## Supported audio formats {#supported-formats}

Gemini Transcribe 1 supports the following audio format MIME types:

* WAV - `audio/wav`
* MP3 - `audio/mp3`
* AIFF - `audio/aiff`
* AAC - `audio/aac`
* OGG - `audio/ogg`
* FLAC - `audio/flac`
* MPEG - `audio/mpeg`
* M4A - `audio/m4a`
* L16 (little-endian PCM) - `audio/l16;rate=<Hz>` (explicit `;rate=<Hz>` parameter required, for example `audio/l16;rate=16000`; expects `s16le` samples)
* Opus - `audio/opus`
* WebM - `audio/webm`

Container-wrapped G.711 (A-law / μ-law inside WAV or AU) is supported via its container MIME type (such as `audio/wav`); raw headerless `audio/alaw` and `audio/mulaw` are not supported. For the complete list of supported MIME types and parameter schemas, see the [Interactions API reference](/api-reference/interactions-api#Resource:Content).

## Parameter reference {#parameter-reference}

Configure transcription by setting fields within the `transcription_config` object in `generation_config`:

| Field | Type | Description |
| :--- | :--- | :--- |
| `language_codes` | Array of strings | BCP-47 language codes (for example, `["en-US"]`). If omitted or empty (`[]`), the model automatically detects the language and handles code-switching. |
| `custom_vocabulary` | Array of strings | Up to 1,000 custom terms, acronyms, or proper names to bias speech recognition. |
| `mode` | Object or String | Transcription mode configuration. Accepts `"smart"` (enables Smart transcription and voice editing by default), a smart mode object (`{"type": "smart", ...}`), or a verbatim mode object (`{"type": "verbatim", ...}`). Defaults to verbatim transcription. |
| `mode.type` | String | Mode identifier when `mode` is an object. Set to `"smart"` or `"verbatim"`. |
| `mode.source_text` | String | *(Smart mode only)* Optional pre-existing reference text (up to 64 KiB) to edit, rewrite, or format using spoken voice instructions. |
| `mode.timestamp_granularities` | Array of strings | *(Verbatim mode only)* Granularity of timestamps to return. Pass `["word"]` to enable word start and end offsets for audio up to 8 hours. |
| `mode.diarization_mode` | String | *(Verbatim mode only)* Diarization mode. Pass `"speaker"` to identify and label up to 8 distinct speakers on audio up to 15 minutes. |

## Best practices {#best-practices}

*   **Provide clean audio:** Use recordings with clear voice separation and avoid severe clipping.
*   **Provide language hints when known:** If you know the audio language in advance, specify `language_codes` to maximize accuracy.
*   **Target custom vocabulary:** Include distinct domain terms, product names, or proper nouns in `custom_vocabulary` rather than common words.
*   **Choose the right file input method:** Upload local recordings with `client.files.upload`, or skip the upload step by passing [external HTTP or signed URLs](/docs/file-input-methods#external-urls) (up to 15 MB), [registered Google Cloud Storage URIs](/docs/file-input-methods#registration) (up to 2 GB), or [inline base64 audio](/docs/file-input-methods#inline-data). See [File input methods](/docs/file-input-methods) for details.
*   **Use background mode for multi-hour recordings:** For long recordings (for example, 1–8 hours), set `background=True` in `client.interactions.create(...)` and poll `client.interactions.get(interaction.id)` until `status == "completed"` to avoid synchronous HTTP request timeouts.

## Limitations {#limitations}

*   **Audio duration:** Transcription and word-level timestamps support recordings up to 8 hours per request.
*   **Speaker diarization:** Supports up to 8 speakers on recordings up to 15 minutes. For longer recordings, disable diarization or split the audio into segments of 15 minutes or less.
*   **Custom vocabulary:** Supports up to 1,000 terms in `custom_vocabulary`.
*   **Mode compatibility:** Smart transcription (`"smart"`) cannot be combined with `timestamp_granularities` or `diarization_mode`.
*   **Voice editing (`source_text`):** Voice editing is enabled by default in `"smart"` mode. Passing pre-existing `source_text` requires setting `mode` to a smart mode object (`{"type": "smart", "source_text": "..."}`), with a maximum `source_text` size of 64 KiB (65,536 bytes).

## What's next {#whats-next}

*   Review the [Gemini Transcribe 1 model page](/docs/models/gemini-transcribe-1) for token limits and migration guidance from `gemini-3.5-transcribe`.
*   Stream real-time audio with the [Live transcription guide](/docs/live-api/live-transcribe) using `gemini-transcribe-live-1`.
*   Explore [Audio understanding](/docs/audio) to analyze, summarize, or query audio content.
*   Learn how to synthesize audio from text using [Text-to-speech](/docs/speech-generation).
*   Check the [Pricing page](/docs/pricing#gemini-transcribe-1) for model pricing.
*   Compare [File input methods](/docs/file-input-methods) and the [Files API](/docs/files) guide for passing and managing audio files.
