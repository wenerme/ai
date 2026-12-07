---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Cloud Workload Security resources with the Cloudflare CLI (cf).
title: Cloud workload security CLI commands
image: https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/og.png?v=05fcd94325ca0d87
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloud workload security CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) to manage Cloud Workload Security (CWS) resources. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Workload Security Read** permission (or **Cloud Workload Security Write** to make changes).

Note

`cf zero-trust cws` commands operate on remote Cloudflare resources only (`--local` is not supported).

- `update` commands replace the whole resource. Pass every required value along with your changes.
- To create or update a deployment without Basic Auth credentials, pass `--basic-auth-credential-ids` without a value.
- `rego-metadata create` and `rego-metadata update` do not have an option for the JSON data. Pass the data with `--body`.
- For `tenant-structures nodes bulk-apply`, pass `'[]'` for operations you do not need.
- Pass `-f` ( `--force`) to `delete` and `bulk-apply` commands to skip the confirmation prompt in scripts, CI, or coding agents.

## `zero-trust cws workloads`

Create and manage [workloads](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/configure-policies/#create-a-workload), reusable filters that select groups of requests.

### `zero-trust cws workloads create`

Creates a reusable workload selector from a filter expression.

```sh
cf zero-trust cws workloads create [options]
```

- `--description` `string` Optional free-form description.
- `--filter` `string` required

  Filter expression selecting the requests this workload matches. Maximum 4096 UTF-8 bytes.
- `--name` `string` required

  Human-readable handle; unique per account.
- `--tags` `string` Tags to attach. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws workloads delete`

Deletes the workload if it is not targeted by a policy set. When policy sets still reference it, the error identifies each policy set by ID and name so those relationships can be removed first.

```sh
cf zero-trust cws workloads delete <workload-id>
```

- `<WORKLOAD-ID>` `string` required

  ID of the workload to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws workloads get`

Returns the workload with the specified ID.

```sh
cf zero-trust cws workloads get <workload-id>
```

- `<WORKLOAD-ID>` `string` required

  ID of the workload to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws workloads list`

Returns a paginated list of workloads in the account.

```sh
cf zero-trust cws workloads list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by workload name (case-insensitive substring match)
- `--policy-set-id` `string` Filter to workloads attached to this policy set
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws workloads update`

Replaces the workload's configuration. Omit tags or use {} to clear them.

```sh
cf zero-trust cws workloads update <workload-id> [options]
```

- `<WORKLOAD-ID>` `string` required

  ID of the workload to update
- `--description` `string` Optional free-form description.
- `--filter` `string` required

  Filter expression selecting the requests this workload matches. Maximum 4096 UTF-8 bytes.
- `--name` `string` required

  Human-readable handle; unique per account.
- `--tags` `string` Replacement tag set. Omit or use {} to clear. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws policies`

Create and manage [policies](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/configure-policies/#create-a-policy) that combine a request filter with a Rego check.

### `zero-trust cws policies create`

Creates a policy from inline Rego source, an entrypoint, and a filter expression.

```sh
cf zero-trust cws policies create [options]
```

- `--description` `string` Optional free-form description.
- `--entrypoint` `string` required

  Non-function rule declared in rego\_source. Evaluation uses data.\<package\_path>.\<entrypoint>.
- `--filter` `string` required

  Filter expression that determines whether this policy applies. Maximum 4096 UTF-8 bytes.
- `--name` `string` required

  Name of the policy
- `--rego-source` `string` required

  Inline Rego source with a package beginning with "policy." Maximum 16384 UTF-8 bytes.
- `--tags` `string` Tags to attach. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws policies delete`

Deletes the policy when no policy set references it. If referenced, the request is rejected with the policy set IDs and names; detach the policy first.

```sh
cf zero-trust cws policies delete <policy-id>
```

- `<POLICY-ID>` `string` required

  ID of the policy to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws policies get`

Returns the policy with the specified ID.

```sh
cf zero-trust cws policies get <policy-id>
```

- `<POLICY-ID>` `string` required

  ID of the policy to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws policies list`

Returns a paginated list of policies in the account.

```sh
cf zero-trust cws policies list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by policy name (case-insensitive substring match)
- `--policy-set-id` `string` Filter to policies attached to (members of) this policy set
- `--package-path` `string` Filter by package path (case-sensitive literal substring match)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws policies update`

Replaces the policy's configuration. Omit tags or use {} to clear them.

```sh
cf zero-trust cws policies update <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  ID of the policy to update
- `--description` `string` Optional free-form description.
- `--entrypoint` `string` required

  Non-function rule declared in rego\_source. Evaluation uses data.\<package\_path>.\<entrypoint>.
- `--filter` `string` required

  Filter expression that determines whether this policy applies. Maximum 4096 UTF-8 bytes.
- `--name` `string` required

  Name of the policy
- `--rego-source` `string` required

  Inline Rego source with a package beginning with "policy." Maximum 16384 UTF-8 bytes.
- `--tags` `string` Replacement tag set. Omit or use {} to clear. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws policy-sets`

Create and manage [policy sets](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/configure-policies/#create-a-policy-set) that group policies and define their workload scope.

### `zero-trust cws policy-sets create`

Creates a policy set containing the specified policies and workload targets.

```sh
cf zero-trust cws policy-sets create [options]
```

- `--description` `string` Optional free-form description.
- `--exclude-workload-ids` `string` Workload IDs that exclude matching requests. Exclusions take precedence.
- `--include-workload-ids` `string` Workload IDs that include matching requests. Empty or omitted includes all requests before exclusions.
- `--name` `string` required

  Name of the policy set
- `--policies` `string` required

  Policies to include with per-membership enforcement mode. Provide as a JSON array of objects, null, or @path/to/file.json. Shape: \[{"policy\_id": string, "enforce"?: boolean}]. ? marks optional keys.
- `--tags` `string` Tags to attach. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws policy-sets delete`

Deletes the policy set if it is not attached to a deployment, then removes its policy and workload membership rows. When deployments still reference it, the error identifies each deployment by ID and name so those relationships can be removed first. Referenced policies and workloads remain.

```sh
cf zero-trust cws policy-sets delete <policy-set-id>
```

- `<POLICY-SET-ID>` `string` required

  ID of the policy set to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws policy-sets get`

Returns the policy set with the specified ID.

```sh
cf zero-trust cws policy-sets get <policy-set-id>
```

- `<POLICY-SET-ID>` `string` required

  ID of the policy set to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws policy-sets list`

Returns a paginated list of policy sets in the account.

```sh
cf zero-trust cws policy-sets list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by policy set name (case-insensitive substring match)
- `--deployment-id` `string` Filter to policy sets attached to this deployment
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws policy-sets update`

Replaces the policy set's configuration. Omit tags or use {} to clear them.

```sh
cf zero-trust cws policy-sets update <policy-set-id> [options]
```

- `<POLICY-SET-ID>` `string` required

  ID of the policy set to update
- `--description` `string` Optional free-form description.
- `--exclude-workload-ids` `string` Replacement set of excluded workload IDs. Exclusions take precedence.
- `--include-workload-ids` `string` Replacement set of included workload IDs. Empty or omitted includes all requests before exclusions.
- `--name` `string` required

  Name of the policy set
- `--policies` `string` required

  Replacement set of policies with per-membership enforcement mode. Provide as a JSON array of objects, null, or @path/to/file.json. Shape: \[{"policy\_id": string, "enforce"?: boolean}]. ? marks optional keys.
- `--tags` `string` Replacement tag set. Omit or use {} to clear. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws deployments`

Create and manage [deployments](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/get-started/#create-a-deployment), the configuration that a CWS proxy loads.

### `zero-trust cws deployments create`

Creates a deployment with the specified policy sets, domain ACL, and basic-auth credentials.

```sh
cf zero-trust cws deployments create [options]
```

- `--basic-auth-credential-ids` `string` required

  IDs of basic-auth credentials to attach
- `--default-mode` `"ALLOW" | "BLOCK"` required

  Default traffic mode: ALLOW or BLOCK
- `--description` `string` Optional free-form description.
- `--domain-acl-id` `string` ID of the domain ACL to attach (omit or null for none)
- `--name` `string` required

  Name of the deployment
- `--on-error-action` `"BLOCK" | "SKIP"` default: BLOCK

  Action for runtime Rego errors. Omit to use BLOCK.
- `--policy-set-ids` `string` required

  IDs of policy sets to attach
- `--rego-raise-error` `boolean` default: true

  Whether OPA builtin failures are raised as runtime evaluation errors. Omit to use the default true value.
- `--tags` `string` Tags to attach. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws deployments delete`

Deletes the deployment and detaches its associated resources. The resources are not deleted.

```sh
cf zero-trust cws deployments delete <deployment-id>
```

- `<DEPLOYMENT-ID>` `string` required

  ID of the deployment to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws deployments get`

Returns the deployment with the specified ID.

```sh
cf zero-trust cws deployments get <deployment-id>
```

- `<DEPLOYMENT-ID>` `string` required

  ID of the deployment to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws deployments list`

Returns a paginated list of deployments in the account.

```sh
cf zero-trust cws deployments list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by deployment name (case-insensitive substring match)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws deployments update`

Replaces the deployment's mutable configuration and resource attachments.

```sh
cf zero-trust cws deployments update <deployment-id> [options]
```

- `<DEPLOYMENT-ID>` `string` required

  ID of the deployment to update
- `--basic-auth-credential-ids` `string` required

  Replacement set of basic-auth credential IDs
- `--default-mode` `"ALLOW" | "BLOCK"` required

  Default traffic mode: ALLOW or BLOCK
- `--description` `string` Optional free-form description.
- `--domain-acl-id` `string` ID of the domain ACL to attach (omit or null to clear)
- `--name` `string` required

  Name of the deployment
- `--on-error-action` `"BLOCK" | "SKIP"` Action for runtime Rego errors. Omit to reset to BLOCK.
- `--policy-set-ids` `string` required

  Replacement set of policy set IDs
- `--rego-raise-error` `boolean` Whether OPA builtin failures are raised as runtime evaluation errors. Omit to reset to true.
- `--tags` `string` Replacement tag set. Omit or use {} to clear. Keys are limited to 256 UTF-8 bytes and values to 1024 UTF-8 bytes. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws domain-acls`

Create and manage [domain ACLs](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/manage-traffic-scope/#create-a-domain-acl) that control which destinations a deployment can reach.

### `zero-trust cws domain-acls create`

Creates a domain access control list with its default action and entries.

```sh
cf zero-trust cws domain-acls create [options]
```

- `--default-action` `"ALLOW" | "BLOCK"` required

  Default action when no entry matches
- `--entries` `string` required

  Domain entries for this ACL. Each domain must appear at most once. Provide as a JSON array of objects, null, or @path/to/file.json. Shape: \[{"action": "ALLOW" | "BLOCK", "domain": string}].
- `--name` `string` required

  Name of the domain ACL
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws domain-acls delete`

Deletes the domain ACL if it is not attached to a deployment.

```sh
cf zero-trust cws domain-acls delete <domain-acl-id>
```

- `<DOMAIN-ACL-ID>` `string` required

  ID of the domain ACL to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws domain-acls get`

Returns the domain access control list with the specified ID.

```sh
cf zero-trust cws domain-acls get <domain-acl-id>
```

- `<DOMAIN-ACL-ID>` `string` required

  ID of the domain ACL to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws domain-acls list`

Returns a paginated list of domain access control lists in the account.

```sh
cf zero-trust cws domain-acls list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by domain ACL name (case-insensitive substring match)
- `--deployment-id` `string` Filter to domain ACLs attached to this deployment
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws domain-acls update`

Replaces the domain access control list's name, default action, and entries.

```sh
cf zero-trust cws domain-acls update <domain-acl-id> [options]
```

- `<DOMAIN-ACL-ID>` `string` required

  ID of the domain ACL to update
- `--default-action` `"ALLOW" | "BLOCK"` required

  Default action when no entry matches
- `--entries` `string` required

  Replacement set of domain entries. Each domain must appear at most once. Provide as a JSON array of objects, null, or @path/to/file.json. Shape: \[{"action": "ALLOW" | "BLOCK", "domain": string}].
- `--name` `string` required

  Name of the domain ACL
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws basic-auth-credentials`

Create [Basic Auth credentials](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/manage-traffic-scope/#create-a-basic-auth-credential) for clients that use the proxy, and add, list, and delete their password secrets.

### `zero-trust cws basic-auth-credentials create`

Creates a basic-auth credential with the specified username.

```sh
cf zero-trust cws basic-auth-credentials create [options]
```

- `--username` `string` required

  Login presented by the client. Printable ASCII only, excluding space and colon.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws basic-auth-credentials delete`

Deletes the credential and its secrets if it is not attached to a deployment.

```sh
cf zero-trust cws basic-auth-credentials delete <credential-id>
```

- `<CREDENTIAL-ID>` `string` required

  ID of the credential to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws basic-auth-credentials get`

Returns the basic-auth credential with the specified ID.

```sh
cf zero-trust cws basic-auth-credentials get <credential-id>
```

- `<CREDENTIAL-ID>` `string` required

  ID of the credential to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws basic-auth-credentials list`

Returns a paginated list of basic-auth credentials in the account.

```sh
cf zero-trust cws basic-auth-credentials list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"username" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--username` `string` Filter by username (case-insensitive substring match)
- `--deployment-id` `string` Filter to credentials attached to this deployment
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws basic-auth-credentials secrets create`

Adds a password secret to the credential.

```sh
cf zero-trust cws basic-auth-credentials secrets create <credential-id> [options]
```

- `<CREDENTIAL-ID>` `string` required

  ID of the parent credential
- `--expires-at` `string` Optional deactivation deadline (RFC 3339). Omit or null for no expiry.
- `--password` `string` required

  Password stored only as a one-way hash and never returned. Maximum 72 UTF-8 bytes.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws basic-auth-credentials secrets delete`

Deletes the specified secret from the credential.

```sh
cf zero-trust cws basic-auth-credentials secrets delete <secret-id> [options]
```

- `<SECRET-ID>` `string` required

  ID of the secret to delete
- `--credential-id` `string` required

  ID of the parent credential
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws basic-auth-credentials secrets get`

Returns the specified secret's metadata without exposing its password or hash.

```sh
cf zero-trust cws basic-auth-credentials secrets get <secret-id> [options]
```

- `<SECRET-ID>` `string` required

  ID of the secret to retrieve
- `--credential-id` `string` required

  ID of the parent credential
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws basic-auth-credentials secrets list`

Returns a paginated list of secrets belonging to the credential.

```sh
cf zero-trust cws basic-auth-credentials secrets list [options]
```

- `--credential-id` `string` required

  ID of the parent credential
- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"created_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust cws rego-modules`

Create and manage [Rego modules](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/#create-a-rego-module) that hold reusable library code.

### `zero-trust cws rego-modules create`

Creates a library Rego module and derives its package path from the source.

```sh
cf zero-trust cws rego-modules create [options]
```

- `--name` `string` required

  Name of the Rego module (unique per account)
- `--rego-source` `string` required

  Library Rego source with a package beginning with "lib." Maximum 16384 UTF-8 bytes.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws rego-modules delete`

Deletes the module if no policy or library references its rules.

```sh
cf zero-trust cws rego-modules delete <rego-module-id>
```

- `<REGO-MODULE-ID>` `string` required

  ID of the Rego module to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws rego-modules get`

Returns the library Rego module with the specified ID.

```sh
cf zero-trust cws rego-modules get <rego-module-id>
```

- `<REGO-MODULE-ID>` `string` required

  ID of the Rego module to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws rego-modules list`

Returns a paginated list of library Rego modules in the account.

```sh
cf zero-trust cws rego-modules list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by Rego module name (case-insensitive substring match)
- `--package-path` `string` Filter by package path (case-sensitive literal substring match)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws rego-modules update`

Replaces the module and validates policies and libraries that depend on it.

```sh
cf zero-trust cws rego-modules update <rego-module-id> [options]
```

- `<REGO-MODULE-ID>` `string` required

  ID of the Rego module to update
- `--name` `string` required

  Name of the Rego module (unique per account)
- `--rego-source` `string` required

  Library Rego source with a package beginning with "lib." Maximum 16384 UTF-8 bytes.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws rego-metadata`

Create and manage [Rego metadata](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/#create-rego-metadata), shared JSON values that policies can read.

### `zero-trust cws rego-metadata create`

Creates a JSON document that Rego can access through its import path.

```sh
cf zero-trust cws rego-metadata create [options]
```

- `--import-path` `string` required

  Unique Rego import path in the form metadata.\<segment>, with one alphanumeric or underscore segment. Reference it as data.\<import\_path>.
- `--name` `string` required

  Name of the rego metadata document (unique per account)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws rego-metadata delete`

Deletes the specified Rego metadata document.

```sh
cf zero-trust cws rego-metadata delete <rego-metadata-id>
```

- `<REGO-METADATA-ID>` `string` required

  ID of the rego metadata document to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws rego-metadata get`

Returns the Rego metadata document with the specified ID.

```sh
cf zero-trust cws rego-metadata get <rego-metadata-id>
```

- `<REGO-METADATA-ID>` `string` required

  ID of the rego metadata document to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws rego-metadata list`

Returns a paginated list of Rego metadata documents in the account.

```sh
cf zero-trust cws rego-metadata list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by rego metadata name (case-insensitive substring match)
- `--import-path` `string` Filter by import path (case-sensitive literal substring match)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws rego-metadata update`

Replaces the metadata document's name, import path, and JSON data.

```sh
cf zero-trust cws rego-metadata update <rego-metadata-id> [options]
```

- `<REGO-METADATA-ID>` `string` required

  ID of the rego metadata document to update
- `--import-path` `string` required

  Unique Rego import path in the form metadata.\<segment>, with one alphanumeric or underscore segment. Reference it as data.\<import\_path>.
- `--name` `string` required

  Name of the rego metadata document (unique per account)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust cws tenant-structures`

Create and manage [tenant structures](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/#create-a-tenant-structure) and their nodes.

### `zero-trust cws tenant-structures create`

Creates an empty tenant hierarchy for the selected cloud application.

```sh
cf zero-trust cws tenant-structures create [options]
```

- `--application` `"aws" | "cloudflare"` required

  Platform this structure models. Immutable after creation.
- `--import-path` `string` Optional unique Rego mount path in the form tenant.\<application>.\<name>; application must match. Omit to leave unmounted.
- `--name` `string` required

  Human-readable name; unique per account
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws tenant-structures delete`

Deletes the tenant structure and all nodes in its hierarchy.

```sh
cf zero-trust cws tenant-structures delete <structure-id>
```

- `<STRUCTURE-ID>` `string` required

  ID of the tenant structure to delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws tenant-structures get`

Returns the tenant structure with the specified ID.

```sh
cf zero-trust cws tenant-structures get <structure-id>
```

- `<STRUCTURE-ID>` `string` required

  ID of the tenant structure to retrieve
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws tenant-structures list`

Returns a paginated list of tenant structures in the account.

```sh
cf zero-trust cws tenant-structures list [options]
```

- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--name` `string` Filter by tenant structure name (case-insensitive substring match)
- `--import-path` `string` Filter by import path (case-sensitive literal substring match)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws tenant-structures nodes bulk-apply`

Atomically validates and applies 1 to 500 unordered node operations. Creates may reference new parents but cannot reuse a native\_id deleted in the same batch. Maximum body size: 1 MiB.

```sh
cf zero-trust cws tenant-structures nodes bulk-apply [options]
```

- `--structure-id` `string` required

  ID of the parent tenant structure
- `--creates` `string` required

  Nodes to create; parents may be created elsewhere in this request. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"native\_id": string, "node\_kind": string, "name"?: string, "parent"?: string}]. ? marks optional keys.
- `--deletes` `string` required

  Nodes to delete; every descendant that will not be reparented must also be deleted. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--updates` `string` required

  Nodes whose mutable fields should be fully replaced. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string, "name"?: string, "parent"?: string}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws tenant-structures nodes create`

Adds a validated cloud-native node to the tenant hierarchy.

```sh
cf zero-trust cws tenant-structures nodes create <structure-id> [options]
```

- `<STRUCTURE-ID>` `string` required

  ID of the parent tenant structure
- `--name` `string` Display name (e.g. an OU or account name), mutable. Optional; empty by default.
- `--native-id` `string` required

  Cloud-native identifier of this node, unique within the structure; the parent-reference target. Shape depends on the structure's application. Immutable after create.
- `--node-kind` `string` required

  Position in the tree. Legal values depend on the structure's application (aws: root/ou/account; cloudflare: org/account/zone). At most one root per structure. Immutable after create.
- `--parent` `string` Native ID of this node's parent. Required for non-root nodes and omitted for the root. The parent must be in the same structure and able to contain this node kind.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws tenant-structures nodes delete`

Deletes a childless node from the tenant hierarchy.

```sh
cf zero-trust cws tenant-structures nodes delete <node-id> [options]
```

- `<NODE-ID>` `string` required

  ID of the node to delete
- `--structure-id` `string` required

  ID of the parent tenant structure
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust cws tenant-structures nodes get`

Returns the tenant node with the specified ID.

```sh
cf zero-trust cws tenant-structures nodes get <node-id> [options]
```

- `<NODE-ID>` `string` required

  ID of the node to retrieve
- `--structure-id` `string` required

  ID of the parent tenant structure
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws tenant-structures nodes list`

Returns a paginated list of nodes in the tenant structure.

```sh
cf zero-trust cws tenant-structures nodes list [options]
```

- `--structure-id` `string` required

  ID of the parent tenant structure
- `--cursor` `string` Pagination cursor from previous response
- `--per-page` `number` Number of items per page (1-100, default 20)
- `--order` `"name" | "created_at" | "updated_at"` Field to order results by (default: created\_at)
- `--direction` `"asc" | "desc"` Sort direction (default: asc)
- `--node-kind` `string` Filter by exact node kind
- `--native-id` `string` Filter by exact cloud-native identifier
- `--name` `string` Filter by node name (case-insensitive substring match)
- `--parent` `string` Filter by exact parent native ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust cws tenant-structures nodes update`

Updates the node's display name or parent while preserving its immutable identity fields.

```sh
cf zero-trust cws tenant-structures nodes update <node-id> [options]
```

- `<NODE-ID>` `string` required

  ID of the node to update
- `--structure-id` `string` required

  ID of the parent tenant structure
- `--name` `string` Display name (e.g. an OU or account name), mutable. Optional; empty by default.
- `--native-id` `string` required

  Cloud-native identifier of this node, unique within the structure; the parent-reference target. Shape depends on the structure's application. Immutable after create.
- `--node-kind` `string` required

  Position in the tree. Legal values depend on the structure's application (aws: root/ou/account; cloudflare: org/account/zone). At most one root per structure. Immutable after create.
- `--parent` `string` Native ID of this node's parent. Required for non-root nodes and omitted for the root. The parent must be in the same structure and able to contain this node kind.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust cws tenant-structures update`

Updates the tenant structure's name and import path; its application remains immutable.

```sh
cf zero-trust cws tenant-structures update <structure-id> [options]
```

- `<STRUCTURE-ID>` `string` required

  ID of the tenant structure to update
- `--application` `"aws" | "cloudflare"` required

  Platform this structure models. Must match the existing value.
- `--import-path` `string` Optional unique Rego mount path in the form tenant.\<application>.\<name>; application must match. Omit to clear.
- `--name` `string` required

  Human-readable name; unique per account
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#page","headline":"Cloud workload security CLI commands","description":"Manage Cloud Workload Security resources with the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/og.png?v=05fcd94325ca0d87","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
