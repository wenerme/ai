---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference for finding Worker IDs, Previews, local testing, security model, error handling, OIDC discovery, JWT claims, and platform limitations.
title: Reference and security model
image: https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/og.png?v=6e9b8eb4f457eef1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Reference and security model

Both [federated credential bindings (`federated_credentials`)](https://developers.cloudflare.com/workers/configuration/federated-credentials/) and [OIDC token bindings (`oidc_tokens`)](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) sign short-lived OpenID Connect (OIDC) JSON Web Tokens (JWTs) representing your deployed Worker identity. This page covers identity lookup, Previews, local development, the security model, error handling, OIDC discovery, JWT claims, and platform limitations.

## Find your account ID and Worker ID

Provider trust policies require your Cloudflare account ID (`<ACCOUNT_ID>`) for the issuer URL and your Worker script ID (`<WORKER_ID>`) for the subject (`worker:<WORKER_ID>`).

### Account ID

To find your 32-character Cloudflare account ID, refer to [Find zone and account IDs](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

### Worker ID

Cloudflare assigns `<WORKER_ID>` on the first deploy of a Worker. Renaming a Worker keeps the same ID, while deleting and recreating a Worker with the same name generates a new ID.

If your Worker includes an `oidc_tokens` binding, deploying prints the `Issuer` and `Subject` (`worker:<WORKER_ID>`) directly in CLI output. You can also retrieve `<WORKER_ID>` at any time after deploying:

```sh
cf workers get <WORKER_NAME>
```

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/workers/workers/<WORKER_NAME>" \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" |
	jq --raw-output '.result.id'
```

### Preview ID

[Previews](https://developers.cloudflare.com/workers/previews/) use subject `worker:<WORKER_ID>:preview:<PREVIEW_ID>` with `execution: "preview"`. `cf previews deploy` prints `preview_id` in its JSON output, and `npx wrangler preview --json` prints `preview.id`.

## Previews

[Previews](https://developers.cloudflare.com/workers/previews/) support both `federated_credentials` and `oidc_tokens`, but do not inherit production bindings. Declare Preview bindings under `previews.federated_credentials` and `previews.oidc_tokens` in your Wrangler configuration file, or branch on `isPreview` in [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/#evaluate-configuration):

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ isPreview }) => ({
  worker: {
  	name: "orders-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-16",
  	env: {
  		ORDERS_AWS: bindings.federatedCredential({
  			provider: "aws",
  			roleArn: isPreview
  				? "arn:aws:iam::123456789012:role/orders-worker-staging"
  				: "arn:aws:iam::123456789012:role/orders-worker",
  			region: "eu-west-1",
  		}),
  		API_TOKEN: bindings.oidcToken({
  			audience: isPreview
  				? "https://api-staging.example.com"
  				: "https://api.example.com",
  		}),
  	},
  },
}));
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "orders-worker",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-16",
  "federated_credentials": [
    {
      "binding": "ORDERS_AWS",
      "provider": "aws",
      "role_arn": "arn:aws:iam::123456789012:role/orders-worker",
      "region": "eu-west-1"
    }
  ],
  "oidc_tokens": [
    {
      "binding": "API_TOKEN",
      "audience": "https://api.example.com"
    }
  ],
  "previews": {
    "federated_credentials": [
      {
        "binding": "ORDERS_AWS",
        "provider": "aws",
        "role_arn": "arn:aws:iam::123456789012:role/orders-worker-staging",
        "region": "eu-west-1"
      }
    ],
    "oidc_tokens": [
      {
        "binding": "API_TOKEN",
        "audience": "https://api-staging.example.com"
      }
    ]
  }
}
```

```toml
name = "orders-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-16"

[[federated_credentials]]
binding = "ORDERS_AWS"
provider = "aws"
role_arn = "arn:aws:iam::123456789012:role/orders-worker"
region = "eu-west-1"

[[oidc_tokens]]
binding = "API_TOKEN"
audience = "https://api.example.com"

[[previews.federated_credentials]]
binding = "ORDERS_AWS"
provider = "aws"
role_arn = "arn:aws:iam::123456789012:role/orders-worker-staging"
region = "eu-west-1"

[[previews.oidc_tokens]]
binding = "API_TOKEN"
audience = "https://api-staging.example.com"
```

Preview deployments sign tokens with subject `worker:<WORKER_ID>:preview:<PREVIEW_ID>`, `execution: "preview"`, and `preview_id: "<PREVIEW_ID>"`. A production trust policy pinned to `worker:<WORKER_ID>` does not accept Preview tokens, so configure a separate staging role, service account, federation rule, or verifier policy before deploying a Preview:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf previews deploy
```

Wrangler

npmyarnpnpm

```
npx wrangler preview
```

```
yarn wrangler preview
```

```
pnpm wrangler preview
```

For how other bindings behave in Previews, refer to [Resources and isolation](https://developers.cloudflare.com/workers/previews/resources/).

## Local development and testing

- **Offline:** Neither `federated_credentials` nor `oidc_tokens` has a local signer. In [`@cloudflare/vitest-plugin`](https://developers.cloudflare.com/workers/testing/vitest-integration/#test-federated-credentials-and-oidc-tokens-offline), pass a fake binding in the handler's `env` argument. If your code imports `env` from `cloudflare:workers`, use `withEnv()` to supply the fake. Do not call `vi.spyOn()` on a missing binding.
- **Remote binding connections:** A [remote binding](https://developers.cloudflare.com/workers/local-development/#remote-bindings) runs one binding remotely while your code runs locally. Support depends on your tooling. Wrangler 4.173.1, the Cloudflare Vite plugin 2.0.3, and `@cloudflare/vitest-plugin` 1.11.3 do not support remote connections for these two bindings.
- **Remote development:** `wrangler dev --remote` runs the entire Worker remotely. This mode does not provide a deployed Worker identity and rejects both bindings, independently of support for remote binding connections.
- **End-to-end tests:** Use a [Preview](#previews) or a deployed staging Worker with its own provider trust policy.

## Security model

### Separate issuers for `federated_credentials` and `oidc_tokens`

`federated_credentials` and [`oidc_tokens`](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) sign with separate OIDC issuer URLs, even though both publish keys from the same account JSON Web Key Set (JWKS) and emit the same `sub` (`worker:<WORKER_ID>`):

```
flowchart LR
    accTitle: Separate OIDC issuers for federated_credentials and oidc_tokens
    accDescr: Federated credentials use the /federated issuer for fetch() and AWS SDK v3 handle(). A policy that trusts only this issuer rejects tokens from getToken(), which uses the base account issuer.

    FC["federated_credentials<br/>fetch() + handle() (AWS SDK v3)<br/>iss: .../accounts/&lt;ID&gt;/federated"] -->|"Matches /federated"| TP["Cloud IAM trust policy<br/>(trusts only /federated)"]
    TOK["oidc_tokens<br/>getToken()<br/>iss: .../accounts/&lt;ID&gt;"] -.->|"Rejected: issuer mismatch"| TP

```

| Binding | Runtime API | OIDC issuer (`iss`) |
| --- | --- | --- |
| `federated_credentials` | `fetch()` (and `handle()` for AWS SDK v3) | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated` |
| [`oidc_tokens`](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) | `getToken()` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>` |

Because every cloud provider checks the signed `iss` claim against its trust policy, trusting only `/federated` prevents anyone with deployment access from adding an `oidc_tokens` binding, calling `getToken()`, and extracting credentials.

Trust only the federated issuer

Configure cloud trust policies for federated credential bindings to trust only `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated`. If a role also trusts `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>`, a deployer can add an `oidc_tokens` binding to extract credentials directly.

### Runtime isolation and caching

For every `federated_credentials` request, Cloudflare runs these protections outside Worker memory:

- **Destination validation:** Rejects non-HTTPS URLs, custom ports, URL userinfo, credential-minting endpoints, and hosts outside the provider allowlist before signing or exchanging a token.
- **Managed signing:** Signs five-minute `ES256` JWTs with Cloudflare-managed signing keys. Because Cloudflare manages signing and OIDC discovery, future algorithm upgrades — such as post-quantum signatures — require no changes to your Worker code.
- **Isolated caching and `401` eviction:** Caches exchanged provider credentials in isolated runtime memory per Worker version — never at rest and never inside your Worker. If the provider API returns HTTP `401` and the cached credential is at least 60 seconds old, the binding drops it so the next request exchanges a fresh credential.
- **Header stripping and streaming:** Strips caller-supplied authentication headers and credential query parameters, enforces `redirect: "manual"`, attaches the provider credential, and streams request and response bodies without buffering.

## Handle errors

When a `federated_credentials` binding cannot authorize a request, `fetch()` throws an `Error` whose message starts with a stable code (such as `aws_assume_role_denied: ...`), `authorization_error`, or `Internal error (reference: <id>)`. Uncaught errors fail the request with a [1101 error](https://developers.cloudflare.com/workers/observability/errors/#error-pages-generated-by-workers). Responses from the provider API itself — including `4xx` and `5xx` errors — are returned as a normal `Response`.

*src/index.jsjs*

```js
export default {
	async fetch(_request, env) {
		try {
			return await env.ORDERS_AWS.fetch(
				"https://orders-bucket.s3.eu-west-1.amazonaws.com/latest.json",
			);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			const code = /^(\w+):/.exec(message)?.[1];
			// Binding errors contain codes and support references, never tokens.
			console.error("federated credential failed", code ?? message);
			return new Response("Upstream unavailable", { status: 502 });
		}
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		try {
			return await env.ORDERS_AWS.fetch(
				"https://orders-bucket.s3.eu-west-1.amazonaws.com/latest.json",
			);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			const code = /^(\w+):/.exec(message)?.[1];
			// Binding errors contain codes and support references, never tokens.
			console.error("federated credential failed", code ?? message);
			return new Response("Upstream unavailable", { status: 502 });
		}
	},
} satisfies ExportedHandler<Env>;
```

When using the Anthropic or OpenAI SDK, the binding error is available on `error.cause`. Refer to [Anthropic](https://developers.cloudflare.com/workers/configuration/federated-credentials/anthropic/) or [OpenAI](https://developers.cloudflare.com/workers/configuration/federated-credentials/openai/).

Every `federated_credentials` provider shares these common errors (with provider-specific codes prefixed by `aws_`, `gcp_`, `anthropic_`, or `openai_`):

- `<provider>_host_not_allowed`: The URL is not HTTPS, includes a port or userinfo, or is outside the provider allowlist.
- `<provider>_unavailable`: The token exchange returned a `5xx` or `429`, returned no usable token, or timed out after five seconds — or the provider API timed out after 60 minutes. Retrying can succeed.
- `authorization_error`: The binding configuration metadata failed platform validation.
- `Internal error (reference: <id>)`: Token signing or binding execution failed unexpectedly. Log the message for support correlation and retry or return an unavailable response.

Each provider guide lists its provider-specific codes. For `oidc_tokens` error handling, refer to [OIDC tokens](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/#handle-errors).

## Issuers and OIDC discovery

Each Cloudflare account has its own OIDC issuer URLs, so a trust policy for one account never accepts tokens from another account. `federated_credentials` and `oidc_tokens` use separate issuer paths while publishing keys from the same account JWKS:

| Binding | Issuer (`iss`) | Discovery document | JWKS endpoint |
| --- | --- | --- | --- |
| `federated_credentials` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated/.well-known/openid-configuration` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/.well-known/jwks.json` |
| `oidc_tokens` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/.well-known/openid-configuration` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/.well-known/jwks.json` |

The JWKS is also available at `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/.well-known/jwks`.

### Caching and availability

Discovery and JWKS endpoints respond to `GET` and `HEAD` with `Cache-Control: public, max-age=300`. If signing keys are temporarily unavailable, the JWKS endpoint returns HTTP `503` with `Cache-Control: no-store` so verifiers keep their cached keys and retry. Never hardcode public keys — fetch the JWKS dynamically and refetch it when encountering an unknown `kid`.

## JWT header and claims

Each compact JSON Web Signature (JWS) header contains three fields:

- `alg`: `"ES256"` (default, ECDSA P-256) or `"RS256"` (RSA-3072, configurable on `oidc_tokens` only). `federated_credentials` always uses `"ES256"`.
- `kid`: [RFC 7638 ↗︎](https://www.rfc-editor.org/rfc/rfc7638) JWK SHA-256 thumbprint identifying the signing key in your account JWKS.
- `typ`: `"JWT"`.

Every token carries the following payload claims:

| Claim | Value | Description |
| --- | --- | --- |
| `iss` | `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated` (`federated_credentials`) or `.../accounts/<ACCOUNT_ID>` (`oidc_tokens`) | Account-scoped OIDC issuer. |
| `sub` | `worker:<WORKER_ID>` | Immutable Worker script ID. Preview deployments use `worker:<WORKER_ID>:preview:<PREVIEW_ID>`. Deleting and recreating a Worker with the same name produces a new ID. |
| `aud` | Provider default or configured `audience` | Intended verifier audience. |
| `iat` | Unix timestamp (seconds) | Time when the token was issued. |
| `nbf` | Unix timestamp (seconds) | Not-before time, equal to `iat`. |
| `exp` | Unix timestamp (seconds) | Expiration time (`iat + 300`, five minutes after issuance). |
| `jti` | Random UUID | Unique token identifier per signed JWT. |
| `execution` | `"deployed"` or `"preview"` | Distinguishes production deployments from [Previews](https://developers.cloudflare.com/workers/previews/). |
| `worker_id` | `<WORKER_ID>` | Worker script ID. |
| `version_id` | `<VERSION_ID>` | Deployed version ID. Do not pin trust policies to `version_id`, because it changes on every deploy. |
| `preview_id` | `<PREVIEW_ID>` | Present on Preview deployments only. |

AWS federated credential binding tokens also carry the claims AWS STS reads to bound the session: `https://aws.amazon.com/roles` (the configured role ARN), `https://aws.amazon.com/role_session_name` (`worker-<WORKER_ID>`) and `https://aws.amazon.com/session_duration` (`900`). A trust policy can require `sts:RoleAuthorizedByIdp` to accept only these tokens. Refer to [AWS](https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/#1-configure-iam-trust-in-aws).

Match the subject claim exactly

Never match `sub` by prefix or wildcard (such as `worker:<WORKER_ID>*`), because a prefix match also accepts every Preview of that Worker (`worker:<WORKER_ID>:preview:<PREVIEW_ID>`). Require `execution == "deployed"` in provider attribute conditions or your verifier when Previews must not assume production roles.

## Platform limitations

- **Version URLs:** Workers with `federated_credentials` or `oidc_tokens` bindings do not receive [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/), preventing undeployed versions from executing or minting tokens with the deployed Worker identity.
- **Workers for Platforms:** Not supported on user Workers inside [dispatch namespaces](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/bindings/).
- **Environments and modes:** In Wrangler configuration files, `federated_credentials` and `oidc_tokens` are [non-inheritable bindings](https://developers.cloudflare.com/workers/wrangler/configuration/#non-inheritable-keys). Declare them in each [named environment](https://developers.cloudflare.com/workers/wrangler/environments/) that requires them. In `cloudflare.config.ts`, return the bindings required for each [`mode`](https://developers.cloudflare.com/cf/projects/#modes).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#page","headline":"Reference and security model","description":"Reference for finding Worker IDs, Previews, local testing, security model, error handling, OIDC discovery, JWT claims, and platform limitations.","url":"https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/og.png?v=6e9b8eb4f457eef1","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
