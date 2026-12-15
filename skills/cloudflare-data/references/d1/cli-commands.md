---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for creating, managing, and querying D1 databases.
title: CLI commands
image: https://developers.cloudflare.com/d1/cli-commands/og.png?v=f447b2c664a6c963
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/d1/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

D1 commands in the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) create, query, migrate, and manage D1 databases from the command line. Unlike Wrangler, `cf d1` commands identify databases by their UUID (returned by `cf d1 create` or `cf d1 list`) rather than by name or binding, and operate on your remote Cloudflare database by default. Pass `--local` where supported (such as `cf d1 raw` and `cf d1 migrations`) to target local development state instead.

Note

`cf d1` does not yet include dedicated bulk `export` or `import` commands. To export a database or import SQL files larger than the single-query payload limit, use the Wrangler tab or the [D1 REST API import and export guide](https://developers.cloudflare.com/d1/best-practices/import-export-data/#import-using-the-rest-api).

## `d1 create`

Create a new D1 database in your account.

```sh
cf d1 create [options]
```

- `--jurisdiction` `"eu" | "fedramp" | "us"` Specify the location to restrict the D1 database to run and store data. If this option is present, the location hint is ignored.
- `--name` `string` required

  D1 database name.
- `--primary-location-hint` `"wnam" | "enam" | "weur" | "eeur" | "apac" | "oc"` Specify the region to create the D1 primary, if available. If this option is omitted, the D1 will be created as close as possible to the current user.
- `--read-replication-mode` `"auto" | "disabled"` The read replication mode for the database. Use 'auto' to create replicas and allow D1 automatically place them around the world, or 'disabled' to not use any database replicas (it can take a few hours for all replicas to be deleted).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `d1 delete`

Delete a D1 database.

```sh
cf d1 delete <database-id>
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `d1 edit`

Partially update a D1 database's configuration.

```sh
cf d1 edit <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--read-replication-mode` `"auto" | "disabled"` The read replication mode for the database. Use 'auto' to create replicas and allow D1 automatically place them around the world, or 'disabled' to not use any database replicas (it can take a few hours for all replicas to be deleted).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `d1 get`

Get details for a specific D1 database.

```sh
cf d1 get <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  Database ID
- `--fields` `"uuid" | "name" | "created_at" | "version" | "jurisdiction" | "num_tables" | "file_size" | "running_in_region" | "read_replication"` Comma-separated list of fields to include in the response. When omitted, all fields are returned.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 insights databases`

List the databases in your account with the highest usage in a time window, sorted by `order_by` from highest to lowest. Totals are computed from the same data as D1 billing and the GraphQL Analytics API. They include every batch in the window: queries, imports and exports, successful and failed. Totals from other insights endpoints that read per-statement data can be lower than these numbers. Deleted databases are included if they had usage in the window. Databases with no usage in the window are not included. Usage is available a few minutes after a batch completes. For more complex filtering, or other metrics, groupings or time windows, run your own SQL on the `events.d1Queries` dataset with `cf sql query`. For examples, see https://developers.cloudflare.com/d1/observability/find-expensive-queries/

```sh
cf d1 insights databases [options]
```

- `--order-by` `"rows_read" | "rows_written" | "queries"` The usage metric to sort by, from highest to lowest.
- `--database-name` `string` Only count usage from databases whose name contains this value, case-insensitive. Usage recorded before 2026-10-30 has no database name and is not matched.
- `--exact` `boolean` If true, `database_name` must match the full database name, case-sensitive.
- `--since` `string` Start of the window (inclusive), in RFC 3339 format. Defaults to 24 hours before `until`. Must be before `until`, and at most 90 days ago. The window from `since` to `until` must be at most 31 days.
- `--until` `string` End of the window (exclusive), in RFC 3339 format. Defaults to the current time.
- `--limit` `number` Maximum number of databases to return. Results are not paginated, so only the top `limit` databases are returned.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 insights queries`

List the SQL statements with the highest usage in a time window, across all databases in your account or for one database, sorted by `order_by` from highest to lowest. Each item is one query text in one database. The same text run in two databases is two items. Values are estimates computed from sampled per-statement data. They include statements that failed with a SQL error, and deleted databases. They do not include imports and exports, so they can be lower than the totals from `GET /accounts/{account_id}/d1/insights/databases`, billing, and the GraphQL Analytics API. Usage is available a few minutes after a query completes. For more complex filtering, or other metrics, groupings or time windows, run your own SQL on the `events.d1Queries` dataset with `cf sql query`. For examples, see https://developers.cloudflare.com/d1/observability/find-expensive-queries/

```sh
cf d1 insights queries [options]
```

- `--order-by` `"rows_read" | "duration" | "executions"` The usage metric to sort by, from highest to lowest. `duration` sorts by `total_duration_ms`.
- `--database-id` `string` Only return queries for this database. Defaults to all databases in the account. A database with no usage in the window, or that is not in the account, returns an empty list.
- `--since` `string` Start of the window (inclusive), in RFC 3339 format. Defaults to 24 hours before `until`. Must be before `until`, and at most 90 days ago. The window from `since` to `until` must be at most 7 days.
- `--until` `string` End of the window (exclusive), in RFC 3339 format. Defaults to the current time.
- `--limit` `number` Maximum number of queries to return. Results are not paginated, so only the top `limit` queries are returned.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 insights recommendations`

List index recommendations for the databases in your account, or for the databases in `database_id`, from highest to lowest estimated impact. D1 generates recommendations in the background from recent query usage. Each run replaces the recommendations of the databases it analyzed. Recommendations that are not refreshed expire after 7 days. Not every database has recommendations. Recommendations are only generated and returned while `ai_enabled` is true in the account's D1 Insights settings. When it is false, the response is an empty list. To check or change the setting, use `GET` or `PUT /accounts/{account_id}/d1/insights/settings`.

```sh
cf d1 insights recommendations [options]
```

- `--database-id` `string` Only return recommendations for these databases, at most 50. Pass a comma-separated list or repeat the parameter. Defaults to all databases in the account. A database that is not in the account returns no recommendations.
- `--limit` `number` Maximum number of recommendations to return in a page.
- `--cursor` `string` `result_info.next_cursor` from the previous page. Pass the same `database_id` values as that request, or the request will fail.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 insights settings get`

Get whether D1 Insights uses AI on this account's query data. While `ai_enabled` is true, D1 sends the account's query statements, query usage and database schemas to Workers AI to generate index recommendations, and `GET /accounts/{account_id}/d1/insights/recommendations` returns them. Until the account changes the setting with `PUT`, the default depends on the account's plan. Requires the Account Settings Read permission.

```sh
cf d1 insights settings get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 insights settings update`

Turn AI use for D1 Insights on or off for every database in this account. When you turn it off, D1 stops generating index recommendations for the account and `GET /accounts/{account_id}/d1/insights/recommendations` returns an empty list. Existing recommendations are not deleted. They expire 7 days after they were generated, so any that have not expired are returned again if you turn it back on. Requires the Account Settings Write permission.

```sh
cf d1 insights settings update [options]
```

- `--ai-enabled` `boolean` required

  Whether D1 Insights uses AI on this account's query data.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `d1 list`

List D1 databases in your account.

```sh
cf d1 list [options]
```

- `--name` `string` a database name to search for.
- `--page` `number` Page number of paginated results.
- `--per-page` `number` Number of items per page.
- `--fields` `"uuid" | "name" | "created_at" | "version" | "jurisdiction" | "num_tables" | "file_size" | "recommendation_count"` Comma-separated list of fields to include for each database. When omitted, every field except `recommendation_count` is returned.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 migrations apply`

Apply any unapplied D1 migrations. Creates the bookkeeping table if absent, diffs the migration files under --dir against what the table records, and applies the rest in numeric order. Wire-compatible with `wrangler d1 migrations apply`: same table shape, same --dir-relative recorded names, same ordering. The database must be identified by ID; names and binding names are not accepted.

```sh
cf d1 migrations apply <database> [--dir <path>] [--pattern <glob>] [--table <name>]
```

- `<DATABASE>` `string` required

  D1 database ID
- `--dir` `string` Directory containing migration files (default: ./migrations)
- `--pattern` `string` Glob for discovering migration files. Defaults to "\<dir>/*.sql"; Drizzle's nested layout uses "\<dir>/*/migration.sql"
- `--table` `string` Table recording applied migrations; must use Wrangler's bookkeeping schema (default: d1\_migrations)
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `d1 migrations create`

Create a new empty D1 migration file, numbered one above the highest existing migration. Entirely local — takes no database, needs no credentials and makes no network calls. If an ORM manages your migrations, use its own generator instead; for Drizzle, use `drizzle-kit generate`.

```sh
cf d1 migrations create <message> [--dir <path>] [--pattern <glob>]
```

- `<MESSAGE>` `string` required

  Describes what the migration does
- `--dir` `string` Directory containing migration files (default: ./migrations)
- `--pattern` `string` Glob the new file must match, so `apply` will pick it up
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `d1 migrations list`

List unapplied D1 migrations as JSON. Applies nothing.

```sh
cf d1 migrations list <database> [--dir <path>] [--pattern <glob>] [--table <name>]
```

- `<DATABASE>` `string` required

  D1 database ID
- `--dir` `string` Directory containing migration files (default: ./migrations)
- `--pattern` `string` Glob for discovering migration files. Defaults to "\<dir>/\*.sql"
- `--table` `string` Table recording applied migrations; must use Wrangler's bookkeeping schema (default: d1\_migrations)
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

## `d1 query`

Execute a SQL query against a D1 database and return results as objects.

```sh
cf d1 query <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--params` `string` The params field
- `--sql` `string` Your SQL query. Supports multiple statements, joined by semicolons, which will be executed as a batch.
- `--batch` `string` The batch field. Provide as a JSON array of objects. Shape: \[{"sql": string, "params"?: \[string]}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `d1 raw`

Execute a SQL query against a D1 database and return result rows as arrays rather than objects. This is a performance-optimized version of the /query endpoint.

```sh
cf d1 raw <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--params` `string` The params field
- `--sql` `string` Your SQL query. Supports multiple statements, joined by semicolons, which will be executed as a batch.
- `--batch` `string` The batch field. Provide as a JSON array of objects. Shape: \[{"sql": string, "params"?: \[string]}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `d1 time-travel get-bookmark`

Retrieve the current bookmark, or the nearest bookmark at or before a provided timestamp. Bookmarks can be used with the restore endpoint to revert the database to a previous point in time.

```sh
cf d1 time-travel get-bookmark <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--timestamp` `string` An optional ISO 8601 timestamp. If provided, returns the nearest available bookmark at or before this timestamp. If omitted, returns the current bookmark.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `d1 time-travel restore`

Restore a D1 database to a previous point in time either via a bookmark or a timestamp.

```sh
cf d1 time-travel restore <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--bookmark` `string` A bookmark to restore the database to. Required if `timestamp` is not provided.
- `--timestamp` `string` An ISO 8601 timestamp to restore the database to. Required if `bookmark` is not provided.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `d1 undelete`

Restore a deleted D1 database. The database is restored with the name it had when it was deleted, unless `new_name` is provided. The restored database counts against the account's limits. Undeleting a database that is not deleted succeeds without changes, unless `new_name` differs from its current name which errors. A database can only be undeleted within 7 days (7 \* 24 hours) of its deletion. Once a database is undeleted, Time Travel (point-in-time recovery) cannot restore it to a bookmark or timestamp at or before the undeletion. Only states after the undeletion can be restored.

```sh
cf d1 undelete <database-id> [options]
```

- `<DATABASE-ID>` `string` required

  D1 database identifier (UUID).
- `--new-name` `string` Restore the database with this name instead of the name it had when it was deleted. Required if another database in the account already uses that name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

D1 Wrangler commands use REST APIs to interact with the control plane. This page lists the Wrangler commands for D1.

## `d1 create`

Creates a new D1 database, and provides the binding and UUID that you will put in your config file

This command acts on remote D1 Databases.

npmyarnpnpm

```
npx wrangler d1 create <NAME>
```

```
yarn wrangler d1 create <NAME>
```

```
pnpm wrangler d1 create <NAME>
```

- `<NAME>` `string` required

  The name of the new D1 database
- `--location` `string` A hint for the primary location of the new DB. Options: weur: Western Europe eeur: Eastern Europe apac: Asia Pacific oc: Oceania wnam: Western North America enam: Eastern North America
- `--jurisdiction` `string` The location to restrict the D1 database to run and store data within to comply with local regulations. Note that if jurisdictions are set, the location hint is ignored. Options: eu: The European Union fedramp: FedRAMP-compliant data centers us: The United States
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

## `d1 info`

Get information about a D1 database, including the current database size and state

This command acts on remote D1 Databases.

npmyarnpnpm

```
npx wrangler d1 info <NAME>
```

```
yarn wrangler d1 info <NAME>
```

```
pnpm wrangler d1 info <NAME>
```

- `<NAME>` `string` required

  The name of the DB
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

## `d1 list`

List all D1 databases in your account

This command acts on remote D1 Databases.

npmyarnpnpm

```
npx wrangler d1 list
```

```
yarn wrangler d1 list
```

```
pnpm wrangler d1 list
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

## `d1 delete`

Delete a D1 database

This command acts on remote D1 Databases.

npmyarnpnpm

```
npx wrangler d1 delete <NAME>
```

```
yarn wrangler d1 delete <NAME>
```

```
pnpm wrangler d1 delete <NAME>
```

- `<NAME>` `string` required

  The name or binding of the DB
- `--skip-confirmation` `boolean` alias: --ydefault: false

  Skip confirmation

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

## `d1 execute`

Execute a command or SQL file

You must provide either --command or --file for this command to run successfully.

npmyarnpnpm

```
npx wrangler d1 execute <DATABASE>
```

```
yarn wrangler d1 execute <DATABASE>
```

```
pnpm wrangler d1 execute <DATABASE>
```

- `<DATABASE>` `string` required

  The name or binding of the DB
- `--command` `string` The SQL query you wish to execute, or multiple queries separated by ';'
- `--file` `string` A .sql file to ingest
- `--yes` `boolean` alias: --y

  Answer "yes" to any prompts
- `--local` `boolean` Execute commands/files against a local DB for use with wrangler dev (default)
- `--remote` `boolean` Execute commands/files against a remote D1 database for use with remote bindings or your deployed Worker
- `--persist-to` `string` Specify directory to use for local persistence (for use with --local)
- `--json` `boolean` default: false

  Return output as JSON
- `--preview` `boolean` default: false

  Execute commands/files against a preview D1 database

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

## `d1 export`

Export the contents or schema of your database as a .sql file

npmyarnpnpm

```
npx wrangler d1 export <NAME> --output <OUTPUT>
```

```
yarn wrangler d1 export <NAME> --output <OUTPUT>
```

```
pnpm wrangler d1 export <NAME> --output <OUTPUT>
```

- `<NAME>` `string` required

  The name of the D1 database to export
- `--local` `boolean` Export from your local DB you use with wrangler dev (default)
- `--remote` `boolean` Export from a remote D1 database
- `--skip-confirmation` `boolean` alias: --ydefault: false

  Skip confirmation
- `--output` `string` required

  Path to the SQL file for your export
- `--table` `string` Specify which tables to include in export
- `--no-schema` `boolean` Only output table contents, not the DB schema
- `--no-data` `boolean` Only output table schema, not the contents of the DBs themselves
- `--compatibility` `string` Dump format. sqlite3\_cli\_only matches the output of the sqlite3 .dump command, including virtual tables, but cannot be imported into D1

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

## `d1 time-travel info`

Retrieve information about a database at a specific point-in-time using Time Travel

This command acts on remote D1 Databases.

For more information about Time Travel, see https://developers.cloudflare.com/d1/reference/time-travel/

npmyarnpnpm

```
npx wrangler d1 time-travel info <DATABASE>
```

```
yarn wrangler d1 time-travel info <DATABASE>
```

```
pnpm wrangler d1 time-travel info <DATABASE>
```

- `<DATABASE>` `string` required

  The name or binding of the DB
- `--timestamp` `string` Accepts a Unix (seconds from epoch) or RFC3339 timestamp (e.g. 2023-07-13T08:46:42.228Z) to retrieve a bookmark for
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

## `d1 time-travel restore`

Restore a database back to a specific point-in-time

This command acts on remote D1 Databases.

For more information about Time Travel, see https://developers.cloudflare.com/d1/reference/time-travel/

npmyarnpnpm

```
npx wrangler d1 time-travel restore <DATABASE>
```

```
yarn wrangler d1 time-travel restore <DATABASE>
```

```
pnpm wrangler d1 time-travel restore <DATABASE>
```

- `<DATABASE>` `string` required

  The name or binding of the DB
- `--bookmark` `string` Bookmark to use for time travel
- `--timestamp` `string` Unix (seconds since epoch) or RFC3339 timestamp (for example, 2023-07-13T08:46:42.228Z) to restore to. Use a timestamp within your plan's retention window: 7 days on Workers Free or 30 days on Workers Paid.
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

## `d1 migrations create`

Create a new migration

This will generate a new versioned file inside the 'migrations' folder. Name your migration file as a description of your change. This will make it easier for you to find your migration in the 'migrations' folder. An example filename looks like:

```
0000_create_user_table.sql
```

The filename will include a version number and the migration name you specify.

npmyarnpnpm

```
npx wrangler d1 migrations create <DATABASE> <MESSAGE>
```

```
yarn wrangler d1 migrations create <DATABASE> <MESSAGE>
```

```
pnpm wrangler d1 migrations create <DATABASE> <MESSAGE>
```

- `<DATABASE>` `string` required

  The name or binding of the DB
- `<MESSAGE>` `string` required

  The Migration message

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

## `d1 migrations list`

View a list of unapplied migration files

npmyarnpnpm

```
npx wrangler d1 migrations list <DATABASE>
```

```
yarn wrangler d1 migrations list <DATABASE>
```

```
pnpm wrangler d1 migrations list <DATABASE>
```

- `<DATABASE>` `string` required

  The name or binding of the DB
- `--local` `boolean` Check migrations against a local DB for use with wrangler dev (default)
- `--remote` `boolean` Check migrations against a remote DB for use with wrangler dev --remote
- `--preview` `boolean` default: false

  Check migrations against a preview D1 DB
- `--persist-to` `string` Specify directory to use for local persistence (you must use --local with this flag)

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

## `d1 migrations apply`

Apply any unapplied D1 migrations

This command will prompt you to confirm the migrations you are about to apply. Confirm that you would like to proceed. After applying, a backup will be captured.

The progress of each migration will be printed in the console.

When running the apply command in a CI/CD environment or another non-interactive command line, the confirmation step will be skipped, but the backup will still be captured.

If applying a migration results in an error, this migration will be rolled back, and the previous successful migration will remain applied.

npmyarnpnpm

```
npx wrangler d1 migrations apply <DATABASE>
```

```
yarn wrangler d1 migrations apply <DATABASE>
```

```
pnpm wrangler d1 migrations apply <DATABASE>
```

- `<DATABASE>` `string` required

  The name or binding of the DB
- `--local` `boolean` Execute commands/files against a local DB for use with wrangler dev (default)
- `--remote` `boolean` Execute commands/files against a remote DB for use with wrangler dev --remote
- `--preview` `boolean` default: false

  Execute commands/files against a preview D1 DB
- `--persist-to` `string` Specify directory to use for local persistence (you must use --local with this flag)
- `--force` `boolean` alias: --ydefault: false

  Automatically apply all pending migrations without prompt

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

## `d1 insights`


Experimental

Get information about the queries run on a D1 database, or on all D1 databases in the account

This command acts on remote D1 Databases.

npmyarnpnpm

```
npx wrangler d1 insights [NAME]
```

```
yarn wrangler d1 insights [NAME]
```

```
pnpm wrangler d1 insights [NAME]
```

- `[NAME]` `string` The name or binding of the DB. Omit to get insights for every D1 database in the account
- `--time-period` `string` default: 1d

  Fetch data from now to the provided time period
- `--sort-type` `string` default: sum

  Choose the operation you want to sort insights by
- `--sort-by` `string` default: time

  Choose the field you want to sort insights by
- `--sort-direction` `string` default: DESC

  Choose a sort direction
- `--limit` `number` default: 5

  fetch insights about the first X queries
- `--json` `boolean` default: false

  return output as JSON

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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/d1/cli-commands/#page","headline":"CLI commands","description":"Cloudflare CLI (cf) and Wrangler commands for creating, managing, and querying D1 databases.","url":"https://developers.cloudflare.com/d1/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/d1/cli-commands/og.png?v=f447b2c664a6c963","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
