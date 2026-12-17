---
name: fish-audio-docs
description: Use when integrating Fish Audio text-to-speech, SSE or WebSocket audio streaming, voice design or voice model APIs, or checking Fish Audio quotas, pricing, and key scopes.
---

# Fish Audio API

Start with the [local official index](references/index.md).

- For request fields and output formats, use [Text to Speech](references/api-reference/endpoint/openapi-v1/text-to-speech.md) and the [REST OpenAPI schema](references/openapi.json).
- For streaming, choose between [SSE with timestamps](references/api-reference/endpoint/openapi-v1/text-to-speech-stream-with-timestamps.md), [TTS Live](references/api-reference/endpoint/websocket/tts-live.md), and the [realtime WebSocket](references/api-reference/endpoint/websocket/realtime.md). Read the selected protocol's events and encoding before implementing the client.
- For voices, distinguish [voice design](references/api-reference/endpoint/openapi-v1/voice-design.md) from [creating a voice model](references/api-reference/endpoint/model/create-model.md). Check [key scopes](references/developer-guide/getting-started/api-keys-and-scopes.md) and current [pricing and rate limits](references/developer-guide/models-pricing/pricing-and-rate-limits.md) upstream.
