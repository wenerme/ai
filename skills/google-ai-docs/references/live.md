> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Live API overview

The Live API enables low-latency, real-time voice and vision interactions with
Gemini. It processes continuous streams of audio, images, and text to deliver
immediate, human-like spoken responses, creating a natural conversational
experience for your users.

![](https://www.gstatic.com/cloud-cms/995b16822e9fa0e87694e97e1da60e42.png)

[Try in AI Studio](https://aistudio.google.com/live?model=gemini-4-live) [Clone examples from GitHub](https://github.com/google-gemini/gemini-live-api-examples) [Use coding agent skills](/docs/coding-agents)

## Use cases {#use-cases}

Live API can be used to build real-time voice agents for a
variety of industries, including:

* **E-commerce and retail:** Shopping assistants that offer personalized
  recommendations and support agents that resolve customer issues.

* **Gaming:** Interactive non-player characters (NPCs), in-game help
  assistants, and real-time translation of in-game content.

* **Next-gen interfaces:** Voice- and video-enabled experiences in robotics,
  smart glasses, and vehicles.

* **Healthcare:** Health companions for patient support and education.

* **Financial services:** AI advisors for wealth management and investment
  guidance.

* **Education:** AI mentors and learner companions that provide personalized
  instruction and feedback.

* **Translation and localization:** Real-time, low-latency translation of
  spoken conversations, enabling seamless multilingual communication.

* **Live transcription and captioning:** Real-time speech-to-text streaming for
  live subtitles, meeting transcription, voice dictation, and customer call logging.


## Key features {#key-features}

Live API offers a comprehensive set of features for building
robust voice agents:

* [**Multilingual support**](/docs/live-api/capabilities#supported-languages):
  Converse in 70 supported languages.

* [**Barge-in**](/docs/live-api/capabilities#interruptions):
  Users can interrupt the model at any time for responsive interactions.

* [**Tool use**](/docs/live-api/tools):
  Integrates tools like function calling and Google Search for dynamic
  interactions.

* [**Audio transcriptions**](/docs/live-api/capabilities#audio-transcription):
  Provides text transcripts of both user input and model output.

* [**Proactive audio**](/docs/live-api/capabilities#proactive-audio):
  Lets you control when the model responds and in what contexts.

* [**Affective dialog**](/docs/live-api/capabilities#affective-dialog):
  Adapts response style and tone to match the user's input expression.

* [**Live Transcription**](/docs/live-api/live-transcribe):
  Real-time, continuous speech-to-text streaming with automatic language detection and custom vocabulary.

* [**Live Translation**](/docs/live-api/live-translate):
  Real-time voice-to-voice translation in 70+ languages.


## Technical specifications {#technical-specifications}

The following table outlines the technical specifications for the
Live API:

<table>
<thead>
<tr>
<th>

Category

</th>
<th>

Details

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input modalities

</th>
<th>

Audio (raw 16-bit PCM audio, 16kHz, little-endian), images (JPEG <= 1FPS), text

</th>
</tr>
<tr>
<td>

Output modalities

</td>
<td>

Audio (raw 16-bit PCM audio, 24kHz, little-endian)

</td>
</tr>
<tr>
<td>

Protocol

</td>
<td>

Stateful WebSocket connection (WSS)

</td>
</tr>
</tbody>
</table>

## Choose an implementation approach {#implementation-approach}

When integrating with Live API, you'll need to choose one of the following
implementation approaches:

- **Server-to-server**: Your backend connects to the Live API using
  [WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API). Typically, your client sends stream data (audio, video,
  text) to your server, which then forwards it to the Live API.

- **Client-to-server**: Your frontend code connects directly to the Live API
  using [WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) to stream data, bypassing your backend.


> Note: Client-to-server generally offers better performance for streaming audio
> and video, since it bypasses the need to send the stream to your backend first.
> It's also easier to set up since you don't need to implement a proxy that sends
> data from your client to your server and then your server to the API. However,
> for production environments, in order to mitigate security risks, we recommend
> using [ephemeral tokens](/docs/live-api/ephemeral-tokens) instead of standard
> API keys.

## Get started {#get-started}

Select the guide that matches your development environment:

[GenAI SDK tutorial](/docs/live-api/get-started-sdk) — Server-to-server — Connect to the Gemini Live API using the GenAI SDK to build a real-time multimodal application with a Python backend.

[WebSocket tutorial](/docs/live-api/get-started-websocket) — Client-to-server — Connect to the Gemini Live API using WebSockets to build a real-time multimodal application with a JavaScript frontend and ephemeral tokens.

[ADK tutorial](https://google.github.io/adk-docs/streaming/) — Agent Development Kit — Create an agent and use the Agent Development Kit (ADK) Streaming to enable voice and video communication.

## Partner integrations {#partner-integrations}

To streamline the development of real-time audio and video apps, you can use
a third-party integration that supports the Gemini Live API over WebRTC or
WebSockets.

[LiveKit](https://docs.livekit.io/agents/models/realtime/plugins/gemini/) — Use the Gemini Live API with LiveKit Agents.

[Pipecat by Daily](https://docs.pipecat.ai/guides/features/gemini-live) — Create a real-time AI chatbot using Gemini Live and Pipecat.

[Agora](https://docs.agora.io/en/conversational-ai/models/mllm/gemini) — Build real-time conversational AI applications with Agora.

[Stream Agents](https://getstream.io/agents/with/gemini) — Build real-time voice and video AI applications with Stream Agents.

[Vercel](https://vercel.com/docs/ai-gateway/modalities/realtime) — Build real-time voice agents using Gemini Live and Vercel AI Gateway.

[Fishjam by Software Mansion](https://docs.fishjam.io/tutorials/gemini-live-integration) — Create live video and audio streaming applications with Fishjam.

[Voximplant](https://voximplant.com/products/gemini-client) — Connect inbound and outbound calls to Live API with Voximplant.

[Firebase AI SDK](https://firebase.google.com/docs/ai-logic/live-api?api=dev) — Get started with the Gemini Live API using Firebase AI Logic.

