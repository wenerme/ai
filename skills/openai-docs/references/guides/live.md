# Getting started with GPT-Live

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

GPT-Live handles a spoken conversation while a backend agent looks up information, uses tools, and completes tasks. It can listen while speaking (**full duplex**). Sending work to the backend is called **delegation**.

With [GPT-Live-1.2](https://developers.openai.com/api/docs/models/gpt-live-1.2), callers can [share live video](#add-video) while they talk.

**[Start the GPT-Live training](https://developers.openai.com/api/training/gpt-live)** to build a voice app, customize how it speaks, and connect it to backend tools.

Try a voice conversation below without signing in.

## Add video

To try video in the playground, select **Preview camera**, then **Start with video**. If you're already on a call, select **Share camera**. Select **Stop sharing** to turn off the camera and keep talking.

In your app, send video and microphone audio over the same WebRTC connection. Follow the [WebRTC example](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#share-video) to let callers turn the camera on and off during a call.

## Understand the two parts

- **GPT-Live handles conversation.** It listens, speaks, and decides when to ask the backend for help. Give it a short prompt for conversation style and when to delegate.
- **The backend handles delegated tasks.** With Responses delegation, use a supported Responses model. You can [include audio from the caller’s latest turn](https://developers.openai.com/api/docs/guides/live-delegation.md#include-the-callers-audio) alongside the transcript. With client delegation, connect any model, agent harness, or service your application runs. The backend reasons, uses tools, and returns results for GPT-Live to communicate. Keep detailed instructions, business rules, and tool workflows here.

Your application checks permissions, obtains required confirmations, runs functions that access your systems, and saves task progress. Backend work can continue when the caller interrupts the assistant; your application decides whether to finish or cancel it. See [Voice agents](https://developers.openai.com/api/docs/guides/voice-agents.md) to compare GPT-Live with Realtime and chained voice applications.





## Choose how to run the backend

Start with **[Responses delegation](https://developers.openai.com/api/docs/guides/live-delegation.md?delegation-mode=responses#configure-responses-delegation)** to have OpenAI run the backend model and pass conversation context and results between it and GPT-Live. Your application still runs your own function tools. Choose **[client delegation](https://developers.openai.com/api/docs/guides/live-delegation.md?delegation-mode=client#configure-client-delegation)** to connect an existing agent or control the backend’s context, execution, and returned results yourself.

See [Choose a delegation mode](https://developers.openai.com/api/docs/guides/live-delegation.md#choose-a-delegation-mode) for the comparison and configuration details. Choose the mode when you create the session; to change modes, start a new session.

## Connect your first session

Start with the [GPT-Live WebRTC quickstart](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live). Its browser and server example connects microphone input and speaker output, with a Responses backend that can search the web.

You need a microphone, a browser page served over HTTPS or localhost, and a trusted server with an OpenAI project API key. Keep the key on the server.

1. Set the session model to [`gpt-live-1.2`](https://developers.openai.com/api/docs/models/gpt-live-1.2). Write a short [conversation prompt](https://developers.openai.com/api/docs/guides/live-prompting.md) that tells GPT-Live when to ask the backend for help.
2. Follow the quickstart to connect the browser's microphone, audio playback, and event channel. Your server creates the session and exchanges the browser's connection offer for an answer.
3. Wait for `session.started`. Ask a question that needs current information. Check that the assistant’s answer reflects the backend’s search result.
4. End the conversation and [close the session](https://developers.openai.com/api/docs/guides/live-conversations.md#usage-and-graceful-close) to collect final usage and release the connection.

GPT-Live bills voice sessions by duration and charges separately for backend model and tool usage. See [GPT-Live pricing](https://developers.openai.com/api/docs/pricing.md#live-session-duration) for the current rate and [Cost optimization](https://developers.openai.com/api/docs/guides/voice-latency-cost.md?api=live) for ways to reduce costs.

## Sample apps and client SDKs

- **[OpenAI Live Console](https://github.com/openai/openai-live-console)** is a local sample app for exploring GPT-Live conversations, delegation, and backend tool activity.
- **[Switchboard OpenAI Live Toolkit](https://github.com/switchboard-sdk/openai-live-toolkit)** is a third-party React Native SDK for building GPT-Live applications on iOS.

## Choose a connection

- **[WebRTC](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live)** carries microphone audio, optional video input, and spoken replies on media tracks. A data channel carries JSON events. Use [Instant Connect](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live#use-instant-connect) to prepare the connection before the user starts a conversation.
- **[WebSockets](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live)** are a supported alternative. One connection carries audio and control events.
- **[Telephony and SIP](https://developers.openai.com/api/docs/guides/voice-sip.md?api=live)** for connecting phone calls.

You are responsible for ensuring that your and your End Users’ API use complies with all applicable laws and regulations, including obtaining required consent, honoring applicable do-not-call, time-of-day, and opt-out requirements, and providing required disclosures.

To monitor or control an existing session from your backend, add a [server-side connection](https://developers.openai.com/api/docs/guides/voice-server-controls.md?api=live). This additional WebSocket is called a **sideband**; audio continues through the session’s primary connection.

## Partner integrations

If your application already uses **LiveKit**, **Twilio**, **Telnyx**, **Bandwidth**, or **Daily/Pipecat**, follow the [partner integration overview](https://developers.openai.com/api/docs/guides/live-partner-integrations.md) to connect its existing calls or audio streams to GPT-Live.

## Continue building

- Shape conversation style and delegation behavior in [Prompting GPT-Live](https://developers.openai.com/api/docs/guides/live-prompting.md).
- Connect tools and reduce backend latency in [Delegation and tools](https://developers.openai.com/api/docs/guides/live-delegation.md).
- Manage context, transcripts, and session lifecycle in [Managing sessions](https://developers.openai.com/api/docs/guides/live-conversations.md).
- Choose a migration path for your Realtime or text-based agent in [Migrate to GPT-Live](https://developers.openai.com/api/docs/guides/live-migration.md).
- Test conversation and task outcomes in [Evaluating voice agents](https://developers.openai.com/cookbook/examples/audio/voice_agent_evaluation).