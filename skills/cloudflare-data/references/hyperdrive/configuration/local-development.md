---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Develop and test Hyperdrive-connected Workers locally using the Cloudflare CLI (cf) or Wrangler.
title: Local development
image: https://developers.cloudflare.com/hyperdrive/configuration/local-development/og.png?v=f0c98ea9bcacfe0b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/hyperdrive/llms.txt
> Use this file to discover all available pages before exploring further.

# Local development

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

You can use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/projects/#start-development) to develop and test Workers that use Hyperdrive:

- **`cf dev` with `dev.connectionString`** (or `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_<BINDING_NAME>`): Runs your Worker locally (by default at `http://localhost:5173`) and connects directly to a database without Hyperdrive.
- **`cf dev` with `dev: { remote: true }`**: Runs your Worker locally and connects through your deployed Hyperdrive configuration.

Wrangler

You can use [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) to develop and test Workers that use Hyperdrive:

- **`wrangler dev` with `localConnectionString`**: Runs your Worker locally and connects directly to a database without Hyperdrive.
- **`wrangler dev` with `remote: true` on the binding**: Runs your Worker locally and connects through your deployed Hyperdrive configuration.
- **`wrangler dev --remote`**: Runs your Worker on Cloudflare and uses your deployed Hyperdrive configuration.

## Connect directly during local development

To connect directly to a database without using your deployed Hyperdrive configuration, set a local connection string and omit remote binding mode.

Local connection strings work with both local and remote databases:

- **Local databases**: Connect to a database instance running on your machine (for example, `postgres://user:password@localhost:5432/database`)
- **Remote databases**: Connect directly to remote databases over TLS (for example, `postgres://user:password@remote-host.example.com:5432/database?sslmode=require` or `mysql://user:password@remote-host.example.com:3306/database?sslMode=required`). You must specify the SSL/TLS mode if required.

Note

When connecting directly with a local connection string, Hyperdrive's connection pooling and query caching do not take effect. Your Worker connects directly to the database without going through Hyperdrive.

### Configure with environment variable

The recommended approach is to use an environment variable to avoid committing credentials to source control. The environment variable format is `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_<BINDING_NAME>`, where `<BINDING_NAME>` is the name of the binding assigned to your Hyperdrive configuration.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf dev` reads `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_<BINDING_NAME>` from your shell environment or a `.env` file (not `.dev.vars`):

```sh
# Your configured Hyperdrive binding is "HYPERDRIVE"
export CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="postgres://user:password@your-database-host:5432/database"
cf dev
```

For a local database:

```sh
export CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="postgres://user:password@localhost:5432/databasename"
cf dev
```

Wrangler

```sh
# Your configured Hyperdrive binding is "HYPERDRIVE"
export CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="postgres://user:password@your-database-host:5432/database"
npx wrangler dev
```

For a local database:

```sh
export CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="postgres://user:password@localhost:5432/databasename"
npx wrangler dev
```

To unset the environment variable:

```sh
unset CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_<BINDING_NAME>
```

### Configure in your Worker configuration file

Alternatively, set the local connection string in your Worker configuration file (`dev.connectionString` in [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or `localConnectionString` in your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/)):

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
  			dev: {
  				connectionString:
  					"postgres://user:password@localhost:5432/databasename",
  			},
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
	"hyperdrive": [
		{
			"binding": "HYPERDRIVE",
			"id": "<YOUR_HYPERDRIVE_ID>",
			"localConnectionString": "postgres://user:password@localhost:5432/databasename"
		}
	]
}
```

```toml
[[hyperdrive]]
binding = "HYPERDRIVE"
id = "<YOUR_HYPERDRIVE_ID>"
localConnectionString = "postgres://user:password@localhost:5432/databasename"
```

If both the environment variable and the configuration file field are set, the environment variable takes precedence.

## Use a remote binding

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Set `dev: { remote: true }` on `bindings.hyperdrive()` in [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/), then run `cf dev`:

Wrangler

Use Wrangler 4.152.0 or later. Set `remote: true` on the Hyperdrive binding in your Wrangler configuration, then run `wrangler dev`:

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
  			dev: {
  				remote: true,
  			},
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
	"hyperdrive": [
		{
			"binding": "HYPERDRIVE",
			"id": "<YOUR_HYPERDRIVE_ID>",
			"remote": true
		}
	]
}
```

```toml
[[hyperdrive]]
binding = "HYPERDRIVE"
id = "<YOUR_HYPERDRIVE_ID>"
remote = true
```

With a [remote binding](https://developers.cloudflare.com/workers/local-development/#remote-bindings), your Worker runs locally, but queries use the connection pooling and caching settings from your deployed Hyperdrive configuration. Use a test configuration to avoid writing to your production database.

## Remote development

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf dev` runs your Worker locally and does not have a `--remote` flag to execute the Worker remotely on Cloudflare. To test your Worker locally against a deployed Hyperdrive configuration (with connection pooling and query caching active), configure `dev: { remote: true }` on `bindings.hyperdrive()`. Refer to [Use a remote binding](#use-wrangler-dev-with-a-remote-binding).

To test your Worker running inside Cloudflare's network before deploying to production, deploy a [Worker Preview](https://developers.cloudflare.com/cf/projects/#deploy-a-preview) with `cf previews deploy`.

For more information, refer to [Develop, build, and deploy](https://developers.cloudflare.com/cf/projects/#start-development).

Wrangler

When you run `wrangler dev --remote`, your Worker runs in Cloudflare's network and uses your deployed Hyperdrive configuration. This means:

- Your Worker code executes in Cloudflare's production environment, not locally
- Hyperdrive's connection pooling and query caching are active
- You connect to the database configured in your Hyperdrive configuration (created with `wrangler hyperdrive create`)
- Changes made during the session interact with remote resources

This mode is useful for testing how your Worker behaves with Hyperdrive's features enabled before deploying.

Configure your Hyperdrive binding in `wrangler.jsonc`:

```jsonc
{
	"hyperdrive": [
		{
			"binding": "HYPERDRIVE",
			"id": "<YOUR_HYPERDRIVE_ID>"
		}
	]
}
```

```toml
[[hyperdrive]]
binding = "HYPERDRIVE"
id = "<YOUR_HYPERDRIVE_ID>"
```

To start a remote development session:

```sh
npx wrangler dev --remote
```

Note

The `localConnectionString` field is not used with `wrangler dev --remote`. Instead, your Worker connects to the database configured in your deployed Hyperdrive configuration.

Caution

Use `wrangler dev --remote` with caution. Since your Worker runs in Cloudflare's production environment, any database writes or side effects will affect your production data.

Refer to the [`wrangler dev` documentation](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) to learn more about how to configure a local development session.

## Related resources

- Use [`cf dev`](https://developers.cloudflare.com/cf/projects/#start-development) or [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) to run your Worker and Hyperdrive locally and debug issues before deploying.
- Learn [how Hyperdrive works](https://developers.cloudflare.com/hyperdrive/concepts/how-hyperdrive-works/).
- Understand how to [configure query caching in Hyperdrive](https://developers.cloudflare.com/hyperdrive/concepts/query-caching/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/hyperdrive/configuration/local-development/#page","headline":"Local development","description":"Develop and test Hyperdrive-connected Workers locally using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/hyperdrive/configuration/local-development/","inLanguage":"en","image":"https://developers.cloudflare.com/hyperdrive/configuration/local-development/og.png?v=f0c98ea9bcacfe0b","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
