---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Call Amazon Web Services (AWS) APIs from a Worker using a federated credential binding with automatic STS exchange and SigV4 signing.
title: AWS
image: https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/og.png?v=a0e32341ce99f48a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# AWS

Connect a Worker to Amazon Web Services (AWS) without storing Identity and Access Management (IAM) access keys. Cloudflare exchanges a short-lived OpenID Connect (OIDC) token for a 15-minute AWS Security Token Service (STS) session, signs outbound requests with Signature Version 4 (SigV4), and keeps all credentials outside your Worker.

## Prerequisites

- An AWS account (12-digit `<AWS_ACCOUNT_ID>`) with permissions to create IAM OIDC identity providers and IAM roles. With the AWS CLI, run `aws sts get-caller-identity --query Account --output text` to look up your account ID.
- Your 32-character Cloudflare account ID ( `<ACCOUNT_ID>`) and deployed Worker ID ( `<WORKER_ID>`).

Cloudflare assigns your Worker a permanent `<WORKER_ID>` the first time you deploy it, and AWS uses that ID to recognize your Worker. If you are creating a new Worker, deploy it once first, then refer to [Find your account ID and Worker ID](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#find-your-account-id-and-worker-id).

## 1. Configure IAM trust in AWS

1. Register Cloudflare's federated OIDC provider in your AWS account:

   ```sh
   aws iam create-open-id-connect-provider \
     --url "https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated" \
     --client-id-list "sts.amazonaws.com"
   ```

   AWS IAM trusts standard root certificate authorities automatically for `oidc.cloudflare.com`, so current AWS CLI v2 versions do not require `--thumbprint-list`. Older AWS CLI, Terraform, or CloudFormation versions may still ask for a thumbprint value.
2. Save a trust policy file ( `trust-policy.json`) that restricts access to your exact Worker subject and audience (replacing `<AWS_ACCOUNT_ID>` with your 12-digit AWS account ID, `<ACCOUNT_ID>` with your Cloudflare account ID, and `<WORKER_ID>` with your Worker ID):

   *trust-policy.jsonjson*



   ```json
   {
   	"Version": "2012-10-17",
   	"Statement": [
   		{
   			"Effect": "Allow",
   			"Principal": {
   				"Federated": "arn:aws:iam::<AWS_ACCOUNT_ID>:oidc-provider/oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated"
   			},
   			"Action": "sts:AssumeRoleWithWebIdentity",
   			"Condition": {
   				"StringEquals": {
   					"oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated:aud": "sts.amazonaws.com",
   					"oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated:sub": "worker:<WORKER_ID>"
   				},
   				"Bool": {
   					"sts:RoleAuthorizedByIdp": "true"
   				}
   			}
   		}
   	]
   }
   ```

3. Create the IAM role and copy the returned **ARN** ( `arn:aws:iam::<AWS_ACCOUNT_ID>:role/orders-worker`) for the binding configuration:

   ```sh
   aws iam create-role \
     --role-name orders-worker \
     --assume-role-policy-document file://trust-policy.json \
     --query 'Role.Arn' \
     --output text
   ```

4. Attach only the least-privilege IAM permissions your Worker requires. For the S3 examples, save `permissions-policy.json` scoped to the objects in `orders-bucket` and attach it as an inline policy (avoid permissions that create long-lived credentials, such as `iam:CreateAccessKey`):

   *permissions-policy.jsonjson*



   ```json
   {
   	"Version": "2012-10-17",
   	"Statement": [
   		{
   			"Effect": "Allow",
   			"Action": ["s3:GetObject", "s3:PutObject"],
   			"Resource": "arn:aws:s3:::orders-bucket/*"
   		}
   	]
   }
   ```

   ```sh
   aws iam put-role-policy \
     --role-name orders-worker \
     --policy-name orders-bucket-access \
     --policy-document file://permissions-policy.json
   ```

1) In the AWS IAM console, go to **Access management** > **Identity providers** and select **Add provider**.
2) Select **OpenID Connect** and enter the following values:
   - **Provider URL:** `https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated`
   - **Audience:** `sts.amazonaws.com`
   - AWS IAM trusts standard root certificate authorities automatically for `oidc.cloudflare.com`, so the AWS console does not require a manual thumbprint. Older Terraform or CloudFormation versions may still ask for a thumbprint value.
