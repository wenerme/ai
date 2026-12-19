# Realtime transcription

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Use realtime transcription when your application needs text from a microphone, call, or other live audio stream without a spoken assistant response. The recommended model returns transcript deltas as speech arrives and a final transcript when your application commits each audio turn.

Start with [`gpt-live-transcribe`](https://developers.openai.com/api/docs/models/gpt-live-transcribe). Use [file transcription](https://developers.openai.com/api/docs/guides/speech-to-text.md) if your audio is already recorded, or see the [Transcription overview](https://developers.openai.com/api/docs/guides/transcription.md) to compare the workflows.

## Create a transcription session

For server-side WebSocket transcription with a standard API key, connect to `wss://api.openai.com/v1/realtime?intent=transcription`. Use the authentication header shown in the [WebSocket guide](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=realtime), but omit `model` from the URL. That guide's model-based URL creates a conversation session and doesn't accept the transcription update below.

After the connection opens, send `session.update` with `type: "transcription"` and select `gpt-live-transcribe` in the session configuration. For browser audio, see [WebRTC](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=realtime).

```json
{
  "type": "session.update",
  "session": {
    "type": "transcription",
    "audio": {
      "input": {
        "format": {
          "type": "audio/pcm",
          "rate": 24000
        },
        "transcription": {
          "model": "gpt-live-transcribe"
        },
        "turn_detection": null
      }
    }
  }
}
```


This example uses 24 kHz PCM audio. In `gpt-live-transcribe` transcription sessions, omit `audio.input.turn_detection` or set it to `null`. The model doesn't support `server_vad` or `semantic_vad`. For the full session configuration, see the [transcription session settings](https://developers.openai.com/api/reference/resources/realtime/client-events#%28resource%29%20realtime%20%3E%20%28model%29%20realtime_transcription_session_create_request%20%3E%20%28schema%29).



### Create a client secret for browser transcription



Create a short-lived client secret in an authenticated request handler on your server. Keep `OPENAI_API_KEY` on the server. Wherever the example uses `hashed-user-id`, substitute a stable hash of the requesting user's ID.

```typescript
const r = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    "Content-Type": "application/json",
    "OpenAI-Safety-Identifier": "hashed-user-id",
  },
  body: JSON.stringify({
    session: {
      type: "transcription",
      audio: { input: { transcription: { model: "gpt-live-transcribe" } } },
    },
  }),
});
const data = await r.json();
```

```python
import json
import time

from openai import OpenAI


def validate_credential(payload: dict) -> None:
    session = payload.get("session", {})
    model = (
        session.get("audio", {}).get("input", {}).get("transcription", {}).get("model")
    )
    if (
        not isinstance(payload.get("value"), str)
        or not payload["value"].strip()
        or not isinstance(payload.get("expires_at"), int)
        or payload["expires_at"] <= time.time()
        or session.get("type") != "transcription"
        or model != "gpt-live-transcribe"
    ):
        raise ValueError("Invalid transcription client credential")


def main() -> None:
    # Keep OPENAI_API_KEY on the server. Deliver this output only to the
    # authenticated requesting client; never record it in application logs.
    with OpenAI(timeout=30.0, max_retries=0) as client:
        secret = client.realtime.client_secrets.create(
            session={
                "type": "transcription",
                "audio": {"input": {"transcription": {"model": "gpt-live-transcribe"}}},
            },
            extra_headers={"OpenAI-Safety-Identifier": "hashed-user-id"},
        )
        payload = secret.model_dump(mode="json", exclude_unset=True)
        validate_credential(payload)
        print(json.dumps(payload))


if __name__ == "__main__":
    main()
```

```go
ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
defer cancel()

client := openai.NewClient()
secret, err := client.Realtime.ClientSecrets.New(ctx, realtime.ClientSecretNewParams{
	Session: realtime.ClientSecretNewParamsSessionUnion{
		OfTranscription: &realtime.RealtimeTranscriptionSessionCreateRequestParam{
			Audio: realtime.RealtimeTranscriptionSessionAudioParam{
				Input: realtime.RealtimeTranscriptionSessionAudioInputParam{
					Transcription: realtime.AudioTranscriptionParam{
						Model: "gpt-live-transcribe",
					},
				},
			},
		},
	},
}, option.WithHeader("OpenAI-Safety-Identifier", "hashed-user-id"))
if err != nil {
	log.Fatal(err)
}
// Return this short-lived credential only to your authenticated browser client.
var output bytes.Buffer
if err := json.Compact(&output, []byte(secret.RawJSON())); err != nil {
	log.Fatal(err)
}
fmt.Println(output.String())
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.ObjectMappers;
import com.openai.models.realtime.*;
import com.openai.models.realtime.clientsecrets.ClientSecretCreateParams;



var client = OpenAIOkHttpClient.fromEnv();
try {
  var secret =
      client
          .realtime()
          .clientSecrets()
          .create(
              ClientSecretCreateParams.builder()
                  .putAdditionalHeader("OpenAI-Safety-Identifier", "hashed-user-id")
                  .session(
                      RealtimeTranscriptionSessionCreateRequest.builder()
                          .audio(
                              RealtimeTranscriptionSessionAudio.builder()
                                  .input(
                                      RealtimeTranscriptionSessionAudioInput.builder()
                                          .transcription(
                                              AudioTranscription.builder()
                                                  .model("gpt-live-transcribe")
                                                  .build())
                                          .build())
                                  .build())
                          .build())
                  .build());
  // Return this ephemeral credential only to the authenticated requesting client.
  System.out.println(ObjectMappers.jsonMapper().writeValueAsString(secret));
} finally {
  client.close();
}
```

```csharp
using System.ClientModel;
using System.ClientModel.Primitives;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using OpenAI.Realtime;
#pragma warning disable OPENAI002

namespace OpenAI.Docs.Examples.RealtimeWebrtcTranscription;

// In your existing authenticated ASP.NET Core application:
// app.MapPost("/session", (Func<HttpContext, Task<IResult>>)
//     WebrtcSessionTokenTranscription.HandleAsync).RequireAuthorization();
internal static class WebrtcSessionTokenTranscription
{
    // This local preview rejects anonymous callers; use your application's
    // authentication middleware when mapping HandleAsync in the real host.
    internal static async Task RunAsync()
    {
        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:3000");
        await using WebApplication app = builder.Build();
        app.MapPost("/session", (Func<HttpContext, Task<IResult>>)HandleAsync);
        await app.RunAsync();
    }

    internal static async Task<IResult> HandleAsync(HttpContext context)
    {
        context.Response.Headers.CacheControl = "no-store";
        if (context.User.Identity?.IsAuthenticated != true)
        {
            return Results.Unauthorized();
        }
        Claim? subject = context.User.FindFirst(ClaimTypes.NameIdentifier)
            ?? context.User.FindFirst("sub");
        if (subject is null || string.IsNullOrWhiteSpace(subject.Value))
        {
            return Results.Unauthorized();
        }
        string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")
            ?? throw new InvalidOperationException("Set OPENAI_API_KEY on the server.");
        using HttpClient http = new();
        string safetyIdentifier = Convert.ToHexString(SHA256.HashData(
            Encoding.UTF8.GetBytes(JsonSerializer.Serialize(new
            {
                issuer = subject.Issuer,
                subject = subject.Value,
            })))).ToLowerInvariant();
        http.DefaultRequestHeaders.Add("OpenAI-Safety-Identifier", safetyIdentifier);
        RealtimeClient client = new(new ApiKeyCredential(key), new RealtimeClientOptions
        {
            Transport = new HttpClientPipelineTransport(http)
        });
        using CancellationTokenSource timeout =
            CancellationTokenSource.CreateLinkedTokenSource(context.RequestAborted);
        timeout.CancelAfter(TimeSpan.FromSeconds(30));
        ClientResult<CreateClientSecretResult> result = await client.CreateRealtimeClientSecretAsync(
            new CreateClientSecretOptions
            {
                SessionOptions = new RealtimeTranscriptionSessionOptions
                {
                    AudioOptions = new RealtimeTranscriptionSessionAudioOptions
                    {
                        InputAudioOptions = new RealtimeTranscriptionSessionInputAudioOptions
                        {
                            AudioTranscriptionOptions = new RealtimeAudioTranscriptionOptions
                            {
                                Model = "gpt-live-transcribe"
                            }
                        }
                    }
                }
            }, timeout.Token);
        // Preserve the entire returned JSON, including fields added by the API.
        string json = result.GetRawResponse().Content.ToString();
        ValidateCredential(json);
        return Results.Content(json, "application/json");
    }

    private static void ValidateCredential(string json)
    {
        using JsonDocument document = JsonDocument.Parse(json);
        JsonElement root = document.RootElement;
        if (!root.TryGetProperty("value", out JsonElement value)
            || value.ValueKind != JsonValueKind.String
            || string.IsNullOrWhiteSpace(value.GetString())
            || !root.TryGetProperty("expires_at", out JsonElement expiry)
            || !expiry.TryGetInt64(out long expiresAt)
            || expiresAt <= DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            || !root.TryGetProperty("session", out JsonElement session)
            || !session.TryGetProperty("type", out JsonElement type)
            || type.GetString() != "transcription"
            || !session.TryGetProperty("audio", out JsonElement audio)
            || !audio.TryGetProperty("input", out JsonElement input)
            || !input.TryGetProperty("transcription", out JsonElement transcription)
            || !transcription.TryGetProperty("model", out JsonElement model)
            || model.GetString() != "gpt-live-transcribe")
        {
            throw new InvalidOperationException("Invalid transcription client credential.");
        }
    }
}
#pragma warning restore OPENAI002
```

```ruby
require "net/http"
require "json"

uri = URI("https://api.openai.com/v1/realtime/client_secrets")
request = Net::HTTP::Post.new(uri)
request["Authorization"] = "Bearer #{ENV.fetch("OPENAI_API_KEY")}"
request["Content-Type"] = "application/json"
request["OpenAI-Safety-Identifier"] = "hashed-user-id"
request.body = JSON.generate(
  session: {
    type: "transcription",
    audio: { input: { transcription: { model: "gpt-live-transcribe" } } }
  }
)
response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true, open_timeout: 10, read_timeout: 30) do |http|
  http.request(request)
end
response.value
session = JSON.parse(response.body)
# Return the ephemeral secret only to the authenticated client that requested it.
puts(JSON.generate(session))
```


Set the `Cache-Control: no-store` header on the response. Send the JSON only to the authenticated user. Remove any code that prints or logs the secret. In the browser, use `value` from the JSON response as the bearer token when [connecting over WebRTC](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=realtime).





## Stream audio

Send audio chunks with `input_audio_buffer.append`:

```typescript
ws.send(
  JSON.stringify({
    type: "input_audio_buffer.append",
    audio: base64Pcm16,
  })
);
```


Send `input_audio_buffer.commit` at the end of each audio turn to receive the final transcript:

```typescript
ws.send(
  JSON.stringify({
    type: "input_audio_buffer.commit",
  })
);
```


Use client-side VAD to detect the end of speech, then send `input_audio_buffer.commit`.

## Handle transcript events

Listen for incremental transcript deltas and completion events:

```typescript
ws.on("message", (data) => {
  const event = JSON.parse(data);

  if (event.type === "conversation.item.input_audio_transcription.delta") {
    process.stdout.write(event.delta);
  }

  if (event.type === "conversation.item.input_audio_transcription.completed") {
    console.log("\nFinal transcript:", event.transcript);
  }
});
```


A delta event contains newly available transcript text:

```json
{
  "type": "conversation.item.input_audio_transcription.delta",
  "item_id": "item_003",
  "content_index": 0,
  "delta": "Hello,"
}
```


A completion event contains the final transcript for the committed item:

```json
{
  "type": "conversation.item.input_audio_transcription.completed",
  "item_id": "item_003",
  "content_index": 0,
  "transcript": "Hello, how are you?"
}
```


Ordering between completion events from different speech turns isn't guaranteed. Use `item_id` to match transcription events to committed input items.

After configuring a transcription session, use this function to send mono PCM16 audio at 24 kHz, commit the turn, and match the final transcript to the committed item:

```typescript
// Use a transcription session configured for 24 kHz mono PCM16 and manual commits.
function transcribeTurn(
  connection: OpenAIRealtimeWS,
  audio: Buffer
): Promise<string> {
  if (!audio.length || audio.length % 2)
    throw new Error("Expected nonempty PCM16 audio");
  return new Promise((resolve, reject) => {
    let itemID: string | undefined;
    const completed = new Map<string, string>();
    const pendingDeltas = new Map<string, string[]>();
    const failed = new Set<string>();
    const timer = setTimeout(
      () => finish(new Error("Transcription timed out")),
      120000
    );
    function finish(error?: Error, transcript?: string) {
      clearTimeout(timer);
      connection.off("event", onEvent);
      connection.off("error", onError);
      connection.socket.off("close", onClose);
      if (error) reject(error);
      else resolve(transcript!);
    }
    const onError = (error: Error) => finish(error);
    const onClose = () =>
      finish(new Error("Connection closed before transcription"));
    const onEvent = (event: RealtimeServerEvent) => {
      if (event.type === "conversation.item.input_audio_transcription.delta") {
        const delta = event.delta ?? "";
        if (!itemID) {
          const deltas = pendingDeltas.get(event.item_id) ?? [];
          deltas.push(delta);
          pendingDeltas.set(event.item_id, deltas);
        } else if (event.item_id === itemID) {
          console.error(`Partial transcript (${event.item_id}): ${delta}`);
        }
      }
      if (event.type === "input_audio_buffer.committed") {
        itemID = event.item_id;
        for (const delta of pendingDeltas.get(itemID) ?? [])
          console.error(`Partial transcript (${itemID}): ${delta}`);
        pendingDeltas.clear();
      }
      if (
        event.type === "conversation.item.input_audio_transcription.completed"
      )
        completed.set(event.item_id, event.transcript);
      if (event.type === "conversation.item.input_audio_transcription.failed")
        failed.add(event.item_id);
      if (itemID && failed.has(itemID))
        finish(new Error("Transcription failed"));
      else if (itemID && completed.has(itemID))
        finish(undefined, completed.get(itemID));
    };
    connection.on("event", onEvent);
    connection.on("error", onError);
    connection.socket.on("close", onClose);
    for (let start = 0; start < audio.length; start += 9600) {
      connection.send({
        type: "input_audio_buffer.append",
        audio: audio.subarray(start, start + 9600).toString("base64"),
      });
    }
    connection.send({ type: "input_audio_buffer.commit" });
  });
}
```

```python
import asyncio
import base64
import sys
from pathlib import Path

from openai import AsyncOpenAI
from openai.resources.realtime.realtime import AsyncRealtimeConnection


async def receive(connection: AsyncRealtimeConnection):
    event = await connection.recv()
    if event.type == "error":
        raise RuntimeError(f"Realtime error: {event.error}")
    return event


async def wait_for(connection: AsyncRealtimeConnection, event_type: str):
    while True:
        event = await receive(connection)
        if event.type == event_type:
            return event


async def transcribe_turn(connection: AsyncRealtimeConnection, audio: bytes) -> str:
    if not audio or len(audio) % 2:
        raise ValueError("Expected nonempty 24 kHz mono little-endian PCM16 audio")
    # One manual turn per fresh session. Buffer results until its commit identifies it.
    item_id = None
    completed = {}
    failed = {}
    partials = {}
    async with asyncio.timeout(120):
        for start in range(0, len(audio), 9600):
            await connection.input_audio_buffer.append(
                audio=base64.b64encode(audio[start : start + 9600]).decode("ascii")
            )
        await connection.input_audio_buffer.commit()
        while True:
            event = await receive(connection)
            if (
                event.type
                in (
                    "conversation.item.input_audio_transcription.delta",
                    "conversation.item.input_audio_transcription.completed",
                    "conversation.item.input_audio_transcription.failed",
                )
                and event.content_index != 0
            ):
                raise RuntimeError("Unexpected transcription content part")
            if event.type == "input_audio_buffer.committed":
                if item_id is not None or not event.item_id:
                    raise RuntimeError("Unexpected audio commit acknowledgment")
                item_id = event.item_id
                for delta in partials.pop(item_id, []):
                    print(f"Partial transcript ({item_id}): {delta}", file=sys.stderr)
            elif event.type == "conversation.item.input_audio_transcription.delta":
                if event.item_id == item_id:
                    print(
                        f"Partial transcript ({item_id}): {event.delta}",
                        file=sys.stderr,
                    )
                else:
                    partials.setdefault(event.item_id, []).append(event.delta)
            elif event.type == "conversation.item.input_audio_transcription.completed":
                completed[event.item_id] = event.transcript
            elif event.type == "conversation.item.input_audio_transcription.failed":
                failed[event.item_id] = event.error
            if item_id in failed:
                raise RuntimeError(f"Transcription failed: {failed[item_id]}")
            if item_id in completed:
                transcript = completed[item_id]
                if not isinstance(transcript, str) or not transcript.strip():
                    raise RuntimeError("Transcription completed without text")
                return transcript


async def main() -> None:
    # Raw 24 kHz mono little-endian PCM16, without a WAV header.
    audio = Path("speech.pcm").read_bytes()
    async with AsyncOpenAI() as client:
        async with client.realtime.connect(
            extra_query={"intent": "transcription"}
        ) as connection:
            async with asyncio.timeout(120):
                await wait_for(connection, "session.created")
                await connection.session.update(
                    session={
                        "type": "transcription",
                        "audio": {
                            "input": {
                                "format": {"type": "audio/pcm", "rate": 24000},
                                "transcription": {"model": "gpt-live-transcribe"},
                                "turn_detection": None,
                            }
                        },
                    }
                )
                await wait_for(connection, "session.updated")
                print("Final transcript:", await transcribe_turn(connection, audio))


if __name__ == "__main__":
    asyncio.run(main())
```

```go
func transcribeTurn(ctx context.Context, conn *realtime.RealtimeConnection, audio []byte) error {
	for start := 0; start < len(audio); start += 9600 {
		end := min(start+9600, len(audio))
		if err := conn.Send(ctx, realtime.RealtimeClientEventParamOfInputAudioBufferAppend(base64.StdEncoding.EncodeToString(audio[start:end]))); err != nil {
			return err
		}
	}
	if err := conn.Send(ctx, realtime.RealtimeClientEventUnionParam{
		OfInputAudioBufferCommit: &realtime.InputAudioBufferCommitEventParam{},
	}); err != nil {
		return err
	}
	// Match the final transcript to the committed item, not event arrival order.
	var itemID string
	pendingDeltas := make(map[string][]string)
	for {
		event, err := conn.Recv(ctx)
		if err != nil {
			return err
		}
		switch event.Type {
		case "input_audio_buffer.committed":
			itemID = event.OfInputAudioBufferCommittedEvent.ItemID
			for _, delta := range pendingDeltas[itemID] {
				fmt.Fprintf(os.Stderr, "Partial transcript (%s): %s\n", itemID, delta)
			}
			clear(pendingDeltas)
		case "conversation.item.input_audio_transcription.delta":
			delta := event.OfConversationItemInputAudioTranscriptionDeltaEvent
			if itemID == "" {
				pendingDeltas[delta.ItemID] = append(pendingDeltas[delta.ItemID], delta.Delta)
			} else if delta.ItemID == itemID {
				fmt.Fprintf(os.Stderr, "Partial transcript (%s): %s\n", delta.ItemID, delta.Delta)
			}
		case "conversation.item.input_audio_transcription.completed":
			completed := event.OfConversationItemInputAudioTranscriptionCompletedEvent
			if itemID == "" || completed.ItemID != itemID {
				continue
			}
			fmt.Println("Final transcript:", completed.Transcript)
			return nil
		case "conversation.item.input_audio_transcription.failed":
			if itemID != "" && event.OfConversationItemInputAudioTranscriptionFailedEvent.ItemID == itemID {
				return fmt.Errorf("transcription failed")
			}
		case "error":
			return fmt.Errorf("Realtime API error: %s", event.OfRealtimeErrorEvent.Error.Message)
		}
	}
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.nio.file.*;
import java.util.Base64;

var http = OkHttpClient.builder().build();
var options =
    ClientOptions.builder()
        .fromEnv()
        .httpClient(http)
        .putHeader("OpenAI-Safety-Identifier", "hashed-user-id")
        .build();
try (http;
    var connection =
        RealtimeConnection.connect(
            options, RealtimeWebSocketOptions.builder().transcription().build())) {
  send(
      connection,
      RealtimeClientEvent.ofSessionUpdate(
          SessionUpdateEvent.builder()
              .session(
                  RealtimeTranscriptionSessionCreateRequest.builder()
                      .audio(
                          RealtimeTranscriptionSessionAudio.builder()
                              .input(
                                  RealtimeTranscriptionSessionAudioInput.builder()
                                      .format(
                                          RealtimeAudioFormats.AudioPcm.builder()
                                              .type(
                                                  RealtimeAudioFormats.AudioPcm.Type.AUDIO_PCM)
                                              .rate(RealtimeAudioFormats.AudioPcm.Rate._24000)
                                              .build())
                                      .turnDetection(com.openai.core.JsonValue.from(null))
                                      .transcription(
                                          AudioTranscription.builder()
                                              .model("gpt-live-transcribe")
                                              .build())
                                      .build())
                              .build())
                      .build())
              .build()));
  while (true) {
    var event = connection.receive();
    if (event.error().isPresent())
      throw new IllegalStateException(event.error().orElseThrow().toString());
    if (event.sessionUpdated().isPresent()) break;
  }
  byte[] audio = Files.readAllBytes(Path.of("speech.pcm"));
  if (audio.length == 0 || audio.length % 2 != 0)
    throw new IllegalArgumentException("Expected mono PCM16 at 24 kHz");
  for (int start = 0; start < audio.length; start += 9600) {
    var chunk =
        java.util.Arrays.copyOfRange(audio, start, Math.min(start + 9600, audio.length));
    send(
        connection,
        RealtimeClientEvent.ofInputAudioBufferAppend(
            InputAudioBufferAppendEvent.builder()
                .audio(Base64.getEncoder().encodeToString(chunk))
                .build()));
  }
  send(
      connection,
      RealtimeClientEvent.ofInputAudioBufferCommit(
          InputAudioBufferCommitEvent.builder().build()));
  String itemId = null;
  var pendingDeltas = new java.util.ArrayList<RealtimeServerEvent>();
  while (true) {
    var event = connection.receive();
    if (event.error().isPresent())
      throw new IllegalStateException(event.error().orElseThrow().toString());
    if (event.inputAudioBufferCommitted().isPresent()) {
      itemId = event.inputAudioBufferCommitted().orElseThrow().itemId();
      for (var pending : pendingDeltas) {
        var delta = pending.conversationItemInputAudioTranscriptionDelta().orElseThrow();
        if (delta.itemId().equals(itemId))
          System.err.println(
              "Partial transcript (" + delta.itemId() + "): " + delta.delta().orElse(""));
      }
      pendingDeltas.clear();
    }
    if (event.conversationItemInputAudioTranscriptionDelta().isPresent()) {
      var delta = event.conversationItemInputAudioTranscriptionDelta().orElseThrow();
      if (itemId == null) pendingDeltas.add(event);
      else if (delta.itemId().equals(itemId))
        System.err.println(
            "Partial transcript (" + delta.itemId() + "): " + delta.delta().orElse(""));
    }
    if (event.conversationItemInputAudioTranscriptionCompleted().isPresent()) {
      var completed = event.conversationItemInputAudioTranscriptionCompleted().orElseThrow();
      if (completed.itemId().equals(itemId)) {
        System.out.println("Final transcript: " + completed.transcript());
        break;
      }
    }
    if (event.conversationItemInputAudioTranscriptionFailed().isPresent()
        && event
            .conversationItemInputAudioTranscriptionFailed()
            .orElseThrow()
            .itemId()
            .equals(itemId)) throw new IllegalStateException("Transcription failed");
  }
}

static void send(RealtimeConnection connection, RealtimeClientEvent event) throws Exception {
  long deadline = System.nanoTime() + java.util.concurrent.TimeUnit.SECONDS.toNanos(10);
  while (true) {
    try {
      connection.send(event);
      return;
    } catch (com.openai.core.http.WebSocketWriteNotAttempted.Busy busy) {
      if (System.nanoTime() >= deadline) throw busy;
      Thread.sleep(10);
    }
  }
}
```

```csharp
using OpenAI.Realtime;
#pragma warning disable OPENAI002

RealtimeTranscriptionSessionInputAudioOptions input = new()
{
    AudioFormat = new RealtimePcmAudioFormat(),
    AudioTranscriptionOptions = new() { Model = "gpt-live-transcribe" }
};
input.DisableTurnDetection();
await session.SendCommandAsync(new RealtimeClientCommandSessionUpdate(new RealtimeTranscriptionSessionOptions
{
    AudioOptions = new() { InputAudioOptions = input }
}), timeout.Token);
byte[] audio = await File.ReadAllBytesAsync("speech.pcm", timeout.Token);
for (int offset = 0; offset < audio.Length; offset += 9600)
{
    BinaryData chunk = BinaryData.FromBytes(audio.AsMemory(offset, Math.Min(9600, audio.Length - offset)));
    await session.SendCommandAsync(new RealtimeClientCommandInputAudioBufferAppend(chunk), timeout.Token);
}
await session.SendCommandAsync(new RealtimeClientCommandInputAudioBufferCommit(), timeout.Token);
string? itemId = null;
await foreach (RealtimeServerUpdate update in session.ReceiveUpdatesAsync(timeout.Token))
{
    if (update is RealtimeServerUpdateError error)
        throw new InvalidOperationException(error.Error.Message);
    if (update is RealtimeServerUpdateInputAudioBufferCommitted committed)
        itemId = committed.ItemId;
    if (update is RealtimeServerUpdateConversationItemInputAudioTranscriptionDelta delta)
        Console.Error.WriteLine($"Partial transcript ({delta.ItemId}): {delta.Delta}");
    if (update is RealtimeServerUpdateConversationItemInputAudioTranscriptionFailed failed && failed.ItemId == itemId)
        throw new InvalidOperationException(failed.Error.Message);
    if (update is RealtimeServerUpdateConversationItemInputAudioTranscriptionCompleted transcript && transcript.ItemId == itemId)
    {
        Console.WriteLine($"Final transcript: {transcript.Transcript}");
        return;
    }
}
throw new InvalidOperationException("Session ended before the committed audio was transcribed.");
```

```ruby
require "openai"
require "base64"

client = OpenAI::Client.new
client.realtime.connect_transcription do |connection|
  connection.session.update(
    type: :transcription,
    audio: {
      input: {
        format: {
          type: "audio/pcm",
          rate: 24000
        },
        transcription: { model: "gpt-live-transcribe" },

        turn_detection: nil
      }
    }
  )
  updated = connection.find do |event|
    raise event.error.message if event.is_a?(OpenAI::Realtime::RealtimeErrorEvent)

    event.is_a?(OpenAI::Realtime::SessionUpdatedEvent)
  end
  raise "Connection closed before transcription configuration" unless updated

  # speech.pcm contains mono PCM16 audio sampled at 24 kHz.
  raise "Expected nonempty PCM16 audio" unless File.size("speech.pcm").positive? && File.size("speech.pcm").even?

  File.open("speech.pcm", "rb") do |input|
    while (chunk = input.read(9600))
      connection.input_audio_buffer.append(audio: Base64.strict_encode64(chunk))
    end
  end
  connection.input_audio_buffer.commit
  state = {}
  pending_deltas = []
  completed = connection.find do |event|
    case event
    when OpenAI::Realtime::InputAudioBufferCommittedEvent
      state[:item_id] = event.item_id
      pending_deltas.each do |delta|
        warn "Partial transcript (#{delta.item_id}): #{delta.delta}" if delta.item_id == state[:item_id]
      end
      pending_deltas.clear
    when OpenAI::Realtime::ConversationItemInputAudioTranscriptionDeltaEvent
      if state[:item_id].nil?
        pending_deltas << event
      elsif event.item_id == state[:item_id]
        warn "Partial transcript (#{event.item_id}): #{event.delta}"
      end
    when OpenAI::Realtime::ConversationItemInputAudioTranscriptionCompletedEvent
      if state[:item_id] && event.item_id == state[:item_id]
        puts "Final transcript: #{event.transcript}"
        next true
      end
    when OpenAI::Realtime::ConversationItemInputAudioTranscriptionFailedEvent
      raise "Transcription failed" if state[:item_id] && event.item_id == state[:item_id]
    when OpenAI::Realtime::RealtimeErrorEvent
      raise event.error.message
    end
    false
  end
  raise "Connection closed before the committed item's final transcript" unless completed
end
```


## Add transcription context

Add context when the audio contains specialized vocabulary or more than one expected language. Send another `session.update` event to change the transcription configuration during an existing session.

```json
{
  "type": "session.update",
  "session": {
    "type": "transcription",
    "audio": {
      "input": {
        "format": {
          "type": "audio/pcm",
          "rate": 24000
        },
        "transcription": {
          "model": "gpt-live-transcribe",
          "prompt": "A customer support call about a premium plan and account AC-42.",
          "keywords": ["premium plan", "AC-42", "billing"],
          "languages": ["en", "fr"],
          "delay": "low"
        },
        "turn_detection": null
      }
    }
  }
}
```


- Use `prompt` to describe the recording or its setting.
- Use `keywords` for product names, acronyms, and other literal terms that may appear in the audio.
- Use `languages` for expected input languages.

Supported language-code formats include:

- ISO 639-1 codes, such as `en`, `es`, and `fr`.
- Selected ISO 639-3 codes, such as `eng`, `spa`, `yue`, and `cmn`.
- Regional `zh` locale codes, such as `zh-cn`, `zh-tw`, and `zh-hk`.

The Realtime API rejects unsupported or incorrectly formatted language codes.

Keywords are hints, not required output. Keep each keyword on one line and don't include `<`, `>`, a carriage return, or a line feed. The Realtime API rejects the session update if a keyword contains one of these characters or `prompt` exceeds the model's length limit.

`gpt-live-transcribe` uses `languages` instead of the singular `language` field. Don't send both.

## Transcribe a committed turn

Use `gpt-transcribe` in a Realtime session only when you specifically need transcription to begin after a committed audio turn or need detected-language output. This specialized workflow requires a WebSocket connection.

When `gpt-transcribe` performs input transcription in a Realtime API session or runs in a dedicated transcription session, it automatically uses earlier transcribed turns as context.

```json
{
  "type": "session.update",
  "session": {
    "type": "transcription",
    "audio": {
      "input": {
        "format": {
          "type": "audio/pcm",
          "rate": 24000
        },
        "transcription": {
          "model": "gpt-transcribe"
        },
        "turn_detection": null
      }
    }
  }
}
```


Append audio and send `input_audio_buffer.commit`. The model can then emit transcript deltas before the final completion event. Its completion event also includes detected languages:

```json
{
  "type": "conversation.item.input_audio_transcription.completed",
  "item_id": "item_003",
  "content_index": 0,
  "transcript": "Bonjour, pouvez-vous m'entendre ?",
  "languages": [{ "code": "fr" }]
}
```


When `gpt-transcribe` can't make a reliable language prediction, `languages` is an empty array. `gpt-live-transcribe` doesn't return detected-language predictions.



### Record microphone audio and commit the turn



Record mono PCM16 audio at 24 kHz. Keep the WebSocket open after stopping the microphone so you can commit the turn and receive the final transcript.

- For functions that take `transcriptionModel`, pass `"gpt-transcribe"`. Use Linux with FFmpeg and a default ALSA microphone. For C#, also install `setsid` from util-linux. Press <kbd>Ctrl</kbd>+<kbd>&nbsp;C&nbsp;</kbd> to stop recording and commit the turn.
- For TypeScript, Go, and Ruby, pass an open transcription connection to the recording function. Use FFmpeg with ALSA for TypeScript or PortAudio for Go and Ruby. After recording, send `input_audio_buffer.commit`.
- For Python, import `asyncio`, `base64`, `json`, `logging`, `websockets`, and `sounddevice as sd`. Set `SAMPLE_RATE = 24000` and `CHUNK_SIZE = 2400`. Run the loop in an async function with the configured WebSocket as `ws`. Break out of the loop at the end of the turn and send `input_audio_buffer.commit`.

```typescript
import { spawn } from "node:child_process";

// Linux example: FFmpeg reads the default ALSA microphone as mono PCM16.
// Press Ctrl+C to stop recording and wait for the final transcript.
async function recordMicrophone(connection: OpenAIRealtimeWS): Promise<void> {
  const recorder = spawn(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-analyzeduration",
      "0",
      "-probesize",
      "32",
      "-f",
      "alsa",
      "-channels",
      "1",
      "-sample_rate",
      "24000",
      "-i",
      "default",
      "-af",
      "asetnsamples=n=2400:p=1",
      "-f",
      "s16le",
      "-flush_packets",
      "1",
      "pipe:1",
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );
  let stopped = false;
  let failure: Error | undefined;
  let diagnostics = "";
  recorder.stderr.on("data", (data: Buffer) => {
    diagnostics = (diagnostics + data.toString()).slice(-4096);
  });
  const closed = new Promise<number | null>((resolve, reject) => {
    recorder.once("error", reject);
    recorder.once("close", resolve);
  });
  // Observe rejection immediately, including when spawning the recorder fails.
  void closed.catch(() => {});
  const stop = () => {
    stopped = true;
    recorder.kill("SIGINT");
  };
  const onError = (error: Error) => {
    failure = error;
    recorder.kill("SIGKILL");
  };
  const onClose = () =>
    onError(new Error("Connection closed during microphone capture"));
  process.on("SIGINT", stop);
  connection.on("error", onError);
  connection.socket.on("close", onClose);
  let pending = Buffer.alloc(0);
  try {
    for await (const data of recorder.stdout) {
      pending = Buffer.concat([pending, data]);
      while (pending.length >= 4800) {
        connection.send({
          type: "input_audio_buffer.append",
          audio: pending.subarray(0, 4800).toString("base64"),
        });
        pending = pending.subarray(4800);
      }
      if (failure) throw failure;
    }
    const code = await closed;
    if (failure) throw failure;
    if (!stopped || (code !== 0 && code !== 255))
      throw new Error(`Microphone capture failed: ${diagnostics}`);
    if (pending.length % 2) throw new Error("Incomplete PCM16 sample");
    if (pending.length)
      connection.send({
        type: "input_audio_buffer.append",
        audio: pending.toString("base64"),
      });
  } finally {
    process.off("SIGINT", stop);
    connection.off("error", onError);
    connection.socket.off("close", onClose);
    recorder.kill("SIGKILL");
    await closed.catch(() => {});
  }
}
```

```python
with sd.InputStream(
    samplerate=SAMPLE_RATE, channels=1, dtype="int16", blocksize=CHUNK_SIZE
) as stream:
    while True:
        # Read a chunk from the microphone in a non-blocking way.
        audio_chunk, overflowed = await asyncio.to_thread(stream.read, CHUNK_SIZE)
        if overflowed:
            print("Audio overflow occurred!")
        audio_bytes = audio_chunk.tobytes()
        audio_append_event = {
            "type": "input_audio_buffer.append",
            "audio": base64.b64encode(audio_bytes).decode("utf-8"),
        }
        try:
            await ws.send(json.dumps(audio_append_event))
        except websockets.ConnectionClosed:
            logging.info("WebSocket closed gracefully.")
            break
        await asyncio.sleep(0)
```

```go
func recordMicrophone(ctx context.Context, connection *realtime.RealtimeConnection) (result error) {
	// Ctrl+C stops capture; keep the WebSocket alive to receive the transcript.
	capture, stop := signal.NotifyContext(ctx, os.Interrupt)
	defer stop()
	if err := portaudio.Initialize(); err != nil {
		return err
	}
	defer func() { result = errors.Join(result, portaudio.Terminate()) }()
	samples := make([]int16, 2400)
	stream, err := portaudio.OpenDefaultStream(1, 0, 24000, len(samples), samples)
	if err != nil {
		return err
	}
	defer func() { result = errors.Join(result, stream.Close()) }()
	if err := stream.Start(); err != nil {
		return err
	}
	defer func() { result = errors.Join(result, stream.Stop()) }()
	pcm := make([]byte, len(samples)*2)
	for capture.Err() == nil {
		// Read 100 ms of mono PCM16. Treat input overflow as lost audio, not success.
		if err := stream.Read(); err != nil {
			return err
		}
		for i, sample := range samples {
			binary.LittleEndian.PutUint16(pcm[2*i:], uint16(sample))
		}
		send, cancel := context.WithTimeout(ctx, 30*time.Second)
		err := connection.Send(send, realtime.RealtimeClientEventParamOfInputAudioBufferAppend(base64.StdEncoding.EncodeToString(pcm)))
		cancel()
		if err != nil {
			return err
		}
	}
	return ctx.Err()
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.RealtimeConnection;
import com.openai.helpers.RealtimeWebSocketOptions;
import com.openai.models.realtime.*;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;
import sun.misc.Signal;
import sun.misc.SignalHandler;

public final class RealtimeRealtimeTranscriptionMicrophoneExample {

  public static void transcribeMicrophone(String transcriptionModel) throws Exception {
    var http = OkHttpClient.builder().build();
    var options = ClientOptions.builder().fromEnv().httpClient(http).build();
    try (http;
        var connection =
            RealtimeConnection.connect(
                options, RealtimeWebSocketOptions.builder().transcription().build())) {
      receiveUntil(connection, "session.created", 30);
      send(
          connection,
          RealtimeClientEvent.ofSessionUpdate(
              SessionUpdateEvent.builder()
                  .session(
                      RealtimeTranscriptionSessionCreateRequest.builder()
                          .audio(
                              RealtimeTranscriptionSessionAudio.builder()
                                  .input(
                                      RealtimeTranscriptionSessionAudioInput.builder()
                                          .format(
                                              RealtimeAudioFormats.AudioPcm.builder()
                                                  .type(
                                                      RealtimeAudioFormats.AudioPcm.Type.AUDIO_PCM)
                                                  .rate(RealtimeAudioFormats.AudioPcm.Rate._24000)
                                                  .build())
                                          .transcription(
                                              AudioTranscription.builder()
                                                  .model(transcriptionModel)
                                                  .language("en")
                                                  .build())
                                          .turnDetection(
                                              (RealtimeTranscriptionSessionAudioInputTurnDetection)
                                                  null)
                                          .build())
                                  .build())
                          .build())
                  .build()));
      receiveUntil(connection, "session.updated", 30);
      recordMicrophone(connection);
      send(
          connection,
          RealtimeClientEvent.ofInputAudioBufferCommit(
              InputAudioBufferCommitEvent.builder().build()));
      long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(60);
      String itemID = null;
      while (true) {
        var event = receive(connection, deadline);
        if (event.inputAudioBufferCommitted().isPresent()) {
          if (itemID != null) throw new IllegalStateException("Duplicate audio commit receipt");
          itemID = event.inputAudioBufferCommitted().orElseThrow().itemId();
          if (itemID.isBlank()) throw new IllegalStateException("Missing committed item ID");
        }
        if (event.conversationItemInputAudioTranscriptionFailed().isPresent()) {
          var failed = event.conversationItemInputAudioTranscriptionFailed().orElseThrow();
          if (itemID != null && itemID.equals(failed.itemId()))
            throw new IllegalStateException("Microphone transcription failed");
        }
        if (event.conversationItemInputAudioTranscriptionCompleted().isPresent()) {
          var completed = event.conversationItemInputAudioTranscriptionCompleted().orElseThrow();
          if (itemID != null && itemID.equals(completed.itemId())) {
            if (completed.contentIndex() != 0 || completed.transcript().isBlank())
              throw new IllegalStateException("Missing microphone transcript");
            System.out.println(completed.transcript());
            return;
          }
        }
      }
    } finally {
      options.close();
    }
  }

  static void recordMicrophone(RealtimeConnection connection) throws Exception {
    // Linux prerequisite: FFmpeg with ALSA input and an accessible default microphone.
    // Ctrl+C stops capture without closing the socket needed for the final transcript.
    var recorder =
        new ProcessBuilder(
                "ffmpeg",
                "-nostdin",
                "-hide_banner",
                "-loglevel",
                "error",
                "-xerror",
                "-f",
                "alsa",
                "-i",
                "default",
                "-ac",
                "1",
                "-ar",
                "24000",
                "-c:a",
                "pcm_s16le",
                "-f",
                "s16le",
                "pipe:1")
            .start();
    var stopped = new AtomicBoolean();
    var diagnostics = new AtomicReference<byte[]>(new byte[0]);
    var diagnosticFailure = new AtomicReference<IOException>();
    Thread errors =
        new Thread(
            () -> {
              try (var input = recorder.getErrorStream()) {
                diagnostics.set(input.readNBytes(65537));
                if (diagnostics.get().length > 65536) recorder.toHandle().destroy();
              } catch (IOException error) {
                diagnosticFailure.set(error);
              }
            },
            "microphone-diagnostics");
    errors.start();
    Signal interrupt = new Signal("INT");
    SignalHandler previous;
    try {
      previous =
          Signal.handle(
              interrupt,
              signal -> {
                stopped.set(true);
                recorder.toHandle().destroy();
              });
    } catch (RuntimeException | Error failure) {
      recorder.toHandle().destroyForcibly();
      recorder.waitFor(5, TimeUnit.SECONDS);
      errors.join(5000);
      throw failure;
    }
    int frames = 0;
    boolean prematureEof = false;
    try (var input = recorder.getInputStream()) {
      while (true) {
        byte[] frame;
        try {
          frame = input.readNBytes(4800);
        } catch (IOException error) {
          if (stopped.get()) break;
          throw error;
        }
        byte[] samples = completePcm16Samples(frame);
        if (samples.length > 0) {
          send(
              connection,
              RealtimeClientEvent.ofInputAudioBufferAppend(
                  InputAudioBufferAppendEvent.builder()
                      .audio(Base64.getEncoder().encodeToString(samples))
                      .build()));
          frames++;
        }
        if (frame.length != 4800) {
          if (stopped.get()) break;
          prematureEof = true;
          break;
        }
      }
    } finally {
      Signal.handle(interrupt, previous);
      recorder.toHandle().destroy();
      if (!recorder.waitFor(5, TimeUnit.SECONDS)) {
        recorder.toHandle().destroyForcibly();
        if (!recorder.waitFor(5, TimeUnit.SECONDS))
          throw new IOException("Microphone recorder did not stop");
      }
      errors.join(5000);
      if (errors.isAlive()) throw new IOException("Microphone diagnostics did not stop");
    }
    if (prematureEof) {
      // Report only fixed categories: recorder diagnostics may contain private paths.
      String detail = new String(diagnostics.get(), StandardCharsets.UTF_8);
      String category =
          detail.contains("non monotonically increasing dts")
              ? "non-monotonic-timestamps"
              : detail.contains("Unrecognized option")
                  ? "unsupported-option"
                  : detail.contains("Unknown input format")
                      ? "unsupported-input-format"
                      : detail.contains("Permission denied")
                          ? "permission-denied"
                          : detail.contains("Device or resource busy")
                              ? "device-busy"
                              : detail.contains("Input/output error")
                                  ? "input-output-error"
                                  : detail.isBlank() ? "none" : "other";
      throw new IOException(
          "Microphone ended before Ctrl+C; recorder exit after cleanup="
              + recorder.exitValue()
              + "; diagnostics="
              + category
              + "; diagnostic bytes="
              + diagnostics.get().length
              + "; diagnostic read failed="
              + (diagnosticFailure.get() != null));
    }
    if (!stopped.get() || frames == 0)
      throw new IOException("No microphone audio captured before Ctrl+C");
    String messages = new String(diagnostics.get(), StandardCharsets.UTF_8);
    if (!messages.isBlank()) throw new IOException("Microphone capture failed: " + messages);
    if (diagnosticFailure.get() != null) throw diagnosticFailure.get();
  }

  // Retry only explicit admission rejections; these guarantee nothing was sent.
  static void send(RealtimeConnection connection, RealtimeClientEvent event) throws Exception {
    long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(10);
    while (true) {
      try {
        connection.send(event);
        return;
      } catch (com.openai.core.http.WebSocketWriteNotAttempted.Busy busy) {
        if (System.nanoTime() >= deadline) throw busy;
        Thread.sleep(10);
      }
    }
  }

  static byte[] completePcm16Samples(byte[] frame) {
    return java.util.Arrays.copyOf(frame, frame.length - frame.length % 2);
  }

  static RealtimeServerEvent receive(RealtimeConnection connection, long deadline)
      throws Exception {
    var event =
        connection
            .receiveAsync()
            .get(Math.max(0, deadline - System.nanoTime()), TimeUnit.NANOSECONDS);
    if (event.error().isPresent())
      throw new IllegalStateException(event.error().orElseThrow().toString());
    return event;
  }

  static void receiveUntil(RealtimeConnection connection, String type, int seconds)
      throws Exception {
    long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(seconds);
    while (true) {
      var event = receive(connection, deadline);
      if (type.equals("session.created") && event.sessionCreated().isPresent()) return;
      if (type.equals("session.updated") && event.sessionUpdated().isPresent()) return;
    }
  }
}
```

```csharp
using System;
using System.ClientModel.Primitives;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net.WebSockets;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using OpenAI.Realtime;

#pragma warning disable OPENAI002

namespace OpenAI.Docs.Examples.RealtimeMicrophone;

internal static class RealtimeTranscriptionMicrophone
{
    // Linux prerequisite: FFmpeg with ALSA input and an accessible default microphone.
    // Ctrl+C stops recording; the connection stays open for the final transcript.
    public static async Task TranscribeAsync(string transcriptionModel)
    {
        string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")
            ?? throw new InvalidOperationException("Set OPENAI_API_KEY.");
        RealtimeClient client = new(key);
        await TranscribeAsync(client, transcriptionModel);
    }

    private static async Task TranscribeAsync(RealtimeClient client, string transcriptionModel)
    {
        using CancellationTokenSource lifetime = new();
        using CancellationTokenSource captureStop = new();
        using CancellationTokenSource captureAbort = new();
        ConsoleCancelEventHandler stop = (_, e) =>
        {
            e.Cancel = true;
            captureStop.Cancel();
        };
        Console.CancelKeyPress += stop;
        try
        {
            using CancellationTokenSource setup = new(TimeSpan.FromSeconds(30));
            using RealtimeSessionClient session = await client.StartTranscriptionSessionAsync(
                cancellationToken: setup.Token);
            lifetime.CancelAfter(TimeSpan.FromSeconds(30));
            await using IAsyncEnumerator<RealtimeServerUpdate> updates = session
                .ReceiveUpdatesAsync(lifetime.Token).GetAsyncEnumerator();
            RealtimeServerUpdateSessionCreated created =
                await WaitForAsync<RealtimeServerUpdateSessionCreated>(updates);
            if (created.Session is not RealtimeTranscriptionSession transcription
                || string.IsNullOrWhiteSpace(transcription.Id))
                throw new InvalidOperationException("Expected a transcription session.");

            RealtimeTranscriptionSessionInputAudioOptions input = new()
            {
                AudioFormat = new RealtimePcmAudioFormat(), // 24 kHz, signed PCM16, little-endian
                AudioTranscriptionOptions = new()
                {
                    Model = transcriptionModel,
                    Language = "en"
                }
            };
            input.DisableTurnDetection();
            await session.ConfigureTranscriptionSessionAsync(new()
            {
                AudioOptions = new() { InputAudioOptions = input }
            }, setup.Token);
            RealtimeServerUpdateSessionUpdated configured =
                await WaitForAsync<RealtimeServerUpdateSessionUpdated>(updates);
            CheckSettings(configured.Session, input.AudioTranscriptionOptions.Model);
            lifetime.CancelAfter(Timeout.InfiniteTimeSpan);

            Task<string> receipt = ReceiveTranscriptAsync(updates);
            Task capture = RecordMicrophoneAsync(session, captureStop.Token, captureAbort.Token);
            try
            {
                Task first = await Task.WhenAny(capture, receipt);
                if (first == receipt)
                {
                    // Surface a socket/API error immediately, even during continuous capture.
                    await receipt;
                    throw new InvalidOperationException("Transcript arrived before manual commit.");
                }
                await capture;
                using CancellationTokenSource finish = new(TimeSpan.FromSeconds(60));
                await session.CommitPendingAudioAsync(finish.Token);
                lifetime.CancelAfter(TimeSpan.FromSeconds(60));
                Console.WriteLine(await receipt);
            }
            finally
            {
                captureStop.Cancel();
                captureAbort.Cancel();
                try
                {
                    try { await capture; }
                    catch (OperationCanceledException) when (captureAbort.IsCancellationRequested) { }
                }
                finally
                {
                    try
                    {
                        if (session.WebSocket.State is WebSocketState.Open or WebSocketState.CloseReceived)
                        {
                            using CancellationTokenSource close = new(TimeSpan.FromSeconds(5));
                            await session.WebSocket.CloseOutputAsync(
                                WebSocketCloseStatus.NormalClosure, "Transcription finished", close.Token);
                        }
                    }
                    finally
                    {
                        lifetime.Cancel();
                        try { await receipt; }
                        catch (OperationCanceledException) when (lifetime.IsCancellationRequested) { }
                    }
                }
            }
        }
        finally
        {
            lifetime.Cancel();
            Console.CancelKeyPress -= stop;
        }
    }
    // Linux prerequisites: FFmpeg, ALSA input, and setsid from util-linux.
    // Keep FFmpeg outside the terminal signal group; Ctrl+C stops capture in .NET.
    // Cancel stop to finish the current frame before committing the captured audio.
    private static async Task RecordMicrophoneAsync(
        RealtimeSessionClient session, CancellationToken stop, CancellationToken lifetime)
    {
        ProcessStartInfo start = new("setsid")
        {
            UseShellExecute = false,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            CreateNoWindow = true
        };
        start.ArgumentList.Add("ffmpeg");
        foreach (string argument in new[]
        {
            "-nostdin", "-hide_banner", "-loglevel", "warning", "-f", "alsa", "-i", "default",
            "-ac", "1", "-ar", "24000", "-acodec", "pcm_s16le", "-f", "s16le", "pipe:1"
        })
            start.ArgumentList.Add(argument);
        using Process recorder = Process.Start(start)
            ?? throw new InvalidOperationException("Could not start FFmpeg.");
        Task<string> diagnostics = ReadDiagnosticsAsync(recorder.StandardError);
        long frames = 0;
        string diagnostic;
        try
        {
            byte[] pcm = new byte[4800]; // Exactly 100 ms at 24 kHz, one channel, two bytes/sample.
            while (!stop.IsCancellationRequested)
            {
                // Finish the current frame after Ctrl+C; a stalled device fails within five seconds.
                using CancellationTokenSource read = CancellationTokenSource.CreateLinkedTokenSource(lifetime);
                read.CancelAfter(TimeSpan.FromSeconds(5));
                await recorder.StandardOutput.BaseStream.ReadExactlyAsync(pcm, read.Token);
                using CancellationTokenSource send = CancellationTokenSource.CreateLinkedTokenSource(lifetime);
                send.CancelAfter(TimeSpan.FromSeconds(30));
                await session.SendInputAudioAsync(BinaryData.FromBytes(pcm), send.Token);
                frames++;
            }
            if (frames == 0)
                throw new InvalidOperationException("No microphone audio was captured.");
            if (recorder.HasExited)
                throw new InvalidOperationException("FFmpeg exited before capture stopped.");
        }
        finally
        {
            if (!recorder.HasExited)
                recorder.Kill(entireProcessTree: true);
            await recorder.WaitForExitAsync();
            diagnostic = await diagnostics;
        }
        // FFmpeg can infer the input layout. Reject other warnings and truncated logs.
        if (diagnostic.Length == MaxDiagnosticCharacters || Array.Exists(
            diagnostic.Split('\n', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries),
            line => !IsChannelLayoutHint(line)))
            throw new InvalidOperationException($"FFmpeg capture diagnostics: {diagnostic}");
    }

    private const int MaxDiagnosticCharacters = 4096;

    private static bool IsChannelLayoutHint(string line) =>
        line is "Guessed Channel Layout for Input Stream #0.0 : mono"
            or "Guessed Channel Layout for Input Stream #0.0 : stereo"
        || (line.StartsWith("[aist#0:0/", StringComparison.Ordinal)
            && line.IndexOf(']') == line.LastIndexOf(']')
            && (line.EndsWith("] Guessed Channel Layout: mono", StringComparison.Ordinal)
                || line.EndsWith("] Guessed Channel Layout: stereo", StringComparison.Ordinal)));

    private static async Task<string> ReadDiagnosticsAsync(StreamReader reader)
    {
        StringBuilder tail = new();
        char[] buffer = new char[1024];
        int count;
        while ((count = await reader.ReadAsync(buffer.AsMemory())) != 0)
        {
            tail.Append(buffer, 0, count);
            if (tail.Length > MaxDiagnosticCharacters)
                tail.Remove(0, tail.Length - MaxDiagnosticCharacters);
        }
        return tail.ToString();
    }

    private static async Task<T> WaitForAsync<T>(
        IAsyncEnumerator<RealtimeServerUpdate> updates) where T : RealtimeServerUpdate
    {
        while (await updates.MoveNextAsync())
        {
            if (updates.Current is RealtimeServerUpdateError error)
                throw new InvalidOperationException(error.Error.Message);
            if (updates.Current is T expected)
                return expected;
        }
        throw new InvalidOperationException($"Socket closed before {typeof(T).Name}.");
    }

    private static void CheckSettings(RealtimeSession session, string model)
    {
        if (session is not RealtimeTranscriptionSession transcriptionSession
            || transcriptionSession.AudioOptions?.InputAudioOptions is not { } audioInput)
            throw new InvalidOperationException("Expected transcription audio settings.");
        // SDK serialization omits a null TurnDetection property. Preserve the
        // server's explicit null acknowledgment through its retained JSON patch.
#pragma warning disable SCME0001
        if (!audioInput.Patch.TryGetJson("$.turn_detection"u8, out ReadOnlyMemory<byte> rawDetection))
            throw new InvalidOperationException("Server omitted the turn-detection acknowledgment.");
#pragma warning restore SCME0001
        using JsonDocument detection = JsonDocument.Parse(rawDetection);
        using JsonDocument document = JsonDocument.Parse(ModelReaderWriter.Write(session));
        JsonElement root = document.RootElement;
        JsonElement input = root.GetProperty("audio").GetProperty("input");
        JsonElement format = input.GetProperty("format");
        JsonElement transcription = input.GetProperty("transcription");
        bool language = transcription.TryGetProperty("language", out JsonElement hint)
            && hint.GetString() == "en";
        if (transcription.TryGetProperty("languages", out JsonElement languages))
        {
            bool canonical = languages.ValueKind == JsonValueKind.Array
                && languages.GetArrayLength() == 1 && languages[0].GetString() == "en";
            language = canonical && (!transcription.TryGetProperty("language", out hint) || hint.GetString() == "en");
        }
        if (root.GetProperty("type").GetString() != "transcription"
            || format.GetProperty("type").GetString() != "audio/pcm"
            || format.GetProperty("rate").GetInt32() != 24000
            || transcription.GetProperty("model").GetString() != model
            || !language || detection.RootElement.ValueKind != JsonValueKind.Null)
            throw new InvalidOperationException("Server did not acknowledge the requested audio settings.");
    }

    private static async Task<string> ReceiveTranscriptAsync(
        IAsyncEnumerator<RealtimeServerUpdate> updates)
    {
        string? itemId = null;
        while (await updates.MoveNextAsync())
        {
            switch (updates.Current)
            {
                case RealtimeServerUpdateError error:
                    throw new InvalidOperationException(error.Error.Message);
                case RealtimeServerUpdateInputAudioBufferCommitted committed:
                    if (itemId is not null || string.IsNullOrWhiteSpace(committed.ItemId))
                        throw new InvalidOperationException("Invalid or duplicate commit acknowledgment.");
                    itemId = committed.ItemId;
                    break;
                case RealtimeServerUpdateConversationItemInputAudioTranscriptionFailed failed:
                    throw new InvalidOperationException($"Transcription failed for {failed.ItemId}: {failed.Error.Message}");
                case RealtimeServerUpdateConversationItemInputAudioTranscriptionCompleted completed:
                    if (itemId is null || completed.ItemId != itemId || completed.ContentIndex != 0)
                        throw new InvalidOperationException("Transcript did not match the committed audio.");
                    return completed.Transcript;
            }
        }
        throw new InvalidOperationException("Socket closed before transcription completed.");
    }

}
#pragma warning restore OPENAI002
```

```ruby
require "openai"
require "base64"
require "ffi-portaudio"

def check_audio(result)
  raise FFI::PortAudio::API.Pa_GetErrorText(result) unless result == :paNoError
end

def record_microphone(connection)
  state = {}
  previous_handler = Signal.trap("INT") { state[:stopped] = true }
  begin
    audio = FFI::PortAudio::API
    check_audio(audio.Pa_Initialize)
    begin
      pointer = FFI::MemoryPointer.new(:pointer)
      check_audio(audio.Pa_OpenDefaultStream(pointer, 1, 0, FFI::PortAudio::API::Int16, 24_000.0, 2400, nil, nil))
      stream = pointer.read_pointer
      begin
        check_audio(audio.Pa_StartStream(stream))
        begin
          buffer = FFI::MemoryPointer.new(:int16, 2400)
          until state[:stopped]
            # Read 100 ms of real mono PCM16 input, preserving the exact bytes.
            # PortAudio reports an error if input frames overflow or are lost.
            check_audio(audio.Pa_ReadStream(stream, buffer, 2400))
            connection.input_audio_buffer.append(audio: Base64.strict_encode64(buffer.get_bytes(0, 4800)))
          end
        ensure
          check_audio(audio.Pa_StopStream(stream))
        end
      ensure
        check_audio(audio.Pa_CloseStream(stream))
      end
    ensure
      check_audio(audio.Pa_Terminate)
    end
  ensure
    Signal.trap("INT", previous_handler)
  end
end
```






## Tune latency and accuracy

Streaming transcription trades latency for transcript quality. Lower delay settings can produce earlier partial text. Higher delay settings give the model more audio context before emitting text and can improve word error rate.

Start by setting `audio.input.transcription.delay` and testing against your real audio. Useful starting points are:

- `minimal` for the most latency-sensitive interactions;
- `low` for low-latency live captions;
- `medium` for a balanced latency/accuracy tradeoff;
- `high` when accuracy matters more than immediate display;
- `xhigh` when your workflow can tolerate the most delay for more context.

The exact delay in milliseconds can vary by model configuration, so benchmark with representative audio instead of assuming a fixed timing per level.

Don't choose a setting from synthetic audio alone. Test with representative microphones, telephony audio, accents, background noise, code-switching, domain vocabulary, and long sessions.

## Handle confidence, timestamps, and speaker labels

`gpt-live-transcribe` doesn't return word-level timestamps, speaker labels, or transcription confidence scores. If your application requires timestamps or speaker labels, use a compatible [file transcription](https://developers.openai.com/api/docs/guides/speech-to-text.md) model or add an application-level fallback.

## Production checklist

- Pick a target latency and accuracy threshold before tuning.
- Test against real production audio, not only clean samples.
- Test each target language.
- Include numbers, dates, currency, email addresses, product names, and domain terms in your eval set.
- Track empty, truncated, and delayed transcripts apart from word error rate.
- Decide how your UI should revise partial text when later deltas correct earlier text.
- Use `item_id` to order and reconcile final transcripts.
- Keep a fallback path for unsupported timestamps, speaker labels, or confidence fields.

## Related guides

[Realtime and audio overview](https://developers.openai.com/api/docs/guides/realtime.md)

Compare voice-agent, translation, and transcription sessions.



[Realtime translation](https://developers.openai.com/api/docs/guides/realtime-translation.md)

Translate live speech with a dedicated translation session.



[WebSocket connection](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=realtime)

Stream raw audio through a server-side media pipeline.



[Voice activity detection](https://developers.openai.com/api/docs/guides/realtime-vad.md)

Configure turn detection for live audio streams.