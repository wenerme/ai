---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure and update Container images with the durable_object and default scheduling policies.
title: Image Management
image: https://developers.cloudflare.com/containers/guides/image-management/og.png?v=3fd9a8c2d3fb3253
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Image Management

Container applications manage images differently based on their [scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/). With the `durable_object` policy (`schedulingPolicy: "durable-object"` in `cloudflare.config.ts`), Durable Object code selects an image each time it starts a Container. With the `default` policy, your Worker configuration sets one image for the application.

## Use images with the `durable_object` scheduling policy

### Use the Cloudflare-managed image

The `cloudflare/debian-trixie` managed image is available only with the `durable_object` scheduling policy:

| Managed image | Source image | Contents |
| --- | --- | --- |
| `cloudflare/debian-trixie` | [`node:24.20.0-trixie-slim` ↗︎](https://hub.docker.com/layers/library/node/24.20.0-trixie-slim/images/sha256-a747ad80c8a161b650d79a6da9c422005b91148b18b8d2c669eb5a0b7c07e600) pinned by digest | Node.js 24.20.0 on Debian Trixie slim |

`cloudflare/debian-trixie` is a Cloudflare-managed identifier, not a public Cloudflare Docker Hub image. Pass the identifier when the Durable Object starts its Container:

*src/index.jsjs*

```js
this.ctx.container.start({
	image: "cloudflare/debian-trixie",
	enableInternet: false,
});
```

*src/index.tsts*

```ts
this.ctx.container.start({
	image: "cloudflare/debian-trixie",
	enableInternet: false,
});
```

Outbound HTTPS interception and CA certificates

`cloudflare/debian-trixie` does not include the `ca-certificates` package, and Node.js does not trust the outbound HTTPS interception CA by default. Set `NODE_EXTRA_CA_CERTS` when you launch Node.js to trust the interception CA without changing the OS trust store. Refer to [Trust the CA in the managed Node.js image](https://developers.cloudflare.com/containers/configuration/outbound-traffic/#trust-the-ca-in-the-managed-nodejs-image) for an example.

### Configure named images

Configure one or more named images in the `images` map. Each entry must use exactly one image source. Set `dockerfile` to build an image from a local Dockerfile. Set `reference` (in `cloudflare.config.ts`) or `image` (in Wrangler) to use a digest-pinned image from the Cloudflare managed registry.

The following configuration defines one image from each source:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const agentComputer = defineContainer({
  name: "agent-computer",
  schedulingPolicy: "durable-object",
  images: {
  	base: {
  		dockerfile: "./container/Dockerfile",
  		buildContext: ".",
  	},
  	tools: {
  		reference:
  			"registry.cloudflare.com/<ACCOUNT_ID>/<REPOSITORY>@sha256:<DIGEST>",
  	},
  },
});

export default defineConfig({
  worker: {
  	name: "agent-computer",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		AgentComputer: exports.durableObject({
  			storage: "sqlite",
  			container: agentComputer,
  		}),
  	},
  },
  containers: [agentComputer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"class_name": "AgentComputer",
			"scheduling_policy": "durable_object",
			"images": {
				"base": {
					"dockerfile": "./container/Dockerfile",
					"build_context": ".",
				},
				"tools": {
					"image": "registry.cloudflare.com/<ACCOUNT_ID>/<REPOSITORY>@sha256:<DIGEST>",
				},
			},
		},
	],
}
```

```toml
[[containers]]
class_name = "AgentComputer"
scheduling_policy = "durable_object"

[containers.images.base]
dockerfile = "./container/Dockerfile"
build_context = "."

[containers.images.tools]
image = "registry.cloudflare.com/<ACCOUNT_ID>/<REPOSITORY>@sha256:<DIGEST>"
```

On deploy, `cf` or Wrangler builds or resolves each named image and exposes its digest-pinned reference through `ctx.container.images`. Select a reference when the Durable Object starts its Container:

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";

export class AgentComputer extends DurableObject {
	startContainer() {
		this.ctx.container.start({
			image: this.ctx.container.images.base,
			instance: "standard-2",
			enableInternet: false,
		});
	}
}
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";

export class AgentComputer extends DurableObject {
	startContainer() {
		this.ctx.container.start({
			image: this.ctx.container.images.base,
			instance: "standard-2",
			enableInternet: false,
		});
	}
}
```

A configuration can contain up to 100 named images. Each image name must contain between 1 and 128 characters. For the complete policy configuration, refer to [Scheduling Policies](https://developers.cloudflare.com/containers/configuration/scheduling-policy/#use-the-durable-object-scheduling-policy).

### Roll out a named image update

To update a named image, change its Dockerfile or set `image` to a new digest-pinned reference. Then, deploy the Worker. After the deployment completes, the corresponding value in `ctx.container.images` refers to the updated image. During a [Workers gradual deployment](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/), each Durable Object sees the image map of the Worker version that runs it, so different Durable Objects can start different images until the deployment completes.

Deploying an updated image map does not restart running Containers. A running Container continues to use its startup image. Durable Object code decides when to stop that Container and start it with the updated reference. This application-controlled restart is how you roll out image changes with the `durable_object` policy.

#### Use the new image on next start

To keep a running Container on its current image, use the configured image only on its next start:

*src/index.jsjs*

```js
if (!this.ctx.container.running) {
	this.ctx.container.start({
		image: this.ctx.container.images.base,
		instance: "standard-2",
		enableInternet: false,
	});
}
```

*src/index.tsts*

```ts
if (!this.ctx.container.running) {
	this.ctx.container.start({
		image: this.ctx.container.images.base,
		instance: "standard-2",
		enableInternet: false,
	});
}
```

#### Replace immediately

To upgrade a running Container immediately, compare its image with the configured image. When they differ, stop the Container and start it with the configured image.

`inspect()` reports an empty image while a Container is starting and for a Container restored from a snapshot. Both replacement examples skip these cases.

*src/index.jsjs*

```js
const image = this.ctx.container.images.base;
const info = await this.ctx.container.inspect();

if (info && info.image !== "" && info.image !== image) {
	await this.ctx.container.destroy();
}

if (!this.ctx.container.running) {
	this.ctx.container.start({
		image,
		instance: "standard-2",
		enableInternet: false,
	});
}
```

*src/index.tsts*

```ts
const image = this.ctx.container.images.base;
const info = await this.ctx.container.inspect();

if (info && info.image !== "" && info.image !== image) {
	await this.ctx.container.destroy();
}

if (!this.ctx.container.running) {
	this.ctx.container.start({
		image,
		instance: "standard-2",
		enableInternet: false,
	});
}
```

Caution

`destroy()` stops the Container immediately. In-progress work and any filesystem changes made since startup are lost. To preserve the filesystem, create a [snapshot](https://developers.cloudflare.com/containers/guides/snapshots/) before you stop the Container. A snapshot is tied to the image it was created from, so you cannot restore it onto the updated image.

#### Replace after draining

To give in-progress work time to finish before upgrading, send `SIGTERM` (`15`) with [`signal()`](https://developers.cloudflare.com/containers/api/durable-object-container/#signal). Handle `SIGTERM` in your container process so it stops accepting new work and exits after finishing active work.

Wait for [`monitor()`](https://developers.cloudflare.com/containers/api/durable-object-container/#monitor) up to a deadline you choose. This example waits up to 30 seconds, then calls [`destroy()`](https://developers.cloudflare.com/containers/api/durable-object-container/#destroy) if the Container is still running. The fallback stops any remaining work before the Container starts with the updated image.

*src/index.jsjs*

```js
const container = this.ctx.container;
if (!container) {
	throw new Error("No container is configured for this Durable Object");
}

const image = container.images.base;
const info = await container.inspect();

if (info && info.image !== "" && info.image !== image) {
	const SIGTERM = 15;
	const drainTimeoutMs = 30_000;
	let drainTimer;

	container.signal(SIGTERM);
	try {
		await Promise.race([
			container.monitor().catch((error) => {
				console.error("Container stopped with an error", error);
			}),
			new Promise((resolve) => {
				drainTimer = setTimeout(resolve, drainTimeoutMs);
			}),
		]);
	} finally {
		if (drainTimer !== undefined) {
			clearTimeout(drainTimer);
		}
	}

	if (container.running) {
		await container.destroy();
	}
}

if (!container.running) {
	container.start({
		image,
		instance: "standard-2",
		enableInternet: false,
	});
}
```

*src/index.tsts*

```ts
const container = this.ctx.container;
if (!container) {
	throw new Error("No container is configured for this Durable Object");
}

const image = container.images.base;
const info = await container.inspect();

if (info && info.image !== "" && info.image !== image) {
	const SIGTERM = 15;
	const drainTimeoutMs = 30_000;
	let drainTimer: ReturnType<typeof setTimeout> | undefined;

	container.signal(SIGTERM);
	try {
		await Promise.race([
			container.monitor().catch((error) => {
				console.error("Container stopped with an error", error);
			}),
			new Promise<void>((resolve) => {
				drainTimer = setTimeout(resolve, drainTimeoutMs);
			}),
		]);
	} finally {
		if (drainTimer !== undefined) {
			clearTimeout(drainTimer);
		}
	}

	if (container.running) {
		await container.destroy();
	}
}

if (!container.running) {
	container.start({
		image,
		instance: "standard-2",
		enableInternet: false,
	});
}
```

### Use an external image

Note

The `durable_object` scheduling policy does not support direct image references from external registries. A named `image` source must use a digest-pinned reference from the Cloudflare managed registry.

To use an image from another registry, pull it and [push it to the Cloudflare managed registry](#use-images-from-other-registries). Then, [get its digest](#get-the-digest-of-a-pushed-image) and configure the resulting digest-pinned reference as a named image.

A named `dockerfile` entry can use an external image in its `FROM` instruction. Authenticate your local Docker installation before deploying if the base image is private.

## Use images with the `default` scheduling policy

Set the singular `image` field to a local Dockerfile or a supported registry reference. Changing this field deploys the new application image through an [application-wide rollout](https://developers.cloudflare.com/containers/configuration/rollouts/).

### Push images during deploy

When running `cf deploy` or `wrangler deploy`, if you point the `image` field in your [Container configuration](https://developers.cloudflare.com/containers/configuration/wrangler/) to a Dockerfile, the CLI builds your container image locally using Docker, then pushes it to a registry run by Cloudflare. This registry is integrated with your Cloudflare account and is backed by [R2](https://developers.cloudflare.com/r2/). All authentication is handled automatically by Cloudflare both when pushing and pulling images.

Provide the path to your Dockerfile:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
  name: "my-container",
  image: { dockerfile: "./Dockerfile" },
});

export default defineConfig({
  worker: {
  	name: "my-container-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		MyContainer: exports.durableObject({
  			storage: "sqlite",
  			container: myContainer,
  		}),
  	},
  },
  containers: [myContainer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"image": "./Dockerfile"
		}
	]
}
```

```toml
[[containers]]
image = "./Dockerfile"
```

Then deploy your Worker with `cf deploy` or `wrangler deploy`. No other image management is necessary.

On subsequent deploys, the CLI only pushes image layers that have changed, which saves space and time.

Note

Docker or a Docker-compatible CLI tool must be running to build and push Dockerfile images. This is not necessary if you are using a pre-built image from a registry.

### Use pre-built container images

With the `default` scheduling policy, Containers support images from the Cloudflare managed registry at `registry.cloudflare.com`, [Docker Hub ↗︎](https://hub.docker.com/), [Amazon ECR ↗︎](https://aws.amazon.com/ecr/), and [Google Artifact Registry ↗︎](https://cloud.google.com/artifact-registry).

Note

Cloudflare does not cache images pulled from Docker Hub, Amazon ECR, or Google Artifact Registry.

Docker Hub pulls may be subject to Docker Hub pull limits or fair-use restrictions. Pulling images from Amazon ECR or Google Artifact Registry may incur cloud provider egress charges.

Note

The `durable_object` scheduling policy does not pull from Docker Hub, Amazon ECR, or Google Artifact Registry, and does not use registry credentials configured with `cf containers registries create` or `wrangler containers registries configure`. Refer to [Use an external image](#use-an-external-image).

#### Use public Docker Hub images

To use a public Docker Hub image, set `image` to a fully qualified Docker Hub image reference in your Worker configuration.

For example:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
  name: "my-container",
  image: { reference: "docker.io/<NAMESPACE>/<REPOSITORY>:<TAG>" },
});

export default defineConfig({
  worker: {
  	name: "my-container-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		MyContainer: exports.durableObject({
  			storage: "sqlite",
  			container: myContainer,
  		}),
  	},
  },
  containers: [myContainer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"image": "docker.io/<NAMESPACE>/<REPOSITORY>:<TAG>"
		}
	]
}
```

```toml
[[containers]]
image = "docker.io/<NAMESPACE>/<REPOSITORY>:<TAG>"
```

Public Docker Hub images do not require registry configuration.

Private Docker Hub images use the private registry configuration flow described next.

If Docker Hub credentials have been configured, those credentials are used to pull both public and private images.

Note

Official Docker Hub images use the `library` namespace. For example, use `docker.io/library/<IMAGE>:<TAG>` instead of `docker.io/<IMAGE>:<TAG>`.

#### Configure private registry credentials

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To use a private image from Docker Hub, Amazon ECR, or Google Artifact Registry with `cf`:

1. Find your [Secrets Store](https://developers.cloudflare.com/secrets-store/) store ID with `cf secrets-store stores list`. If your account does not have a store yet, create one in the [Secrets Store dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/secrets-store/).
2. Store the private registry credential as a secret with the `containers` scope using `cf secrets-store secrets create <STORE_ID> --body "$(cat '<SECRET_FILE>.json')"`.
3. Register the registry with [`cf containers registries create`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#cf-containers-registries-create), passing the store ID, secret name, registry domain, provider `--kind` ( `DockerHub`, `ECR`, or `GAR`), and public credential.

Wrangler

To use a private image from Docker Hub, Amazon ECR, or Google Artifact Registry, run [`wrangler containers registries configure`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#containers-registries-configure) for the registry domain.

Wrangler prompts for the secret and stores it in [Secrets Store](https://developers.cloudflare.com/secrets-store/). If you do not already have a Secrets Store store, Wrangler prompts you to create one first.

Use `--secret-name` to name or reuse a secret, `--secret-store-id` to target a specific Secrets Store store, and `--skip-confirmation` for non-interactive runs. In CI or scripts, pass the secret through `stdin`.

#### Use private Docker Hub images

To create a Docker Hub personal access token:

1. Sign in to [Docker Home ↗︎](https://app.docker.com/).
2. Go to **Account settings** > **Personal access tokens**.
3. Select **Generate new token**.
4. Give the token **Read** access, then copy the token value.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Store the personal access token in Secrets Store with the `containers` scope, then register `docker.io`:

```sh
node --input-type=module -e 'import fs from "node:fs"; fs.writeFileSync("dockerhub-secret.json", JSON.stringify([{ name: "<SECRET_NAME>", value: process.env.DOCKERHUB_PAT, scopes: ["containers"] }]), { mode: 0o600 });'
cf secrets-store secrets create <STORE_ID> --body "$(cat dockerhub-secret.json)"
rm dockerhub-secret.json

cf containers registries create \
  --domain docker.io \
  --kind DockerHub \
  --auth-public-credential <YOUR_DOCKERHUB_USERNAME> \
  --auth-private-credential-store-id <STORE_ID> \
  --auth-private-credential-secret-name <SECRET_NAME>
```

Wrangler

Configure Docker Hub in Wrangler using these values:

- registry domain: `docker.io`
- username flag: `--dockerhub-username=<YOUR_DOCKERHUB_USERNAME>`
- secret: Docker Hub personal access token with read-only access

Interactive:

npmyarnpnpm

```
npx wrangler containers registries configure docker.io --dockerhub-username=<YOUR_DOCKERHUB_USERNAME>
```

```
yarn wrangler containers registries configure docker.io --dockerhub-username=<YOUR_DOCKERHUB_USERNAME>
```

```
pnpm wrangler containers registries configure docker.io --dockerhub-username=<YOUR_DOCKERHUB_USERNAME>
```

CI or scripts:

```bash
printf '%s' "$DOCKERHUB_PAT" | npx wrangler containers registries configure docker.io --dockerhub-username=<YOUR_DOCKERHUB_USERNAME> --secret-name=<SECRET_NAME> --skip-confirmation
```

After you configure the registry, use the same fully qualified Docker Hub image reference shown in [Use public Docker Hub images](#use-public-docker-hub-images).

#### Use private Amazon ECR images

Public ECR images are not supported. To generate the required credentials, create an IAM user with a read-only policy. The following example grants access to all image repositories in AWS account `123456789012` in `us-east-1`.

```json
{
	"Version": "2012-10-17",
	"Statement": [
		{
			"Action": ["ecr:GetAuthorizationToken"],
			"Effect": "Allow",
			"Resource": "*"
		},
		{
			"Effect": "Allow",
			"Action": [
				"ecr:BatchCheckLayerAvailability",
				"ecr:GetDownloadUrlForLayer",
				"ecr:BatchGetImage"
			],
			// arn:${Partition}:ecr:${Region}:${Account}:repository/${Repository-name}
			"Resource": [
				"arn:aws:ecr:us-east-1:123456789012:repository/*"
				// "arn:aws:ecr:us-east-1:123456789012:repository/example-repo"
			]
		}
	]
}
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Store the AWS secret access key in Secrets Store with the `containers` scope, then register the ECR domain with [`cf containers registries create`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#cf-containers-registries-create):

```sh
node --input-type=module -e 'import fs from "node:fs"; fs.writeFileSync("ecr-secret.json", JSON.stringify([{ name: "<SECRET_NAME>", value: process.env.AWS_SECRET_ACCESS_KEY, scopes: ["containers"] }]), { mode: 0o600 });'
cf secrets-store secrets create <STORE_ID> --body "$(cat ecr-secret.json)"
rm ecr-secret.json

cf containers registries create \
  --domain <AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com \
  --kind ECR \
  --auth-public-credential <AWS_ACCESS_KEY_ID> \
  --auth-private-credential-store-id <STORE_ID> \
  --auth-private-credential-secret-name <SECRET_NAME>
```

Wrangler

Configure Amazon ECR in Wrangler using these values:

- registry domain: `<AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com`
- access key flag: `--aws-access-key-id=<AWS_ACCESS_KEY_ID>`
- secret: matching AWS secret access key

After you create the IAM user, use its credentials to [configure the registry in Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/containers/#containers-registries-configure). Wrangler prompts you to create a Secrets Store store if one does not already exist, then stores the secret there.

Interactive:

npmyarnpnpm

```
npx wrangler containers registries configure <AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com --aws-access-key-id=<AWS_ACCESS_KEY_ID>
```

```
yarn wrangler containers registries configure <AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com --aws-access-key-id=<AWS_ACCESS_KEY_ID>
```

```
pnpm wrangler containers registries configure <AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com --aws-access-key-id=<AWS_ACCESS_KEY_ID>
```

CI or scripts:

```bash
printf '%s' "$AWS_SECRET_ACCESS_KEY" | npx wrangler containers registries configure <AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com --aws-access-key-id=<AWS_ACCESS_KEY_ID> --secret-name=<SECRET_NAME> --skip-confirmation
```

After you configure the registry, use the fully qualified Amazon ECR image reference in your Worker configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
  name: "my-container",
  image: {
  	reference:
  		"<AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com/<REPOSITORY>:<TAG>",
  },
});

export default defineConfig({
  worker: {
  	name: "my-container-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		MyContainer: exports.durableObject({
  			storage: "sqlite",
  			container: myContainer,
  		}),
  	},
  },
  containers: [myContainer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"image": "<AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com/<REPOSITORY>:<TAG>"
		}
	]
}
```

```toml
[[containers]]
image = "<AWS_ACCOUNT_ID>.dkr.ecr.<AWS_REGION>.amazonaws.com/<REPOSITORY>:<TAG>"
```

#### Use private Google Artifact Registry images

Caution

Only `*-docker.pkg.dev` hosts are supported. Container Registry hosts such as `gcr.io` and `*.gcr.io` are not supported, because Google has shut down Container Registry.

To generate the required credentials, create a service account with the **Artifact Registry Reader** role and download its JSON key:

1. In the [Google Cloud console ↗︎](https://console.cloud.google.com), go to **IAM & Admin** > **Service Accounts**.
2. Select **Create service account**, then enter a name, ID, and optional description.
3. Grant the service account the **Artifact Registry Reader** role, then select **Done**.
4. Select the service account, then open the **Keys** tab.
5. Select **Add key** > **Create new key**, choose **JSON**, then select **Create**. The key file downloads to your machine.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Base64-encode the service account JSON key file and store it in Secrets Store with the `containers` scope, then register `<REGION>-docker.pkg.dev`. The `--auth-public-credential` value must match the `client_email` field in the service account key:

```sh
node --input-type=module -e 'import fs from "node:fs"; const value = fs.readFileSync("<PATH_TO_KEY>").toString("base64"); fs.writeFileSync("gar-secret.json", JSON.stringify([{ name: "<SECRET_NAME>", value, scopes: ["containers"] }]), { mode: 0o600 });'
cf secrets-store secrets create <STORE_ID> --body "$(cat gar-secret.json)"
rm gar-secret.json

cf containers registries create \
  --domain <REGION>-docker.pkg.dev \
  --kind GAR \
  --auth-public-credential <SERVICE_ACCOUNT_EMAIL> \
  --auth-private-credential-store-id <STORE_ID> \
  --auth-private-credential-secret-name <SECRET_NAME>
```

Wrangler

Configure Google Artifact Registry in Wrangler using these values:

- registry domain: `<REGION>-docker.pkg.dev`
- Google service account email flag: `--gar-email=<SERVICE_ACCOUNT_EMAIL>`
- secret: the service account JSON key

The public credential is the service account email, supplied with `--gar-email`. It must match the `client_email` field in the service account key.

The private credential is the service account JSON key. Provide it through `stdin` (a file path, raw JSON, or base64) or the interactive prompt (a file path or base64). Wrangler stores the key base64-encoded in Secrets Store.

Interactive: Wrangler prompts for the key, where you enter a file path or base64-encoded JSON:

npmyarnpnpm

```
npx wrangler containers registries configure <REGION>-docker.pkg.dev --gar-email=<SERVICE_ACCOUNT_EMAIL>
```

```
yarn wrangler containers registries configure <REGION>-docker.pkg.dev --gar-email=<SERVICE_ACCOUNT_EMAIL>
```

```
pnpm wrangler containers registries configure <REGION>-docker.pkg.dev --gar-email=<SERVICE_ACCOUNT_EMAIL>
```

CI or scripts: Pipe the key through `stdin` (the key contents as raw JSON or base64, or a path to the key file):

```bash
cat <PATH_TO_KEY> | npx wrangler containers registries configure <REGION>-docker.pkg.dev --gar-email=<SERVICE_ACCOUNT_EMAIL> --secret-name=<SECRET_NAME> --skip-confirmation
```

If you have already stored the key in Secrets Store, reference the existing secret and omit the key:

```bash
npx wrangler containers registries configure <REGION>-docker.pkg.dev --gar-email=<SERVICE_ACCOUNT_EMAIL> --secret-name=<EXISTING_SECRET_NAME> --skip-confirmation
```

After you configure the registry, use the fully qualified Google Artifact Registry image reference in your Worker configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
  name: "my-container",
  image: {
  	reference: "<REGION>-docker.pkg.dev/<PROJECT_ID>/<REPOSITORY>/<IMAGE>:<TAG>",
  },
});

export default defineConfig({
  worker: {
  	name: "my-container-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		MyContainer: exports.durableObject({
  			storage: "sqlite",
  			container: myContainer,
  		}),
  	},
  },
  containers: [myContainer],
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "containers": [
    {
      "image": "<REGION>-docker.pkg.dev/<PROJECT_ID>/<REPOSITORY>/<IMAGE>:<TAG>"
    }
  ]
}
```

```toml
[[containers]]
image = "<REGION>-docker.pkg.dev/<PROJECT_ID>/<REPOSITORY>/<IMAGE>:<TAG>"
```

To use an image from a registry not listed above, [push it to the Cloudflare Registry](#use-images-from-other-registries).

Note

With `wrangler dev`, image references from the Cloudflare Registry, Docker Hub, Amazon ECR, and Google Artifact Registry are supported in local development.

With `cf dev` (Vite) and `vite dev`, image references from external registries such as Docker Hub, Amazon ECR, and Google Artifact Registry are supported, but Vite cannot pull directly from the Cloudflare Registry.

If you use a private Docker Hub, Amazon ECR, or Google Artifact Registry image in local development, authenticate to that registry locally, for example with `docker login`.

## Push images to the Cloudflare Registry

Both scheduling policies can use images that you push to the Cloudflare Registry yourself. With the `durable_object` policy, this is required for any image from Docker Hub, Amazon ECR, Google Artifact Registry, or another external registry.

### Use images from other registries

If you want to use a pre-built image from another registry provider, first make sure it exists locally, then push it to the Cloudflare Registry:

```bash
docker pull <PUBLIC_IMAGE>
docker tag <PUBLIC_IMAGE> <IMAGE>:<TAG>
```

Push the local image to the Cloudflare Registry:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf containers push --tag <IMAGE>:<TAG>
```

Wrangler

npmyarnpnpm

```
npx wrangler containers push <IMAGE>:<TAG>
```

```
yarn wrangler containers push <IMAGE>:<TAG>
```

```
pnpm wrangler containers push <IMAGE>:<TAG>
```

Or build and push an image in one step with `--push`:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf containers build . --tag <TAG> --push
```

Wrangler

npmyarnpnpm

```
npx wrangler containers build -p -t <TAG> .
```

```
yarn wrangler containers build -p -t <TAG> .
```

```
pnpm wrangler containers build -p -t <TAG> .
```

This outputs an image registry URI. With the `default` scheduling policy, you can use this tag reference in your Worker configuration:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const myContainer = defineContainer({
  name: "my-container",
  image: {
  	reference: "registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>:<TAG>",
  },
});

export default defineConfig({
  worker: {
  	name: "my-container-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		MyContainer: exports.durableObject({
  			storage: "sqlite",
  			container: myContainer,
  		}),
  	},
  },
  containers: [myContainer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"image": "registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>:<TAG>"
		}
	]
}
```

```toml
[[containers]]
image = "registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>:<TAG>"
```

With the `durable_object` scheduling policy, a named `image` source requires a digest-pinned reference. [Get the digest of the pushed image](#get-the-digest-of-a-pushed-image) first.

### Get the digest of a pushed image

After you push an image, list its repository digests with Docker:

```bash
docker image inspect --format '{{join .RepoDigests "\n"}}' registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>:<TAG>
```

Use the entry that starts with `registry.cloudflare.com/` as a named image source:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const agentComputer = defineContainer({
  name: "agent-computer",
  schedulingPolicy: "durable-object",
  images: {
  	tools: {
  		reference:
  			"registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>@sha256:<DIGEST>",
  	},
  },
});

export default defineConfig({
  worker: {
  	name: "agent-computer",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	exports: {
  		AgentComputer: exports.durableObject({
  			storage: "sqlite",
  			container: agentComputer,
  		}),
  	},
  },
  containers: [agentComputer],
});
```

Wrangler

```jsonc
{
	"containers": [
		{
			"class_name": "AgentComputer",
			"scheduling_policy": "durable_object",
			"images": {
				"tools": {
					"image": "registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>@sha256:<DIGEST>",
				},
			},
		},
	],
}
```

```toml
[[containers]]
class_name = "AgentComputer"
scheduling_policy = "durable_object"

[containers.images.tools]
image = "registry.cloudflare.com/<YOUR_ACCOUNT_ID>/<IMAGE>@sha256:<DIGEST>"
```

### Push images with CI

To use an image built in a continuous integration environment, install `cf` or `wrangler`, then build and push images using `cf containers build . --tag <TAG> --push` or `cf containers push --tag <IMAGE>:<TAG>` (or `wrangler containers build --push` / `wrangler containers push`). With the `durable_object` scheduling policy, [get the digest of the pushed image](#get-the-digest-of-a-pushed-image) before you update your Worker configuration.

## Registry limits

Images are limited in size by available disk of the configured [instance type](https://developers.cloudflare.com/containers/platform/limits/#instance-types) for a Container.

Delete images with `cf containers images delete <IMAGE>:<TAG>` or `wrangler containers images delete <IMAGE>:<TAG>` to free up space, but reverting a Worker to a previous version that uses a deleted image will then error.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/containers/guides/image-management/#page","headline":"Image Management","description":"Configure and update Container images with the durable_object and default scheduling policies.","url":"https://developers.cloudflare.com/containers/guides/image-management/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/guides/image-management/og.png?v=3fd9a8c2d3fb3253","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
