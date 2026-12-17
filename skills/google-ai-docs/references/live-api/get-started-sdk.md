> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Get started with Gemini Live API using the Google GenAI SDK

The Gemini Live API allows for real-time, bidirectional interaction with Gemini
models, supporting audio, video, and text inputs and native audio outputs. This
guide explains how to integrate with the `BidiGenerateContent` WebSocket endpoint
using the Google GenAI SDK on your server.

> **Note:**
>
> Building with WebRTC or Gemini Live Duplex 1? For native browser WebRTC
> streaming or `gemini-live-duplex-1`, use the
> [Live Interactions API guide](/docs/live-api/live-interactions) instead.
> `gemini-live-1` works on both APIs, while `gemini-4-live` remains available on
> `BidiGenerateContent` for existing integrations.

[Try in AI Studio](https://aistudio.google.com/live?model=gemini-live-1) [Clone examples from GitHub](https://github.com/google-gemini/gemini-live-api-examples/tree/main/gemini-live-genai-python-sdk) [Use coding agent skills](/docs/coding-agents)

## Overview {#overview}

The Gemini Live API uses WebSockets for real-time communication. The
`google-genai` SDK provides a high-level asynchronous interface for managing
these connections.

Key concepts:

* **Session**: A persistent connection to the model.
* **Config**: Setting up modalities (audio/text), voice, and system instructions.
* **Real-time Input**: Sending audio and video frames as blobs.

## Connecting to the Live API {#connecting-to-the-live-api}

> **Important:**
>
> `google-genai >= 3.0.0` (Python) and `@google/genai >= 3.0.0` (JavaScript/TypeScript)
> default to API version `v1`. The Live API requires `v1beta`. Always pin `v1beta`
> at the **client** level (`genai.Client(http_options={"api_version": "v1beta"})`
> or `new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } })`). Omitting
> `v1beta` returns a `404` on connection. Setting `http_options` / `httpOptions`
> on the client instead of inside `LiveConnectConfig` also avoids errors on
> `google-genai <= 2.33.0` (Python 3.10, `ValueError`) and all current versions of
> `@google/genai`, which do not yet support request-level
> `LiveConnectConfig.httpOptions`.

Start a Live API session with an API key:

Python

```python
import asyncio
from google import genai

client = genai.Client(api_key="YOUR_API_KEY", http_options={"api_version": "v1beta"})

model = "gemini-live-1"
config = {"response_modalities": ["AUDIO"]}

async def main():
    async with client.aio.live.connect(model=model, config=config) as session:
        print("Session started")
        # Send content...

if __name__ == "__main__":
    asyncio.run(main())
```

JavaScript

```javascript
import { GoogleGenAI, Modality } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: "YOUR_API_KEY", httpOptions: { apiVersion: "v1beta" } });
const model = 'gemini-live-1';
const config = { responseModalities: [Modality.AUDIO] };

async function main() {

  const session = await ai.live.connect({
    model: model,
    callbacks: {
      onopen: function () {
        console.debug('Opened');
      },
      onmessage: function (message) {
        console.debug(message);
      },
      onerror: function (e) {
        console.debug('Error:', e.message);
      },
      onclose: function (e) {
        console.debug('Close:', e.reason);
      },
    },
    config: config,
  });

  console.debug("Session started");
  // Send content...

  session.close();
}

await main();
```

## Sending text {#sending-text}

Text can be sent using `send_realtime_input` (Python) or `sendRealtimeInput`
(JavaScript).

Python

```python
await session.send_realtime_input(text="Hello, how are you?")
```

JavaScript

```javascript
session.sendRealtimeInput({
  text: 'Hello, how are you?'
});
```

## Sending audio {#sending-audio}

Audio needs to be sent as raw PCM data (raw 16-bit PCM audio, 16kHz,
little-endian).

Python

```python
# Assuming 'chunk' is your raw PCM audio bytes
await session.send_realtime_input(
    audio=types.Blob(
        data=chunk,
        mime_type="audio/pcm;rate=16000"
    )
)
```

JavaScript

```javascript
// Assuming 'chunk' is a Buffer of raw PCM audio
session.sendRealtimeInput({
  audio: {
    data: chunk.toString('base64'),
    mimeType: 'audio/pcm;rate=16000'
  }
});
```

For an example of how to get the audio from the client device (e.g. the browser)
see the end-to-end example on [GitHub](https://github.com/google-gemini/gemini-live-api-examples/blob/main/gemini-live-genai-python-sdk/frontend/media-handler.js#L31-L70).

## Sending video {#sending-video}

Video frames are sent as individual images (e.g., JPEG or PNG) at a specific
frame rate (max 1 frame per second).

Python

```python
# Assuming 'frame' is your JPEG-encoded image bytes
await session.send_realtime_input(
    video=types.Blob(
        data=frame,
        mime_type="image/jpeg"
    )
)
```

JavaScript

```javascript
// Assuming 'frame' is a Buffer of JPEG-encoded image data
session.sendRealtimeInput({
  video: {
    data: frame.toString('base64'),
    mimeType: 'image/jpeg'
  }
});
```

For an example of how to get the video from the client device (e.g. the browser)
see the end-to-end example on [GitHub](https://github.com/google-gemini/gemini-live-api-examples/blob/main/gemini-live-genai-python-sdk/frontend/media-handler.js#L84-L120).

## Receiving audio {#receiving-audio}

The model's audio responses are received as chunks of data.

Python

```python
async for response in session.receive():
    if response.server_content and response.server_content.model_turn:
        for part in response.server_content.model_turn.parts:
            if part.inline_data:
                audio_data = part.inline_data.data
                # Process or play the audio data
```

JavaScript

```javascript
// Inside the onmessage callback
const content = response.serverContent;
if (content?.modelTurn?.parts) {
  for (const part of content.modelTurn.parts) {
    if (part.inlineData) {
      const audioData = part.inlineData.data;
      // Process or play audioData (base64 encoded string)
    }
  }
}
```

See the example app on GitHub to learn how to [receive the audio on your server](https://github.com/google-gemini/gemini-live-api-examples/blob/main/gemini-live-genai-python-sdk/gemini_live.py#L86-L98) and [play it in the browser](https://github.com/google-gemini/gemini-live-api-examples/blob/main/gemini-live-genai-python-sdk/frontend/media-handler.js#L145-L174).

## Receiving text {#receiving-text}

Transcriptions for both user input and model output are available in the server
content.

Python

```python
async for response in session.receive():
    content = response.server_content
    if content:
        if content.input_transcription:
            print(f"User: {content.input_transcription.text}")
        if content.output_transcription:
            print(f"Gemini: {content.output_transcription.text}")
```

JavaScript

```javascript
// Inside the onmessage callback
const content = response.serverContent;
if (content?.inputTranscription) {
  console.log('User:', content.inputTranscription.text);
}
if (content?.outputTranscription) {
  console.log('Gemini:', content.outputTranscription.text);
}
```

## Handling tool calls {#handling-tool-calls}

The API supports tool calling (function calling). When the model requests a tool
call, you must execute the function and send the response back.

Python

```python
async for response in session.receive():
    if response.tool_call:
        function_responses = []
        for fc in response.tool_call.function_calls:
            # 1. Execute the function locally
            result = my_tool_function(**fc.args)

            # 2. Prepare the response
            function_responses.append(types.FunctionResponse(
                name=fc.name,
                id=fc.id,
                response={"result": result}
            ))

        # 3. Send the tool response back to the session
        await session.send_tool_response(function_responses=function_responses)
```

JavaScript

```javascript
// Inside the onmessage callback
if (response.toolCall) {
  const functionResponses = [];
  for (const fc of response.toolCall.functionCalls) {
    const result = myToolFunction(fc.args);
    functionResponses.push({
      name: fc.name,
      id: fc.id,
      response: { result }
    });
  }
  session.sendToolResponse({ functionResponses });
}
```

## What's next {#whats-next}

* Read the full Live API [Capabilities](/docs/live-api/capabilities) guide for key capabilities and configurations; including Voice Activity Detection and native audio features.
* Read the [Tool use](/docs/live-api/tools) guide to learn how to integrate Live API with tools and function calling.
* Read the [Session management](/docs/live-api/session-management) guide for managing long running conversations.
* Read the [Ephemeral tokens](/docs/live-api/ephemeral-tokens) guide for secure authentication in [client-to-server](/docs/live-api#implementation-approach) applications.
* For more information about the underlying WebSockets API, see the [WebSockets API reference](/api-reference/live).
