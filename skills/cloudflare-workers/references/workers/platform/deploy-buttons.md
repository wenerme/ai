---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up a Deploy to Cloudflare button
title: Deploy to Cloudflare buttons
image: https://developers.cloudflare.com/workers/platform/deploy-buttons/og.png?v=c5d9ceffb1dd21fb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Deploy to Cloudflare buttons

If you're building a Workers application and would like to share it with other developers, you can embed a Deploy to Cloudflare button in your README, blog post, or documentation to enable others to quickly deploy your application on their own Cloudflare account. Deploy to Cloudflare buttons eliminate the need for complex setup, allowing developers to get started with your public GitHub or GitLab repository in just a few clicks.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cloudflare/templates/tree/main/saas-admin-template)

## What are Deploy to Cloudflare buttons?

Deploy to Cloudflare buttons simplify the deployment of a Workers application by enabling Cloudflare to:

- **Clone a Git repository**: Cloudflare clones your source repository into the user's GitHub/GitLab account where they can continue development after deploying.
- **Configure a project**: Your users can customize key details such as repository name, Worker name, and required resource names in a single setup page with customizations reflected in the newly created Git repository.
- **Build & deploy**: Cloudflare builds the application using [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds) and deploys it to the Cloudflare network. Any required resources are automatically provisioned and bound to the Worker without additional setup.

![Deploy to Cloudflare Flow](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=4306,height=1344,format=webp/_astro/dtw-user-flow.zgS3Y8iK.png)

## How to Set Up Deploy to Cloudflare buttons

Deploy to Cloudflare buttons can be embedded anywhere developers might want to launch your project. To add a Deploy to Cloudflare button, copy the following snippet and replace the Git repository URL with your project's URL. You can also optionally specify a subdirectory.

```md
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=<your git repo URL>)
```

```html
<a href="https://deploy.workers.cloudflare.com/?url=<YOUR_REPO_URL>"><img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare"/></a>
```

```plaintext
https://deploy.workers.cloudflare.com/?url=<YOUR_REPO_URL>
```

If you have already deployed your application using Workers Builds, you can generate a Deploy to Cloudflare button directly from the Cloudflare dashboard by selecting the share button (located within your Worker details) and copying the provided snippet.

![Share an application](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=388,height=519,format=webp/_astro/dtw-share-project.CTDMrwQu.png)

Once you have your snippet, you can paste this wherever you would like your button to be displayed.

## Automatic resource provisioning

If your Worker application requires Cloudflare resources, they will be automatically provisioned as part of the deployment. Currently, supported resources include:

- **Storage**: [KV namespaces](https://developers.cloudflare.com/kv/), [D1 databases](https://developers.cloudflare.com/d1/), [R2 buckets](https://developers.cloudflare.com/r2/), [Hyperdrive](https://developers.cloudflare.com/hyperdrive/), [Vectorize databases](https://developers.cloudflare.com/vectorize/), and [Secrets Store Secrets](https://developers.cloudflare.com/secrets-store/)
- **Compute**: [Durable Objects](https://developers.cloudflare.com/durable-objects/), [Workers AI](https://developers.cloudflare.com/workers-ai/), and [Queues](https://developers.cloudflare.com/queues/)

Cloudflare will read the Wrangler configuration file of your source repo to determine resource requirements for your application. During deployment, Cloudflare will provision any necessary resources and update the Wrangler configuration where applicable for newly created resources (e.g. database IDs and namespace IDs). To ensure successful deployment, please make sure your source repository includes default values for resource names, resource IDs and any other properties for each binding.

Repositories that use `cf` instead of Wrangler work differently. Refer to [Repositories that use cf](#repositories-that-use-cf).

### Worker environment variables and secrets

[Worker environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/) can be defined in your Wrangler configuration file (`vars`) or in `cloudflare.config.ts` (`bindings.text()` or `bindings.json()`):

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
		API_HOST: bindings.text("https://example.com"),
	},
},
});
```

Wrangler

```jsonc
{
  "name": "my-worker",
  "main": "./src/index.ts",
  "upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-12-08",
  "vars": {
    "API_HOST": "https://example.com",
  },
}
```

```toml
name = "my-worker"
main = "./src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-08"

[vars]
API_HOST = "https://example.com"
```

For `cf` repositories, Cloudflare does not read `cloudflare.config.ts` during setup, so `bindings.text()` and `bindings.json()` values are deployed as configured rather than prompted on the setup page.

For Wrangler repositories, [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) can be defined in a `.dev.vars.example` or `.env.example` file with a [dotenv ↗︎](https://www.npmjs.com/package/dotenv) format:

*.dev.vars.exampleini*

```ini
COOKIE_SIGNING_KEY=my-secret # comment
```

For `cf` repositories, Cloudflare skips setup-page binding prompts. Files such as `.dev.vars.example` and `.env.example` do not prompt users for secrets during setup, though they remain useful as templates for local development with `cf dev`. Declare required secrets with `bindings.secret()` in `cloudflare.config.ts` and document any secrets users need to add after deployment (in the Cloudflare dashboard or with `cf workers secrets update`).

For Wrangler repositories, [Secrets Store](https://developers.cloudflare.com/secrets-store/) secrets can be configured in the Wrangler configuration file as normal:

```jsonc
{
  "name": "my-worker",
  "main": "./src/index.ts",
  "upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"secrets_store_secrets": [
		{
			"binding": "API_KEY",
			"store_id": "demo",
			"secret_name": "api-key"
		}
	]
}
```

```toml
name = "my-worker"
main = "./src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-08"

