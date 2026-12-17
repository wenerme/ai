# ElevenAPI quickstart

By the end of this guide you will have ElevenLabs set up in your project and can make your first text to speech request. There are two ways to get there: let your coding agent do the setup, or do it by hand.

For guides covering other capabilities — streaming, voice cloning, speech-to-text — see the [Tutorials](https://elevenlabs.io/docs/eleven-api/guides/cookbooks) section.

## Set up with your coding agent

You do not need an account or an API key before you start. Paste this into your coding agent:

Add ElevenLabs to my project: run `npx -y @elevenlabs/cli@latest onboard init` and follow what it prints.

The ElevenLabs CLI takes it from there and tells your agent each step. Your browser opens once so you can sign in or create an account and click **Authorize**. The key is saved in your project's env file (`.env.local`, or `.env` in a Python project) and kept out of git; it is never shown in the chat. The agent then asks what you'd like to build, installs the SDK, adds the code to your app, and asks whether to send a test request.

> **Note**
>
> If your agent runs somewhere your browser cannot reach, such as a remote machine over SSH or a
> cloud sandbox, the CLI asks you to [create a key](https://elevenlabs.io/app/api/api-keys?quickstart=true) yourself and paste it into the env
> file, then continues. The command needs [Node.js](https://nodejs.org) for `npx`. Without it,
> [install the ElevenLabs CLI](https://github.com/elevenlabs/cli#installation) with Homebrew (macOS
> and Linux) or Scoop (Windows), or update it if you already have it (`brew upgrade elevenlabs`,
> `scoop update elevenlabs`), and ask your agent to run `elevenlabs onboard init` instead.

## Set up by hand

#### Create an API key

[Create an API key in the dashboard here](https://elevenlabs.io/app/api/api-keys), which you’ll use to securely [access the API](../api-reference/authentication.md).

Store the key as a managed secret and pass it to the SDKs either as an environment variable via an `.env` file, or directly in your app’s configuration depending on your preference.

**`.env`**

```js title=".env"
ELEVENLABS_API_KEY=<your_api_key_here>
```

#### Install the SDK

#### SDK

Python and TypeScript also use `dotenv` to load your API key from a `.env` file. The other SDKs read `ELEVENLABS_API_KEY` from the environment.

```python
pip install elevenlabs
pip install python-dotenv
```

```typescript
npm install @elevenlabs/elevenlabs-js
npm install dotenv
```

```go
go mod init example
go get github.com/elevenlabs/elevenlabs-go
```

```java
// build.gradle
dependencies {
    implementation 'io.elevenlabs:elevenlabs-java:1.0.0'
}
```

```csharp
dotnet new console -o example && cd example
dotnet add package ElevenLabs.Net
```

```ruby
gem install elevenlabs-ruby-sdk
```

```php
composer require elevenlabs/elevenlabs-php guzzlehttp/guzzle
```

```rust
cargo new example && cd example
cargo add elevenlabs-rust-sdk
cargo add tokio --features macros,rt-multi-thread
```

#### CLI

Install the ElevenLabs CLI. Homebrew (macOS) and Scoop (Windows) are recommended.

**`Homebrew (macOS)`**

```bash title="Homebrew (macOS)"
brew install elevenlabs/tap/elevenlabs
```

**`Scoop (Windows)`**

```powershell title="Scoop (Windows)"
scoop bucket add elevenlabs https://github.com/elevenlabs/scoop-bucket
scoop install elevenlabs
```

**`npm`**

```bash title="npm"
npm install -g @elevenlabs/cli
```

**`curl`**

```bash title="curl"
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/elevenlabs/cli/releases/latest/download/elevenlabs-cli-installer.sh | sh
```

> **Tip**
>
> Working with an AI coding assistant? Run `elevenlabs generate-skills` in your project to write a
> `SKILL.md` for every command group into `skills/`, so your assistant knows the CLI's full surface
> without you pasting docs. Use `--output-dir` to put them elsewhere. This reads the CLI's own
> embedded API definition, so it needs no API key and works offline — and it stays in step with
> whichever CLI version you have installed.

Then authenticate — this opens your browser to authorize the CLI:

```bash
elevenlabs auth login
```

> **Note**
>
> To play the audio through your speakers, you may be prompted to install [MPV](https://mpv.io/)
> and/or [ffmpeg](https://ffmpeg.org/).

#### Make your first request

#### SDK

Create a file with the following code. Name the file `example.py`, `example.mts`, `example.go`, `TtsQuickstart.java`, `example.rb` or `example.php`. For C#, replace the contents of `Program.cs`; for Rust, of `src/main.rs`.

```python
import os

from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs
from elevenlabs.play import play

load_dotenv()

elevenlabs = ElevenLabs(
    api_key=os.getenv("ELEVENLABS_API_KEY"),
)

audio = elevenlabs.text_to_speech.convert(
    text="The first move is what sets everything in motion.",
    voice_id="JBFqnCBsd6RMkjVDRZzb",  # "George" - browse voices at elevenlabs.io/app/voice-library
    model_id="eleven_v4",
    output_format="mp3_44100_128",
)

play(audio)
```

```typescript
import { ElevenLabsClient, play } from "@elevenlabs/elevenlabs-js";
import "dotenv/config";

const elevenlabs = new ElevenLabsClient();
const audio = await elevenlabs.textToSpeech.convert(
  "JBFqnCBsd6RMkjVDRZzb", // "George" - browse voices at elevenlabs.io/app/voice-library
  {
    text: "The first move is what sets everything in motion.",
    modelId: "eleven_v4",
    outputFormat: "mp3_44100_128",
  }
);

await play(audio);
```

```go
package main

import (
	"context"
	"io"
	"log"
	"os"

	elevenlabs "github.com/elevenlabs/elevenlabs-go"
	elevenlabsclient "github.com/elevenlabs/elevenlabs-go/client"
	"github.com/elevenlabs/elevenlabs-go/types"
)

func main() {
	// Reads the API key from the ELEVENLABS_API_KEY environment variable.
	client := elevenlabsclient.NewClient()

	audio, err := client.TextToSpeech.Convert(
		context.Background(),
		"JBFqnCBsd6RMkjVDRZzb", // "George" - browse voices at elevenlabs.io/app/voice-library
		&types.BodyTextToSpeechFull{
			Text:         "The first move is what sets everything in motion.",
			ModelId:      elevenlabs.String("eleven_v4"),
			OutputFormat: types.ConvertTextToSpeechRequestOutputFormatMp344100128.Ptr(),
		},
	)
	if err != nil {
		log.Fatal(err)
	}

	file, err := os.Create("output.mp3")
	if err != nil {
		log.Fatal(err)
	}
	defer file.Close()

	if _, err := io.Copy(file, audio); err != nil {
		log.Fatal(err)
	}
}
```

```java
import com.elevenlabs.api.ElevenlabsApiClient;
import com.elevenlabs.api.resources.texttospeech.requests.BodyTextToSpeechFull;
import com.elevenlabs.api.resources.texttospeech.types.ConvertTextToSpeechRequestOutputFormat;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

public class TtsQuickstart {

    public static void main(String[] args) throws Exception {
        // Reads the API key from the ELEVENLABS_API_KEY environment variable.
        ElevenlabsApiClient client = ElevenlabsApiClient.builder().build();

        // The returned InputStream owns the HTTP response: close it with try-with-resources.
        try (InputStream audio = client.textToSpeech()
                .convert(
                        "JBFqnCBsd6RMkjVDRZzb", // "George" - browse voices at elevenlabs.io/app/voice-library
                        BodyTextToSpeechFull.builder()
                                .text("The first move is what sets everything in motion.")
                                .modelId("eleven_v4")
                                .outputFormat(ConvertTextToSpeechRequestOutputFormat.MP_3_44100_128)
                                .build())) {
            Files.copy(audio, Paths.get("output.mp3"), StandardCopyOption.REPLACE_EXISTING);
        }
    }
}
```

```csharp
using ElevenLabs;

// Reads the API key from the ELEVENLABS_API_KEY environment variable.
var client = new ElevenLabsClient();

await using var audio = await client.TextToSpeech.ConvertAsync(
    "JBFqnCBsd6RMkjVDRZzb", // "George" - browse voices at elevenlabs.io/app/voice-library
    new ConvertTextToSpeechRequest
    {
        OutputFormat = ConvertTextToSpeechRequestOutputFormat.Mp344100128,
        Body = new BodyTextToSpeechFull
        {
            Text = "The first move is what sets everything in motion.",
            ModelId = "eleven_v4",
        },
    }
);

await using var file = File.Create("output.mp3");
await audio.CopyToAsync(file);
```

```ruby
require "elevenlabs"

# Reads the API key from the ELEVENLABS_API_KEY environment variable.
client = Elevenlabs::Client.new

audio = client.text_to_speech.convert(
  voice_id: "JBFqnCBsd6RMkjVDRZzb", # "George" - browse voices at elevenlabs.io/app/voice-library
  text: "The first move is what sets everything in motion.",
  model_id: "eleven_v4",
  output_format: "mp3_44100_128"
)

File.binwrite("output.mp3", audio.read)
```

```php
<?php

require __DIR__ . '/vendor/autoload.php';

use ElevenLabs\ElevenLabs;
use ElevenLabs\TextToSpeech\Requests\BodyTextToSpeechFull;

// Reads the API key from the ELEVENLABS_API_KEY environment variable.
$client = new ElevenLabs();

$audio = $client->textToSpeech->convert(
    'JBFqnCBsd6RMkjVDRZzb', // "George" - browse voices at elevenlabs.io/app/voice-library
    new BodyTextToSpeechFull([
        'text' => 'The first move is what sets everything in motion.',
        'modelId' => 'eleven_v4',
        'outputFormat' => 'mp3_44100_128',
    ]),
);

file_put_contents('output.mp3', $audio->getContents());
```

```rust
use elevenlabs_rust_sdk::prelude::*;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Reads the API key from the ELEVENLABS_API_KEY environment variable.
    let client = ApiClient::new(ClientConfig::default())?;

    let request = TextToSpeechConvertRequest::builder()
        .output_format(ConvertOutputFormatQueryParameter1::Mp3_44100_128)
        .body(
            BodyTextToSpeechFull::builder()
                .text("The first move is what sets everything in motion.")
                .model_id("eleven_v4")
                .build()?,
        )
        .build()?;

    let audio = client
        .text_to_speech
        // "George" - browse voices at elevenlabs.io/app/voice-library
        .convert("JBFqnCBsd6RMkjVDRZzb", &request, None)
        .await?;

    std::fs::write("output.mp3", audio.collect().await?)?;
    Ok(())
}
```

Then run it:

```python
python example.py
```

```typescript
npx tsx example.mts
```

```go
go run example.go
```

```java
// Run TtsQuickstart.main() from your IDE or build tool
```

```csharp
dotnet run
```

```ruby
ruby example.rb
```

```php
php example.php
```

```rust
cargo run
```

Python and TypeScript play the audio through your speakers. The other SDKs save it to `output.mp3`.

#### CLI

Generate speech and save it to an MP3 file:

```bash
elevenlabs text-to-speech convert \
  --voice-id JBFqnCBsd6RMkjVDRZzb \
  --model-id eleven_v4 \
  --text "The first move is what sets everything in motion." \
  --output-format mp3_44100_128 \
  --output audio.mp3
```

Open `audio.mp3` to hear the result.

## Next steps

#### [Stream audio](https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/streaming)

Reduce latency by streaming audio as it generates rather than waiting for the complete file

#### [Browse voices](https://elevenlabs.io/app/voice-library)

Explore 10,000+ voices and swap the example voice ID for one that fits your use case

#### [Clone a voice](https://elevenlabs.io/docs/eleven-api/guides/how-to/voices/instant-voice-cloning)

Create a custom voice from a short audio recording