3) Create an IAM role with a **Custom trust policy** that restricts access to your exact Worker subject and audience (replacing `<AWS_ACCOUNT_ID>` with your 12-digit AWS account ID, `<ACCOUNT_ID>` with your Cloudflare account ID, and `<WORKER_ID>` with your Worker ID):

   ```json
   {
   	"Version": "2012-10-17",
   	"Statement": [
   		{
   			"Effect": "Allow",
   			"Principal": {
   				"Federated": "arn:aws:iam::<AWS_ACCOUNT_ID>:oidc-provider/oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated"
   			},
   			"Action": "sts:AssumeRoleWithWebIdentity",
   			"Condition": {
   				"StringEquals": {
   					"oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated:aud": "sts.amazonaws.com",
   					"oidc.cloudflare.com/accounts/<ACCOUNT_ID>/federated:sub": "worker:<WORKER_ID>"
   				},
   				"Bool": {
   					"sts:RoleAuthorizedByIdp": "true"
   				}
   			}
   		}
   	]
   }
   ```

4) Attach only the least-privilege IAM permissions your Worker requires (for example, `s3:GetObject` and `s3:PutObject` on `arn:aws:s3:::orders-bucket/*`). Avoid permissions that create long-lived credentials, such as `iam:CreateAccessKey`.
5) Copy the **ARN** of the new role ( `arn:aws:iam::<AWS_ACCOUNT_ID>:role/<role-name>`) for the binding configuration.

The S3 examples use `s3:GetObject` to read an object. Grant `s3:PutObject` only if your Worker also uploads objects. Neither operation requires listing the bucket. If you use [ListObjectsV2 ↗︎](https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html) instead, it requires `s3:ListBucket` on the bucket ARN (`arn:aws:s3:::orders-bucket`), not the object ARN (`arn:aws:s3:::orders-bucket/*`).

Keep the `/federated` issuer URL and an exact `StringEquals` match on `worker:<WORKER_ID>` so only this Worker's `federated_credentials` binding can assume the role. For details, refer to [Separate issuers for `federated_credentials` and `oidc_tokens`](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#separate-issuers-for-federated_credentials-and-oidc_tokens).

The `sts:RoleAuthorizedByIdp` condition lets AWS enforce that only the binding can use the role. AWS binding tokens name the role they are for, in the [`https://aws.amazon.com/roles` ↗︎](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html) claim, so AWS sets `sts:RoleAuthorizedByIdp` to `true` for them. Tokens without that claim, such as tokens from an `oidc_tokens` binding, are refused even if the role also trusts the base account issuer by mistake.

## 2. Configure the binding

