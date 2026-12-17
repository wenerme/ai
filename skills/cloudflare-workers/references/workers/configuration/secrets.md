---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Store sensitive information, like API keys and auth tokens, in your Worker.
title: Secrets
image: https://developers.cloudflare.com/workers/configuration/secrets/og.png?v=60a3b999abcd3095
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Secrets

## Background

Secrets are a type of binding that allow you to attach encrypted text values to your Worker. Secrets are used for storing sensitive information like API keys and auth tokens.

You can access secrets in your Worker code through:

- The [`env` parameter](https://developers.cloudflare.com/workers/runtime-apis/handlers/fetch/#parameters) passed to your Worker's [`fetch` event handler](https://developers.cloudflare.com/workers/runtime-apis/handlers/fetch/).
- Importing `env` from [`cloudflare:workers`](https://developers.cloudflare.com/workers/runtime-apis/bindings/#importing-env-as-a-global) to access secrets from anywhere in your code.
- [`process.env`](https://developers.cloudflare.com/workers/configuration/environment-variables) in Workers that have [Node.js compatibility](https://developers.cloudflare.com/workers/runtime-apis/nodejs/) enabled.

## Access your secrets with Workers

Secrets can be accessed from Workers as you would any other [environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/). For instance, given a `DB_CONNECTION_STRING` secret, you can access it in your Worker code through the `env` parameter:

*index.jsjs*

```js
import postgres from "postgres";

export default {
	async fetch(request, env, ctx) {
		const sql = postgres(env.DB_CONNECTION_STRING);

		const result = await sql`SELECT * FROM products;`;

		return new Response(JSON.stringify(result), {
			headers: { "Content-Type": "application/json" },
		});
	},
};
```

You can also import `env` from `cloudflare:workers` to access secrets from anywhere in your code, including outside of request handlers:

```js
import { env } from "cloudflare:workers";
import postgres from "postgres";

// Initialize the database client at the top level using a secret
const sql = postgres(env.DB_CONNECTION_STRING);

export default {
	async fetch(request) {
		const result = await sql`SELECT * FROM products;`;

		return new Response(JSON.stringify(result), {
			headers: { "Content-Type": "application/json" },
		});
	},
};
```

```ts
import { env } from "cloudflare:workers";
import postgres from "postgres";

// Initialize the database client at the top level using a secret
const sql = postgres(env.DB_CONNECTION_STRING);

export default {
	async fetch(request: Request): Promise<Response> {
		const result = await sql`SELECT * FROM products;`;

		return new Response(JSON.stringify(result), {
			headers: { "Content-Type": "application/json" },
		});
	},
};
```

For more details on accessing `env` globally, refer to [Importing `env` as a global](https://developers.cloudflare.com/workers/runtime-apis/bindings/#importing-env-as-a-global).

Secrets Store (beta)

Secrets described on this page are defined and managed on a per-Worker level. If you want to use account-level secrets, refer to [Secrets Store](https://developers.cloudflare.com/secrets-store/). Account-level secrets are configured on your Worker as a [Secrets Store binding](https://developers.cloudflare.com/secrets-store/integrations/workers/).

Connect to cloud and AI providers without static secrets

If your Worker calls AWS, Google Cloud, Anthropic, OpenAI, or any other OpenID Connect (OIDC) workload identity provider, use [Federated credentials (OIDC)](https://developers.cloudflare.com/workers/configuration/federated-credentials/) (`federated_credentials` or `oidc_tokens`) instead of storing static API keys as secrets. `federated_credentials` authenticates outbound requests outside your Worker's memory without exposing static keys or short-lived tokens to Worker code.

## Local Development with Secrets

Caution

Do not use `vars` to store sensitive information in your Worker's Wrangler configuration file. Use secrets instead.

Put secrets for use in local development in either a `.dev.vars` file or a `.env` file, in the same directory as the Wrangler configuration file.

Note

You can use the [`secrets` configuration property](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property) to declare which secret names your Worker requires. When defined, Wrangler loads keys from `.dev.vars` or `.env` that are listed in `secrets.required` or that override an existing entry in `vars`. Undeclared keys that are not in `secrets.required` or `vars` are excluded, and missing required secrets produce a warning.

Note

Choose to use either `.dev.vars` or `.env` but not both. When Wrangler selects a `.dev.vars` (or `.dev.vars.<environment-name>`) file, it skips `.env` loading and does not read from `process.env` — including automatic `process.env` lookup for `secrets.required`.

These files should be formatted using the [dotenv ↗︎](https://hexdocs.pm/dotenvy/dotenv-file-format.html) syntax. For example:

*.dev.vars / .envbash*

```bash
SECRET_KEY="value"
API_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
```

When `secrets.required` is configured alongside `vars`, local files can supply both declared secrets and overrides for configured `vars`, while unrelated keys are ignored:

```jsonc
{
	"vars": {
		"LOG_LEVEL": "info",
	},
	"secrets": {
		"required": ["API_TOKEN"],
	},
}
```

```toml
[vars]
LOG_LEVEL = "info"

[secrets]
required = [ "API_TOKEN" ]
```

*.env / .dev.varsbash*

```bash
API_TOKEN="local-token"     # Loaded (declared in secrets.required)
LOG_LEVEL="debug"           # Loaded (overrides configured vars.LOG_LEVEL)
UNDECLARED_KEY="ignored"    # Excluded (not in secrets.required or vars)
```

Do not commit secrets to git

The `.dev.vars` and `.env` files should not be committed to git. Add `.dev.vars*` and `.env*` to your project's `.gitignore` file.

To set different secrets for each Cloudflare environment, create files named `.dev.vars.<environment-name>` or `.env.<environment-name>`.

When you select a Cloudflare environment in your local development, the corresponding environment-specific file will be loaded ahead of the generic `.dev.vars` (or `.env`) file.

- When using `.dev.vars.<environment-name>` files, all secrets must be defined per environment. If `.dev.vars.<environment-name>` exists then only this will be loaded; the `.dev.vars` file will not be loaded.
- In contrast, all matching `.env` files are loaded and the values are merged. For default file selection, each key takes the value from the highest-precedence file that defines it, in the following order (highest to lowest):
  - `.env.<environment-name>.local` (most specific)
  - `.env.<environment-name>`
  - `.env.local`
  - `.env` (least specific)

Controlling \`.env\` handling

It is possible to control how `.env` files are loaded in local development by setting environment variables on the process running the tools.

- To disable loading local dev vars from `.env` files without providing a `.dev.vars` file, set the `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV` environment variable to `"false"`.
- To include every environment variable defined in your system's process environment as a local development variable, ensure no `.dev.vars` file is selected and set `CLOUDFLARE_INCLUDE_PROCESS_ENV` to `"true"`.
- When you use the [`secrets` configuration property](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property), Wrangler automatically includes matching `secrets.required` keys from `process.env` only when it takes the enabled `.env` (dotenv) path — that is, when no `.dev.vars` (or `.dev.vars.<environment-name>`) file is selected and `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV` is not `"false"`. If a `.dev.vars` file is selected, shell values in `process.env` do not fill in missing keys; either add all required values to that `.dev.vars` file or switch to `.env` files instead.

## Secrets on deployed Workers

### Move a value between a variable and a secret

Variables and secrets use the same set of binding names. A Worker version cannot define both a variable and a secret with the same name. Adding a secret while a variable still uses that name fails with a binding-name conflict.

Deploying a variable with the same name as an existing secret does not fail. The variable replaces the secret, and the secret is deleted.

Renaming a binding also changes its `env` property. Code that still reads the old name receives `undefined` once that binding is removed.

To change a variable to a secret, or a secret to a variable:

1. Create the new binding under a new name. For example, create an `API_TOKEN_SECRET` secret to replace an `API_TOKEN` variable. Only use a plaintext variable for values that are safe to expose in configuration. If you use `secrets.required`, add the new secret name to that list.
2. Update your code, such as `env.API_TOKEN` → `env.API_TOKEN_SECRET`, and deploy.
3. Remove the old binding after the new version works. If it was a secret, remove its name from `secrets.required` too.

Update your [local secrets](#local-development-with-secrets) to use the new name too.

### Validate secrets before deploy

You can declare the secret names your Worker requires using the [`secrets` configuration property](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property) in your Wrangler configuration. When defined, `wrangler deploy` and `wrangler versions upload` will fail with a clear error if any required secrets are not configured on the Worker.

### Add TypeScript types for optional secrets

`secrets.required` validates presence at deployment. Do not add an optional secret to that list just to generate its type.

Declare optional secrets in your own interface that extends your generated `Env`:

```ts
interface AppEnv extends Env {
  OPTIONAL_API_TOKEN?: string;
}
```

Use `AppEnv` in your handler and check for `undefined` before using the value. This type does not create or load the secret.

If `secrets.required` is set, undeclared keys in `.dev.vars` and `.env` are excluded unless they override an existing key in `vars`. Optional secrets outside `secrets.required` (and not configured in `vars`) are not loaded from local files. To test those secrets with local files, use a local-only configuration without `secrets.required`. Refer to [Local Development with Secrets](#local-development-with-secrets).

### Adding secrets to your project

#### Via Wrangler

Secrets can be added through [`wrangler secret put`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#secret-put) or [`wrangler versions secret put`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions-secret-put) commands.

`wrangler secret put` creates a new version of the Worker and deploys it immediately.

```sh
npx wrangler secret put <KEY>
```

If using [gradual deployments](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/), instead use the `wrangler versions secret put` command. This will only create a new version of the Worker, that can then be deployed using [`wrangler versions deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions-deploy).

Note

Wrangler versions before 3.73.0 require you to specify a `--x-versions` flag.

```sh
npx wrangler versions secret put <KEY>
```

#### Via the dashboard

To add a secret via the dashboard:

1. In the Cloudflare dashboard, go to the **Workers & Pages** page. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. In **Overview**, select your Worker > **Settings**.
3. Under **Variables and Secrets**, select **Add**.
4. Select the type **Secret**, input a **Variable name**, and input its **Value**. This secret will be made available to your Worker but the value will be hidden in Wrangler and the dashboard.
5. (Optional) To add more secrets, select **Add variable**.
6. Select **Deploy** to implement your changes.

#### Upload secrets alongside code

You can upload secrets at the same time as your Worker code using the `--secrets-file` flag on [`wrangler deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy) or [`wrangler versions upload`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions-upload). This accepts a path to a JSON or `.env` file — the same formats accepted by [`wrangler secret bulk`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#secret-bulk). You can upload up to 100 secrets per bulk request for a single version.

```sh
npx wrangler deploy --secrets-file .env.production
```

```sh
npx wrangler versions upload --secrets-file secrets.json
```

Secrets not included in the file are preserved from the previous version. This is useful in CI/CD pipelines where you want to deploy code and update secrets in a single operation.

Preserve secrets via the REST API

When you update Worker code directly with the REST API, preserve existing `secret_text` bindings without re-uploading secret values by setting `keep_bindings: ["secret_text"]` in the upload `metadata` or by using `inherit` bindings with `version_id: "latest"`. For details, refer to [Multipart upload metadata](https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/).

### Delete secrets from your project

#### Via Wrangler

Secrets can be deleted through [`wrangler secret delete`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#secret-delete) or [`wrangler versions secret delete`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions-secret-delete) commands.

`wrangler secret delete` creates a new version of the Worker and deploys it immediately.

```sh
npx wrangler secret delete <KEY>
```

If using [gradual deployments](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/), instead use the `wrangler versions secret delete` command. This will only create a new version of the Worker, that can then be deployed using [`wrangler versions deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#versions-deploy).

```sh
npx wrangler versions secret delete <KEY>
```

#### Via the dashboard

To delete a secret from your Worker project via the dashboard:

1. In the Cloudflare dashboard, go to the **Workers & Pages** page. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. In **Overview**, select your Worker > **Settings**.
3. Under **Variables and Secrets**, select **Edit**.
4. In the **Edit** drawer, select **X** next to the secret you want to delete.
5. Select **Deploy** to implement your changes.
6. (Optional) Instead of using the edit drawer, you can click the delete icon next to the secret.

## Compare secrets and environment variables

Use secrets for sensitive information

Do not use plaintext environment variables to store sensitive information. Use [secrets](https://developers.cloudflare.com/workers/configuration/secrets/) or [Secrets Store bindings](https://developers.cloudflare.com/secrets-store/integrations/workers/) instead.

[Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) are [environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/). The difference is secret values are not visible within Wrangler or Cloudflare dashboard after you define them. This means that sensitive data, including passwords or API tokens, should always be encrypted to prevent data leaks. To your Worker, there is no difference between an environment variable and a secret. The secret's value is passed through as defined.

## Related resources

- [Federated credentials (OIDC)](https://developers.cloudflare.com/workers/configuration/federated-credentials/) - Authenticate Workers to AWS, Google Cloud, Anthropic, OpenAI, and other OIDC workload identity providers without storing static secrets.
- [Wrangler secret commands](https://developers.cloudflare.com/workers/wrangler/commands/workers/#secret) - Review the Wrangler commands to create, delete and list secrets.
- [`secrets` configuration property](https://developers.cloudflare.com/workers/wrangler/configuration/#secrets-configuration-property) - Declare required secret names in your Wrangler configuration. Used for validation during local development and deploy, and as the source of truth for type generation.
- [Cloudflare Secrets Store](https://developers.cloudflare.com/secrets-store/) - Encrypt and store sensitive information as secrets that are securely reusable across your account.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/secrets/#page","headline":"Secrets","description":"Store sensitive information, like API keys and auth tokens, in your Worker.","url":"https://developers.cloudflare.com/workers/configuration/secrets/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/secrets/og.png?v=60a3b999abcd3095","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
