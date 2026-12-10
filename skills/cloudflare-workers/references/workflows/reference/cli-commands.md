---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for managing, deploying, and interacting with Cloudflare Workflows.
title: CLI commands
image: https://developers.cloudflare.com/workflows/reference/cli-commands/og.png?v=5e65392896bc6148
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workflows/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Workflows commands in the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) manage deployed Workflows and their instances from the command line. Pass an explicit instance ID (from `cf workflows instances list --workflow-name <WORKFLOW_NAME>`) to instance commands. For `cf workflows instances pause`, `resume`, `terminate`, and `restart`, also pass `--status` with the value that matches the subcommand (for example, `cf workflows instances pause <INSTANCE_ID> --workflow-name <WORKFLOW_NAME> --status pause`). The `--status` value, not the subcommand, selects the action. To inspect or manage local Workflow instances during `cf dev`, use [Local Explorer](https://developers.cloudflare.com/workflows/build/local-development/#local-explorer).

## `workflows concurrency create`

Creates an account-scoped concurrency key. Limits count steps still in flight from a previously deleted key of the same name.

```sh
cf workflows concurrency create [options]
```

- `--grouped` `boolean` Whether the limit applies to each group value separately. A step names a grouped key as `{ key, group }`. Set on creation and never changes.
- `--limit` `number` required

  Maximum number of steps that may concurrently hold this key. On a grouped key this applies to each group value separately.
- `--name` `string` required

  Unique (per account) name of the concurrency key. Referenced by workflow steps via step config.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows concurrency delete`

Deletes a concurrency key. Fails while any workflow’s latest version references the key. The key disappears immediately, but steps already holding it keep their slots until they finish and still count against a key re-created with the same name.

```sh
cf workflows concurrency delete <key-id>
```

- `<KEY-ID>` `string` required

  Identifier of the concurrency key.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workflows concurrency edit`

Updates the limit of a concurrency key. Applies to instances that start after the change.

```sh
cf workflows concurrency edit <key-id> [options]
```

- `<KEY-ID>` `string` required

  Identifier of the concurrency key.
- `--limit` `number` required

  Maximum number of steps that may concurrently hold this key. On a grouped key this applies to each group value separately.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows concurrency get`

Retrieves a concurrency key and the workflows whose latest version references it.

```sh
cf workflows concurrency get <key-id>
```

- `<KEY-ID>` `string` required

  Identifier of the concurrency key.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows concurrency list`

Lists the account-scoped concurrency keys.

```sh
cf workflows concurrency list [options]
```

- `--per-page` `number` Per page
- `--page` `number` Page
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows delete`

Deletes a Workflow. This only deletes the Workflow and does not delete or modify any Worker associated to this Workflow or bounded to it.

```sh
cf workflows delete <workflow-name>
```

- `<WORKFLOW-NAME>` `string` required

  Workflow name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workflows get`

Retrieves configuration and metadata for a specific workflow.

```sh
cf workflows get <workflow-name>
```

- `<WORKFLOW-NAME>` `string` required

  Workflow name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows instances batch create`

Creates multiple workflow instances in a single batch operation.

```sh
cf workflows instances batch create <workflow-name>
```

- `<WORKFLOW-NAME>` `string` required

  Workflow name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances batch delete`

Deletes multiple workflow instances in a single batch operation.

```sh
cf workflows instances batch delete <workflow-name> [options]
```

- `<WORKFLOW-NAME>` `string` required

  Workflow name
- `--instances` `string` required

  The instances field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances create`

Creates a new instance of a workflow, starting its execution.

```sh
cf workflows instances create <workflow-name> [options]
```

- `<WORKFLOW-NAME>` `string` required

  Workflow name
- `--instance-id` `string` The system reserves IDs that consist of the `cf_` prefix and exactly 64 lowercase hexadecimal characters.
- `--instance-retention-error` `string` Specifies the duration in milliseconds or as a string like '5 minutes'. Accepts a JSON scalar or plain string.
- `--instance-retention-success` `string` Specifies the duration in milliseconds or as a string like '5 minutes'. Accepts a JSON scalar or plain string.
- `--location-hint` `"wnam" | "weur" | "enam" | "eeur" | "apac" | "apac-ne" | "apac-se" | "oc" | "sam" | "afr" | "me"` The location\_hint field
- `--params` `string` JSON-encoded event payload passed into the new instance.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances delete`

Deletes a workflow instance and its stored state.

```sh
cf workflows instances delete <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workflows instances events send`

Sends an event to a running workflow instance to trigger state transitions.

```sh
cf workflows instances events send <event-type> [options]
```

- `<EVENT-TYPE>` `string` required

  Event type
- `--workflow-name` `string` required

  Workflow name
- `--instance-id` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances get`

Retrieves logs and execution status for a specific workflow instance.

```sh
cf workflows instances get <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--simple` `"true" | "false"` When true, omits step details and returns only metadata with step\_count.
- `--order` `"asc" | "desc"` Step ordering: "asc" (default, oldest first) or "desc" (newest first).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows instances list`

Lists all instances of a workflow with their execution status.

```sh
cf workflows instances list [options]
```

- `--workflow-name` `string` required

  Workflow name
- `--page` `number` Deprecated: use `cursor` for pagination instead.
- `--per-page` `number` Per page
- `--cursor` `string` Opaque token for cursor-based pagination. Mutually exclusive with `page`.
- `--direction` `"asc" | "desc"` Defines the direction for cursor-based pagination.
- `--status` `"queued" | "running" | "paused" | "errored" | "terminated" | "complete" | "waitingForPause" | "waiting" | "rollingBack"` Status
- `--start` `string` Accepts ISO 8601 with no timezone offsets and in UTC.
- `--end` `string` Accepts ISO 8601 with no timezone offsets and in UTC.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows instances pause`

Changes the execution status of a workflow instance (e.g., pause, resume, terminate).

```sh
cf workflows instances pause <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--status` `"pause" | "resume" | "terminate" | "restart"` required

  The status field
- `--rollback` `boolean` Run rollback before terminating.
- `--from-count` `number` The from.count field
- `--from-name` `string` The from.name field
- `--from-type` `"do" | "sleep" | "waitForEvent"` The from.type field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances restart`

Changes the execution status of a workflow instance (e.g., pause, resume, terminate).

```sh
cf workflows instances restart <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--status` `"pause" | "resume" | "terminate" | "restart"` required

  The status field
- `--rollback` `boolean` Run rollback before terminating.
- `--from-count` `number` The from.count field
- `--from-name` `string` The from.name field
- `--from-type` `"do" | "sleep" | "waitForEvent"` The from.type field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances resume`

Changes the execution status of a workflow instance (e.g., pause, resume, terminate).

```sh
cf workflows instances resume <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--status` `"pause" | "resume" | "terminate" | "restart"` required

  The status field
- `--rollback` `boolean` Run rollback before terminating.
- `--from-count` `number` The from.count field
- `--from-name` `string` The from.name field
- `--from-type` `"do" | "sleep" | "waitForEvent"` The from.type field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows instances step get`

Retrieves the full, untruncated output for a specific step on a workflow instance. Returns a flat status-shaped JSON body with step `status` ('running' | 'waiting' | 'complete' | 'errored'), `error` (nullable), and `output` (the step value, or null while running/waiting/errored). When the step returned a ReadableStream from step.do, the response is served as 'application/octet-stream' with the raw bytes as the body instead of JSON. A `status='running'` response with non-null `error` indicates the step is currently retrying after a prior attempt failed.

```sh
cf workflows instances step get <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--name` `string` required

  Exact step name from the instance logs response, including the generated counter suffix.
- `--type` `"step" | "waitForEvent"` required

  Step type to disambiguate step.do and waitForEvent entries that share the same name.
- `--attempt` `number` Specific attempt number to retrieve output or error for.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

## `workflows instances terminate`

Changes the execution status of a workflow instance (e.g., pause, resume, terminate).

```sh
cf workflows instances terminate <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  Instance identifier. User-created instances match `^[a-zA-Z0-9_][a-zA-Z0-9-_]*$` (max 100 characters); cron-triggered instances can use a longer, system-generated id derived from the cron expression.
- `--workflow-name` `string` required

  Workflow name
- `--status` `"pause" | "resume" | "terminate" | "restart"` required

  The status field
- `--rollback` `boolean` Run rollback before terminating.
- `--from-count` `number` The from.count field
- `--from-name` `string` The from.name field
- `--from-type` `"do" | "sleep" | "waitForEvent"` The from.type field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows list`

Lists all workflows configured for the account.

```sh
cf workflows list [options]
```

- `--per-page` `number` Per page
- `--page` `number` Page
- `--search` `string` Allows filtering workflows\` name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows settings edit`

Updates only the account-level Workflows settings fields present in the request body.

```sh
cf workflows settings edit [options]
```

- `--default-retention-error-retention` `string` Specifies the duration in milliseconds or as a string like '5 minutes'. Accepts a JSON scalar or plain string.
- `--default-retention-success-retention` `string` Specifies the duration in milliseconds or as a string like '5 minutes'. Accepts a JSON scalar or plain string.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workflows settings get`

Retrieves account-level Workflows settings, such as the default instance retention.

```sh
cf workflows settings get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows versions get`

Retrieves details for a specific deployed workflow version.

```sh
cf workflows versions get <version-id> [options]
```

- `<VERSION-ID>` `string` required

  Version ID
- `--workflow-name` `string` required

  Workflow name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows versions graph`

Retrieves the graph visualization of a workflow version.

```sh
cf workflows versions graph <version-id> [options]
```

- `<VERSION-ID>` `string` required

  Version ID
- `--workflow-name` `string` required

  Workflow name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workflows versions list`

Lists all deployed versions of a workflow.

```sh
cf workflows versions list [options]
```

- `--workflow-name` `string` required

  Workflow name
- `--per-page` `number` Per page
- `--page` `number` Page
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

Workflows Wrangler commands manage Workflows and their instances from the command line, including local instances when running `wrangler dev` with `--local`. This page lists the Wrangler commands for Workflows.

## `workflows list`

List Workflows associated to account

npmyarnpnpm

```
npx wrangler workflows list
```

```
yarn wrangler workflows list
```

```
pnpm wrangler workflows list
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `--page` `number` default: 1

  Show a sepecific page from the listing, can configure page size using "per-page"
- `--per-page` `number` Configure the maximum number of workflows to show per page

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows describe`

Describe Workflow resource

npmyarnpnpm

```
npx wrangler workflows describe <NAME>
```

```
yarn wrangler workflows describe <NAME>
```

```
pnpm wrangler workflows describe <NAME>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows delete`

Delete workflow - when deleting a workflow, it will also delete it's own instances

npmyarnpnpm

```
npx wrangler workflows delete <NAME>
```

```
yarn wrangler workflows delete <NAME>
```

```
pnpm wrangler workflows delete <NAME>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows trigger`

Trigger a workflow, creating a new instance. Can optionally take a JSON string to pass a parameter into the workflow instance

npmyarnpnpm

```
npx wrangler workflows trigger <NAME> [PARAMS]
```

```
yarn wrangler workflows trigger <NAME> [PARAMS]
```

```
pnpm wrangler workflows trigger <NAME> [PARAMS]
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `[PARAMS]` `string` default:

  Params for the workflow instance, encoded as a JSON string
- `--id` `string` Custom instance ID, if not provided it will default to a random UUIDv4

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances list`

Instance related commands (list, describe, terminate, pause, resume)

npmyarnpnpm

```
npx wrangler workflows instances list <NAME>
```

```
yarn wrangler workflows instances list <NAME>
```

```
pnpm wrangler workflows instances list <NAME>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `--reverse` `boolean` default: false

  Reverse order of the instances table
- `--status` `string` Filters list by instance status (can be one of: queued, running, paused, errored, terminated, complete)
- `--date-start` `string` Only list instances created at or after this date (ISO 8601, e.g. 2026-01-01 or 2026-01-01T13:00:00Z)
- `--date-end` `string` Only list instances created at or before this date (ISO 8601). A date without a time covers the whole UTC day, so 2026-01-31 includes everything up to 2026-01-31T23:59:59.999Z
- `--page` `number` default: 1

  Show a sepecific page from the listing, can configure page size using "per-page"
- `--per-page` `number` Configure the maximum number of instances to show per page

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances describe`

Describe a workflow instance - see its logs, retries and errors

npmyarnpnpm

```
npx wrangler workflows instances describe <NAME> [ID]
```

```
yarn wrangler workflows instances describe <NAME> [ID]
```

```
pnpm wrangler workflows instances describe <NAME> [ID]
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `[ID]` `string` default: latest

  ID of the instance - instead of an UUID you can type 'latest' to get the latest instance and describe it
- `--step-output` `boolean` default: true

  Don't output the step output since it might clutter the terminal
- `--truncate-output-limit` `number` default: 5000

  Truncate step output after x characters

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances send-event`

Send an event to a workflow instance

npmyarnpnpm

```
npx wrangler workflows instances send-event <NAME> <ID> --type <TYPE>
```

```
yarn wrangler workflows instances send-event <NAME> <ID> --type <TYPE>
```

```
pnpm wrangler workflows instances send-event <NAME> <ID> --type <TYPE>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `<ID>` `string` required

  ID of the instance - instead of an UUID you can type 'latest' to get the latest instance and send an event to it
- `--type` `string` required

  Type of the workflow event
- `--payload` `string` default: {}

  JSON string for the workflow event (e.g., '{"key": "value"}')

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances terminate`

Terminate a workflow instance

npmyarnpnpm

```
npx wrangler workflows instances terminate <NAME> <ID>
```

```
yarn wrangler workflows instances terminate <NAME> <ID>
```

```
pnpm wrangler workflows instances terminate <NAME> <ID>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `<ID>` `string` required

  ID of the instance - instead of an UUID you can type 'latest' to get the latest instance and describe it
- `--rollback` `boolean` default: false

  Run registered rollback handlers before terminating

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances restart`

Restart a workflow instance

npmyarnpnpm

```
npx wrangler workflows instances restart <NAME> <ID>
```

```
yarn wrangler workflows instances restart <NAME> <ID>
```

```
pnpm wrangler workflows instances restart <NAME> <ID>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `<ID>` `string` required

  ID of the instance - instead of an UUID you can type 'latest' to get the latest instance and describe it
- `--from-step-name` `string` Name of the step to restart from
- `--from-step-count` `number` 1-based occurrence of the step name/type to restart from (defaults to 1)
- `--from-step-type` `string` Step type to restart from, used when the same name is shared across step types (defaults to do)

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances pause`

Pause a workflow instance

npmyarnpnpm

```
npx wrangler workflows instances pause <NAME> <ID>
```

```
yarn wrangler workflows instances pause <NAME> <ID>
```

```
pnpm wrangler workflows instances pause <NAME> <ID>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `<ID>` `string` required

  ID of the instance - instead of an UUID you can type 'latest' to get the latest instance and pause it

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances resume`

Resume a workflow instance

npmyarnpnpm

```
npx wrangler workflows instances resume <NAME> <ID>
```

```
yarn wrangler workflows instances resume <NAME> <ID>
```

```
pnpm wrangler workflows instances resume <NAME> <ID>
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `<ID>` `string` required

  ID of the instance - instead of an UUID you can type 'latest' to get the latest instance and resume it

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `workflows instances delete`

Delete workflow instances

npmyarnpnpm

```
npx wrangler workflows instances delete <NAME> [ID]
```

```
yarn wrangler workflows instances delete <NAME> [ID]
```

```
pnpm wrangler workflows instances delete <NAME> [ID]
```

- `--local` `boolean` Interact with local dev session
- `--port` `number` default: 8787

  Port of the local dev session (default: 8787)
- `--json` `boolean` default: false

  Output the raw API response as JSON
- `<NAME>` `string` required

  Name of the workflow
- `[ID]` `string` IDs of the instances - you can type 'latest' to get the latest instance and delete it
- `--filename` `string` Path to a JSON file containing an array of instance IDs

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/workflows/reference/cli-commands/#page","headline":"CLI commands","description":"Cloudflare CLI (cf) and Wrangler commands for managing, deploying, and interacting with Cloudflare Workflows.","url":"https://developers.cloudflare.com/workflows/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/workflows/reference/cli-commands/og.png?v=5e65392896bc6148","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