Add the AWS binding to [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/) or your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/):

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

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
  		ORDERS_AWS: bindings.federatedCredential({
  			provider: "aws",
  			roleArn: "arn:aws:iam::123456789012:role/orders-worker",
  			region: "eu-west-1",
  		}),
  	},
  },
});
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
  ]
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
```

The following options configure an AWS federated credential binding:

| Wrangler key | `cloudflare.config.ts` | Required | Description |
| --- | --- | --- | --- |
| `binding` | Property key under `worker.env` | Yes | Name of the binding on `env`. |
| `provider` | `provider` | Yes | Must be `"aws"`. |
| `role_arn` | `roleArn` | Yes | Full IAM role ARN (`arn:aws:iam::<12-digit-account-id>:role/<role-name>`). |
| `region` | `region` | Yes | AWS region for the STS exchange (for example, `us-east-1` or `eu-west-1`). If you use an opt-in AWS region, activate STS in that region. |
| `audience` | `audience` | No | Overrides the JWT `aud` claim. Defaults to `sts.amazonaws.com`. |

Run [`cf workers types`](https://developers.cloudflare.com/cf/projects/#generate-types) or [`wrangler types`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#types) to generate TypeScript `Env` types for the binding (`fetch()` and `handle()`).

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

To test changes against a staging IAM role without deploying to production, deploy a [Preview](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#previews).

## 3. Call AWS

Call AWS directly with `env.<BINDING>.fetch()` or through AWS SDK v3 using `env.<BINDING>.handle()`. Before testing either S3 example, put a small JSON file named `latest.json` in your bucket. Replace `orders-bucket` and `eu-west-1` with your bucket name and region.

### Call AWS with `fetch()`

For services with HTTPS REST APIs (such as S3, SQS, SNS, and Lambda Function URLs), call `env.<BINDING>.fetch()` directly:

*src/index.jsjs*

```js
export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		const key = url.pathname.slice(1) || "latest.json";

		if (request.method === "PUT") {
			// S3 uploads stream directly with UNSIGNED-PAYLOAD.
			return env.ORDERS_AWS.fetch(
				`https://orders-bucket.s3.eu-west-1.amazonaws.com/${key}`,
				{
					method: "PUT",
					body: request.body,
					headers: {
						"Content-Type":
							request.headers.get("Content-Type") ?? "application/octet-stream",
					},
				},
			);
		}

		return env.ORDERS_AWS.fetch(
			`https://orders-bucket.s3.eu-west-1.amazonaws.com/${key}`,
		);
	},
};
```

*src/index.tsts*

```ts
export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const key = url.pathname.slice(1) || "latest.json";

		if (request.method === "PUT") {
			// S3 uploads stream directly with UNSIGNED-PAYLOAD.
			return env.ORDERS_AWS.fetch(
				`https://orders-bucket.s3.eu-west-1.amazonaws.com/${key}`,
				{
					method: "PUT",
					body: request.body,
					headers: {
						"Content-Type":
							request.headers.get("Content-Type") ?? "application/octet-stream",
					},
				},
			);
		}

		return env.ORDERS_AWS.fetch(
			`https://orders-bucket.s3.eu-west-1.amazonaws.com/${key}`,
		);
	},
} satisfies ExportedHandler<Env>;
```

Authenticate callers first

As written, this example lets anyone who can reach the Worker read and write any object in `orders-bucket` with the role's permissions. Before you forward a request, authenticate the caller (for example, with [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/)) and check which keys they can reach.

<details>

<summary>

Call non-S3 services (Bedrock, DynamoDB) with raw fetch()

</summary>

Because the binding streams request bodies without buffering them, non-S3 services that accept a request body require an <code>X-Amz-Content-Sha256</code> header containing the lowercase hex SHA-256 hash of the body. (S3 requests default to <code>UNSIGNED-PAYLOAD</code>, requests without a body sign the empty-payload hash automatically, and <a href="#use-aws-sdk-v3-with-handle">AWS SDK v3 with <code>handle()</code></a> computes <code>X-Amz-Content-Sha256</code> automatically.)

The <a href="https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html">Amazon Bedrock Converse API ↗︎</a> requires <code>bedrock:InvokeModel</code> for the model you call. The S3 policy does not grant that permission. This example computes <code>X-Amz-Content-Sha256</code> using Web Crypto:

*src/bedrock.jsjs*

```js
async function sha256Hex(body) {
	const digest = await crypto.subtle.digest(
		"SHA-256",
		new TextEncoder().encode(body),
	);
	return [...new Uint8Array(digest)]
		.map((b) => b.toString(16).padStart(2, "0"))
		.join("");
}

export default {
	async fetch(_request, env) {
		const body = JSON.stringify({
			messages: [
				{ role: "user", content: [{ text: "Summarize order status." }] },
			],
		});

		return env.ORDERS_AWS.fetch(
			"https://bedrock-runtime.eu-west-1.amazonaws.com/model/amazon.nova-micro-v1:0/converse",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Amz-Content-Sha256": await sha256Hex(body),
				},
				body,
			},
		);
	},
};
```

*src/bedrock.tsts*

```ts
async function sha256Hex(body: string): Promise<string> {
	const digest = await crypto.subtle.digest(
		"SHA-256",
		new TextEncoder().encode(body),
	);
	return [...new Uint8Array(digest)]
		.map((b) => b.toString(16).padStart(2, "0"))
		.join("");
}

