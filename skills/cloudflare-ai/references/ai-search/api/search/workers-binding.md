---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Search and chat with AI Search instances from a Cloudflare Worker using the Workers binding.
title: Workers binding
image: https://developers.cloudflare.com/ai-search/api/search/workers-binding/og.png?v=fa78d292a041eecc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-search/llms.txt
> Use this file to discover all available pages before exploring further.

# Workers binding

[Workers](https://developers.cloudflare.com/workers/) provides a serverless execution environment that allows you to create new applications or augment existing ones. Use a [Workers binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/) to search and chat with your AI Search instances from a Cloudflare Worker.

## Configure the binding

To use AI Search with Workers, add an AI Search binding to your Worker configuration ([`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or your [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)). AI Search provides two types of bindings:

- Namespace binding ( `bindings.aiSearchNamespace()` in `cloudflare.config.ts`, `ai_search_namespaces` in Wrangler)
- Instance binding ( `bindings.aiSearch()` in `cloudflare.config.ts`, `ai_search` in Wrangler)

Note

AI Search bindings require a compatibility date of `2026-03-27` or later.

### Namespace binding

Access all instances within a [namespace](https://developers.cloudflare.com/ai-search/concepts/namespaces/). You can get, create, list, and delete instances at runtime.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	env: {
  		AI_SEARCH: bindings.aiSearchNamespace({
  			namespace: "my-namespace",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  // Set this to today's date
  "compatibility_date": "2026-12-08",
  "ai_search_namespaces": [
    {
      "binding": "AI_SEARCH",
      "namespace": "my-namespace"
    }
  ]
}
```

```toml
# Set this to today's date
compatibility_date = "2026-12-08"

[[ai_search_namespaces]]
binding = "AI_SEARCH"
namespace = "my-namespace"
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `namespace` | string | Yes | The [namespace](https://developers.cloudflare.com/ai-search/concepts/namespaces/) to bind to. A `default` namespace exists for every account. The namespace must exist at deploy time. |
| `dev.remote` | boolean | No | Set to `true` (`dev: { remote: true }`) to proxy requests to your remote AI Search namespace during local development with `cf dev`. |

Wrangler

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `binding` | string | Yes | The variable name available on `env`. For example, `"AI_SEARCH"` makes it accessible as `env.AI_SEARCH`. |
| `namespace` | string | Yes | The [namespace](https://developers.cloudflare.com/ai-search/concepts/namespaces/) to bind to. A `default` namespace is created automatically for every account. If the namespace does not exist, Wrangler creates it on deploy. |
| `remote` | boolean | No | Set to `true` for local development with `wrangler dev`. |

### Instance binding

Bind directly to a single instance in the `default` namespace. Use this when you know which instance you need at deploy time.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	env: {
  		MY_SEARCH: bindings.aiSearch({
  			name: "my-instance",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  // Set this to today's date
  "compatibility_date": "2026-12-08",
  "ai_search": [
    {
      "binding": "MY_SEARCH",
      "instance_name": "my-instance"
    }
  ]
}
```

```toml
# Set this to today's date
compatibility_date = "2026-12-08"

[[ai_search]]
binding = "MY_SEARCH"
instance_name = "my-instance"
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | The name of the AI Search instance. Must exist in the `default` namespace at deploy time. |
| `dev.remote` | boolean | No | Set to `true` (`dev: { remote: true }`) to proxy requests to your remote AI Search instance during local development with `cf dev`. |

Wrangler

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `binding` | string | Yes | The variable name available on `env`. For example, `"MY_SEARCH"` makes it accessible as `env.MY_SEARCH`. |
| `instance_name` | string | Yes | The name of the AI Search instance. Must exist in the default namespace at deploy time. |
| `remote` | boolean | No | Set to `true` for local development with `wrangler dev`. |

## Instance methods

The following methods are available on both namespace and instance bindings. With the namespace binding, call methods on the handle returned by `get()`. With the instance binding, call methods directly on the binding (for example, `env.MY_SEARCH.search()`).

The examples below use the namespace binding.

### `search()`

Search for relevant content chunks from your indexed data source. Returns scored chunks with source references.

```ts
const instance = env.AI_SEARCH.get("my-instance");

const results = await instance.search({
	messages: [{ role: "user", content: "What is Cloudflare?" }],
});
```

#### Parameters

The Workers binding accepts string values for `messages[].content`. To send image or file content parts, use the [REST API](https://developers.cloudflare.com/ai-search/api/search/rest-api/) or a [public endpoint](https://developers.cloudflare.com/ai-search/api/search/public-endpoint/).

`messages` `array` required

An array of message objects representing the conversation. Each message has a `role` and `content` field.

- `role` `string` required
  - The role of the message sender. Valid values: `system`, `developer`, `user`, `assistant`, `tool`.
- `content` `string | array` required
  - The message content. Use a string for text, or an array containing `text`, `image_url`, and `file` parts.
  - A `text` part contains `text`. An `image_url` part contains an `https://` URL or a `data:image/<subtype>;base64,...` URI.
  - A `file` part contains `file_data` as a `data:<mime>;base64,...` URI and a `filename`. The decoded file can be up to 10 MiB.

---

`query` `string` optional

A simple text query string. Alternative to `messages`. Provide either `query` or `messages`, not both.

---

`ai_search_options` `object` optional

Configuration options for the search operation.

- `custom_metadata` `object` optional
  - Adds up to two string, number, or boolean entries to AI Gateway logs. The keys `ai-search`, `task`, `origin`, and keys beginning with `cf.` are reserved.
- `retrieval` `object` optional
  - `retrieval_type` `string` optional
    - The type of retrieval to perform. Valid values: `vector`, `keyword`, `hybrid`. Defaults to `hybrid`.
  - `match_threshold` `number` optional
    - The minimum match score required for a result to be considered a match. Must be between `0` and `1`. Defaults to `0.4`.
  - `max_num_results` `integer` optional
    - The maximum number of results to return. Must be between `1` and `50`. Defaults to `10`.
  - `filters` `object` optional
    - Filter search results based on metadata. Supports comparison filters ( `eq`, `ne`, `gt`, `gte`, `lt`, `lte`) and compound filters ( `and`, `or`). For more details, refer to [Metadata filtering](https://developers.cloudflare.com/ai-search/configuration/retrieval/filtering/).
  - `context_expansion` `integer` optional
    - The number of surrounding chunks to include for additional context. Must be between `0` and `3`. Defaults to `0`.
  - `fusion_method` `string` optional
    - Controls how vector and keyword scores are combined when using hybrid retrieval. Valid values: `rrf` (Reciprocal Rank Fusion), `max` (takes the maximum score). Defaults to the instance-level setting.
  - `keyword_match_mode` `string` optional
    - Controls how keyword (BM25) matching selects candidate documents. `and` requires all terms to match. `or` requires any term to match. Defaults to `and`.
  - `boost_by` `array` optional
    - Boost results by metadata fields. Maximum 3 items. Each item has:
      - `field` `string` required - The metadata field name to boost by (for example, `timestamp`). Maximum 64 characters.
      - `direction` `string` optional - The boost direction. Valid values: `asc`, `desc`, `exists`, `not_exists`. Defaults to `asc` for numeric fields and `exists` for text fields.
  - `metadata_only` `boolean` optional
    - Return only metadata for each chunk without the text content.
  - `return_on_failure` `boolean` optional
    - Whether to return partial results if some processing steps fail. Defaults to `true`.
- `query_rewrite` `object` optional
  - `enabled` `boolean` optional
    - Rewrites the query to improve retrieval accuracy. Defaults to `false`.
  - `model` `string` optional
    - The model to use for query rewriting.
  - `rewrite_prompt` `string` optional
    - A custom prompt to guide query rewriting.
- `reranking` `object` optional
  - `enabled` `boolean` optional
    - Reorders retrieved results based on semantic relevance using a reranking model. Defaults to `false`.
  - `model` `string` optional
    - The reranking model to use. Valid value: `@cf/baai/bge-reranker-base`.
  - `match_threshold` `number` optional
    - The minimum score for reranked results. Must be between `0` and `1`. Defaults to `0.4`.
- `cache` `object` optional
  - `enabled` `boolean` optional
    - Override the instance-level cache setting for this request.
  - `cache_threshold` `string` optional
    - The similarity threshold for cache hits. Valid values: `super_strict_match`, `close_enough`, `flexible_friend`, `anything_goes`.

#### Response

The response contains the following fields:

| Field | Type | Description |
| --- | --- | --- |
| `query_kind` | string | The query input type: `text`, `image`, or `multimodal`. |
| `search_query` | string | The query used for the search. Omitted for image-only queries. |
| `chunks` | array | An array of matching content chunks. |
| `chunks[].id` | string | The unique identifier for the chunk. |
| `chunks[].type` | string | The type of content, typically `text`. |
| `chunks[].score` | number | The overall match score between 0 and 1. |
| `chunks[].text` | string | The text content of the chunk. |
| `chunks[].item` | object | Information about the source item. |
| `chunks[].item.key` | string | The file path or URL of the source document. |
| `chunks[].item.timestamp` | number | Unix timestamp of when the item was last modified. |
| `chunks[].item.metadata` | object | Custom metadata associated with the source item. |
| `chunks[].scoring_details` | object | Breakdown of how the chunk was scored. |
| `chunks[].scoring_details.vector_score` | number | The semantic similarity score (0 to 1). |
| `chunks[].scoring_details.keyword_score` | number | The keyword (BM25) match score. Present when using hybrid or keyword retrieval. |
| `chunks[].scoring_details.keyword_rank` | number | The keyword rank position. |
| `chunks[].scoring_details.vector_rank` | number | The vector rank position. |
| `chunks[].scoring_details.reranking_score` | number | The reranking score (0 to 1). Present when reranking is enabled. |
| `chunks[].scoring_details.fusion_method` | string | The fusion method used (`rrf` or `max`). Present when using hybrid retrieval. |

### `chatCompletions()`

Generate chat completions using your AI Search instance as context. This method retrieves relevant content and uses it to generate a response.

```ts
const instance = env.AI_SEARCH.get("my-instance");

const response = await instance.chatCompletions({
	messages: [
		{ role: "system", content: "You are a helpful documentation assistant." },
		{ role: "user", content: "What is Cloudflare?" },
	],
	model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
	ai_search_options: {
		retrieval: {
			max_num_results: 5,
		},
		query_rewrite: {
			enabled: true,
		},
	},
});
```

#### Stream responses

Set `stream: true` to receive responses as Server-Sent Events (SSE) as they are generated:

```ts
const instance = env.AI_SEARCH.get("my-instance");

const stream = await instance.chatCompletions({
	messages: [{ role: "user", content: "What is Cloudflare?" }],
	stream: true,
});

return new Response(stream, {
	headers: {
		"content-type": "text/event-stream",
		"cache-control": "no-cache",
	},
});
```

When `stream` is enabled, the method returns a `ReadableStream` of SSE events. Each event contains a JSON object with `choices[0].delta.content` for incremental text. The stream ends with a `data: [DONE]` event.

#### Parameters

`messages` `array` required

An array of message objects representing the conversation. Each message has a `role` and `content` field.

- `role` `string` required
  - The role of the message sender. Valid values: `system`, `developer`, `user`, `assistant`, `tool`.
- `content` `string | array` required
  - The message content. Use a string for text, or an array containing `text`, `image_url`, and `file` parts.
  - A `text` part contains `text`. An `image_url` part contains an `https://` URL or a `data:image/<subtype>;base64,...` URI.
  - A `file` part contains `file_data` as a `data:<mime>;base64,...` URI and a `filename`. The decoded file can be up to 10 MiB.

---

`model` `string` optional

The text-generation model used to generate responses. Defaults to the generation model configured in the AI Search instance settings. For a list of supported models, refer to [Supported models](https://developers.cloudflare.com/ai-search/configuration/models/supported-models/).

---

`stream` `boolean` optional

Returns a stream of results as they are generated. When enabled, returns a `Response` object with a readable stream. Defaults to `false`.

---

`ai_search_options` `object` optional

Configuration options for the search and generation operation.

- `custom_metadata` `object` optional
  - Adds up to two string, number, or boolean entries to AI Gateway logs. The keys `ai-search`, `task`, `origin`, and keys beginning with `cf.` are reserved.
- `retrieval` `object` optional
  - `retrieval_type` `string` optional
    - The type of retrieval to perform. Valid values: `vector`, `keyword`, `hybrid`. Defaults to `hybrid`.
  - `match_threshold` `number` optional
    - The minimum match score required for a result to be considered a match. Must be between `0` and `1`. Defaults to `0.4`.
  - `max_num_results` `integer` optional
    - The maximum number of results to return. Must be between `1` and `50`. Defaults to `10`.
  - `filters` `object` optional
    - Filter search results based on metadata. Supports comparison filters ( `eq`, `ne`, `gt`, `gte`, `lt`, `lte`) and compound filters ( `and`, `or`). For more details, refer to [Metadata filtering](https://developers.cloudflare.com/ai-search/configuration/retrieval/filtering/).
  - `context_expansion` `integer` optional
    - The number of surrounding chunks to include for additional context. Must be between `0` and `3`. Defaults to `0`.
  - `fusion_method` `string` optional
    - Controls how vector and keyword scores are combined when using hybrid retrieval. Valid values: `rrf` (Reciprocal Rank Fusion), `max` (takes the maximum score). Defaults to the instance-level setting.
  - `keyword_match_mode` `string` optional
    - Controls how keyword (BM25) matching selects candidate documents. `and` requires all terms to match. `or` requires any term to match. Defaults to `and`.
  - `boost_by` `array` optional
    - Boost results by metadata fields. Maximum 3 items. Each item has:
      - `field` `string` required - The metadata field name to boost by (for example, `timestamp`). Maximum 64 characters.
      - `direction` `string` optional - The boost direction. Valid values: `asc`, `desc`, `exists`, `not_exists`. Defaults to `asc` for numeric fields and `exists` for text fields.
  - `metadata_only` `boolean` optional
    - Return only metadata for each chunk without the text content.
  - `return_on_failure` `boolean` optional
    - Whether to return partial results if some processing steps fail. Defaults to `true`.
- `query_rewrite` `object` optional
  - `enabled` `boolean` optional
    - Rewrites the query to improve retrieval accuracy. Defaults to `false`.
  - `model` `string` optional
    - The model to use for query rewriting.
  - `rewrite_prompt` `string` optional
    - A custom prompt to guide query rewriting.
- `reranking` `object` optional
  - `enabled` `boolean` optional
    - Reorders retrieved results based on semantic relevance using a reranking model. Defaults to `false`.
  - `model` `string` optional
    - The reranking model to use. Valid value: `@cf/baai/bge-reranker-base`.
  - `match_threshold` `number` optional
    - The minimum score for reranked results. Must be between `0` and `1`. Defaults to `0.4`.
- `cache` `object` optional
  - `enabled` `boolean` optional
    - Override the instance-level cache setting for this request.
  - `cache_threshold` `string` optional
    - The similarity threshold for cache hits. Valid values: `super_strict_match`, `close_enough`, `flexible_friend`, `anything_goes`.

#### Response (non-streaming)

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Unique identifier for the completion. |
| `object` | string | Always `chat.completion`. |
| `created` | number | Unix timestamp of when the completion was created. |
| `model` | string | The model used to generate the response. |
| `choices` | array | Array of completion choices. |
| `choices[].message.role` | string | Always `assistant`. |
| `choices[].message.content` | string | The generated response text. |
| `choices[].finish_reason` | string | Why the model stopped generating. Typically `stop`. |
| `usage.prompt_tokens` | number | Number of tokens in the prompt. |
| `usage.completion_tokens` | number | Number of tokens in the generated response. |
| `usage.total_tokens` | number | Total tokens used. |
| `chunks` | array | The source chunks used as context. Same format as the [search response](#response). |

#### Response (streaming)

When `stream: true`, the method returns a `ReadableStream` of Server-Sent Events. The retrieved chunks are sent first as a `chunks` event, followed by the streamed response.

```txt
event: chunks
data: [{"id":"chunk-001","type":"text","score":0.85,"text":"...","item":{"key":"about-cloudflare.md","timestamp":1775925540000},"scoring_details":{"vector_score":0.85}}]

data: {"id":"id-1776072781845","created":1776072781,"model":"@cf/meta/llama-3.3-70b-instruct-fp8-fast","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":" document"}}]}

data: {"id":"id-1776072781845","created":1776072781,"model":"@cf/meta/llama-3.3-70b-instruct-fp8-fast","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":" you provided doesn"}}]}

data: {"id":"id-1776072781845","created":1776072781,"model":"@cf/meta/llama-3.3-70b-instruct-fp8-fast","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"'t contain"}}]}

data: {"id":"id-1776072781845","created":1776072781,"model":"@cf/meta/llama-3.3-70b-instruct-fp8-fast","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":" information"}}]}

data: [DONE]
```

## Namespace methods

The following methods are only available when using the namespace binding (`bindings.aiSearchNamespace()` in `cloudflare.config.ts`, `ai_search_namespaces` in Wrangler). Search and chat across multiple instances in a single call using the namespace handle directly (`env.AI_SEARCH`).

### `search()`

Pass `instance_ids` in `ai_search_options` to specify which instances to query. Results are merged and ranked, and each chunk includes an `instance_id` field identifying which instance it came from.

```ts
const results = await env.AI_SEARCH.search({
	messages: [{ role: "user", content: "What is Cloudflare?" }],
	ai_search_options: {
		instance_ids: ["product-docs", "customer-abc123"],
	},
});
```

#### Parameters

Same as [instance-level search](#parameters), with one additional required field:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `ai_search_options` | object | Yes | Required for namespace-level search. |
| `ai_search_options.instance_ids` | array | Yes | Instance IDs to search across. Minimum 1, maximum 10. |

#### Response

Same as [instance-level search](#response), with additional fields:

| Field | Type | Description |
| --- | --- | --- |
| `chunks[].instance_id` | string | The instance this chunk came from. |
| `errors` | array | Per-instance errors if any instances failed. Each object has `instance_id` and `message`. |

### `chatCompletions()`

Generate chat completions using context retrieved from multiple instances.

```ts
const response = await env.AI_SEARCH.chatCompletions({
	messages: [{ role: "user", content: "What is Cloudflare?" }],
	ai_search_options: {
		instance_ids: ["product-docs", "customer-abc123"],
	},
});
```

Streaming is supported with `stream: true`.

#### Parameters

Same as [instance-level chat completions](#parameters-1), with one additional required field:

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `ai_search_options` | object | Yes | Required for namespace-level chat completions. |
| `ai_search_options.instance_ids` | array | Yes | Instance IDs to search across. Minimum 1, maximum 10. |

#### Response

Same as [instance-level chat completions](#response-non-streaming), with additional fields on each chunk:

| Field | Type | Description |
| --- | --- | --- |
| `chunks[].instance_id` | string | The instance this chunk came from. |
| `errors` | array | Per-instance errors if any instances failed. Each object has `instance_id` and `message`. |

## Local development

Local development is supported by proxying requests to your deployed AI Search instance. Enable remote mode on your binding (`dev: { remote: true }` in `cloudflare.config.ts`, or `remote = true` in Wrangler) for local development with `cf dev` or `wrangler dev`:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "my-worker",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-08",
	env: {
		MY_SEARCH: bindings.aiSearch({
			name: "my-instance",
			dev: { remote: true },
		}),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "ai_search": [
    {
      "binding": "MY_SEARCH",
      "instance_name": "my-instance",
      "remote": true
    }
  ]
}
```

```toml
[[ai_search]]
binding = "MY_SEARCH"
instance_name = "my-instance"
remote = true
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-search/api/search/workers-binding/#page","headline":"Workers binding","description":"Search and chat with AI Search instances from a Cloudflare Worker using the Workers binding.","url":"https://developers.cloudflare.com/ai-search/api/search/workers-binding/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-search/api/search/workers-binding/og.png?v=fa78d292a041eecc","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
