---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Resource limits for Sandbox SDK 0.x including vCPU, memory, disk, and container constraints.
title: Limits
image: https://developers.cloudflare.com/sandbox/sdk/platform/limits/og.png?v=d3296e5bb1502f78
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

Note

This page documents Sandbox SDK 0.x for existing applications. For new applications, refer to [Sandboxes](https://developers.cloudflare.com/sandbox/). To move an existing application to `@cloudflare/sandbox` 1.0, refer to [Migrate from Sandbox SDK 0.x](https://developers.cloudflare.com/sandbox/sdk/migrate/).

Since the Sandbox SDK is built on top of the [Containers](https://developers.cloudflare.com/containers/) platform, it shares the same underlying platform characteristics. Refer to these pages to understand how pricing and limits work for your sandbox deployments.

Sandbox also inherits current Containers lifecycle, placement, and routing behavior. For more detail, refer to [Lifecycle of a Container](https://developers.cloudflare.com/containers/concepts/architecture/) and [Scaling and Routing](https://developers.cloudflare.com/containers/configuration/scaling-and-routing/).

## Container limits

Refer to [Containers limits](https://developers.cloudflare.com/containers/platform/limits/) for complete details on:

- Memory, vCPU, and disk limits for concurrent container instances
- Instance types and their resource allocations
- Image size and storage limits

## Workers and Durable Objects limits

When using the Sandbox SDK from Workers or Durable Objects, you are subject to [Workers subrequest limits](https://developers.cloudflare.com/workers/platform/limits/#subrequests). By default, the SDK uses HTTP transport where each operation (`exec()`, `readFile()`, `writeFile()`, etc.) counts as one subrequest.

### Subrequest limits

- **Workers Free**: 50 subrequests per request
- **Workers Paid**: 10,000 subrequests per request by default, configurable up to 10 million

### Avoid subrequest limits with RPC transport

Enable RPC transport to multiplex all SDK calls over a single persistent connection:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "my-sandbox-worker",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-11",
	env: {
		SANDBOX_TRANSPORT: bindings.text("rpc"),
	},
},
});
```

Wrangler

```jsonc
{
	"vars": {
		"SANDBOX_TRANSPORT": "rpc"
	},
}
```

```toml
[vars]
SANDBOX_TRANSPORT = "rpc"
```

With RPC transport enabled:

- The persistent connection counts as one subrequest
- All subsequent SDK operations use the existing connection (no additional subrequests)
- Ideal for workflows with many SDK operations per request

See [Transport modes](https://developers.cloudflare.com/sandbox/sdk/configuration/transport/) for a complete guide.

## Best practices

To work within these limits:

- **Right-size your instances** - Choose the appropriate [instance type](https://developers.cloudflare.com/containers/platform/limits/#instance-types) based on your workload requirements
- **Clean up unused sandboxes** - Terminate sandbox sessions when they are no longer needed to free up resources
- **Optimize images** - Keep your [custom Dockerfiles](https://developers.cloudflare.com/sandbox/sdk/configuration/dockerfile/) lean to reduce image size
- **Use RPC transport for high-frequency operations** - Enable `SANDBOX_TRANSPORT=rpc` to avoid subrequest limits when making many SDK calls per request

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/platform/limits/#page","headline":"Limits","description":"Resource limits for Sandbox SDK 0.x including vCPU, memory, disk, and container constraints.","url":"https://developers.cloudflare.com/sandbox/sdk/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/platform/limits/og.png?v=d3296e5bb1502f78","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
