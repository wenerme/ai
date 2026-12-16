---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Call Google Cloud and Google Workspace APIs from a Worker using a federated credential binding without storing service account JSON keys.
title: Google Cloud
image: https://developers.cloudflare.com/workers/configuration/federated-credentials/google-cloud/og.png?v=958a0b76bbe943d9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Google Cloud

Connect a Worker to Google Cloud APIs or Google Workspace APIs without creating or storing service account JSON keys. Cloudflare exchanges a short-lived OpenID Connect (OIDC) token at Google Security Token Service (STS) and attaches `Authorization: Bearer <token>` outside your Worker.

This guide starts with **direct access**, the simplest setup. If you have high traffic and want one-hour cached tokens, need a service account principal, or call Google Workspace APIs, refer to [Service account impersonation and Google Workspace](#service-account-impersonation-and-google-workspace).

## Prerequisites

- Your 32-character Cloudflare account ID ( `<ACCOUNT_ID>`) and deployed Worker ID ( `<WORKER_ID>`). Cloudflare assigns `<WORKER_ID>` the first time you deploy a Worker; if you are creating a new Worker, deploy it once first, then refer to [Find your account ID and Worker ID](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#find-your-account-id-and-worker-id).
- Your Google Cloud project ID ( `<PROJECT_ID>`) and **numeric project number** ( `<PROJECT_NUMBER>`):

  ```sh
  gcloud projects describe <PROJECT_ID> --format='value(projectNumber)'
  ```

- Required Google Cloud APIs turned on in your project (include `iamcredentials.googleapis.com` if you plan to use service account impersonation or Google Workspace delegation):

  ```sh
  gcloud services enable iam.googleapis.com sts.googleapis.com iamcredentials.googleapis.com --project=<PROJECT_ID>
  ```

## 1. Configure Workload Identity Federation in Google Cloud

1. Create a Workload Identity Pool in your Google Cloud project — either in the Google Cloud console (**IAM & Admin** > **Workload Identity Federation**) or with `gcloud`:

   ```sh
   gcloud iam workload-identity-pools create "workers" \
     --project="<PROJECT_ID>" \
     --location="global" \
     --display-name="Cloudflare Workers"
   ```

2. Add the Cloudflare federated OIDC provider to the pool, leaving the allowed audience on the default ( `https://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/<POOL_ID>/providers/<PROVIDER_ID>`):

   ```sh
   gcloud iam workload-identity-pools providers create-oidc "cloudflare" \
     --project="<PROJECT_ID>" \
     --location="global" \
     --workload-identity-pool="workers" \
     --display-name="Cloudflare Workers Federated" \
     --issuer-uri="https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated" \
     --attribute-mapping="google.subject=assertion.sub" \
     --attribute-condition="assertion.sub == 'worker:<WORKER_ID>' && assertion.execution == 'deployed'"
   ```

   Keep the `/federated` issuer URI so only `federated_credentials` bindings can exchange tokens against this pool. If multiple Workers share one provider, keep `--attribute-condition="assertion.execution == 'deployed'"` on the provider and grant per-Worker access through IAM bindings.
3. Grant IAM roles to your Worker's federated principal ( `principal://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/workers/subject/worker:<WORKER_ID>`). For the BigQuery query example on this page, grant `roles/bigquery.jobUser` on the project and scope `roles/bigquery.dataViewer` to the `orders.events` table:

   ```sh
   gcloud projects add-iam-policy-binding "<PROJECT_ID>" \
     --member="principal://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/workers/subject/worker:<WORKER_ID>" \
     --role="roles/bigquery.jobUser"

   bq add-iam-policy-binding \
     --member="principal://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/workers/subject/worker:<WORKER_ID>" \
     --role="roles/bigquery.dataViewer" \
     "<PROJECT_ID>:orders.events"
   ```

## 2. Configure the binding

Add the Google Cloud binding to [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/):

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "analytics-worker",
	entrypoint,
	// Set this to today's date
	compatibilityDate: "2026-12-16",
	env: {
		ANALYTICS_GCP: bindings.federatedCredential({
			provider: "gcp",
			workloadIdentityProvider:
				"projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
		}),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "analytics-worker",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-16",
  "federated_credentials": [
    {
      "binding": "ANALYTICS_GCP",
      "provider": "gcp",
      "workload_identity_provider": "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare"
    }
  ]
}
```

```toml
name = "analytics-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-16"

[[federated_credentials]]
binding = "ANALYTICS_GCP"
provider = "gcp"
workload_identity_provider = "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare"
```

The following options configure a Google Cloud federated credential binding:

| Wrangler key | `cloudflare.config.ts` | Required | Description |
| --- | --- | --- | --- |
| `binding` | Property key under `worker.env` | Yes | Name of the binding on `env`. |
| `provider` | `provider` | Yes | Must be `"gcp"`. |
| `workload_identity_provider` | `workloadIdentityProvider` | Yes | Full provider resource name using the numeric project number: `projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/<POOL_ID>/providers/<PROVIDER_ID>`. Pool and provider IDs must be 4 to 32 characters of `[a-z0-9-]` and cannot start with `gcp-`. |
| `service_account` | `serviceAccount` | Optional (required with `subject` or `target_url`) | Service account email (`*.gserviceaccount.com`) for impersonation or Google Workspace delegation. |
| `scopes` | `scopes` | Optional (required with `subject`) | Array of 1 to 20 OAuth scopes under `https://www.googleapis.com/auth/`. For access tokens, defaults to `["https://www.googleapis.com/auth/cloud-platform"]`. Omit with `target_url`. |
| `subject` | `subject` | No | Google Workspace user email for keyless domain-wide delegation. |
| `target_url` | `targetUrl` | No | The HTTPS origin of a private Cloud Run service, not a tag URL. Requires `service_account`; cannot be combined with `scopes` or `subject`. Refer to [Call a private Cloud Run service](#call-a-private-cloud-run-service). |
| `audience` | `audience` | No | Overrides the JWT `aud` claim. Defaults to `https://iam.googleapis.com/<workload_identity_provider>`. |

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

To test changes against a staging pool or IAM grant without deploying to production, deploy a [Preview](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#previews).

## 3. Call Google Cloud APIs

Call any allowed `*.googleapis.com` REST endpoint through `env.<BINDING>.fetch()`. The binding attaches the `Authorization: Bearer` header automatically:

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		const response = await env.ANALYTICS_GCP.fetch(
			"https://bigquery.googleapis.com/bigquery/v2/projects/my-project/queries",
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: "SELECT COUNT(*) AS total FROM `my-project.orders.events`",
					useLegacySql: false,
				}),
			},
		);

		return new Response(response.body, {
			status: response.status,
			headers: { "Content-Type": "application/json" },
		});
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		const response = await env.ANALYTICS_GCP.fetch(
			"https://bigquery.googleapis.com/bigquery/v2/projects/my-project/queries",
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: "SELECT COUNT(*) AS total FROM `my-project.orders.events`",
					useLegacySql: false,
				}),
			},
		);

		return new Response(response.body, {
			status: response.status,
			headers: { "Content-Type": "application/json" },
		});
	},
} satisfies ExportedHandler<Env>;
```

## Service account impersonation and Google Workspace

Direct access caches STS tokens for about three minutes (five-minute lifetime). Use one of the following modes if you need longer-lived cached tokens, a service account principal, or Google Workspace user delegation.

### Service account impersonation

Add `service_account` (`serviceAccount` in `cloudflare.config.ts`) for high-traffic Workers (one-hour tokens cached for 55 minutes, reducing STS exchange volume) or Google Cloud APIs that require a service account principal:

1. Grant `roles/iam.workloadIdentityUser` on the target service account to your Worker's federated principal, and ensure the service account has the IAM roles required for its API calls:

   ```sh
   gcloud iam service-accounts add-iam-policy-binding "<SERVICE_ACCOUNT_EMAIL>" \
     --project="<PROJECT_ID>" \
     --role="roles/iam.workloadIdentityUser" \
     --member="principal://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/workers/subject/worker:<WORKER_ID>"
   ```

2. Add `service_account` (and optionally narrow `scopes`) to your binding configuration:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "analytics-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		env: {
   			ANALYTICS_GCP: bindings.federatedCredential({
   				provider: "gcp",
   				workloadIdentityProvider:
   					"projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
   				serviceAccount: "analytics@my-project.iam.gserviceaccount.com",
   				scopes: ["https://www.googleapis.com/auth/bigquery"],
   			}),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "federated_credentials": [
       {
         "binding": "ANALYTICS_GCP",
         "provider": "gcp",
         "workload_identity_provider": "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
         "service_account": "analytics@my-project.iam.gserviceaccount.com",
         "scopes": [
           "https://www.googleapis.com/auth/bigquery"
         ]
       }
     ]
   }
   ```

   ```toml
   [[federated_credentials]]
   binding = "ANALYTICS_GCP"
   provider = "gcp"
   workload_identity_provider = "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare"
   service_account = "analytics@my-project.iam.gserviceaccount.com"
   scopes = ["https://www.googleapis.com/auth/bigquery"]
   ```

