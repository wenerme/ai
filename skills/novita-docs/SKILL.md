---
name: novita-docs
description: Use when working with Novita AI model APIs, including OpenAI-compatible chat, model IDs and token pricing, asynchronous LLM batches, billing, or API errors.
---

# Novita AI model API

Start with the [official documentation index](references/index.md) for `docs.novita.ai`.

1. Confirm the API base URL and key scope using [LLM getting started](references/guides/llm-api.md) and the [authentication reference](references/api-reference/basic-authentication.md).
2. Check [list models](references/api-reference/model-apis-llm-list-models.md) or [retrieve model](references/api-reference/model-apis-llm-retrieve-model.md) for IDs, context size, and input and output price fields. Read the [chat reference](references/api-reference/model-apis-llm-create-chat-completion.md) for the payload and response format.
3. For asynchronous LLM requests, follow the [batch workflow](references/guides/llm-batch-api.md) to upload JSONL, create a batch, and [retrieve its status](references/api-reference/model-apis-llm-retrieve-batch.md) by batch ID. Use the output and error file IDs returned by the batch API.
4. Consult [error codes](references/api-reference/basic-error-code.md) and [monthly billing](references/api-reference/basic-query-monthly-bill.md) for troubleshooting and usage reconciliation. Confirm current pricing and availability for the account before quoting them.
