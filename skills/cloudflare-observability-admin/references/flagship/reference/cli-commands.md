---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use the Cloudflare CLI (cf) or Wrangler to create Flagship apps, manage feature flags, configure targeting rules, evaluate flags, and inspect changelog history.
title: CLI commands
image: https://developers.cloudflare.com/flagship/reference/cli-commands/og.png?v=fc7f8539df189ee2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/flagship/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use `cf flagship` to manage Flagship apps and feature flags from the command line. Commands operate on your remote Flagship apps by default and follow the Flagship API hierarchy under `cf flagship apps` and `cf flagship apps flags`. Pass `--local` to supported commands to target your local flag store instead.

Wrangler

Use `wrangler flagship` to manage Flagship apps and feature flags from the command line. Every `wrangler flagship flags` command takes the app ID as the first argument. Most subcommands then take a flag key, for example `wrangler flagship flags get <APP_ID> <KEY>`. List-style commands, such as `wrangler flagship flags list <APP_ID>`, take only the app ID.

## Before you begin

### Authenticate

Commands that target remote Flagship apps call the Cloudflare API. Authenticate before running them:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf auth login
```

For automation, set these variables in your environment or a `.env` file:

- `CLOUDFLARE_API_TOKEN`: An [API token](https://developers.cloudflare.com/flagship/api-tokens/) with the appropriate Flagship permissions.
- `CLOUDFLARE_ACCOUNT_ID`: The target account ID. You can omit this variable if your project sets `settings.accountId` in `cloudflare.config.ts`.

Wrangler

```sh
wrangler login
```

For automation, set [`CLOUDFLARE_API_TOKEN`](https://developers.cloudflare.com/workers/wrangler/system-environment-variables/) to an [API token](https://developers.cloudflare.com/flagship/api-tokens/) with the appropriate Flagship permissions. Most commands that modify an existing flag first read the current flag and then write back the updated definition, so grant both **Flagship Read** and **Flagship Write** for those workflows.

| Permission | Use it for |
| --- | --- |
| **Flagship Read** | Listing apps, getting apps, listing flags, inspecting flags, getting flag definitions, and reading changelogs. |
| **Flagship Write** | Creating, updating, and deleting apps and flags (including changing defaults, rollouts, splits, and enabling/disabling flags). |
| **Flagship Evaluate** | Evaluating flags from the CLI. |

You can also use [app-scoped API tokens](https://developers.cloudflare.com/flagship/api-tokens/#create-an-app-scoped-token) to limit access to specific Flagship apps.

### Bind Flagship to your Worker

Add a Flagship binding to your Worker project so your Worker code can evaluate flags with low latency at runtime:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
worker: {
	name: "my-worker",
	// Set this to today's date
	compatibilityDate: "2026-12-08",
	entrypoint,
	env: {
		FLAGS: bindings.flagship(),
	},
},
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "flagship": [
    {
      "binding": "FLAGS",
      "app_id": "<APP_ID>"
    }
  ]
}
```

```toml
[[flagship]]
binding = "FLAGS"
app_id = "<APP_ID>"
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

By default, `cf deploy` automatically provisions a new Flagship app for the binding. Pass `{ id: "<APP_ID>" }` to `bindings.flagship()` to bind to an existing app instead.

Wrangler

Replace `<APP_ID>` with the app ID from your Flagship app.

Note

This binding is only used by your Worker's runtime code (`env.FLAGS`). CLI commands always take the app ID explicitly (as a positional argument or `--app-id`, depending on the command) and do not read it from this binding.

## Local flag store

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

[`cf dev`](https://developers.cloudflare.com/cf/projects/#start-development) evaluates Flagship bindings against a local flag store in `.cloudflare/state` next to `cloudflare.config.ts`. The store starts empty and is not filled automatically.

Pass `--local` to a supported `cf flagship` command to read or write the local store without calling the Cloudflare API. Commands still default to the remote app.

```sh
cf flagship apps flags create <APP_ID> \
	--key new-checkout \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[]' \
	--local

