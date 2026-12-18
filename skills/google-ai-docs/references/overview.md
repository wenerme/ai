> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Welcome to Gemini API {.h0}

Go from a quick prompt to production apps and agents with the Gemini API.
Tackle complex coding and multimodal reasoning with Gemini, score calibrated
decisions with the Decisions API, or hand multi-step work to a managed agent.
Stream voice and video with the Live API, or generate images with Nano Banana,
video with Gemini Omni, and music with Lyria.

[Get Started](/docs/get-started) [Get API key](https://aistudio.google.com/apikey) Copy Agent Prompt

Agents

```bash
# Set up your coding agent with these tools

# Search live docs with the MCP server
npx add-mcp "https://gemini-api-docs-mcp.dev"

# Add skills for current SDK syntax and rules
npx skills add google-gemini/gemini-skills --skill gemini-api-dev

# In Antigravity, install both with one plugin
agy plugin install https://github.com/google-gemini/gemini-skills

# Let your agent call the API from the terminal
curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash
```

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-carbon",
    input="Explain how AI works in a few words"
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-4-carbon",
  input: "Explain how AI works in a few words",
});

console.log(interaction.output_text);
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "gemini-4-carbon",
    "input": "Explain how AI works in a few words"
  }'
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-4-carbon"))
        .input(InteractionsInput.of("Explain how AI works in a few words"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-4-carbon"),
            Input: interactions.NewInteractionsInput("Explain how AI works in a few words"),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-carbon",
    Input = InteractionsInput.CreateStr("Explain how AI works in a few words"),
});

Console.WriteLine(response.Interaction?.OutputText);
```

CLI

```bash
gemini-api generate "Explain how AI works in a few words" -m gemini-4-carbon
```

## Meet the models {#meet-the-models .hide-from-toc}

Compare reasoning depth, latency, and cost across our lineup in [Choosing a model](/docs/choosing-a-model).

Gemini 4 Carbon — Our most capable reasoning model with a shared 1M context window and long decodes up to 1M tokens.

*   *Model code* **gemini-4-carbon**
*   *Context* **1M tokens**
*   *Max output* **64K / 1M tokens**
*   *Modalities* **Text, Image, Audio, Video, Documents (PDF, Office, OpenDocument)**

[Try in AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-4-carbon) [/docs/models/gemini-4-carbon](/docs/models/gemini-4-carbon)

Gemini 4 Neon — Frontier-level intelligence with fast end-to-end task completion across complex software engineering, knowledge work, and science workflows, featuring a shared 1M context window and long decodes up to 1M tokens.

*   *Model code* **gemini-4-neon**
*   *Context* **1M tokens**
*   *Max output* **64K / 1M tokens**
*   *Modalities* **Text, Image, Audio, Video, Documents (PDF, Office, OpenDocument)**

[Try in AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-4-neon) [/docs/models/gemini-4-neon](/docs/models/gemini-4-neon)

Gemini 4 Hydrogen — Brings cutting-edge intelligence to everyone, with speed and efficiency for everyday coding and agentic workflows, featuring a shared 1M context window and long decodes up to 1M tokens.

*   *Model code* **gemini-4-hydrogen**
*   *Context* **1M tokens**
*   *Max output* **64K / 1M tokens**
*   *Modalities* **Text, Image, Audio, Video, Documents (PDF, Office, OpenDocument)**

[Try in AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-4-hydrogen) [/docs/models/gemini-4-hydrogen](/docs/models/gemini-4-hydrogen)

Gemini Decision — Specialized multimodal model for fast, calibrated yes/no, choice, and rubric score decisions with zero output tokens.

*   *Model code* **gemini-decision-2**
*   *Context* **256K tokens**
*   *Max output* **0 tokens (1,000 questions)**
*   *Modalities* **Text, Image, Audio, Video, PDF**

[Try in AI Studio](https://aistudio.google.com/apps/bundled/gemini-decisions-api-playground) [/docs/models/gemini-decision-2](/docs/models/gemini-decision-2)

Nano Banana 3 — High-efficiency image generation and editing model with native alpha transparency, layer decomposition, and object segmentation.

*   *Model code* **gemini-nano-banana-3**
*   *Context* **128K tokens**
*   *Max output* **64K tokens**
*   *Modalities* **Text, Image, Video → Image, Text**

[Try in AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-nano-banana-3) [/docs/models/gemini-nano-banana-3](/docs/models/gemini-nano-banana-3)

[View all models](/docs/models)

## Explore Capabilities {#explore-capabilities .hide-from-toc}

Image

Python

```python
import base64
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Generate an image of a nano banana dish in a fancy restaurant",
    response_format={"type": "image", "aspect_ratio": "16:9", "image_size": "2K"},
)

