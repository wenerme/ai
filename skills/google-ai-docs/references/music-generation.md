> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Generate and edit music with Lyria

Use [Lyria 4](/docs/models/lyria-4) (`lyria-4`) to generate 48 kHz stereo songs up to 5 minutes long, condition new tracks on instrumental audio references, or arrange uploaded instrumentals directly. You can also refine tracks across turns to replace specific sections, extend or prepend audio, revise lyrics, or modify individual instrument layers. Lyria 4 is available on the [paid tier](/docs/billing) only ($0.10 per request, including each edit turn).

| Model | Model ID | Best for | Inputs | Duration | Output |
| --- | --- | --- | --- | --- | --- |
| **Lyria 4** | `lyria-4` | Full songs, audio references, multi-turn and stem edits | Text, instrumental audio | ~45 s to 5 min | 48 kHz MP3 or WAV |
| **Lyria 3.5** | `lyria-3.5` | Full songs from text or images | Text, image | Up to ~3 min | 44.1 kHz MP3 or WAV |
| **Lyria 3 Clip** | `lyria-3-clip-preview` | Short clips and loops from text or images | Text, image | 30 s | 44.1 kHz MP3 |

All three models work with the [Interactions API](/docs/interactions-overview) and [`generateContent`](/docs/music-generation?generate-content=true).

