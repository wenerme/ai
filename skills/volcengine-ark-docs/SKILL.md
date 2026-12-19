---
name: volcengine-ark-docs
description: Use when integrating Volcengine Ark (火山方舟) APIs for Doubao or Seed models in mainland China, including model endpoints, Chat Completions, Responses, Anthropic Messages, reasoning, tool calls and errors.
---

# Volcengine Ark API Documentation

Selected official [Volcengine Ark developer docs](https://ark.volcengine.com/llms.txt) for inference in the mainland `cn-beijing` region. This is the Ark data plane, not Volcengine control-plane OpenAPI, Agent Plan or the international ModelArk service.

Use the [local index](references/index.md) for the mirrored routes and [the full upstream index](https://ark.volcengine.com/llms.txt) for other model modalities or product areas. Check the exact model and API protocol before reusing a field from a compatibility example.

| Topic | Local reference |
|---|---|
| Setup, endpoints and authentication | [Quickstart](references/quick-start-code.md) · [Authentication](references/base-url-and-authentication.md) |
| Model IDs and pricing | [Models](references/model-list.md) · [Pricing](references/model-pricing.md) |
| Seedance and Seedream | [Seedance 2.6 and 2.5](references/seedance-2-5-and-2-6.md) · [Seedream 5.5](references/seedream-5-5.md) · [Image API](references/image-generation-api.md) · [Video submission and status](references/create-video-generation-task-api.md) / [query](references/get-video-generation-task-api.md) |
| Release notes | [Model releases](references/model-release-announcement.md) · [Product updates](references/product-update-announcements.md) |
| Text protocols | [Chat Completions](references/chat-api.md) · [Responses](references/create-model-responses-api.md) · [Messages](references/messages-api.md) |
| Tools, cache and reasoning | [Responses tool use](references/responses-api-tool-calling.md) · [Context caching](references/context-cache.md) · [Thinking](references/deep-thinking.md) |
| Errors | [Error codes](references/error-codes.md) |
