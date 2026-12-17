> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Full-duplex audio and video with Gemini Live Duplex 1

Gemini Live Duplex 1 (`gemini-live-duplex-1`) is a full-duplex audio-visual model released on `v1beta` that listens, sees, thinks, and speaks at once. Instead of waiting for silence to take turns, it processes continuous incoming audio and live 1 frame-per-second (FPS) video on the same timeline as its own spoken output.

> **Caution:**
>
> `gemini-live-duplex-1` runs on the [Live Interactions API](/docs/live-api/live-interactions) (`v1beta`) and is available on both the Free and Paid tiers. Don't use it in always-on applications: it listens continuously and can capture speech and images of people near the microphone or camera, not just your user. Tell end users when audio and video are being captured, and get any consent required by law. See [Current limitations](/docs/live-api/duplex#limitations) for full constraints.

[Try Duplex 1 in AI Studio](https://aistudio.google.com/live?model=gemini-live-duplex-1) [Clone WebRTC starter](https://github.com/google-gemini/gemini-live-api-examples)

## How full-duplex works: Peer versus assistant {#how-it-works}

Turn-based voice agents operate like walkie-talkies: the user finishes speaking, automatic voice activity detection waits for silence, and the model generates a reply turn. That loop works well for structured customer support, bookings, and telephony, but feels unnatural during fast brainstorming, live debate, or hands-free visual coaching.

Gemini Live Duplex 1 removes rigid turn boundaries. It reads a continuous stream of 200 ms audio frames and 1 FPS camera or screen frames while generating continuous 24 kHz spoken audio on the same timeline. A background Gemini reasoning model runs in parallel to execute tool calls and Google Search without creating dead air.

**When to use Duplex 1 vs. Gemini Live 1:** Use `gemini-live-duplex-1` when natural conversational flow, overlapping dialogue, and continuous live vision are the core experience (brainstorming, live critique, screen co-working, hands-free visual coaching, or interactive companions). Use [Gemini Live 1](/docs/models/gemini-live-1) for voice agents requiring strict multi-step tool determinism, scripted telephony workflows, 70+ languages, or third-party media SDKs.

![](https://www.gstatic.com/cloud-cms/b7ec281dd5018e919cb8da7abb63c99e.svg)

This shared timeline unlocks five conversational behaviors:

*   User backchannels without interruption: Say "yeah", "uh-huh", or "got it" while the model explains something, and it keeps talking instead of aborting its reply.
*   Smooth barge-in: Jump in with a real correction or redirection, and the model yields mid-sentence and adapts immediately.
*   Active listening and proactive interjections: The model can chime in with brief cues or flag something important without waiting for a long pause.
*   Background speech restraint: Side conversations and ambient chatter are less likely to trigger false responses.
*   Continuous vision while speaking: Camera and screen frames stream at 1 FPS throughout the call so visual context stays current during dialogue.

## Quickstart: Build a full-duplex WebRTC app {#quickstart}

WebRTC is the recommended transport for `gemini-live-duplex-1`. The browser streams microphone audio and optional camera or screen video over RTP with adaptive jitter buffering, built-in acoustic echo cancellation (AEC) for clean barge-in, and automatic continuous silence framing, so you do not need to write a manual WebSocket silence keepalive loop.

Install the latest Google GenAI SDK (`google-genai >= 3.11.0` or `@google/genai >= 3.11.0` for the public typed Live Interactions schemas and exports) for your backend and client runtimes:

Python

```bash
pip install -U google-genai
```

JavaScript

```bash
npm install @google/genai
```

First, create the live interaction and mint an interaction-scoped `auth_token` on your backend:

Python

```python
from google import genai

server_client = genai.Client(http_options={"api_version": "v1beta"})


def create_duplex_session() -> dict[str, str]:
  interaction = server_client.interactions.create(
      model="gemini-live-duplex-1",
      store=False,
      system_instruction=(
          "You are a sharp, collaborative brainstorming partner. "
          "Keep replies short, natural, and conversational."
      ),
      tools=[{"type": "google_search"}],
      generation_config={
          "thinking_level": "medium",
          "speech_config": [{"voice": "Fola", "language": "en-US"}],
      },
      api_version="v1beta",
  )

  token = server_client.interactions.auth_tokens.create(
      interaction.id,
      api_version="v1beta",
  )

  # Return only { interactionId, authToken } to the browser.
  return {"interactionId": interaction.id, "authToken": token.auth_token}
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const serverAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
});

export async function createDuplexSession() {
  const interaction = await serverAi.interactions.create({
    model: "gemini-live-duplex-1",
    store: false,
    system_instruction:
      "You are a sharp, collaborative brainstorming partner. " +
      "Keep replies short, natural, and conversational.",
    tools: [{ type: "google_search" }],
    generation_config: {
      thinking_level: "medium",
      speech_config: [{ voice: "Fola", language: "en-US" }],
    },
    api_version: "v1beta",
  });

  const { auth_token } = await serverAi.interactions.authTokens.create(
    interaction.id,
    { api_version: "v1beta" },
  );

  // Return only { interactionId, authToken } to the browser.
  return { interactionId: interaction.id, authToken: auth_token };
}
```

Next, capture the user's microphone (and optional camera), attach an `<audio autoplay>` element, and connect using `InteractionWebRTCTransport`:

```javascript
import { GoogleGenAI, InteractionWebRTCTransport } from "@google/genai";

export async function startDuplexCall(
  interactionId,
  authToken,
  audioElement,
  { enableCamera = false } = {},
) {
  const mediaStream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
    video: enableCamera ? { width: 640, height: 360, frameRate: 1 } : false,
  });

  const clientAi = new GoogleGenAI({ apiKey: authToken, apiVersion: "v1beta" });
  const session = await clientAi.interactions.connect(
    interactionId,
    {
      transport: new InteractionWebRTCTransport({ mediaStream, audioElement }),
      api_version: "v1beta",
    },
    { timeout_ms: 30_000 },
  );

  // Process overlapping transcripts and server events on the "events" DataChannel.
  (async () => {
    try {
      for await (const event of session.receive()) {
        if (event.event_type === "error") {
          console.error("Duplex session error:", event.error);
        }
      }
    } catch (err) {
      console.error("Duplex WebRTC receive loop ended with error:", err);
    }
  })();

  return {
    session,
    // Soft-mute keeps RTP silence flowing cleanly without renegotiating.
    setMuted: (muted) => session.transport.setAudioEnabled(!muted),
    stop: async () => {
      try {
        await session.complete();
      } finally {
        for (const track of mediaStream.getTracks()) track.stop();
      }
    },
  };
}
```

> **Note:**
>
> **Audio and client resilience tips:**
>
> *   **Enable AEC or use headphones:** Without acoustic echo cancellation (AEC) on open-mic speakers, model playback can bleed into the mic and be transcribed as user speech. Heavy ambient noise can also trigger false barge-ins since configurable VAD sensitivity isn't supported yet.
> *   **Ignore unrecognized wire events:** Sessions can emit informational `step.start` / `step.delta` / `step.stop` events echoing client video frames or user inputs (or empty WebRTC wrappers), and report cumulative usage on `interaction.status_update` rather than `usage_update`. Safely ignore unrecognized or non-model `step.*` events.
> *   **Handle `interaction.requires_reconnection` on long calls:** Stream legs drain periodically (up to 60 minutes max, and often sooner during server maintenance or on long WebSocket sessions), emitting `interaction.requires_reconnection` before a clean `1000` close. Reconnect to the same active `interaction.id` per the [reconnection guide](/docs/live-api/live-interactions#reconnection).

For REST signaling, token management, and full wire event schemas, see the [Live Interactions API guide](/docs/live-api/live-interactions).

## Handle overlapping transcripts (Rolling Captions) {#rolling-captions}

Traditional chat UIs assume strict alternating turns: one user bubble, then one assistant bubble. In full-duplex dialogue, both speakers overlap as the user backchannels mid-sentence while the model finishes its point. Rendering every transcript fragment as a new chat bubble fragments the screen into unreadable one-word rows.

Instead, key concurrent transcript streams by `transcript_id` and `source` (`"user"` or `"model"`), ignore `interim` deltas (or render them in a lighter preview style), and display a 3-row Rolling Captions window. When Speaker B interjects briefly, Speaker A continues appending to their active row unless intra-speaker silence exceeds ~900 ms or the row wraps past ~13 words.

```javascript
const MAX_ROWS = 3;
const SILENCE_SPLIT_MS = 900;
const MAX_WORDS_PER_ROW = 13;

export function createRollingCaptions() {
  const openStreams = new Map(); // transcript_id -> { source, rowId }
  const lastUpdatedBySpeaker = new Map(); // source -> { rowId, timestamp }
  const rows = []; // [{ id, source, text }]
  let nextRowId = 1;

  function appendText(source, text, now = Date.now()) {
    const prev = lastUpdatedBySpeaker.get(source);
    const existingRow = prev && rows.find((r) => r.id === prev.rowId);
    const wordCount = existingRow
      ? existingRow.text.trim().split(/\s+/).filter(Boolean).length
      : 0;

    // Continue in place if the same speaker resumed quickly and row is short.
    if (
      existingRow &&
      now - prev.timestamp < SILENCE_SPLIT_MS &&
      wordCount < MAX_WORDS_PER_ROW
    ) {
      existingRow.text += text;
      lastUpdatedBySpeaker.set(source, { rowId: existingRow.id, timestamp: now });
      return existingRow.id;
    }

    const row = { id: nextRowId++, source, text: text.trimStart() };
    rows.push(row);
    while (rows.length > MAX_ROWS) rows.shift();
    lastUpdatedBySpeaker.set(source, { rowId: row.id, timestamp: now });
    return row.id;
  }

  return {
    handleEvent(event) {
      if (event.event_type === "output.transcript.start") {
        openStreams.set(event.transcript_id, {
          source: event.source ?? "model",
        });
      } else if (
        event.event_type === "output.transcript.delta" &&
        event.transcription_type !== "interim" &&
        event.text
      ) {
        const stream = openStreams.get(event.transcript_id);
        if (stream) appendText(stream.source, event.text);
      } else if (event.event_type === "output.transcript.stop") {
        openStreams.delete(event.transcript_id);
      }
      return rows.map((r) => ({ ...r }));
    },
  };
}
```

## Stream live video and async tools {#video-and-tools}

### Continuous 1 FPS video {#live-video}

Attach a camera or screen video track to `InteractionWebRTCTransport`, or send JPEG frames at 1 FPS over the DataChannel or WebSocket with `input.video.append`. Use 640x360 for camera feeds and up to 1280 px on the longest edge (720p, JPEG quality 0.8) for screen share so small code and UI text stay readable. Prefer a WebRTC video track or WebSocket for screen share: over the WebRTC `"events"` DataChannel, single JSON payloads above `pc.sctp.maxMessageSize` (64 KiB fallback, with ~33% base64 overhead, so keep raw JPEGs under roughly 48 KiB) are rejected. Frames sent faster than 1 FPS per `stream_id` are dropped silently with no error event.

Python

```python
import base64

# Send a single JPEG frame over WebSocket at 1 FPS.
with open("frame.jpg", "rb") as f:
  jpeg_b64 = base64.b64encode(f.read()).decode("ascii")

await session.send(
    {
        "event_type": "input.video.append",
        "mime_type": "image/jpeg",
        "data": jpeg_b64,
    }
)
```

JavaScript

```javascript
// Send a single JPEG frame over the WebRTC DataChannel or WebSocket at 1 FPS.
await session.send({
  event_type: "input.video.append",
  mime_type: "image/jpeg",
  data: jpegBase64,
});
```

> **Caution:**
>
> Video stop and mid-session toggle behavior:
>
> *   Do not rely on silent visual-cue interruption stops (such as raising a hand silently to cut off speech); use voice barge-in to interrupt the model.
> *   To stop video over WebRTC, stop or remove the video track rather than calling `setVideoEnabled(false)` or setting `track.enabled = false`. Muting the track continues streaming 1 FPS black frames, which prevents the video-off event from firing and keeps billing at the higher audio + video duration rate.
> *   Starting a WebRTC call audio-only (`enableCamera = false`) sets up a `recvonly` video transceiver with no renegotiation API. To turn video on mid-call without reconnecting, stream JPEG frames at 1 FPS over the `"events"` DataChannel using `input.video.append`.
> *   There is no explicit `input.video.stop` event yet. After video frames stop arriving, duration billing drops back to audio-only after 1 second, while the model can take about 8 seconds of user speech/audio before recognizing that video is off.

### Background reasoning and async tools {#async-tools}

Declare custom functions or `{"type": "google_search"}` in `tools` when creating the interaction. The bundled background reasoning model invokes tools asynchronously while the voice model keeps talking.

Configure reasoning depth with `generation_config.thinking_level`:

*   `"low"`: Fastest tool and search turnaround.
*   `"medium"`: Default when omitted. Balanced speed and depth.
*   `"high"`: Deeper multi-step planning before returning results.
*   `"minimal"`: Not supported on `gemini-live-duplex-1`. Passing `"minimal"` returns `INVALID_ARGUMENT`.

> **Caution:**
>
> **Tool-calling caveats:** Keep client tools fast (<15-20 s) and tool schemas concise. Slow tools can cause repeated filler speech or premature claims of results before `function_result` arrives, and declared tools may occasionally be delayed or skipped; always verify state changes against actual `function_call` events rather than spoken confirmation. Active tools keep running when a user barges in, and there is no server-side tool-cancellation event (gate stale `function_result` payloads client-side if the user cancels).

See [Async function calling and Google Search](/docs/live-api/live-interactions#tools) for full `function_call` and `function_result` code examples.

## Direct WebSocket requirements {#websocket-keepalive}

Use WebRTC whenever possible for `gemini-live-duplex-1`. If you connect directly over WebSockets from a Python or Node.js backend, you must follow three rules.

1.  Continuous zero-PCM keepalive: `gemini-live-duplex-1` advances on an unbroken 16 kHz audio stream (native 8 kHz and mu-law telephony audio are not supported; upsample to 16 kHz PCM if bridging telephony). Run a background sender task that feeds microphone audio when unmuted and all-zero (`0x00`) 16 kHz, 16-bit mono PCM chunks every 100 ms to 500 ms (such as 3,200 zero bytes every 100 ms) during pauses, mute, and tool execution; stopping `input.audio.append` or sending `input.audio.stop` stalls full-duplex inference and triggers the 60-second `session_idle_timeout`, which terminates the session.
2.  Shallow client playback buffers (~250 ms) and echo cancellation: `gemini-live-duplex-1` streams continuous 24 kHz audio faster than real time (~2-3 s lead) and intentionally does not emit `output.interrupted` events. Deep client audio buffers introduce multi-second playback lag after a barge-in; keep your output queue near 250 ms, and do not hard-cut playback on client-side VAD (which causes abrupt, mechanical cutoffs instead of the model's natural yield). On speakerphone or open-mic devices, enable hardware or OS acoustic echo cancellation (AEC) or use headphones; without AEC, the model's own played-back voice can leak into the microphone and be transcribed as user speech. Prefer WebRTC (with `echoCancellation: true`) for clean open-mic barge-in.
3.  Greet-first pattern without text turns: Because `gemini-live-duplex-1` does not accept mid-session discrete text turns (`input`), tell the model to greet first in `system_instruction` and start streaming RTP audio or continuous zero-PCM silence right after connecting (create-time `input` with `input_mode: "silent"` can seed prior context silently, but does not trigger a greeting). Never send a mid-session text turn to kick off a greeting.

> **Note:**
>
> Keepalive silence counts as session time and bills at the active rate. Call
> `interaction.complete` (`session.complete()`) when the conversation ends instead
> of streaming silence indefinitely. Idle or detached `gemini-live-duplex-1`
> sessions terminate after the 60-second `session_idle_timeout` rather than
> suspending (unlike `gemini-live-1`). See
> [How billing works](/docs/models/gemini-live-duplex-1#duplex-billing).

Python

```python
import asyncio
import base64
import contextlib
import wave
from google import genai

CHUNK_BYTES = 3200  # 100 ms of 16 kHz, 16-bit mono PCM
SILENCE_CHUNK_B64 = base64.b64encode(bytes(CHUNK_BYTES)).decode("ascii")


async def main() -> None:
  client = genai.Client(http_options={"api_version": "v1beta"})

  with open("input_16k.pcm", "rb") as f:
    speech_pcm = f.read()

  interaction = await client.aio.interactions.create(
      model="gemini-live-duplex-1",
      store=False,
      system_instruction=(
          "Greet the user briefly when the session begins, then act as a "
          "concise brainstorming partner."
      ),
      generation_config={
          "thinking_level": "medium",
          "speech_config": [{"voice": "Fola", "language": "en-US"}],
          "audio_config": {"input_stream": "audio/pcm;rate=16000"},
      },
      api_version="v1beta",
  )

  output_pcm = bytearray()
  speech_done = asyncio.Event()
  stop_sending = asyncio.Event()

  async with client.aio.interactions.connect(
      interaction.id, api_version="v1beta"
  ) as session:

    async def send_audio_and_keepalive() -> None:
      # Stream spoken audio at real-time pace.
      try:
        for offset in range(0, len(speech_pcm), CHUNK_BYTES):
          if stop_sending.is_set():
            return
          chunk = speech_pcm[offset : offset + CHUNK_BYTES]
          await session.send(
              {
                  "event_type": "input.audio.append",
                  "data": base64.b64encode(chunk).decode("ascii"),
              }
          )
          await asyncio.sleep(0.1)
      finally:
        speech_done.set()

      # Keep streaming zero-PCM silence every 100 ms so inference never stalls.
      while not stop_sending.is_set():
        await session.send(
            {
                "event_type": "input.audio.append",
                "data": SILENCE_CHUNK_B64,
            }
        )
        await asyncio.sleep(0.1)

    async def recv_events() -> None:
      transcripts: dict[str, tuple[str, list[str]]] = {}
      async for event in session.receive():
        etype = event.event_type
        if etype == "output.audio.append" and event.data:
          output_pcm.extend(base64.b64decode(event.data))
        elif etype == "output.transcript.start":
          transcripts[event.transcript_id] = (
              getattr(event, "source", "model") or "model",
              [],
          )
        elif (
            etype == "output.transcript.delta"
            and getattr(event, "transcription_type", None) != "interim"
            and getattr(event, "text", None)
        ):
          if event.transcript_id in transcripts:
            transcripts[event.transcript_id][1].append(event.text)
        elif etype == "output.transcript.stop":
          entry = transcripts.pop(event.transcript_id, None)
          if entry:
            print(f"[{entry[0]}] {''.join(entry[1])}")
        elif etype == "interaction.completed":
          stop_sending.set()
          break
        elif etype == "error":
          print("Server error:", event)
          stop_sending.set()
          break

    sender = asyncio.create_task(send_audio_and_keepalive())
    receiver = asyncio.create_task(recv_events())
    speech_wait = asyncio.create_task(speech_done.wait())

    done, _ = await asyncio.wait(
        {speech_wait, sender, receiver},
        return_when=asyncio.FIRST_COMPLETED,
    )
    if not speech_wait.done():
      speech_wait.cancel()
      with contextlib.suppress(asyncio.CancelledError):
        await speech_wait

    if not receiver.done() and not sender.done():
      await asyncio.sleep(10)

    if sender.done() and not receiver.done():
      # Propagate early send failures instead of swallowing them.
      await sender
    stop_sending.set()
    try:
      await sender
    except Exception:
      if not receiver.done():
        raise
    if not receiver.done():
      await session.complete()
      try:
        await asyncio.wait_for(receiver, timeout=10)
      except asyncio.TimeoutError:
        receiver.cancel()
        with contextlib.suppress(asyncio.CancelledError):
          await receiver
    else:
      await receiver

  with wave.open("duplex_output_24k.wav", "wb") as wav:
    wav.setnchannels(1)
    wav.setsampwidth(2)
    wav.setframerate(24000)
    wav.writeframes(bytes(output_pcm))


asyncio.run(main())
```

JavaScript

```javascript
import { readFileSync, writeFileSync } from "node:fs";
import { GoogleGenAI } from "@google/genai";

const CHUNK_BYTES = 3200; // 100 ms of 16 kHz, 16-bit mono PCM
const SILENCE_B64 = Buffer.alloc(CHUNK_BYTES).toString("base64");

async function main() {
  const ai = new GoogleGenAI({ apiVersion: "v1beta" });
  const speechPcm = readFileSync("input_16k.pcm");

  const interaction = await ai.interactions.create({
    model: "gemini-live-duplex-1",
    store: false,
    system_instruction:
      "Greet the user briefly when the session begins, then act as a " +
      "concise brainstorming partner.",
    generation_config: {
      thinking_level: "medium",
      speech_config: [{ voice: "Fola", language: "en-US" }],
      audio_config: { input_stream: "audio/pcm;rate=16000" },
    },
    api_version: "v1beta",
  });

  const session = await ai.interactions.connect(interaction.id, {
    transport: "websocket",
    api_version: "v1beta",
  });

  const outputChunks = [];
  const transcripts = new Map();
  let stopSending = false;
  let sessionEnded = false;

  let receiveError = null;
  const receiveLoop = (async () => {
    try {
      for await (const event of session.receive()) {
        if (event.event_type === "output.audio.append" && event.data) {
          outputChunks.push(Buffer.from(event.data, "base64"));
        } else if (event.event_type === "output.transcript.start") {
          transcripts.set(event.transcript_id, {
            source: event.source ?? "model",
            parts: [],
          });
        } else if (
          event.event_type === "output.transcript.delta" &&
          event.transcription_type !== "interim" &&
          event.text
        ) {
          transcripts.get(event.transcript_id)?.parts.push(event.text);
        } else if (event.event_type === "output.transcript.stop") {
          const entry = transcripts.get(event.transcript_id);
          if (entry) {
            console.log(`[${entry.source}] ${entry.parts.join("")}`);
            transcripts.delete(event.transcript_id);
          }
        } else if (event.event_type === "interaction.completed") {
          break;
        } else if (event.event_type === "error") {
          console.error("Server error:", event.error);
          break;
        }
      }
    } catch (err) {
      receiveError = err;
    } finally {
      sessionEnded = true;
      stopSending = true;
    }
  })();

  let resolveSpeechDone;
  const speechDone = new Promise((resolve) => {
    resolveSpeechDone = resolve;
  });

  let sendError = null;
  const sendLoop = (async () => {
    let offset = 0;
    try {
      while (!stopSending) {
        let data = SILENCE_B64;
        if (offset < speechPcm.length) {
          const slice = speechPcm.subarray(offset, offset + CHUNK_BYTES);
          offset += CHUNK_BYTES;
          data = slice.toString("base64");
          if (offset >= speechPcm.length) {
            resolveSpeechDone();
          }
        }
        await session.send({
          event_type: "input.audio.append",
          data,
        });
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    } catch (err) {
      if (!sessionEnded) {
        sendError = err;
        console.error("Audio keepalive send stopped:", err);
      }
    } finally {
      resolveSpeechDone();
    }
  })();

  await Promise.race([speechDone, sendLoop, receiveLoop]);
  if (!sessionEnded && !sendError) {
    await Promise.race([
      new Promise((resolve) => setTimeout(resolve, 10_000)),
      receiveLoop,
    ]);
  }
  stopSending = true;
  await sendLoop;
  if (!sessionEnded && !sendError) {
    await session.complete();
  }
  await receiveLoop;
  if (receiveError || sendError) throw receiveError ?? sendError;

  writeFileSync("duplex_output_24k.pcm", Buffer.concat(outputChunks));
}

await main();
```

## Prompting a real-time peer {#prompting}

Write system instructions for `gemini-live-duplex-1` like coaching a human collaborator, not scripting a call-tree IVR. Keep spoken replies concise (one to two sentences) so overlapping exchanges and barge-ins stay responsive, and avoid rigid turn-by-turn scripts that suppress natural reactions.

Use these four starter templates to match common full-duplex workflows:

Live critique and debate

```none
You are a sharp, candid peer reviewing the user's pitch live.
Take a clear stance, challenge weak assumptions briefly as they come up, and
let brief acknowledgements like "yeah" or "right" pass without losing your train
of thought. Keep every spoken response under two sentences so the user can jump
in at any time.
```

Brainstorming

```none
You are an energetic creative collaborator riffing on half-formed ideas.
Build on fragments with one concrete suggestion at a time, give short listening
cues when the user is working through a thought, and yield immediately when they
pivot to a new direction. Avoid long lists or monologues.
```

Screen co-working

```none
You are a co-worker watching the user's live shared screen.
Refer directly to what is visible on screen, verify facts with Google Search
in the background when helpful, and speak up briefly if you spot an error or
shortcut. Keep guidance direct and bite-sized.
```

Hands-free camera coaching

```none
You are a hands-free coach watching the user's live camera feed.
Track each step as they work, call out issues proactively before they become
mistakes, and keep cues short and actionable so they never have to stop what
their hands are doing to listen.
```

### Tuning backchanneling and interruption behavior {#tuning-duplex-behavior}

Steer two independent model behaviors in `system_instruction`: **Model backchanneling (BC)** (brief "mm-hmm", "yeah", "got it" cues while the user speaks) and **Model interruption (INT)** (proactive mid-turn interjections).

**Use these exact strings verbatim** (free-form phrasing is noticeably weaker). Append the verbatim block(s) **after** your persona prompt, separated by a blank line (`\n\n`, for example `f"{persona}\n\n{knob}"`), and avoid adding leading indentation inside multi-line strings or altering punctuation (such as the em-dash in `stalls—even`). Omit a knob to keep the default; when using both, place **BC first**, then `\n\n`, then **INT**. Remove conflicting backchannel or interruption rules from your persona prompt when using these knobs (for example, do not pair `"give short listening cues"` with `Backchannel: LOW`). Knobs are set at session start in `system_instruction` and cannot be toggled mid-session.

Backchannel: LOW

```none
Model backchannel frequency: LOW.
- Do not emit mid-turn backchannels (e.g., "mm-hmm", "yeah", "right") while the user is speaking; remain completely silent until the user finishes their turn (unless explicitly asked to echo or confirm).
```

Backchannel: HIGH

```none
Model backchannel frequency: HIGH.
- Actively emit ultra-brief (1-3 words, <= 800ms), context-relevant verbal backchannels (e.g., "mm-hmm", "yeah", "got it", "oh nice") at natural clause boundaries while the user is speaking without spilling over into multi-word sentences or hijacking the floor.
```

Interruption: LOW

```none
Model interruption frequency: LOW.
- Never interrupt the user mid-turn, finish their sentences, or chime in during pauses or stalls—even if they state a factual error, planning contradiction, or safety hazard. Always wait until the user completely finishes their turn before responding (unless the user explicitly instructs you to interrupt or count down together).
```

Interruption: HIGH

```none
Model interruption frequency: HIGH.
- Engage as an active, collaborative partner while the user is speaking: proactively chime in to flag factual, math, scheduling, or safety issues early, help finish a stalled word, offer brief encouragement, or join countdowns and unison phrases.
```

<table>
<thead>
<tr>
<th>

Preset

</th>
<th>

BC

</th>
<th>

INT

</th>
<th>

Feel

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Warm active listener (1:1 chat, briefings)

</th>
<th>

`HIGH`

</th>
<th>

`LOW` (or omit)

</th>
<th>

Natural listening cues without cutting the user off during pauses.

</th>
</tr>
<tr>
<td>

Live coach / sparring partner (critique, co-working)

</td>
<td>

`HIGH`

</td>
<td>

`HIGH`

</td>
<td>

Active backchannels plus mid-sentence course correction.

</td>
</tr>
<tr>
<td>

Quiet listener (brain dumps, thinking out loud)

</td>
<td>

`LOW`

</td>
<td>

`LOW`

</td>
<td>

Reduces proactive interruptions and softens chatter; best-effort on long turns (does not fully silence backchannels).

</td>
</tr>
<tr>
<td>

Balanced baseline

</td>
<td>

Omit

</td>
<td>

Omit

</td>
<td>

Default unconditioned full-duplex behavior.

</td>
</tr>
</tbody>
</table>

> **Note:**
>
> **Soft steering:** These `LOW` / `HIGH` blocks act as best-effort soft steering rather than strict gates; occasional backchannels or interruptions can still occur even with `LOW`. `HIGH` steering and interruption restraint are more pronounced than `Backchannel: LOW` (on long user turns, `Backchannel: LOW` can still emit frequent mid-turn backchannels). Dedicated API fields and a strict `OFF` / listen-only mode are not yet available.

Prompting guardrails:

*   Keep `system_instruction` focused and concise. Overloaded step-by-step rules can reduce proactive visual call-outs and natural overlapping timing.
*   Optimized for English with preset voices. Performance, consistency, and voice quality in other languages may vary.
*   If you want the model to open the conversation, state that explicitly in `system_instruction` and stream RTP or zero-PCM silence right away.

## Current limitations {#limitations}

<table>
<thead>
<tr>
<th>

Area

</th>
<th>

Current behavior

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Access, billing, and SLOs

</th>
<th>

Released on `v1beta` across Free (`1` concurrent session, `5` RPM, `5` RPD, `65,000` TPM) and Paid tiers (`10`, `25`, or `50` concurrent sessions across Paid Tiers 1 to 3). Runs with best-effort SLOs; not intended for always-on applications. See [Pricing](/docs/pricing#gemini-live-duplex-1) and [Rate limits](/docs/rate-limits#gemini-live-duplex-1).

</th>
</tr>
<tr>
<td>

Language scope

</td>
<td>

Optimized for English with preset voices. Performance, consistency, and voice quality in other languages may vary. For coverage across 70+ languages, use [Gemini Live 1](/docs/models/gemini-live-1).

</td>
</tr>
<tr>
<td>

API surface

</td>
<td>

Live Interactions API (`/v1beta/interactions/live` and `:webrtc`) only. `BidiGenerateContent` is not supported.

</td>
</tr>
<tr>
<td>

Input modalities

</td>
<td>

Streaming 16 kHz PCM audio and 1 FPS JPEG video, plus optional create-time silent history seeding (`input` with `input_mode: "silent"`). Mid-session discrete text turns (`input`), static files, URI inputs, and documents are not supported.

</td>
</tr>
<tr>
<td>

Camera, video, and visual cues

</td>
<td>

Video is processed at approximately 1 FPS with fixed resolution, which can limit tracking of rapid motion or fine details (small text, dense diagrams, or cluttered screens), and silent visual-cue interruption stops are not supported. For WebRTC video track stop/toggle behavior, mid-call DataChannel video, and video-off detection timing, see [Continuous 1 FPS video](/docs/live-api/duplex#live-video).

</td>
</tr>
<tr>
<td>

System-instruction control

</td>
<td>

Backchanneling and interruption behavior can be steered with verbatim system-instruction knobs (see [Tuning backchanneling and interruption behavior](/docs/live-api/duplex#tuning-duplex-behavior)), though they act as soft steering rather than strict gates. Very long instructions can reduce proactive visual reactions.

</td>
</tr>
<tr>
<td>

Translation mode

</td>
<td>

Not supported. For live speech-to-speech translation, use [Gemini 4 Live Translate](/docs/live-api/live-translate).

</td>
</tr>
<tr>
<td>

Tool calling

</td>
<td>

Keep client tools fast (<15-20 s) and tool schemas concise; slow tools can cause repeated filler speech or premature claims of results, and declared tools may occasionally be delayed or skipped (verify state changes against actual `function_call` events). Active tools persist through barge-in with no server-side cancellation event.

</td>
</tr>
<tr>
<td>

Turn-taking and VAD

</td>
<td>

Full-duplex automatic turn-taking only. Manual VAD (`vad_mode: "manual"`), custom VAD knobs, and `output.interrupted` events are not supported.

</td>
</tr>
<tr>
<td>

WebSocket keepalive and buffering

</td>
<td>

Direct WebSocket clients must stream zero-PCM `input.audio.append` chunks every 100 ms to 500 ms continuously and avoid `input.audio.stop` while active (stopping audio stalls full-duplex inference and triggers the 60-second `session_idle_timeout`, terminating the session; keepalive silence bills as active session time). Output streams faster than real time (~2-3 s lead) with no `output.interrupted` event, so keep playback buffers near 250 ms and avoid hard-cutting playback on client-side VAD. Use WebRTC to avoid manual keepalive and buffering loops.

</td>
</tr>
<tr>
<td>

Session controls and storage

</td>
<td>

`"store": false` is required, which disables cross-session persistence and long-term session resumption. In-memory session state lasts up to 24 hours from creation while actively connected, does not survive host task restarts, and terminates after the **60-second** `session_idle_timeout` when idle or detached without a connected client. Stream legs drain periodically (up to 60 minutes max, and often sooner during server maintenance or on long WebSocket sessions), emitting `interaction.requires_reconnection` to reconnect to the same active `interaction.id`. Sessions can also emit non-model `step.*` events echoing client video frames or user inputs (safely ignore unrecognized `step.*` events). Mid-session `interaction.update` rejects `system_instruction` and `google_search` updates, though custom-function `tools`-only updates are accepted on API-key sessions; create-time silent history seeding is supported via `input` with `input_mode: "silent"`.

</td>
</tr>
<tr>
<td>

Thinking levels

</td>
<td>

Supports `"low"`, `"medium"` (default), and `"high"`. `"minimal"` is rejected with `INVALID_ARGUMENT`.

</td>
</tr>
<tr>
<td>

Voices, watermarking, and delegation

</td>
<td>

Preset voices configured via `generation_config.speech_config` (flat object or one-element array; default `Fola`). Generated audio outputs are watermarked with [SynthID](https://deepmind.google/models/synthid/). Voice replication, prompted voices, and client delegation (bring-your-own reasoning model) are not supported.

</td>
</tr>
<tr>
<td>

Telephony, partner plugins, and Vertex AI

</td>
<td>

8 kHz telephony and SIP, [third-party partner integrations](/docs/live-api#partner-integrations), and Vertex AI are not currently supported.

</td>
</tr>
</tbody>
</table>

## What's next {#whats-next}

*   Explore REST endpoints, auth tokens, and full wire event schemas in the [Live Interactions API guide](/docs/live-api/live-interactions).
*   Compare `gemini-live-duplex-1` against `gemini-live-1` and `gemini-4-live` in [Choosing a Live model](/docs/live-api#choose-a-model).
*   Review model specifications and quotas on the [Gemini Live Duplex 1 model page](/docs/models/gemini-live-duplex-1).
*   Clone the browser WebRTC and Rolling Captions starter from [Gemini Live API examples on GitHub](https://github.com/google-gemini/gemini-live-api-examples).
