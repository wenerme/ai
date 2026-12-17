---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Choose auth for bindings, API calls, and Git.
title: Authentication
image: https://developers.cloudflare.com/artifacts/guides/authentication/og.png?v=5e103971d5cf365b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# Authentication

Artifacts uses a different authentication path for each interface. Choose auth based on how your code reaches the repo.

Review [Namespaces](https://developers.cloudflare.com/artifacts/concepts/namespaces/) first, then use one namespace name consistently across each interface.

## Compare auth methods

The following table compares the authentication path for each Artifacts interface:

| Interface | Authenticate with | Permissions or scopes | Use for |
| --- | --- | --- | --- |
| Workers binding | Configured `artifacts` binding | Local simulation needs no Cloudflare credentials. Remote development and deployment require Cloudflare CLI (`cf`) or Wrangler authentication. | Worker code that calls `env.ARTIFACTS` |
| CLI (`cf` or Wrangler) | `cf auth login`, `wrangler login`, or `CLOUDFLARE_API_TOKEN` | **Artifacts** > **Read** for read commands and **Artifacts** > **Edit** for write commands. | Control-plane CLI operations |
| REST API | Cloudflare API token in `Authorization: Bearer ...` | **Artifacts** > **Read** for read routes and **Artifacts** > **Edit** for write routes. | Control-plane HTTP requests |
| REST API (browser `/content` routes) | Repo-scoped Artifacts token in `Authorization: Bearer ...` | `read` or `write` (attenuated to read-only) | Browser and client-side read-only HTTP requests with CORS |
| Git protocol | Repo-scoped Artifacts token | `read` for clone, fetch, and pull. `write` for push. | Standard Git over HTTPS |

Cloudflare API tokens authenticate control-plane access. Repo-scoped Artifacts tokens authenticate Git and [browser `/content`](https://developers.cloudflare.com/artifacts/api/rest-api/#browser-and-cors-access) access.

## Authenticate the Workers binding

The Workers binding uses the `artifacts` binding in your Worker configuration. Your Worker code does not pass a token when it calls `env.ARTIFACTS`.

Add the binding in your Worker configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "artifacts-worker",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-17",
	env: {
		ARTIFACTS: bindings.artifacts({ namespace: "default" }),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "artifacts-worker",
  "main": "src/index.ts",
  "upload_source_maps": true,
  // Set this to today's date
  "compatibility_date": "2026-12-17",
  "artifacts": [
    {
      "binding": "ARTIFACTS",
      "namespace": "default"
    }
  ]
}
```

```toml
name = "artifacts-worker"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-17"

[[artifacts]]
binding = "ARTIFACTS"
namespace = "default"
```

At runtime, deployed Workers use the configured binding directly. Local development with a local Artifacts binding does not require Cloudflare credentials.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To deploy or use `dev: { remote: true }` during development, sign in with `cf auth login` or set `CLOUDFLARE_API_TOKEN`. For details, refer to [Sign in](https://developers.cloudflare.com/cf/get-started/#sign-in) and [Use cf in CI](https://developers.cloudflare.com/cf/ci/).

Wrangler

To deploy or use `remote = true` during development, authenticate Wrangler. For OAuth authentication, refer to [`wrangler login`](https://developers.cloudflare.com/workers/wrangler/commands/general/#login). For CI or headless environments, refer to [Running Wrangler in CI/CD](https://developers.cloudflare.com/workers/ci-cd/).

For the local Git prerequisite, refer to [Local development](https://developers.cloudflare.com/artifacts/guides/local-development/).

## Authenticate the REST API

The REST API uses a Cloudflare API token in the `Authorization` header.

```sh
export ACCOUNT_ID="<YOUR_ACCOUNT_ID>"
export ARTIFACTS_NAMESPACE="default"
export CLOUDFLARE_API_TOKEN="<YOUR_API_TOKEN>"
export ARTIFACTS_BASE_URL="https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces/$ARTIFACTS_NAMESPACE"
```

Read repo metadata:

```bash
curl "$ARTIFACTS_BASE_URL/repos/starter-repo" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Create a repo:

```bash
curl --request POST "$ARTIFACTS_BASE_URL/repos" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "starter-repo"
  }'
```

## Authenticate the Git protocol

Git uses repo-scoped Artifacts tokens, not Cloudflare API tokens. Mint these tokens from the Workers binding, the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/artifacts/api/cli-commands/), or the REST API, then use them with the repo `remote` URL.

| Token scope | Allowed commands |
| --- | --- |
| `read` | `git clone`, `git fetch`, `git pull` |
| `write` | `git clone`, `git fetch`, `git pull`, `git push` |

Use the exact repo `remote` value returned by the Workers binding, the Cloudflare CLI (`cf`), or the REST API:

```sh
export ARTIFACTS_REMOTE="<PASTE_REMOTE_FROM_CREATE_OR_GET_RESPONSE>"
```

Use a read token to clone:

```sh
git -c http.extraHeader="Authorization: Bearer <YOUR_READ_TOKEN>" clone "$ARTIFACTS_REMOTE" artifacts-clone
```

Use a write token to push:

```sh
git -c http.extraHeader="Authorization: Bearer <YOUR_WRITE_TOKEN>" push "$ARTIFACTS_REMOTE" HEAD:main
```

For more information on token handling and authenticated remotes, refer to [Git protocol](https://developers.cloudflare.com/artifacts/api/git-protocol/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/guides/authentication/#page","headline":"Authentication","description":"Choose auth for bindings, API calls, and Git.","url":"https://developers.cloudflare.com/artifacts/guides/authentication/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/guides/authentication/og.png?v=5e103971d5cf365b","dateModified":"2026-12-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