with open("nano_banana.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-nano-banana-3",
  input: "Generate an image of a nano banana dish in a fancy restaurant",
  response_format: { type: "image", aspect_ratio: "16:9", image_size: "2K" },
});

fs.writeFileSync("nano_banana.png", Buffer.from(interaction.output_image.data, "base64"));
```

### Image generation

Generate and edit highly contextual images natively with Nano Banana models
using text, image, or interleaved multimodal prompts.

*    **Native alpha transparency**, layer decomposition,
    and object segmentation
*    **Up to 8K resolution** with flexible aspect ratios
*    **Multi-turn editing** and character consistency
*    **Search-grounded** visual accuracy and text
    rendering

[Read docs](/docs/image-generation)

Video

Python

```python
import base64
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-omni-1.2-flash",
    input="A cinematic close-up of two people talking by a window in the rain",
)

with open("dialogue_example.mp4", "wb") as f:
    f.write(base64.b64decode(interaction.output_video.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-omni-1.2-flash",
  input: "A cinematic close-up of two people talking by a window in the rain",
});

if (interaction.output_video?.data) {
  fs.writeFileSync(
    "dialogue_example.mp4",
    Buffer.from(interaction.output_video.data, "base64")
  );
}
```

### Video generation

Create high-definition video with natively synchronized dialogue, sound effects,
and ambient audio from text or image prompts.

*    **Native audio & dialogue** synchronized to motion
*    **Frame interpolation** with first and last frame
    control
*    **Reference images** to preserve character and
    style

[Read docs](/docs/video)

Voice

Python

```python
import asyncio
from google import genai
from google.genai import types

client = genai.Client(http_options={"api_version": "v1beta"})

async def main():
    config = types.LiveConnectConfig(response_modalities=["AUDIO"])
    async with client.aio.live.connect(
        model="gemini-live-1", config=config
    ) as session:
        await session.send_client_content(
            turns={"parts": [{"text": "Hello! Tell me a quick fun fact."}]}
        )
        async for response in session.receive():
            if response.data is not None:
                # Stream raw PCM audio bytes to speaker
                pass

asyncio.run(main())
```

JavaScript

```javascript
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const session = await ai.live.connect({
  model: "gemini-live-1",
  config: { responseModalities: [Modality.AUDIO] },
  callbacks: {
    onmessage: (message) => {
      if (message.serverContent?.modelTurn) {
        // Handle low-latency streaming audio chunks
      }
    },
  },
});

session.sendClientContent({
  turns: [{ parts: [{ text: "Hello! Tell me a quick fun fact." }] }],
});
```

### Voice agents with Live API

Build real-time, bidirectional voice and video agents with sub-second latency,
natural barge-in, and live tool calling.

*    **WebRTC and WebSocket streaming** with
    [Gemini Live 1](/docs/models/gemini-live-1) and
    [Gemini Live Duplex 1](/docs/live-api/duplex)
*    **Natural barge-in and full-duplex audio-visual
    streaming** for low-latency voice agents and real-time peers
*    **Over 2,000 expressive voices** across 70+
    languages with configurable thinking

[Read docs](/docs/live-api)

Interactive worlds

Python

```python
import asyncio
from google import genai


async def main():
    client = genai.Client(http_options={"api_version": "v1beta"})
    interaction = await client.aio.interactions.create(
        model="genie-4", api_version="v1beta"
    )
    async with client.aio.interactions.connect(
        interaction.id, api_version="v1beta"
    ) as session:
        await session.send(
            {
                "event_type": "world_setup",
                "world_prompt": {
                    "text": "First-person POV on a cobblestone bridge inside a living oil painting at twilight. Audio: Water lapping against stone, leaves rustling.",
                },
            }
        )
        frames = 0
        async for event in session.receive():
            if event.event_type == "step.delta" and getattr(event.delta, "type", None) == "video":
                frames += 1
                if frames == 1:
                    await session.send(
                        {"event_type": "user_action", "action": "key_down", "input": "key_w"}
                    )
                elif frames == 72:
                    await session.complete()
            elif event.event_type == "interaction.completed":
                break


asyncio.run(main())
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

// Connect in browser using an interaction-scoped authToken from your server
const clientAi = new GoogleGenAI({ apiKey: authToken, apiVersion: "v1beta" });
const session = await clientAi.interactions.connect(interactionId, {
  transport: "webrtc",
  api_version: "v1beta",
});

session.transport.setVideoElement(document.querySelector("#world-video"));

