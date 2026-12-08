---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Update or rotate database credentials for an existing Hyperdrive configuration.
title: Rotating database credentials
image: https://developers.cloudflare.com/hyperdrive/configuration/rotate-credentials/og.png?v=19ad03c9e41d76a6
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/hyperdrive/llms.txt
> Use this file to discover all available pages before exploring further.

# Rotating database credentials

You can change the connection information and credentials of your Hyperdrive configuration in one of two ways:

1. Create a new Hyperdrive configuration with the new connection information, and update your Worker to use the new Hyperdrive configuration.
2. Update the existing Hyperdrive configuration with the new connection information and credentials.

## Use a new Hyperdrive configuration

Creating a new Hyperdrive configuration to update your database credentials allows you to keep your existing Hyperdrive configuration unchanged, gradually migrate your Worker to the new Hyperdrive configuration, and easily roll back to the previous configuration if needed.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Create a Hyperdrive configuration using the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) or the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/workers/hyperdrive):

```sh
cf hyperdrive create \
  --name my-updated-hyperdrive \
  --origin-scheme postgres \
  --origin-host <YOUR_ORIGIN_HOST> \
  --origin-port <YOUR_ORIGIN_PORT> \
  --origin-database <YOUR_DATABASE> \
  --origin-user <YOUR_ORIGIN_USERNAME> \
  --origin-password <YOUR_ORIGIN_PASSWORD>
```

Wrangler

Create a Hyperdrive configuration using the [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) or the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/workers/hyperdrive):

```sh
npx wrangler hyperdrive create my-updated-hyperdrive --connection-string="<YOUR_CONNECTION_STRING>"
```

The command outputs the `id` of your new Hyperdrive configuration. Set this ID in your Worker configuration file:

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
  		HYPERDRIVE: bindings.hyperdrive({
  			id: "<YOUR_HYPERDRIVE_ID>",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
	// required for database drivers to function
	"compatibility_flags": ["nodejs_compat"],
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"hyperdrive": [
		{
			"binding": "HYPERDRIVE",
			"id": "<YOUR_HYPERDRIVE_ID>"
		}
	]
}
```

```toml
compatibility_flags = [ "nodejs_compat" ]
# Set this to today's date
compatibility_date = "2026-12-08"

[[hyperdrive]]
binding = "HYPERDRIVE"
id = "<YOUR_HYPERDRIVE_ID>"
```

To update your Worker to use the new Hyperdrive configuration, redeploy your Worker or use [gradual deployments](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/).

## Update the existing Hyperdrive configuration

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Replace the origin credentials on an existing Hyperdrive configuration using [`cf hyperdrive replace`](https://developers.cloudflare.com/hyperdrive/reference/cli-commands/#cf-hyperdrive-replace):

```sh
cf hyperdrive replace <HYPERDRIVE_CONFIG_ID> \
  --name <YOUR_CONFIG_NAME> \
  --origin-scheme postgres \
  --origin-host <YOUR_ORIGIN_HOST> \
  --origin-port <YOUR_ORIGIN_PORT> \
  --origin-database <YOUR_DATABASE> \
  --origin-user <YOUR_ORIGIN_USERNAME> \
  --origin-password <YOUR_ORIGIN_PASSWORD>
```

`cf hyperdrive replace` sends a full `PUT` replacement: you must provide `--name` and the complete origin connection details. Any omitted caching settings are reset to their defaults (omitted mTLS settings and origin connection limits are preserved). Inspect the existing settings with `cf hyperdrive get <HYPERDRIVE_CONFIG_ID>` first, and pass `--caching-disabled`, `--caching-max-age`, or `--caching-stale-while-revalidate` if your configuration uses custom caching settings.

Wrangler

Update an existing Hyperdrive configuration using the [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/):

```sh
npx wrangler hyperdrive update <HYPERDRIVE_CONFIG_ID> --origin-host <YOUR_ORIGIN_HOST> --origin-password <YOUR_ORIGIN_PASSWORD> --origin-user <YOUR_ORIGIN_USERNAME> --database <YOUR_DATABASE> --origin-port <YOUR_ORIGIN_PORT>
```

Note

Updating the settings of an existing Hyperdrive configuration does not purge Hyperdrive's cache and does not tear down the existing database connection pool. New connections will be established using the new connection information.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To drain the existing pool and force new connections immediately, run `cf hyperdrive restart <HYPERDRIVE_CONFIG_ID>` or [restart the connection pool](https://developers.cloudflare.com/hyperdrive/concepts/connection-pooling/#restart-the-connection-pool) in the dashboard.

Wrangler

To drain the existing pool and force new connections immediately, [restart the connection pool](https://developers.cloudflare.com/hyperdrive/concepts/connection-pooling/#restart-the-connection-pool).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/hyperdrive/configuration/rotate-credentials/#page","headline":"Rotating database credentials","description":"Update or rotate database credentials for an existing Hyperdrive configuration.","url":"https://developers.cloudflare.com/hyperdrive/configuration/rotate-credentials/","inLanguage":"en","image":"https://developers.cloudflare.com/hyperdrive/configuration/rotate-credentials/og.png?v=19ad03c9e41d76a6","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
