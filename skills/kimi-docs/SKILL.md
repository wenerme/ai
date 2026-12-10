---
name: kimi-docs
description: Use when integrating the mainland China Kimi API from Moonshot AI (月之暗面), including Chat Completions, Responses, Anthropic Messages, tool calls, files, batch, caching, rate limits and errors.
---

# Kimi API Documentation

Official mainland China [Kimi API developer docs](https://platform.kimi.com/docs) for `api.moonshot.cn`. The international `api.moonshot.ai` service has separate documentation; do not mix hosts, model availability or keys. This snapshot covers model inference, not the Admin API or Hosted Agents.

Find guides and endpoints in the [local index](references/index.md). Use the matching endpoint page plus the [official OpenAPI document](references/openapi.json) for request and response fields. Some tables, including model prices, are empty in the official Markdown export; follow the live page linked in those references for the missing values.

| Topic | Local reference |
|---|---|
| First call and API conventions | [Quickstart](references/get-api-key.md) · [API overview](references/api/overview.md) |
| Supported models | [Models](references/models.md) · [List models](references/api/list-models.md) |
| The three text protocols | [Chat Completions](references/api/chat.md) · [Responses](references/api/responses.md) · [Messages](references/api/messages.md) |
| Tools, files and batch | [Tool calling guide](references/guide/tool-calling-best-practices.md) · [Files](references/api/files-upload.md) · [Batch](references/api/batch-create.md) |
| Operational limits | [Errors](references/api/errors.md) · [Limits](references/pricing/limits.md) |