> **Note:**
>
> [Lyria RealTime](/docs/realtime-music-generation) (`lyria-realtime-exp`) and
> the [Live Music API](/api-reference/live-music) were
> [shut down](/docs/deprecations#lyria-deprecated-models) on December 15, 2026,
> with no automatic rerouting. For non-real-time music generation, use `lyria-4`,
> `lyria-3.5`, or `lyria-3-clip-preview`.

## Generate a full-length song {#full-song}

Use `lyria-4` (paid tier only) to generate 48 kHz stereo songs (roughly 45 seconds to 5 minutes) with distinct sections and a labeled song plan. Set a generous client timeout (such as 300 seconds) for full-song generation. Guide duration in your prompt (for example, `"create a 2-minute song"`) or with [timestamps](/docs/music-generation#timing).

> **Important:**
>
> Lyria models require API version `v1beta` because the music endpoints currently serve on `v1beta`. The latest Google Gen AI SDKs default to `v1`, so pin `v1beta` when creating your client to avoid `404` errors. See [API versions](/docs/api-versions#configure-api-version).

Python

```python
import base64
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

interaction = client.interactions.create(
    model="lyria-4",
    input="An epic cinematic orchestral piece about a journey home. Starts with a solo piano intro, builds through sweeping strings, and climaxes with a massive wall of sound.",
)

generated_audio = interaction.output_audio
if generated_audio and generated_audio.data:
    with open("song.mp3", "wb") as f:
        f.write(base64.b64decode(generated_audio.data))

lyrics = interaction.output_text
if lyrics:
    print(f"Lyrics:\n{lyrics}")
```

JavaScript

```javascript
import { writeFileSync } from "node:fs";
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const interaction = await client.interactions.create({
  model: "lyria-4",
  input:
    "A 90-second upbeat indie-pop song with warm acoustic guitars, crisp drums, and bright synth hooks about a midnight coastal drive.",
});

const generatedAudio = interaction.output_audio;
if (generatedAudio?.data) {
  writeFileSync("song.mp3", Buffer.from(generatedAudio.data, "base64"));
}

const lyrics = interaction.output_text;
if (lyrics) {
  console.log(`Lyrics:\n${lyrics}`);
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").timeout(300_000).build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(
            InteractionsInput.of(
                "An epic cinematic orchestral piece about a journey home. Starts with a solo piano intro, builds through sweeping strings, and climaxes with a massive wall of sound."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputAudio().isPresent() && interaction.outputAudio().get().data().isPresent()) {
  byte[] audioBytes = Base64.getDecoder().decode(interaction.outputAudio().get().data().get());
  Files.write(Paths.get("song.mp3"), audioBytes);
}

interaction.outputText().ifPresent(lyrics -> System.out.println("Lyrics:\n" + lyrics));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{
            APIVersion: "v1beta",
            Timeout:    genai.Ptr(300 * time.Second),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput(
                "An epic cinematic orchestral piece about a journey home. Starts with a solo piano intro, builds through sweeping strings, and climaxes with a massive wall of sound.",
            )),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputAudio != nil && res.Interaction.OutputAudio.Data != nil {
        audioBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputAudio.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("song.mp3", audioBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }

    if res.Interaction.OutputText != nil {
        fmt.Printf("Lyrics:\n%s\n", *res.Interaction.OutputText)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr(
        "An epic cinematic orchestral piece about a journey home. Starts with a solo piano intro, builds through sweeping strings, and climaxes with a massive wall of sound."),
});

var generatedAudio = response.Interaction?.OutputAudio;
if (generatedAudio?.Data != null)
{
    var audioBytes = Convert.FromBase64String(generatedAudio.Data);
    await File.WriteAllBytesAsync("song.mp3", audioBytes);
}

var lyrics = response.Interaction?.OutputText;
if (lyrics != null)
{
    Console.WriteLine($"Lyrics:\n{lyrics}");
}
```

REST

```bash
curl -sS -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  --max-time 300 \
  -d '{
    "model": "lyria-4",
    "input": "A 90-second upbeat indie-pop song with warm acoustic guitars, crisp drums, and bright synth hooks."
  }' > song_response.json

jq -r '.steps[] | select(.type=="model_output") | .content[] | select(.type=="audio") | .data' song_response.json | base64 -d > song.mp3
```

CLI

```bash
gemini-api music "An epic cinematic orchestral piece about a journey home. Starts with a solo piano intro, builds through sweeping strings, and climaxes with a massive wall of sound." \
  -m lyria-4 \
  --out song.mp3
```

You can retrieve generated music data by using the `interaction.output_audio`
property, which returns the last generated audio block. You can also retrieve
the song's lyrics and structure by using the `interaction.output_text` property.

> **Note:**
>
> Convenience properties return only the last audio or text block. To read every block in an interleaved response, iterate over `steps` instead. See [Interleaved lyrics and music](/docs/music-generation#interleaved-output).

## Generate a music clip {#generate-music}

`lyria-3-clip-preview` generates a **30-second** clip with lyrics and song structure in `steps`.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    model="lyria-3-clip-preview",
    input="A short instrumental acoustic guitar piece.",
)

generated_audio = interaction.output_audio
if generated_audio:
    with open("music.mp3", "wb") as f:
        f.write(base64.b64decode(generated_audio.data))

lyrics = interaction.output_text
if lyrics:
    print(f"Lyrics:\n{lyrics}")
```

JavaScript

```javascript
import { GoogleGenAI } from '@google/genai';
import * as fs from 'fs';

const client = new GoogleGenAI({ httpOptions: { apiVersion: 'v1beta' } });

const interaction = await client.interactions.create({
    model: 'lyria-3-clip-preview',
    input: 'A short instrumental acoustic guitar piece.',
});

const generatedAudio = interaction.output_audio;
if (generatedAudio) {
  if (generatedAudio?.data) {
    fs.writeFileSync('music.mp3', Buffer.from(generatedAudio.data, 'base64'));
  }
}

const lyrics = interaction.output_text;
if (lyrics) {
  console.log(`Lyrics:\n${lyrics}`);
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-3-clip-preview"))
        .input(InteractionsInput.of("A short instrumental acoustic guitar piece."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputAudio().isPresent() && interaction.outputAudio().get().data().isPresent()) {
  byte[] audioBytes = Base64.getDecoder().decode(interaction.outputAudio().get().data().get());
  Files.write(Paths.get("music.mp3"), audioBytes);
}

interaction.outputText().ifPresent(lyrics -> System.out.println("Lyrics:\n" + lyrics));
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-3-clip-preview"),
            Input: genai.Ptr(interactions.NewInteractionsInput("A short instrumental acoustic guitar piece.")),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputAudio != nil && res.Interaction.OutputAudio.Data != nil {
        audioBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputAudio.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("music.mp3", audioBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }

    if res.Interaction.OutputText != nil {
        fmt.Printf("Lyrics:\n%s\n", *res.Interaction.OutputText)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-3-clip-preview",
    Input = InteractionsInput.CreateStr("A short instrumental acoustic guitar piece."),
});

var generatedAudio = response.Interaction?.OutputAudio;
if (generatedAudio?.Data != null)
{
    var audioBytes = Convert.FromBase64String(generatedAudio.Data);
    await File.WriteAllBytesAsync("music.mp3", audioBytes);
}

var lyrics = response.Interaction?.OutputText;
if (lyrics != null)
{
    Console.WriteLine($"Lyrics:\n{lyrics}");
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
-H "Content-Type: application/json" \
-H "Api-Revision: 2026-05-20" \
-H "x-goog-api-key: $GEMINI_API_KEY" \
-d '{
    "model": "lyria-3-clip-preview",
    "input": "A short instrumental acoustic guitar piece."
}'
```

CLI

```bash
gemini-api music "A short instrumental acoustic guitar piece." \
  -m lyria-3-clip-preview \
  --out music.mp3
```

## Select output format {#output-format}

By default, `lyria-4` returns **48 kHz stereo 192 kbps CBR MP3** (`audio/mpeg`).
To request uncompressed **48 kHz stereo 16-bit PCM WAV** (`audio/wav`), set
`response_format` with `"mime_type": "audio/wav"`.

Python

```python
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

interaction = client.interactions.create(
    model="lyria-4",
    input="A 60-second solo acoustic piano nocturne in D minor.",
    response_format={"type": "audio", "mime_type": "audio/wav"},
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const interaction = await client.interactions.create({
  model: "lyria-4",
  input: "A 60-second solo acoustic piano nocturne in D minor.",
  response_format: {
    type: "audio",
    mime_type: "audio/wav",
  },
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AudioResponseFormat;
import com.google.genai.gaos.models.interactions.AudioResponseFormatMimeType;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").timeout(300_000).build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(InteractionsInput.of("A 60-second solo acoustic piano nocturne in D minor."))
        .responseFormat(
            CreateModelInteractionResponseFormat.of(
                ResponseFormat.of(
                    AudioResponseFormat.builder()
                        .mimeType(AudioResponseFormatMimeType.AUDIO_WAV)
                        .build())))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "log"
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{
            APIVersion: "v1beta",
            Timeout:    genai.Ptr(300 * time.Second),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput("A 60-second solo acoustic piano nocturne in D minor.")),
            ResponseFormat: genai.Ptr(interactions.NewCreateModelInteractionResponseFormat(
                interactions.NewResponseFormat(interactions.AudioResponseFormat{
                    MimeType: interactions.AudioResponseFormatMimeTypeAudioWav.ToPointer(),
                }),
            )),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr("A 60-second solo acoustic piano nocturne in D minor."),
    ResponseFormat = new AudioResponseFormat
    {
        MimeType = AudioResponseFormatMimeType.AudioWav,
    },
});
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  -d '{
    "model": "lyria-4",
    "input": "A 60-second solo acoustic piano nocturne in D minor.",
    "response_format": {
        "type": "audio",
        "mime_type": "audio/wav"
    }
  }'
```

CLI

```bash
gemini-api music "A 60-second solo acoustic piano nocturne in D minor." \
  -m lyria-4 \
  --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out output.wav
```

## Use instrumental audio references {#audio-reference}

`lyria-4` accepts a purely instrumental WAV or MP3 clip through the Files API or inline base64 `data`. Your prompt selects one of two modes:

| Mode | Prompt phrasing | Timeline behavior |
| --- | --- | --- |
| **Style conditioning** | Ask for a new song inspired by the clip's groove, tempo, or palette | Unlocked new structure; samples up to a ~30-second style window |
| **Direct arrangement** | Ask to build around, remix, cover, swap instruments on, add vocals to, inpaint, or extend the clip | Locks to the uploaded timeline (up to ~5 minutes / 307 seconds) |

> **Warning:**
>
> To prevent imitating real people's voices, raw uploaded audio must be purely instrumental with no detected singing, speech, humming, or foreground human vocals (otherwise the request fails with an HTTP `400` error and `error.code == "prohibited_content"`, or `interaction.errors[].code == "prohibited_content"` when running in background mode). Pass one WAV or MP3 clip per call: at least 3 seconds long and up to ~5 minutes (307 seconds) uploaded. To edit a vocal song generated by `lyria-4`, chain turns with `previous_interaction_id` instead of re-uploading audio.

### Condition a new song on a style reference {#audio-reference-style}

Upload an instrumental clip through the Files API (or pass inline base64 `data`) and describe the new song to compose from its feel:

Python

```python
import base64
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

audio_ref = client.files.upload(file="reference_instrumental.wav")

interaction = client.interactions.create(
    model="lyria-4",
    input=[
        {
            "type": "text",
            "text": (
                "Using the tempo, warm harmonic progression, and groove of this "
                "instrumental reference, compose a new 90-second lo-fi jazz-hop "
                "track with brushed drums, upright bass, and Rhodes piano. "
                "Instrumental only."
            ),
        },
        {
            "type": "audio",
            "uri": audio_ref.uri,
            "mime_type": audio_ref.mime_type,
        },
    ],
)

if interaction.output_audio and interaction.output_audio.data:
    with open("style_guided.mp3", "wb") as f:
        f.write(base64.b64decode(interaction.output_audio.data))
```

JavaScript

```javascript
import { writeFileSync } from "node:fs";
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const audioRef = await client.files.upload({
  file: "reference_instrumental.wav",
  config: { mimeType: "audio/wav" },
});

const interaction = await client.interactions.create({
  model: "lyria-4",
  input: [
    {
      type: "text",
      text:
        "Using the tempo, warm harmonic progression, and groove of this " +
        "instrumental reference, compose a new 90-second lo-fi jazz-hop " +
        "track with brushed drums, upright bass, and Rhodes piano. " +
        "Instrumental only.",
    },
    {
      type: "audio",
      uri: audioRef.uri,
      mime_type: audioRef.mimeType,
    },
  ],
});

if (interaction.output_audio?.data) {
  writeFileSync(
    "style_guided.mp3",
    Buffer.from(interaction.output_audio.data, "base64"),
  );
}
```

REST

```bash
jq -n --rawfile b64 <(base64 < reference_instrumental.wav | tr -d '\n') '{
  model: "lyria-4",
  input: [
    {
      type: "text",
      text: "Using the tempo and harmonic feel of this instrumental reference, compose a new 90-second lo-fi jazz-hop track. Instrumental only."
    },
    {type: "audio", mime_type: "audio/wav", data: $b64}
  ]
}' | curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  --data-binary @- > style_response.json
```

### Arrange or directly edit an uploaded instrumental track {#audio-reference-direct-edit}

To keep an instrumental sketch or backing track locked to its timeline, state the edit action directly. Ask the model to build a band, swap instruments, or add vocals:

Python

```python
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

sketch = client.files.upload(file="piano_chord_sketch.wav")

# Turn a solo instrumental sketch into a full arrangement with vocals
arranged = client.interactions.create(
    model="lyria-4",
    input=[
        {
            "type": "text",
            "text": (
                "Keep this piano progression intact on its exact timeline and "
                "build a full indie-pop arrangement around it with crisp drums, "
                "warm bass, subtle synth pads, and soulful female vocals singing "
                "about driving home at dawn."
            ),
        },
        {
            "type": "audio",
            "uri": sketch.uri,
            "mime_type": sketch.mime_type,
        },
    ],
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const sketch = await client.files.upload({
  file: "piano_chord_sketch.wav",
  config: { mimeType: "audio/wav" },
});

const arranged = await client.interactions.create({
  model: "lyria-4",
  input: [
    {
      type: "text",
      text:
        "Keep this piano progression intact on its exact timeline and " +
        "build a full indie-pop arrangement around it with crisp drums, " +
        "warm bass, subtle synth pads, and soulful female vocals singing " +
        "about driving home at dawn.",
    },
    {
      type: "audio",
      uri: sketch.uri,
      mime_type: sketch.mimeType,
    },
  ],
});
```

REST

```bash
jq -n --rawfile b64 <(base64 < piano_chord_sketch.wav | tr -d '\n') '{
  model: "lyria-4",
  input: [
    {
      type: "text",
      text: "Keep this piano progression intact on its exact timeline and build a full indie-pop arrangement around it with crisp drums, warm bass, subtle synth pads, and soulful female vocals singing about driving home at dawn."
    },
    {type: "audio", mime_type: "audio/wav", data: $b64}
  ]
}' | curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  --data-binary @- > arranged_response.json
```

Because `arranged` is a stored `lyria-4` interaction (`store=True` by default), you can continue editing the track and its new vocals with `previous_interaction_id=arranged.id`.

## Multi-turn song editing, inpainting, outpainting, and stems {#edit-a-song}

To refine a track iteratively, pass the `id` from any prior `lyria-4` interaction in `previous_interaction_id` (`store` defaults to `true`). The server preserves the audio state and labeled song plan across turns, including for vocal songs.

### Multi-turn workflow overview {#multi-turn-editing}

Each turn returns a new interaction ID and rendered track, so you can chain edits sequentially or branch from any earlier `interaction.id`:

Python

```python
import base64
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

# Turn 1: Generate an initial 90-second song
turn1 = client.interactions.create(
    model="lyria-4",
    input=(
        "Create a 90-second nostalgic synthwave pop track at 112 BPM in A minor "
        "with analog arpeggios, punchy 80s drums, and female vocals about neon "
        "streets after rain."
    ),
)
print(turn1.output_text)  # Inspect section headers and lyrics for targeted edits

# Turn 2: Localized inpainting on a specific time window
turn2 = client.interactions.create(
    model="lyria-4",
    previous_interaction_id=turn1.id,
    input=(
        "Between 0:40 and 0:55, replace the synth lead with a soaring electric "
        "guitar solo while keeping everything before 0:40 and after 0:55 identical."
    ),
)

# Turn 3: Outpaint (extend the ending) from Turn 2
turn3 = client.interactions.create(
    model="lyria-4",
    previous_interaction_id=turn2.id,
    input=(
        "Extend the end of this song by 35 seconds with a stripped-back synth "
        "pad bridge that builds into one final anthemic chorus and a clean fade-out."
    ),
)

if turn3.output_audio and turn3.output_audio.data:
    with open("final_song.mp3", "wb") as f:
        f.write(base64.b64decode(turn3.output_audio.data))
```

JavaScript

```javascript
import { writeFileSync } from "node:fs";
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

// Turn 1: Generate an initial 90-second song
const turn1 = await client.interactions.create({
  model: "lyria-4",
  input:
    "Create a 90-second nostalgic synthwave pop track at 112 BPM in A minor " +
    "with analog arpeggios, punchy 80s drums, and female vocals about neon " +
    "streets after rain.",
});
console.log(turn1.output_text);

// Turn 2: Localized inpainting on a specific time window
const turn2 = await client.interactions.create({
  model: "lyria-4",
  previous_interaction_id: turn1.id,
  input:
    "Between 0:40 and 0:55, replace the synth lead with a soaring electric " +
    "guitar solo while keeping everything before 0:40 and after 0:55 identical.",
});

// Turn 3: Outpaint (extend the ending) from Turn 2
const turn3 = await client.interactions.create({
  model: "lyria-4",
  previous_interaction_id: turn2.id,
  input:
    "Extend the end of this song by 35 seconds with a stripped-back synth " +
    "pad bridge that builds into one final anthemic chorus and a clean fade-out.",
});

if (turn3.output_audio?.data) {
  writeFileSync(
    "final_song.mp3",
    Buffer.from(turn3.output_audio.data, "base64"),
  );
}
```

REST

```bash
# Turn 1: Generate an initial 90-second song
curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  -d '{
    "model": "lyria-4",
    "input": "Create a 90-second nostalgic synthwave pop track at 112 BPM in A minor with analog arpeggios, punchy 80s drums, and female vocals about neon streets after rain."
  }' > turn1.json

# Turn 2: Localized inpainting on a specific time window
TURN1_ID=$(jq -r '.id' turn1.json)

jq -n --arg prev "$TURN1_ID" '{
  model: "lyria-4",
  previous_interaction_id: $prev,
  input: "Between 0:40 and 0:55, replace the synth lead with a soaring electric guitar solo while keeping everything before 0:40 and after 0:55 identical."
}' | curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  --data-binary @- > turn2.json

# Turn 3: Outpaint (extend the ending) from Turn 2
TURN2_ID=$(jq -r '.id' turn2.json)

jq -n --arg prev "$TURN2_ID" '{
  model: "lyria-4",
  previous_interaction_id: $prev,
  input: "Extend the end of this song by 35 seconds with a stripped-back synth pad bridge that builds into one final anthemic chorus and a clean fade-out."
}' | curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  --data-binary @- > turn3.json
```

### Localized editing and inpainting {#inpainting}

Localized editing preserves untouched portions of the song while regenerating only the targeted passage. Target edits in three ways:

*   **Timestamp window (`M:SS` to `M:SS`):** Swap instruments, add drops, or fix exact spans.
*   **Named section:** Target labels from `interaction.output_text`, such as `"the intro"`, `"Verse 2"`, or `"the second chorus"`.
*   **Lyrics and translation:** Rewrite specific lines or translate a chorus while locking the melody and backing track.

For phrasing examples, see [Edit and inpaint localized spans](/docs/lyria-prompt-guide#inpaint-prompts).

### Extend, prepend, and insert sections {#outpainting}

Outpainting extends a track beyond its original boundaries (up to ~5 minutes / 307 seconds total) while keeping existing audio intact on the updated timeline:

*   **Extend the ending:** Append a specified duration or open-ended continuation after the track ends.
*   **Prepend an intro:** Add new audio before `0:00` while shifting the song intact behind it. Use *"prepend"* rather than *"replace the intro"* (which inpaints in place).
*   **Insert a section:** Add a bridge, solo, or breakdown between two existing sections.

For prompt recipes, see [Extend, prepend, and insert sections](/docs/lyria-prompt-guide#outpaint-prompts).

Python

```python
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)
turn1_id = "<PRIOR_INTERACTION_ID>"  # interaction.id from a prior lyria-4 turn