await session.send({
  event_type: "world_setup",
  world_prompt: {
    text: "First-person POV on a cobblestone bridge inside a living oil painting at twilight. Audio: Water lapping against stone, leaves rustling.",
  },
});

await session.send({
  event_type: "user_action",
  action: "key_down",
  input: "key_w",
});
// Call await session.complete() when the user exits to stop billing
```

### Interactive world generation

Stream steerable `24 fps` `16:9` worlds with synchronized `48 kHz` stereo audio
over WebRTC and WebSockets using Genie 4 on the Interactions API.

*    **Real-time keyboard & camera control** (`WASD` and
    arrow keys)
*    **Live natural-language world shifts** and spoken
    dialogue
*    **Text and 16:9 reference image** world seeding

[Read docs](/docs/genie)

Decisions

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

result = client.decisions.create(
    model="gemini-decision-2",
    input="The blue mug I ordered on Monday arrived cracked on Wednesday.",
    questions={
        "is_damaged": {
            "type": "noul",
            "instructions": "Did the item arrive damaged?",
        },
    },
)

answer = result.answers["is_damaged"]
print(f"P(damaged)={answer.noul:.2f} confidence={answer.confidence:.2f}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiVersion: "v1beta" });

const result = await ai.decisions.create({
  model: "gemini-decision-2",
  input: "The blue mug I ordered on Monday arrived cracked on Wednesday.",
  questions: {
    is_damaged: {
      type: "noul",
      instructions: "Did the item arrive damaged?",
    },
  },
});

const answer = result.answers?.is_damaged;
if (answer?.type === "noul") {
  console.log(`P(damaged)=${answer.noul} confidence=${answer.confidence}`);
}
```

### Calibrated decisions

Evaluate typed yes/no, single-select, and rubric score questions over text,
images, video, audio, and PDFs with [Gemini Decision 2](/docs/models/gemini-decision-2)
and zero output tokens.

*    **Calibrated probabilities** across yes/no, choice,
    and ordered score rubrics
*    **Up to 1,000 independent questions** over shared
    input in a single prefill pass
*    **Zero output tokens** across text, image, audio,
    video, and PDF inputs

[Read docs](/docs/decisions-api)

Thinking

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Find the flaw in this distributed lock protocol and fix it.",
    generation_config={
        "thinking_level": "high",
        "thinking_summaries": "auto",
    },
)

for step in interaction.steps:
    if step.type == "thought":
        for summary in step.summary or []:
            print("Thought summary:", summary.text)
print("Answer:", interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Find the flaw in this distributed lock protocol and fix it.",
  generation_config: {
    thinking_level: "high",
    thinking_summaries: "auto",
  },
});

for (const step of interaction.steps) {
  if (step.type === "thought") {
    for (const summary of step.summary ?? []) {
      console.log("Thought summary:", summary.text);
    }
  }
}
console.log("Answer:", interaction.output_text);
```

### Adaptive thinking

Control how deeply Gemini reasons before responding—from low-latency `low`
thinking to deep multi-step `xhigh` reasoning.

*    **Configurable thinking levels** (minimal, low,
    medium, high, xhigh)
*    **Transparent thought summaries** streamed in real
    time
*    **Interleaved reasoning** across tool calls and
    code execution

[Read docs](/docs/thinking)

Tools

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Who won the latest F1 Grand Prix and what were the lap times?",
    tools=[{"type": "google_search"}, {"type": "code_execution"}],
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Who won the latest F1 Grand Prix and what were the lap times?",
  tools: [{ type: "google_search" }, { type: "code_execution" }],
});

console.log(interaction.output_text);
```

### Built-in tools & function calling

Connect Gemini to live information, computation, and your own backend APIs with
hosted tools and custom function declarations.

*    **Google Search & URL Context** for live web
    grounding
*    **Code Execution** in a secure Python sandbox
*    **Custom Function Calling** for parallel multi-tool
    orchestration

[Read docs](/docs/tools)

Structured

Python

```python
from google import genai
from pydantic import BaseModel, Field

class FeedbackAnalysis(BaseModel):
    sentiment: str = Field(description="positive, neutral, or negative")
    summary: str = Field(description="One-sentence summary of the feedback.")
    action_items: list[str]

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="The new dashboard is fast, but exporting CSVs fails on mobile.",
    response_format={
        "type": "text",
        "mime_type": "application/json",
        "schema": FeedbackAnalysis.model_json_schema(),
    },
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const FeedbackSchema = z.object({
  sentiment: z.enum(["positive", "neutral", "negative"]),
  summary: z.string(),
  actionItems: z.array(z.string()),
});

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "The new dashboard is fast, but exporting CSVs fails on mobile.",
  response_format: {
    type: "text",
    mime_type: "application/json",
    schema: z.toJSONSchema(FeedbackSchema),
  },
});

console.log(JSON.parse(interaction.output_text));
```

