---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage AI Search instances from a Cloudflare Worker using the Instances Workers binding.
title: Workers binding
image: https://developers.cloudflare.com/ai-search/api/instances/workers-binding/og.png?v=fa78d292a041eecc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-search/llms.txt
> Use this file to discover all available pages before exploring further.

# Workers binding

[Workers](https://developers.cloudflare.com/workers/) provides a serverless execution environment that allows you to create new applications or augment existing ones. Use a [Workers binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/) to create, list, update, and delete AI Search instances from a Cloudflare Worker. You can also check instance configuration and monitor indexing progress.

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

## Namespace methods

The following methods are only available when using the namespace binding (`bindings.aiSearchNamespace()` in `cloudflare.config.ts`, `ai_search_namespaces` in Wrangler). The namespace handle (`env.AI_SEARCH`) exposes methods for working with instances within a [namespace](https://developers.cloudflare.com/ai-search/concepts/namespaces/).

### `get()`

Returns a handle to a specific instance. This is **synchronous** and does not make a network call. The instance is resolved lazily when you call methods like `search()` or `info()`.

```ts
const instance = env.AI_SEARCH.get("my-instance");
const results = await instance.search({
	messages: [{ role: "user", content: "What is Cloudflare?" }],
});
```

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | The name of the instance to get a handle to. |

### `list()`

Returns all instances within the namespace.

```ts
const { result, result_info } = await env.AI_SEARCH.list();

for (const instance of result) {
	console.log(`${instance.id} (${instance.type}) - ${instance.status}`);
}
// result_info.total_count contains the total number of instances
```

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `page` | number | No | The page number to return. Defaults to `1`. |
| `per_page` | number | No | The number of instances per page. Defaults to `20`. Maximum `100`. |
| `search` | string | No | Search instances by ID. |
| `order_by` | string | No | Sort column. Valid value: `created_at`. Defaults to `created_at`. |
| `order_by_direction` | string | No | Sort direction. Valid values: `asc`, `desc`. Defaults to `desc`. |

#### Response

| Field | Type | Description |
| --- | --- | --- |
| `result` | array | Array of instance objects. |
| `result[].id` | string | The instance identifier. |
| `result[].type` | string | The data source type (`r2`, `web-crawler`, `d1`, or `null` for empty instances). |
| `result[].source` | string | The data source location. |
| `result[].status` | string | The current indexing lifecycle status, such as `waiting`, `index_source`, `embed_files`, or a `paused_*` status. |
| `result[].paused` | boolean | Whether indexing is paused. |
| `result[].namespace` | string | The namespace the instance belongs to. |
| `result[].created_at` | string | ISO 8601 timestamp of when the instance was created. |
| `result[].modified_at` | string | ISO 8601 timestamp of the last modification. |
| `result_info` | object | Pagination metadata. |
| `result_info.total_count` | number | Total number of instances in the namespace. |

### `create()`

Creates a new instance and returns a handle to it. You can create instances backed by a data source or create empty instances for use with the [Items API](https://developers.cloudflare.com/ai-search/api/items/workers-binding/).

**Create an empty instance for file uploads:**

AI Search instances come with [built-in storage](https://developers.cloudflare.com/ai-search/configuration/data-source/built-in-storage/) where you can upload documents directly.

```ts
const instance = await env.AI_SEARCH.create({
	id: "knowledge-base",
});

// Upload documents using the Items API
await instance.items.upload("guide.pdf", pdfBlob);
```

**Create a web-crawler instance:**

Automatically crawl and index a website that you own. For more configuration options, refer to [Website data source](https://developers.cloudflare.com/ai-search/configuration/data-source/website/).

```ts
const instance = await env.AI_SEARCH.create({
	id: "my-docs",
	type: "web-crawler",
	source: "developers.cloudflare.com",
});
```

**Create an R2-backed instance:**

Index documents stored in an [R2](https://developers.cloudflare.com/r2/) bucket. For more configuration options, refer to [R2 data source](https://developers.cloudflare.com/ai-search/configuration/data-source/r2/).

```ts
const instance = await env.AI_SEARCH.create({
	id: "internal-docs",
	type: "r2",
	source: "my-docs-bucket",
});
```

**Create a D1-backed instance:**

Index the rows returned by a read-only query against a [D1](https://developers.cloudflare.com/d1/) database. A `token_id` is required. For more configuration options, refer to [D1 data source](https://developers.cloudflare.com/ai-search/configuration/data-source/d1/).

```ts
const instance = await env.AI_SEARCH.create({
	id: "help-center",
	type: "d1",
	source: "<D1_DATABASE_ID>",
	token_id: "<SERVICE_TOKEN_ID>",
	source_params: {
		d1: {
			query: `
				SELECT
				  article_id AS id,
				  title,
				  content,
				  category AS meta_category
				FROM articles
				WHERE published = 1
			`,
		},
	},
});
```

#### Parameters

`id` `string` required

The unique identifier for the AI Search instance. Must be 1-64 characters and match the pattern `^[a-z0-9_]+(?:-[a-z0-9_]+)*$`.

---

`type` `string` optional

The type of data source. Valid values: `r2`, `web-crawler`, or `d1`. If omitted, an HTTP(S) URL source selects `web-crawler`, an existing R2 bucket selects `r2`, and a missing or blank source creates an instance with built-in storage. Other sources return error `7111`. The `d1` type is never inferred. The REST API also accepts `null`, which behaves like an omitted value. The Workers binding does not accept `null`.

---

`source` `string` optional

The data source location. For `r2` type, this is the R2 bucket name. For `web-crawler` type, this is the website domain. For `d1` type, this is the D1 database ID (UUID), which cannot be changed after creation. Required when `type` is specified.

---

`source_params` `object` optional

Additional parameters for the data source.

- `prefix` `string` optional
  - For R2 sources, limits indexing to objects with this key prefix.
- `r2_jurisdiction` `string` optional
  - The jurisdiction for the R2 bucket, for example `eu`.
- `include_items` `array` optional
  - Glob patterns for paths to include in indexing. For example: `["/blog/**", "/docs/**/*.html"]`.
- `exclude_items` `array` optional
  - Glob patterns for paths to exclude from indexing. For example: `["/admin/**", "/private/**"]`.
- `web_crawler` `object` optional
  - Configuration for web crawler sources.
  - `parse_type` `string` optional
    - How pages are discovered. Valid values: `sitemap` (reads XML sitemaps), `discover` (starts at the source URL and, by default, uses both sitemaps and links found on crawled pages). Defaults to `sitemap`. Refer to [Parse types](https://developers.cloudflare.com/ai-search/configuration/data-source/website/parse-types/).
  - `parse_options` `object` optional
    - `include_headers` `object` optional
      - Custom HTTP headers to include when crawling.
    - `include_images` `boolean` optional
      - Whether to include images in the index.
    - `specific_sitemaps` `array` optional
      - Specific sitemap URLs to crawl. For example: `["https://example.com/sitemap.xml"]`. Only valid when `parse_type` is `sitemap`.
    - `use_browser_rendering` `boolean` optional
      - Use Browser Run (formerly Browser Rendering) to crawl JavaScript-rendered pages.
  - `discover_options` `object` optional
    - Crawl settings that apply when `parse_type` is `discover`.
    - `source` `string` optional
      - Where the crawler looks for candidate URLs. Valid values: `all`, `sitemaps`, `links`. Defaults to `all`.
    - `limit` `number` optional
      - Maximum number of pages to crawl. Valid values: `1` to `100000`. Defaults to `100000`.
    - `depth` `number` optional
      - Maximum number of link hops to follow from the source URL. Valid values: `1` to `100000`. Defaults to `5`.
    - `max_age` `number` optional
      - How long, in seconds, the crawler reuses cached page content before it re-fetches from the origin. Valid values: `0` to `604800`. Defaults to `86400`.
    - `include_subdomains` `boolean` optional
      - Whether to follow links that point to subdomains of the source URL. Defaults to `false`.
  - `store_options` `object` optional
    - `storage_type` `string` optional
      - The storage type. Valid value: `r2`.
    - `storage_id` `string` optional
      - The storage bucket ID.
    - `r2_jurisdiction` `string` optional
      - The jurisdiction for the storage bucket.
- `d1` `object` optional
  - Configuration for D1 sources. Required when `type` is `d1`. Refer to [D1](https://developers.cloudflare.com/ai-search/configuration/data-source/d1/).
  - `query` `string` required
    - A read-only `SELECT` or `WITH` query that returns an `id` column. Up to 10,000 characters.
  - `template` `string` optional
    - How each row is rendered as a document. Valid values: `labelled`, `content_only`, `key_value`, `json`. Defaults to `labelled` on create. An update that omits it keeps the stored template.

---

`index_method` `object` optional

Configures which indexing methods are enabled for the instance. Determines whether vector (semantic) search, keyword search, or both are available. At least one must be `true`.

- `vector` `boolean` optional
  - Enable vector-based semantic search. Defaults to `true`.
- `keyword` `boolean` optional
  - Enable keyword-based search. Defaults to `true`.

Set both to `true` for hybrid search.

---

`fusion_method` `string` optional

Controls how vector and keyword scores are combined when using hybrid search. Valid values: `rrf` (Reciprocal Rank Fusion), `max` (takes the maximum score). Defaults to `rrf`.

---

`indexing_options` `object` optional

Configuration for how content is indexed.

- `keyword_tokenizer` `string` optional
  - The tokenizer used for keyword search indexing. Valid values: `porter` (stemming-based), `trigram` (character n-gram). Defaults to `porter`.
- `use_ocr` `boolean` optional
  - Use optical character recognition (OCR) when ingesting PDFs and images. Defaults to `false`. OCR is available on every account and is billed as image-processing ingestion tokens.
- `file_summary` `boolean` optional
  - Generate a summary, topics, and keywords for each eligible file during indexing. Defaults to `false`. The LLM calls are billed to your account as Workers AI usage, not as AI Search ingestion. Refer to [File summaries](https://developers.cloudflare.com/ai-search/configuration/data-source/#file-summaries).

---

`retrieval_options` `object` optional

Default retrieval configuration for the instance. These defaults can be overridden per-request using `ai_search_options`.

- `keyword_match_mode` `string` optional
  - Controls how keyword (BM25) matching selects candidate documents. `and` requires all terms to match. `or` requires any term to match. Defaults to `and`.
- `boost_by` `array` optional
  - Default boost fields applied to all search queries. Maximum 3 items. Each item has:
    - `field` `string` required - The metadata field name to boost by. Maximum 64 characters.
    - `direction` `string` optional - The boost direction. Valid values: `asc`, `desc`, `exists`, `not_exists`.

---

`sync_interval` `number` optional

Seconds between automatic data source syncs. Valid values: `900`, `1800`, `3600`, `7200`, `14400`, `21600`, `43200`, `86400`. Defaults to `86400` (24 hours).

---

`token_id` `string` optional

The UUID of the [service API token](https://developers.cloudflare.com/ai-search/configuration/indexing/service-api-token/) to use for this instance. Required for `d1` instances. For R2 data sources, only required if your account has no service API token registered yet. If omitted, AI Search uses the most recently registered service API token for your account. Refer to the [API get started guide](https://developers.cloudflare.com/ai-search/get-started/api/) for how to create and register a service token.

---

`ai_gateway_id` `string` optional

The AI Gateway ID for generation, query rewriting, file summaries, and external-provider requests. File summaries use the `default` gateway when this is not set. Workers AI embedding and reranking usage is included in AI Search usage. These requests do not appear in your AI Gateway logs or Workers AI bill.

---

`embedding_model` `string` optional

The embedding model to use for vectorizing content.

---

`ai_search_model` `string` optional

The text-generation model to use for generating responses.

---

`rewrite_query` `boolean` optional

Enable query rewriting to improve retrieval accuracy. Defaults to `false`.

---

`rewrite_model` `string` optional

The model to use for query rewriting.

---

`reranking` `boolean` optional

Enable reranking to reorder retrieved results by semantic relevance. Defaults to `false`.

---

`reranking_model` `string` optional

The reranking model to use. Valid value: `@cf/baai/bge-reranker-base`.

---

`chunk_size` `number` optional

The size of chunks when splitting documents. Minimum value: `64`.

---

`chunk_overlap` `number` optional

The overlap between chunks. Minimum value: `0`.

---

`max_num_results` `number` optional

The default maximum number of results to return. Minimum value: `1`.

---

`score_threshold` `number` optional

The default minimum score threshold for results. Minimum value: `0`.

---

`cache` `boolean` optional

Enable response caching. Defaults to `true`.

---

`cache_threshold` `string` optional

The cache matching threshold. Valid values: `super_strict_match`, `close_enough`, `flexible_friend`, `anything_goes`. Defaults to `close_enough`.

---

`cache_ttl` `number` optional

The cache entry TTL in seconds. Valid values are `600`, `1800`, `3600`, `7200`, `21600`, `43200`, `86400`, `172800`, `259200`, and `518400`. Defaults to `172800`.

---

`custom_metadata` `array` optional

Custom metadata fields to extract and index from documents. For `d1` instances, AI Search derives these fields from the `meta_*` columns of the query, so omit `custom_metadata` or pass the same fields.

- `field_name` `string` required
  - The name of the metadata field.
- `data_type` `string` required
  - The data type of the field. Valid values: `text`, `number`, `boolean`, `datetime`.

---

`enable` `boolean` optional

Whether the instance is enabled. Defaults to `true`.

#### Response

Returns an `AiSearchInstance` handle that is immediately usable for calling methods like `search()`, `info()`, `stats()`, and `items.upload()`. Call `info()` on the handle to get the instance configuration.

### `delete()`

Permanently deletes an instance and all its indexed content. This action cannot be undone.

```ts
await env.AI_SEARCH.delete("old-docs");
```

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | The name of the instance to delete. |

#### Response

Returns `void`. Throws an error if the instance does not exist.

Caution

Deleting an instance permanently removes all indexed data, including embeddings, chunks, and source files.

## Instance methods

The following methods are available on both namespace and instance bindings. With the namespace binding, call methods on the handle returned by `get()`. With the instance binding, call methods directly on the binding (for example, `env.MY_SEARCH.info()`).

The examples below use the namespace binding.

### `update()`

Partially updates the instance configuration. Only the fields you pass are modified.

```ts
const updated = await env.AI_SEARCH.get("my-instance").update({
	ai_search_model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
	reranking: true,
});
```

#### Parameters

Accepts a partial version of the [create parameters](#parameters-2). Only the fields you include are updated. `indexing_options` is replaced as a whole, so include the current value of every indexing option.

| Field | Type | Description |
| --- | --- | --- |
| `ai_search_model` | string | The text-generation model. |
| `embedding_model` | string | The embedding model. |
| `index_method` | object | Indexing methods: `\{ vector: boolean, keyword: boolean \}`. |
| `fusion_method` | string | How vector and keyword scores are combined (`rrf` or `max`). |
| `indexing_options` | object | Indexing configuration including `keyword_tokenizer`, `use_ocr`, and `file_summary`. |
| `retrieval_options` | object | Retrieval configuration including `keyword_match_mode` and `boost_by`. |
| `reranking` | boolean | Turn on or off reranking. |
| `reranking_model` | string | The reranking model. |
| `rewrite_query` | boolean | Turn on or off query rewriting. |
| `rewrite_model` | string | The query rewriting model. |
| `source` | string | The data source location. Cannot be changed after creation. |
| `cache` | boolean | Turn on or off response caching. |
| `cache_ttl` | number | Cache entry time to live in seconds. |
| `chunk_size` | number | Token size of each chunk. |
| `chunk_overlap` | number | Token overlap between chunks. |
| `score_threshold` | number | Minimum score threshold for results. |
| `max_num_results` | number | Maximum number of results per query. |
| `custom_metadata` | array | Custom metadata field definitions. |
| `sync_interval` | number | Seconds between automatic data source syncs. |

#### Response

Returns the updated instance configuration. Same shape as [info()](#response-4).

### `info()`

Returns the current configuration and metadata for the instance.

```ts
const info = await env.AI_SEARCH.get("my-instance").info();
```

#### Response

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | The instance identifier. |
| `type` | string | The data source type (`r2`, `web-crawler`, `d1`, or `null`). |
| `source` | string | The data source location. |
| `namespace` | string | The namespace the instance belongs to. |
| `status` | string | The current indexing lifecycle status, such as `waiting`, `index_source`, `embed_files`, or a `paused_*` status. |
| `paused` | boolean | Whether indexing is paused. |
| `created_at` | string | Timestamp of when the instance was created. |
| `modified_at` | string | Timestamp of the last modification. |
| `ai_search_model` | string | The text-generation model. |
| `embedding_model` | string | The embedding model. |
| `reranking` | boolean | Whether reranking is enabled. |
| `reranking_model` | string | The reranking model. |
| `rewrite_query` | boolean | Whether query rewriting is enabled. |
| `rewrite_model` | string | The query rewriting model. |
| `cache` | boolean | Whether response caching is enabled. |
| `cache_threshold` | string | The similarity threshold for cache hits. |
| `cache_ttl` | number | Cache entry time to live in seconds. |
| `index_method` | object | Which indexing methods are enabled (`vector`, `keyword`). |
| `fusion_method` | string | How vector and keyword scores are combined (`rrf` or `max`). |
| `indexing_options` | object | Indexing configuration including `keyword_tokenizer`, `use_ocr`, and `file_summary`. |
| `retrieval_options` | object | Retrieval configuration including `keyword_match_mode` and `boost_by`. |
| `chunk_size` | number | Token size of each chunk. |
| `chunk_overlap` | number | Token overlap between chunks. |
| `score_threshold` | number | Minimum score threshold for results. |
| `max_num_results` | number | Maximum number of results per query. |
| `sync_interval` | number | Seconds between automatic data source syncs. |
| `custom_metadata` | array | Custom metadata field definitions. |
| `last_activity` | string | Timestamp of the last indexing activity. |

### `stats()`

Returns the current indexing progress for the instance. Use this to poll for completion after creating an instance or uploading files.

```ts
const stats = await env.AI_SEARCH.get("my-instance").stats();
```

#### Response

| Field | Type | Description |
| --- | --- | --- |
| `queued` | number | Items waiting to be processed. |
| `running` | number | Items currently being processed. |
| `completed` | number | Items successfully indexed. |
| `error` | number | Items that failed to index. |
| `skipped` | number | Items skipped during indexing. |
| `outdated` | number | Items that need re-indexing. |
| `last_activity` | string | ISO 8601 timestamp of the last indexing activity. |
| `file_embed_errors` | object | Map of file IDs to embedding error details. |
| `engine.vectorize.vectorsCount` | number | Total number of vectors stored. |
| `engine.vectorize.dimensions` | number | Dimensions of the vector embeddings. |
| `engine.r2.payloadSizeBytes` | number | Total size of stored payloads in bytes. |
| `engine.r2.metadataSizeBytes` | number | Total size of stored metadata in bytes. |
| `engine.r2.objectCount` | number | Total number of objects in storage. |

## Jobs methods

Use the `jobs` property on an instance handle to manage indexing jobs.

### `jobs.list()`

Returns a paginated list of jobs. Pass optional `page` and `per_page` values.

```ts
const jobs = await env.AI_SEARCH.get("my-instance").jobs.list({
	page: 1,
	per_page: 20,
});
```

### `jobs.create()`

Starts an indexing job. The optional `description` can contain up to 255 characters.

```ts
const job = await env.AI_SEARCH.get("my-instance").jobs.create({
	description: "Index updated content",
});
```

### `jobs.get().info()`

Returns one job by ID.

```ts
const job = await env.AI_SEARCH.get("my-instance")
	.jobs.get("job-id-123")
	.info();
```

Job objects contain `id`, `source`, and optional `description`, `last_seen_at`, `started_at`, `ended_at`, and `end_reason` fields. The `source` is `user` or `schedule`.

### `jobs.get().cancel()`

Cancels a job and returns the updated job object.

```ts
const job = await env.AI_SEARCH.get("my-instance")
	.jobs.get("job-id-123")
	.cancel();
```

### `jobs.get().logs()`

Returns paginated logs for a job. Pass optional `page` and `per_page` values.

```ts
const logs = await env.AI_SEARCH.get("my-instance")
	.jobs.get("job-id-123")
	.logs({ page: 1, per_page: 20 });
```

Each log contains `id`, `message`, `message_type`, and `created_at`. The response includes `result_info` pagination metadata.

Note

The configured AI Gateway receives generation, query rewriting, and external-provider requests. Workers AI embedding and reranking requests run under AI Search and do not appear in your AI Gateway logs or Workers AI bill.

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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-search/api/instances/workers-binding/#page","headline":"Workers binding","description":"Manage AI Search instances from a Cloudflare Worker using the Instances Workers binding.","url":"https://developers.cloudflare.com/ai-search/api/instances/workers-binding/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-search/api/instances/workers-binding/og.png?v=fa78d292a041eecc","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