# Left-edge outpainting: prepend a new 15-second intro before 0:00
with_intro = client.interactions.create(
    model="lyria-4",
    previous_interaction_id=turn1_id,
    input=(
        "Prepend a 15-second atmospheric intro with soft vinyl crackle and "
        "solo Rhodes chords before the current track begins, keeping the "
        "existing song intact right after the intro."
    ),
)

# Right-edge outpainting: append a bridge and final chorus
extended = client.interactions.create(
    model="lyria-4",
    previous_interaction_id=with_intro.id,
    input=(
        "Extend the end of the track by 40 seconds with an emotional breakdown "
        "bridge followed by a full-energy final chorus and gentle fade-out."
    ),
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});
const turn1Id = "<PRIOR_INTERACTION_ID>"; // interaction.id from a prior lyria-4 turn

// Left-edge outpainting: prepend a new 15-second intro before 0:00
const withIntro = await client.interactions.create({
  model: "lyria-4",
  previous_interaction_id: turn1Id,
  input:
    "Prepend a 15-second atmospheric intro with soft vinyl crackle and " +
    "solo Rhodes chords before the current track begins, keeping the " +
    "existing song intact right after the intro.",
});

// Right-edge outpainting: append a bridge and final chorus
const extended = await client.interactions.create({
  model: "lyria-4",
  previous_interaction_id: withIntro.id,
  input:
    "Extend the end of the track by 40 seconds with an emotional breakdown " +
    "bridge followed by a full-energy final chorus and gentle fade-out.",
});
```

REST

```bash
# Left-edge outpainting: prepend a new 15-second intro before 0:00
TURN1_ID=$(jq -r '.id' turn1.json)

