---
name: bfl-docs
description: Use when integrating the Black Forest Labs FLUX API for image generation, editing, or video, polling asynchronous results, or checking FLUX schemas, credits, pricing, and API errors.
---

# Black Forest Labs FLUX API

Start with the [local official index](references/index.md).

- For implementation, read [Quick Start](references/quick_start/get_started.md) and choose the endpoint and model in the [official OpenAPI schema](references/openapi.json). Check endpoint-specific input limits before submitting a job.
- For asynchronous completion, read the [integration guide](references/api_integration/integration_guidelines.md) and [Get Result](references/api-reference/utility/get-result.md). Use the returned polling URL and check the terminal status before consuming the result.
- For operational issues, check [errors](references/api_integration/errors.md), [credits and billing](references/account_management/credits_billing.md), and [pricing](references/quick_start/pricing.md). Verify current model availability and prices upstream.
