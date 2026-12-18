# Managing GPT-Live sessions

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

After [connecting to GPT-Live](https://developers.openai.com/api/docs/guides/live.md), use session events to add context, display transcripts, and manage the connection. GPT-Live can listen and speak at the same time. Track transcript text, played audio, and backend task progress separately so your interface can show what the assistant is saying and what work is still running.

Most procedures in this guide assume your connection has emitted `session.started`. For WebRTC sessions configured to wait for speech, see [Managing idle sessions](#managing-idle-sessions). See [Connections](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live) for connection setup and audio streaming, and [Delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md) for backend work.





## Configure a session

Choose the model, voice, reply timing, and delegation mode when you create the session. Give the model instructions for the conversation and include relevant history. GPT-Live manages context automatically as the conversation grows.

### Configuration fields

| Setting      | Configure at startup                                                                                | Change during the session                            |
| ------------ | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Model        | Set the required `model`.                                                                           | Start a new session to change it.                    |
| Instructions | Set `instructions` for conversation behavior, up to 16,384 tokens.                                  | Add instructions with `session.instructions.append`. |
| History      | Set `input` to relevant prior text messages. It defaults to `[]`.                                   | Add context with append events.                      |
| Voice        | Set `audio.output.voice` to a supported voice or authorized custom voice. The default is `marin`.   | Start a new session to change it.                    |
| Reply timing | Set `speech_eagerness` to `low`, `medium` (default), or `high`.                                     | Start a new session to change it.                    |
| Delegation   | Set `delegation.type` to `client` or `responses`. Omitted or `null` delegation selects client mode. | Update Responses settings within the existing mode.  |
| Storage      | Set `store` to `true` to make the session available for forking. It defaults to `false`.            | Choose at startup.                                   |

### Choose when to start a reply

Set `session.speech_eagerness` at startup to control how readily GPT-Live starts a reply during a pause. To change how fast GPT-Live speaks, [prompt for a different pace](https://developers.openai.com/api/docs/guides/live-prompting.md#pace).

- `"low"` gives callers more time to finish. Use it when callers pause between groups of digits in an order number.
- `"medium"` is the default when you omit the field.
- `"high"` encourages earlier replies. Use it for short exchanges, such as a series of yes-or-no questions.

For WebRTC, include `speech_eagerness` in the `session` object you send to `POST /v1/live/sessions`. This excerpt shows the model and reply timing settings.

```json
{
  "session": {
    "model": "gpt-live-1.2",
    "speech_eagerness": "high"
  }
}
```

For WebSocket, set the field in the first `session.start` event. For an inbound SIP call, set it in `session` when you accept the call.

Read the active value from `event.session.speech_eagerness` on `session.started`. To [compare reply timing](https://developers.openai.com/api/docs/guides/live-prompting.md#patience), start a new session for each setting.

### Voice options

Choose a voice when you create the session. Set `audio.output.voice` to the API name, such as `"luciernaga"` for Luciérnaga. You can use any API name in the table, including those omitted from the schema suggestions.

| Voice      | API name     | Language         | Regional influence | Presentation | Source    |
| ---------- | ------------ | ---------------- | ------------------ | ------------ | --------- |
| Yomna      | `yomna`      | Arabic           | Egyptian           | Feminine     | Natural   |
| Nader      | `nader`      | Arabic           | Egyptian           | Masculine    | Natural   |
| Pearl      | `pearl`      | English          | Australian         | Feminine     | Natural   |
| Quartz     | `quartz`     | English          | Australian         | Feminine     | Generated |
| Ripple     | `ripple`     | English          | Australian         | Masculine    | Natural   |
| Halo       | `halo`       | English          | British            | Feminine     | Natural   |
| Vesper     | `vesper`     | English          | British            | Masculine    | Natural   |
| Aabha      | `aabha`      | English          | Indian             | Feminine     | Natural   |
| Willow     | `willow`     | English          | Irish              | Feminine     | Natural   |
| Stone      | `stone`      | English          | Irish              | Masculine    | Natural   |
| Gleam      | `gleam`      | English          | North American     | Feminine     | Natural   |
| Meridian   | `meridian`   | English          | North American     | Masculine    | Natural   |
| Bossa      | `bossa`      | Portuguese       | Brazilian          | Feminine     | Natural   |
| Tempo      | `tempo`      | Portuguese       | Brazilian          | Masculine    | Natural   |
| Beacon     | `beacon`     | English          | Filipino           | Masculine    | Generated |
| Delta      | `delta`      | English          | Southern U.S.      | Feminine     | Generated |
| Cinder     | `cinder`     | English          | Southern U.S.      | Masculine    | Generated |
| Calandria  | `calandria`  | Spanish          | Argentine          | Feminine     | Natural   |
| Compás     | `compas`     | Spanish          | Argentine          | Masculine    | Natural   |
| Hornero    | `hornero`    | Spanish          | Argentine          | Masculine    | Natural   |
| Luciérnaga | `luciernaga` | Spanish          | Mexican            | Feminine     | Natural   |
| Destello   | `destello`   | Spanish          | Mexican            | Masculine    | Natural   |
| Senda      | `senda`      | Spanish          | Spain              | Feminine     | Natural   |
| Lino       | `lino`       | Spanish          | Spain              | Masculine    | Natural   |
| Nuri       | `nuri`       | German           | Unspecified        | Feminine     | Natural   |
| Juni       | `juni`       | German           | Unspecified        | Feminine     | Natural   |
| Flitz      | `flitz`      | German           | Unspecified        | Masculine    | Natural   |
| Brise      | `brise`      | French           | Unspecified        | Feminine     | Natural   |
| Sillage    | `sillage`    | French           | Unspecified        | Masculine    | Natural   |
| Nira       | `nira`       | Hindi            | Unspecified        | Feminine     | Natural   |
| Harema     | `harema`     | Japanese         | Unspecified        | Feminine     | Natural   |
| Shida      | `shida`      | Japanese         | Unspecified        | Masculine    | Natural   |
| Noeul      | `noeul`      | Korean           | Unspecified        | Feminine     | Natural   |
| Sandeul    | `sandeul`    | Korean           | Unspecified        | Masculine    | Natural   |
| Bailin     | `bailin`     | Mandarin Chinese | Unspecified        | Feminine     | Natural   |
| Tanyang    | `tanyang`    | Mandarin Chinese | Unspecified        | Masculine    | Natural   |
| Yaz        | `yaz`        | Turkish          | Unspecified        | Feminine     | Natural   |
| Orkun      | `orkun`      | Turkish          | Unspecified        | Masculine    | Natural   |

Regional influence describes a voice’s speaking style. Test the voice with the languages and pronunciation your application needs. To create a voice from a text description or an approved recording, see [Custom voices](https://developers.openai.com/api/docs/guides/custom-voices.md).





For WebSocket, choose `audio.format` at startup. The same format applies to input and output audio for the session. To use another format, start a new session. WebRTC negotiates its audio format during connection setup, so leave `audio.format` out of WebRTC requests. See [WebSocket audio formats](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live) for supported formats and streaming details.

### Update a live session

Use `session.update` for changes to `session.delegation.responses` in a session already using Responses delegation. Send only the settings you want to change; omitted settings retain their values. See [Configure Responses delegation](https://developers.openai.com/api/docs/guides/live-delegation.md#configure-responses-delegation) for the settings and update workflow.

Choose the delegation mode and the fields `model`, `instructions`, `input`, `audio`, `speech_eagerness`, and `store` at startup. Use `session.update` only for the supported Responses settings described above; other configuration fields are rejected. To switch delegation modes, create a new session. At startup, `delegation: null` selects client delegation rather than restoring default Responses settings.

A successful update emits `session.updated` with the resulting session configuration. Match it to your outgoing `event_id` through `client_event_id`. Handle [rejected commands](#handle-rejected-commands) in the same event loop. Track backend work and spoken output through their own events.

## Provide history and context

Use startup history to resume a topic, and append relevant context as the conversation continues. Keep trusted application instructions separate from user messages and factual results.

### Seed a session with prior conversation

Include prior text messages in `session.input` when you create the session. For example, add this `input` field to your [session creation configuration](https://developers.openai.com/api/docs/guides/live.md#connect-your-first-session):

```typescript
export const session = {
  model: "gpt-live-1.1",
  input: [
    {
      type: "message",
      role: "user",
      content: [
        {
          type: "input_text",
          text: "I need help with my recent order.",
        },
      ],
    },
    {
      type: "message",
      role: "assistant",
      content: [
        {
          type: "output_text",
          text: "What is the order number?",
        },
      ],
    },
  ],
};
```

```python
from openai.types.live.session_config_param import SessionConfigParam

session: SessionConfigParam = {
    "model": "gpt-live-1.1",
    "input": [
        {
            "type": "message",
            "role": "user",
            "content": [
                {"type": "input_text", "text": "I need help with my recent order."}
            ],
        },
        {
            "type": "message",
            "role": "assistant",
            "content": [{"type": "output_text", "text": "What is the order number?"}],
        },
    ],
}
```

```go
import (
	"github.com/openai/openai-go/v3/live"
)

var session = live.SessionConfigParam{Model: "gpt-live-1.1", Input: []live.InitialItemUnionParam{
	{OfUser: &live.InitialItemUserParam{Content: []live.InitialItemUserContentParam{{Text: "I need help with my recent order."}}}},
	{OfAssistant: &live.InitialItemAssistantParam{Content: []live.InitialItemAssistantContentUnionParam{{OfOutputText: &live.InitialItemAssistantContentOutputTextParam{Text: "What is the order number?"}}}}},
}}
```

```java
import com.openai.models.live.*;

var session =
    SessionConfig.builder()
        .model("gpt-live-1.1")
        .addInput(
            InitialItem.User.builder()
                .addContent(
                    InitialItem.User.Content.builder()
                        .text("I need help with my recent order.")
                        .build())
                .build())
        .addInput(
            InitialItem.Assistant.builder()
                .addContent(
                    InitialItem.Assistant.Content.ofOutputText(
                        InitialItem.Assistant.Content.OutputText.builder()
                            .text("What is the order number?")
                            .build()))
                .build())
        .build();
```

```ruby
require "openai"
session = OpenAI::Models::Live::SessionConfig.new(
  model: "gpt-live-1.1", input: [
    {
      type: :message,
      role: :user,
      content: [
        {
          type: :input_text,
          text: "I need help with my recent order."
        }
      ]
    }, {
      type: :message,
      role: :assistant,
      content: [
        {
          type: :output_text,
          text: "What is the order number?"
        }
      ]
    }
  ]
)
```


The list accepts up to 128 messages and 8,192 combined tokens. Each message has one text part and one of these roles: `developer`, `user`, or `assistant`. Developer and user messages use `input_text`; assistant messages use `text` or `output_text`. Put trusted application instructions in `instructions` or a developer message.

Select the text history needed for the next interaction and supply it at startup. During the session, add updates with the context events below. Send backend-specific items, such as tool results, through the [delegation workflow](https://developers.openai.com/api/docs/guides/live-delegation.md).

### Understand when context reaches the model

Put any context the model needs from the start in `input`; the full field is available when the session starts.

During a running session, `session.instructions.append`, `session.thinking.append`, and `session.commentary.append` add context over time. The acknowledgment arrives when the session timeline reaches the estimated end of the added context. Its `start_ms` and `end_ms` estimate where that update falls on the session timeline.

These times describe context delivery, not speech or playback. The model may still respond before it has used the whole update. When an action depends on a new instruction or fact, verify the resulting behavior in your application.

If the session timeline stops, the acknowledgment can remain pending. Match acknowledgments to the outgoing `event_id` through `client_event_id`, and keep handling errors while you wait. Closing the session returns errors for appends that are still pending.

### Add context during the conversation

When your backend starts looking up a booking, send the progress update with `session.thinking.append`. Once the backend confirms the booking, use `session.commentary.append` to give the caller the result.

When a caller [stops or resumes sharing video](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#keep-the-conversation-in-sync), use `session.instructions.append` to tell GPT-Live how to distinguish earlier images from the current view.

Choose an event based on how the model should use the update:

- `session.instructions.append`: add trusted application instructions that influence behavior and speech.
- `session.thinking.append`: add factual context without asking the model to say it immediately.
- `session.commentary.append`: provide information for the model to say aloud, which it may paraphrase.

Each event takes plain-string `content` of up to 500 tokens and a required `delegation_id`. Use `null` for session-wide context. For example, send this after your application has verified the user's acceptance and started the lookup:

```typescript
import type { ClientEvent } from "openai/resources/live/live";

export function sendUpdate(connection: { send: (event: ClientEvent) => void }) {
  connection.send({
    type: "session.thinking.append",
    event_id: "context_1",
    delegation_id: null,
    content:
      "The user has already accepted the terms. The account lookup is still running.",
  });
}
```

```python
from openai.resources.live.live import AsyncLiveConnection
from openai.resources.live.sideband import AsyncSidebandConnection


async def send_update(
    connection: AsyncLiveConnection | AsyncSidebandConnection,
) -> None:
    await connection.session.thinking.append(
        event_id="context_1",
        delegation_id=None,
        content=(
            "The user has already accepted the terms. The account lookup is still "
            "running."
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

// SendUpdate requires a started Live session.
func SendUpdate(ctx context.Context, connection *live.LiveConnection) error {
	return connection.Send(ctx, live.ClientEventUnionParam{OfSessionThinkingAppend: &live.ThinkingAppendEventParam{
		EventID:      openai.String("context_1"),
		DelegationID: param.Null[string](),
		Content:      "The user has already accepted the terms. The account lookup is still running.",
	}})
}
```

```java
import com.openai.core.JsonField;
import com.openai.helpers.LiveConnection;
import com.openai.models.live.*;

public static void sendUpdate(LiveConnection connection) {
  connection.send(
      ClientEvent.ofSessionThinkingAppend(
          ThinkingAppendEvent.builder()
              .eventId("context_1")
              .delegationId(JsonField.<String>ofNullable(null))
              .content(
                  "The user has already accepted the terms. The account lookup is still running.")
              .build()));
}
```

```ruby
def send_update(connection)
  connection.send_event(type: "session.thinking.append", event_id: "context_1", delegation_id: nil, content: "The user has already accepted the terms. The account lookup is still running.")
end
```


Handle `session.thinking.appended` with `client_event_id: "context_1"`, or the corresponding error, to track this update. See [Understand when context reaches the model](#understand-when-context-reaches-the-model) for acknowledgment timing.

The assistant may repeat information supplied through any of these events. Send only information suitable for the conversation, and keep credentials and secrets in your backend. Use `session.instructions.append` for behavior defined by your application. Supply factual tool results as context, and enforce permissions and required confirmations in application code.

For page navigation, selections, and other UI changes, see [Share UI context](https://developers.openai.com/api/docs/guides/live-delegation.md#share-ui-context) for concise updates that help GPT-Live understand what the user is referring to.

For an update about a specific backend task, use the ID of the relevant client delegation. A delegation ID identifies the Live task; Responses response IDs and tool call IDs identify different objects. See [Send the right kind of update](https://developers.openai.com/api/docs/guides/live-delegation.md#send-the-right-kind-of-update) for the workflow.

When your application detects a problem, send a short correction through the session’s primary WebSocket or a [sideband WebSocket](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#decide-whether-you-need-a-sideband). See [Apply conversation guardrails](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#apply-conversation-guardrails) for checks, action controls, and playback handling.












## Manage speech and transcripts

### Transcript deltas

Listen for `session.input_transcript.delta` for user speech and `session.output_transcript.delta` for assistant speech. Each event contains a text fragment and its interval on the session timeline:

```json
{
  "type": "session.input_transcript.delta",
  "event_id": "event_transcript_1",
  "delta": "What is",
  "start_ms": 1000,
  "end_ms": 1200
}
```

Append each speaker’s `delta` fragments exactly as received, preserving spaces and repeated words. Retain their `start_ms` and `end_ms`. These values are milliseconds from the start of the session. The example above covers the interval from 1,000 ms up to, but excluding, 1,200 ms. They describe approximate fragment timing rather than exact word boundaries; use them instead of packet arrival times to organize the transcript.

Transcript events arrive for intervals that contain text, and delivery can be uneven. A fragment may contain only part of a sentence; a gap in delivery may be a network delay. Transcript deltas have no item ID or event that marks a completed conversational turn, so your application decides how to group them for display.

Processing transcript fragments is optional. You can use them to update your UI, run checks, or start work early while the conversation continues. For lightweight checks, consider a small model such as `gpt-5.6-luna` with low reasoning effort. See [React to transcript fragments](https://developers.openai.com/api/docs/guides/live-delegation.md#react-to-transcript-fragments) for examples and connection guidance.

Use [transcript guardrails](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#run-checks-alongside-the-conversation) to monitor the conversation and trigger interventions while speech continues. If your application needs to check assistant speech before playback, see [Check speech before playback](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#check-speech-before-playback) for buffering, approval, interruption, and recovery handling.





Keep transcript timing separate from audio playback. WebSocket `session.output_audio.delta` events have no timing fields or output-audio-done event; WebRTC delivers audio through its media track. See [Connections](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live) for audio handling.

For details the transcript can miss, such as an intermittent rattle or how a learner pronounced a word, your application can [analyze a short clip of caller audio](https://developers.openai.com/api/docs/guides/live-delegation.md?delegation-mode=client#analyze-caller-audio-without-waiting-for-delegation).





### Display captions

GPT-Live is full duplex: the caller and assistant can speak at the same time. Update their captions independently so both speakers’ text can keep growing during overlapping speech.

If your app uses chat bubbles, the fragments “I’d like” and “ to change my booking” can appear in one caller bubble. If the assistant says “Sure” while the caller continues, show that acknowledgment separately while allowing the caller’s bubble to keep growing. Keep the original fragments and timestamps so text that arrives later can update the appropriate bubble.

Use `session.output_transcript.delta` for spoken captions and show backend updates separately. Keep decisions about running tools or canceling work in your application’s task logic, separate from how you group text for display.

### Control microphone input

Send `session.input_audio.mute` to mute input without ending the session:

```typescript
import type { ClientEvent } from "openai/resources/live/live";

export function sendUpdate(connection: { send: (event: ClientEvent) => void }) {
  connection.send({
    type: "session.input_audio.mute",
    event_id: "mute_1",
  });
}
```

```python
from openai.resources.live.live import AsyncLiveConnection
from openai.resources.live.sideband import AsyncSidebandConnection


async def send_update(
    connection: AsyncLiveConnection | AsyncSidebandConnection,
) -> None:
    await connection.session.input_audio.mute(
        event_id="mute_1",
    )
```

```go
import (
	"context"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/live"
)

// SendUpdate requires a started Live session.
func SendUpdate(ctx context.Context, connection *live.LiveConnection) error {
	return connection.Send(ctx, live.ClientEventUnionParam{OfSessionInputAudioMute: &live.InputAudioMuteEventParam{
		EventID: openai.String("mute_1"),
	}})
}
```

```java
import com.openai.helpers.LiveConnection;
import com.openai.models.live.*;

public static void sendUpdate(LiveConnection connection) {
  connection.send(
      ClientEvent.ofSessionInputAudioMute(
          InputAudioMuteEvent.builder().eventId("mute_1").build()));
}
```

```ruby
def send_update(connection)
  connection.send_event(type: "session.input_audio.mute", event_id: "mute_1")
end
```


Wait for `session.input_audio.muted` with `client_event_id: "mute_1"` before treating the command as accepted. To resume input, send `session.input_audio.unmute` and wait for `session.input_audio.unmuted`. Handle errors for either command.

Muting input leaves the session running: the model can keep generating speech, and delegated work can continue. Use your application’s microphone capture and audio player controls when you also need to stop local recording or playback.

### Greet before the caller speaks

For best results when GPT-Live should open the conversation, include greeting instructions in a `developer` message in `session.input` when you create the session. On WebSocket, include the message in the `session.start` event. This makes the greeting instructions available from the start.

Specify the language, what the assistant should say, and that it should begin immediately, then pause to listen. Use the application’s chosen greeting language until the caller speaks. For example, use this text for the developer message:

> Greet the caller now in English. Introduce yourself as the support assistant and ask how you can help. Then pause and listen.

1. Add the message to `session.input` with `role: "developer"` and one `input_text` content part. See [Seed a session with prior conversation](#seed-a-session-with-prior-conversation) for the message format.
2. After `session.started`, keep input audio running, including silence before the caller speaks. On WebSocket, continue sending `session.input_audio.append`. On WebRTC, keep the input audio track active.
3. Check the output audio and transcript to verify that the assistant greeted the caller. Startup instructions can improve greeting behavior, but do not guarantee that the model will speak.

For predictable greeting playback, exact wording, or a known playback-completion point, play a verified recording or rendered clip through your application and [control GPT-Live playback while it plays](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#control-playback-when-needed). Test greetings in the languages you support, including when the caller starts speaking during the greeting. See [Prompting voice models](https://developers.openai.com/api/docs/guides/live-prompting.md) for prompt design.

### Deliver a disclosure

Use `session.instructions.append` to request specific spoken wording for a disclosure. `session.commentary.append` may paraphrase the text. After `session.started`, for example, send:

```typescript
import type { ClientEvent } from "openai/resources/live/live";

export function sendUpdate(connection: { send: (event: ClientEvent) => void }) {
  connection.send({
    type: "session.instructions.append",
    event_id: "disclosure_1",
    delegation_id: null,
    content:
      "Immediately say the following disclosure exactly and in full before responding to the caller: This call may be recorded for quality and training purposes.",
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
        event_id="disclosure_1",
        delegation_id=None,
        content=(
            "Immediately say the following disclosure exactly and in full before "
            "responding to the caller: This call may be recorded for quality and "
            "training purposes."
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

// SendUpdate requires a started Live session.
func SendUpdate(ctx context.Context, connection *live.LiveConnection) error {
	return connection.Send(ctx, live.ClientEventUnionParam{OfSessionInstructionsAppend: &live.InstructionsAppendEventParam{
		EventID:      openai.String("disclosure_1"),
		DelegationID: param.Null[string](),
		Content:      "Immediately say the following disclosure exactly and in full before responding to the caller: This call may be recorded for quality and training purposes.",
	}})
}
```

```java
import com.openai.core.JsonField;
import com.openai.helpers.LiveConnection;
import com.openai.models.live.*;

public static void sendUpdate(LiveConnection connection) {
  connection.send(
      ClientEvent.ofSessionInstructionsAppend(
          InstructionsAppendEvent.builder()
              .eventId("disclosure_1")
              .delegationId(JsonField.<String>ofNullable(null))
              .content(
                  "Immediately say the following disclosure exactly and in full before responding to the caller: This call may be recorded for quality and training purposes.")
              .build()));
}
```

```ruby
def send_update(connection)
  connection.send_event(type: "session.instructions.append", event_id: "disclosure_1", delegation_id: nil, content: "Immediately say the following disclosure exactly and in full before responding to the caller: This call may be recorded for quality and training purposes.")
end
```


Keep input audio running, as in [Greet before the caller speaks](#greet-before-the-caller-speaks). An instruction sent during the conversation can interrupt speech in progress.

Check the generated disclosure and its playback before marking it delivered. The instruction acknowledgment records acceptance; use the audio itself to check the wording. For exact wording and a known playback-completion point, play a verified recording or rendered clip through your application and control GPT-Live output while it plays. See [Control playback when needed](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#control-playback-when-needed).





## Manage longer conversations

GPT-Live manages long conversations automatically and preserves your original startup instructions.

The default context window holds 128,000 tokens, including your instructions, conversation text, and audio tokens that don’t appear in the transcript.

GPT-Live summarizes older conversation history in the background. When context usage exceeds 90%, it starts a replacement voice engine within the same session. The replacement receives your original instructions and up to 8,192 tokens of conversation history, containing recent messages and, when available, a summary of older messages. Preparing a summary does not immediately change the running engine’s context.





Older conversation details may be summarized or omitted. Keep important facts, confirmed actions, and current task state in your application, and provide relevant context when needed.

### Keep visual context across tasks

GPT-Live carries text forward when it summarizes older conversation history. The summary doesn’t preserve the video frames. If the caller might ask about something they showed earlier, keep the latest verified facts for that task in your application.

**When the caller reopens a task in your app**, send the relevant facts as soon as they select it. For example, the pickup code for the Ocean location changed from 619 to 865. Send [`session.thinking.append`](#add-context-during-the-conversation) with `delegation_id` set to `null` and the following `content`.

> Ocean pickup code, revision 2. 865. Replaces the previous code.

The update adds context without erasing earlier frames. Even if you receive [`session.thinking.appended`](#understand-when-context-reaches-the-model), GPT-Live may have already started answering with the old code.

## Store and fork a session

A fork starts a new session from a saved voice conversation. Use it to run several evaluation trials from the same reference conversation, or to let a user continue after an earlier session has ended. Each fork gets a new connection and session ID, with the source conversation and its saved configuration as its starting point.

### Run evaluations from a reference conversation

Suppose you want to test how your agent handles a caller changing an order. Record the setup once, through the point where the caller has identified the order. End and finalize that session before the caller asks to change it. Each evaluation can then fork the same reference session and receive the same next caller audio: “Actually, can you send it to my office instead?”

For each trial, restore the same test order and application state, supply the next caller input, and evaluate the new response and tool actions. You can repeat the scenario or compare supported Responses backend settings. Measure fork startup separately from response time. See the [GPT-Live evaluation guide](https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation) for choosing scenarios and measuring results.

Forks inherit the GPT-Live model, voice, speech eagerness, and original instructions. A session stored before this setting was available uses `"medium"`. To compare models, voices, speech eagerness settings, or startup prompts, create new sessions for each configuration. The fork API uses the completed source recording, so end the reference session where you want the evaluation to begin.

### Continue after a session ends

For example, a caller may hang up and call back later, or reconnect after a dropped call. If the earlier session has a completed stored recording, your application can fork it on a new connection and continue from the saved conversation.

Save application task state alongside the source session ID. Before continuing, check the status of any outstanding backend work and give the new session its current results. For example, if an order update was already submitted, confirm its outcome before attempting another update. Use the new session ID for controls and sideband connections, and route subsequent backend results to the new session.

### Prepare a session for forking

1. **Enable storage when you create the source.** Set `store: true` in its session configuration. Storage defaults to `false`, must be enabled for your project, and requires a data policy that permits persistence.
2. **Save the source session ID.** Read `session.id` from `session.started` or from the response to `POST /v1/live/sessions`. With [Instant Connect](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#use-instant-connect), you can also use `data.session_id` from the `live.transport.connected` webhook if your project subscribes to the event. Associate the session ID with your application's conversation record.
3. **Finish and close the source.** Complete required backend work, then follow [Usage and graceful close](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close). Keep the connection open until `session.closed` and handle any finalization error. Forking requires a completed stored recording; saving it can add time to finalization.
4. **Start a fork on a new connection.** Use the source ID with the transport flow below, save the new session ID, and complete startup before continuing the conversation. Set the child’s `store` explicitly: `true` if you want to fork its continuation later, or `false` if you do not need to store that trial. Omitting it inherits the source setting.

Stored recordings are available for 30 days. With Zero Data Retention (ZDR), `store` is treated as `false` and forking is unavailable. For fork-based evaluations, use a non-ZDR organization with storage enabled for the project.

If you have no completed stored recording, [start a new session with relevant saved text history](https://developers.openai.com/api/docs/guides/live-conversations.md#seed-a-session-with-prior-conversation). See [GPT-Live data controls](https://developers.openai.com/api/docs/guides/data-residency.md#v1livesessions) for storage requirements.

For example, set this field in the source session’s WebSocket `session.start` configuration or WebRTC creation request:

```json
{
  "store": true
}
```

Start the fork through the transport your application uses:

| Transport | Start the fork                                                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| WebSocket | Connect to `wss://api.openai.com/v1/live/sessions/{source_session_id}/fork`.                                                                     |
| WebRTC    | Send a new SDP offer to `POST /v1/live/sessions/{source_session_id}/fork`. Apply the returned `transport.sdp` answer to the new peer connection. |

A fork inherits the source session’s model, original instructions, and input. Send only the supported overrides at startup:

- **WebSocket:** `store`, Responses delegation settings, and the new connection’s `audio.format`. Send a `session.start` event with a `session` object; use `{}` to keep inherited settings where supported.
- **WebRTC:** `store`, Responses delegation settings, and frontend client permissions.

WebSocket and WebRTC forks inherit [`include_input_audio`](https://developers.openai.com/api/docs/guides/live-delegation.md#include-the-callers-audio) from the source session. Omit this field from fork requests.

For a WebSocket fork, set `audio.format` for the new connection or use the default PCM16 at 24 kHz. The source audio format and frontend data-channel permissions are not inherited. WebRTC negotiates audio format during connection setup; omit `audio.format`. WebRTC preserves frontend permission settings unless you override them.

For WebSocket, wait for `session.started` before sending more commands. For WebRTC, the HTTP request starts the session; continue through the negotiated connection without sending another `session.start`.

### Start a WebSocket fork

Set `OPENAI_API_KEY`. The examples use the stored source session ID saved by your application. They confirm startup and then close the fork. To continue the conversation, send and receive audio after `session.started` using the [WebSocket connection flow](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live). See the [fork WebSocket reference](https://developers.openai.com/api/reference/resources/live/fork-websocket) for the startup fields and events.

```typescript
import OpenAI from "openai";
import { ForksWS } from "openai/resources/live/forks/ws";

async function forkSession(sourceSessionId: string) {
  const ws = new ForksWS(new OpenAI(), { session_id: sourceSessionId });
  let finalized = false;
  let closeRequested = false;
  try {
    for await (const event of ws) {
      if (event.type === "open") {
        ws.send({ type: "session.start", session: {} });
      } else if (event.type === "error") {
        throw event.error;
      } else if (event.type === "message") {
        if (event.message.type === "session.started") {
          console.log("Fork ready:", event.message.session.id);
          // This startup example closes the fork after confirming it is ready.
          ws.send({ type: "session.close" });
          closeRequested = true;
        } else if (event.message.type === "session.closed") {
          console.log("Final usage:", event.message.usage);
          if (!closeRequested) {
            throw new Error("Fork ended before startup completed");
          }
          finalized = true;
          break;
        }
      }
    }
    if (!finalized) throw new Error("Connection closed before session.closed");
  } finally {
    ws.close();
  }
}
```

```python
from openai import OpenAI


def fork_session(source_session_id: str) -> None:
    client = OpenAI()
    with client.live.forks.connect(session_id=source_session_id) as connection:
        connection.session.start(session={})
        finalized = False
        close_requested = False
        for event in connection:
            if event.type == "session.started":
                print("Fork ready:", event.session.id)
                # This startup example closes the fork after confirming it is ready.
                connection.session.close()
                close_requested = True
            elif event.type == "session.closed":
                print("Final usage:", event.usage)
                if not close_requested:
                    raise RuntimeError("Fork ended before startup completed")
                finalized = True
                break
            elif event.type == "error":
                raise RuntimeError(event.error.message)
        if not finalized:
            raise RuntimeError("Connection closed before session.closed")
```

```go
import (
	"context"
	"fmt"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/live"
	"os"
	"time"
)

func forkSession(ctx context.Context, sourceSessionID string) error {
	client := openai.NewClient()
	connection, err := client.Live.Forks.Connect(ctx, sourceSessionID, live.ForkConnectionOptions{})
	if err != nil {
		return err
	}
	defer connection.Abort()
	if err := connection.Send(ctx, live.ForkClientEventUnionParam{OfSessionStart: &live.ForkSessionStartEventParam{Session: live.ForkSessionConfigParam{}}}); err != nil {
		return err
	}
	started := false
	for {
		event, err := connection.Recv(ctx)
		if err != nil {
			return err
		}
		switch event.Type {
		case "error":
			return fmt.Errorf("Live fork error: %s", event.RawJSON())
		case "session.started":
			started = true
			if err := connection.Send(ctx, live.ForkClientEventUnionParam{OfSessionClose: &live.SessionCloseEventParam{}}); err != nil {
				return err
			}
		case "session.closed":
			if !started {
				return fmt.Errorf("fork closed before session.started")
			}
			fmt.Fprintln(os.Stderr, "Final session usage", event.OfSessionClosedEvent.Usage)
			return nil
		}
	}
}
```

```java
import com.openai.client.okhttp.OkHttpClient;
import com.openai.core.ClientOptions;
import com.openai.helpers.LiveForkConnection;
import com.openai.models.live.*;
import com.openai.models.live.forks.*;
import java.util.concurrent.TimeUnit;

public static void forkSession(String sourceSessionId) throws Exception {
  try (var http = OkHttpClient.builder().build();
      var connection =
          LiveForkConnection.connect(
              ClientOptions.builder().fromEnv().httpClient(http).build(), sourceSessionId)) {
    connection.send(
        ForkClientEvent.ofSessionStart(
            ForkSessionStartEvent.builder()
                .session(ForkSessionConfig.builder().build())
                .build()));
    boolean started = false;
    long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(30);
    while (true) {
      long remaining = deadline - System.nanoTime();
      if (remaining <= 0) throw new IllegalStateException("Incomplete fork finalization");
      var event = connection.receiveAsync().get(remaining, TimeUnit.NANOSECONDS);
      if (event.isErrorEvent()) throw new IllegalStateException(event.toString());
      if (event.isSessionStarted()) {
        started = true;
        connection.send(ForkClientEvent.ofSessionClose(SessionCloseEvent.builder().build()));
      } else if (event.isSessionClosed()) {
        if (!started) throw new IllegalStateException("Fork closed before session.started");
        System.err.println("Final session usage " + event.asSessionClosed().usage());
        return;
      }
    }
  }
}
```

```ruby
require "openai"
require "timeout"
def fork_websocket_session(source_session_id)
  client = OpenAI::Client.new
  Timeout.timeout(30) do
    client.live.forks.connect(source_session_id) do |connection|
      connection.send_event(type: :"session.start", session: {})
      state = {
        started: false,
        finalized: false
      }
      connection.each do |event|
        case event
        when OpenAI::Models::Live::ErrorEvent
          raise "Live fork error: #{event.to_json}"
        when OpenAI::Models::Live::SessionStartedEvent
          state[:started] = true
          connection.send_event(type: :"session.close")
        when OpenAI::Models::Live::SessionClosedEvent
          raise "Fork closed before session.started" unless state[:started]

          warn "Final session usage #{event.usage}"
          state[:finalized] = true
          break
        end
      end
      raise "Connection closed without final session usage" unless state[:finalized]
    end
  end
end
```


### Start a WebRTC fork

Create a new SDP offer in your frontend and send it to your backend. The following backend examples use that offer and the stored source session ID from your application:

```typescript
import OpenAI from "openai";

async function forkSession(sourceSessionId: string, offerSdp: string) {
  const client = new OpenAI();
  const fork = await client.live.sessions.fork(sourceSessionId, {
    transport: { type: "webrtc", sdp: offerSdp },
  });
  console.log(JSON.stringify(fork));
}
```

```python
from openai import OpenAI


def fork_session(source_session_id: str, offer_sdp: str) -> None:
    client = OpenAI()
    fork = client.live.sessions.fork(
        source_session_id,
        transport={"type": "webrtc", "sdp": offer_sdp},
    )
    print(fork.model_dump_json())
```

```go
import (
	"context"
	"encoding/json"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/live"
	"github.com/openai/openai-go/v3/option"
	"os"
)

func forkSession(ctx context.Context, sourceSessionID, offerSDP string) (*live.SessionForkResponse, error) {
	client := openai.NewClient(option.WithMaxRetries(0))
	return client.Live.Sessions.Fork(ctx, sourceSessionID, live.SessionForkParams{Transport: live.SessionForkParamsTransport{Sdp: offerSDP}})
}
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.live.sessions.SessionForkParams;
import com.openai.models.live.sessions.SessionForkResponse;

public static SessionForkResponse forkSession(String sourceSessionId, String offerSdp) {
  var client = OpenAIOkHttpClient.builder().fromEnv().maxRetries(0).build();
  try {
    return client
        .live()
        .sessions()
        .fork(
            SessionForkParams.builder()
                .sessionId(sourceSessionId)
                .transport(SessionForkParams.Transport.builder().sdp(offerSdp).build())
                .build());
  } finally {
    client.close();
  }
}
```

```ruby
require "openai"
def fork_session(source_session_id, offer_sdp)
  client = OpenAI::Client.new(max_retries: 0)
  client.live.sessions.fork(
    source_session_id, transport: {
      type: :webrtc,
      sdp: offer_sdp
    }
  )
end
```


Return the response to your frontend, apply `transport.sdp` as the new peer connection's answer, and retain the new `session.id`. Keep the API key on your backend.

Use the new session ID for sideband connections and session controls. Before retrying an unfinished action, check its outcome in your backend and restore the current application task state. If you have no completed stored recording, [seed a new session with saved history](#seed-a-session-with-prior-conversation).

### Download a recording

After the stored recording is finalized, download its audio with `GET /v1/live/sessions/{session_id}/content`. The response is binary stereo WAV, with input audio in the left channel and output audio in the right channel. The examples use the stored session ID from your application and stream the response to `recording.wav`:

```typescript
import OpenAI from "openai";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

async function downloadRecording(sessionId: string) {
  const client = new OpenAI();
  const response = await client.live.sessions.downloadRecording(sessionId);
  if (!response.body) throw new Error("Recording response has no body");
  await pipeline(response.body, createWriteStream("recording.wav"));
}
```

```python
from openai import OpenAI


def download_recording(session_id: str) -> None:
    client = OpenAI()
    with client.live.sessions.with_streaming_response.download_recording(
        session_id
    ) as response:
        response.stream_to_file("recording.wav")
```

```go
import (
	"context"
	"github.com/openai/openai-go/v3"
	"io"
	"os"
)

func downloadRecording(ctx context.Context, sessionID string) error {
	client := openai.NewClient()
	response, err := client.Live.Sessions.DownloadRecording(ctx, sessionID)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	file, err := os.Create("recording.wav")
	if err != nil {
		return err
	}
	defer file.Close()
	_, err = io.Copy(file, response.Body)
	return err
}
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.live.sessions.SessionDownloadRecordingParams;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public static void downloadRecording(String sessionId) throws Exception {
  var client = OpenAIOkHttpClient.fromEnv();
  try (var response =
          client
              .live()
              .sessions()
              .downloadRecording(
                  SessionDownloadRecordingParams.builder().sessionId(sessionId).build());
      var body = response.body()) {
    Files.copy(body, Path.of("recording.wav"), StandardCopyOption.REPLACE_EXISTING);
  } finally {
    client.close();
  }
}
```

```ruby
require "openai"
def download_recording(session_id)
  client = OpenAI::Client.new
  response = client.live.sessions.download_recording(session_id)
  File.open("recording.wav", "wb") do |file|
    IO.copy_stream(response, file)
  end
ensure
  response&.close
end
```


## Managing idle sessions

Use standby to keep a WebRTC connection open during inactivity and resume inference when someone speaks. For longer gaps when your application can disconnect, close the session and start another when the user returns.

### Configure standby

When creating a [WebRTC session](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live), set `session.wake_policy.type` to `speech` to wait for speech before starting inference. Set `session.idle_timeout_s` to a whole number from `5` to `60` to return to standby after that many seconds without an input or output transcript. If you omit the timeout, inference stays active after the first wake until the session ends.

The optional `session.wake_policy.vad_threshold` controls how much evidence of speech the server's voice activity detector (VAD) needs to start inference. It accepts a number from `0` to `1` and defaults to `0.5`. Higher values require stronger evidence of speech. The threshold applies at the first wake and after each pause.

With [video input](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#share-video), only microphone speech wakes the session. The first frame after wake can be the last one received during standby. For a current reading, ask the caller to keep the display in view as they speak.

Keep the microphone track active while the session is on standby. The connection and session ID stay the same. The session resumes and restores conversation history while the user speaks. After standby, the first response to a short utterance may take longer.

Listen on the sideband, or on the WebRTC data channel if its event settings allow these events:

- `session.resumed` indicates that inference is ready, including on the first wake.
- `session.paused` indicates that the idle timeout stopped inference and the session entered standby. The connection and sideband remain open.

GPT-Live bills standby time at a [lower rate](https://developers.openai.com/api/docs/pricing.md#live-session-duration) than active time.





### Close an idle session and start another

For applications with long gaps between interactions, close the voice session during inactivity and start a new session when the user returns. Keep conversation context and application task state so the user can continue without repeating themselves. For example, an in-car assistant can resume when the driver activates voice again, while a coding assistant can keep its backend worker running between voice conversations.

1. **Decide when to close.** Use an application-controlled inactivity timeout based on audio activity, assistant playback, and application interactions. Allow for expected pauses, such as reading or thinking. Close only when playback has finished and no pending work requires the current voice session. Gaps between transcript events alone do not establish silence.
2. **Save state and close gracefully.** Save the source session ID, conversation context, and current task state. Finish any required Responses work, then follow [Usage and graceful close](#usage-and-graceful-close): install the `session.closed` listener, send `session.close`, and wait for `session.closed` before releasing the connection. With client delegation, application-managed backend work can continue independently while voice is closed.
3. **Detect when to restart.** Offer a button labeled **Resume conversation**, a push-to-talk control, or an application-managed wake trigger. A closed Live session cannot listen for the user. If you use local speech detection to restart automatically, keep microphone capture active and buffer the opening speech through connection setup. Deliver that audio once the new session is ready, so the user’s first words are preserved.
4. **Restore context in a new session.** If the source was created with `store: true`, storage is enabled and permitted, and its recording finalized successfully, [fork the stored session](#prepare-a-session-for-forking). Otherwise, [start a new session with saved text history](#seed-a-session-with-prior-conversation). Save the new session ID, check the status of outstanding backend operations, and route subsequent results to the new session. Keep operation status in your application so restarting does not repeat completed actions.

Muting the microphone leaves the session active. Choose an idle timeout by comparing avoided voice duration with session-creation costs and the delay before voice becomes ready again. See [Voice session costs](https://developers.openai.com/api/docs/guides/voice-latency-cost.md?api=live#voice-session-costs) and [WebRTC initialization charges](https://developers.openai.com/api/docs/guides/voice-latency-cost.md?api=live#webrtc-initialization-charges).

## Handle errors and end the session

Keep reading session events until the session finalizes. Distinguish a rejected command, a failed connection, and a completed session so your application can recover appropriately.

### Handle rejected commands

Read `error` events alongside acknowledgments. When present, `error.client_event_id` identifies the outgoing command that failed:

```json
{
  "type": "error",
  "event_id": "event_error",
  "error": {
    "type": "invalid_request_error",
    "code": "immutable_field_update",
    "message": "The delegation type cannot change after session startup.",
    "param": "session.delegation.type",
    "client_event_id": "event_update"
  }
}
```

Provide a general error handler for errors whose code is `null` or whose client event ID is absent. For an immutable-field error, keep the current configuration or create a new session with the intended settings.

### Handle moderation

Moderation can affect the session in two ways:

- Some moderation events end the session.
- Others cut off assistant audio for the remainder of its current speech and emit an `error` event without ending the session.

Keep handling `error` events while audio is playing. Track audio interruption and session closure separately, and mark a spoken message as delivered only after checking its playback. Apply your own [conversation guardrails](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#apply-conversation-guardrails) alongside built-in moderation.

### Usage and graceful close

`session.usage.updated` reports cumulative voice usage in seconds:

```json
{
  "type": "session.usage.updated",
  "event_id": "event_usage_1",
  "usage": { "seconds": 12 },
  "context_window": { "usage_ratio": 0.42 }
}
```

Use the latest `usage.seconds` as the running usage total. For example, if the value changes from 12 to 15, the total is 15 seconds. Track backend token usage separately from nested Responses completion events. See [Cost optimization](https://developers.openai.com/api/docs/guides/voice-latency-cost.md?api=live) for usage accounting.

To close gracefully:

1. Finish any delegated Responses work your application needs, including pending function results and response continuations.
2. Install the `session.closed` listener before sending `session.close`.
3. Send `session.close` and stop submitting new work to the session. Keep the WebSocket or WebRTC connection, data channel, and any attached sideband receiver alive while pending session events drain.
4. Read the final `usage.seconds`, `reason`, and session snapshot from `session.closed`. Preserve delegated usage already received through `response.event`.
5. Clean up transports and audio devices after that event. If finalization fails or exceeds a timeout your application sets, report incomplete finalization and release the resources.

Sending `session.close` cancels queued Responses and rejects further commands. An active response can finish, but one waiting for a function result cannot continue after closing starts. Decide separately whether to finish or cancel work your application runs through client delegation.

Use `session.closed` to confirm finalization and read the final configuration snapshot. Keep the transport open until this event arrives. If the socket closes first, record finalization as unconfirmed; if it closes after a valid `session.closed`, retain the confirmed result.

The final event's `reason` explains why the session ended:

| Reason            | Meaning                                                              |
| ----------------- | -------------------------------------------------------------------- |
| `close_requested` | Your application sent `session.close` or called the hangup endpoint. |
| `expired`         | The session reached its duration limit.                              |
| `content`         | A safety filter ended the session.                                   |
| `remote_hangup`   | The remote primary connection ended gracefully.                      |
| `connection_lost` | The primary or upstream connection was lost unexpectedly.            |

A `session.closed` event confirms finalization even when the reason is a connection loss or safety termination. Without that event, final usage remains unconfirmed. A stored session can take longer to finalize while its recording is saved; choose an application timeout that accounts for storage.

### Recover from a failed connection

When you create a WebRTC session with `POST /v1/live/sessions`, check the HTTP response for startup errors. With [Instant Connect](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#use-instant-connect), a successful ticket request prepares the connection. Startup can still fail when your application connects.

- **Application.** Register a `message` handler when you create the data channel so you don't miss the first event. No messages arrive on the data channel until you apply the saved SDP answer with `setRemoteDescription` and the channel opens.

  If OpenAI rejects startup, it tries to send a JSON message with `type` set to `"error"` before closing. Read `error.code` and `error.message`. For `invalid_model`, correct the model before retrying.

- **Server.** If your [server starts the session](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#start-an-instant-connect-session-from-your-server), listen for errors and disconnects on the sideband before sending commands. If OpenAI rejects `session.start` after `session.warmed`, the error may go only to your server. Notify the application if startup fails.

If a completed stored recording is available, [fork it](#store-and-fork-a-session) to continue in a new session. Otherwise, create a replacement session with relevant saved history. Before continuing, check unfinished actions with your backend, restore current task state, and update result routing so late results from the previous session cannot overwrite newer work.