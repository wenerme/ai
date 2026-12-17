---
name: exa-docs
description: Use when integrating the Exa web search API, Contents, Answer, Find Similar, or the separate Team Management API, including request fields, response schemas, pricing, and rate limits.
---

# Exa Developer Documentation

This snapshot comes from the [official Exa developer documentation](https://exa.ai/docs/llms.txt). Use the OpenAPI scopes separately:

- **Public API — [`api.openapi.json`](references/api.openapi.json):** look up exact paths, request and response fields, and authentication for Search, Contents, Answer, Find Similar, and related public operations.
- **Team Management API — [`team-management.openapi.yaml`](references/team-management.openapi.yaml):** look up team-scoped key management, credits and usage. The examples use the `EXA_SERVICE_KEY` environment variable for the service key; do not assume a public API key has management access.

Read the relevant HTTP method under `paths`, then follow its `$ref` pointers. For example, from the skill directory, `jq '.paths["/search"].post' references/api.openapi.json` extracts the Search operation without loading the entire spec.

For behavior and recommended usage, start with [Developer quickstart](references/get-started/quickstart.md), [Search](references/search/quickstart.md), and [Contents](references/contents/quickstart.md). For current rates, limits, and rollouts, check [Pricing](references/admin/pricing.md), [Billing and rate limits](references/admin/billing.md), and the [changelog](references/changelog.md). Use the [reference index](references/index.md) to open the live source when dates or limits matter.
