> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Thinking in the Live API

The Gemini Live API enables real-time, bidirectional voice conversations with
Gemini models.

Standard voice models work well for immediate back-and-forth dialogue. You speak
to the model, and it generates a spoken reply right away. But when a request
requires planning, complex analysis, or external tools, direct responses hit a
limit. The model must either answer without reasoning or pause silently while
waiting for tools to finish.

Thinking in the Live API adds background reasoning to real-time voice sessions
on [`gemini-live-1`](/docs/models/gemini-live-1) and
[`gemini-4-live`](/docs/models/gemini-4-live) (as well as legacy
`gemini-3.8-live-extended-thinking`). `gemini-live-1` provides spoken progress
updates while reasoning in the background. On both `gemini-live-1` and
`gemini-4-live`, the `thinking_level` parameter selects the mode on a single
unified endpoint:

-   **Fast default mode** (omit `thinking_level` or set `MINIMAL`): Lowest
    latency for immediate back-and-forth dialogue.
-   **Background reasoning mode** (`thinking_level` set to `LOW`, `MEDIUM`, or
    `HIGH`): The model plans and calls asynchronous tools in the background
    while speaking natural conversational updates to keep the interaction
    active.

> **Note:**
>
> Full-duplex background reasoning (Duplex 1): On the
> [Live Interactions API](/docs/live-api/live-interactions),
> [`gemini-live-duplex-1`](/docs/models/gemini-live-duplex-1) runs an asynchronous
> background reasoning model alongside its continuous full-duplex audio stream.
> Pass `generation_config.thinking_level` as `"low"`, `"medium"` (default), or
> `"high"` (`"minimal"` is rejected). See
> [Background reasoning and async tools in Duplex 1](/docs/live-api/duplex#async-tools).

Background reasoning changes the conversational lifecycle in two key ways:

-   **Conversational fillers**: The model speaks intermediate updates (such as
    "Checking flight options now") while executing tools in the background.
-   **Multi-segment turn tracking**: Because the model can speak multiple times
    during a single request, turn completion signals depend on the API surface:
    -   **`gemini-live-1` on Live Interactions API**: Track
        `interaction.status_update` (`"in_progress"` vs. `"idle"`).
    -   **`gemini-live-1`, `gemini-4-live`, and
        `gemini-3.8-live-extended-thinking` on `BidiGenerateContent`**: Emit
        `server_content.turn_complete: true` on each spoken Talker utterance
        alongside `server_content.interaction_status` (`"IN_PROGRESS"` vs.
        `"IDLE"`). Wait for `interaction_status == "IDLE"` to know the full
        multi-step turn is complete.


The following diagram compares the interaction lifecycles between standard Live
voice sessions and Thinking with background reasoning:

![](https://www.gstatic.com/cloud-cms/d358052eb48e0aed4b9d7b95d66c61c0.svg)

## Choosing the right thinking level {#choosing-a-model}

When configuring [`gemini-live-1`](/docs/models/gemini-live-1) (or
[`gemini-4-live`](/docs/models/gemini-4-live)), weigh three main
considerations: response latency, task complexity, and client state handling.

### When to use fast default mode (`MINIMAL` or omitted) {#when-to-use-live}

Omit `thinking_level` or set `thinking_level="MINIMAL"` on `gemini-live-1` for
low-latency conversational voice agents where immediate turn-taking is essential
and tasks are direct.

-   **Conversational voice assistants**: Customer service triage, language
    practice, voice search, and interactive storytelling.
-   **Fast tool execution**: Workflows where external tools return within
    milliseconds (such as reading sensor values or controlling smart devices).
-   **Simple client logic**: Applications where each user turn receives a single
    model response, and `turnComplete: true` reliably signals when the session
    is idle.

### When to use deeper thinking (`LOW`, `MEDIUM`, or `HIGH`) {#when-to-use-thinking}

Set `thinking_level` to `LOW`, `MEDIUM`, or `HIGH` on `gemini-live-1` when your
agent must evaluate complex data, plan multiple steps, or handle tools that
take several seconds to run.

-   **Multi-step diagnostics and support**: Technical support agents diagnosing
    system issues across multiple logs, error codes, and configuration checks.
-   **Coordinated data retrieval**: Travel and booking agents that search
    flights, query hotels, and compare prices across parallel API calls.
-   **STEM and code tutoring**: Educational agents that verify formulas, debug
    code, or work through multi-step logic before speaking an explanation.
-   **Masking tool latency**: Voice experiences where long-running functions
    would otherwise create awkward silence for the listener.

### Key differences summary {#key-differences}

The following table summarizes the technical differences between the two
`gemini-live-1` modes:

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Fast default mode (`MINIMAL` or omitted)

</th>
<th>

Deeper thinking mode (`LOW`, `MEDIUM`, `HIGH`)

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

**Primary use cases**

</th>
<th>

Low-latency voice agents, direct commands, fast tools

</th>
<th>

Multi-step problem solving, complex planning, multi-tool workflows

</th>
</tr>
<tr>
<td>

**Model endpoint**

</td>
<td>

`gemini-live-1`

</td>
<td>

`gemini-live-1`

</td>
</tr>
<tr>
<td>

**Reasoning configuration**

</td>
<td>

Omit `thinking_level` or set `MINIMAL`

</td>
<td>

Set `thinking_level` to `LOW`, `MEDIUM`, or `HIGH` (`thinking_budget` and `XHIGH` are rejected on `gemini-live-1`; `include_thoughts` is accepted and ignored on `gemini-live-1`, and supported on `gemini-4-live`)

</td>
</tr>
<tr>
<td>

**Turn boundaries**

</td>
<td>

`turnComplete: true` closes the turn and returns to idle

</td>
<td>

On `BidiGenerateContent` (`gemini-live-1` and `gemini-4-live`): `turn_complete: true` fires on each spoken utterance; track `server_content.interaction_status` (`IN_PROGRESS` vs. `IDLE`) for full turn completion. On Live Interactions: track `interaction.status_update` (`"in_progress"` vs. `"idle"`)

</td>
</tr>
<tr>
<td>

**Conversational fillers**

</td>
<td>

Model responds directly without background thinking delays

</td>
<td>

Model streams intermediate conversational updates while processing

</td>
</tr>
<tr>
<td>

**Tool execution**

</td>
<td>

Supports synchronous (`BLOCKING`) and asynchronous (`NON_BLOCKING`) tools, plus function response scheduling

</td>
<td>

Requires asynchronous (`NON_BLOCKING`) tool declarations; `BLOCKING` calls and function response scheduling are not supported

</td>
</tr>
</tbody>
</table>

## Migration and integration paths {#migration-paths}

Follow these steps to upgrade existing voice applications or enable Thinking in
your `gemini-live-1` sessions.

### Upgrading from Gemini 4 Live, 3.8 Live, or 3.1 Flash Live {#upgrading-from-31}

For existing voice applications using `gemini-4-live`, `gemini-3.8-live`, or
`gemini-3.1-flash-live-preview`, update the model string to `gemini-live-1` and
omit `thinking_level` (or set `MINIMAL`) to keep the same fast turn lifecycle:

```json
{
  "setup": {
    "model": "models/gemini-live-1"
  }
}
```

In the default `minimal` mode, `turnComplete` works the same as on
`gemini-4-live`. Before switching, check
[what's different on Gemini Live 1](/docs/models/gemini-live-1#upgrade-bidi).

### Adopting Thinking {#adopting-thinking}

To enable background reasoning on `gemini-live-1` (or migrate from
`gemini-3.8-live-extended-thinking`), update three integration points:

1.  **Track multi-segment turn completion**: In Thinking sessions, the model
    emits intermediate spoken updates while reasoning. On `BidiGenerateContent`
    (`gemini-live-1`, `gemini-4-live`, and `gemini-3.8-live-extended-thinking`),
    each spoken utterance emits `server_content.turn_complete: true` alongside
    `server_content.interaction_status` (`IN_PROGRESS` vs. `IDLE`). Wait for
    `IDLE` before treating the full multi-step turn as complete. On the Live
    Interactions API, inspect `interaction.status_update` for `"idle"` instead.

Python

```python
if message.server_content and message.server_content.interaction_status:
    status = str(message.server_content.interaction_status)
    if status.endswith("IDLE"):
        # Full multi-step turn is complete and idle
        set_ui_state("listening")
    elif status.endswith("IN_PROGRESS"):
        # Intermediate spoken filler ended; background reasoning continues
        set_ui_state("thinking")
```

JavaScript

```javascript
const status = message.serverContent?.interactionStatus;
if (status === 'IDLE') {
  // Full multi-step turn is complete and idle
  setUiState('listening');
} else if (status === 'IN_PROGRESS') {
  // Intermediate spoken filler ended; background reasoning continues
  setUiState('thinking');
}
```

1. **Declare non-blocking functions**: Set `"behavior": "NON_BLOCKING"` on all
   function declarations. Deeper thinking levels run tools asynchronously while
   streaming spoken updates. Synchronous `BLOCKING` tools and function response
   scheduling (`SILENT`, `WHEN_IDLE`, `INTERRUPT`) return an error.

Python

```python
search_flights = types.FunctionDeclaration(
    name="search_flights",
    description="Searches for available flights.",
    behavior="NON_BLOCKING",
    parameters={
        "type": "OBJECT",
        "properties": {
            "destination": {"type": "STRING"},
        },
        "required": ["destination"],
    },
)
```

JavaScript

```javascript
const searchFlights = {
  name: 'search_flights',
  description: 'Searches for available flights.',
  behavior: 'NON_BLOCKING',
  parameters: {
    type: 'OBJECT',
    properties: {
      destination: { type: 'STRING' },
    },
    required: ['destination'],
  },
};
```

1. **Configure reasoning depth**: Set `thinking_config` in your session
   configuration to adjust reasoning levels (`LOW`, `MEDIUM`, or `HIGH`). Omit
   `thinking_level` or set `MINIMAL` to stay in fast default mode.

Python

```python
config = types.LiveConnectConfig(
    response_modalities=["AUDIO"],
    thinking_config=types.ThinkingConfig(
        thinking_level="low",
    ),
    tools=[types.Tool(function_declarations=[search_flights])],
)
```

JavaScript

```javascript
const config = {
  responseModalities: [Modality.AUDIO],
  thinkingConfig: {
    thinkingLevel: 'low',
  },
  tools: [{ functionDeclarations: [searchFlights] }],
};
```

## Protocol side-by-side comparison {#protocol-comparison}

This section compares the WebSocket messages exchanged during each phase of a
Live API session.

### Step 1: Session setup {#step-1-setup}

Both models connect to the same WebSocket endpoint:

```text
wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=$API_KEY
```

-   **Identical**: WebSocket URL, API key authentication, and model string
    (`models/gemini-live-1`).
-   **Thinking configuration**: Adding `thinkingConfig` with `thinkingLevel` set
    to `LOW`, `MEDIUM`, or `HIGH` enables background reasoning.
-   **Tool behavior**: Deeper thinking levels require `"behavior":
    "NON_BLOCKING"` on function declarations.

Fast default mode

```json
{
  "setup": {
    "model": "models/gemini-live-1",
    "generationConfig": {
      "responseModalities": ["AUDIO"],
      "speechConfig": {
        "voiceConfig": {
          "prebuiltVoiceConfig": {
            "voiceName": "Puck"
          }
        }
      }
    }
  }
}
```

Deeper thinking mode

```json
{
  "setup": {
    "model": "models/gemini-live-1",
    "generationConfig": {
      "responseModalities": ["AUDIO"],
      "speechConfig": {
        "voiceConfig": {
          "prebuiltVoiceConfig": {
            "voiceName": "Puck"
          }
        }
      },
      "thinkingConfig": {
        "thinkingLevel": "LOW"
      }
    },
    "tools": [{
      "functionDeclarations": [{
        "name": "searchFlights",
        "description": "Searches for flights between cities.",
        "behavior": "NON_BLOCKING",
        "parameters": {
          "type": "OBJECT",
          "properties": {
            "destination": { "type": "STRING" }
          },
          "required": ["destination"]
        }
      }]
    }]
  }
}
```

Both models receive the same server acknowledgment upon connection:

```json
{
  "setupComplete": {}
}
```

### Step 2: User audio input {#step-2-user-input}

Audio streaming is identical across both models. Real-time 16kHz raw PCM audio
chunks are streamed using `realtimeInput`:

```json
{
  "realtimeInput": {
    "audio": {
      "data": "UklGRiQAAABXQVZF...",
      "mimeType": "audio/pcm;rate=16000"
    }
  }
}
```

### Step 3: Model response and state lifecycle {#step-3-model-response}

Both models stream 24kHz PCM audio chunks in `serverContent.modelTurn`. However,
lifecycle management differs:

#### Fast default mode response flow

1.  The server streams audio chunks for the turn.
2.  The server sends `turnComplete: true`, indicating the model is finished
    speaking and the session is idle.

```json
// 1. Audio stream chunks
{
  "serverContent": {
    "modelTurn": {
      "parts": [
        {
          "inlineData": {
            "mimeType": "audio/pcm;rate=24000",
            "data": "..."
          }
        }
      ]
    }
  }
}

// 2. Turn completion -> Signals client to switch UI to Idle/Listening
{
  "serverContent": {
    "turnComplete": true
  }
}
```

#### Deeper thinking mode response flow

On `BidiGenerateContent` (`gemini-live-1`, `gemini-4-live`, and
`gemini-3.8-live-extended-thinking`), each spoken Talker utterance ends with
`turnComplete: true` accompanied by `interactionStatus` (`"IN_PROGRESS"` while
background reasoning or tool work continues, and `"IDLE"` once the entire
multi-step turn finishes):

1.  **Spoken filler**: The model emits intermediate speech (such as *"Checking
    flights to Seattle..."*) followed by `turnComplete: true` and
    `interactionStatus: "IN_PROGRESS"` while background reasoning continues.
2.  **Asynchronous tool call**: The server emits the tool call while the
    multi-step turn remains active and waits for the tool response.
3.  **Tool response**: The client executes the function and returns the output.
4.  **Final response**: The server delivers the complete answer followed by
    `turnComplete: true` and `interactionStatus: "IDLE"` when the turn is idle.

```json
// 1. Spoken verbal filler while background reasoning proceeds
{
  "serverContent": {
    "modelTurn": {
      "parts": [
        {
          "inlineData": {
            "mimeType": "audio/pcm;rate=24000",
            "data": "..."
          }
        }
      ]
    },
    "turnComplete": true,
    "interactionStatus": "IN_PROGRESS"
  }
}

// 2. Asynchronous tool call emitted while the turn remains active
{
  "toolCall": {
    "functionCalls": [
      {
        "id": "call_123",
        "name": "searchFlights",
        "args": {
          "destination": "Seattle"
        }
      }
    ]
  }
}

// 3. Client executes function and returns result
{
  "toolResponse": {
    "functionResponses": [
      {
        "response": {
          "output": {
            "flight": "DL 145",
            "price": "$145"
          }
        },
        "id": "call_123"
      }
    ]
  }
}

// 4. Final spoken answer delivered -> interactionStatus switches to IDLE
{
  "serverContent": {
    "modelTurn": {
      "parts": [
        {
          "inlineData": {
            "mimeType": "audio/pcm;rate=24000",
            "data": "..."
          }
        }
      ]
    },
    "turnComplete": true,
    "interactionStatus": "IDLE"
  }
}
```

## SDK implementation examples {#sdk-examples}

The following examples show how to configure Thinking on `gemini-live-1` over
`BidiGenerateContent` and track multi-segment completion with
`server_content.interaction_status` (`IN_PROGRESS` vs. `IDLE`) using the Google
GenAI SDK. (On the [Live Interactions API](/docs/live-api/live-interactions),
inspect `interaction.status_update` instead.)

Python

```python
import asyncio
from google import genai
from google.genai import types

client = genai.Client(http_options={"api_version": "v1beta"})
model = "gemini-live-1"

# Define non-blocking function declaration
search_flights = types.FunctionDeclaration(
    name="search_flights",
    description="Searches for available flights to a destination.",
    behavior="NON_BLOCKING",
    parameters={
        "type": "OBJECT",
        "properties": {
            "destination": {"type": "STRING"}
        },
        "required": ["destination"]
    }
)

config = types.LiveConnectConfig(
    response_modalities=["AUDIO"],
    thinking_config=types.ThinkingConfig(
        thinking_level="LOW"
    ),
    tools=[types.Tool(function_declarations=[search_flights])]
)

async def main():
    async with client.aio.live.connect(model=model, config=config) as session:
        print("Session connected with Thinking")

        async for message in session.receive():
            # Handle audio output parts
            if message.server_content and message.server_content.model_turn:
                for part in message.server_content.model_turn.parts:
                    if part.inline_data:
                        # Process 24kHz audio chunk
                        pass

            # Handle asynchronous tool call
            if message.tool_call:
                for call in message.tool_call.function_calls:
                    print(f"Executing tool: {call.name}")
                    # Simulate function execution
                    response = types.FunctionResponse(
                        id=call.id,
                        name=call.name,
                        response={"result": "Flight DL 145 ($145)"}
                    )
                    await session.send_tool_response(
                        function_responses=[response]
                    )

            # Track full multi-step turn completion via interaction_status
            # (turn_complete fires on each spoken Talker utterance).
            if message.server_content and message.server_content.interaction_status:
                status = str(message.server_content.interaction_status)
                if status.endswith("IDLE"):
                    print("Session is idle and ready for user input.")
                elif status.endswith("IN_PROGRESS"):
                    print("Spoken segment ended; background reasoning continues.")

if __name__ == "__main__":
    asyncio.run(main())
```

JavaScript

```javascript
import { GoogleGenAI, Modality } from '@google/genai';

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
const model = 'gemini-live-1';

const searchFlights = {
  name: 'search_flights',
  description: 'Searches for available flights to a destination.',
  behavior: 'NON_BLOCKING',
  parameters: {
    type: 'OBJECT',
    properties: {
      destination: { type: 'STRING' }
    },
    required: ['destination']
  }
};

const config = {
  responseModalities: [Modality.AUDIO],
  thinkingConfig: {
    thinkingLevel: 'LOW'
  },
  tools: [{ functionDeclarations: [searchFlights] }]
};

async function main() {
  const session = await ai.live.connect({
    model: model,
    config: config,
    callbacks: {
      onopen: () => console.log('Session connected'),
      onmessage: (message) => {
        if (message.toolCall) {
          for (const call of message.toolCall.functionCalls) {
            console.log(`Executing tool: ${call.name}`);
            session.sendToolResponse({
              functionResponses: [{
                id: call.id,
                name: call.name,
                response: { result: 'Flight DL 145 ($145)' }
              }]
            });
          }
        }

        // Track full multi-step turn completion via interactionStatus
        // (turnComplete fires on each spoken Talker utterance).
        const status = message.serverContent?.interactionStatus;
        if (status === 'IDLE') {
          console.log('Session is idle and waiting for input.');
        } else if (status === 'IN_PROGRESS') {
          console.log('Spoken segment ended; background reasoning continues.');
        }
      }
    }
  });
}

main();
```

## What's next {#whats-next}

-   Read the [Gemini Live 1](/docs/models/gemini-live-1) and [Gemini Live Duplex 1](/docs/models/gemini-live-duplex-1) model pages.
-   Check the [Model comparison](/docs/live-api/capabilities#model-comparison) table for detailed feature
    comparisons across all Live API models.
-   Learn more about function calling in the [Live API Tool use](/docs/live-api/tools)
    guide.
-   Review [Session management](/docs/live-api/session-management) to handle session resumption
    and context lifecycle.