<details>

<summary>

Google Workspace (keyless domain-wide delegation)

</summary>

To call Google Workspace APIs (such as Admin Directory or Gmail) on behalf of a Workspace user without a private key file, set <code>service_account</code>, <code>subject</code>, and explicit <code>scopes</code>. Cloudflare calls IAM Credentials <code>signJwt</code> and exchanges the signed assertion at <code>https://oauth2.googleapis.com/token</code> for a one-hour token (cached for 55 minutes).

1. Grant <code>roles/iam.serviceAccountTokenCreator</code> on the target service account to your Worker's federated principal:

   ```sh
   gcloud iam service-accounts add-iam-policy-binding "<SERVICE_ACCOUNT_EMAIL>" \
     --project="<PROJECT_ID>" \
     --role="roles/iam.serviceAccountTokenCreator" \
     --member="principal://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/workers/subject/worker:<WORKER_ID>"
   ```

2. Copy the OAuth 2 **Unique ID** (Client ID) for the service account from the Google Cloud console (**IAM &amp; Admin** &gt; **Service Accounts** &gt; select the service account &gt; **Details** &gt; **Unique ID**) or with <code>gcloud</code>:

   ```sh
   gcloud iam service-accounts describe "<SERVICE_ACCOUNT_EMAIL>" \
     --project="<PROJECT_ID>" \
     --format='value(oauth2ClientId)'
   ```

