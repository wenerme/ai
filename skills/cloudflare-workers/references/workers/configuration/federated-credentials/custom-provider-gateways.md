---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Isolate oidc_tokens inside a dedicated gateway Worker behind Service bindings or Workers RPC for Azure and custom OIDC providers.
title: Custom provider gateways
image: https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/og.png?v=5bb6f255ce282ea4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Custom provider gateways

When multiple Workers need access to a provider without a built-in [`federated_credentials`](https://developers.cloudflare.com/workers/configuration/federated-credentials/) adapter — such as Microsoft Azure, HashiCorp Vault, or an internal partner API — avoid adding [`oidc_tokens`](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) bindings to every application Worker.

Instead, put `oidc_tokens` inside one dedicated **gateway Worker** (`workers_dev = false`) and call it over a [Service binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/). Application Workers get the same isolation boundary as `federated_credentials`: they never see OpenID Connect (OIDC) JSON Web Tokens (JWTs) or exchanged provider access tokens.

```
flowchart LR
    accTitle: Custom provider gateway Worker architecture
    accDescr: An application Worker without an oidc_tokens binding calls a trusted gateway Worker over a Service binding. The gateway Worker calls getToken, exchanges the JWT at the provider token endpoint, caches the access token, and sends the authorized request to the provider API.

    subgraph APP["Application Worker (no tokens)"]
        A["env.GATEWAY.call() / fetch()"]
    end

    subgraph GW_BOX["Gateway Worker (workers_dev = false)"]
        GW["Calls getToken(), exchanges and<br/>caches token, enforces RPC or host rules"]
    end

    subgraph PARTNER["Custom provider"]
        Token["Token endpoint"]
        API["Provider API"]
    end

    A -->|"1. Service binding"| GW
    GW -->|"2. OIDC JWT (on cache miss)"| Token
    Token -->|"3. Short-lived access token"| GW
    GW -->|"4. Authorized HTTPS request"| API
    API -->|"5. Response"| GW

```

This pattern gives you four benefits:

- **No token exposure to callers:** Application Workers never hold the OIDC JWT or provider access token.
- **Least-privilege surface:** The gateway exposes only validated [Workers RPC](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/) methods or an explicit HTTPS host allowlist.
- **No public attack surface:** Setting `workers_dev = false` ( `workersDev: false`) and omitting public routes ensures only Workers on your account with an explicit Service binding can reach the gateway.
- **Centralized auth and caching:** One team maintains the OIDC trust policy, token exchange, and error handling.

## Option 1: Workers RPC gateway (custom API)

Use a named `WorkerEntrypoint` when callers should invoke specific domain operations rather than arbitrary HTTP requests. This example uses two Worker projects in sibling directories, `gateway/` and `team-app/`.

1. In `gateway/`, configure the gateway Worker with `workers_dev = false` ( `workersDev: false`) and the `oidc_tokens` binding:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "custom-provider-gateway",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		workersDev: false,
   		env: {
   			PARTNER_TOKEN: bindings.oidcToken({
   				audience: "https://api.partner.example.com",
   			}),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "$schema": "./node_modules/wrangler/config-schema.json",
     "name": "custom-provider-gateway",
     "main": "src/index.ts",
     // Set this to today's date
     "compatibility_date": "2026-12-16",
     "workers_dev": false,
     "oidc_tokens": [
       {
         "binding": "PARTNER_TOKEN",
         "audience": "https://api.partner.example.com"
       }
     ]
   }
   ```

   ```toml
   name = "custom-provider-gateway"
   main = "src/index.ts"
   # Set this to today's date
   compatibility_date = "2026-12-16"
   workers_dev = false

   [[oidc_tokens]]
   binding = "PARTNER_TOKEN"
   audience = "https://api.partner.example.com"
   ```

2. Implement `PartnerGateway` to exchange `getToken()`, cache the short-lived provider access token in memory with a refresh margin, and validate arguments before calling the upstream API:

   *gateway/src/index.jsjs*



   ```js
   import { WorkerEntrypoint } from "cloudflare:workers";

   let cached;

   async function getAccessToken(env) {
   	const now = Date.now();
   	if (cached && now < cached.refreshAt) {
   		return cached.token;
   	}

   	const assertion = await env.PARTNER_TOKEN.getToken();
   	const response = await fetch("https://auth.partner.example.com/oauth/token", {
   		method: "POST",
   		headers: { "Content-Type": "application/x-www-form-urlencoded" },
   		body: new URLSearchParams({
   			grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
   			subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
   			subject_token: assertion,
   		}),
   		redirect: "manual",
   	});

   	if (!response.ok) {
   		cached = undefined;
   		throw new Error(`Partner token exchange failed (${response.status})`);
   	}

   	const data = await response.json();

   	if (
   		typeof data.access_token !== "string" ||
   		!data.access_token ||
   		typeof data.expires_in !== "number" ||
   		!Number.isFinite(data.expires_in) ||
   		data.expires_in <= 0
   	) {
   		cached = undefined;
   		throw new Error("Invalid token exchange response");
   	}

   	const lifetimeMs = data.expires_in * 1000;
   	const refreshMarginMs = Math.min(5 * 60_000, lifetimeMs / 3);
   	cached = {
   		token: data.access_token,
   		fetchedAt: now,
   		refreshAt: now + lifetimeMs - refreshMarginMs,
   	};
   	return cached.token;
   }

   export class PartnerGateway extends WorkerEntrypoint {
   	async listRecords(prefix) {
   		if (!/^[a-z0-9/_-]{1,128}$/i.test(prefix)) {
   			throw new Error("Invalid prefix");
   		}

   		const token = await getAccessToken(this.env);
   		const url = new URL("https://api.partner.example.com/v1/records");
   		url.searchParams.set("prefix", prefix);

   		const response = await fetch(url, {
   			headers: { Authorization: `Bearer ${token}` },
   			redirect: "manual",
   		});

   		if (
   			response.status === 401 &&
   			cached &&
   			Date.now() - cached.fetchedAt >= 60_000
   		) {
   			cached = undefined;
   		}

   		if (!response.ok) {
   			throw new Error(`Partner API error (${response.status})`);
   		}

   		return await response.json();
   	}
   }

   export default {
   	fetch() {
   		return new Response("Use the PartnerGateway RPC entrypoint", {
   			status: 400,
   		});
   	},
   };
   ```

   *gateway/src/index.tsts*



   ```ts
   import { WorkerEntrypoint } from "cloudflare:workers";

   interface GatewayEnv {
   	PARTNER_TOKEN: OidcTokenBinding;
   }

   interface CachedToken {
   	token: string;
   	fetchedAt: number;
   	refreshAt: number;
   }

   let cached: CachedToken | undefined;

   async function getAccessToken(env: GatewayEnv): Promise<string> {
   	const now = Date.now();
   	if (cached && now < cached.refreshAt) {
   		return cached.token;
   	}

   	const assertion = await env.PARTNER_TOKEN.getToken();
   	const response = await fetch("https://auth.partner.example.com/oauth/token", {
   		method: "POST",
   		headers: { "Content-Type": "application/x-www-form-urlencoded" },
   		body: new URLSearchParams({
   			grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
   			subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
   			subject_token: assertion,
   		}),
   		redirect: "manual",
   	});

   	if (!response.ok) {
   		cached = undefined;
   		throw new Error(`Partner token exchange failed (${response.status})`);
   	}

   	const data = (await response.json()) as {
   		access_token?: unknown;
   		expires_in?: unknown;
   	};
   	if (
   		typeof data.access_token !== "string" ||
   		!data.access_token ||
   		typeof data.expires_in !== "number" ||
   		!Number.isFinite(data.expires_in) ||
   		data.expires_in <= 0
   	) {
   		cached = undefined;
   		throw new Error("Invalid token exchange response");
   	}

   	const lifetimeMs = data.expires_in * 1000;
   	const refreshMarginMs = Math.min(5 * 60_000, lifetimeMs / 3);
   	cached = {
   		token: data.access_token,
   		fetchedAt: now,
   		refreshAt: now + lifetimeMs - refreshMarginMs,
   	};
   	return cached.token;
   }

   export class PartnerGateway extends WorkerEntrypoint<GatewayEnv> {
   	async listRecords(prefix: string): Promise<{ records: string[] }> {
   		if (!/^[a-z0-9/_-]{1,128}$/i.test(prefix)) {
   			throw new Error("Invalid prefix");
   		}

   		const token = await getAccessToken(this.env);
   		const url = new URL("https://api.partner.example.com/v1/records");
   		url.searchParams.set("prefix", prefix);

   		const response = await fetch(url, {
   			headers: { Authorization: `Bearer ${token}` },
   			redirect: "manual",
   		});

   		if (
   			response.status === 401 &&
   			cached &&
   			Date.now() - cached.fetchedAt >= 60_000
   		) {
   			cached = undefined;
   		}

   		if (!response.ok) {
   			throw new Error(`Partner API error (${response.status})`);
   		}

   		return (await response.json()) as { records: string[] };
   	}
   }

   export default {
   	fetch(): Response {
   		return new Response("Use the PartnerGateway RPC entrypoint", {
   			status: 400,
   		});
   	},
   };
   ```

3. In `team-app/`, bind the application Worker to `PartnerGateway`. Only the gateway needs `oidc_tokens`. In `cloudflare.config.ts`, [import the gateway definition](https://developers.cloudflare.com/cf/projects/cloudflare-config/#type-cross-worker-bindings) to infer its RPC methods. A Worker name alone gives you a generic `Fetcher` without `listRecords()`.

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import gateway from "../gateway/cloudflare.config.ts";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "team-app",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		env: {
   			PARTNER_API: bindings.worker({
   				worker: gateway.worker,
   				exportName: "PartnerGateway",
   			}),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "$schema": "./node_modules/wrangler/config-schema.json",
     "name": "team-app",
     "main": "src/index.ts",
     // Set this to today's date
     "compatibility_date": "2026-12-16",
     "services": [
       {
         "binding": "PARTNER_API",
         "service": "custom-provider-gateway",
         "entrypoint": "PartnerGateway"
       }
     ]
   }
   ```

   ```toml
   name = "team-app"
   main = "src/index.ts"
   # Set this to today's date
   compatibility_date = "2026-12-16"

   [[services]]
   binding = "PARTNER_API"
   service = "custom-provider-gateway"
   entrypoint = "PartnerGateway"
   ```

4. Generate types in `team-app/`. The [Cloudflare CLI ( `cf`)](https://developers.cloudflare.com/cf/get-started/) follows the configuration import. With Wrangler, pass the caller configuration first and the gateway configuration second. The example uses `wrangler.toml` in both projects. If you use `wrangler.jsonc`, adjust both paths.

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf workers types
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler types -c wrangler.toml -c ../gateway/wrangler.toml
   ```

   ```
   yarn wrangler types -c wrangler.toml -c ../gateway/wrangler.toml
   ```

   ```
   pnpm wrangler types -c wrangler.toml -c ../gateway/wrangler.toml
   ```

5. Call the typed RPC method from the application Worker:

   *team-app/src/index.jsjs*



   ```js
   export default {
   	async fetch(request, env) {
   		const prefix = new URL(request.url).searchParams.get("prefix") ?? "orders/";
   		const result = await env.PARTNER_API.listRecords(prefix);
   		return Response.json(result);
   	},
   };
   ```

   *team-app/src/index.tsts*



   ```ts
   export default {
   	async fetch(request: Request, env: Env): Promise<Response> {
   		const prefix = new URL(request.url).searchParams.get("prefix") ?? "orders/";
   		const result = await env.PARTNER_API.listRecords(prefix);
   		return Response.json(result);
   	},
   } satisfies ExportedHandler<Env>;
   ```

## Option 2: Host-allowlisted `fetch()` gateway (Azure Blob Storage)

To build a reusable `fetch()` binding for a provider without a built-in `federated_credentials` adapter — such as Azure Blob Storage — isolate `oidc_tokens` inside a gateway Worker that validates the target host, exchanges the JWT at Microsoft Entra ID, and streams the authenticated request.

Because Microsoft Entra ID federated identity credentials require `RS256` signatures and the audience `api://AzureADTokenExchange`, set `alg = "RS256"` on the gateway binding.

1. Configure the Azure gateway Worker with `workers_dev = false` ( `workersDev: false`), the `RS256` OIDC token binding, and your non-secret Entra and storage identifiers:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "azure-storage-gateway",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		workersDev: false,
   		env: {
   			AZURE_OIDC: bindings.oidcToken({
   				audience: "api://AzureADTokenExchange",
   				alg: "RS256",
   			}),
   			AZURE_TENANT_ID: bindings.text("<AZURE_TENANT_ID>"),
   			AZURE_CLIENT_ID: bindings.text("<AZURE_CLIENT_ID>"),
   			STORAGE_ACCOUNT: bindings.text("<STORAGE_ACCOUNT>"),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "$schema": "./node_modules/wrangler/config-schema.json",
     "name": "azure-storage-gateway",
     "main": "src/index.ts",
     // Set this to today's date
     "compatibility_date": "2026-12-16",
     "workers_dev": false,
     "oidc_tokens": [
       {
         "binding": "AZURE_OIDC",
         "audience": "api://AzureADTokenExchange",
         "alg": "RS256"
       }
     ],
     "vars": {
       "AZURE_TENANT_ID": "<AZURE_TENANT_ID>",
       "AZURE_CLIENT_ID": "<AZURE_CLIENT_ID>",
       "STORAGE_ACCOUNT": "<STORAGE_ACCOUNT>"
     }
   }
   ```

   ```toml
   name = "azure-storage-gateway"
   main = "src/index.ts"
   # Set this to today's date
   compatibility_date = "2026-12-16"
   workers_dev = false

   [[oidc_tokens]]
   binding = "AZURE_OIDC"
   audience = "api://AzureADTokenExchange"
   alg = "RS256"

   [vars]
   AZURE_TENANT_ID = "<AZURE_TENANT_ID>"
   AZURE_CLIENT_ID = "<AZURE_CLIENT_ID>"
   STORAGE_ACCOUNT = "<STORAGE_ACCOUNT>"
   ```

   Deploy the gateway Worker, then add a federated identity credential on your Microsoft Entra app registration with the printed issuer ( `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>`), subject ( `worker:<WORKER_ID>`), and audience ( `api://AzureADTokenExchange`).
2. Implement the gateway `fetch()` handler to allow only your storage account host, replace any caller `Authorization` header with the Entra access token, and block redirects:

   *azure-gateway/src/index.jsjs*



   ```js
   let cached;

   async function getAzureToken(env) {
   	const now = Date.now();
   	if (cached && now < cached.refreshAt) {
   		return cached.token;
   	}

   	const assertion = await env.AZURE_OIDC.getToken();
   	const response = await fetch(
   		`https://login.microsoftonline.com/${env.AZURE_TENANT_ID}/oauth2/v2.0/token`,
   		{
   			method: "POST",
   			headers: { "Content-Type": "application/x-www-form-urlencoded" },
   			body: new URLSearchParams({
   				grant_type: "client_credentials",
   				client_id: env.AZURE_CLIENT_ID,
   				client_assertion_type:
   					"urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
   				client_assertion: assertion,
   				scope: "https://storage.azure.com/.default",
   			}),
   			redirect: "manual",
   		},
   	);

   	if (!response.ok) {
   		cached = undefined;
   		throw new Error(`Entra token exchange failed (${response.status})`);
   	}

   	const data = await response.json();

   	if (
   		typeof data.access_token !== "string" ||
   		!data.access_token ||
   		typeof data.expires_in !== "number" ||
   		!Number.isFinite(data.expires_in) ||
   		data.expires_in <= 0
   	) {
   		cached = undefined;
   		throw new Error("Invalid Entra token response");
   	}

   	const lifetimeMs = data.expires_in * 1000;
   	const refreshMarginMs = Math.min(5 * 60_000, lifetimeMs / 3);
   	cached = {
   		token: data.access_token,
   		fetchedAt: now,
   		refreshAt: now + lifetimeMs - refreshMarginMs,
   	};
   	return cached.token;
   }

   export default {
   	async fetch(request, env) {
   		const url = new URL(request.url);
   		const allowedHost = `${env.STORAGE_ACCOUNT}.blob.core.windows.net`;

   		if (
   			url.protocol !== "https:" ||
   			url.hostname !== allowedHost ||
   			url.port !== "" ||
   			url.username !== "" ||
   			url.password !== ""
   		) {
   			return new Response("Host not allowed", { status: 403 });
   		}

   		const token = await getAzureToken(env);
   		const headers = new Headers(request.headers);
   		headers.set("Authorization", `Bearer ${token}`);
   		if (!headers.has("x-ms-version")) {
   			headers.set("x-ms-version", "2023-11-03");
   		}

   		const response = await fetch(url, {
   			method: request.method,
   			headers,
   			body:
   				request.method === "GET" || request.method === "HEAD"
   					? undefined
   					: request.body,
   			redirect: "manual",
   		});

   		if (
   			response.status === 401 &&
   			cached &&
   			Date.now() - cached.fetchedAt >= 60_000
   		) {
   			cached = undefined;
   		}

   		return response;
   	},
   };
   ```

   *azure-gateway/src/index.tsts*



   ```ts
   interface CachedToken {
   	token: string;
   	fetchedAt: number;
   	refreshAt: number;
   }

   let cached: CachedToken | undefined;

   async function getAzureToken(env: Env): Promise<string> {
   	const now = Date.now();
   	if (cached && now < cached.refreshAt) {
   		return cached.token;
   	}

   	const assertion = await env.AZURE_OIDC.getToken();
   	const response = await fetch(
   		`https://login.microsoftonline.com/${env.AZURE_TENANT_ID}/oauth2/v2.0/token`,
   		{
   			method: "POST",
   			headers: { "Content-Type": "application/x-www-form-urlencoded" },
   			body: new URLSearchParams({
   				grant_type: "client_credentials",
   				client_id: env.AZURE_CLIENT_ID,
   				client_assertion_type:
   					"urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
   				client_assertion: assertion,
   				scope: "https://storage.azure.com/.default",
   			}),
   			redirect: "manual",
   		},
   	);

   	if (!response.ok) {
   		cached = undefined;
   		throw new Error(`Entra token exchange failed (${response.status})`);
   	}

   	const data = (await response.json()) as {
   		access_token?: unknown;
   		expires_in?: unknown;
   	};
   	if (
   		typeof data.access_token !== "string" ||
   		!data.access_token ||
   		typeof data.expires_in !== "number" ||
   		!Number.isFinite(data.expires_in) ||
   		data.expires_in <= 0
   	) {
   		cached = undefined;
   		throw new Error("Invalid Entra token response");
   	}

   	const lifetimeMs = data.expires_in * 1000;
   	const refreshMarginMs = Math.min(5 * 60_000, lifetimeMs / 3);
   	cached = {
   		token: data.access_token,
   		fetchedAt: now,
   		refreshAt: now + lifetimeMs - refreshMarginMs,
   	};
   	return cached.token;
   }

   export default {
   	async fetch(request: Request, env: Env): Promise<Response> {
   		const url = new URL(request.url);
   		const allowedHost = `${env.STORAGE_ACCOUNT}.blob.core.windows.net`;

   		if (
   			url.protocol !== "https:" ||
   			url.hostname !== allowedHost ||
   			url.port !== "" ||
   			url.username !== "" ||
   			url.password !== ""
   		) {
   			return new Response("Host not allowed", { status: 403 });
   		}

   		const token = await getAzureToken(env);
   		const headers = new Headers(request.headers);
   		headers.set("Authorization", `Bearer ${token}`);
   		if (!headers.has("x-ms-version")) {
   			headers.set("x-ms-version", "2023-11-03");
   		}

   		const response = await fetch(url, {
   			method: request.method,
   			headers,
   			body:
   				request.method === "GET" || request.method === "HEAD"
   					? undefined
   					: request.body,
   			redirect: "manual",
   		});

   		if (
   			response.status === 401 &&
   			cached &&
   			Date.now() - cached.fetchedAt >= 60_000
   		) {
   			cached = undefined;
   		}

   		return response;
   	},
   } satisfies ExportedHandler<Env>;
   ```

3. Bind your application Worker to `azure-storage-gateway` over a Service binding and call `fetch()` without holding any OIDC or Azure tokens:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "reports-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-16",
   		env: {
   			AZURE_STORAGE: bindings.worker({
   				worker: "azure-storage-gateway",
   			}),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
     "$schema": "./node_modules/wrangler/config-schema.json",
     "name": "reports-worker",
     "main": "src/index.ts",
     // Set this to today's date
     "compatibility_date": "2026-12-16",
     "services": [
       {
         "binding": "AZURE_STORAGE",
         "service": "azure-storage-gateway"
       }
     ]
   }
   ```

   ```toml
   name = "reports-worker"
   main = "src/index.ts"
   # Set this to today's date
   compatibility_date = "2026-12-16"

   [[services]]
   binding = "AZURE_STORAGE"
   service = "azure-storage-gateway"
   ```

   *reports-worker/src/index.jsjs*



   ```js
   export default {
   	async fetch(_request, env) {
   		return env.AZURE_STORAGE.fetch(
   			"https://<STORAGE_ACCOUNT>.blob.core.windows.net/reports/latest.json",
   		);
   	},
   };
   ```

   *reports-worker/src/index.tsts*



   ```ts
   export default {
   	async fetch(_request: Request, env: Env): Promise<Response> {
   		return env.AZURE_STORAGE.fetch(
   			"https://<STORAGE_ACCOUNT>.blob.core.windows.net/reports/latest.json",
   		);
   	},
   } satisfies ExportedHandler<Env>;
   ```

Never forward an OIDC token binding or token over RPC

Do not return `env.<BINDING>` or a raw token string from an RPC method or HTTP response. Passing the binding or its JWT to another Worker lets the recipient authenticate as your gateway Worker subject. Expose only the specific operations or allowlisted upstream requests callers are permitted to make.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/#page","headline":"Custom provider gateways","description":"Isolate oidc_tokens inside a dedicated gateway Worker behind Service bindings or Workers RPC for Azure and custom OIDC providers.","url":"https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/og.png?v=5bb6f255ce282ea4","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
