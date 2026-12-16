---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Call the OpenAI API from Workers using a federated credential binding and the official SDK without storing long-lived API keys.
title: OpenAI
image: https://developers.cloudflare.com/workers/configuration/federated-credentials/openai/og.png?v=a2214bdc3aeb8805
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# OpenAI

Call the OpenAI API from a Worker without storing static API keys. An OpenAI federated credential binding uses OpenAI [Workload Identity Federation ↗︎](https://developers.openai.com/api/reference/workload-identity-federation) to exchange a short-lived OpenID Connect (OIDC) token at `https://auth.openai.com/oauth/token` for a short-lived bearer token and attach it to requests outside your Worker.

Use the binding with the official OpenAI TypeScript SDK (by passing a placeholder `apiKey` and delegating `fetch` to `env.<BINDING>.fetch`) or with raw `fetch()`.

## Prerequisites

- An OpenAI organization with permissions to manage Workload Identity Providers and service account mappings.
- Your 32-character Cloudflare account ID ( `<ACCOUNT_ID>`) and deployed Worker ID ( `<WORKER_ID>`).

Cloudflare assigns your Worker a permanent `<WORKER_ID>` the first time you deploy it, and OpenAI uses that ID to recognize your Worker. If you are creating a new Worker, deploy it once first, then refer to [Find your account ID and Worker ID](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#find-your-account-id-and-worker-id).

## 1. Configure Workload Identity Federation in OpenAI

1. In OpenAI Platform, go to [Organization Settings > Security > Workload Identity Provider ↗︎](https://platform.openai.com/settings/organization/security/workload-identity-provider) and create a Workload Identity Provider:
   - **Issuer URL:** `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated`
   - **Audience:** `https://api.openai.com/v1`
2. Create a service account mapping that matches your exact Worker `sub` ( `worker:<WORKER_ID>`) without a wildcard. To test the connection without running inference, restrict permissions to **List models** > **Read**.
3. In the provider list, copy the **Identity Provider ID**.
4. Open the provider and select **Edit mapping**. Copy the ID from the read-only **Service account** field. The mapping summary shows the service account name, not its ID. Use both IDs exactly as displayed, without changing their prefixes.

The OpenAI CLI (`openai`) does not yet expose workload identity commands. To automate setup from the command line, use the [OpenAI Administration API ↗︎](https://developers.openai.com/api/reference/administration/overview) with an [Organization Admin API key ↗︎](https://platform.openai.com/settings/organization/admin-keys) exported as `OPENAI_ADMIN_KEY`, along with an existing project (`<PROJECT_ID>`) and service account (`<SERVICE_ACCOUNT_ID>`). Because the Administration API requires a static admin key, prefer the OpenAI Platform UI for one-time setup, or revoke the admin key once provisioning completes.

1. Register Cloudflare's federated OIDC provider and copy the returned `id` as `<IDENTITY_PROVIDER_ID>`. Use the provider and service account IDs exactly as the API returns them, regardless of their prefixes:

   ```sh
   curl -X POST "https://api.openai.com/v1/organization/workload_identity_providers" \
     -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "cloudflare-workers",
       "type": "oidc",
       "issuer": "https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated",
       "audience": "https://api.openai.com/v1"
     }'
   ```

2. Create a federation rule that maps your exact Worker `sub` ( `worker:<WORKER_ID>`) and `execution` claim to your target project service account:

   ```sh
   curl -X POST "https://api.openai.com/v1/organization/workload_identity_providers/<IDENTITY_PROVIDER_ID>/federation_rules" \
     -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "openai-worker-prod",
       "project_id": "<PROJECT_ID>",
       "service_account_id": "<SERVICE_ACCOUNT_ID>",
       "attribute_matchers": {
         "sub": "worker:<WORKER_ID>",
         "execution": "deployed"
       }
     }'
   ```

   To narrow API access below the service account's default permissions, include `"permissions": { "type": "restricted", "scopes": [...] }` in the request body. For all request parameters, refer to the OpenAI [Create Platform workload identity provider ↗︎](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/workload_identity_providers/methods/create) and [Create Platform workload identity federation rule ↗︎](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/workload_identity_providers/subresources/federation_rules/methods/create) references.

## 2. Configure the binding

Add the OpenAI binding to [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/):

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "openai-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-16",
  	env: {
  		OPENAI: bindings.federatedCredential({
  			provider: "openai",
  			identityProviderId: "<IDENTITY_PROVIDER_ID>",
  			serviceAccountId: "<SERVICE_ACCOUNT_ID>",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "openai-worker",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-16",
  "federated_credentials": [
    {
      "binding": "OPENAI",
      "provider": "openai",
      "identity_provider_id": "<IDENTITY_PROVIDER_ID>",
      "service_account_id": "<SERVICE_ACCOUNT_ID>"
    }
  ]
}
```

```toml
name = "openai-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-16"

[[federated_credentials]]
binding = "OPENAI"
provider = "openai"
identity_provider_id = "<IDENTITY_PROVIDER_ID>"
service_account_id = "<SERVICE_ACCOUNT_ID>"
```

The following options configure an OpenAI federated credential binding:

| Wrangler key | `cloudflare.config.ts` | Required | Description |
| --- | --- | --- | --- |
| `binding` | Property key under `worker.env` | Yes | Name of the binding on `env`. |
| `provider` | `provider` | Yes | Must be `"openai"`. |
| `identity_provider_id` | `identityProviderId` | Yes | Exact ID from the OpenAI provider list or the provider creation response. |
| `service_account_id` | `serviceAccountId` | Yes | Exact service account ID from the provider mapping, not the mapping ID. |
| `audience` | `audience` | No | Defaults to `https://api.openai.com/v1`. Set only if your identity provider expects a different audience. |

Run [`cf workers types`](https://developers.cloudflare.com/cf/projects/#generate-types) or [`wrangler types`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#types) to generate TypeScript `Env` types for the binding.

Deploy your Worker:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy
```

Wrangler

npmyarnpnpm

```
npx wrangler deploy
```

```
yarn wrangler deploy
```

```
pnpm wrangler deploy
```

To test changes against a staging service account mapping without deploying to production, deploy a [Preview](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#previews).

## 3. Call OpenAI using the SDK or `fetch()`

To test the binding without a paid inference request, call `GET /v1/models`. A `200` response confirms that the mapping allows **List models** > **Read**. This permission alone does not allow inference.

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		return env.OPENAI.fetch("https://api.openai.com/v1/models");
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		return env.OPENAI.fetch("https://api.openai.com/v1/models");
	},
} satisfies ExportedHandler<Env>;
```

To run inference, grant the mapping permission to create responses and install the official OpenAI SDK:

npmyarnpnpmbun

```
npm i openai
```

```
yarn add openai
```

```
pnpm add openai
```

```
bun add openai
```

Pass a placeholder `apiKey` and delegate `fetch` to `env.OPENAI.fetch`. The binding strips the placeholder header and attaches the short-lived OAuth bearer token:

*src/index.jsjs*

```js
import OpenAI from "openai";

export default {
	async fetch(_request, env) {
		const client = new OpenAI({
			// Placeholder required by the SDK; stripped and replaced by the binding.
			apiKey: "binding",
			fetch: (url, init) => env.OPENAI.fetch(url, init),
		});

		const response = await client.responses.create({
			model: "gpt-4.1-mini",
			input: "Summarize Cloudflare Workers in one sentence.",
		});

		return Response.json({ id: response.id, outputText: response.output_text });
	},
};
```

*src/index.tsts*

```ts
import OpenAI from "openai";

export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		const client = new OpenAI({
			// Placeholder required by the SDK; stripped and replaced by the binding.
			apiKey: "binding",
			fetch: (url, init) => env.OPENAI.fetch(url, init),
		});

		const response = await client.responses.create({
			model: "gpt-4.1-mini",
			input: "Summarize Cloudflare Workers in one sentence.",
		});

		return Response.json({ id: response.id, outputText: response.output_text });
	},
} satisfies ExportedHandler<Env>;
```

<details>

<summary>

Call OpenAI with raw fetch()

</summary>

You can also call <code>https://api.openai.com</code> directly without installing the SDK:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		return env.OPENAI.fetch("https://api.openai.com/v1/responses", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				model: "gpt-4.1-mini",
				input: "Summarize Cloudflare Workers in one sentence.",
			}),
		});
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		return env.OPENAI.fetch("https://api.openai.com/v1/responses", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				model: "gpt-4.1-mini",
				input: "Summarize Cloudflare Workers in one sentence.",
			}),
		});
	},
} satisfies ExportedHandler<Env>;
```

</details>

Binding errors with the SDK

When the binding refuses a request, the OpenAI SDK throws an `APIConnectionError` with the binding error on `error.cause` (read the code from `error.cause.message`, for example `openai_exchange_denied: ...`). The SDK retries connection errors twice by default, although only `openai_unavailable` can succeed on a retry. Errors returned by the OpenAI API itself (such as `400` or `429`) surface as standard SDK API errors.

## Host rules and error codes

- **Allowed host:** `https://api.openai.com` only. The token exchange host ( `auth.openai.com`) is never reachable through the binding.
- **Blocked paths:** The Admin API ( `/v1/organization`) and endpoints that mint extractable client secrets: `/v1/realtime/client_secrets`, `/v1/realtime/sessions`, `/v1/realtime/transcription_sessions`, and `/v1/chatkit/sessions`.
- **Stripped headers:** Caller-supplied `Authorization`, `OpenAI-Organization`, and `OpenAI-Project` headers are removed. The service account determines the organization and project.