3. In the <a href="https://admin.google.com/">Google Workspace Admin Console ↗︎</a>, go to **Security** &gt; **Access and data control** &gt; **API controls** &gt; **Domain-wide delegation** and select **Add new**. Enter the Client ID and the exact comma-separated OAuth scopes that match <code>scopes</code> in your binding configuration, and confirm that <code>subject</code> is an active Workspace user with access to those APIs.
4. Configure <code>service_account</code>, <code>subject</code>, and <code>scopes</code> on the binding:

   The following content appears twice: first for the Cloudflare CLI (<code>cf</code>), then for Wrangler. Use <code>cf</code> for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "workspace-directory-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		env: {
   			WORKSPACE_ADMIN: bindings.federatedCredential({
   				provider: "gcp",
   				workloadIdentityProvider:
   					"projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
   				serviceAccount: "directory-bot@my-project.iam.gserviceaccount.com",
   				subject: "admin@example.com",
   				scopes: ["https://www.googleapis.com/auth/admin.directory.user.readonly"],
   			}),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "federated_credentials": [
       {
         "binding": "WORKSPACE_ADMIN",
         "provider": "gcp",
         "workload_identity_provider": "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
         "service_account": "directory-bot@my-project.iam.gserviceaccount.com",
         "subject": "admin@example.com",
         "scopes": [
           "https://www.googleapis.com/auth/admin.directory.user.readonly"
         ]
       }
     ]
   }
   ```

   ```toml
   [[federated_credentials]]
   binding = "WORKSPACE_ADMIN"
   provider = "gcp"
   workload_identity_provider = "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare"
   service_account = "directory-bot@my-project.iam.gserviceaccount.com"
   subject = "admin@example.com"
   scopes = ["https://www.googleapis.com/auth/admin.directory.user.readonly"]
   ```

</details>

## Call a private Cloud Run service

A private Cloud Run service accepts only an ID token whose audience is the service's URL, not the access tokens the binding sends to Google APIs. Set `target_url` (`targetUrl` in `cloudflare.config.ts`) to the service's URL, and the binding sends the service account's ID token for that service instead. The binding then sends requests only to that origin. The default OAuth scopes for access tokens do not apply to ID tokens.

1. Grant `roles/iam.workloadIdentityUser` on the service account to your Worker's federated principal, as for [service account impersonation](#service-account-impersonation):

   ```sh
   gcloud iam service-accounts add-iam-policy-binding "<SERVICE_ACCOUNT_EMAIL>" \
     --project="<PROJECT_ID>" \
     --role="roles/iam.workloadIdentityUser" \
     --member="principal://iam.googleapis.com/projects/<PROJECT_NUMBER>/locations/global/workloadIdentityPools/workers/subject/worker:<WORKER_ID>"
   ```

2. Allow the service account to invoke the service:

   ```sh
   gcloud run services add-iam-policy-binding "<SERVICE>" \
     --project="<PROJECT_ID>" \
     --region="<REGION>" \
     --role="roles/run.invoker" \
     --member="serviceAccount:<SERVICE_ACCOUNT_EMAIL>"
   ```

3. Set `service_account` and `target_url` on the binding. `target_url` cannot be combined with `scopes` or `subject`:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "orders-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		env: {
   			ORDERS_API: bindings.federatedCredential({
   				provider: "gcp",
   				workloadIdentityProvider:
   					"projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
   				serviceAccount: "orders-caller@my-project.iam.gserviceaccount.com",
   				targetUrl: "https://orders-123456789012.us-central1.run.app",
   			}),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "federated_credentials": [
       {
         "binding": "ORDERS_API",
         "provider": "gcp",
         "workload_identity_provider": "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare",
         "service_account": "orders-caller@my-project.iam.gserviceaccount.com",
         "target_url": "https://orders-123456789012.us-central1.run.app"
       }
     ]
   }
   ```

   ```toml
   [[federated_credentials]]
   binding = "ORDERS_API"
   provider = "gcp"
   workload_identity_provider = "projects/123456789012/locations/global/workloadIdentityPools/workers/providers/cloudflare"
   service_account = "orders-caller@my-project.iam.gserviceaccount.com"
   target_url = "https://orders-123456789012.us-central1.run.app"
   ```

