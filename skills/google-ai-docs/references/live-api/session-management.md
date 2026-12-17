> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Session management with Live API

In the Live API, a session refers to a persistent
connection where input and output are streamed continuously over the same
connection (read more about [how it works](/docs/live-api)).
This unique session design enables low latency and supports unique features, but
can also introduce challenges, like session time limits, and early termination.
This guide covers strategies for overcoming the session management challenges
that can arise when using the Live API.

> **Note:**
>
> The `contextWindowCompression`, `sessionResumption`, `GoAway`, and client
> inactivity timeout controls below apply to `BidiGenerateContent` sessions only.
> For Live Interactions API sessions (`gemini-live-1` and `gemini-live-duplex-1`),
> which require `"store": false`, signal maintenance drains with
> `interaction.requires_reconnection`, and keep in-memory state for up to 24 hours
> while active (`gemini-live-1` retains detached state up to 1 hour; idle or
> detached `gemini-live-duplex-1` sessions terminate after the 60-second
> `session_idle_timeout`), see
> [Handle server reconnection](/docs/live-api/live-interactions#reconnection) and
> [Direct WebSocket requirements for Gemini Live Duplex 1](/docs/live-api/duplex#websocket-keepalive).

## Session lifetime {#maximum-session-duration}

On `BidiGenerateContent`, without compression, general audio-only sessions (such
as `gemini-live-1` and `gemini-4-live`) are limited to 15 minutes, and
audio-video sessions are limited to 2 minutes. Exceeding these limits will
terminate the session (and therefore, the connection), but you can use
[context window compression](/docs/live-api/session-management#context-window-compression)
to extend sessions to an unlimited amount of time.

The lifetime of a single WebSocket connection is limited as well: around 60
minutes on `gemini-live-1` and `gemini-4-live` (with `GoAway` arriving around 57
minutes), and around 10 minutes on earlier conversational Live models. When the
connection terminates, the session terminates as well. In this case, you can
configure a single session to stay active over multiple connections using
[session resumption](/docs/live-api/session-management#session-resumption).
You'll also receive a
[GoAway message](/docs/live-api/session-management#goaway-message) before the
connection ends, allowing you to take further actions.

> **Note:**
>
> **Gemini 4 Live Translate (`gemini-4-live-translate`):** Live Translate sessions
> support up to **60 minutes** of continuous streaming, with transparent
> server-side connection refreshes across the session—manual `sessionResumption`
> and `contextWindowCompression` are not required. Before reaching the 60-minute
> limit (or during server maintenance), the server sends a
> [`GoAway`](/docs/live-api/session-management#goaway-message) message with
> `timeLeft` (typically ~50 seconds) so you can open a new session cleanly. See
> [Live translation session lifecycle](/docs/live-api/live-translate#session-lifecycle).

## Client inactivity timeout {#inactivity-timeout}

`BidiGenerateContent` Live API sessions enforce a **120-second** client
inactivity timeout. If the server receives no post-setup client messages (or active
model turn output following client input) within 120 seconds, it closes the
session automatically:

*   **Close code and status:** The server terminates the WebSocket with close
    code **`1008`** (`POLICY_VIOLATION`, reason
    `"Session closed due to client inactivity."`), recorded as HTTP
    **`409 ABORTED`** in API logs and server errors.
*   **No `GoAway` message:** Unlike max-duration or maintenance disconnects,
    inactivity timeouts close immediately without sending a prior `GoAway`
    message.
*   **WebSocket Ping/Pong does not reset the timer:** Protocol-level WebSocket
    Ping/Pong control frames do not count as session activity and will not keep
    an idle session alive.
*   **Starts immediately after setup:** Opening a session without sending any
    post-setup input (`realtimeInput` or `clientContent`) times out after 120
    seconds. Do not pre-warm idle connection pools or open sessions before user
    media permissions (such as microphone access) are granted.
*   **Pausing and muting guidance:** Sending `audio_stream_end=True`
    (`audioStreamEnd: true`) signals the end of speech, but leaving the session
    idle past the timeout window afterward still triggers a `1008` close. When
    pausing or muting for long periods, close the session cleanly
    (`session.close()` / `websocket.close(1000)`) and reconnect when input
    resumes, or stream 16kHz PCM silence chunks (billed at standard audio input
    token rates) if you must keep the connection open.
*   **Close upstream sessions on client disconnect:** In server-proxy setups,
    always close the upstream Gemini Live session as soon as the downstream
    client WebSocket closes so idle sessions do not linger until the inactivity
    timeout.

## Context window compression {#context-window-compression}

To enable longer sessions, and avoid abrupt connection termination, you can
enable context window compression by setting the [contextWindowCompression](/api-reference/live#BidiGenerateContentSetup)
field as part of the session configuration.

In the [ContextWindowCompressionConfig](/api-reference/live#ContextWindowCompressionConfig), you can configure a
[sliding-window mechanism](/api-reference/live#ContextWindowCompressionConfig)
and the [number of tokens](/api-reference/live#ContextWindowCompressionConfig)
that triggers compression.

Python

```python
from google.genai import types

config = types.LiveConnectConfig(
    response_modalities=["AUDIO"],
    context_window_compression=(
        # Configures compression with default parameters.
        types.ContextWindowCompressionConfig(
            sliding_window=types.SlidingWindow(),
        )
    ),
)
```

JavaScript

```javascript
const config = {
  responseModalities: [Modality.AUDIO],
  contextWindowCompression: { slidingWindow: {} }
};
```

## Session resumption {#session-resumption}

On `BidiGenerateContent`, to prevent session termination when the server periodically resets the WebSocket
connection, configure the [sessionResumption](/api-reference/live#BidiGenerateContentSetup)
field within the [setup configuration](/api-reference/live#BidiGenerateContentSetup).
(On `gemini-live-1`, `session_resumption.transparent = true` is not supported and is rejected.)

Passing this configuration causes the
server to send [SessionResumptionUpdate](/api-reference/live#SessionResumptionUpdate)
messages, which can be used to resume the session by passing the last resumption
token as the [`SessionResumptionConfig.handle`](/api-reference/live#SessionResumptionConfig)
of the subsequent connection.

On `BidiGenerateContent`, resumption handle tokens are valid for 2 hours after
the last session's termination on `gemini-4-live` and earlier models. On
`gemini-live-1`, underlying in-memory session state lasts up to 24 hours from
creation while active, but is evicted after **1 hour** with no connected client
(and does not survive host task restarts), so disconnected `gemini-live-1`
sessions cannot be resumed past 1 hour.

Python

```python
import asyncio
from google import genai
from google.genai import types

client = genai.Client(http_options={"api_version": "v1beta"})
model = "gemini-live-1"

async def main():
    print(f"Connecting to the service with handle {previous_session_handle}...")
    async with client.aio.live.connect(
        model=model,
        config=types.LiveConnectConfig(
            response_modalities=["AUDIO"],
            session_resumption=types.SessionResumptionConfig(
                # The handle of the session to resume is passed here,
                # or else None to start a new session.
                handle=previous_session_handle
            ),
        ),
    ) as session:
        while True:
            await session.send_client_content(
                turns=types.Content(
                    role="user", parts=[types.Part(text="Hello world!")]
                )
            )
            async for message in session.receive():
                # Periodically, the server will send update messages that may
                # contain a handle for the current state of the session.
                if message.session_resumption_update:
                    update = message.session_resumption_update
                    if update.resumable and update.new_handle:
                        # The handle should be retained and linked to the session.
                        return update.new_handle

                # For the purposes of this example, placeholder input is continually fed
                # to the model. In non-sample code, the model inputs would come from
                # the user.
                if message.server_content and message.server_content.turn_complete:
                    break

if __name__ == "__main__":
    asyncio.run(main())
```

JavaScript

```javascript
import { GoogleGenAI, Modality } from '@google/genai';

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
const model = 'gemini-live-1';

async function live() {
  const responseQueue = [];

  async function waitMessage() {
    let done = false;
    let message = undefined;
    while (!done) {
      message = responseQueue.shift();
      if (message) {
        done = true;
      } else {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }
    return message;
  }

  async function handleTurn() {
    const turns = [];
    let done = false;
    while (!done) {
      const message = await waitMessage();
      turns.push(message);
      if (message.serverContent && message.serverContent.turnComplete) {
        done = true;
      }
    }
    return turns;
  }

console.debug('Connecting to the service with handle %s...', previousSessionHandle)
const session = await ai.live.connect({
  model: model,
  callbacks: {
    onopen: function () {
      console.debug('Opened');
    },
    onmessage: function (message) {
      responseQueue.push(message);
    },
    onerror: function (e) {
      console.debug('Error:', e.message);
    },
    onclose: function (e) {
      console.debug('Close:', e.reason);
    },
  },
  config: {
    responseModalities: [Modality.AUDIO],
    sessionResumption: { handle: previousSessionHandle }
    // The handle of the session to resume is passed here, or else null to start a new session.
  }
});

const inputTurns = 'Hello how are you?';
session.sendClientContent({ turns: inputTurns });

const turns = await handleTurn();
for (const turn of turns) {
  if (turn.sessionResumptionUpdate) {
    if (turn.sessionResumptionUpdate.resumable && turn.sessionResumptionUpdate.newHandle) {
      let newHandle = turn.sessionResumptionUpdate.newHandle
      // ...Store newHandle and start new session with this handle here
    }
  }
}

  session.close();
}

async function main() {
  await live().catch((e) => console.error('got error', e));
}

await main();
```

## Receiving a message before the session disconnects {#goaway-message}

The server sends a [GoAway](/api-reference/live#GoAway) message before a
planned disconnect (such as approaching the maximum session duration or server
maintenance). This message includes [`timeLeft`](/api-reference/live#GoAway),
indicating the remaining time so you can wrap up or open a new session before
the connection terminates. Note that the
[120-second client inactivity timeout](/docs/live-api/session-management#inactivity-timeout)
closes immediately with WebSocket `1008` (`409 ABORTED`) and does **not** send
a `GoAway` message.

Python

```python
while True:
    async for response in session.receive():
        if response.go_away is not None:
            # The connection will soon be terminated; reconnect before time_left expires
            print(response.go_away.time_left)
```

JavaScript

```javascript
const turns = await handleTurn();

for (const turn of turns) {
  if (turn.goAway) {
    console.debug('Time left: %s\n', turn.goAway.timeLeft);
  }
}
```

## Receiving a message when the generation is complete {#generation-complete-message}

The server sends a [generationComplete](/api-reference/live#BidiGenerateContentServerContent)
message that signals that the model finished generating the response.

Python

```python
async for response in session.receive():
    if response.server_content.generation_complete is True:
        # The generation is complete
```

JavaScript

```javascript
const turns = await handleTurn();

for (const turn of turns) {
  if (turn.serverContent && turn.serverContent.generationComplete) {
    // The generation is complete
  }
}
```

## Mid-session instruction and tool updates {#context-updates}

With [`gemini-live-1`](/docs/models/gemini-live-1) and
[`gemini-4-live`](/docs/models/gemini-4-live), you can update
`system_instruction` or replace active `tools` during an open session without
reconnecting. Only fields you provide are updated, and updates run in order
with your other messages. (On the Live Interactions API, send
[`interaction.update`](/docs/live-api/live-interactions#interaction-update) on
API-key authenticated `gemini-live-1` sessions.)

*   **Update system instructions (`system_instruction`):** Overrides the
    initial `system_instruction` from session setup.
*   **Replace or clear tools (`tools`):** Replaces the active tool declarations.
    Pass an empty list (`[]` in Python, `{ tools: [] }` in JavaScript and
    WebSockets) to clear all tools. On `gemini-live-1` with `thinking_level` set
    to `low`, `medium`, or `high`, declare at least one custom function at
    initial session setup if you plan to add or swap custom tools mid-session
    (sessions started with zero custom tools ignore custom functions added later
    under `low`/`medium`/`high` thinking; `minimal` or omitted thinking supports
    adding tools from a tool-less start).

> **Note:**
>
> `system_instruction` and `tools` are part of the model preamble, so update them
> only when needed. To append background context without modifying the preamble or
> triggering a turn, call `send_client_content` with `turn_complete=False`.

Python

```python
# Update system instructions
await session.send_context_update(
    system_instruction="You are a concise VIP concierge."
)

# Replace active tools (pass tools=[] to clear all tools)
await session.send_context_update(tools=[booking_tools])
```

JavaScript

```javascript
// Update system instructions
session.sendContextUpdate({
  systemInstruction: 'You are a concise VIP concierge.',
});

// Replace active tools (pass { tools: [] } to clear all tools)
session.sendContextUpdate({
  tools: { tools: [bookingTools] },
});
```

WebSockets

```json
{
  "contextUpdate": {
    "systemInstruction": {
      "parts": [
        {
          "text": "You are a concise VIP concierge."
        }
      ]
    },
    "tools": {
      "tools": [
        {
          "functionDeclarations": [
            {
              "name": "confirm_booking",
              "description": "Confirms the customer reservation time."
            }
          ]
        }
      ]
    }
  }
}
```

## What's next {#whats-next}

Explore more ways to work with the Live API in the full
[Capabilities](/docs/live-api) guide,
the [Tool use](/docs/live-api/tools) page, or the
[Live API cookbook](https://colab.research.google.com/github/google-gemini/cookbook/blob/main/quickstarts/Get_started_LiveAPI.ipynb).