cf flagship apps flags list --app-id <APP_ID> --local
```

These commands support `--local`:

- `cf flagship apps list`
- `cf flagship apps flags list`, `get`, `create`, `update`, `patch`, `delete`, and `evaluate`
- `cf flagship apps evaluate get`

Other `cf flagship` commands — such as `cf flagship apps create`, `get`, `update`, `delete`, `cf flagship apps definitions get`, and `cf flagship apps flags changelog list` — fail with `This command has no local equivalent.`

Pass `--persist-to <DIRECTORY>` with `--local` to target a different state directory (for example, `--persist-to .wrangler/state` to share state with `wrangler dev`). Outside a project with `cloudflare.config.ts`, `--local` requires `--persist-to`.

`cf` does not currently have a `pull` command to copy remote flags into the local store. To copy remote flags into `.cloudflare/state`, run `npx wrangler flagship flags pull <APP_ID> --persist-to .cloudflare/state`.

Wrangler

[`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev), the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), and [`cf dev`](https://developers.cloudflare.com/cf/projects/#start-development) evaluate Flagship bindings against a local flag store. The store starts empty and is not filled automatically.

Copy flags from the remote app into that store:

```sh
wrangler flagship flags pull <APP_ID>
```

`pull` requires authentication because it reads the remote app. Matching keys are overwritten. Flags that exist only locally are reported, not deleted. `pull` writes to the default local store in `.wrangler/state`; pass `--persist-to <DIRECTORY>` if your dev server keeps its data elsewhere.

`create`, `get`, `list`, `update`, `delete`, `enable`, `disable`, `set`, `rollout`, `split`, `evaluate`, and the `rules` commands accept `--local` to read and write the local store. They still default to the remote app.

```sh
wrangler flagship flags list <APP_ID> --local
wrangler flagship flags create <APP_ID> new-checkout --local
```

You cannot pass `--local` and `--remote` together. `--persist-to` requires `--local`.

For binding configuration, including remote bindings during local development, refer to [Local development](https://developers.cloudflare.com/flagship/configuration/#local-development).

## Quick start

Create a boolean flag, evaluate it for a user, and disable it as a kill switch:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
# Create a boolean flag with on=true, off=false, serving off by default.
cf flagship apps flags create <APP_ID> \
	--key new-checkout \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[]'

# Evaluate the flag for a user.
cf flagship apps flags evaluate <APP_ID> \
	--flag-key new-checkout \
	--context '{"targetingKey":"user-42"}'

# Disable the flag. After propagation, it serves its default variation.
cf flagship apps flags patch new-checkout \
	--app-id <APP_ID> \
	--enabled false
```

Wrangler

```sh
# With no variations, Wrangler creates on=true, off=false,
# and serves off by default.
wrangler flagship flags create <APP_ID> new-checkout

# Evaluate the flag for a user.
wrangler flagship flags evaluate <APP_ID> new-checkout --targeting-key user-42

# Disable the flag. After propagation, it serves its default variation.
wrangler flagship flags disable <APP_ID> new-checkout
```

## Manage apps

Apps group related flags. A common pattern is one app per service, Worker, or product surface.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

| Task | Command |
| --- | --- |
| Create app | `cf flagship apps create --name <NAME>` |
| List apps | `cf flagship apps list` |
| Get app | `cf flagship apps get <APP_ID>` |
| Rename app | `cf flagship apps update <APP_ID> --name <NAME>` |
| Get flag definitions | `cf flagship apps definitions get <APP_ID>` |
| Delete app | `cf flagship apps delete <APP_ID>` |

Create an app to get its `id` for subsequent flag commands and `cloudflare.config.ts`:

```sh
cf flagship apps create --name checkout-service
```

For scripts, `cf` writes JSON to `stdout` by default, so you can pipe directly to `jq`:

```sh
APP_ID=$(cf flagship apps create --name checkout-service | jq -r '.id')
```

Download evaluation-only flag definitions for SDKs that evaluate locally:

```sh
cf flagship apps definitions get <APP_ID>
```

For conditional downloads, send `If-None-Match` using the HTTP API directly. `cf` treats a `304 Not Modified` response as an error.

Deleting an app deletes all of its flags and changelog history. The API returns `409` if a Worker still references the app through a Flagship binding. Pass `--force` (`-f`) to skip the confirmation prompt in scripts:

```sh
cf flagship apps delete <APP_ID> --force
```

Wrangler

| Task | Command |
| --- | --- |
| Create app | `wrangler flagship apps create <NAME>` |
| List apps | `wrangler flagship apps list` |
| Get app | `wrangler flagship apps get <APP_ID>` |
| Rename app | `wrangler flagship apps update <APP_ID> --name <NAME>` |
| Delete app | `wrangler flagship apps delete <APP_ID>` |

`wrangler flagship apps ls` is an alias for `apps list`. `wrangler flagship apps rm` is an alias for `apps delete`.

`wrangler flagship apps list` follows pagination automatically and displays all apps in the account.

Creating an app returns the app ID and shows the binding snippet to add to your Wrangler configuration:

```sh
wrangler flagship apps create checkout-service
```

To add the new app to your `wrangler.json` or `wrangler.jsonc` file as a Worker binding, pass `--binding`:

```sh
wrangler flagship apps create checkout-service --binding FLAGS
```

Wrangler also supports `--update-config` to update your JSON or JSONC configuration after prompting for a binding name.

For non-JSON configuration files, Wrangler prints the binding snippet but does not edit the file automatically.

When `--json` is used, `apps create` prints the created app as JSON and does not prompt for or update configuration.

For scripts, capture the app ID from JSON output:

```sh
APP_ID=$(wrangler flagship apps create checkout-service --json | jq -r '.id')
```

Deleting an app deletes all of its flags and changelog history. The API rejects app deletion if a Worker still references the app through a Flagship binding.

Use `--force` or `-y` to skip the delete confirmation prompt. If you also use `--json`, you must pass `--force` so the confirmation prompt cannot appear in JSON output.

```sh
wrangler flagship apps delete <APP_ID> --force
```

Delete multiple apps by passing multiple app IDs:

```sh
wrangler flagship apps delete <APP_ID_1> <APP_ID_2> <APP_ID_3> --force
```

## Create flags

Flag keys are unique within an app. Use stable keys that describe the behavior being controlled, such as `new-checkout`, `pricing-page-layout`, or `upload-limit`.

### Boolean flags

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Pass `--key`, `--variations`, `--default-variation`, `--enabled`, and `--rules` explicitly:

```sh
cf flagship apps flags create <APP_ID> \
	--key new-checkout \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[]'
```

Wrangler

If you omit variations, Wrangler creates a boolean flag with `on=true`, `off=false`, and `off` as the default variation.

```sh
wrangler flagship flags create <APP_ID> new-checkout
```

### Explicit variations

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Pass a JSON object to `--variations`. To use a saved object, pass its contents with `--variations "$(cat variations.json)"`. The Flagship API infers the flag's value type automatically from the JSON types in `--variations` — omit `--type`. All variations on a flag must share the same value type (`boolean`, `string`, `number`, or JSON object/array).

```sh
# String flag.
cf flagship apps flags create <APP_ID> \
	--key checkout-flow \
	--variations '{"v1":"old-checkout","v2":"new-checkout"}' \
	--default-variation v1 \
	--enabled true \
	--rules '[]'

# Number flag.
cf flagship apps flags create <APP_ID> \
	--key upload-limit \
	--variations '{"free":10,"pro":100,"enterprise":1000}' \
	--default-variation free \
	--enabled true \
	--rules '[]'

# JSON flag.
cf flagship apps flags create <APP_ID> \
	--key theme-config \
	--variations '{"light":{"bg":"#ffffff","fg":"#111111"},"dark":{"bg":"#111111","fg":"#ffffff"}}' \
	--default-variation light \
	--enabled true \
	--rules '[]'
```

Use `--description` and `--metadata` to attach operator documentation and key-value metadata:

```sh
cf flagship apps flags create <APP_ID> \
	--key checkout-flow \
	--variations '{"v1":"old-checkout","v2":"new-checkout"}' \
	--default-variation v1 \
	--enabled true \
	--rules '[]' \
	--description "Controls which checkout experience is served" \
	--metadata '{"owner":"checkout-team"}'
```

Wrangler

Use `--variation` (`-V`) to add each variation as `name=value`. Use `--default` to choose the fallback variation.

```sh
# String flag.
wrangler flagship flags create <APP_ID> checkout-flow \
	-V v1=old-checkout \
	-V v2=new-checkout \
	--default v1 \
	--type string

# Number flag.
wrangler flagship flags create <APP_ID> upload-limit \
	-V free=10 \
	-V pro=100 \
	-V enterprise=1000 \
	--default free \
	--type number

# JSON flag.
wrangler flagship flags create <APP_ID> theme-config \
	-V 'light={"bg":"#ffffff","fg":"#111111"}' \
	-V 'dark={"bg":"#111111","fg":"#ffffff"}' \
	--default light \
	--type json
```

Supported value types are `boolean`, `string`, `number`, and `json`. If `--type` is omitted, Wrangler infers each value's scalar type independently.

All variations on a flag must use the same value type. Wrangler rejects a flag whose variations resolve to mixed types, for example one boolean and one number, before sending the request. Pass `--type` explicitly to coerce every variation to the same type.

Use `--description` (`-d`) to document the purpose of a flag:

```sh
wrangler flagship flags create <APP_ID> checkout-flow \
	-V v1=old-checkout \
	-V v2=new-checkout \
	--default v1 \
	--type string \
	--description "Controls which checkout experience is served"
```

Flag keys and variation names can contain letters, numbers, hyphens, and underscores. Keep keys stable, because application code evaluates flags by key.

### Disabled flags

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Pass `--enabled false` to create a flag that serves its default variation until you turn it on:

```sh
cf flagship apps flags create <APP_ID> \
	--key coming-soon \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled false \
	--rules '[]'
```

Wrangler

Use `--disabled` to create a flag that serves its default variation until you enable it.

```sh
wrangler flagship flags create <APP_ID> coming-soon \
	-V on=true \
	-V off=false \
	--default off \
	--disabled
```

## Target users with rules

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Targeting rules decide which variation to serve for a given evaluation context. Pass a JSON array to `--rules`. Rules are evaluated in ascending `priority` order; the first matching rule wins.

Each rule object has the following fields:

| Field | Required | Description |
| --- | --- | --- |
| `priority` | Yes | Evaluation order. Lower numbers run first. |
| `serve_variation` | Yes | Variation served when the rule matches. Must reference an existing variation. |
| `conditions` | Yes | Array of condition objects or logical `AND`/`OR` groups. Pass `[]` to match every context. |
| `rollout` | No | Optional `{ "percentage": number, "attribute": string }` object for sticky percentage bucketing. |

Create a flag with an inline rule and percentage rollout:

```sh
cf flagship apps flags create <APP_ID> \
	--key premium-banner \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[{"priority":1,"serve_variation":"on","conditions":[{"attribute":"plan","operator":"equals","value":"enterprise"},{"attribute":"country","operator":"in","value":["US","CA"]}],"rollout":{"percentage":25,"attribute":"user_id"}}]'
```

For multi-rule or nested `AND`/`OR` configurations, save the rules in `rules.json` and pass its contents to `--rules`:

*rules.jsonjson*

```json
[
	{
		"priority": 1,
		"serve_variation": "strict",
		"conditions": [
			{ "attribute": "score", "operator": "less_than", "value": 20 }
		]
	},
	{
		"priority": 2,
		"serve_variation": "relaxed",
		"conditions": [
			{
				"attribute": "score",
				"operator": "greater_than_or_equals",
				"value": 90
			}
		]
	}
]
```

```sh
cf flagship apps flags create <APP_ID> \
	--key rate-limit-tier \
	--variations '{"strict":50,"normal":200,"relaxed":1000}' \
	--default-variation normal \
	--enabled true \
	--rules "$(cat rules.json)"
```

For the full list of operators and logical grouping syntax, refer to [Targeting rules](https://developers.cloudflare.com/flagship/targeting/) and [Operators](https://developers.cloudflare.com/flagship/targeting/operators/).

Wrangler

Targeting rules decide which variation to serve for a given evaluation context. Pass rules with `--rule` or `--rule-json`.

### Rule syntax

The compact `--rule` syntax uses semicolon-separated segments:

```txt
serve=<VARIATION>; when=<CONDITIONS>; rollout=<PERCENT>%@<ATTRIBUTE>; priority=<NUMBER>
```

| Segment | Required | Description |
| --- | --- | --- |
| `serve` | Yes | Variation served when the rule matches. Must reference an existing variation. |
| `when` | No | Conditions matched against evaluation context. If omitted, the rule matches every context. |
| `rollout` | No | Percentage of matching traffic to receive the variation. The attribute controls sticky bucketing. |
| `priority` | No | Evaluation order. Lower numbers run first. If omitted, Wrangler assigns priorities by order. |

```sh
wrangler flagship flags create <APP_ID> premium-banner \
	-V on=true \
	-V off=false \
	--default off \
	--rule "serve=on; when=plan equals enterprise AND country in [US,CA]; rollout=25%@user_id"
```

### Conditions

Conditions compare attributes from the evaluation context with rule values. The compact syntax supports all [Flagship operators](https://developers.cloudflare.com/flagship/targeting/operators/):

```sh
--rule "serve=on; when=plan equals pro"
--rule "serve=on; when=country in [US,CA,UK]"
--rule "serve=on; when=tags has beta"
--rule "serve=off; when=email ends_with @example.com"
--rule "serve=strict; when=score less_than 20"
```

Use `AND` and `OR` to combine conditions. `AND` has higher precedence than `OR`.

```sh
# Both conditions must match.
--rule "serve=on; when=plan equals pro AND country equals US"

# Either condition can match.
--rule "serve=on; when=plan equals enterprise OR plan equals team"

# Equivalent to: (plan=pro AND country=US) OR plan=enterprise.
--rule "serve=on; when=plan equals pro AND country equals US OR plan equals enterprise"
```

`AND` and `OR` are reserved as logical operators when they appear outside quoted values or lists. Wrap values in single or double quotes when they contain reserved words or separators such as `AND`, `OR`, `;`, or `,`:

```sh
--rule 'serve=on; when=title equals "WAR AND PEACE" OR title equals "tom; jerry"'
--rule 'serve=on; when=country in ["US","CA"]'
```

For `in` and `not_in`, pass a bracketed list. For `has` and `not_has`, pass the scalar array member to find. Wrangler rejects malformed lists, empty list items, unterminated quotes, and unbalanced brackets before sending the request.

Use `--rule-json` for deeply nested logical groups or if you prefer to pass the API rule shape directly. Wrangler validates `--rule-json` against the Flagship rule schema and rejects unknown or conflicting fields.

```sh
wrangler flagship flags create <APP_ID> beta-features \
	-V on=true \
	-V off=false \
	--default off \
	--rule-json '{"serve_variation":"on","conditions":[{"logical_operator":"OR","clauses":[{"attribute":"beta","operator":"equals","value":true},{"attribute":"plan","operator":"equals","value":"enterprise"}]}]}'
```

### Multiple rules

Repeat `--rule` or `--rule-json` to declare multiple rules. Rules are evaluated in priority order. The first matching rule wins.

```sh
wrangler flagship flags create <APP_ID> rate-limit-tier \
	-V strict=50 \
	-V normal=200 \
	-V relaxed=1000 \
	--default normal \
	--type number \
	--rule "serve=strict; when=score less_than 20" \
	--rule "serve=relaxed; when=score greater_than_or_equals 90"
```

Wrangler validates duplicate rule priorities, duplicate variation names, malformed lists, non-finite numeric values such as `Infinity`, and unknown variation names before sending the request.

## Inspect flags

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

List flags in an app:

```sh
cf flagship apps flags list --app-id <APP_ID>
```

The list command is paginated. Pass `--limit` (1–200) and `--cursor` from `result_info` to fetch subsequent pages:

```sh
cf flagship apps flags list --app-id <APP_ID> --limit 50
cf flagship apps flags list --app-id <APP_ID> --cursor <CURSOR>
```

Inspect a full flag definition:

```sh
cf flagship apps flags get new-checkout --app-id <APP_ID>
```

Wrangler

List flags in an app:

```sh
wrangler flagship flags list <APP_ID>
```

The list command is paginated. Use `--limit` and `--cursor` for manual pagination, or `--all` to fetch every page.

```sh
wrangler flagship flags list <APP_ID> --limit 50
wrangler flagship flags list <APP_ID> --cursor <CURSOR>
wrangler flagship flags list <APP_ID> --all
```

Inspect a full flag definition:

```sh
wrangler flagship flags get <APP_ID> new-checkout
```

`wrangler flagship flags ls` is an alias for `flags list`. `wrangler flagship flags inspect` is an alias for `flags get`.

## Update flags

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf flagship` separates partial metadata updates (`patch`) from full flag replacements (`update`).

### Partially update lightweight fields (`patch`)

Use `cf flagship apps flags patch` (`PATCH`) to update `enabled`, `description`, `default-variation`, or `metadata` without modifying `variations` or `rules`. Omitted fields are preserved.

```sh
# Update the description.
cf flagship apps flags patch new-checkout \
	--app-id <APP_ID> \
	--description "Redesigned checkout experience"

# Change the default variation (must exist in current variations).
cf flagship apps flags patch checkout-flow \
	--app-id <APP_ID> \
	--default-variation v2

# Clear metadata with an empty JSON object.
cf flagship apps flags patch new-checkout \
	--app-id <APP_ID> \
	--metadata '{}'
```

### Replace variations or targeting rules (`update`)

Use `cf flagship apps flags update` (`PUT`) to change `variations` or `rules`.

Caution

`cf flagship apps flags update` replaces the entire flag definition. Any optional fields you omit — such as `description` or `metadata` — are cleared rather than preserved. Read the current flag with `cf flagship apps flags get` before updating so you do not overwrite existing fields.

Read the current flag into a file, edit the fields you want to change, and send the updated definition with `--body "$(cat flag.json)"`:

```sh
cf flagship apps flags get premium-banner --app-id <APP_ID> > flag.json
# Edit variations or rules in flag.json, then replace the flag definition:
cf flagship apps flags update premium-banner \
	--app-id <APP_ID> \
	--body "$(cat flag.json)"
```

You can also pass every required field directly as flags:

```sh
cf flagship apps flags update premium-banner \
	--app-id <APP_ID> \
	--key premium-banner \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[{"priority":1,"serve_variation":"on","conditions":[{"attribute":"plan","operator":"equals","value":"pro"}]}]'
```

`cf flagship` does not have incremental per-rule subcommands (`rules reorder`, `rules update`, or `rules delete`). To reorder, modify, or remove rules, update the `rules` array and apply it with `cf flagship apps flags update`.

Wrangler

`wrangler flagship flags update` reads the current flag, applies your changes, and writes the full flag definition back to the API.

### Update metadata and variations

```sh
wrangler flagship flags update <APP_ID> new-checkout \
	--description "Redesigned checkout experience"

wrangler flagship flags update <APP_ID> upload-limit \
	--set-variation team=500

wrangler flagship flags update <APP_ID> upload-limit \
	--remove-variation team
```

To add a variant to an existing flag, set a new variation name and value:

```sh
wrangler flagship flags update <APP_ID> checkout-flow \
	--set-variation experiment=new-checkout-v2
```

Pass an empty description to clear it:

```sh
wrangler flagship flags update <APP_ID> new-checkout --description ""
```

When you add or replace variations on an existing flag, use `--type` if Wrangler should coerce the new values to a specific type:

```sh
wrangler flagship flags update <APP_ID> upload-limit \
	--type number \
	--set-variation team=500
```

Wrangler validates that the resulting variation set still has a single value type and that the default variation and targeting rules still reference known variations.

You can also enable or disable a flag through `flags update`, although `flags enable` and `flags disable` are shorter for kill-switch workflows:

```sh
wrangler flagship flags update <APP_ID> new-checkout --disable
wrangler flagship flags update <APP_ID> new-checkout --enable
```

### Change the default variation

```sh
wrangler flagship flags set <APP_ID> checkout-flow --variation v2
```

Use `--clear-rules` if the new default should be served to everyone.

```sh
wrangler flagship flags set <APP_ID> checkout-flow --variation v2 --clear-rules
```

### Replace, append, or clear all rules

Use `--rule` or `--rule-json` to replace the full rule set:

```sh
wrangler flagship flags update <APP_ID> premium-banner \
	--rule "serve=on; when=plan equals pro AND country not_in [CN,RU]"
```

Use `--add-rule` or `--add-rule-json` to append rules without changing existing rules:

```sh
wrangler flagship flags update <APP_ID> premium-banner \
	--add-rule "serve=off; when=account_age less_than 7"

wrangler flagship flags update <APP_ID> premium-banner \
	--add-rule-json '{"serve_variation":"off","conditions":[{"attribute":"country","operator":"in","value":["CN","RU"]}]}'
```

Clear all rules:

```sh
wrangler flagship flags update <APP_ID> premium-banner --clear-rules
```

Note

Do not combine replacement flags (`--rule`, `--rule-json`) with append flags (`--add-rule`, `--add-rule-json`), or with `--clear-rules`, in the same command.

### List rules

Use `rules list` to see the priorities you can target with rule-specific commands:

```sh
wrangler flagship flags rules list <APP_ID> premium-banner
```

### Reorder rules

Flagship evaluates rules by ascending `priority`; the first matching rule wins. Use `rules reorder` to reorder existing rules without rewriting every condition.

Pass the existing priorities in the new order. Wrangler renumbers them to `1..n` in that order:

```sh
wrangler flagship flags rules reorder <APP_ID> rate-limit-tier --order 2,1
```

If the existing priorities were `1=strict` and `2=relaxed`, this makes `relaxed` priority `1` and `strict` priority `2`.

### Change one rule

Use `rules update` to edit one rule by priority while preserving the rest of the rule set.

Change only a rollout percentage:

```sh
wrangler flagship flags rules update <APP_ID> premium-banner \
	--priority 1 \
	--rollout 50%@user_id
```

Change the variation served by a rule:

```sh
wrangler flagship flags rules update <APP_ID> premium-banner \
	--priority 1 \
	--serve off
```

Change the conditions on a rule:

```sh
wrangler flagship flags rules update <APP_ID> premium-banner \
	--priority 1 \
	--when "plan equals enterprise OR plan equals team"
```

Remove conditions from a rule so it matches every evaluation context:

```sh
wrangler flagship flags rules update <APP_ID> premium-banner \
	--priority 1 \
	--clear-conditions
```

Caution

A rule with no conditions matches every evaluation context. Flagship requires unconditional rules to come after all rules that have conditions. If the rule you are clearing is not the last rule in the set, the API will reject the update with `Rules with empty conditions must come after rules with conditions`.

Use `rules reorder` first to move the rule to the last position, then clear its conditions. If you want to serve a single variation to everyone and discard all other rules, use `--clear-rules` on `flags set` instead.

Remove a rollout from a rule:

```sh
wrangler flagship flags rules update <APP_ID> premium-banner \
	--priority 1 \
	--clear-rollout
```

### Delete one rule

Use `rules delete` to remove one rule by priority:

```sh
wrangler flagship flags rules delete <APP_ID> premium-banner --priority 2
```

After deleting a rule, Wrangler renumbers the remaining rules so priorities stay contiguous.

## Run releases and kill switches

Note

After you change a flag, it can take up to 30 seconds for the updated value to reflect globally. During this propagation window, some evaluations may still return the previous flag value.

### Enable and disable

After the change propagates, a disabled flag ignores targeting rules and serves its default variation.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use `patch --enabled false` to disable a flag as a kill switch, or `--enabled true` to re-enable it:

```sh
cf flagship apps flags patch new-checkout --app-id <APP_ID> --enabled false
cf flagship apps flags patch new-checkout --app-id <APP_ID> --enabled true
```

Wrangler

```sh
wrangler flagship flags disable <APP_ID> new-checkout
wrangler flagship flags enable <APP_ID> new-checkout
```

Enable or disable multiple flags in an app by passing the app ID followed by multiple keys:

```sh
wrangler flagship flags disable <APP_ID> new-checkout dark-mode premium-banner
wrangler flagship flags enable <APP_ID> new-checkout dark-mode premium-banner
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

### Percentage rollouts and traffic splits

`cf flagship` does not have dedicated `rollout` or `split` shortcut commands. To configure a percentage rollout, first save the current flag definition:

```sh
cf flagship apps flags get new-checkout --app-id <APP_ID> > flag.json
```

In `flag.json`, edit only the `rules` array. The following rule serves an existing variation named `on` to 25% of users who reach the rule. To adjust an existing rollout, edit its rule instead of adding a duplicate. Keep unrelated rules and give this rule a larger priority number than any targeted rules that should run first.

```json
{
	"priority": 1,
	"conditions": [],
	"serve_variation": "on",
	"rollout": {
		"percentage": 25,
		"attribute": "userId"
	}
}
```

Your application must pass a stable `userId` in its evaluation context to keep assignments consistent. If the attribute is missing, Flagship picks a random bucket for each evaluation.

Send the full definition back to Flagship:

```sh
cf flagship apps flags update new-checkout --app-id <APP_ID> --body "$(cat flag.json)"
```

For multi-variant A/B/n splits using cumulative rollout thresholds, refer to [Percentage rollouts](https://developers.cloudflare.com/flagship/targeting/percentage-rollouts/#abn-testing).

Wrangler

### Roll out one variation

Use `rollout` to serve one variation to a percentage of traffic.

```sh
wrangler flagship flags rollout <APP_ID> new-checkout \
	--to on \
	--percentage 25 \
	--by user_id
```

Use `--from-variation` (alias `--from`) to choose the fallback variation for the remaining traffic. A rollout percentage of `0` removes the rollout rule and keeps the flag's current default variation unchanged.

`rollout` sends the percentage you provide directly to Flagship. For example, `--percentage 25 --to on` serves the `on` variation to 25% of bucketed traffic. The remaining traffic falls through to the flag's default variation.

### Split traffic across variations

Use `split` for A/B tests or multi-way traffic allocation. Wrangler converts weights into cumulative rollout thresholds.

```sh
wrangler flagship flags split <APP_ID> checkout-flow \
	--weight v1=80 \
	--weight v2=20 \
	--by user_id
```

`-w` is an alias for `--weight`. Each variation can only be weighted once, and weights must be finite, non-negative numbers.

Weights are relative. Wrangler totals the weights, converts each one into a percentage of the total, and sends cumulative thresholds to Flagship. For example, `--weight v1=80 --weight v2=20` sends two generated rules: one for `v1` with a rollout percentage of `80`, and one for `v2` with a rollout percentage of `100`. This creates bucket ranges of `0-80` for `v1` and `80-100` for `v2`.

With three weights, `--weight a=50 --weight b=30 --weight c=20` becomes cumulative thresholds of `50`, `80`, and `100`. Zero-weight variations are skipped.

Use `--default` with `split` to choose the fallback variation when bucketing cannot run:

```sh
wrangler flagship flags split <APP_ID> checkout-flow \
	--weight v1=80 \
	--weight v2=20 \
	--default v1 \
	--by user_id
```

Caution

`rollout` and `split` replace the flag's entire rule set with the rollout or split rules they generate. If the flag has other targeting rules built with `--rule`, `--rule-json`, `--add-rule`, or `rules update` (rules with real conditions, not just a previous rollout or split), Wrangler asks for confirmation before overwriting them. Pass `--force` (`-y`) to skip the prompt, or use `--json` with `--force` in scripts. Rules with no conditions, such as ones created by an earlier `rollout` or `split` call, are replaced without a prompt.

```sh
wrangler flagship flags rollout <APP_ID> new-checkout --to on --percentage 100 --force
```

## Evaluate flags

Evaluate a flag from the CLI to verify what a specific context receives.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use `cf flagship apps flags evaluate` (`POST`) to evaluate a flag with a JSON context object. The object can contain nested objects, arrays, numbers, booleans, and `null`. To use a saved object, pass its contents with `--context "$(cat context.json)"`.

```sh
cf flagship apps flags evaluate <APP_ID> \
	--flag-key new-checkout \
	--context '{"userId":"user-42"}'

cf flagship apps flags evaluate <APP_ID> \
	--flag-key premium-banner \
	--context '{"targetingKey":"user-99","profile":{"plan":"enterprise"},"tags":["beta"]}'
```

For simple evaluations that only need a flag key and an optional targeting key, you can also use the `GET` endpoint via `cf flagship apps evaluate get`:

```sh
cf flagship apps evaluate get <APP_ID> \
	--flag-key new-checkout \
	--targeting-key user-42
```

Wrangler

```sh
wrangler flagship flags evaluate <APP_ID> new-checkout

wrangler flagship flags evaluate <APP_ID> new-checkout \
	--targeting-key user-42

wrangler flagship flags evaluate <APP_ID> premium-banner \
	--context plan=enterprise \
	--context country=US \
	--targeting-key user-99
```

Use `--targeting-key` for stable percentage rollout bucketing. Pass each context attribute with `--context name=value`. `wrangler flagship flags eval` is an alias for `flags evaluate`.

`--context` can be repeated. `--ctx` and `-C` are aliases:

```sh
wrangler flagship flags evaluate <APP_ID> premium-banner \
	-C plan=enterprise \
	-C country=US \
	--targeting-key user-99
```

Context values are sent to the evaluation endpoint as strings. Use the same attribute names that your targeting rules expect.

JSON-looking `--context` values remain strings. Wrangler does not create nested objects or arrays from these values.

Evaluation output includes:

| Field | Description |
| --- | --- |
| `value` | The flag value returned for the context. |
| `variant` | The variation selected for the context. |
| `reason` | Why the value was returned: `STATIC`, `TARGETING_MATCH`, `DEFAULT`, `DISABLED`, or `SPLIT`. |

## Audit changes

Flagship records create, update, and delete events for each flag. View changelog history newest first:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf flagship apps flags changelog list \
	--app-id <APP_ID> \
	--flag-key new-checkout
```

Use `--limit` (1–200) and `--cursor` to page through longer histories:

```sh
cf flagship apps flags changelog list \
	--app-id <APP_ID> \
	--flag-key new-checkout \
	--limit 10

cf flagship apps flags changelog list \
	--app-id <APP_ID> \
	--flag-key new-checkout \
	--cursor <CURSOR>
```

Wrangler

```sh
wrangler flagship flags changelog <APP_ID> new-checkout
```

Use pagination controls for long histories:

```sh
wrangler flagship flags changelog <APP_ID> new-checkout --limit 10
wrangler flagship flags changelog <APP_ID> new-checkout --cursor <CURSOR>
wrangler flagship flags changelog <APP_ID> new-checkout --all
```

`wrangler flagship flags history` is an alias for `flags changelog`.

## Delete flags

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf flagship apps flags delete coming-soon --app-id <APP_ID>
```

Pass `--force` (`-f`) to skip the confirmation prompt in scripts:

```sh
cf flagship apps flags delete coming-soon --app-id <APP_ID> --force
```

`cf flagship apps flags delete` deletes one flag per command permanently.

Wrangler

```sh
wrangler flagship flags delete <APP_ID> coming-soon
```

Use `--force` or `-y` to skip the confirmation prompt. If you also use `--json`, you must pass `--force` so the confirmation prompt cannot appear in JSON output.

```sh
wrangler flagship flags delete <APP_ID> coming-soon --force
```

`wrangler flagship flags rm` is an alias for `flags delete`.

Delete multiple flags by passing the app ID followed by multiple keys:

```sh
wrangler flagship flags delete <APP_ID> coming-soon old-checkout temporary-banner --force
```

## Automate with JSON output

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf flagship` commands write JSON to `stdout` by default, sending pagination metadata (`result_info`) and status messages to `stderr`. Pass `-q` (`--quiet`) to suppress non-essential output, `--force` (`-f`) on `delete` commands to skip interactive prompts, and `--dry-run` to preview the API request before sending it.

Create an app, capture its ID, then create a flag:

```sh
APP_ID=$(cf flagship apps create --name checkout-service | jq -r '.id')

cf flagship apps flags create "$APP_ID" \
	--key new-checkout \
	--variations '{"on":true,"off":false}' \
	--default-variation off \
	--enabled true \
	--rules '[]'
```

Delete several apps in a loop:

```sh
for app_id in <APP_ID_1> <APP_ID_2> <APP_ID_3>; do
	cf flagship apps delete "$app_id" --force
done
```

Wrangler

Every `wrangler flagship` command accepts `--json`. JSON output suppresses the Wrangler banner and is intended for scripts.

Delete commands require `--force` with `--json` to keep stdout valid JSON. `rollout` and `split` also require `--force` with `--json` if they would replace existing targeting rules that have conditions.

Bulk commands, such as `flags delete`, `flags enable`, and `flags disable`, continue processing remaining flags if one flag fails. In JSON mode, partial failures return a JSON error object containing successful `results` and per-flag `failures`.

Commands that can update `wrangler.json` or `wrangler.jsonc`, such as `apps create --binding`, do not prompt for or update configuration when `--json` is used.

Create an app, capture its ID, then create a flag:

```sh
APP_ID=$(wrangler flagship apps create checkout-service --json | jq -r '.id')

wrangler flagship flags create "$APP_ID" new-checkout --json
```

Delete several apps in a loop:

```sh
for app_id in <APP_ID_1> <APP_ID_2> <APP_ID_3>; do
	wrangler flagship apps delete "$app_id" --force
done
```

Or pass the app IDs directly:

```sh
wrangler flagship apps delete <APP_ID_1> <APP_ID_2> <APP_ID_3> --force
```

## Command reference

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

### `flagship apps create`

Creates an app. The returned `id` is used in all subsequent flag, changelog, and evaluation requests.

```sh
cf flagship apps create [options]
```

- `--name` `string` required

  Name of the Flagship app (1–64 letters, numbers, hyphens, or underscores).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `flagship apps definitions get`

Returns an app's evaluation-only flag definitions for SDKs that evaluate locally. Send the returned `ETag` in `If-None-Match` to avoid downloading unchanged definitions.

```sh
cf flagship apps definitions get <app-id> [options]
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--if-none-match` `string` Previously returned ETag, or `*`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps delete`

Deletes an app and all its flags and changelog history. Returns 409 if any Worker still references this app via a Flagship binding.

```sh
cf flagship apps delete <app-id>
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `flagship apps evaluate get`

Evaluates a flag against the provided context. Pass context attributes as query parameters; values are coerced to numbers or booleans where unambiguous. For low-latency in-Worker evaluation, prefer the Flagship binding over this endpoint.

```sh
cf flagship apps evaluate get <app-id> [options]
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--flag-key` `string` required

  The flag key to evaluate.
- `--targeting-key` `string` Context targeting key (per OpenFeature spec); used for percentage rollout bucketing.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps flags changelog list`

Returns the audit history for a flag, newest first. Each entry includes the event type and full flag state after the change; `update` entries include a field-level diff. Capped at 200 entries per flag.

```sh
cf flagship apps flags changelog list [options]
```

- `--app-id` `string` required

  Flagship app ID returned when the app was created.
- `--flag-key` `string` required

  Case-sensitive key identifying the flag within the app.
- `--limit` `number` Max items to return (1–200).
- `--cursor` `string` Pagination cursor from a previous response.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps flags create`

Creates a flag. Returns 409 if the key already exists. `type` is always inferred from variation values; legacy request-side values are ignored. Optional `metadata` can be attached at creation.

```sh
cf flagship apps flags create <app-id> [options]
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--default-variation` `string` required

  Variation the API serves when the flag is off, or when it's on but no rule matches the context. Must be a key in `variations`.
- `--description` `string` Optional operator-facing description. It does not affect flag evaluation.
- `--enabled` `boolean` required

  When false, the flag bypasses all rules and always serves `default_variation`.
- `--key` `string` required

  Unique identifier for the flag within an app. Used in all evaluation and SDK calls.
- `--metadata` `string` Key-value metadata associated with the flag. `null` or an empty object clears existing metadata; omission semantics depend on the endpoint (PUT clears it, PATCH preserves it). Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": (boolean | string | number)}.
- `--rules` `string` required

  Targeting rules evaluated in ascending `priority`; the first matching rule wins. An empty array means the flag always serves `default_variation`. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"conditions": \[{...}], "priority": number, "serve\_variation": string, "rollout"?: {...}}]. ? marks optional keys.
