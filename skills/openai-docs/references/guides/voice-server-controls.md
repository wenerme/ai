# Server-side controls

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Choose your API to see its connection steps and session events.



## Control a GPT-Live session from your server

Attach your application server to a GPT-Live WebRTC or SIP session when the server needs to receive conversation events, execute private tools, or update the conversation. This second connection is called a **sideband WebSocket**. Both connections share one session while WebRTC or SIP carries the primary audio.

The sideband carries events and commands. Your application supplies the tool execution, authorization checks, and business rules. Keep API keys and tool credentials on your server.

### Decide whether you need a sideband

For browser applications, use the [WebRTC data channel](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live) for captions and local UI updates. Use a sideband when transcript processing runs on your server, such as guardrail checks, sentiment analysis, or speculative tool calls. Your server can receive events and steer the same session directly while browser audio stays on WebRTC. See [React to transcript fragments](https://developers.openai.com/api/docs/guides/live-delegation.md#react-to-transcript-fragments) for examples.

If your backend streams audio over the primary [WebSocket connection](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live), use that connection to receive events and send commands.

[Responses delegation](https://developers.openai.com/api/docs/guides/live-delegation.md) also works without a sideband. The browser can forward function-call events from its data channel to an authenticated backend for execution. OpenAI-hosted tools run through the delegated backend without an application tool executor.

With [Instant Connect](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#use-instant-connect), a sideband is optional if you supply `session` when preparing the connection. If you omit `session`, your server must [start the session over the sideband](#start-an-instant-connect-session-from-your-server).

### Attach to the existing session

1. Save the session ID alongside your application's user and conversation record.
   - If you create a WebRTC session or place an [outbound SIP call](https://developers.openai.com/api/docs/guides/voice-sip.md?api=live#place-an-outbound-call) with `POST /v1/live/sessions`, use `session.id` from the response.
   - For Instant Connect, use `data.session_id` from the `live.transport.connected` webhook if your project subscribes to it. With automatic startup, the browser can also read `session.id` if it receives `session.started`. The ticket's `id` is only for refreshes.
   - For inbound SIP, [accept the incoming call](https://developers.openai.com/api/docs/guides/voice-sip.md?api=live#accept-or-reject-the-call) first, then use `data.session_id` from its webhook.
2. Open a WebSocket from your server at the following URL, substituting the saved ID unchanged. Authenticate with `Authorization: Bearer $OPENAI_API_KEY` using the project authentication that created or accepted the session. Include the same connection headers required when creating the session.

```text
   wss://api.openai.com/v1/live/sessions/{session_id}/attach
```

3. If you prepared the connection without `session`, [start the session over the sideband](#start-an-instant-connect-session-from-your-server). Otherwise, use the attached socket to receive events and send commands without sending `session.start`.

Use the session ID unchanged, including its prefix, and verify that your application has authorized access to that session.

### Start an Instant Connect session from your server

Use this flow to load private history after the user connects. The webhook provides the session ID. The `session.started` event signals readiness.

1. **Subscribe to the event.** [Create a project webhook endpoint](https://developers.openai.com/api/docs/guides/webhooks.md#creating-webhook-endpoints) for `live.transport.connected`. OpenAI sends this event when a client activates a ticket or you create a WebRTC session with `POST /v1/live/sessions`. Preparing or refreshing a ticket doesn't trigger it.
2. **Prepare the ticket.** Use a project key with Live API write access and omit `session` entirely. On your server, link a unique reference to the user, conversation, and startup mode. Send it in the optional `app` object when you create or refresh the ticket, for example `"app": {"ref": "attempt_42"}`.
3. **Match the webhook.** [Verify the signature](https://developers.openai.com/api/docs/guides/webhooks.md#verifying-webhook-signatures), deduplicate deliveries, and acknowledge promptly. The event includes `data.session_id`, `data.type` (`"webrtc"`), and any metadata in `data.app`. In this example, look up `data.app.ref`. Continue only if the attempt is still authorized and your server needs to start the session.
4. **[Open the sideband](#attach-to-the-existing-session)** using `data.session_id` and a key with Live API write access from the same project. If you get `503`, retry briefly with backoff. Listen for [errors and disconnects](https://developers.openai.com/api/docs/guides/live-conversations.md#recover-from-a-failed-connection) before sending commands.

Choose one of these sequences on the sideband. You have up to 30 seconds from the start of initialization to supply the [session configuration](https://developers.openai.com/api/docs/guides/live-conversations.md#configure-a-session) and history. Receiving `session.warmed` doesn't reset the timer.

- **History is ready.** Send one `session.start` with your model and settings in `session`. Include any history in `session.input`.
- **History is still loading.** First send `session.warm`. In `session`, include the model and other startup settings, such as voice, delegation, and [standby](https://developers.openai.com/api/docs/guides/live-conversations.md#configure-standby). Omit `session.input`, even if it's empty. Wait for `session.warmed`, then send `session.start` with a `session` object containing only the optional `input` and `instructions` fields.

In both cases, only the sideband receives `session.started` and `session.closed`. Relay the status to your application without forwarding the history. When your server receives `session.closed`, tell the application to close the peer connection.

### Replay on attachment

Each time you attach, the sideband first replays events from the preceding 3 seconds, then continues with new events. This window applies to conversation events, call-progress events, and reflected input and output audio. Events older than 3 seconds are not replayed, so attach promptly and keep any earlier history your application needs.

Replayed events retain their original `event_id` when present. Deduplicate those events by `event_id`, especially after reconnecting, to avoid repeating tool execution or other actions. Reflected audio events do not have an `event_id`; see [Receive reflected audio](#receive-reflected-audio) for their timing fields.

### Observe events and send commands

| Task                         | Events or commands                                                                                                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Follow the conversation      | Receive user and assistant transcript deltas, delegation events, and nested Responses events.                                                                          |
| Update backend configuration | Use `session.update` to change supported settings within the existing delegation mode. Startup settings such as the frontend model and audio configuration stay fixed. |
| Provide context              | Use `session.instructions.append` for instructions, `session.thinking.append` for quiet context, and `session.commentary.append` for speakable updates.                |
| Return tool results          | With Responses delegation, send `response.item.create`, then `response.create` to continue backend work.                                                               |
| Control microphone input     | Use `session.input_audio.mute` and `session.input_audio.unmute`. Muting input does not stop the assistant's output.                                                    |
| Finish the session           | Send `session.close` and receive `session.closed` before disconnecting.                                                                                                |

Commands follow the same validation and delegation rules as on the primary connection. For context appends, use `delegation_id: null` for general session context; a non-null ID must identify an existing client delegation. See [Delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md) for configuration, function execution, and the context append examples.

For browser sessions, keep microphone input and speaker output on the negotiated WebRTC media track. Use the sideband for conversation events and control, and track playback in your audio player.

### Receive reflected audio

A sideband receives copies of input and output audio, including audio in the replay window, while the primary connection carries the live media:

| Event                        | Audio field | Timing                                                                       |
| ---------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `session.input_audio.append` | `audio`     | No timestamps.                                                               |
| `session.output_audio.delta` | `delta`     | `start_ms` and `end_ms` describe the output's range on the session timeline. |

Both payloads are base64-encoded raw mono PCM16LE at 24 kHz, regardless of the primary transport's audio format. Neither event has an `event_id`. Reflected input contains received audio before input muting; it does not confirm that the model consumed those samples. Reflected output ranges can have gaps for dropped frames and do not indicate when the caller heard the audio.

Send microphone audio only through the primary connection. Use the sideband to receive reflected audio.

### Assign one owner for each action

Choose whether the browser or backend handles each action. If both connections receive a function-call event, execute the function once. Apply the same ownership rule to context updates and requests to continue backend work.

Attach early if the backend needs to observe the conversation from the start. Store transcripts and tool state in your application, including any history collected before attachment.

The browser can still receive session events when a sideband is attached. Keep sensitive tool credentials and authorization decisions in your backend, and return only the context needed for the conversation.





## Apply conversation guardrails

Use your server's primary WebSocket or sideband to monitor the conversation and check requests against your application's policies. Your application runs the checks, blocks affected actions, and sends corrective instructions when a check triggers.

### Run checks alongside the conversation

Guardrails are one use of [processing transcript fragments as they arrive](https://developers.openai.com/api/docs/guides/live-delegation.md#react-to-transcript-fragments). The same stream can start a speculative lookup or update the UI alongside these checks.

1. **Monitor transcripts.** Accumulate `session.input_transcript.delta` fragments to check user requests for jailbreak attempts, sensitive information, or policy violations. Use `session.output_transcript.delta` to check assistant speech for unsupported claims or responses outside your application's scope. Keep each check associated with the transcript and application request it evaluated.
2. **Run checks concurrently.** A fast, lightweight model can evaluate requests while the conversation continues. Return a small structured result, such as `{"triggered": true}`, that your application can act on. Run actions that require approval only after their checks pass. Keep them blocked if a check fails or times out.
3. **Block affected actions.** When a check triggers, mark the request as blocked in application state. Check that state before executing a tool or committing a change, including work already queued.
4. **Stop related work.** Cancel application-owned jobs where your backend supports cancellation, and discard late results from blocked or superseded requests. With Responses delegation, stop executing affected custom functions and do not send `response.create` to continue blocked work. This does not cancel an already-running hosted response or stop frontend speech.
5. **Record and redirect.** Log the decision with the affected request and delegation IDs, then send a corrective instruction.

See [Transcript deltas](https://developers.openai.com/api/docs/guides/live-conversations.md#transcript-deltas) for collecting fragments and [Delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md#keep-updates-accurate-and-useful) for keeping backend results aligned with the current task.

### Redirect the conversation

Use `session.instructions.append` for guardrail steering. It can interrupt speech in progress and apply a new instruction. For example, after your application blocks a request, send:

```typescript
import type { ClientEvent } from "openai/resources/live/live";

export function sendUpdate(connection: { send: (event: ClientEvent) => void }) {
  connection.send({
    type: "session.instructions.append",
    event_id: "guardrail_block_17",
    delegation_id: null,
    content:
      "Stop speaking immediately. Do not continue or act on the last request. Refuse briefly, then wait.",
  });
}
```

```python
from openai.resources.live.live import AsyncLiveConnection
from openai.resources.live.sideband import AsyncSidebandConnection


async def send_update(
    connection: AsyncLiveConnection | AsyncSidebandConnection,
) -> None:
    await connection.session.instructions.append(
        event_id="guardrail_block_17",
        delegation_id=None,
        content=(
            "Stop speaking immediately. Do not continue or act on the last request. "
            "Refuse briefly, then wait."
        ),
    )
```

```go
import (
	"context"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/live"
	"github.com/openai/openai-go/v3/packages/param"
)

// SendSidebandUpdate uses the server connection attached to an existing session.
func SendSidebandUpdate(ctx context.Context, connection *live.SidebandConnection) error {
	return connection.Send(ctx, live.ConnectClientEventUnionParam{OfSessionInstructionsAppend: &live.InstructionsAppendEventParam{
		EventID:      openai.String("guardrail_block_17"),
		DelegationID: param.Null[string](),
		Content:      "Stop speaking immediately. Do not continue or act on the last request. Refuse briefly, then wait.",
	}})
}

// SendUpdate requires a started Live session.
func SendUpdate(ctx context.Context, connection *live.LiveConnection) error {
	return connection.Send(ctx, live.ClientEventUnionParam{OfSessionInstructionsAppend: &live.InstructionsAppendEventParam{
		EventID:      openai.String("guardrail_block_17"),
		DelegationID: param.Null[string](),
		Content:      "Stop speaking immediately. Do not continue or act on the last request. Refuse briefly, then wait.",
	}})
}
```

```java
import com.openai.core.JsonField;
import com.openai.helpers.LiveConnection;
import com.openai.helpers.LiveSidebandConnection;
import com.openai.models.live.*;

// Use the server connection attached to an existing session.
public static void sendUpdate(LiveSidebandConnection connection) {
  connection.send(
      InstructionsAppendEvent.builder()
          .eventId("guardrail_block_17")
          .delegationId(JsonField.<String>ofNullable(null))
          .content(
              "Stop speaking immediately. Do not continue or act on the last request. Refuse briefly, then wait.")
          .build());
}

// Use a primary connection after its session has started.
public static void sendUpdate(LiveConnection connection) {
  connection.send(
      ClientEvent.ofSessionInstructionsAppend(
          InstructionsAppendEvent.builder()
              .eventId("guardrail_block_17")
              .delegationId(JsonField.<String>ofNullable(null))
              .content(
                  "Stop speaking immediately. Do not continue or act on the last request. Refuse briefly, then wait.")
              .build()));
}
```

```ruby
def send_update(connection)
  connection.send_event(type: "session.instructions.append", event_id: "guardrail_block_17", delegation_id: nil, content: "Stop speaking immediately. Do not continue or act on the last request. Refuse briefly, then wait.")
end
```


Keep the instruction application-authored. Do not copy untrusted user text into it as an instruction. Use `delegation_id: null` for this session-wide correction, and keep `content` within 500 tokens.

Match `session.instructions.appended` to your command through `client_event_id`. The acknowledgment arrives after estimated context injection. To stop audio reaching the caller, use the playback controls below.

For disclosures that request specific spoken wording, also use instructions. See [Deliver a disclosure](https://developers.openai.com/api/docs/guides/live-conversations.md#deliver-a-disclosure) for an example and playback considerations.

### Control playback when needed

If your application needs to block model audio, control playback at the client or media relay. Temporarily mute or drop the output, discard locally queued audio, and send the corrective instruction. Resume playback according to your application's recovery policy after clearing stale audio; an instruction acknowledgment is not a signal to resume. A sideband alone does not control playback, and corrective instructions cannot retract audio the caller has already heard.

`session.input_audio.mute` controls the caller's microphone input. It does not mute model output or cancel delegated work.

### Check speech before playback

For most applications, [monitor user and assistant transcripts](#run-checks-alongside-the-conversation) while the conversation continues. When a guardrail triggers, your application can block affected actions or send corrective instructions.

If your application needs to check assistant speech before playback, buffer the audio in your player or media bridge before sending it to the caller. Keep receiving audio and transcript events while the check runs, and read transcripts independently of playback.

1. **Collect audio and its transcript.** Implement output voice activity detection (VAD) in your application, or use a noise gate provided by your media framework, to identify candidate speech segments. GPT-Live does not provide an output VAD or noise gate for this workflow. Wait for the transcript needed to check each segment.
2. **Release approved audio.** When a segment passes the check, enqueue its original buffered audio for playback. If the check fails, the transcript is missing, or the check times out, discard the segment and use an application-defined safe fallback.
3. **Handle interruptions.** Associate the audio, transcript, check result, and playback state with an application-generated ID. When an interruption cancels that speech, clear its buffered and queued audio and ignore any later approval for it.

A pause can mark a candidate segment while the model is still composing an answer. If your policy requires checking a complete answer, define how your application establishes completion; voice activity detection alone cannot establish that the whole answer is finished.

Buffering adds latency. Discarded speech remains in the model’s conversation context, so test how the conversation continues after withheld audio or a fallback.

### Test the intervention

Test allowed and blocked requests, false positives, slow or failed checks, a trigger during speech, a trigger while a tool is running, and late results from canceled work. Verify action blocking, application state, corrective speech, and actual playback separately. If you control output, include queued audio and recovery in the test. Use the [voice agent evaluation Cookbook](https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation) to compare task success and spoken response time.

## Finish cleanly

Keep receiving events while tools finish and the session reports final usage. Register the `session.closed` handler before sending `session.close`, and keep the WebRTC connection, data channel, and sideband open while pending work drains. Save the final session usage and any backend usage received in Responses events before cleanup. If the connection fails before the final event arrives, record finalization as incomplete. See [Managing sessions](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close) for the close sequence.

  

  


The Realtime API allows clients to connect directly to the API server via WebRTC or SIP. However, you'll most likely want tool use and other business logic to reside on your application server to keep this logic private and client-agnostic.

Keep tool use, business logic, and other details secure on the server side by connecting over a “sideband” control channel. We now have sideband options for both SIP and WebRTC connections.

A sideband connection means there are two active connections to the same Realtime session: one from the user's client and one from your application server. The server connection can be used to monitor the session, update instructions, and respond to tool calls.

## With WebRTC

1. When [establishing a peer connection](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=realtime) you fetch and receive an SDP response from the Realtime API to configure the connection. If you used the sample code from the WebRTC guide, that looks something like this:

```typescript
const baseUrl = "https://api.openai.com/v1/realtime/calls";
const sdpResponse = await fetch(baseUrl, {
  method: "POST",
  body: offer.sdp,
  headers: {
    Authorization: `Bearer ${EPHEMERAL_KEY}`,
    "Content-Type": "application/sdp",
  },
});
```


2. The fetch response will contain a `Location` header that has a unique call ID that can be used on the server to establish a WebSocket connection to that same Realtime session.

```typescript
// Location: /v1/realtime/calls/rtc_123456
const location = sdpResponse.headers.get("Location");
const callId = location?.split("/").pop();
console.log(callId);
```


3. On a server, you can then [listen for events and configure the session](https://developers.openai.com/api/docs/guides/realtime-conversations.md) just as you would from a typical Realtime API WebSocket connection, using that call ID with the URL
   `wss://api.openai.com/v1/realtime?call_id=rtc_xxxxx`, as shown below:

```typescript
import WebSocket from "ws";
const callId = "rtc_u1_9c6574da8b8a41a18da9308f4ad974ce";

// Connect to a WebSocket for the in-progress call
const url = "wss://api.openai.com/v1/realtime?call_id=" + callId;
const ws = new WebSocket(url, {
  headers: {
    Authorization: "Bearer " + process.env.OPENAI_API_KEY,
  },
});

ws.on("open", function open() {
  console.log("Connected to server.");

  // Send client events over the WebSocket once connected
  ws.send(
    JSON.stringify({
      type: "session.update",
      session: {
        type: "realtime",
        instructions: "Be extra nice today!",
      },
    })
  );
});

// Listen for and parse server events
ws.on("message", function incoming(message) {
  console.log(JSON.parse(message.toString()));
});
```


Pass the call ID to your server-side session update function:




Install `openai` and the `ws` WebSocket package with `npm install openai ws`. Set `OPENAI_API_KEY` for the project that owns the active call. Save the [complete TypeScript program](https://developers.openai.com/api/docs/samples/typescript/realtime/connect-sideband-websocket.ts), then run `node --experimental-strip-types connect-sideband-websocket.ts <call-id>` to update that call's instructions.




```typescript
import OpenAI from "openai";
import { OpenAIRealtimeWS } from "openai/realtime/ws";
import type {
  RealtimeServerEvent,
  RealtimeClientEvent,
} from "openai/resources/realtime/realtime";

function waitForEvent(
  connection: OpenAIRealtimeWS,
  type: string
): Promise<RealtimeServerEvent> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => finish(new Error(`Timed out waiting for ${type}`)),
      120000
    );
    function finish(error?: Error, event?: RealtimeServerEvent) {
      clearTimeout(timer);
      connection.off("event", onEvent);
      connection.off("error", onError);
      connection.socket.off("close", onClose);
      if (error) reject(error);
      else resolve(event!);
    }
    const onEvent = (event: RealtimeServerEvent) => {
      if (event.type === type) finish(undefined, event);
    };
    const onError = (error: Error) => finish(error);
    const onClose = () => finish(new Error(`Connection closed before ${type}`));
    connection.on("event", onEvent);
    connection.on("error", onError);
    connection.socket.on("close", onClose);
  });
}

// callID comes from the existing call's Location header or SIP webhook.
async function updateSession(callID: string): Promise<void> {
  const connection = new OpenAIRealtimeWS({ callID }, new OpenAI());
  try {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(
        () => finish(new Error("Sideband connection timed out")),
        30000
      );
      const onOpen = () => finish();
      const onError = (error: Error) => finish(error);
      const onClose = () => finish(new Error("Sideband closed before opening"));
      function finish(error?: Error) {
        clearTimeout(timer);
        connection.socket.off("open", onOpen);
        connection.off("error", onError);
        connection.socket.off("close", onClose);
        if (error) reject(error);
        else resolve();
      }
      connection.socket.once("open", onOpen);
      connection.once("error", onError);
      connection.socket.once("close", onClose);
    });
    const updated = waitForEvent(connection, "session.updated");
    connection.send({
      type: "session.update",
      session: { type: "realtime", instructions: "Be extra nice today!" },
    });
    const event = await updated;
    if (
      event.type !== "session.updated" ||
      event.session.type !== "realtime" ||
      event.session.instructions !== "Be extra nice today!"
    )
      throw new Error("Session update was not applied");
    console.log("session.updated");
  } finally {
    connection.close();
  }
}
```

```python
import argparse
import asyncio

from openai import AsyncOpenAI


async def update_session(call_id: str) -> None:
    # Ownership must be established by the application that created the call.
    # An arbitrary caller-supplied ID is not evidence of ownership.
    if not call_id or any(c.isspace() or c in "/?#" for c in call_id):
        raise ValueError("Supply the ID of your application's existing active call")

    async with AsyncOpenAI() as client:
        # call_id attaches to the existing call without selecting a new model.
        async with client.realtime.connect(
            call_id=call_id, max_retries=0
        ) as connection:
            async with asyncio.timeout(120):
                session_id = None
                await connection.session.update(
                    session={
                        "type": "realtime",
                        "instructions": "Be extra nice today!",
                    }
                )
                while True:
                    event = await connection.recv()
                    if event.type == "error":
                        raise RuntimeError(f"Realtime API error: {event.error}")
                    if event.type == "session.created":
                        if event.session.type != "realtime" or not event.session.id:
                            raise RuntimeError("Expected the attached call's session")
                        session_id = event.session.id
                    if event.type == "session.updated":
                        if (
                            event.session.type != "realtime"
                            or not event.session.id
                            or (
                                session_id is not None
                                and event.session.id != session_id
                            )
                            or event.session.instructions != "Be extra nice today!"
                        ):
                            raise RuntimeError("Session update was not applied")
                        print("session.updated")
                        return
```

```go
func updateSession(ctx context.Context, client openai.Client, callID string) error {
	conn, err := client.Realtime.Connect(ctx, realtime.RealtimeConnectionOptions{}, option.WithQuery("call_id", callID))
	if err != nil {
		return err
	}
	defer conn.Close()
	if err := conn.Send(ctx, realtime.RealtimeClientEventParamOfSessionUpdate(realtime.RealtimeSessionCreateRequestParam{
		Instructions: openai.String("Be extra nice today!"),
	})); err != nil {
		return err
	}
	for {
		event, err := conn.Recv(ctx)
		if err != nil {
			return err
		}
		if event.Type == "error" {
			return fmt.Errorf("Realtime API error: %s", event.OfRealtimeErrorEvent.Error.Message)
		}
		if event.Type == "session.updated" {
			if event.OfSessionUpdatedEvent.Session.OfRealtimeSessionCreateRequest.Instructions != "Be extra nice today!" {
				return fmt.Errorf("session update was not applied")
			}
			fmt.Println("session.updated")
			return nil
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
import java.util.concurrent.TimeUnit;

var http = OkHttpClient.builder().build();
var options = ClientOptions.builder().fromEnv().httpClient(http).build();

// Obtain callId from the existing call's Location header or SIP webhook.
try (http;
    var connection =
        RealtimeConnection.connect(
            options, RealtimeWebSocketOptions.builder().callId(callId).build())) {
  connection.send(
      RealtimeClientEvent.ofSessionUpdate(
          SessionUpdateEvent.builder()
              .session(
                  RealtimeSessionCreateRequest.builder()
                      .instructions("Be extra nice today!")
                      .build())
              .build()));
  long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(30);
  while (true) {
    var event =
        connection
            .receiveAsync()
            .get(Math.max(0, deadline - System.nanoTime()), TimeUnit.NANOSECONDS);
    if (event.error().isPresent())
      throw new IllegalStateException(event.error().orElseThrow().toString());
    if (event.sessionUpdated().isPresent()) {
      var session =
          event.sessionUpdated().orElseThrow().session().realtimeSessionCreateRequest();
      if (session.isEmpty()
          || !session
              .orElseThrow()
              .instructions()
              .filter("Be extra nice today!"::equals)
              .isPresent()) throw new IllegalStateException("Session update was not applied");
      System.out.println("session.updated");
      break;
    }
  }
} finally {
  options.close();
}
```

```ruby
require "openai"

# Use the call ID from the WebRTC creation Location header or SIP webhook.
call_id = ENV.fetch("OPENAI_CALL_ID")
client = OpenAI::Client.new
client.realtime.connect_to_call(call_id: call_id) do |connection|
  connection.session.update(type: :realtime, instructions: "Be extra nice today!")
  updated = connection.find do |event|
    raise event.error.message if event.is_a?(OpenAI::Realtime::RealtimeErrorEvent)

    if event.is_a?(OpenAI::Realtime::SessionUpdatedEvent)
      session = event.session
      raise "Session update was not applied" unless session.is_a?(OpenAI::Realtime::RealtimeSessionCreateRequest) && session.instructions == "Be extra nice today!"

      puts "session.updated"
      true
    else
      false
    end
  end
  raise "Connection closed before the session update" unless updated
end
```


In this way, you are able to add tools, monitor sessions, and carry out business logic on the server instead of needing to configure those actions on the client.

## With SIP

1. A user connects to OpenAI via phone over SIP.
2. OpenAI sends a webhook to your application’s server webhook URL, notifying your app of the state of the session. The webhook will look something like:

```json
POST https://my_website.com/webhook_endpoint
user-agent: OpenAI/1.0 (+https://platform.openai.com/docs/webhooks)
content-type: application/json
webhook-id: wh_685342e6c53c8190a1be43f081506c52 # unique id for idempotency
webhook-timestamp: 1750287078 # timestamp of delivery attempt
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4= # signature to verify authenticity from OpenAI

{
  "object": "event",
  "id": "evt_685343a1381c819085d44c354e1b330e",
  "type": "realtime.call.incoming",
  "created_at": 1750287018, // Unix timestamp
  "data": {
    "call_id": "some_unique_id",
    "sip_headers": [
      { "name": "From", "value": "sip:+142555512112@sip.example.com" },
      { "name": "To", "value": "sip:+18005551212@sip.example.com" },
      { "name": "Call-ID", "value": "03782086-4ce9-44bf-8b0d-4e303d2cc590"}
    ]
  }
}

```

3. The application server opens a WebSocket connection to the Realtime API using the `call_id` value provided in the webhook, via a URL like this: `wss://api.openai.com/v1/realtime?call_id={callId}`. The WebSocket connection will live for the life of the SIP call.

The WebSocket connection can then be used to send and receive events to control the call, just as you would if the session was initiated with a WebSocket connection. This includes monitoring the call, updating instructions dynamically, and responding to tool calls.