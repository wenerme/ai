---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Define Workers configuration in JSON metadata for multipart form-data script uploads.
title: Multipart upload metadata
image: https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/og.png?v=e03a6759be39ccfb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Multipart upload metadata

Note

There is a new API for uploading Workers. Refer to [these docs](https://developers.cloudflare.com/workers/platform/infrastructure-as-code#cloudflare-rest-api) for more information.

If you're using the [Workers Script Upload API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/methods/update/) or [Version Upload API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/versions/methods/create/) directly, `multipart/form-data` uploads require you to specify a `metadata` part. This metadata defines the Worker's configuration in JSON format, analogue to the [wrangler.toml file](https://developers.cloudflare.com/workers/wrangler/configuration/).

## Sample `metadata`

```json
{
	"main_module": "main.js",
	"bindings": [
		{
			"type": "plain_text",
			"name": "MESSAGE",
			"text": "Hello, world!"
		}
	],
	"compatibility_date": "2021-09-14"
}
```

Note

See examples of metadata being used with the Workers Script Upload API [here](https://developers.cloudflare.com/workers/platform/infrastructure-as-code#cloudflare-rest-api).

## Attributes

The following attributes are configurable at the top-level.

Note

`main_module` is required when uploading Worker code. For static-assets-only Workers, you can omit `main_module` when you provide `assets.jwt` or `keep_assets: true`.

- `main_module` `string` optional
  - The part name that contains the module entry point of the Worker to execute (for example, `main.js`). Required when uploading Worker code, and optional for static-assets-only Workers when you provide `assets.jwt` or `keep_assets: true`.
- `assets` `object` optional
  - [Asset](https://developers.cloudflare.com/workers/static-assets/) configuration for a Worker.
  - `config` `object` optional
    - [`base_path`](https://developers.cloudflare.com/workers/static-assets/routing/advanced/serving-a-subdirectory/) determines the URL path prefix where static assets are available.
    - [`html_handling`](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/) determines the redirects and rewrites of requests for HTML content.
    - [`not_found_handling`](https://developers.cloudflare.com/workers/static-assets/#routing-behavior) determines the response when a request does not match a static asset.
    - [`run_worker_first`](https://developers.cloudflare.com/workers/static-assets/binding/#run_worker_first) controls whether the Worker script runs before static assets. Accepts a boolean ( `true` or `false`) or an array of route pattern strings.
  - `jwt` field provides a token authorizing assets to be attached to a Worker.
- `keep_assets` `boolean` optional
  - Copies the asset bundle and `assets.config` from the most recently uploaded Worker version instead of requiring a completion token. Ignores any `assets.config` sent in the same request without error. To update `assets.config` without re-uploading files, refer to [Update asset configuration without re-uploading files](https://developers.cloudflare.com/workers/static-assets/direct-upload/#update-asset-configuration-without-re-uploading-files).
- `bindings` array\[object] optional
  - [Bindings](#bindings) to expose in the Worker.
- `keep_bindings` array\[string] optional
  - List of binding types to preserve from the most recently uploaded Worker version without re-supplying their values. For example, pass `["secret_text"]` to preserve existing secrets during code-only uploads.
- `containers` array\[object] optional
  - [Containers](https://developers.cloudflare.com/containers/) configuration associating Durable Object classes in the Worker with containers. Each object specifies `class_name` (for example, `[{ "class_name": "MyContainer" }]`).
- `placement` `object` optional
  - [Smart placement](https://developers.cloudflare.com/workers/configuration/placement/) object for the Worker.
  - `mode` field only supports `smart` for automatic placement.
- `compatibility_date` `string` optional
  - [Compatibility Date](https://developers.cloudflare.com/workers/configuration/compatibility-dates/#setting-compatibility-date) indicating targeted support in the Workers runtime. Backwards incompatible fixes to the runtime following this date will not affect this Worker. Highly recommended to set a `compatibility_date`, otherwise if on upload via the API, it defaults to the oldest compatibility date before any flags took effect (2021-11-02).
- `compatibility_flags` array\[string] optional
  - [Compatibility Flags](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#setting-compatibility-flags) that enable or disable certain features in the Workers runtime. Used to enable upcoming features or opt in or out of specific changes not included in a `compatibility_date`.

## Additional attributes: [Workers Script Upload API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/methods/update/)

For [immediately deployed uploads](https://developers.cloudflare.com/workers/versions-and-deployments/#upload-a-new-version-and-deploy-it-immediately), the following **additional** attributes are configurable at the top-level.

Note

Except for `annotations`, these attributes are **not available** for version uploads.

- `migrations` array\[object] optional
  - [Durable Objects migrations](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/) to apply.
- `logpush` `boolean` optional
  - Whether [Logpush](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/hostname-analytics/#logpush) is turned on for the Worker.
- `tail_consumers` array\[object] optional
  - [Tail Workers](https://developers.cloudflare.com/workers/observability/logs/tail-workers/) that will consume logs from the attached Worker.
- `tags` array\[string] optional
  - List of strings to use as tags for this Worker.
- `annotations` `object` optional
  - Annotations object for the Worker version created by this upload. Also available on the [Version Upload API](#additional-attributes-version-upload-api).
  - `workers/message` specifies a custom message for the version.
  - `workers/tag` specifies a custom identifier for the version.

## Additional attributes: [Version Upload API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/versions/methods/create/)

For [version uploads](https://developers.cloudflare.com/workers/versions-and-deployments/#upload-a-new-version-to-be-gradually-deployed-or-deployed-at-a-later-time), the following **additional** attributes are configurable at the top-level.

- `annotations` `object` optional
  - Annotations object specific to the Worker version.
  - `workers/message` specifies a custom message for the version.
  - `workers/tag` specifies a custom identifier for the version.
  - `workers/alias` specifies a custom alias for this version.

## Bindings

Workers can interact with resources on the Cloudflare Developer Platform using [bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/). Refer to the JSON example below that shows how to add bindings in the `metadata` part.

```json
{
	"bindings": [
		{
			"type": "ai",
			"name": "<VARIABLE_NAME>"
		},
		{
			"type": "analytics_engine",
			"name": "<VARIABLE_NAME>",
			"dataset": "<DATASET>"
		},
		{
			"type": "assets",
			"name": "<VARIABLE_NAME>"
		},
		{
			"type": "browser_rendering",
			"name": "<VARIABLE_NAME>"
		},
		{
			"type": "d1",
			"name": "<VARIABLE_NAME>",
			"id": "<D1_ID>"
		},
		{
			"type": "durable_object_namespace",
			"name": "<VARIABLE_NAME>",
			"class_name": "<DO_CLASS_NAME>"
		},
		{
			"type": "hyperdrive",
			"name": "<VARIABLE_NAME>",
			"id": "<HYPERDRIVE_ID>"
		},
		{
			"type": "inherit",
			"name": "<VARIABLE_NAME>",
			"version_id": "latest"
		},
		{
			"type": "kv_namespace",
			"name": "<VARIABLE_NAME>",
			"namespace_id": "<KV_ID>"
		},
		{
			"type": "mtls_certificate",
			"name": "<VARIABLE_NAME>",
			"certificate_id": "<MTLS_CERTIFICATE_ID>"
		},
		{
			"type": "plain_text",
			"name": "<VARIABLE_NAME>",
			"text": "<VARIABLE_VALUE>"
		},
		{
			"type": "queue",
			"name": "<VARIABLE_NAME>",
			"queue_name": "<QUEUE_NAME>"
		},
		{
			"type": "r2_bucket",
			"name": "<VARIABLE_NAME>",
			"bucket_name": "<R2_BUCKET_NAME>"
		},
		{
			"type": "secret_text",
			"name": "<VARIABLE_NAME>",
			"text": "<SECRET_VALUE>"
		},
		{
			"type": "service",
			"name": "<VARIABLE_NAME>",
			"service": "<SERVICE_NAME>",
			"environment": "production"
		},
		{
			"type": "vectorize",
			"name": "<VARIABLE_NAME>",
			"index_name": "<INDEX_NAME>"
		},
		{
			"type": "version_metadata",
			"name": "<VARIABLE_NAME>"
		}
	]
}
```

### Inherit bindings

Use `"type": "inherit"` to copy a binding from an earlier version without re-supplying its value — for example, to keep an existing `secret_text` binding.

`version_id` is optional and defaults to `"latest"`. The multipart script and settings endpoints only accept `"latest"`:

- `PUT /accounts/{account_id}/workers/scripts/{script_name}`
- `POST /accounts/{account_id}/workers/scripts/{script_name}/versions`
- `PATCH /accounts/{account_id}/workers/scripts/{script_name}/settings`

Passing a version UUID to these endpoints returns HTTP `400` (error code `10057`). To inherit a binding from a specific version UUID, use [`POST /accounts/{account_id}/workers/workers/{worker_id}/versions`](https://developers.cloudflare.com/api/workers/versions/methods/create/) instead. For more information, refer to [Inherit binding errors (10057)](https://developers.cloudflare.com/workers/observability/errors/#inherit-binding-errors-10057).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/#page","headline":"Multipart upload metadata","description":"Define Workers configuration in JSON metadata for multipart form-data script uploads.","url":"https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/og.png?v=e03a6759be39ccfb","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