- `--type` `"boolean" | "string" | "number" | "json"` Deprecated compatibility field. Omit it; the API ignores this value and infers the type from the flag's variations.
- `--variations` `string` required

  Map of variation name to value. All values share the same type (boolean, string, number, or JSON object/array), and each serialized value stays within 10KB. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": (string | number | boolean | ...more)}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `flagship apps flags delete`

Deletes a flag permanently. After deletion propagates, direct evaluations return not found; typed binding accessors may return the caller-supplied default. Cannot be undone.

```sh
cf flagship apps flags delete <flag-key> [options]
```

- `<FLAG-KEY>` `string` required

  Case-sensitive key identifying the flag within the app.
- `--app-id` `string` required

  Flagship app ID returned when the app was created.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `flagship apps flags evaluate`

Evaluates a flag against the provided context, passed as a JSON request body (OFREP-shaped) rather than query parameters. Returns the same response shape as the GET variant.

```sh
cf flagship apps flags evaluate <app-id> [options]
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--context` `string` Evaluation attributes keyed by name. Values may be any JSON value; the context supports up to 100 entries, nesting depth of 10, 10,000 values, and 32 KB. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": (string | number | boolean | ...more)}.
- `--flag-key` `string` required

  Key of the flag to evaluate within the app.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `flagship apps flags get`

