---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for interacting with Cloudflare's Container Platform.
title: Containers
image: https://developers.cloudflare.com/workers/wrangler/commands/containers/og.png?v=9e15e65993753696
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Containers

Interact with [Containers](https://developers.cloudflare.com/containers/) using the Cloudflare CLI (`cf`) or Wrangler.

Note

In `cf`, application management commands live under `cf containers applications` (for example, `cf containers applications list` and `cf containers applications instances list --application-id <APPLICATION_ID>`). Pass `--tag <IMAGE:TAG>` to `cf containers push`, and store private registry credentials in [Secrets Store](https://developers.cloudflare.com/secrets-store/) with the `containers` scope before running `cf containers registries create`.

## `containers applications create`

Create a Containers application. Use `scheduling_policy: "default"` for a scheduler-backed application. The Containers scheduler maintains the requested instance count and manages deployment configuration, placement, scaling, versions, and rollouts. Use `scheduling_policy: "durable_object"` for a Durable Object-managed application. Each Durable Object creates and manages the lifecycle of its container instance. Supply `name`, `scheduling_policy`, and `durable_objects`, with optional `configuration` and optional top-level `observability` settings. Deployment configuration, scaling, constraints, versions, and rollouts do not apply.

```sh
cf containers applications create [options]
```

- `--configuration-authorized-keys` `string` The configuration.authorized\_keys field. Provide as a JSON array of objects. Shape: \[{"public\_key": string, "name"?: string}]. ? marks optional keys.
- `--configuration-command` `string` The command that runs when the container starts, passed to the entrypoint. You can override this at run-time. If you override only the command, it gets passed to the default entrypoint specified in the image.
- `--configuration-entrypoint` `string` The entry point for the container, specifying the executable to run when the container starts. You can override this at run-time. If you do, the default command from the image is ignored. Specify both entrypoint and command at run-time to completely replace the image defaults.
- `--configuration-environment-variables` `string` Variant descriptions:
  - Container environment variables.
  - Container environment variables. Start options override matching application variable names. Provide as a JSON array of objects. Shape: \[{"name": string, "value": string}].
- `--configuration-image` `string` Variant descriptions:
  - Image url.
  - Default image for a container started without an explicit image or guest snapshot.
- `--configuration-instance-type` `"lite" | "basic" | "standard-1" | "standard-2" | "standard-3" | "standard-4"` Variant descriptions:
  - `lite`, `basic`, `standard-1`, `standard-2`, `standard-3`, `standard-4`: The instance type configures vCPU, memory, and disk.
  - "lite": 1/16 vCPU, 256 MiB memory, 2 GB disk
  - "basic": 1/4 vCPU, 1 GiB memory, 4 GB disk
  - "standard-1": 1/2 vCPU, 4 GiB memory, 8 GB disk
  - "standard-2": 1 vCPU, 6 GiB memory, 12 GB disk
  - "standard-3": 2 vCPU, 8 GiB memory, 16 GB disk
  - "standard-4": 4 vCPU, 12 GiB memory, 20 GB disk
  - `lite`, `basic`, `standard-1`, `standard-2`, `standard-3`, `standard-4`: Default resource allocation for a container started without an explicit instance.
- `--configuration-observability-logs-enabled` `boolean` The configuration.observability.logs.enabled field
- `--configuration-disk-size-mb` `number` The configuration.disk.size\_mb field
- `--configuration-memory-mib` `number` Default memory allocation, in MiB. Cannot be combined with instance\_type.
- `--configuration-vcpu` `number` Default vCPU allocation. Cannot be combined with instance\_type.
- `--configuration-wrangler-ssh-enabled` `boolean` The configuration.wrangler\_ssh.enabled field
- `--configuration-wrangler-ssh-port` `number` The configuration.wrangler\_ssh.port field
- `--constraints-jurisdiction` `string` Restricts placement to datacenters in the selected jurisdiction. Choose "eu", "fedramp", or "us". When combined with regions, EU supports EEUR and WEUR while FedRAMP and US support ENAM and WNAM.
- `--constraints-regions` `string` The constraints.regions field
- `--durable-objects-namespace-id` `string` The namespace ID of the durable object namespace to use for this application.
- `--durable-objects-class-name` `string` The class name of the durable object.
- `--durable-objects-script-name` `string` The script name where the durable object class is defined.
- `--instances` `number` The initial number of deployments to create.
- `--max-instances` `number` Sets the maximum number of instances that the application can run.
- `--name` `string` required

  The name for this application.
- `--observability-logs-enabled` `boolean` The observability.logs.enabled field
- `--rollout-active-grace-period` `number` Grace period for active instances to stay alive before becoming eligible for shutdown signal due to a rollout, in seconds. Defaults to 0.
- `--scheduling-policy` `"default" | "durable_object"` required

  Variant descriptions:
  - `default`: Selects a scheduler-backed application. Use `default` when the Containers scheduler should maintain the requested number of instances and manage deployment configuration, placement, scaling, versions, and rollouts.
  - `durable_object`: Selects a Durable Object-managed application. Each Durable Object creates and manages the lifecycle of its container instance. Configure application-wide observability settings here. Deployment configuration, scaling, placement constraints, versions, and rollouts do not apply.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `containers applications delete`

Deletes a single application by id.

```sh
cf containers applications delete <application-id>
```

- `<APPLICATION-ID>` `string` required

  An Application ID represents an identifier of an application.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `containers applications edit`

Modifies a single application by id. Durable Object-managed application settings are published to runtime metadata without creating deployments or rollouts. Top-level `observability` for these applications supports only `logs.enabled`. The supported fields depend on the existing application's scheduling policy. For scheduler-backed applications, changes that replace instance deployment configuration, including the image, require a rollout.

```sh
cf containers applications edit <application-id> [options]
```

- `<APPLICATION-ID>` `string` required

  An Application ID represents an identifier of an application.
- `--configuration-authorized-keys` `string` The configuration.authorized\_keys field. Provide as a JSON array of objects. Shape: \[{"public\_key": string, "name"?: string}]. ? marks optional keys.
- `--configuration-wrangler-ssh-enabled` `boolean` The configuration.wrangler\_ssh.enabled field
- `--configuration-wrangler-ssh-port` `number` The configuration.wrangler\_ssh.port field
- `--constraints-jurisdiction` `string` Restricts placement to datacenters in the selected jurisdiction. Choose "eu", "fedramp", or "us". When combined with regions, EU supports EEUR and WEUR while FedRAMP and US support ENAM and WNAM.
- `--constraints-regions` `string` The constraints.regions field
- `--max-instances` `number` Maximum number of instances that an autoscaling application can run.
- `--observability-logs-enabled` `boolean` The observability.logs.enabled field
- `--rollout-active-grace-period` `number` Grace period for active instances to stay alive before becoming eligible for shutdown signal due to a rollout, in seconds. Defaults to 0.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `containers applications get`

Returns a single application by id.

```sh
cf containers applications get <application-id>
```

- `<APPLICATION-ID>` `string` required

  An Application ID represents an identifier of an application.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers applications instances get`

Returns a container instance belonging to an application.

```sh
cf containers applications instances get <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  A container instance ID (64-character hex Durable Object actor ID).
- `--application-id` `string` required

  An Application ID represents an identifier of an application.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers applications instances list`

Lists container instances belonging to an application.

```sh
cf containers applications instances list [options]
```

- `--application-id` `string` required

  An Application ID represents an identifier of an application.
- `--per-page` `number` Maximum number of instances to return per page. Defaults to 100.
- `--page-token` `string` Opaque token from a previous response to retrieve the next page.
- `--state` `"active" | "not-active"` Filters instances by lifecycle state. `active` includes provisioning, running, and stopping instances; `not-active` includes stopped and failed instances. When omitted, all instances are returned.
- `--name-prefix` `string` Filter instances by a case-sensitive name prefix, falling back to the actor ID when no name is known. Keep the same prefix when using a page token.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers applications list`

Lists all the applications that are associated with your account.

```sh
cf containers applications list [options]
```

- `--per-page` `number` Maximum number of applications to return per page. Defaults to all, or 100 when `page_token` is set.
- `--page-token` `string` Opaque token from a previous response to retrieve the next page.
- `--name` `string` Filter applications by name.
- `--image` `string` Filter applications by image.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers applications rollouts create`

Creates a rollout to update the application's configuration across instances with minimal downtime. Rollouts apply only to scheduler-backed applications with `scheduling_policy: "default"`. Versions and rollouts do not apply to applications with `scheduling_policy: "durable_object"`.

```sh
cf containers applications rollouts create <application-id> [options]
```

- `<APPLICATION-ID>` `string` required

  An Application ID represents an identifier of an application.
- `--description` `string` required

  Description of the rollout process.
- `--kind` `"full_auto" | "full_manual"` default: full\_auto

  Kind of the rollout process. Defaults to "full\_auto".
  - "full\_auto": For rolling rollouts, starts progressing steps upon rollout creation. For new\_instances rollouts, advances percentage targets automatically after target-version health is observed.
  - "full\_manual": Requires manually progressing each step in the rollout using the UpdateRollout's action parameter.
- `--percentage` `number` Initial target version percentage (0-100). Version sync actively replaces instances to match. Required when strategy is "new\_instances" and kind is "full\_manual". When strategy is "new\_instances" and kind is "full\_auto", omitted percentage starts at 10% or the smallest percentage that targets at least one instance. Unused for "rolling".
- `--step-percentage` `number` Percentage of rollout to increase in each step when "steps" is absent. Applicable values: 5, 10, 20, 25, 50, 100. These create rollouts with 20, 10, 5, 4, 2, 1 steps respectively. Only valid for "rolling" strategy.
- `--steps` `string` Steps defining the rollout process, used when "step\_percentage" is absent. Specify only one of "step\_percentage" or "steps" when creating a rollout. "steps" allow granular control over each step. Only valid for "rolling" strategy. Provide as a JSON array of objects. Shape: \[{"description": string, "step\_size": {...}}].
- `--strategy` `"rolling" | "new_instances"` required

  Strategy used for the rollout.
  - "rolling": Step-based rollout with health gates. Actively replaces instances to reach each step's target percentage.
  - "new\_instances": Percentage control over version distribution. Version sync actively replaces instances to match the configured percentage. The "full\_auto" kind advances through fixed percentage targets after target-version health is observed.
- `--target-configuration-authorized-keys` `string` The target\_configuration.authorized\_keys field. Provide as a JSON array of objects. Shape: \[{"public\_key": string, "name"?: string}]. ? marks optional keys.
- `--target-configuration-command` `string` The command that runs when the container starts, passed to the entrypoint. You can override this at run-time. If you override only the command, it gets passed to the default entrypoint specified in the image.
- `--target-configuration-entrypoint` `string` The entry point for the container, specifying the executable to run when the container starts. You can override this at run-time. If you do, the default command from the image is ignored. Specify both entrypoint and command at run-time to completely replace the image defaults.
- `--target-configuration-environment-variables` `string` Container environment variables. Provide as a JSON array of objects. Shape: \[{"name": string, "value": string}].
- `--target-configuration-image` `string` Image url.
- `--target-configuration-instance-type` `"lite" | "basic" | "standard-1" | "standard-2" | "standard-3" | "standard-4"` default: lite

  The instance type configures vCPU, memory, and disk.
  - "lite": 1/16 vCPU, 256 MiB memory, 2 GB disk
  - "basic": 1/4 vCPU, 1 GiB memory, 4 GB disk
  - "standard-1": 1/2 vCPU, 4 GiB memory, 8 GB disk
  - "standard-2": 1 vCPU, 6 GiB memory, 12 GB disk
  - "standard-3": 2 vCPU, 8 GiB memory, 16 GB disk
  - "standard-4": 4 vCPU, 12 GiB memory, 20 GB disk
- `--target-configuration-observability-logs-enabled` `boolean` The target\_configuration.observability.logs.enabled field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `containers applications versions list`

Returns configuration history for applications with `scheduling_policy: "default"` and for Durable Object applications with versioning enabled.

```sh
cf containers applications versions list [options]
```

- `--application-id` `string` required

  An Application ID represents an identifier of an application.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers build`

Build a Container image from a Dockerfile.

```sh
cf containers build <path> --tag <name:tag> [--push]
```

- `<PATH>` `string` required

  Directory containing the Dockerfile to build
- `--tag` `string` required

  Name and optional tag for the built image
- `--push` `boolean` default: false

  Push the built image to Cloudflare's managed registry
- `--path-to-docker` `string` Path to the Docker binary if it is not on PATH
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `containers images delete`

Delete an image tag in the Cloudflare managed registry.

```sh
cf containers images delete <image:tag> [--force]
```

- `<IMAGE>` `string` required

  Image and tag to delete, of the form IMAGE:TAG
- `--force` `boolean` default: false

  Skip the deletion confirmation prompt
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `containers images list`

List images in the Cloudflare managed registry.

```sh
cf containers images list [--filter <regex>]
```

- `--filter` `string` Regex to filter repository names
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `containers images prepare`

Idempotently starts or observes preparation of the runtime artifacts required to run one digest-pinned managed container image on Cloudflare's network. Returns 202 while durable preparation continues and 200 when the image is ready or preparation has reached a terminal error.

```sh
cf containers images prepare [options]
```

- `--image` `string` required

  Image url.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `containers push`

Push an existing local Docker image to Cloudflare's managed registry.

```sh
cf containers push --tag <name:tag>
```

- `--tag` `string` required

  Tag of the local image to push
- `--path-to-docker` `string` Path to the Docker binary if it is not on PATH
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `containers registries create`

Registers credentials for a supported private external image registry so Containers can pull images from it. This endpoint does not create a registry or upload an image. Public Docker Hub images and images in the Cloudflare managed registry do not require this configuration. Refer to [Image management](https://developers.cloudflare.com/containers/platform-details/image-management/) for supported registries and instructions for storing registry credentials.

```sh
cf containers registries create [options]
```

- `--auth-private-credential-secret-name` `string` required

  Name of the secret within the store.
- `--auth-private-credential-store-id` `string` required

  Identifier of the Secrets Store containing the secret.
- `--auth-public-credential` `string` required

  The non-secret part of the registry credential: an AWS access key ID for ECR, a username for Docker Hub, or a service account email for Google Artifact Registry.
- `--domain` `string` required

  Hostname of the private registry, without a scheme or image path. Supported hostnames are `docker.io`, AWS ECR hostnames, and Google Artifact Registry `*-docker.pkg.dev` hostnames.
- `--is-public` `boolean` Omit this field or set it to `false`. Public Docker Hub images do not require registry configuration and cannot be added with this endpoint.
- `--kind` `"ECR" | "DockerHub" | "GAR"` required

  Registry provider. This must match `domain`: `DockerHub` for `docker.io`, `ECR` for AWS ECR, or `GAR` for Google Artifact Registry.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `containers registries credentials generate`

Generates credentials for accessing a configured container image registry.

```sh
cf containers registries credentials generate <domain> [options]
```

- `<DOMAIN>` `string` required

  The domain to get credentials for.
- `--expiration-minutes` `number` The number of minutes Cloudflare managed registry credentials stay valid. Required for managed registries and must remain positive. Cloudflare ignores this value for external registries.
- `--permissions` `string` The permissions for Cloudflare managed registry credentials. Required for managed registries. Cloudflare ignores this value for external registries.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `containers registries delete`

Delete a registry from the account, this will prevent Containers from pulling images from the registry.

```sh
cf containers registries delete <domain>
```

- `<DOMAIN>` `string` required

  The domain to delete.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `containers registries list`

Get the list of configured registries in the account.

```sh
cf containers registries list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers snapshots delete`

Deletes a snapshot and its data from the managed registry it was saved in. Some snapshots can't be deleted while other snapshots are built on them, and no snapshot can be deleted while a container lazy loads it. A large snapshot may take longer than one request to delete. The request then answers 202 and the deletion continues on its own; repeating the request reports its progress and can speed it up. A 404 after a 202 means the deletion finished.

```sh
cf containers snapshots delete <snapshot-id> [options]
```

- `<SNAPSHOT-ID>` `string` required

  The ID of a snapshot.
- `--jurisdiction` `"eu" | "fedramp" | "us"` The jurisdiction of the managed registry that holds the snapshot. Without it, the snapshot is deleted from the default managed registry.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `containers snapshots get`

Returns a snapshot from the managed registry it was saved in.

```sh
cf containers snapshots get <snapshot-id> [options]
```

- `<SNAPSHOT-ID>` `string` required

  The ID of a snapshot.
- `--jurisdiction` `"eu" | "fedramp" | "us"` The jurisdiction of the managed registry that holds the snapshot. Without it, the default managed registry is read.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers snapshots list`

Lists the account's snapshots in a managed registry, by application and newest first within each. A new snapshot can take up to a minute to appear, and a deleted one to disappear.

```sh
cf containers snapshots list [options]
```

- `--application-id` `string` Only list the snapshots of this application.
- `--per-page` `number` Maximum number of snapshots to return. Defaults to 100.
- `--page-token` `string` Opaque token from a previous response to retrieve the next page.
- `--jurisdiction` `"eu" | "fedramp" | "us"` The jurisdiction of the managed registry to list. Without it, the default managed registry is listed.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `containers ssh`

SSH into a container.

```sh
cf containers ssh <id> [--stdio] [-- <command...>]
```

- `<ID>` `string` required

  ID of the container instance
- `[SSH-COMMAND]` `string` Command and arguments to run in the container
- `--tty` `boolean` Allocate a pseudo-terminal. By default, one is allocated when stdin and stdout are terminals
- `--stdio` `boolean` Proxy SSH traffic over stdin/stdout
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `containers usage`

Get current live resource usage and maximum limits for your account. Usage includes active and assigned instances.

```sh
cf containers usage
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `build`

Build a Container image from a Dockerfile.

```txt
wrangler containers build <PATH> --tag <TAG> [OPTIONS]
```

- `PATH` `string` required
  - Path for the directory containing the Dockerfile to build.
- `-t, --tag` `string` required
  - Name and optionally a tag (format: "name:tag").
- `--path-to-docker` `string` optional
  - Path to your docker binary if it's not on `$PATH`.
  - Default: "docker"
- `-p, --push` `boolean` optional
  - Push the built image to Cloudflare's managed registry.
  - Default: false

### `delete`

Delete a Container (application).

```txt
wrangler containers delete <CONTAINER_ID> [OPTIONS]
```

- `CONTAINER_ID` `string` required
  - The ID of the Container to delete.

### `images`

Perform operations on images in your containers registry.

#### `images list`

List images in your containers registry.

```txt
wrangler containers images list [OPTIONS]
```

- `--filter` `string` optional
  - Regex to filter results.
- `--json` `boolean` optional
  - Return output as clean JSON.
  - Default: false

#### `images delete`

Remove an image from your containers registry.

```txt
wrangler containers images delete <IMAGE> [OPTIONS]
```

- `IMAGE` `string` required
  - Image to delete of the form `IMAGE:TAG`

### `registries`

Configure and view registries available to your container. [Read more](https://developers.cloudflare.com/containers/guides/image-management/#using-amazon-ecr-container-images) about our currently supported external registries.

#### `registries list`

List registries your containers are able to use.

```txt
wrangler containers registries list [OPTIONS]
```

- `--json` `boolean` optional
  - Return output as clean JSON.
  - Default: false

#### `registries configure`

Configure a new registry for your account.

```txt
wrangler containers registries configure <DOMAIN> [OPTIONS]
```

- `DOMAIN` `string` required
  - Domain to configure for the registry.
- `--dockerhub-username` `string` optional
  - The Docker Hub username to authenticate with. Use with the `docker.io` domain. The secret is a Docker Hub personal access token.
- `--aws-access-key-id` `string` optional
  - The AWS access key ID to authenticate with. Use with an Amazon ECR domain. The secret is the matching AWS secret access key.
- `--gar-email` `string` optional
  - The Google service account email to authenticate with. Use with a `*-docker.pkg.dev` domain.
- `--secret-store-id` `string` optional
  - The ID of the secret store to use to store the registry credentials
- `--secret-name` `string` optional
  - The name Wrangler should store the registry credentials under

The credential flags are mutually exclusive. Use the one that matches the registry you are configuring.

When run interactively, wrangler will prompt you for your secret and store it in Secrets Store. To run non-interactively, you can send your secret value to wrangler through stdin to have the secret created for you.

#### `registries delete`

Remove a registry configuration from your account.

```txt
wrangler containers registries delete <DOMAIN> [OPTIONS]
```

- `DOMAIN` `string` required
  - domain of the registry to delete

#### `registries credentials`

Generate temporary credentials to push or pull images from the Cloudflare managed registry (`registry.cloudflare.com`).

```txt
wrangler containers registries credentials [OPTIONS]
```

- `--push` `boolean` optional
  - Generate credentials with push permission.
- `--pull` `boolean` optional
  - Generate credentials with pull permission.
- `--expiration-minutes` `number` optional
  - How long the credentials should be valid for (in minutes).
  - Default: 15

At least one of `--push` or `--pull` must be specified.

### `info`

Get information about a specific Container, including top-level details and a list of instances.

```txt
wrangler containers info <CONTAINER_ID> [OPTIONS]
```

- `CONTAINER_ID` `string` required
  - The ID of the Container to get information about.

### `instances`

List all Container instances for a given application. Displays instance ID, name, state, location, version, and creation time.

In interactive mode, results are paginated. Press `Enter` to load the next page or `Esc`/`q` to stop. In non-interactive environments (for example, when piping output or running in CI), all pages are fetched automatically.

Use the `--json` flag to return output as a flat JSON array. Each element contains the fields `id`, `name`, `state`, `location`, `version`, and `created`. This is also the default output format in non-interactive environments.

```txt
wrangler containers instances <APPLICATION_ID> [OPTIONS]
```

- `APPLICATION_ID` `string` required
  - The UUID of the application to list instances for. Use `wrangler containers list` to find application IDs.
- `--per-page` `number` optional
  - Number of instances per page.
  - Default: 25
- `--json` `boolean` optional
  - Return output as clean JSON.
  - Default: false

For example, to list instances for an application:

```sh
wrangler containers instances 12345678-abcd-1234-abcd-123456789abc
```

```sh
INSTANCE                              NAME        STATE          LOCATION  VERSION  CREATED
a1b2c3d4-e5f6-7890-abcd-ef1234567890  worker-12   running        sfo06     3        2025-06-01T12:00:00Z
b2c3d4e5-f6a7-8901-bcde-f12345678901  worker-47   provisioning   iad01     2        2025-06-01T13:00:00Z
```

To get the same data as JSON:

```sh
wrangler containers instances 12345678-abcd-1234-abcd-123456789abc --json
```

```json
[
	{
		"id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
		"name": "worker-12",
		"state": "running",
		"location": "sfo06",
		"version": 3,
		"created": "2025-06-01T12:00:00Z"
	}
]
```

### `list`

List the Containers in your account.

```txt
wrangler containers list [OPTIONS]
```

### `push`

Push a tagged image to a Cloudflare managed registry, which is automatically integrated with your account.

```txt
wrangler containers push <TAG> [OPTIONS]
```

- `TAG` `string` required
  - The name and tag of the container image to push.
- `--path-to-docker` `string` optional
  - Path to your docker binary if it's not on `$PATH`.
  - Default: "docker"

### `ssh`

Open a shell in a running Container instance. Refer to [SSH](https://developers.cloudflare.com/containers/guides/ssh/) for configuration details.

```txt
wrangler containers ssh <INSTANCE_ID> [OPTIONS]
```

You can also specify a command to run, instead of the default shell. For example:

```txt
wrangler containers ssh <INSTANCE_ID> -- ls -al
```

Wrangler runs the command directly, not through a shell. To use shell syntax, run `sh -c`. Wrangler exits with the exit code of the remote command.

- `INSTANCE_ID` `string` required
  - The ID of the Container instance to connect to.
- `-t, --tty` `boolean` optional
  - Allocate a pseudo-terminal (PTY). By default, Wrangler allocates one when standard input and standard output are terminals. Pass `--no-tty` to never allocate one.
- `--stdio` `boolean` optional
  - Proxy SSH traffic over standard input and standard output. Use this to run Wrangler as an OpenSSH `ProxyCommand`. Refer to [Connect with OpenSSH](https://developers.cloudflare.com/containers/guides/ssh/#connect-with-openssh).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/wrangler/commands/containers/#page","headline":"Containers","description":"Cloudflare CLI (cf) and Wrangler commands for interacting with Cloudflare's Container Platform.","url":"https://developers.cloudflare.com/workers/wrangler/commands/containers/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/wrangler/commands/containers/og.png?v=9e15e65993753696","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
