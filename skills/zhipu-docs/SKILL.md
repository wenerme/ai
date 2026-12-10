---
name: zhipu-docs
description: Use when integrating the mainland China Zhipu BigModel platform (智谱开放平台, GLM), including chat and Responses, function calling, multimodal models, embeddings, reranking, managed agents, Coding Plan, pricing and API errors.
---

# Zhipu BigModel Documentation

Official Chinese-language [BigModel documentation](https://docs.bigmodel.cn/cn/guide/start/introduction) for the mainland China service. Do not substitute international Z.AI API hosts, credentials, plan terms or model availability.

Start with the [local index](references/index.md). For a request or response field, read the matching API page and its referenced spec. A Mintlify `yaml /openapi/... <method> <path>` block points to that operation in [the bundled OpenAPI files](references/openapi/); it is not itself the schema. Set `ZHIPU_API_KEY` to the appropriate credential if a shell example references it.

| Topic | Local reference |
|---|---|
| Initial setup and API hosts | [Quickstart](references/cn/guide/start/quick-start.md) · [API introduction](references/cn/api/introduction.md) |
| Model IDs, capabilities and pricing | [Models](references/cn/guide/start/model-overview.md) · [Pricing](references/cn/guide/start/pricing.md) |
| Chat and Responses request/response schemas | [Main spec](references/openapi/openapi.json) · [Responses spec](references/openapi/openapi-responses.json) |
| Realtime and managed agents | [AsyncAPI](references/asyncapi/asyncapi.json) · [Agent guide](references/cn/managed-agents/overview.md) · [Agent spec](references/openapi/openapi-managed-agents.json) |
| Errors and rate limits | [Errors](references/cn/api/api-code.md) · [Rate limits](references/cn/api/rate-limit.md) |
| Coding Plan credentials and plan behavior | [Coding Plan](references/cn/coding-plan/overview.md) · [API key types](references/cn/coding-plan/notice/api-key-management.md) |