Returns the full flag definition including rules, variations, metadata, and audit fields.

```sh
cf flagship apps flags get <flag-key> [options]
```

- `<FLAG-KEY>` `string` required

  Case-sensitive key identifying the flag within the app.
- `--app-id` `string` required

  Flagship app ID returned when the app was created.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps flags list`

Lists an app's flags ordered by key. Pass `cursor` from `result_info` to page forward; a null cursor indicates the last page.

```sh
cf flagship apps flags list [options]
```

- `--app-id` `string` required

  Flagship app ID returned when the app was created.
- `--limit` `number` Max items to return (1–200).
- `--cursor` `string` Pagination cursor from a previous response.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps flags patch`

Applies a partial update to lightweight flag fields: `enabled`, `description`, `metadata`, and `default_variation`. Only fields present in the request body are modified; omitted fields are preserved. `metadata: null` or an empty object clears metadata. `default_variation` must exist in the current `variations`. Structural changes to `variations` and `rules` use PUT. A changelog entry is appended when the flag content actually changes.

```sh
cf flagship apps flags patch <flag-key> [options]
```

- `<FLAG-KEY>` `string` required

  Case-sensitive key identifying the flag within the app.
- `--app-id` `string` required

  Flagship app ID returned when the app was created.
- `--default-variation` `string` Variation the API serves when the flag is off, or when it's on but no rule matches the context. Must be a key in `variations`.
- `--description` `string` Optional operator-facing description. It does not affect flag evaluation.
- `--enabled` `boolean` When false, the flag bypasses all rules and always serves `default_variation`.
- `--metadata` `string` Key-value metadata associated with the flag. `null` or an empty object clears existing metadata; omission semantics depend on the endpoint (PUT clears it, PATCH preserves it). Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": (boolean | string | number)}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `flagship apps flags update`

