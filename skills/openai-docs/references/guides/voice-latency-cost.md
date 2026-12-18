# Cost optimization

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Choose your API to understand how usage is measured and find ways to manage
costs for your voice application.



## GPT-Live usage and costs

GPT-Live separates the voice conversation from the backend that reasons and
runs tools. Estimate these two costs separately: the voice session depends on
duration, while backend costs depend on the models and tools you use.

When a caller [stops sharing video](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#share-video), the voice session stays open. Check [GPT-Live pricing](https://developers.openai.com/api/docs/pricing.md#live-session-duration) for the rates that apply to your model.

### Voice session costs

GPT-Live voice sessions accrue charges per second at the [active and standby rates](https://developers.openai.com/api/docs/pricing.md#live-session-duration).

Active time includes speech, silence before the idle timeout expires, and time
spent waiting for backend work while inference is running. The standby rate
applies while inference is paused in a WebRTC session configured for
[standby](https://developers.openai.com/api/docs/guides/live-conversations.md#configure-standby). Muting microphone input
leaves the session active. When the conversation is finished, close the session
and collect its final usage.

See [API pricing](https://developers.openai.com/api/docs/pricing.md) for backend model and tool prices.

### WebRTC initialization charges

With the default startup behavior, creating a WebRTC session with `POST /v1/live/sessions` bills 15 seconds of voice duration while the session initializes. That amount is credited against duration charges once the session starts running. Don't add another 15 seconds to the running session's duration when estimating its cost.

For example, a 90-second active session already includes the 15 seconds billed at initialization. Account for session-creation charges when evaluating reconnects or applications that create sessions before the user is ready to speak.

Preparing or refreshing an [Instant Connect ticket](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#use-instant-connect) doesn't incur voice duration charges. With automatic startup or a direct `session.start` from your server, the same 15-second charge applies during initialization. If your server [sends `session.warm` first](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live#start-an-instant-connect-session-from-your-server), the charge applies at `session.started`. In both cases, those 15 seconds count toward the session's duration.

### Backend costs

Backend calls are billed separately from the voice session, just as they are in
applications without voice. Include model input and output tokens, cached input
where supported, and any applicable image or tool charges. If your application
calls other services, include their costs in your estimate too.

You can optimize this work separately from the voice frontend. Use the general
[cost optimization guide](https://developers.openai.com/api/docs/guides/cost-optimization.md) to reduce requests
and token usage. Use [prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching.md) for eligible
backend models by keeping reusable instructions, tool definitions, and other
stable content at the beginning of the prompt.

Backend choices can also change the length of the conversation. Compare the
combined cost when an optimization makes the user wait longer or changes how
reliably the assistant completes the task.

### Estimate conversation costs

For a voice-only session, multiply active minutes by the active rate and
standby minutes by the standby rate. For example, if a call spends 60 seconds
active and 30 seconds on standby, add one minute at the active rate and half a
minute at the standby rate. Add backend model and tool charges to get the total
cost. If a task spans multiple sessions, include backend work performed between
sessions.

For `gpt-live-1.2`, add $0.02 for each minute the caller shares video. A two-minute active call with one minute of video costs $0.12 before backend model and tool charges ($0.10 for audio plus $0.02 for video).

### Optimization strategies

Focus on helping the user complete the task with less unnecessary conversation
and waiting. Keep the confirmations and checks the task requires.

#### Provide relevant context before the session

Gather information your application already has permission to use before
starting the voice session. For example, an assistant helping with an order can
start with the order number and current status, so the user does not need to
repeat them or wait for another lookup.

Keep this context current and focused on the task. Give the voice model the
information it needs for the conversation; keep detailed records and workflows
in the backend. See [session configuration](https://developers.openai.com/api/docs/guides/live-conversations.md#session-configuration)
and [delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md).

#### Measure when replies begin

If callers wait too long after a question, compare [speech eagerness settings](https://developers.openai.com/api/docs/guides/live-conversations.md#choose-when-to-start-a-reply) in two sessions with the same voice. Measure the time from the end of the question to the first spoken reply. Also count how often the assistant interrupts a caller who pauses mid-sentence. Measure tool completion time separately.

#### Reduce time spent waiting for tools

Shorter waits can improve the user experience and reduce voice-session costs.
For example, suppose your backend uses `gpt-5.6-luna` with
[Fast mode](https://developers.openai.com/api/docs/guides/fast-mode.md) and runs independent tool calls in
parallel. If these optimizations help the user finish and close the voice
session one minute sooner, you save one minute of voice charges. The total cost
falls if the additional backend cost is less than that saving.

You can also [start a speculative lookup from transcript fragments](https://developers.openai.com/api/docs/guides/live-delegation.md#react-to-transcript-fragments)
before a delegation event arrives. Include unused speculative work in your
backend cost measurements.

See [Reduce backend latency](https://developers.openai.com/api/docs/guides/live-delegation.md#reduce-backend-latency)
for model, connection, streaming, and tool optimizations. Validate useful spoken
response time and task success with [voice agent evaluations](https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation).

#### Close the session during long tasks

The voice frontend and your application-managed backend can run independently.
With client delegation, your backend worker can keep running while the voice
session is open or closed. Save the task state and conversation context before
[closing the voice session](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close).

For WebRTC calls that should stay connected during quiet periods, use [standby](https://developers.openai.com/api/docs/guides/live-conversations.md#configure-standby). To disconnect during inactivity, follow [Close an idle session and start another](https://developers.openai.com/api/docs/guides/live-conversations.md#close-an-idle-session-and-start-another).

For an ambient agent, close the voice session while the backend handles a
long-running task, such as coding in goal mode. Offer a button labeled
**Resume conversation** to start a new voice session when the user returns, or use a backend
completion event to start a new session and notify the user that the result is
ready.

Restore the conversation by starting a new session with saved context and the
verified task result in `input`. For example, send this startup event over a
[new WebSocket connection](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live):

```json
{
  "type": "session.start",
  "session": {
    "model": "gpt-live-1.1",
    "instructions": "Help the user review completed work and delegate follow-up tasks.",
    "input": [
      {
        "type": "message",
        "role": "developer",
        "content": [
          {
            "type": "input_text",
            "text": "Saved task: add CSV export. Result: code is ready for review."
          }
        ]
      }
    ],
    "delegation": { "type": "client" }
  }
}
```

Wait for `session.started` before streaming audio. See
[seed a session with prior conversation](https://developers.openai.com/api/docs/guides/live-conversations.md#seed-a-session-with-prior-conversation)
for the supported history format.

If the earlier session was stored with `store: true`, you can also [fork that session](https://developers.openai.com/api/docs/guides/live-conversations.md#store-and-fork-a-session). Keep the verified backend task state in your application whichever approach you use.

Closing the session stops voice charges. Weigh the savings against reconnection costs and the interruption to the user’s conversation.

#### Choose the right backend model

Start with models that meet the task's accuracy and reliability requirements.
Then compare total conversation cost, including voice duration, model usage,
tool calls, and retries. The [model selection guide](https://developers.openai.com/api/docs/guides/model-selection.md)
describes how to balance these tradeoffs.

A larger backend model can cost less overall if it completes the task faster
and the voice-session savings exceed its additional token costs. A cheaper
model can cost more overall if it takes longer, repeats tool calls, or fails
the task.

Compare cost per successful task alongside completion rate and time to completion. Include failed attempts and retries in the total so a cheaper configuration does not look better because it completes less work. Use the [voice agent evaluation Cookbook](https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation) when planning your comparison.

### Monitor actual usage

Record voice duration and backend usage separately for each session. GPT-Live
reports cumulative voice usage in seconds:

```json
{
  "type": "session.usage.updated",
  "event_id": "event_usage_1",
  "usage": { "seconds": 12 },
  "context_window": { "usage_ratio": 0.42 }
}
```

Each update replaces the previous usage total. Do not sum the snapshots.
After sending `session.close`, keep receiving events until `session.closed` and
record its final `usage.seconds` once. Follow the
[graceful-close procedure](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close)
so your application can collect final usage before disconnecting.

For Responses delegation, read the backend response's `usage` from nested
`response.completed` events delivered through `response.event`. Count each
backend response once, using its response ID, and retain the input, output, and
cached-token details needed to apply that model's rates. For backend work your
application runs independently, collect usage from those requests too.

Compare estimated and actual totals across representative conversations. Keep
evaluation-only model calls separate from application usage, and review cost
together with task success.

  

  


## Realtime API costs

This document describes how Realtime API billing works and offers strategies for optimizing costs. Voice-agent sessions accrue input and output tokens across text, audio, and image modalities. Streaming translation and streaming transcription sessions are billed by audio duration. Prices vary per model, with prices listed on the model pages (for example, [`gpt-realtime-2`](https://developers.openai.com/api/docs/models/gpt-realtime-2), [`gpt-realtime-translate`](https://developers.openai.com/api/docs/models/gpt-realtime-translate), [`gpt-realtime-whisper`](https://developers.openai.com/api/docs/models/gpt-realtime-whisper), and [`gpt-realtime`](https://developers.openai.com/api/docs/models/gpt-realtime)).

Conversational Realtime API sessions are a series of _turns_, where the user adds input that triggers a _Response_ to produce the model output. The server maintains a _Conversation_, which is a list of _Items_ that form the input for the next turn. When a Response is returned, the output is automatically added to the Conversation.

Translation and transcription sessions use a different streaming architecture. The client streams audio continuously and receives translated audio, transcript deltas, or transcript events as the source audio arrives. These sessions don't use the normal Response lifecycle, so estimate and monitor them with their duration-based rates instead of per-Response token usage.

## Per-Response costs

For each Response, you pay for input and output tokens. We bill [input transcription](#input-transcription-costs) separately. We currently don't charge for network bandwidth or connections. A Response can be created manually or automatically if voice activity detection (VAD) is turned on. VAD will effectively filter out empty input audio, so empty audio doesn't count as input tokens unless the client manually adds it as conversation input.

The entire conversation is sent to the model for each Response. The output from a turn will be added as Items to the server Conversation and become the input to subsequent turns, thus turns later in the session will be more expensive.

Text token costs can be estimated using our [tokenization tools](https://developers.openai.com/api/docs/tokenizer.md). Audio tokens in user messages are 1 token per 100 ms of audio, while audio tokens in assistant messages are 1 token per 50ms of audio. Note that token counts include special tokens aside from the content of a message which will surface as small variations in these counts, for example a user message with 10 text tokens of content may count as 12 tokens.

### Example

On the first turn, the instructions use 100 text tokens and the user's message adds 20 audio tokens. The assistant replies with 10 text tokens and 20 audio tokens.

On the second turn, the user adds 25 audio tokens. The input includes the instructions, both user messages, and the assistant's first reply. That's 110 text tokens (100 + 10) and 65 audio tokens (20 + 20 + 25), for a total of 175 input tokens.

![tokens on successive conversation turns](https://cdn.openai.com/API/docs/images/realtime-costs-turns.png)

The second reply adds 65 output tokens, bringing the total for that response to 240 tokens. The `response.done` event reports these counts in `response.usage`.

```json
{
  "total_tokens": 240,
  "input_tokens": 175,
  "output_tokens": 65,
  "input_token_details": {
    "text_tokens": 110,
    "audio_tokens": 65
  },
  "output_token_details": {
    "text_tokens": 35,
    "audio_tokens": 30
  }
}
```

Count [cached input tokens](#caching) only once. In `input_token_details`, the `image_tokens` count already includes any `image_tokens` reported under `cached_tokens_details`.

## Input transcription costs

If enabled, input transcription is billed separately by the Realtime API. Input transcription uses a different model and rate card from the speech-to-speech model. Use [`gpt-transcribe`](https://developers.openai.com/api/docs/models/gpt-transcribe) for [committed-turn transcription](https://developers.openai.com/api/docs/guides/realtime-transcription.md#transcribe-a-committed-turn), which begins after audio is written to the input audio buffer and the buffer is committed.

Read input transcription usage from the `conversation.item.input_audio_transcription.completed` event. The usage fields depend on the transcription model: `gpt-transcribe` is billed by audio duration, while models billed by token usage return token counts. For example, duration usage has this shape:

```json
{
  "type": "conversation.item.input_audio_transcription.completed",
  "transcript": "Hi, can you hear me?",
  "usage": {
    "type": "duration",
    "seconds": 3
  }
}
```

## Caching

Realtime API supports [prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching.md), which is applied automatically and can dramatically reduce the costs of input tokens during multi-turn sessions. Caching applies when the input tokens of a Response match tokens from a previous Response, though this is best-effort and not guaranteed.

To maximize cache hits, keep the conversation history unchanged. If you remove or edit a message, only the prefix before the change can match the cache. Note that instructions and tool definitions are at the beginning of a conversation, thus changing these mid-session will reduce the cache rate for subsequent turns.

## Truncation

When the number of tokens in a conversation exceeds the model's input token limit the conversation be truncated, meaning messages (starting from the oldest) will be dropped from the Response input. A 32k context model with 4,096 max output tokens can only include 28,224 tokens in the context before truncation occurs.

Clients can set a smaller token window than the model’s maximum, which is a good way to control token usage and cost. This is controlled with the `token_limits.post_instructions` configuration (if you configure truncation with a `retention_ratio` type as shown below). As the name indicates, this controls the maximum number of input tokens for a Response, except for the instruction tokens. Setting `post_instructions` to 1,000 means that items over the 1,000 input token limit won't be sent to the model for a Response.

Truncation busts the cache near the beginning of the conversation, and if truncation occurs on every turn then the cache rate will be low. To mitigate this issue clients can configure truncation to drop more messages than necessary, which will extend the headroom before another truncation is needed. This can be controlled with the `session.truncation.retention_ratio` setting. The server defaults to a value of `1.0` , meaning truncation will remove only the items necessary. A value of `0.8` means a truncation would retain 80% of the maximum, dropping an additional 20%.

If you’re attempting to reduce Realtime API cost per session (for a given model), we recommend reducing limiting the number of tokens and setting a `retention_ratio` less than 1, as in the following example. Remember that there may be a tradeoff here in terms of lower cost but lower model memory for a given turn.

```json
{
  "event": "session.update",
  "session": {
    "truncation": {
      "type": "retention_ratio",
      "retention_ratio": 0.8,
      "token_limits": {
        "post_instructions": 8000
      }
    }
  }
}
```

Truncation can also be completely disabled, as shown below. When disabled an error will be returned if the Conversation is too long to create a Response. This may be useful if you intend to manage the Conversation size manually.

```json
{
  "event": "session.update",
  "session": {
    "truncation": "disabled"
  }
}
```

## Other optimization strategies

### Using a mini model

The Realtime speech2speech models come in a “normal” size and a mini size, which is significantly cheaper. The tradeoff here tends to be intelligence related to instruction following and function calling, which won't be as effective in the mini model. We recommend first testing applications with the larger model, refining your application and prompt, then attempting to optimize using the mini model.

### Editing the Conversation

While truncation will occur automatically on the server, another cost management strategy is to manually edit the Conversation. A principle of the API is to allow full client control of the server-side Conversation, allowing the client to add and remove items at will.

```json
{
  "type": "conversation.item.delete",
  "item_id": "item_CCXLecNJVIVR2HUy3ABLj"
}
```

Clearing out old messages is a good way to reduce input token sizes and cost. This might remove important content, but a common strategy is to replace these old messages with a summary. Items can be deleted from the Conversation with a `conversation.item.delete` message as above, and can be added with a `conversation.item.create` message.

## Estimating costs

Given the complexity in Realtime API token usage it can be difficult to estimate your costs ahead of time. A good approach is to use the Realtime Playground with your intended prompts and functions, and measure the token usage over a sample session. The token usage for a session can be found under the Logs tab in the Realtime Playground next to the session id.

![showing tokens in the playground](https://cdn.openai.com/API/docs/images/realtime-playground-tokens.png)