4. Call the service at the URL you configured:

   ```ts
   const response = await env.ORDERS_API.fetch(
   	"https://orders-123456789012.us-central1.run.app/orders/42",
   );
   ```

- **The URL:** use a service URL that `gcloud run services describe` prints, either `https://<SERVICE>-<PROJECT_NUMBER>.<REGION>.run.app` or `https://<SERVICE>-<HASH>-<REGION_CODE>.a.run.app`, with no path, port, query, fragment, or trailing slash. A service answers at both forms, but the binding sends only to the one you configure.
- **Not supported:** tag URLs ( `https://<TAG>---<SERVICE>-...`), custom domains, and custom audiences. For those, use an [`oidc_tokens` binding](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) in a [custom provider gateway](https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/).
- **Headers:** the binding sends the ID token in `X-Serverless-Authorization`, which Cloud Run checks instead of `Authorization`, and drops any `X-Serverless-Authorization` header your code sets. Your own `Authorization` header, other headers, and query parameters reach the service unchanged, so the service can still run its own authentication.
- **Isolation:** the token's audience is that one service URL, so the service cannot use it with Google APIs or other Cloud Run services, and Cloud Run removes the token's signature before the request reaches your container. Do not add this service's URL as a custom audience on another service: that service would then accept these tokens.
- **Permissions:** if the service account lacks `roles/run.invoker` on the service, Cloud Run responds with `403`, which the binding returns as a `Response`.
- **Caching and `401` responses:** ID tokens last one hour and are cached for 55 minutes. If the service responds with `401`, the binding gets a new token for the next request, at most once a minute.