Replaces the entire flag definition. Omitted fields are cleared, not preserved — read before writing. The path key identifies the flag and cannot be renamed by changing the body `key`. A changelog entry is appended when the flag content actually changes; identical updates are no-ops.

```sh
cf flagship apps flags update <flag-key> [options]
```

- `<FLAG-KEY>` `string` required

  Case-sensitive key identifying the flag within the app.
- `--app-id` `string` required

  Flagship app ID returned when the app was created.
- `--default-variation` `string` required

  Variation the API serves when the flag is off, or when it's on but no rule matches the context. Must be a key in `variations`.
- `--description` `string` Optional operator-facing description. It does not affect flag evaluation.
- `--enabled` `boolean` required

  When false, the flag bypasses all rules and always serves `default_variation`.
- `--key` `string` required

  Unique identifier for the flag within an app. Used in all evaluation and SDK calls.
- `--metadata` `string` Key-value metadata associated with the flag. `null` or an empty object clears existing metadata; omission semantics depend on the endpoint (PUT clears it, PATCH preserves it). Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": (boolean | string | number)}.
- `--rules` `string` required

  Targeting rules evaluated in ascending `priority`; the first matching rule wins. An empty array means the flag always serves `default_variation`. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"conditions": \[{...}], "priority": number, "serve\_variation": string, "rollout"?: {...}}]. ? marks optional keys.