jq -n --arg prev "$TURN1_ID" '{
  model: "lyria-4",
  previous_interaction_id: $prev,
  input: "Prepend a 15-second atmospheric intro with soft vinyl crackle and solo Rhodes chords before the current track begins, keeping the existing song intact right after the intro."
}' | curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  --data-binary @- > with_intro.json

# Right-edge outpainting: append a bridge and final chorus
INTRO_ID=$(jq -r '.id' with_intro.json)

jq -n --arg prev "$INTRO_ID" '{
  model: "lyria-4",
  previous_interaction_id: $prev,
  input: "Extend the end of the track by 40 seconds with an emotional breakdown bridge followed by a full-energy final chorus and gentle fade-out."
}' | curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  --data-binary @- > extended.json
```

### Single-stem edits and covers {#stem-edits}

A stem is an isolated musical layer, such as drums, bass, vocals, or guitar. Prompt `lyria-4` to **isolate, remove, add, or swap one stem per call**, or restyle a full track in a new genre. Each call returns one stereo track; chain turns to apply multiple stem changes. See [Single-stem edits](/docs/lyria-prompt-guide#stem-prompts) for prompt patterns.

> **Note:**
>
> `store=True` is required for `previous_interaction_id` chaining in the Interactions API. Stored `lyria-4` interactions follow the standard Paid Tier 55-day retention window (see [Data storage and retention](/docs/interactions-overview#data-storage-retention)). However, if an earlier turn passes an audio reference through the Files API, follow-up `previous_interaction_id` calls fail after that uploaded file expires (48 hours). To keep an audio-reference edit chain editable for the full 55-day window, pass inline audio `data` instead. For stateless editing without server-side storage, see [Edit a song with `generateContent`](/docs/music-generation?generate-content=true#edit-a-song).

## Parse the response {#parse-response}

Responses from Lyria 4 and Lyria 3.5 contain `model_output` steps in the `steps` array. Inside each step, `text` content blocks hold lyrics or song structure, and `audio` content blocks hold base64-encoded audio.

Python

```python
generated_audio = interaction.output_audio
if generated_audio and generated_audio.data:
    mime_type = generated_audio.mime_type or "audio/mpeg"
    ext = "wav" if mime_type == "audio/wav" else "mp3"
    with open(f"output.{ext}", "wb") as f:
        f.write(base64.b64decode(generated_audio.data))

