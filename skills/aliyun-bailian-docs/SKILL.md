---
name: aliyun-bailian-docs
description: Use when integrating Alibaba Cloud Model Studio China (百炼, DashScope, Qwen or 千问), including model selection, regional endpoints, Chat Completions, Responses, Anthropic Messages, native DashScope, tool calls and rate limits.
---

# Alibaba Cloud Bailian API Documentation

Selected official [Bailian / Model Studio docs for Alibaba Cloud China](https://help.aliyun.com/zh/model-studio/what-is-model-studio/llms.txt). The snapshot covers the model data plane, not Token Plan, Agent or cloud management APIs. Use the base URL for the documented region, workspace and protocol; do not assume global and mainland endpoints or API keys are interchangeable.

Start with the [local index](references/index.md). Read the matching protocol page, then verify live pricing, current model IDs and regional availability with the linked source. Some upstream parameter tables are HTML inside otherwise native Markdown.

| Topic | Local reference |
|---|---|
| Setup, keys and regions | [First call](references/get-started-with-models.md) · [API key](references/get-api-key.md) · [Regions](references/regions.md) |
| Model selection | [Models](references/model-studio-model-list.md) · [Pricing](references/model-pricing.md) |
| Media and async jobs | [HappyWan](references/happywan-video-generation-api-reference.md) · [Wan 3.0](references/wan3-video-generation-api-reference.md) · [Qwen Image](references/qwen-image-generation-and-editing-api-reference.md) · [Task management](references/manage-asynchronous-tasks.md) |
| Protocol reference | [Chat Completions](references/qwen-api-via-openai-chat-completions.md) · [Responses](references/qwen-api-via-openai-responses.md) · [Messages](references/anthropic-api-messages.md) · [Native DashScope](references/qwen-api-via-dashscope.md) |
| Tools and structured output | [Function calling](references/qwen-function-calling.md) · [Structured outputs](references/qwen-structured-output.md) |
| Troubleshooting | [Errors](references/error-code.md) · [Rate limits](references/rate-limit.md) |