- `--type` `"boolean" | "string" | "number" | "json"` Deprecated compatibility field. Omit it; the API ignores this value and infers the type from the flag's variations.
- `--variations` `string` required

  Map of variation name to value. All values share the same type (boolean, string, number, or JSON object/array), and each serialized value stays within 10KB. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": (string | number | boolean | ...more)}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `flagship apps get`

Returns an app's name and audit fields. Flag definitions are not included.

```sh
cf flagship apps get <app-id>
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps list`

Lists all Flagship apps in the account. Returns identity and audit fields only; flag definitions are not included.

```sh
cf flagship apps list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `flagship apps update`

Updates an app. Only `name` is mutable.

```sh
cf flagship apps update <app-id> [options]
```

- `<APP-ID>` `string` required

  Flagship app ID returned when the app was created.
- `--name` `string` Name of the Flagship app (1–64 letters, numbers, hyphens, or underscores).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

Wrangler

### `flagship apps create`

Create a Flagship app

npmyarnpnpm

```
npx wrangler flagship apps create <NAME>
```

```
yarn wrangler flagship apps create <NAME>
```

```
pnpm wrangler flagship apps create <NAME>
```

- `<NAME>` `string` required

  The name of the app
- `--json` `boolean` default: false

  Return output as JSON
- `--use-remote` `boolean` Use a remote binding when adding the newly created resource to your config
- `--update-config` `boolean` Automatically update your config file with the newly added resource
- `--binding` `string` The binding name of this resource in your Worker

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

### `flagship apps list`

List Flagship apps

npmyarnpnpm

```
npx wrangler flagship apps list
```

```
yarn wrangler flagship apps list
```

```
pnpm wrangler flagship apps list
```

- `--json` `boolean` default: false

  Return output as JSON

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

### `flagship apps get`

Get a Flagship app

npmyarnpnpm

```
npx wrangler flagship apps get <APP-ID>
```

```
yarn wrangler flagship apps get <APP-ID>
```

```
pnpm wrangler flagship apps get <APP-ID>
```

- `<APP-ID>` `string` required

  The ID of the app
- `--json` `boolean` default: false

  Return output as JSON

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

### `flagship apps update`

Update a Flagship app

npmyarnpnpm

```
npx wrangler flagship apps update <APP-ID> --name <NAME>
```

```
yarn wrangler flagship apps update <APP-ID> --name <NAME>
```

```
pnpm wrangler flagship apps update <APP-ID> --name <NAME>
```

- `<APP-ID>` `string` required

  The ID of the app
- `--name` `string` required

  The new name of the app
- `--json` `boolean` default: false

  Return output as JSON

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

### `flagship apps delete`

Delete a Flagship app

npmyarnpnpm

```
npx wrangler flagship apps delete <APP-ID>
```

```
yarn wrangler flagship apps delete <APP-ID>
```

```
pnpm wrangler flagship apps delete <APP-ID>
```

- `<APP-ID>` `string` required

  One or more app IDs to delete
- `--force` `boolean` alias: --ydefault: false

  Skip the confirmation prompt
- `--json` `boolean` default: false

  Return output as JSON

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

### `flagship flags create`

Create a feature flag in a Flagship app

npmyarnpnpm

```
npx wrangler flagship flags create <APP-ID> <KEY>
```

```
yarn wrangler flagship flags create <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags create <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--variation` `string` alias: --V

  A flag variation, in the form "name=value" (repeatable)
- `--default-variation` `string` alias: --default

  The name of the variation to serve by default (defaults to off for boolean flags, otherwise the first variation)
- `--type` `string` alias: --t

  The variation value type (inferred when omitted)
- `--description` `string` alias: --d

  A description of the flag
- `--disabled` `boolean` default: false

  Create the flag in a disabled state
- `--rule` `string` A targeting rule, e.g. "serve=on; when=plan equals pro AND region in \[US,CA]; rollout=30%@user\_id". Conditions support AND/OR; priority is optional and defaults to declaration order (repeatable)
- `--rule-json` `string` A targeting rule as a JSON object (repeatable)
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags list`

