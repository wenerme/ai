---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Group AI Search instances into namespaces and manage them dynamically from a Workers binding.
title: Namespaces
image: https://developers.cloudflare.com/ai-search/concepts/namespaces/og.png?v=5e10bc976c18afa2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-search/llms.txt
> Use this file to discover all available pages before exploring further.

# Namespaces

Every AI Search instance belongs to a **namespace**. A namespace is a logical grouping of instances within your account.

[Tenant A](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/) [Tenant B](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/) [Tenant C](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/)

[env.AI\_SEARCH.get(id)Worker](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/)

namespace: tenants

[AI Search instancetenant-a](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/) [AI Search instancetenant-b](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/) [AI Search instancetenant-c](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/)

## Why use namespaces

Common reasons to use namespaces include:

- **Domain separation**: Separate instances by product area, for example `blog`, `support`, and `docs`.
- **Tenant isolation**: Assign each tenant their own namespace so that instance names do not collide across tenants.
- **Agent isolation**: Give each agent its own namespace for independent context management.

For a step-by-step guide to isolating search per tenant, refer to [Multitenancy](https://developers.cloudflare.com/ai-search/how-to/per-tenant-search/).

## Requirements

The namespace binding requires a compatibility date of `2026-03-27` or later.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Run `cf workers types` to generate TypeScript types for your bindings. If you install `@cloudflare/workers-types` directly, use version `4.20260304.0` or later.

Wrangler

It also requires the following minimum package versions for TypeScript types and local development support:

| Package | Minimum version |
| --- | --- |
| `@cloudflare/workers-types` | `4.20260304.0` |
| `wrangler` | `4.68.1` |

## How namespaces work

When you add a namespace binding to your Worker configuration ([`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or your [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)), you specify which namespace the binding can access. The binding grants full access to all instances within that namespace. You can get, list, create, and delete instances at runtime.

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
  "ai_search_namespaces": [
    {
      "binding": "AI_SEARCH",
      "namespace": "my-namespace"
    }
  ]
}
```

```toml
[[ai_search_namespaces]]
binding = "AI_SEARCH"
namespace = "my-namespace"
```

At runtime, `env.AI_SEARCH` is the namespace handle. Use `env.AI_SEARCH.get("my-instance")` to get a handle to a specific instance:

```ts
const instance = env.AI_SEARCH.get("my-instance");
const results = await instance.search({
	messages: [{ role: "user", content: "How does caching work?" }],
});
```

The `get()` method is synchronous and does not make a network call. The instance is resolved lazily when you call a method like `search()` or `chatCompletions()`.

The binding manages instances inside its namespace. To create, update, or delete namespaces themselves, refer to the [Namespaces API](https://developers.cloudflare.com/ai-search/api/namespaces/).

## Default namespace

A `default` namespace is automatically created for every account. If you do not need multiple namespaces, use `default` for all your instances.

You can also bind directly to specific instances in the default namespace using an instance binding (`bindings.aiSearch()` in `cloudflare.config.ts` or `ai_search` in Wrangler). This binds each entry to a single pre-existing instance without needing to call `get()`.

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
		PROD_SEARCH: bindings.aiSearch({ name: "production" }),
		STAGING_SEARCH: bindings.aiSearch({ name: "staging" }),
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
      "binding": "PROD_SEARCH",
      "instance_name": "production"
    },
    {
      "binding": "STAGING_SEARCH",
      "instance_name": "staging"
    }
  ]
}
```

```toml
[[ai_search]]
binding = "PROD_SEARCH"
instance_name = "production"

[[ai_search]]
binding = "STAGING_SEARCH"
instance_name = "staging"
```

The instance binding provides the same instance methods (`search()`, `chatCompletions()`, `info()`, `stats()`, `items`) but does not support namespace-level operations like `list()`, `create()`, or `delete()`.

## Multiple namespaces

You can declare multiple namespace bindings in the same Worker. Each binding maps to a different namespace and provides isolated access to its instances.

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
		BLOG_SEARCH: bindings.aiSearchNamespace({ namespace: "blog" }),
		SUPPORT_SEARCH: bindings.aiSearchNamespace({ namespace: "support" }),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "ai_search_namespaces": [
    {
      "binding": "BLOG_SEARCH",
      "namespace": "blog"
    },
    {
      "binding": "SUPPORT_SEARCH",
      "namespace": "support"
    }
  ]
}
```

```toml
[[ai_search_namespaces]]
binding = "BLOG_SEARCH"
namespace = "blog"

[[ai_search_namespaces]]
binding = "SUPPORT_SEARCH"
namespace = "support"
```

## Manage namespaces with Terraform

From [Cloudflare Terraform provider ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs) v5.29.0, use the `cloudflare_ai_search_namespace` resource to create a namespace, and set `namespace` on `cloudflare_ai_search_instance` to create an instance in it. If you omit `namespace`, the instance is created in `default`.

```tf
resource "cloudflare_ai_search_namespace" "support" {
  account_id = var.account_id
  name       = "support"
}

resource "cloudflare_ai_search_instance" "docs" {
  account_id = var.account_id
  id         = "docs"
  namespace  = cloudflare_ai_search_namespace.support.name
}
```

Changing `namespace` on an existing instance replaces it. For imports, data sources, and other options, refer to [Namespaces with Terraform](https://developers.cloudflare.com/ai-search/api/namespaces/terraform/) and [Instances with Terraform](https://developers.cloudflare.com/ai-search/api/instances/terraform/).

## Namespace public endpoints

A namespace can expose its own public `/search`, `/chat/completions`, and `/mcp` endpoints. One URL then searches across the instances you choose in that namespace and merges the results.

Refer to [Namespace public endpoints](https://developers.cloudflare.com/ai-search/configuration/retrieval/public-endpoint/namespace/).

## Namespaces and instance uniqueness

An instance name must be unique within a namespace. This means you can have an instance named `docs` in both the `blog` and `support` namespaces without conflict.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-search/concepts/namespaces/#page","headline":"Namespaces","description":"Group AI Search instances into namespaces and manage them dynamically from a Workers binding.","url":"https://developers.cloudflare.com/ai-search/concepts/namespaces/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-search/concepts/namespaces/og.png?v=5e10bc976c18afa2","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