export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		const body = JSON.stringify({
			messages: [
				{ role: "user", content: [{ text: "Summarize order status." }] },
			],
		});

		return env.ORDERS_AWS.fetch(
			"https://bedrock-runtime.eu-west-1.amazonaws.com/model/amazon.nova-micro-v1:0/converse",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Amz-Content-Sha256": await sha256Hex(body),
				},
				body,
			},
		);
	},
} satisfies ExportedHandler<Env>;
```

</details>

### Use AWS SDK v3 with `handle()`

AWS federated credential bindings expose `handle()` for AWS SDK v3 clients. Pass placeholder credentials and spread the SDK request into a plain object (`{ ...req }`) so it can serialize across the binding RPC boundary. The SDK computes `X-Amz-Content-Sha256` and the target service/region inside your Worker, and the binding discards the placeholder signature and re-signs the request with real STS credentials outside your Worker.

1. Install the AWS SDK client package:npmyarnpnpmbun

   ```
   npm i @aws-sdk/client-s3
   ```

   ```
   yarn add @aws-sdk/client-s3
   ```

   ```
   pnpm add @aws-sdk/client-s3
   ```

   ```
   bun add @aws-sdk/client-s3
   ```

2. Alias `@aws-sdk/xml-builder` to its CommonJS build, because the browser build used by Workers relies on `DOMParser`:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   Keep `ORDERS_AWS` in `cloudflare.config.ts`. With Vite 8, add the alias in `vite.config.ts`. Set `resolve.mainFields` for production builds and `optimizeDeps.rolldownOptions.resolve.aliasFields` for dependency pre-bundling in development. These settings let Vite apply the S3 package's `browser` mappings instead of mixing Node.js and browser modules.

   Apply both settings only to the Worker environment ( `ssr` here). If your framework names it differently, replace `ssr` with that name.

   *vite.config.tsts*



   ```ts
   import { cloudflare } from "@cloudflare/vite-plugin";
   import { defineConfig } from "vite";

   export default defineConfig({
   	plugins: [cloudflare()],
   	environments: {
   		ssr: {
   			resolve: { mainFields: ["browser", "module", "main"] },
   			optimizeDeps: {
   				rolldownOptions: { resolve: { aliasFields: [["browser"]] } },
   			},
   		},
   	},
   	resolve: {
   		alias: {
   			"@aws-sdk/xml-builder": "@aws-sdk/xml-builder/dist-cjs/index.js",
   		},
   	},
   });
   ```

   Wrangler

   Add the alias to your Wrangler configuration file:

   ```jsonc
   {
     "alias": {
       "@aws-sdk/xml-builder": "@aws-sdk/xml-builder/dist-cjs/index.js"
     }
   }
   ```

   ```toml
   [alias]
   "@aws-sdk/xml-builder" = "@aws-sdk/xml-builder/dist-cjs/index.js"
   ```

3. Create the client inside your handler and call `GetObjectCommand`. Set `region` to your bucket's region, which can differ from the STS `region` on the binding. The example reads the entire object into memory with `transformToString()`, so use a small file.

   For uploads, `requestChecksumCalculation: "WHEN_REQUIRED"` lets S3 use `UNSIGNED-PAYLOAD` instead of `aws-chunked` encoding.

   *src/index.jsjs*



   ```js
   import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

   export default {
   	async fetch(_request, env) {
   		const s3 = new S3Client({
   			region: "eu-west-1",
   			// Placeholder credentials required by the SDK; replaced by the binding.
   			credentials: {
   				accessKeyId: "binding",
   				secretAccessKey: "binding",
   			},
   			requestChecksumCalculation: "WHEN_REQUIRED",
   			requestHandler: {
   				// Spread req into a plain object so it can serialize across RPC.
   				handle: (req) => env.ORDERS_AWS.handle({ ...req }),
   			},
   		});

   		const output = await s3.send(
   			new GetObjectCommand({
   				Bucket: "orders-bucket",
   				Key: "latest.json",
   			}),
   		);

   		if (!output.Body) throw new Error("Missing object body");
   		return new Response(await output.Body.transformToString(), {
   			headers: { "Content-Type": "application/json" },
   		});
   	},
   };
   ```

   *src/index.tsts*



   ```ts
   import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

   export default {
   	async fetch(_request: Request, env: Env): Promise<Response> {
   		const s3 = new S3Client({
   			region: "eu-west-1",
   			// Placeholder credentials required by the SDK; replaced by the binding.
   			credentials: {
   				accessKeyId: "binding",
   				secretAccessKey: "binding",
   			},
   			requestChecksumCalculation: "WHEN_REQUIRED",
   			requestHandler: {
   				// Spread req into a plain object so it can serialize across RPC.
   				handle: (req: AwsCredentialBindingRequest) =>
   					env.ORDERS_AWS.handle({ ...req }),
   			},
   		});

   		const output = await s3.send(
   			new GetObjectCommand({
   				Bucket: "orders-bucket",
   				Key: "latest.json",
   			}),
   		);

   		if (!output.Body) throw new Error("Missing object body");
   		return new Response(await output.Body.transformToString(), {
   			headers: { "Content-Type": "application/json" },
   		});
   	},
   } satisfies ExportedHandler<Env>;
   ```

## Host rules, error codes, and limitations

- **Allowed hosts:** HTTPS URLs under `*.amazonaws.com`, `*.api.aws`, and `*.on.aws` (excluding any `sts` or `sts-fips` host, including VPC endpoints, so Worker code cannot chain roles or mint raw credentials).
- **WebSockets:** `env.<BINDING>.fetch()` with an `Upgrade: websocket` header opens a WebSocket to services that authorize the handshake with SigV4, such as API Gateway WebSocket APIs. The binding sends `Upgrade` but leaves it out of the signature, as the AWS SDK does.
- **CloudTrail auditability and caching:** Every STS session sets `RoleSessionName` to `worker-<WORKER_ID>` (up to 64 characters). Sessions last 15 minutes and refresh in runtime memory when fewer than five minutes remain.

<details>

<summary>

Stripped headers and query parameters

</summary>

Before signing and forwarding a request, the binding strips caller-supplied <code>Authorization</code>, <code>X-Amz-Date</code>, <code>X-Amz-Security-Token</code>, <code>Accept-Encoding</code>, hop-by-hop headers, and SigV4 presigned query parameters. URLs with custom ports or userinfo are rejected.

</details>

### Error codes

Binding errors throw an `Error` whose message begins with a stable code (refer to [Handle errors](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#handle-errors) for a `try`/`catch` pattern):

| Error code | Cause and resolution |
| --- | --- |
| `aws_assume_role_denied` | AWS STS rejected `AssumeRoleWithWebIdentity` (`AccessDenied` or `IDPRejectedClaim`). The error message includes the exact `iss`, `sub`, and `aud` claims to match in your IAM role trust policy. |
| `aws_identity_provider_invalid` | The Cloudflare federated OIDC issuer is not registered as an IAM OIDC identity provider in the target AWS account, or the configured audience is missing. |
| `aws_assume_role_failed` | STS rejected the request with another 4xx error. Inspect the included STS error code and request ID. |
| `aws_unavailable` | STS returned a 5xx response, throttled the request, or timed out, or the target AWS service did not respond within the 60-minute response timeout. |
| `aws_host_not_allowed` | The request URL is not HTTPS, includes a port or userinfo, targets a non-AWS domain, or targets an `sts` / `sts-fips` host. |
| `aws_service_unknown` | The binding cannot determine the AWS signing service name from the hostname (for example, `*.api.aws` with raw `fetch()`). Use AWS SDK v3 with `handle()`, which includes the credential scope. |
| `aws_payload_hash_required` | A raw `fetch()` request to a non-S3 service included a body without `X-Amz-Content-Sha256`. Compute the SHA-256 hex digest or use AWS SDK v3 with `handle()`. |
| `aws_sigv4a_unsupported` | The request needs a multi-Region SigV4a signature (for example, an S3 Multi-Region Access Point), which the binding cannot make. |
| `aws_s3express_session_unsupported` | An S3 Express One Zone `CreateSession` request, which returns a session credential. Create the S3 client with `disableS3ExpressSessionAuth: true` so the binding signs each request. |
| `aws_request_invalid` | The argument passed to `handle()` is not a valid plain AWS SDK v3 request object (`handle({ ...req })`). |

### Limitations

AWS federated credential bindings do not support:

- **Presigned URLs** (such as S3 presigned links or presigned WebSocket URLs)
- **SigV4a** (for example, S3 Multi-Region Access Points)
- **Bidirectional HTTP/2 event streams**
- **AWS China ( `aws-cn`) and AWS GovCloud ( `aws-us-gov`) partitions**
- **Custom domains outside AWS-owned hostnames** (such as custom domains in front of API Gateway)
- **Role chaining** via STS

If you need one of these capabilities, use an [`oidc_tokens` binding](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) inside a [custom provider gateway](https://developers.cloudflare.com/workers/configuration/federated-credentials/custom-provider-gateways/) with a **separate** AWS IAM OIDC provider and role trusting the base account issuer (`https://oidc.cloudflare.com/accounts/<ACCOUNT_ID>`). Keep any role used by `federated_credentials` trusting only `/federated`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/#page","headline":"AWS","description":"Call Amazon Web Services (AWS) APIs from a Worker using a federated credential binding with automatic STS exchange and SigV4 signing.","url":"https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/federated-credentials/aws/og.png?v=a0e32341ce99f48a","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