List feature flags in a Flagship app

npmyarnpnpm

```
npx wrangler flagship flags list <APP-ID>
```

```
yarn wrangler flagship flags list <APP-ID>
```

```
pnpm wrangler flagship flags list <APP-ID>
```

- `<APP-ID>` `string` required

  The ID of the app
- `--limit` `number` The maximum number of flags to return (1-200)
- `--cursor` `string` The pagination cursor from a previous list call
- `--all` `boolean` default: false

  Fetch every flag, following pagination automatically
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags get`

Get a feature flag from a Flagship app

npmyarnpnpm

```
npx wrangler flagship flags get <APP-ID> <KEY>
```

```
yarn wrangler flagship flags get <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags get <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags pull`

Pull feature flags from a Flagship app into the local flag store

npmyarnpnpm

```
npx wrangler flagship flags pull <APP-ID>
```

```
yarn wrangler flagship flags pull <APP-ID>
```

```
pnpm wrangler flagship flags pull <APP-ID>
```

- `<APP-ID>` `string` required

  The ID of the app to pull flags from
- `--persist-to` `string` Specify directory to use for local persistence
- `--json` `boolean` default: false

  Return output as JSON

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

### `flagship flags update`

Update a feature flag in a Flagship app

npmyarnpnpm

```
npx wrangler flagship flags update <APP-ID> <KEY>
```

```
yarn wrangler flagship flags update <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags update <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--enable` `boolean` Enable the flag
- `--disable` `boolean` Disable the flag
- `--description` `string` alias: --d

  A new description for the flag (pass "" to clear it)
- `--default-variation` `string` alias: --default

  The name of the variation to serve by default
- `--type` `string` alias: --t

  The value type used to coerce --set-variation values
- `--set-variation` `string` Add or replace a variation, in the form "name=value"
- `--remove-variation` `string` Remove a variation by name
- `--rule` `string` Replace the flag's targeting rules (repeatable)
- `--rule-json` `string` Replace the flag's targeting rules using JSON (repeatable)
- `--add-rule` `string` Append a targeting rule, keeping the existing rules (repeatable)
- `--add-rule-json` `string` Append a targeting rule using JSON, keeping the existing rules (repeatable)
- `--clear-rules` `boolean` default: false

  Remove all targeting rules
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags set`