lyrics = interaction.output_text
if lyrics:
    print(f"Lyrics:\n{lyrics}")
```

JavaScript

```javascript
const generatedAudio = interaction.output_audio;
if (generatedAudio?.data) {
    const ext = generatedAudio.mime_type === 'audio/wav' ? 'wav' : 'mp3';
    fs.writeFileSync(`output.${ext}`, Buffer.from(generatedAudio.data, 'base64'));
}

const lyrics = interaction.output_text;
if (lyrics) {
    console.log("Lyrics:\n" + lyrics);
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(InteractionsInput.of("A song about a starry night."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputAudio().isPresent() && interaction.outputAudio().get().data().isPresent()) {
  byte[] audioBytes = Base64.getDecoder().decode(interaction.outputAudio().get().data().get());
  Files.write(Paths.get("output.mp3"), audioBytes);
}

if (interaction.outputText().isPresent()) {
  System.out.println("Lyrics:\n" + interaction.outputText().get());
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput("A song about a starry night.")),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputAudio != nil && res.Interaction.OutputAudio.Data != nil {
        audioBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputAudio.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("output.mp3", audioBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }

    if res.Interaction.OutputText != nil {
        fmt.Printf("Lyrics:\n%s\n", *res.Interaction.OutputText)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr("A song about a starry night."),
});

var generatedAudio = response.Interaction?.OutputAudio;
if (generatedAudio?.Data != null)
{
    var audioBytes = Convert.FromBase64String(generatedAudio.Data);
    await File.WriteAllBytesAsync("output.mp3", audioBytes);
}

var lyrics = response.Interaction?.OutputText;
if (lyrics != null)
{
    Console.WriteLine($"Lyrics:\n{lyrics}");
}
```

REST

```bash
curl ... | jq -r '.steps[] | select(.type=="model_output") | .content[] | select(.type=="audio") | .data' | base64 -d > output.mp3
```

### Interleaved lyrics and music {#interleaved-output}

When you need full programmatic access to every step and content block from Lyria 4 or Lyria 3.5, iterate over `interaction.steps`:

Python

```python
lyrics = []
audio_data = None

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "audio":
                audio_data = base64.b64decode(content_block.data)
            elif content_block.type == "text":
                lyrics.append(content_block.text)

if lyrics:
    print("Lyrics:\n" + "\n".join(lyrics))

if audio_data:
    with open("output.mp3", "wb") as f:
        f.write(audio_data)
```

JavaScript

```javascript
const lyrics = [];
let audioData = null;

for (const step of interaction.steps) {
    if (step.type === 'model_output') {
        for (const contentBlock of step.content || []) {
            if (contentBlock.type === 'audio') {
                audioData = Buffer.from(contentBlock.data, 'base64');
            } else if (contentBlock.type === 'text') {
                lyrics.push(contentBlock.text);
            }
        }
    }
}

if (lyrics.length) {
    console.log("Lyrics:\n" + lyrics.join("\n"));
}

if (audioData) {
    fs.writeFileSync("output.mp3", audioData);
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AudioContent;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(InteractionsInput.of("A song about a starry night."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

List<String> lyrics = new ArrayList<>();
byte[] audioData = null;

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof AudioContent) {
            AudioContent audioBlock = (AudioContent) contentBlock;
            if (audioBlock.data().isPresent()) {
              audioData = Base64.getDecoder().decode(audioBlock.data().get());
            }
          } else if (contentBlock instanceof TextContent) {
            TextContent textBlock = (TextContent) contentBlock;
            textBlock.text().ifPresent(lyrics::add);
          }
        }
      }
    }
  }
}

if (!lyrics.isEmpty()) {
  System.out.println("Lyrics:\n" + String.join("\n", lyrics));
}

if (audioData != null) {
  Files.write(Paths.get("output.mp3"), audioData);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"
    "strings"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput("A song about a starry night.")),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    var lyrics []string
    var audioData []byte

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.AudioContent != nil && contentBlock.AudioContent.Data != nil {
                    decoded, err := base64.StdEncoding.DecodeString(*contentBlock.AudioContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    audioData = decoded
                } else if contentBlock.TextContent != nil {
                    lyrics = append(lyrics, contentBlock.TextContent.Text)
                }
            }
        }
    }

    if len(lyrics) > 0 {
        fmt.Printf("Lyrics:\n%s\n", strings.Join(lyrics, "\n"))
    }

    if audioData != nil {
        if err := os.WriteFile("output.mp3", audioData, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr("A song about a starry night."),
});

var lyrics = new List<string>();
byte[]? audioData = null;

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.AudioContent?.Data != null)
            {
                audioData = Convert.FromBase64String(contentBlock.AudioContent.Data);
            }
            else if (contentBlock.TextContent != null)
            {
                lyrics.Add(contentBlock.TextContent.Text);
            }
        }
    }
}

if (lyrics.Count > 0)
{
    Console.WriteLine("Lyrics:\n" + string.Join("\n", lyrics));
}