[[secrets_store_secrets]]
binding = "API_KEY"
store_id = "demo"
secret_name = "api-key"
```

Repositories that use `cf` do not support setup-page Secrets Store prompts because `bindings.secretsStoreSecret()` requires an account-specific `storeId`, and Cloudflare does not read or rewrite `cloudflare.config.ts` during setup.

## Repositories that use cf

If your repository uses the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/), Cloudflare sets up the build with `cf` commands instead of Wrangler. Cloudflare treats a repository as a `cf` project when all of the following are true:

- The repository root contains `cloudflare.config.ts`.
- `package.json` lists `cf` in `dependencies` or `devDependencies`.
- The repository has no Wrangler configuration file. If a repository has both, Cloudflare uses the Wrangler configuration file.

For these repositories, the setup page fills in the following commands. Users can change them before they deploy.

| Setting | Command |
| --- | --- |
| Build command | `npx cf build` |
| Deploy command | `npx cf deploy --prebuilt` |
| Preview command | `npx cf previews deploy` |

Cloudflare uses these commands even if `package.json` defines `build` or `deploy` scripts. Because `cf` is a dependency of the project, `npx cf` runs the version that your project pins. For details, refer to [Pin the cf version](https://developers.cloudflare.com/cf/ci/#pin-the-cf-version).

Cloudflare does not read bindings from `cloudflare.config.ts` during setup, so the setup page does not ask users to name or create resources. Instead, `cf deploy` creates a resource during the first build for each binding that has no resource identifier. Later builds reuse those resources. For details, refer to [Deploy](https://developers.cloudflare.com/cf/projects/#deploy).

Leave resource identifiers out of the bindings in your repository. A resource identifier from your account does not exist in your users' accounts, so their deployment fails.

Workers Builds deploys to the Worker that users name on the setup page, even if `worker.name` in `cloudflare.config.ts` is different.

## Best practices

**Configuring Build/Deploy commands**: If you are using custom `build` and `deploy` scripts in your `package.json` (for example, if using a full stack framework or running D1 migrations), Cloudflare will automatically detect and pre-populate the build and deploy fields. Users can choose to modify or accept the custom commands during deployment configuration.

If no `deploy` script is specified, Cloudflare will preconfigure `npx wrangler deploy` by default. If no `build` script is specified, Cloudflare will leave this field blank. Repositories that use `cf` get [`cf` commands](#repositories-that-use-cf) instead.

**Running D1 Migrations** (Wrangler repositories): If you would like to run migrations as part of your setup, you can specify this in your `package.json` by running your migrations as part of your `deploy` script. The migration command should reference the binding name rather than the database name to ensure migrations are successful when users specify a database name that is different from that of your source repository. The following is an example of how you can set up the scripts section of your `package.json`:

```json
{
	"scripts": {
		"build": "astro build",
		"deploy": "npm run db:migrations:apply && wrangler deploy",
		"db:migrations:apply": "wrangler d1 migrations apply DB_BINDING --remote"
	}
}
```

This applies to Wrangler repositories only. Repositories that use `cf` run `npx cf build` and `npx cf deploy --prebuilt` directly instead of `package.json` `deploy` scripts. Refer to [Repositories that use cf](#repositories-that-use-cf).

**Provide a description for bindings** (Wrangler repositories): If you wish to provide additional information about bindings, such as why they are required in this template, or suggestions for how to configure a value, you can provide a description in your `package.json`. This can be particularly useful for environment variables and secrets where users might need to find a value outside of Cloudflare. This applies to Wrangler repositories only, because Cloudflare skips setup-page binding prompts for `cf` repositories.

Inline markdown `` `code` ``, `**bold**`, `__italics__` and `[links](https://example.com)` are supported.

*package.jsonjson*

```json
{
	"name": "my-worker",
	"private": true,
	"cloudflare": {
		"bindings": {
			"API_KEY": {
				"description": "Select your company's [API key](https://example.com/) for connecting to the example service."
			},
			"COOKIE_SIGNING_KEY": {
				"description": "Generate a random string using `openssl rand -hex 32`."
			}
		}
	}
}
```

## Limitations

- **Monorepos**: Cloudflare does not fully support monorepos
  - If your repository URL contains a subdirectory, your application must be fully isolated within that subdirectory, including any dependencies. Otherwise, the build will fail. Cloudflare treats this subdirectory as the root of the new repository created as part of the deploy process.
  - Additionally, if you have a monorepo that contains multiple Workers applications, they will not be deployed together. You must configure a separate Deploy to Cloudflare button for each application. The user will manually create a distinct Workers application for each subdirectory.
- **Pages applications**: Deploy to Cloudflare buttons only support Workers applications.
- **Non-GitHub/GitLab repositories**: Source repositories from anything other than github.com and gitlab.com are not supported. Self-hosted versions of GitHub and GitLab are also not supported.
- **Private repositories**: Repositories must be public in order for others to successfully use your Deploy to Cloudflare button.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/platform/deploy-buttons/#page","headline":"Deploy to Cloudflare buttons","description":"Set up a Deploy to Cloudflare button","url":"https://developers.cloudflare.com/workers/platform/deploy-buttons/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/platform/deploy-buttons/og.png?v=c5d9ceffb1dd21fb","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
