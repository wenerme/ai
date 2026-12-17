---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fish.audio/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Introduction

> How to use the Fish Audio API

## Welcome

You can generate a new API key on [Get Started](https://fish.audio/app/developers/get-started/?utm_source=docs\&utm_medium=api-reference\&utm_content=get-api-key).

If an API key is exposed, delete it on [API Keys](https://fish.audio/app/api-keys/) and create a new one. Anyone who finds an exposed key can also revoke it with the [/apikey/revoke endpoint](https://docs.fish.audio/api-reference/endpoint/apikey/revoke-api-keys.md), without signing in.

## Quick Start

See our [Quick Start](../developer-guide/getting-started/quickstart.md) guide to generate audio in under 2 minutes.

## Errors

Errors return a JSON body with a `message` and a `status`; some endpoints add fields. Errors from the network edge in front of the API, such as some `413` or `5xx` responses, may not have a JSON body. See [Errors](https://docs.fish.audio/api-reference/errors.md) for the full status-code table, retry guidance, and SDK exception handling.

## OpenAPI Schema

Fish Audio publishes a canonical OpenAPI schema at [https://api.fish.audio/openapi.json](https://api.fish.audio/openapi.json).
When working with AI coding agents or IDE assistants, mention this schema URL as part of your prompt or project context so the agent can understand Fish Audio's endpoints, request and response models, authentication requirements, and supported parameters directly from the machine-readable API contract.

## Distributed Tracing

Fish Audio inference APIs accept the W3C `traceparent` header so your business-side trace and Fish Audio's inference-side trace can share the same trace ID. See [Tracing & Performance Analysis](https://docs.fish.audio/api-reference/observability.md) for supported endpoints, examples, and enterprise performance analysis details.

## Create a Voice Clone

Use our [/model endpoint](endpoint/model/create-model.md) to create a voice clone model.

## Generate Speech

Use our [/v1/tts endpoint](endpoint/openapi-v1/text-to-speech.md) to generate speech.

## Edit Recorded Speech

Use our [/v1/audio/infill endpoint](https://docs.fish.audio/api-reference/endpoint/openapi-v1/audio-infill.md) to regenerate part of a recording with drama-3 and get the whole take back.

## Design a Voice

Use our [/v1/voice-design endpoint](endpoint/openapi-v1/voice-design.md) to generate candidate voices from a prompt.

## Real-time streaming and live conversations

* [Realtime Text to Speech](https://docs.fish.audio/features/text-to-speech/realtime.md) returns audio as you send text.
* [Realtime Speech to Text](https://docs.fish.audio/features/speech-to-text/realtime.md) transcribes live audio turn by turn.
* [Duplex API](https://docs.fish.audio/features/duplex-api.md) handles listening and speaking while your LLM writes each reply.
* [Fish Realtime](https://docs.fish.audio/features/fish-realtime.md) uses one model to hear the caller and answer aloud.

The [Python](https://docs.fish.audio/api-reference/sdk/python/overview.md), [JavaScript](https://docs.fish.audio/api-reference/sdk/javascript/api-reference.md) and [Go](https://docs.fish.audio/api-reference/sdk/go/client.md) SDKs open the first three WebSockets for you. Fish Realtime uses the OpenAI Realtime API protocol, so you can connect with an [OpenAI SDK](endpoint/websocket/realtime.md#use-the-openai-sdk). The protocols are in the API reference: [WebSocket TTS Streaming](endpoint/websocket/tts-live.md), [WebSocket Realtime Speech to Text](https://docs.fish.audio/api-reference/endpoint/websocket/asr-realtime.md), [Duplex API Converse](https://docs.fish.audio/api-reference/endpoint/websocket/duplex-api-converse.md) and [Fish Realtime](endpoint/websocket/realtime.md).

## Rate Limits

You can find the rate limits for each endpoint in the [Rate Limits](../developer-guide/models-pricing/pricing-and-rate-limits.md) section.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