if (audioData != null)
{
    await File.WriteAllBytesAsync("output.mp3", audioData);
}
```

## Pricing and billing {#billing}

`lyria-4` is available on the [Paid Tier](/docs/billing) only and is billed per request at **$0.10**, regardless of song length (about 45 seconds to 5 minutes).

*   **Every editing turn is a request.** The first generation and each follow-up turn that returns a song is billed at $0.10. This includes inpainting, extending or prepending sections, covers and genre changes, lyric edits and translations, and stem edits. A three-turn editing session (generate, inpaint, extend) is billed as three requests.
*   **Branching is billed per turn.** Each call that uses `previous_interaction_id` is billed separately, including when you create several variations from the same earlier turn.
*   **Blocked requests aren't billed.** Requests that safety filters block and that don't return audio aren't charged.
*   **Output token counts don't affect cost.** `usage.total_output_tokens` reports `0` for `lyria-4`. Billing is a flat price per request.

For the full price list, see [Pricing](/docs/pricing#lyria-4).

## Migrate from Lyria 3.5 {#migrate}

Lyria 4 is the recommended model for new music projects. `lyria-3.5` and `lyria-3-clip-preview` remain available.

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Lyria 3.5 (`lyria-3.5`)

</th>
<th>

Lyria 4 (`lyria-4`)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Audio

</th>
<th>

44.1 kHz stereo MP3 or WAV

</th>
<th>

48 kHz stereo MP3 (default) or WAV

</th>
</tr>
<tr>
<td>

Song length

</td>
<td>

Up to ~3 minutes

</td>
<td>

~45 seconds to 5 minutes

</td>
</tr>
<tr>
<td>

Inputs

</td>
<td>

Text, up to 10 images

</td>
<td>

Text, one purely instrumental audio clip

</td>
</tr>
<tr>
<td>

Editing

</td>
<td>

Single-turn only

</td>
<td>

Multi-turn: inpaint, extend, cover, lyric edits, stem edits

</td>
</tr>
<tr>
<td>

Price

</td>
<td>

$0.08 per song

</td>
<td>

$0.10 per request, including edit turns

</td>
</tr>
</tbody>
</table>

To migrate:

1.  **Change the model ID** to `lyria-4`.
2.  **Keep API version `v1beta`** pinned in your client.
3.  **Keep image prompts on Lyria 3.5.** Lyria 4 doesn't accept image inputs, so keep routing image-to-music requests to `lyria-3.5`.
4.  **Raise your client timeout** (for example, to 300 seconds) for full-length songs.
5.  **Remove unsupported parameters.** `system_instruction` returns `400 INVALID_ARGUMENT` on Lyria 4, and thinking configuration is not supported.
6.  **Plan for the minimum length.** Lyria 4 songs are at least ~45 seconds. For 30-second clips, use `lyria-3-clip-preview`.
7.  **Update cost estimates.** Each editing turn is billed as a request. See [Pricing and billing](/docs/music-generation#billing).

## Generate music from images {#image-to-music}

> **Note:**
>
> Image-to-music inputs are supported on `lyria-3.5` and `lyria-3-clip-preview`.
> `lyria-4` accepts text and purely instrumental audio references only.

Provide up to **10 images** with your text prompt in the `input` list to compose music inspired by visual content with `lyria-3.5`:

Python

```python
import base64

with open("desert_sunset.jpg", "rb") as f:
    image_bytes = f.read()
    image_b64 = base64.b64encode(image_bytes).decode("utf-8")

response = client.interactions.create(
    model="lyria-3.5",
    input=[
        {
            "type": "text",
            "text": "An atmospheric ambient track inspired by the mood and colors in this image.",
        },
        {
            "type": "image",
            "mime_type": "image/jpeg",
            "data": image_b64,
        },
    ],
)
```

JavaScript

```javascript
import * as fs from "fs";

const imageBytes = fs.readFileSync("desert_sunset.jpg").toString("base64");

const interaction = await client.interactions.create({
    model: "lyria-3.5",
    input: [
        {
            type: "text",
            text: "An atmospheric ambient track inspired by the mood and colors in this image.",
        },
        {
            type: "image",
            mime_type: "image/jpeg",
            data: imageBytes,
        },
    ],
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").build())
        .build();

byte[] imageBytes = Files.readAllBytes(Paths.get("desert_sunset.jpg"));
String imageB64 = Base64.getEncoder().encodeToString(imageBytes);

Content textContent =
    TextContent.builder()
        .text("An atmospheric ambient track inspired by the mood and colors in this image.")
        .build();
Content imageContent =
    ImageContent.builder()
        .mimeType(ImageContentMimeType.IMAGE_JPEG)
        .data(imageB64)
        .build();

List<Content> contents = Arrays.asList(textContent, imageContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-3.5"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction response =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    imageBytes, err := os.ReadFile("desert_sunset.jpg")
    if err != nil {
        log.Fatal(err)
    }
    imageB64 := base64.StdEncoding.EncodeToString(imageBytes)

    contents := []interactions.Content{
        interactions.NewContent(interactions.TextContent{
            Text: "An atmospheric ambient track inspired by the mood and colors in this image.",
        }),
        interactions.NewContent(interactions.ImageContent{
            MimeType: interactions.ImageContentMimeTypeImageJpeg.ToPointer(),
            Data:     genai.Ptr(imageB64),
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-3.5"),
            Input: genai.Ptr(interactions.NewInteractionsInput(contents)),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var imageBytes = await File.ReadAllBytesAsync("desert_sunset.jpg");
var imageB64 = Convert.ToBase64String(imageBytes);

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-3.5",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateText(new TextContent
        {
            Text = "An atmospheric ambient track inspired by the mood and colors in this image.",
        }),
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImageJpeg,
            Data = imageB64,
        }),
    }),
});
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "lyria-3.5",
    "input": [
      {"type": "text", "text": "An atmospheric ambient track inspired by the mood and colors in this image."},
      {"type": "image", "mime_type": "image/jpeg", "data": "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA="}
    ]
  }'
```

## Provide custom lyrics {#custom-lyrics}

Include your own lyrics in the prompt with section tags such as `[Verse]`, `[Chorus]`, and `[Bridge]` to guide song structure:

Python

```python
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

prompt = """
Create a dreamy indie pop song with the following lyrics:

[Verse 1]
Walking through the neon glow,
city lights reflect below,
every shadow tells a story,
every corner, fading glory.

[Chorus]
We are the echoes in the night,
burning brighter than the light,
hold on tight, don't let me go,
we are the echoes down below.

[Verse 2]
Footsteps lost on empty streets,
rhythms sync to heartbeats,
whispers carried by the breeze,
dancing through the autumn leaves.
"""

