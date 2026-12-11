# GPT-Live partner integrations

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

## Choose an integration

Use the guide for your existing voice framework or telephony provider. Each partner maintains its setup instructions and supported package versions; the OpenAI guides cover the shared GPT-Live session and delegation behavior.

| Partner                                                                                       | Integration                                                                      |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [LiveKit](https://docs.livekit.io/agents/models/realtime/plugins/gpt-live)                    | Build GPT-Live voice agents with LiveKit’s OpenAI plugin.                        |
| [Twilio](https://www.twilio.com/en-us/blog/developers/twilio-openai-gpt-live-1-api-resources) | Connect incoming and outgoing phone calls to GPT-Live with Twilio Agent Connect. |
| [Telnyx](https://developers.telnyx.com/docs/voice/sip-trunking/gpt-live-configuration-guide)  | Build outbound calling experiences with GPT-Live and the Telnyx Voice API.       |
| [Bandwidth](https://dev.bandwidth.com/docs/voice/integrations/openai/live/sip/)               | Connect incoming calls to GPT-Live over SIP with Bandwidth Universal Platform.   |
| [Daily/Pipecat](https://docs.pipecat.ai/api-reference/server/services/s2s/openai-live)        | Add GPT-Live to your application with Pipecat’s OpenAI Live service.             |

## Integration checklist

Follow the partner guide for installation, credentials, and a package version that supports `gpt-live-1`. Check how it handles audio formats, interruptions, session events, backend delegation, and call termination. A Realtime integration is not automatically compatible with GPT-Live.

For direct audio connections to GPT-Live, we recommend [WebRTC](https://developers.openai.com/api/docs/guides/voice-webrtc.md?api=live), including from a server. [WebSockets](https://developers.openai.com/api/docs/guides/voice-websockets.md?api=live) are also supported. For phone calls, read [Telephony and SIP](https://developers.openai.com/api/docs/guides/voice-sip.md?api=live).