If you need access to blocked endpoints (such as realtime client-secret creation) or custom token exchange flows, isolate an [`oidc_tokens` binding](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) inside a [custom provider gateway](https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/) and register a **separate** Workload Identity Provider and service account mapping for the base account issuer (`https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>`). Keep any provider used by `federated_credentials` trusting only `/federated`.

### Error codes

Binding errors throw an `Error` whose message begins with a stable code:

| Error code | Cause and resolution |
| --- | --- |
| `openai_exchange_denied` | OpenAI rejected the token. Verify that the identity provider matches the issuer and audience and that exactly one enabled mapping for the service account matches the subject. |
| `openai_config_invalid` | OpenAI rejected the request — for example, because the identity provider or service account does not exist. |
| `openai_path_not_allowed` | The path is blocked by the binding or cannot be decoded unambiguously. |
| `openai_host_not_allowed` | The URL is not HTTPS, includes a port or userinfo, or does not target `api.openai.com`. |
| `openai_unavailable` | The token exchange returned a `5xx` or `429`, returned no usable token, or timed out after five seconds — or `api.openai.com` timed out after 60 minutes. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/federated-credentials/openai/#page","headline":"OpenAI","description":"Call the OpenAI API from Workers using a federated credential binding and the official SDK without storing long-lived API keys.","url":"https://developers.cloudflare.com/workers/configuration/federated-credentials/openai/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/federated-credentials/openai/og.png?v=a2214bdc3aeb8805","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