Set the default variation served by a feature flag

npmyarnpnpm

```
npx wrangler flagship flags set <APP-ID> <KEY> --variation <VARIATION>
```

```
yarn wrangler flagship flags set <APP-ID> <KEY> --variation <VARIATION>
```

```
pnpm wrangler flagship flags set <APP-ID> <KEY> --variation <VARIATION>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--variation` `string` aliases: --variant, --Vrequired

  The variation to serve by default
- `--clear-rules` `boolean` default: false

  Clear targeting rules so this variation is always served
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags rules list`

List targeting rules for a feature flag

npmyarnpnpm

```
npx wrangler flagship flags rules list <APP-ID> <KEY>
```

```
yarn wrangler flagship flags rules list <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags rules list <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags rules update`

Update one targeting rule for a feature flag

npmyarnpnpm

```
npx wrangler flagship flags rules update <APP-ID> <KEY> --priority <PRIORITY>
```

```
yarn wrangler flagship flags rules update <APP-ID> <KEY> --priority <PRIORITY>
```

```
pnpm wrangler flagship flags rules update <APP-ID> <KEY> --priority <PRIORITY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--priority` `number` required

  The priority of the rule to update
- `--serve` `string` The variation to serve when this rule matches
- `--when` `string` The rule conditions, using the same syntax as --rule when=...
- `--clear-conditions` `boolean` default: false

  Remove conditions so the rule matches all contexts
- `--rollout` `string` The rollout, in the form "percentage" or "percentage%@attribute"
- `--clear-rollout` `boolean` default: false

  Remove the rollout from this rule
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags rules delete`

Delete one targeting rule from a feature flag

npmyarnpnpm

```
npx wrangler flagship flags rules delete <APP-ID> <KEY> --priority <PRIORITY>
```

```
yarn wrangler flagship flags rules delete <APP-ID> <KEY> --priority <PRIORITY>
```

```
pnpm wrangler flagship flags rules delete <APP-ID> <KEY> --priority <PRIORITY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--priority` `number` required

  The priority of the rule to delete
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags rules reorder`

Reorder targeting rules for a feature flag

npmyarnpnpm

```
npx wrangler flagship flags rules reorder <APP-ID> <KEY> --order <ORDER>
```

```
yarn wrangler flagship flags rules reorder <APP-ID> <KEY> --order <ORDER>
```

```
pnpm wrangler flagship flags rules reorder <APP-ID> <KEY> --order <ORDER>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--order` `string` required

  Comma-separated existing rule priorities in their new order, for example 2,1,3
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags split`

Split traffic across variations by percentage

npmyarnpnpm

```
npx wrangler flagship flags split <APP-ID> <KEY>
```

```
yarn wrangler flagship flags split <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags split <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--weight` `string` alias: --w

  A variation weight, in the form "variation=weight" (repeatable)
- `--by` `string` Context attribute used for sticky bucketing
- `--default-variation` `string` alias: --default

  Fallback variation when bucketing cannot run
- `--force` `boolean` alias: --ydefault: false

  Skip the confirmation prompt when this split replaces existing targeting rules
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags rollout`

Roll out one variation to a percentage of traffic

npmyarnpnpm

```
npx wrangler flagship flags rollout <APP-ID> <KEY> --to <TO> --percentage <PERCENTAGE>
```

```
yarn wrangler flagship flags rollout <APP-ID> <KEY> --to <TO> --percentage <PERCENTAGE>
```

```
pnpm wrangler flagship flags rollout <APP-ID> <KEY> --to <TO> --percentage <PERCENTAGE>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--to` `string` required

  Variation to roll out
- `--percentage` `number` required

  Percentage of traffic to serve the rollout variation (0-100)
- `--by` `string` Context attribute used for sticky bucketing
- `--from-variation` `string` alias: --from

  Fallback variation for the remaining traffic
- `--force` `boolean` alias: --ydefault: false

  Skip the confirmation prompt when this rollout replaces existing targeting rules
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags enable`

Enable a feature flag

npmyarnpnpm

```
npx wrangler flagship flags enable <APP-ID> <KEY>
```

```
yarn wrangler flagship flags enable <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags enable <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  One or more flag keys to enable
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags disable`

Disable a feature flag

npmyarnpnpm

```
npx wrangler flagship flags disable <APP-ID> <KEY>
```

```
yarn wrangler flagship flags disable <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags disable <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  One or more flag keys to disable
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags evaluate`

Evaluate a feature flag with optional context

npmyarnpnpm

```
npx wrangler flagship flags evaluate <APP-ID> <KEY>
```

```
yarn wrangler flagship flags evaluate <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags evaluate <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--context` `string` aliases: --ctx, --C

  Evaluation context, in the form "name=value" (repeatable)
- `--targeting-key` `string` Stable bucketing key for percentage rollouts
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags delete`

Delete a feature flag from a Flagship app

npmyarnpnpm

```
npx wrangler flagship flags delete <APP-ID> <KEY>
```

```
yarn wrangler flagship flags delete <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags delete <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  One or more flag keys to delete
- `--force` `boolean` alias: --ydefault: false

  Skip the confirmation prompt
- `--json` `boolean` default: false

  Return output as JSON
- `--local` `boolean` Use the local flag store instead of the remote app
- `--remote` `boolean` Use the remote app instead of the local flag store
- `--persist-to` `string` Specify directory to use for local persistence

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

### `flagship flags changelog`

Show the changelog for a feature flag

npmyarnpnpm

```
npx wrangler flagship flags changelog <APP-ID> <KEY>
```

```
yarn wrangler flagship flags changelog <APP-ID> <KEY>
```

```
pnpm wrangler flagship flags changelog <APP-ID> <KEY>
```

- `<APP-ID>` `string` required

  The ID of the app
- `<KEY>` `string` required

  The key of the flag
- `--limit` `number` The maximum number of entries to return (1-200)
- `--cursor` `string` The pagination cursor from a previous changelog call
- `--all` `boolean` default: false

  Fetch every entry, following pagination automatically
- `--json` `boolean` default: false

  Return output as JSON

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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/flagship/reference/cli-commands/#page","headline":"CLI commands","description":"Use the Cloudflare CLI (cf) or Wrangler to create Flagship apps, manage feature flags, configure targeting rules, evaluate flags, and inspect changelog history.","url":"https://developers.cloudflare.com/flagship/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/flagship/reference/cli-commands/og.png?v=fc7f8539df189ee2","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