### Structured outputs

Constrain Gemini responses to follow a strict JSON Schema, Pydantic model, or
Zod type for reliable downstream automation.

*    **Guaranteed JSON Schema** compliance on every
    response
*    **Native Pydantic & Zod** schema integration
*    **Compatible with tools** like Google Search and
    Code Execution

[Read docs](/docs/structured-output)

Long context

Python

```python
from google import genai

client = genai.Client()

uploaded_file = client.files.upload(file="full_codebase_archive.txt")

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {
            "type": "document",
            "uri": uploaded_file.uri,
            "mime_type": uploaded_file.mime_type,
        },
        {
            "type": "text",
            "text": "Trace how authentication tokens are refreshed across all services.",
        },
    ],
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const uploadedFile = await ai.files.upload({
  file: "full_codebase_archive.txt",
  config: { mimeType: "text/plain" },
});

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: [
    {
      type: "document",
      uri: uploadedFile.uri,
      mime_type: uploadedFile.mimeType,
    },
    {
      type: "text",
      text: "Trace how authentication tokens are refreshed across all services.",
    },
  ],
});

console.log(interaction.output_text);
```

### Long context

Input up to 1 million tokens of code, video, audio, or documents in a single
prompt for deep cross-file reasoning and in-context learning.

*    **1M+ token context window** (~50,000 lines of code
    or 8 novels)
*    **Near-perfect recall** across long multimodal
    inputs
*    **Context caching** to reduce cost and latency on
    repeated prompts

[Read docs](/docs/long-context)

Function calling

Python

```python
from google import genai

schedule_meeting = {
    "type": "function",
    "name": "schedule_meeting",
    "description": "Schedules a meeting with attendees at a given date and time.",
    "parameters": {
        "type": "object",
        "properties": {
            "attendees": {"type": "array", "items": {"type": "string"}},
            "date": {"type": "string"},
            "time": {"type": "string"},
            "topic": {"type": "string"},
        },
        "required": ["attendees", "date", "time", "topic"],
    },
}

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Schedule a meeting with Bob and Alice tomorrow at 10:00 AM about Q3 planning.",
    tools=[schedule_meeting],
)

for step in interaction.steps:
    if step.type == "function_call":
        print(step.name, step.arguments)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const scheduleMeeting = {
  type: "function",
  name: "schedule_meeting",
  description: "Schedules a meeting with attendees at a given date and time.",
  parameters: {
    type: "object",
    properties: {
      attendees: { type: "array", items: { type: "string" } },
      date: { type: "string" },
      time: { type: "string" },
      topic: { type: "string" },
    },
    required: ["attendees", "date", "time", "topic"],
  },
};

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Schedule a meeting with Bob and Alice tomorrow at 10:00 AM about Q3 planning.",
  tools: [scheduleMeeting],
});

for (const step of interaction.steps) {
  if (step.type === "function_call") {
    console.log(step.name, step.arguments);
  }
}
```

### Function calling

Connect Gemini to your own APIs, databases, and backend services with structured
function declarations and automatic argument extraction.

*    **Parallel & compositional** multi-step function
    calls
*    **Strict schema adherence** for tool arguments
*    **Seamless integration** with built-in tools and
    thinking

[Read docs](/docs/function-calling)

Document understanding

Python

```python
import base64
from google import genai

client = genai.Client()

with open("financial_report.pdf", "rb") as f:
    pdf_base64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input=[
        {
            "type": "document",
            "data": pdf_base64,
            "mime_type": "application/pdf",
        },
        {
            "type": "text",
            "text": "Summarize the key revenue drivers and extract the Q4 table.",
        },
    ],
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

const ai = new GoogleGenAI({});

const pdfData = fs.readFileSync("financial_report.pdf", {
  encoding: "base64",
});

const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: [
    {
      type: "document",
      data: pdfData,
      mime_type: "application/pdf",
    },
    {
      type: "text",
      text: "Summarize the key revenue drivers and extract the Q4 table.",
    },
  ],
});

console.log(interaction.output_text);
```

### Document understanding

Process up to 1,000 pages of PDFs with native visual and textual comprehension
across tables, charts, diagrams, and layouts.

*    **Native vision-based PDF parsing** beyond plain
    OCR
*    **Up to 1,000 pages** per document in a single
    request
*    **Structured extraction** of complex tables, forms,
    and figures

[Read docs](/docs/document-processing)

## Create agents {#create-agents .hide-from-toc}

