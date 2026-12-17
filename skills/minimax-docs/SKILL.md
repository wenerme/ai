---
name: minimax-docs
description: Use when integrating mainland China MiniMax text models, including its OpenAI Chat Completions, Responses and Anthropic Messages APIs, tools, reasoning, prompt caching, model lists, SDK usage and rate limits.
---

# MiniMax Text API Documentation

Official [MiniMax mainland China docs](https://platform.minimax.cn/docs), with text, audio, music, and video APIs. Use the [local index](references/index.md) to find examples, endpoint pages and schema files. The international API and M Plan are separate; don't infer their hosts, features or pricing from this snapshot.

| Topic | Local reference |
|---|---|
| First call and models | [Preparation](references/guides/quickstart-preparation.md) · [SDK quickstart](references/guides/quickstart-sdk.md) · [Models](references/guides/models-intro.md) |
| Chat Completions | [Endpoint](references/api-reference/text-chat-openai.md) · [OpenAPI](references/api-reference/text/api/chat-openai.openapi.json) |
| Responses | [Endpoint](references/api-reference/responses-create.md) · [OpenAPI](references/api-reference/text/api/responses.openapi.json) |
| Anthropic Messages | [Endpoint](references/api-reference/text-chat-anthropic.md) · [OpenAPI](references/api-reference/text/api/chat-anthropic.openapi.json) |
| Tool use and caching | [Function calling](references/guides/text-generation.md#tool-calling) · [Server tools](references/guides/server-tools.md) · [Caching](references/api-reference/text-prompt-caching.md) |
| Speech, voice, and music | [HTTP TTS](references/api-reference/speech-t2a-http.md) · [Async TTS](references/api-reference/speech-t2a-async-create.md) · [Voice cloning](references/api-reference/voice-cloning-clone.md) · [Music](references/api-reference/music-generation.md) |
| Video jobs | [Create](references/api-reference/video-generation-v2-create.md) · [Query](references/api-reference/video-generation-v2-query.md) |
| Troubleshooting | [Errors](references/api-reference/errorcode.md) · [Rate limits](references/guides/rate-limits.md) |