## Host rules and error codes

- **Allowed hosts:** HTTPS URLs matching `*.googleapis.com`, excluding hosts containing `sts`, `iamcredentials`, or `oauth2` labels (including regional prefixes such as `sts-*` or `iamcredentials-*`) so Worker code cannot mint or extract raw Google tokens. With `target_url`, only that Cloud Run service's host.
- **Caching:** Tokens stay in isolated Cloudflare runtime memory and refresh when one third of their lifetime remains, capped at five minutes (about 3 minutes 20 seconds for direct access; 55 minutes for impersonation, delegation, and Cloud Run).

<details>

<summary>

Stripped headers and query parameters

</summary>

Before sending a request to a Google API, the binding strips caller-supplied <code>Authorization</code>, <code>X-Goog-Api-Key</code>, <code>X-Goog-Iam-Authority-Selector</code>, <code>X-Goog-Iam-Authorization-Token</code>, and credential query parameters (<code>access_token</code>, <code>key</code>, <code>oauth_token</code>, <code>signature</code>, <code>googleaccessid</code>, <code>x-goog-*</code>). URLs with custom ports or userinfo are rejected. With <code>target_url</code>, the binding strips only <code>X-Serverless-Authorization</code>.

</details>

If you need to call a host outside `*.googleapis.com` (such as a Cloud Run custom domain or tag URL) or generate signed URLs via `iamcredentials.googleapis.com`, use an [`oidc_tokens` binding](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) inside a [custom provider gateway](https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/) with a **separate** Workload Identity Pool provider and service account trusting the base account issuer (`https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>`). Keep any provider used by `federated_credentials` trusting only `/federated`.

### Error codes

Binding errors throw an `Error` whose message begins with a stable code (refer to [Handle errors](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#handle-errors) for a `try`/`catch` pattern):

| Error code | Cause and resolution |
| --- | --- |
| `gcp_identity_provider_invalid` | The configured `workload_identity_provider` does not exist or is disabled. |
| `gcp_exchange_denied` | Google STS rejected the OIDC token exchange. Check the error message for the exact `iss`, `aud`, and `sub` claims to match in your Workload Identity Pool provider and attribute condition. |
| `gcp_impersonation_denied` | IAM Credentials rejected `generateAccessToken`, `generateIdToken`, or `signJwt`. Grant `roles/iam.workloadIdentityUser` (impersonation or Cloud Run) or `roles/iam.serviceAccountTokenCreator` (delegation) to the federated principal shown in the error, and allow a few minutes for new IAM grants to propagate. |
| `gcp_delegation_denied` | Google OAuth2 rejected the JWT-bearer grant. Confirm `subject` is an active Workspace user and that a Workspace administrator authorized the service account client ID for the configured `scopes`. |
| `gcp_unavailable` | Google STS, IAM Credentials, or OAuth2 returned a `5xx` or `429`, returned no token, or timed out after five seconds — or the target API timed out after 60 minutes. A `5xx` or `429` from the target API itself is returned as a `Response`. |
| `gcp_host_not_allowed` | The request URL is not HTTPS, includes a port or userinfo, targets a non-`googleapis.com` host, or targets a blocked credential service (`sts`, `iamcredentials`, `oauth2`). With `target_url`, any host other than that service's. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/federated-credentials/google-cloud/#page","headline":"Google Cloud","description":"Call Google Cloud and Google Workspace APIs from a Worker using a federated credential binding without storing service account JSON keys.","url":"https://developers.cloudflare.com/workers/configuration/federated-credentials/google-cloud/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/federated-credentials/google-cloud/og.png?v=958a0b76bbe943d9","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
