---
title: AI Gateway REST API Reference
description: "Reference for Vercel AI Gateway REST API endpoints: list models and availability, inspect generations, query usage and spend reports, and check credits."
url: "https://vercel.com/docs/ai-gateway/sdks-and-apis/rest-api"
docs_index: /llms.txt
lastUpdated: 2026-12-17
navTitle: "REST API"
type: reference
related:
  - /docs/ai-gateway/sdks-and-apis/ai-sdk
  - /docs/ai-gateway/sdks-and-apis/openai-chat-completions/chat-completions
  - /docs/ai-gateway/sdks-and-apis/responses
  - /docs/ai-gateway/sdks-and-apis/anthropic-messages-api
  - /docs/ai-gateway/sdks-and-apis/openresponses
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](https://vercel.com/llms.txt).

For sending inference requests, the [AI SDK](https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk) lets you interact with AI Gateway from TypeScript or Python. You can also send requests through the [chat completions](openai-chat-completions/chat-completions.md), [responses](https://vercel.com/docs/ai-gateway/sdks-and-apis/responses), [Anthropic Messages](https://vercel.com/docs/ai-gateway/sdks-and-apis/anthropic-messages-api), or [OpenResponses](https://vercel.com/docs/ai-gateway/sdks-and-apis/openresponses) APIs.

AI Gateway exposes a REST API for looking up usage and generations, querying spend reports, and discovering models. This page is the canonical reference for those endpoints. The [AI SDK AI Gateway provider](https://ai-sdk.dev/providers/ai-sdk-providers/ai-gateway#dynamic-model-discovery) also exposes TypeScript APIs for the same data, which you can use as an alternative to calling the REST endpoints directly.

## Base URL

```bash title="Base URL"
https://ai-gateway.vercel.sh/v1
```

## Authentication

Most endpoints require authentication. The exceptions are noted on each endpoint.

### API key (Bearer token)

Pass an [AI Gateway API key](https://vercel.com/docs/ai-gateway/authentication-and-byok#api-keys) in the `Authorization` header. AI Gateway infers the team from the key.

```http title="HTTP header"
Authorization: Bearer <api_key>
```

### Vercel OIDC token

On Vercel deployments, you can pass the [Vercel OIDC token](https://vercel.com/docs/ai-gateway/authentication-and-byok#oidc-tokens) in the `Authorization` header instead. The token is generated automatically per project.

## Supported endpoints

| Endpoint                                                             | Description                                                      |
| -------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [`GET /v1/models`](#list-models)                                     | List all available models                                        |
| [`GET /v1/models/{creator}/{model}/endpoints`](#get-model-endpoints) | Get every provider endpoint serving a model                      |
| [`GET /v1/credits`](#check-credit-balance)                           | Check the team's AI Gateway Credits balance and total spend      |
| [`GET /v1/generation`](#look-up-a-generation)                        | Look up cost, latency, and token usage for a specific generation |
| [`GET /v1/report`](#query-spend-report)                              | Query aggregated spend reports for the team                      |

## Models

### List models

```http title="Endpoint"
GET /v1/models
```

Lists every model available through AI Gateway, including reasoning controls, supported parameters, pricing, and modalities. Follows the OpenAI models API format. No authentication required.

For the AI SDK equivalent, see [Dynamic Model Discovery](https://ai-sdk.dev/providers/ai-sdk-providers/ai-gateway#dynamic-model-discovery).

#### Example request

```typescript title="list-models.ts"
const response = await fetch('https://ai-gateway.vercel.sh/v1/models');
const { data: models }: { data: Array<{ id: string; name: string }> } =
  await response.json();

models.forEach((model) => {
  console.log(`${model.id}: ${model.name}`);
});
```

For TypeScript, Python, and cURL examples that filter reasoning models and inspect their controls, see [Discover model reasoning support](https://vercel.com/docs/ai-gateway/models-and-providers/reasoning#discover-model-reasoning-support).

#### Sample response

```json title="Response"
{
  "object": "list",
  "data": [
    {
      "id": "google/gemini-3.1-pro-preview",
      "object": "model",
      "created": 1755815280,
      "released": 1763424000,
      "owned_by": "google",
      "name": "Gemini 3.1 Pro Preview",
      "description": "This model improves upon Gemini 2.5 Pro and is catered towards challenging tasks, especially those involving complex reasoning or agentic workflows.",
      "context_window": 1000000,
      "max_tokens": 64000,
      "type": "language",
      "tags": ["file-input", "tool-use", "reasoning", "vision"],
      "modalities": {
        "input": ["text", "image", "pdf"],
        "output": ["text"]
      },
      "pricing": {
        "input": "0.000002",
        "output": "0.000012",
        "input_cache_read": "0.0000002",
        "input_cache_write": "0.000002"
      }
    }
  ]
}
```

#### Response fields

| Field                               | Type      | Description                                                                                                                                                          |
| ----------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `object`                            | string    | Always `"list"`                                                                                                                                                      |
| `data`                              | array     | Array of available models                                                                                                                                            |
| `data[].id`                         | string    | Model identifier (for example, `openai/gpt-6-astra`)                                                                                                                 |
| `data[].object`                     | string    | Always `"model"`                                                                                                                                                     |
| `data[].created`                    | integer   | Unix timestamp with the same value for every model in the public catalog. It doesn't show when a model was added. To sort or compare models by date, use `released`. |
| `data[].released`                   | integer   | Unix timestamp when the model was released                                                                                                                           |
| `data[].owned_by`                   | string    | Model provider or owner                                                                                                                                              |
| `data[].name`                       | string    | Human-readable model name                                                                                                                                            |
| `data[].description`                | string    | Model description                                                                                                                                                    |
| `data[].context_window`             | integer   | Maximum context length in tokens                                                                                                                                     |
| `data[].max_tokens`                 | integer   | Maximum output tokens                                                                                                                                                |
| `data[].type`                       | string    | Model type, such as `language`, `embedding`, `reranking`, `image`, `video`, `speech`, `transcription`, or `realtime`                                                 |
| `data[].tags`                       | string\[] | Capability tags (for example, `reasoning`, `tool-use`, `vision`)                                                                                                     |
| `data[].modalities`                 | object    | Input and output modalities, as `input` and `output` arrays. Values are `text`, `image`, `pdf`, `audio`, and `video`.                                                |
| `data[].supported_parameters`       | string\[] | Broad parameter support, such as `reasoning` and `include_reasoning`. Optional.                                                                                      |
| `data[].reasoning_options`          | array     | Known reasoning controls. Optional; omission means the controls aren't specified.                                                                                    |
| `data[].reasoning_options[].type`   | string    | `effort`, `budget_tokens`, or `toggle`. A model can support several controls.                                                                                        |
| `data[].reasoning_options[].values` | string\[] | Allowed model effort values; present on an `effort` entry. Check client and format support before using a value.                                                     |
| `data[].reasoning_options[].min`    | number    | Optional minimum thinking-token budget, on a `budget_tokens` entry.                                                                                                  |
| `data[].reasoning_options[].max`    | number    | Optional maximum thinking-token budget, on a `budget_tokens` entry.                                                                                                  |
| `data[].pricing`                    | object    | Pricing information (structure varies by model type)                                                                                                                 |
| `data[].pricing.input`              | string    | Base cost per input token                                                                                                                                            |
| `data[].pricing.input_tiers`        | array     | Tiered pricing for input tokens (see [Tiered pricing](#tiered-pricing))                                                                                              |
| `data[].pricing.output`             | string    | Base cost per output token (language models only)                                                                                                                    |
| `data[].pricing.output_tiers`       | array     | Tiered pricing for output tokens                                                                                                                                     |
| `data[].pricing.input_cache_read`   | string    | Cost per cached input token (read)                                                                                                                                   |
| `data[].pricing.input_cache_write`  | string    | Cost per input token (cache write)                                                                                                                                   |
| `data[].pricing.image`              | string    | Cost per generated image (image models only)                                                                                                                         |
| `data[].pricing.web_search`         | string    | Cost per web search request                                                                                                                                          |

The catalog doesn't expose a structured reasoning default. Missing controls or budget bounds mean unspecified metadata, not unsupported reasoning or an unlimited budget. The controls describe model capabilities; each [request format](https://vercel.com/docs/ai-gateway/models-and-providers/reasoning#reasoning-levels) has its own fields and accepted values.

#### Team availability annotations

Pass `include_availability` with an [authenticated request](https://vercel.com/docs/ai-gateway/authentication-and-byok) to annotate the catalog with each model's eligibility under your team's configuration:

```http title="Endpoint"
GET /v1/models?include_availability
```

Eligibility reflects your team's stored defaults: model and provider allowlists, routing rules, stored BYOK credentials, virtual model configuration, plan restrictions, and rate-limit configuration. It does not evaluate request-supplied credentials, request-selected providers, live provider health, or account state beyond the request-level result below.

```typescript title="list-model-availability.ts"
const response = await fetch(
  'https://ai-gateway.vercel.sh/v1/models?include_availability',
  { headers: { Authorization: `Bearer ${process.env.AI_GATEWAY_API_KEY}` } },
);
const { data: models } = await response.json();

const eligible = models.filter(
  (model) => model.model_eligibility?.status === 'eligible',
);
```

Each model row gains a `model_eligibility` field, and the response adds request-level fields:

| Field                                        | Type   | Description                                                                                                         |
| -------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------- |
| `data[].model_eligibility.status`            | string | `eligible`, `ineligible`, or `unknown`                                                                              |
| `data[].model_eligibility.evaluated_runtime` | string | The runtime the verdict applies to: `http` or `realtime_websocket`                                                  |
| `data[].model_eligibility.category`          | string | For `ineligible` rows: `configuration`, `policy`, or `transient`                                                    |
| `data[].model_eligibility.reason`            | string | Stable machine-readable reason for `ineligible` and `unknown` rows                                                  |
| `request_context_availability`               | object | Account admission per runtime (`available`, `unavailable`, or `unknown`): team blocking, verification, funds, quota |
| `availability_status`                        | string | `complete`, or `partial` when any row is `unknown`                                                                  |
| `catalog_status`                             | string | `complete`, or `partial` when virtual model resolution was incomplete                                               |
| `evaluation_context`                         | object | The evaluation scope: `credential_mode: "runtime_default"` and `request_constraints: "default_only"`                |

Check both `model_eligibility.status` and the matching runtime in `request_context_availability`. The model must be `eligible` and the runtime must be `available`. These checks don't guarantee that a live request will succeed. Treat `unknown` as neither approval nor denial; it means a dependency could not be resolved.

| Request                                       | Response                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| No query parameter                            | Public catalog, edge-cached. Authenticated requests also include the team's virtual models and private models. No annotations. |
| `include_availability` with authentication    | The same catalog with annotations. `Cache-Control: private, no-store`.                                                         |
| `include_availability` without authentication | `401`                                                                                                                          |

Annotated requests share a per-team rate limit. If you exceed it, AI Gateway returns `429` with `Retry-After: 60`.

### Get model endpoints

```http title="Endpoint"
GET /v1/models/{creator}/{model}/endpoints
```

Returns every provider endpoint serving a specific model, along with per-endpoint pricing, capabilities, and supported parameters. No authentication required.

#### Example request

```typescript title="get-model-endpoints.ts"
const response = await fetch(
  'https://ai-gateway.vercel.sh/v1/models/google/gemini-3.1-pro-preview/endpoints',
);
const {
  data,
}: {
  data: {
    name: string;
    endpoints: Array<{ provider_name: string; context_length: number }>;
  };
} = await response.json();

console.log(`Model: ${data.name}`);
data.endpoints.forEach((endpoint) => {
  console.log(`  ${endpoint.provider_name}: ${endpoint.context_length} tokens`);
});
```

#### Sample response

```json title="Response"
{
  "data": {
    "id": "google/gemini-3.1-pro-preview",
    "name": "Gemini 3.1 Pro Preview",
    "created": 1755815280,
    "released": 1763424000,
    "description": "This model improves upon Gemini 2.5 Pro and is catered towards challenging tasks, especially those involving complex reasoning or agentic workflows.",
    "architecture": {
      "tokenizer": null,
      "instruct_type": null,
      "modality": "text+image+file→text",
      "input_modalities": ["text", "image", "file"],
      "output_modalities": ["text"]
    },
    "endpoints": [
      {
        "name": "google | google/gemini-3.1-pro-preview",
        "model_name": "Gemini 3.1 Pro Preview",
        "context_length": 1000000,
        "pricing": {
          "prompt": "0.000002",
          "completion": "0.000012",
          "input_cache_read": "0.0000002",
          "input_cache_write": "0.000002"
        },
        "provider_name": "google",
        "max_completion_tokens": 64000,
        "supported_parameters": ["max_tokens", "temperature", "tools", "reasoning"],
        "status": 0,
        "uptime_last_15m": 100,
        "uptime_last_1h": 99.8,
        "uptime_last_1d": 99.6,
        "throughput_last_1h": { "p50": 67, "p95": 69.85 },
        "latency_last_1h": { "p50": 2292, "p95": 2685 },
        "supports_implicit_caching": false
      }
    ]
  }
}
```

#### Response fields

| Field                                        | Type      | Description                                                                                                                                 |
| -------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `data.id`                                    | string    | Model identifier                                                                                                                            |
| `data.name`                                  | string    | Human-readable model name                                                                                                                   |
| `data.created`                               | integer   | Unix timestamp with the same value for every model. It doesn't show when the model was added. For the model's release date, use `released`. |
| `data.released`                              | integer   | Unix timestamp when the model was released                                                                                                  |
| `data.description`                           | string    | Model description                                                                                                                           |
| `data.architecture`                          | object    | Model architecture details                                                                                                                  |
| `data.architecture.modality`                 | string    | Input/output modality string                                                                                                                |
| `data.architecture.input_modalities`         | string\[] | Supported input types                                                                                                                       |
| `data.architecture.output_modalities`        | string\[] | Supported output types                                                                                                                      |
| `data.endpoints`                             | array     | Array of provider endpoints                                                                                                                 |
| `data.endpoints[].provider_name`             | string    | Provider name (for example, `google`, `anthropic`)                                                                                          |
| `data.endpoints[].context_length`            | integer   | Maximum context window in tokens                                                                                                            |
| `data.endpoints[].max_completion_tokens`     | integer   | Maximum output tokens                                                                                                                       |
| `data.endpoints[].pricing.prompt`            | string    | Cost per prompt token                                                                                                                       |
| `data.endpoints[].pricing.completion`        | string    | Cost per completion token                                                                                                                   |
| `data.endpoints[].pricing.input_cache_read`  | string    | Cost per cached input token (read)                                                                                                          |
| `data.endpoints[].pricing.input_cache_write` | string    | Cost per input token (cache write)                                                                                                          |
| `data.endpoints[].supported_parameters`      | string\[] | API parameters supported by this endpoint                                                                                                   |
| `data.endpoints[].supports_implicit_caching` | boolean   | Whether the provider supports automatic caching                                                                                             |
| `data.endpoints[].status`                    | integer   | Endpoint status: `0` is active                                                                                                              |
| `data.endpoints[].uptime_last_15m`           | number    | Uptime percentage over the last 15 minutes                                                                                                  |
| `data.endpoints[].uptime_last_1h`            | number    | Uptime percentage over the last hour                                                                                                        |
| `data.endpoints[].uptime_last_1d`            | number    | Uptime percentage over the last day                                                                                                         |
| `data.endpoints[].throughput_last_1h`        | object    | p50 and p95 throughput (tokens/sec) over the last hour                                                                                      |
| `data.endpoints[].latency_last_1h`           | object    | p50 and p95 time to first token (ms) over the last hour                                                                                     |

For more on the uptime and metrics fields, see [Uptime and Status](https://vercel.com/docs/ai-gateway/models-and-providers/uptime) and [Metrics](https://vercel.com/docs/ai-gateway/models-and-providers/metrics).

#### Tiered pricing

Some models have tiered pricing based on context size. When tiered pricing applies, the `*_tiers` arrays contain pricing tiers:

| Field  | Type   | Description                                                   |
| ------ | ------ | ------------------------------------------------------------- |
| `cost` | string | Cost per token for this tier                                  |
| `min`  | number | Minimum token count (inclusive)                               |
| `max`  | number | Maximum token count (exclusive), omitted for the highest tier |

## Usage and billing

### Check credit balance

```http title="Endpoint"
GET /v1/credits
```

Returns the team's current AI Gateway Credits balance and lifetime spend. If the team has an active [Token Pass](https://vercel.com/docs/ai-gateway/token-pass), it also returns the remaining pass credit and when it resets.

For the AI SDK equivalent, see [Credit Usage](https://ai-sdk.dev/providers/ai-sdk-providers/ai-gateway#credit-usage).

#### Example request

#### TypeScript

```typescript title="credits.ts"
const apiKey = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN;

const response = await fetch('https://ai-gateway.vercel.sh/v1/credits', {
  method: 'GET',
  headers: {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  },
});

const credits = await response.json();
console.log(credits);
```

#### Python

```python title="credits.py"
import os
import requests

api_key = os.getenv("AI_GATEWAY_API_KEY") or os.getenv("VERCEL_OIDC_TOKEN")

response = requests.get(
    "https://ai-gateway.vercel.sh/v1/credits",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    },
)

credits = response.json()
print(credits)
```

#### cURL

```bash title="credits.sh"
curl -X GET "https://ai-gateway.vercel.sh/v1/credits" \
  -H "Authorization: Bearer $AI_GATEWAY_API_KEY"
```

#### Sample response

```json title="Response"
{
  "balance": "95.50",
  "token_pass": {
    "remaining": "12.34",
    "resets_at": "2026-12-01T00:00:00.000Z",
    "window": {
      "limit": "4.00",
      "used": "1.25",
      "started_at": "2026-11-15T12:00:00.000Z",
      "resets_at": "2026-11-15T17:00:00.000Z"
    }
  },
  "total_used": "4.50"
}
```

#### Response fields

- `balance`: Remaining credit balance, in USD. It doesn't include Token Pass credit
- `token_pass`: The team's Token Pass credit, or `null` if the team has no active Token Pass
  - `remaining`: Remaining Token Pass credit, in USD. It's `"0"` when the pass credit is used up, and `null` if AI Gateway can't read the balance right now
  - `resets_at`: When the Token Pass credit resets, as an ISO 8601 timestamp
  - `window`: Fixed 5-hour window state for Token Pass ($5 per month), or `null` for Token Pass Plus, legacy plans, or when no window limit is active
    - `limit`: Maximum allowance available in one 5-hour window (20% of the monthly grant), in USD
    - `used`: Allowance used in the current 5-hour window, in USD (`"0"` when no window is active)
    - `started_at`: When the current 5-hour window started, as an ISO 8601 timestamp, or `null` if no window is active
    - `resets_at`: When the current 5-hour window resets, as an ISO 8601 timestamp, or `null` if no window is active
- `total_used`: Total credits used to date, in USD

### Look up a generation

```http title="Endpoint"
GET /v1/generation?id={generation_id}
```

Returns detailed information about a specific generation, including cost, latency, and token usage. Much of this data is also returned in `providerMetadata` on the chat completion response.

For a complete request-and-lookup example with the AI SDK, see [Look up a generation with the AI SDK](https://vercel.com/docs/ai-gateway/observability-and-spend/usage#look-up-a-generation-with-the-ai-sdk).

AI Gateway ingests usage events asynchronously. If a lookup returns `Usage event not found` immediately after a generation completes, wait a few seconds and retry.

For the AI SDK equivalent, see [Generation Lookup](https://ai-sdk.dev/providers/ai-sdk-providers/ai-gateway#generation-lookup).

#### Parameters

- `id` (required): The generation ID to look up. Format: `gen_<ulid>`. Replace the sample ID with the `id` from your chat completion response.

#### Example request

#### TypeScript

```typescript title="generation-lookup.ts"
const generationId = 'gen_01ARZ3NDEKTSV4RRFFQ69G5FAV';

const response = await fetch(
  `https://ai-gateway.vercel.sh/v1/generation?id=${generationId}`,
  {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${process.env.AI_GATEWAY_API_KEY}`,
      'Content-Type': 'application/json',
    },
  },
);

const generation = await response.json();
console.log(generation);
```

#### Python

```python title="generation-lookup.py"
import os
import requests

generation_id = 'gen_01ARZ3NDEKTSV4RRFFQ69G5FAV'

response = requests.get(
    f"https://ai-gateway.vercel.sh/v1/generation?id={generation_id}",
    headers={
        "Authorization": f"Bearer {os.getenv('AI_GATEWAY_API_KEY')}",
        "Content-Type": "application/json",
    },
)

generation = response.json()
print(generation)
```

#### cURL

```bash title="generation.sh"
curl -X GET "https://ai-gateway.vercel.sh/v1/generation?id=gen_01ARZ3NDEKTSV4RRFFQ69G5FAV" \
  -H "Authorization: Bearer $AI_GATEWAY_API_KEY"
```

#### Sample response

```json title="Response"
{
  "data": {
    "id": "gen_01ARZ3NDEKTSV4RRFFQ69G5FAV",
    "total_cost": 0.00123,
    "market_cost": 0.0011,
    "surcharge_cost": 0.00013,
    "gateway_cost": 0.00123,
    "upstream_inference_cost": 0,
    "usage": 0.00123,
    "created_at": "2026-05-22T00:00:00.000Z",
    "model": "anthropic/claude-opus-5",
    "is_byok": false,
    "provider_name": "anthropic",
    "streamed": true,
    "finish_reason": "stop",
    "latency": 200,
    "generation_time": 1500,
    "tokens_prompt": 100,
    "tokens_completion": 50,
    "native_tokens_prompt": 100,
    "native_tokens_completion": 50,
    "native_tokens_reasoning": 0,
    "native_tokens_cached": 0,
    "native_tokens_cache_creation": 0,
    "billable_web_search_calls": 0
  }
}
```

#### Response fields

- `id`: The generation ID
- `total_cost`: Total cost in USD for this generation debited from your gateway balance, including any surcharges (for example, Zero Data Retention or Custom Reporting writes). Does not include cost of BYOK requests.
- `market_cost`: Cost of this generation at market list inference rates. Omitted when not recorded for the generation.
- `surcharge_cost`: Total surcharges applied to this generation (for example, Zero Data Retention or Custom Reporting writes)
- `gateway_cost`: Total amount debited from your AI Gateway balance for this generation. Same as `total_cost`.
- `upstream_inference_cost`: Market list price for BYOK that the provider would have charged for the inference. Non-zero only for BYOK generations. `0` otherwise.
- `usage`: Same as `total_cost`.
- `created_at`: ISO 8601 timestamp when the generation was created
- `model`: Model identifier used for this generation
- `is_byok`: Whether this generation used Bring Your Own Key (BYOK) credentials
- `provider_name`: The provider that served this generation
- `streamed`: Whether this generation used streaming
- `finish_reason`: Why the generation ended (for example, `stop`, `length`, `content-filter`, `tool-calls`)
- `latency`: Time to first token in milliseconds
- `generation_time`: Total generation time in milliseconds
- `tokens_prompt`: Number of prompt tokens
- `tokens_completion`: Number of completion tokens
- `native_tokens_prompt`: Native prompt tokens (provider-specific)
- `native_tokens_completion`: Native completion tokens (provider-specific)
- `native_tokens_reasoning`: Reasoning tokens used
- `native_tokens_cached`: Cached input tokens read
- `native_tokens_cache_creation`: Cache creation tokens written
- `billable_web_search_calls`: Number of billable web search calls performed during this generation

> **Note:**
>
> **Generation IDs:** Generation IDs are returned on every chat completion
> response as the [`id`](https://platform.openai.com/docs/api-reference/chat/object#chat/object-id)
> field, and on streaming responses are injected into the first content chunk so
> you can capture them before the stream completes. They are also surfaced via
> `providerMetadata.gateway.generationId` in the AI SDK.

## Custom reporting

Use the Custom Reporting API to break down spend and usage by model, user, tag, provider, or credential type. For concepts, how to attach tags and user IDs to requests, querying with the AI SDK, and the full response field reference, see the [Custom Reporting page](https://vercel.com/docs/ai-gateway/observability-and-spend/custom-reporting).

### Query spend report

```http title="Endpoint"
GET /v1/report
```

Returns aggregated spend over a date range. The team is inferred from the API key or OIDC token. Hobby and Pro-trial plans cannot use this endpoint.

For the AI SDK equivalent, see [Querying Spend Reports](https://ai-sdk.dev/providers/ai-sdk-providers/ai-gateway#querying-spend-reports).

#### Required query parameters

| Parameter    | Type   | Description                       |
| ------------ | ------ | --------------------------------- |
| `start_date` | string | Start date in `YYYY-MM-DD` format |
| `end_date`   | string | End date in `YYYY-MM-DD` format   |

Dates are inclusive (both `start_date` and `end_date` are included) and in UTC.

#### Optional query parameters

| Parameter             | Type    | Description                                                                                                                                                                                                                                                                                                        |
| --------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `group_by`            | string  | How to aggregate results. One of `day` (default), `user`, `model`, `tag`, `provider`, `credential_type`, `zero_data_retention`, `api_key_name`.                                                                                                                                                                    |
| `date_part`           | string  | Time granularity when `group_by=day`. One of `day` (default) or `hour`.                                                                                                                                                                                                                                            |
| `api_key_id`          | string  | Filter by a stable API key ID. Use `self` for the AI Gateway API key that authenticated the report request. `self` requires AI Gateway API key authentication. The API returns a `400` response for `self` with OIDC tokens, personal access tokens, or app tokens. Omit this parameter to report across the team. |
| `user_id`             | string  | Filter by a specific user ID.                                                                                                                                                                                                                                                                                      |
| `model`               | string  | Filter by a specific model in `creator/model-name` format.                                                                                                                                                                                                                                                         |
| `provider`            | string  | Filter by provider.                                                                                                                                                                                                                                                                                                |
| `credential_type`     | string  | Filter by credential type: `byok` or `system`.                                                                                                                                                                                                                                                                     |
| `zero_data_retention` | boolean | Filter to ZDR-requested vs non-ZDR requests.                                                                                                                                                                                                                                                                       |
| `tags`                | string  | Filter by one or more comma-separated tags. By default, requests match when they contain any listed tag.                                                                                                                                                                                                           |
| `tags_match`          | string  | Match mode for `tags`. Use `any` to match requests with any listed tag, or `all` to require every listed tag. Defaults to `any`.                                                                                                                                                                                   |

API key names are not unique, so use `api_key_id` when filtering by API key.

#### Example request

```bash title="terminal"
curl "https://ai-gateway.vercel.sh/v1/report?start_date=2026-01-01&end_date=2026-01-31&group_by=model" \
  -H "Authorization: Bearer $AI_GATEWAY_API_KEY"
```

For the full response shape, sample JSON, and the per-field reference (which grouping fields appear with which `group_by` value, plus all metric fields), see [Response format](https://vercel.com/docs/ai-gateway/observability-and-spend/custom-reporting#response-format) and [Response fields](https://vercel.com/docs/ai-gateway/observability-and-spend/custom-reporting#response-fields) on the Custom Reporting page.

## Error responses

Errors return a JSON body with an `error` field. Some endpoints also include a `type` discriminator on the error object.

```json title="Error response"
{
  "error": {
    "message": "Invalid request body",
    "type": "invalid_request_error"
  }
}
```

| Status | Meaning                                                                                     |
| ------ | ------------------------------------------------------------------------------------------- |
| `400`  | Invalid request body, missing required fields, or validation error.                         |
| `401`  | Authentication failed (invalid API key or OIDC token).                                      |
| `402`  | No positive credit balance (for example, a paid `/v1/report` query).                        |
| `403`  | Endpoint requires a paid plan (for example, Hobby and Pro-trial cannot query `/v1/report`). |
| `404`  | Resource not found (for example, a generation that doesn't exist).                          |
| `500`  | Internal server error.                                                                      |
| `503`  | A backing service is misconfigured or unavailable.                                          |

---

For a semantic overview of all documentation, see [/sitemap.md](https://vercel.com/sitemap.md)

For an index of all available documentation, see [/llms.txt](https://vercel.com/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](https://vercel.com/agents.md)