interaction = client.interactions.create(
    model="lyria-4",
    input=prompt,
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const prompt = `
Create a dreamy indie pop song with the following lyrics:

[Verse 1]
Walking through the neon glow,
city lights reflect below,
every shadow tells a story,
every corner, fading glory.

[Chorus]
We are the echoes in the night,
burning brighter than the light,
hold on tight, don't let me go,
we are the echoes down below.

[Verse 2]
Footsteps lost on empty streets,
rhythms sync to heartbeats,
whispers carried by the breeze,
dancing through the autumn leaves.
`;

const interaction = await client.interactions.create({
  model: "lyria-4",
  input: prompt,
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").timeout(300_000).build())
        .build();

String prompt =
    "Create a dreamy indie pop song with the following lyrics:\n\n"
        + "[Verse 1]\n"
        + "Walking through the neon glow,\n"
        + "city lights reflect below,\n"
        + "every shadow tells a story,\n"
        + "every corner, fading glory.\n\n"
        + "[Chorus]\n"
        + "We are the echoes in the night,\n"
        + "burning brighter than the light,\n"
        + "hold on tight, don't let me go,\n"
        + "we are the echoes down below.\n\n"
        + "[Verse 2]\n"
        + "Footsteps lost on empty streets,\n"
        + "rhythms sync to heartbeats,\n"
        + "whispers carried by the breeze,\n"
        + "dancing through the autumn leaves.";

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(InteractionsInput.of(prompt))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "log"
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{
            APIVersion: "v1beta",
            Timeout:    genai.Ptr(300 * time.Second),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    prompt := "Create a dreamy indie pop song with the following lyrics:\n\n" +
        "[Verse 1]\n" +
        "Walking through the neon glow,\n" +
        "city lights reflect below,\n" +
        "every shadow tells a story,\n" +
        "every corner, fading glory.\n\n" +
        "[Chorus]\n" +
        "We are the echoes in the night,\n" +
        "burning brighter than the light,\n" +
        "hold on tight, don't let me go,\n" +
        "we are the echoes down below.\n\n" +
        "[Verse 2]\n" +
        "Footsteps lost on empty streets,\n" +
        "rhythms sync to heartbeats,\n" +
        "whispers carried by the breeze,\n" +
        "dancing through the autumn leaves."

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput(prompt)),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var prompt = """
    Create a dreamy indie pop song with the following lyrics:

    [Verse 1]
    Walking through the neon glow,
    city lights reflect below,
    every shadow tells a story,
    every corner, fading glory.

    [Chorus]
    We are the echoes in the night,
    burning brighter than the light,
    hold on tight, don't let me go,
    we are the echoes down below.

    [Verse 2]
    Footsteps lost on empty streets,
    rhythms sync to heartbeats,
    whispers carried by the breeze,
    dancing through the autumn leaves.
    """;

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr(prompt),
});
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  -d '{
    "model": "lyria-4",
    "input": "Create a dreamy indie pop song with the following lyrics: ..."
  }'
```

CLI

```bash
cat > lyrics.txt <<'EOF'
Create a dreamy indie pop song with the following lyrics:
[Verse 1]
Walking through the neon glow,
city lights reflect below,
every shadow tells a story,
every corner, fading glory.
[Chorus]
We are the echoes in the night,
burning brighter than the light,
hold on tight, don't let me go,
we are the echoes down below.
[Verse 2]
Footsteps lost on empty streets,
rhythms sync to heartbeats,
whispers carried by the breeze,
dancing through the autumn leaves.
EOF
gemini-api music -m lyria-4 -f lyrics.txt --out song.mp3
```

## Control timing and structure {#timing}

Use timestamps to control when instruments enter, when lyrics appear, and how the song progresses:

Python

```python
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

prompt = """
[0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled
              vinyl crackle.
[0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody
              and gentle vocals singing about a rainy morning.
[0:30 - 0:50] Chorus: Full band with upbeat drums and soaring
              synth leads. The lyrics are hopeful and uplifting.
[0:50 - 1:00] Outro: Fade out with the piano melody alone.
"""

interaction = client.interactions.create(
    model="lyria-4",
    input=prompt,
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const prompt = `
[0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled
              vinyl crackle.
[0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody
              and gentle vocals singing about a rainy morning.
[0:30 - 0:50] Chorus: Full band with upbeat drums and soaring
              synth leads. The lyrics are hopeful and uplifting.
[0:50 - 1:00] Outro: Fade out with the piano melody alone.
`;

const interaction = await client.interactions.create({
  model: "lyria-4",
  input: prompt,
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").timeout(300_000).build())
        .build();

String prompt =
    "[0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled vinyl crackle.\n"
        + "[0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody and gentle vocals singing about a rainy morning.\n"
        + "[0:30 - 0:50] Chorus: Full band with upbeat drums and soaring synth leads. The lyrics are hopeful and uplifting.\n"
        + "[0:50 - 1:00] Outro: Fade out with the piano melody alone.";

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(InteractionsInput.of(prompt))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "log"
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{
            APIVersion: "v1beta",
            Timeout:    genai.Ptr(300 * time.Second),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    prompt := "[0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled vinyl crackle.\n" +
        "[0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody and gentle vocals singing about a rainy morning.\n" +
        "[0:30 - 0:50] Chorus: Full band with upbeat drums and soaring synth leads. The lyrics are hopeful and uplifting.\n" +
        "[0:50 - 1:00] Outro: Fade out with the piano melody alone."

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput(prompt)),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var prompt = """
    [0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled vinyl crackle.
    [0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody and gentle vocals singing about a rainy morning.
    [0:30 - 0:50] Chorus: Full band with upbeat drums and soaring synth leads. The lyrics are hopeful and uplifting.
    [0:50 - 1:00] Outro: Fade out with the piano melody alone.
    """;

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr(prompt),
});
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  -d '{
    "model": "lyria-4",
    "input": "[0:00 - 0:10] Intro: ..."
  }'
```

## Generate instrumental tracks {#instrumental}

For background music or game soundtracks, prompt the model explicitly for instrumental audio:

Python

```python
interaction = client.interactions.create(
    model="lyria-3-clip-preview",
    input="A bright chiptune melody in C Major, retro 8-bit video game style. Instrumental only, no vocals.",
)
```

JavaScript

```javascript
const interaction = await client.interactions.create({
    model: 'lyria-3-clip-preview',
    input: 'A bright chiptune melody in C Major, retro 8-bit video game style. Instrumental only, no vocals.',
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-3-clip-preview"))
        .input(
            InteractionsInput.of(
                "A bright chiptune melody in C Major, retro 8-bit video game style. Instrumental only, no vocals."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"},
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-3-clip-preview"),
            Input: genai.Ptr(interactions.NewInteractionsInput(
                "A bright chiptune melody in C Major, retro 8-bit video game style. Instrumental only, no vocals.",
            )),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-3-clip-preview",
    Input = InteractionsInput.CreateStr(
        "A bright chiptune melody in C Major, retro 8-bit video game style. Instrumental only, no vocals."),
});
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "lyria-3-clip-preview",
    "input": "A bright chiptune melody in C Major, retro 8-bit video game style. Instrumental only, no vocals."
  }'
```

## Generate music in different languages {#languages}

Lyria 4 and Lyria 3.5 generate lyrics in the language of your prompt and adapt vocal style and pronunciation to match:

Python

```python
from google import genai
from google.genai import types

client = genai.Client(
    http_options=types.HttpOptions(api_version="v1beta", timeout=300_000)
)

interaction = client.interactions.create(
    model="lyria-4",
    input="Crée une chanson pop romantique en français sur un coucher de soleil à Paris. Utilise du piano et de la guitare acoustique.",
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  httpOptions: { apiVersion: "v1beta", timeout: 300_000 },
});