Managed Agents give Gemini a workspace to plan and complete tasks on its own. In
a single request, Gemini can write and run code, search the web, and create
files in a hosted sandbox environment. Start with our prebuilt Antigravity
agent, or customize it with your own instructions and tools.

[Agents quickstart](/docs/managed-agents-quickstart) [Try in AI Studio](https://aistudio.google.com/prompts/new_chat?model=antigravity-preview-09-2026)

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    agent="antigravity-preview-09-2026",
    input=(
        "Research the top 5 sustainable fashion brands, "
        "compare their materials and pricing tiers, and "
        "build an interactive dashboard in analysis.html."
    ),
    environment="remote"
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const interaction = await ai.interactions.create({
  agent: "antigravity-preview-09-2026",
  input:
    "Research the top 5 sustainable fashion brands, " +
    "compare their materials and pricing tiers, and " +
    "build an interactive dashboard in analysis.html.",
  environment: "remote",
});

console.log(interaction.output_text);
```

REST

```bash
curl -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "agent": "antigravity-preview-09-2026",
    "input": "Research the top 5 sustainable fashion brands, compare their materials and pricing tiers, and build an interactive dashboard in analysis.html.",
    "environment": "remote"
  }'
```

Java

```java
import com.google.genai.Client;
import com.google.genai.types.HttpOptions;
import com.google.genai.gaos.models.interactions.AgentOption;
import com.google.genai.gaos.models.interactions.CreateAgentInteraction;
import com.google.genai.gaos.models.interactions.CreateAgentInteractionEnvironment;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = Client.builder().httpOptions(HttpOptions.builder().apiVersion("v1beta").build()).build();

CreateAgentInteraction params =
    CreateAgentInteraction.builder()
        .agent(AgentOption.of("antigravity-preview-09-2026"))
        .input(
            InteractionsInput.of(
                "Research the top 5 sustainable fashion brands, "
                    + "compare their materials and pricing tiers, and "
                    + "build an interactive dashboard in analysis.html."))
        .environment(CreateAgentInteractionEnvironment.of("remote"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params))
        .interaction()
        .get();

System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{HTTPOptions: genai.HTTPOptions{APIVersion: "v1beta"}})
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateAgentInteraction{
            Agent: interactions.AgentOption("antigravity-preview-09-2026"),
            Input: interactions.NewInteractionsInput(
                "Research the top 5 sustainable fashion brands, " +
                    "compare their materials and pricing tiers, and " +
                    "build an interactive dashboard in analysis.html.",
            ),
            Environment: genai.Ptr(interactions.NewCreateAgentInteractionEnvironment("remote")),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using Google.GenAI.Types;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });

var response = await client.Interactions.CreateAsync(new CreateAgentInteraction
{
    Agent = "antigravity-preview-09-2026",
    Input = InteractionsInput.CreateStr(
        "Research the top 5 sustainable fashion brands, " +
        "compare their materials and pricing tiers, and " +
        "build an interactive dashboard in analysis.html."),
    Environment = "remote",
});

Console.WriteLine(response.Interaction?.OutputText);
```

CLI

```bash
gemini-api agent run "Research the top 5 sustainable fashion brands, compare their materials and pricing tiers, and build an interactive dashboard in analysis.html." \
  --agent antigravity-preview-09-2026 \
  --body '{"environment":"remote"}'
```

## Interactions API {#interactions-api .hide-from-toc}

The **Interactions API** has become our default interface as of June 2026 and is
the best way to build with Gemini models and agents going forward. If you're
starting a new project, you should use the Interactions API. While it remains
supported, the `generateContent` API is now considered legacy.

[Interactions Overview](/docs/interactions-overview) — Learn how the Interactions API manages conversation state, messages, and output formats.

[Migration Guide](/docs/migrate-to-interactions) — Step-by-step guide to transition your code from generateContent to the Interactions API.

[Streaming](/docs/streaming) — Stream real-time tokens, incremental thoughts, and tool call events.

## Build in Google AI Studio {#google-ai-studio .hide-from-toc}

Prototype prompts and managed agents in Playground, vibe-code full-stack web
and Android apps in Build mode, and manage your plans, keys, and billing from
one workspace.

[AI Studio overview](/docs/ai-studio) — Explore Playground, Build mode, agents, and account tools in Google AI Studio.

[Build apps](/docs/aistudio-build-mode) — Generate, iterate on, and publish full-stack web apps and native Android apps from a prompt.

[Troubleshoot AI Studio](/docs/troubleshoot-ai-studio) — Diagnose access blocks, age verification, quota issues, and Google Cloud IAM permissions.
