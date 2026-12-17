> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Starting a Live session

> **Note:**
>
> **Preview:** The Live API is in preview.

`WSS` `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent`

A WebSocket connection establishes a session between the client and the Gemini
server. After a client initiates a new connection the session can exchange
messages with the server to:

* Send text, audio, or video to the Gemini server.
* Receive audio, text, or function call requests from the Gemini server.

> **Note:**
>
> The URL is for version `v1beta`.

## Session configuration {#session-configuration}

The initial message sent after establishing the WebSocket connection sets the
session configuration, which includes the model, generation parameters, system
instructions, and tools.

You cannot update the configuration while the connection is open. However, you
can change the configuration parameters, except the model, when pausing and
resuming via the [session resumption mechanism](/api-reference/live#SessionResumptionConfig).

See the following example configuration. Note that the name casing in SDKs may
vary. You can look up the [Python SDK configuration options here](https://github.com/googleapis/python-genai/blob/main/google/genai/types.py).

```json
{
  "model": string,
  "generationConfig": {
    "candidateCount": integer,
    "maxOutputTokens": integer,
    "temperature": number,
    "topP": number,
    "topK": integer,
    "presencePenalty": number,
    "frequencyPenalty": number,
    "responseModalities": [string],
    "speechConfig": object,
    "mediaResolution": object,
    "translationConfig": object
  },
  "systemInstruction": string,
  "tools": [object]
}
```

For more information on the API field, see [generationConfig](/api-reference/generate-content).

## Send messages {#send-messages}

To exchange messages over the WebSocket connection, the client must send a JSON
object over an open WebSocket connection. The JSON object must have
**exactly one** of the fields from the following object set:

```json
{
  "setup": BidiGenerateContentSetup,
  "clientContent": BidiGenerateContentClientContent,
  "realtimeInput": BidiGenerateContentRealtimeInput,
  "toolResponse": BidiGenerateContentToolResponse
}
```

### Supported client messages {#client-messages}

See the supported client messages in the following table:

| Message | Description |
| --- | --- |
| [`BidiGenerateContentSetup`](/api-reference/live#BidiGenerateContentSetup) | Session configuration to be sent in the first message |
| [`BidiGenerateContentClientContent`](/api-reference/live#BidiGenerateContentClientContent) | Incremental content update of the current conversation delivered from the client |
| [`BidiGenerateContentRealtimeInput`](/api-reference/live#BidiGenerateContentRealtimeInput) | Real time audio, video, or text input |
| [`BidiGenerateContentToolResponse`](/api-reference/live#BidiGenerateContentToolResponse) | Response to a `ToolCallMessage` received from the server |

## Receive messages {#receive-messages}

To receive messages from Gemini, listen for the WebSocket 'message' event,
and then parse the result according to the definition of the
supported server messages.

See the following:

```python
async with client.aio.live.connect(model='gemini-3.8-live', config=config) as session:
    await session.send_realtime_input(text='Hello world!')
    async for message in session.receive():
        print(message)
```

For multi-turn or continuous audio streams in Python, wrap
`async for message in session.receive():` inside a `while True:` loop, because
`session.receive()` ends after each completed turn.

Server messages may have a [`usageMetadata`](/api-reference/live#LiveUsageMetadata) field but will
otherwise include **exactly one** of the other fields from the
[`BidiGenerateContentServerMessage`](/api-reference/live#BidiGenerateContentServerMessage)
message. (The `messageType` union is not expressed in JSON so the field will
appear at the top-level of the message.)

## Session lifecycle and close codes {#session-lifecycle}

* **120-second client inactivity timeout:** Sessions with no post-setup client
  messages (or active model output after client input) for 120 seconds close
  immediately with WebSocket close code `1008` (`POLICY_VIOLATION`, HTTP
  `409 ABORTED`, reason `"Session closed due to client inactivity."`) and no
  [`GoAway`](/api-reference/live#GoAway) message. WebSocket Ping/Pong frames do
  not reset the inactivity timer.
* **Session duration and `GoAway`:** General conversational Live sessions have
  a ~10-minute connection lifetime (use
  [`SessionResumptionConfig`](/api-reference/live#SessionResumptionConfig) to
  resume across connections); `gemini-4-live-translate` sessions support up to
  60 minutes of continuous streaming with transparent server-side connection
  refreshes and send [`GoAway`](/api-reference/live#GoAway) (~50 seconds before
  disconnect).
* **Clean close:** Always close the session cleanly (`session.close()` or
  `websocket.close(1000)`) when finished or paused. See
  [WebSocket close codes](/api-reference/live#websocket-close-codes) and
  [Session management](/docs/live-api/session-management).