const interaction = await client.interactions.create({
  model: "lyria-4",
  input:
    "Crée une chanson pop romantique en français sur un coucher de soleil à Paris. Utilise du piano et de la guitare acoustique.",
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client =
    Client.builder()
        .httpOptions(HttpOptions.builder().apiVersion("v1beta").timeout(300_000).build())
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("lyria-4"))
        .input(
            InteractionsInput.of(
                "Crée une chanson pop romantique en français sur un coucher de soleil à Paris. Utilise du piano et de la guitare acoustique."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
    "log"
    "time"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        HTTPOptions: genai.HTTPOptions{
            APIVersion: "v1beta",
            Timeout:    genai.Ptr(300 * time.Second),
        },
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("lyria-4"),
            Input: genai.Ptr(interactions.NewInteractionsInput(
                "Crée une chanson pop romantique en français sur un coucher de soleil à Paris. Utilise du piano et de la guitare acoustique.",
            )),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(httpOptions: new Google.GenAI.Types.HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "lyria-4",
    Input = InteractionsInput.CreateStr(
        "Crée une chanson pop romantique en français sur un coucher de soleil à Paris. Utilise du piano et de la guitare acoustique."),
});
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -H "Content-Type: application/json" \
  --max-time 300 \
  -d '{
    "model": "lyria-4",
    "input": "Crée une chanson pop romantique en français sur un coucher de soleil à Paris. Utilise du piano et de la guitare acoustique."
  }'
```

## Model intelligence {#intelligence}

Lyria models plan musical structure internally before generating audio and do not return readable chain-of-thought text. Thinking configuration (`generation_config.thinking_level` and `generation_config.thinking_summaries`) is not supported. On `lyria-4`, the API tracks song state across turns with an encrypted thought signature. The Interactions API manages this server-side with `previous_interaction_id`, while `generateContent` returns `Part.thought_signature` for stateless passback. `lyria-3.5` and `lyria-3-clip-preview` do not return thought signatures.

## Safety and responsible use {#safety}

Lyria 4 checks prompts, audio uploads, and generated songs with safety and copyrighted-content filters. To get consistent results and avoid blocked requests:

*   **Describe a style, not an artist.** Requests to imitate a specific artist, their voice, or an existing song may be blocked. Describe the genre, era, instrumentation, tempo, and vocal character instead (for example, "breathy alto vocals over 90s trip-hop drums").
*   **Write original lyrics.** Prompts that contain existing copyrighted lyrics, including lightly reworded versions, may be blocked.
*   **Upload only audio you have the rights to use.** Audio references must be purely instrumental. Uploads with detected foreground singing, speech, or humming are blocked with `"prohibited_content"`.
*   **Don't use real people's voices.** Audio that imitates real people, including public figures and minors, isn't supported.
*   **Handle blocked requests.** Blocked requests return no audio and report a lowercase block code (`"prohibited_content"`, `"recitation"`, `"safety"`, `"blocklist"`, or `"content_blocked"`). Foreground `interactions.create()` calls fail with an HTTP `400` error containing `error.code` and `error.message` (raising an SDK exception). Background calls (`background=True`) and polled `GET /interactions/{id}` responses return `status: "failed"` with `interaction.errors[].code` and `interaction.errors[].message`. Streaming calls (`stream=True`) return an HTTP `400` error with `error.code` before the first chunk, or emit an SSE `error` event with `error.code` after streaming starts. Rephrase the prompt or replace the upload instead of retrying the same request.
*   **Keep provenance intact.** Every MP3 and WAV output includes an imperceptible [SynthID](https://deepmind.google/models/synthid/) watermark and C2PA metadata. Keep the C2PA metadata when you distribute songs, and tell your users when content is AI-generated.

Your use of Lyria 4 must follow the [Gemini API Additional Terms of Service](/docs/terms) and the [Generative AI Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy).

## Prompt guide {#prompt-guide}

For genres, instruments, structure, custom lyrics, audio references, and editing patterns, see the [Lyria prompt guide](/docs/lyria-prompt-guide).

## Best practices {#best-practices}

*   **Default to Lyria 4:** Use `lyria-4` for full-length songs, instrumental audio references, multi-turn editing, inpainting, outpainting, and single-stem edits. Use `lyria-3.5` for image-to-music, and `lyria-3-clip-preview` for fast 30-second sketches.
*   **Be specific:** Name instruments, BPM, key, mood, and structure.
*   **Match your language:** Write your prompt in the language you want for the lyrics.
*   **Use section tags:** Structure lyrics with `[Verse]`, `[Chorus]`, and `[Bridge]` tags, clearly separated from musical directions.

## Limitations {#limitations}

*   **Safety and vocal uploads:** On `lyria-4`, raw audio uploads must be purely instrumental. See [Safety and responsible use](/docs/music-generation#safety).
*   **Watermarking and provenance:** All outputs carry an imperceptible [SynthID audio watermark](https://deepmind.google/technologies/synthid/). `lyria-4` outputs also embed C2PA provenance metadata automatically.
*   **Multi-turn editing:** Supported on `lyria-4` (one stem edit per call, up to ~5 minutes / 307 seconds total). `lyria-3.5` and `lyria-3-clip-preview` are single-turn only.
*   **Audio references (`lyria-4`):** One instrumental WAV or MP3 clip per call (3-second minimum, ~5-minute upload cap, ~30-second style window).
*   **Unsupported features and parameters (`lyria-4`):** Image inputs (`lyria-3.5` and `lyria-3-clip-preview` only), `system_instruction`, and unsupported audio MIME types (such as `audio/l16`) return `400 INVALID_ARGUMENT`. Thinking configuration (`generation_config.thinking_level`, `generation_config.thinking_summaries`), Google Search grounding, tools, Batch API, Flex and Priority inference, context caching, and the Live API are unsupported.
*   **Streaming and usage metadata (`lyria-4`):** Streaming (`stream=True`) buffers until generation completes instead of emitting incremental audio chunks. `usage.total_output_tokens` reports `0` output tokens; flat per-song billing is unaffected.
*   **Length:** `lyria-3-clip-preview` generates 30-second clips, `lyria-3.5` generates songs up to ~3 minutes, and `lyria-4` generates songs from ~45 seconds to 5 minutes.
*   **Determinism:** Results vary between calls, even with the same prompt.

## What's next {#next-steps}

*   See the [Lyria 4 model page](/docs/models/lyria-4) for specs and token limits.
*   Read the [Lyria prompt guide](/docs/lyria-prompt-guide) for prompting, audio-reference, and editing recipes.
*   Check [Pricing](/docs/pricing#lyria-4) and [Rate limits](/docs/rate-limits#lyria-4) for Lyria models.
*   Generate multi-speaker conversations with [TTS models](/docs/speech-generation), generate [images](/docs/image-generation) or [videos](/docs/video), or [understand audio files](/docs/audio).
