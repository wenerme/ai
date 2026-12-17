---
name: portkey-docs
description: Use when working with Portkey AI Gateway inference, gateway authentication and headers, routing configs, fallbacks, Chat Completions, Responses, the Portkey model catalog, or gateway errors.
---

# Portkey inference documentation

1. Confirm the authorization and provider-selection headers for the chosen integration. See the [Inference API introduction](references/api-reference/inference-api/introduction.md), [authentication](references/api-reference/inference-api/authentication.md), and [headers on the official site](https://portkey.ai/docs/api-reference/inference-api/headers).
2. For request shape, open [Chat Completions](references/api-reference/inference-api/chat.md) or [Responses](references/api-reference/inference-api/responses/responses.md). For routing or fallback behavior, check the [config object](references/api-reference/inference-api/config-object.md) and identify the target strategy.
3. For model discovery, check [Models](references/api-reference/inference-api/models/models.md) and determine whether the request uses the Portkey catalog or an upstream provider. For failures, use [error codes](references/api-reference/inference-api/error-codes.md) to identify the documented cause.

Find the full local selection and its upstream sources in the [reference index](references/index.md).
