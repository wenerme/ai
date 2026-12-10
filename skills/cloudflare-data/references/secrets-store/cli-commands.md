---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Secrets Store stores, secrets, and account quota using the Cloudflare CLI (cf) or Wrangler.
title: CLI commands
image: https://developers.cloudflare.com/secrets-store/cli-commands/og.png?v=9206a8396c762e1b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/secrets-store/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Use the Cloudflare CLI (`cf`) or Wrangler to manage account-level secrets in [Secrets Store](https://developers.cloudflare.com/secrets-store/).

Remote by default

`cf secrets-store` commands operate on your remote Cloudflare account by default (there is no `--remote` flag). `cf` does not yet support `--local` for Secrets Store commands; use Wrangler to create local development secrets.

## `secrets-store secrets`

Manage encrypted secrets within a Secrets Store. Find your store ID with `cf secrets-store stores list`, and find individual secret IDs with `cf secrets-store secrets list --store-id <STORE_ID>`.

### `secrets-store secrets create`

Creates a secret in the account.

```sh
cf secrets-store secrets create <store-id>
```

- `<STORE-ID>` `string` required

  Store identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

`cf secrets-store secrets create` takes a JSON array of secret objects via `--body`. Write the payload to a temporary JSON file so secret values do not appear in shell history, run the command, and delete the file:

*secrets.jsonjson*

```json
[
	{
		"name": "<MY_SECRET_NAME>",
		"value": "<SECRET_VALUE>",
		"scopes": ["workers"],
		"comment": ""
	}
]
```

```sh
cf secrets-store secrets create <STORE_ID> --body "$(cat secrets.json)"
rm secrets.json
```

### `secrets-store secrets list`

Lists all store secrets.

```sh
cf secrets-store secrets list [options]
```

- `--store-id` `string` required

  Store identifier.
- `--direction` `"asc" | "desc"` Direction to sort objects.
- `--page` `number` Page number.
- `--per-page` `number` Number of objects to return per page.
- `--search` `string` Search secrets using a filter string, filtering across name and comment.
- `--order` `"name" | "comment" | "created" | "modified" | "status"` Order secrets by values in the given field.
- `--scopes` `"workers" | "ai_gateway" | "dex" | "access" | "containers" | "websearch" | "agents"` Only secrets with the given scopes will be returned.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `secrets-store secrets get`

Returns details of a single secret.

```sh
cf secrets-store secrets get <secret-id> [options]
```

- `<SECRET-ID>` `string` required

  Secret identifier.
- `--store-id` `string` required

  Store identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `secrets-store secrets edit`

Updates a single secret.

```sh
cf secrets-store secrets edit <secret-id> [options]
```

- `<SECRET-ID>` `string` required

  Secret identifier.
- `--store-id` `string` required

  Store identifier.
- `--comment` `string` Freeform text describing the secret.
- `--scopes` `string` The list of services that can use this secret, or null when the secret inherits its store's scopes. Set it to null in a patch to inherit again. An empty list lets no service use the secret.
- `--value` `string` The value of the secret. Maximum 64 KiB (65,536 bytes). Note that this is 'write only' - the API never returns this value; it exists only to create or modify secrets.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

`cf secrets-store secrets edit` sends a `PATCH` request, preserving fields you omit. To rotate a secret value without placing it in shell history, pass the contents of a temporary JSON file with `--body "$(cat secret-update.json)"` and remove the file. Repeat `--scopes` when setting multiple scopes (for example, `--scopes workers --scopes ai_gateway`).

### `secrets-store secrets duplicate`

Creates a duplicate of the secret, keeping the value.

```sh
cf secrets-store secrets duplicate <secret-id> [options]
```

- `<SECRET-ID>` `string` required

  Secret identifier.
- `--store-id` `string` required

  Store identifier.
- `--comment` `string` Freeform text describing the secret.
- `--name` `string` required

  The name of the secret.
- `--scopes` `string` The list of services that can use this secret. Omit it on create or duplicate to inherit the store's scopes. An empty list lets no service use the secret.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

Pass `--scopes` with at least one valid scope (for example, `--scopes workers`), and repeat `--scopes` to grant multiple scopes (for example, `--scopes workers --scopes ai_gateway`).

### `secrets-store secrets delete`

Deletes a single secret.

```sh
cf secrets-store secrets delete <secret-id> [options]
```

- `<SECRET-ID>` `string` required

  Secret identifier.
- `--store-id` `string` required

  Store identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `secrets-store secrets bulk-delete`

Deletes one or more secrets.

```sh
cf secrets-store secrets bulk-delete [options]
```

- `--store-id` `string` required

  Store identifier.
- `--ids` `string` required

  List of secret identifier tags to delete.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

Repeat `--ids` to delete multiple secrets in one request (for example, `cf secrets-store secrets bulk-delete --store-id <STORE_ID> --ids <SECRET_ID_1> --ids <SECRET_ID_2>`). Pass `-f` (`--force`) to skip the confirmation prompt in scripts or CI.

## `secrets-store stores`

Inspect stores in your Cloudflare account.

Store limitation

[Secrets Store](https://developers.cloudflare.com/secrets-store/) is in open beta and supports one store per Cloudflare account. Your account's default store is created automatically when an administrator interacts with Secrets Store in the dashboard. `cf` currently supports listing and inspecting stores. To create or delete a store programmatically, use the [Secrets Store REST API](https://developers.cloudflare.com/api/resources/secrets_store/) or Wrangler.

### `secrets-store stores list`

Lists account stores from an eventually consistent projection. Returns retryable HTTP 503 until initial backfill completes; empty accounts are ready immediately.

```sh
cf secrets-store stores list [options]
```

- `--direction` `"asc" | "desc"` Direction to sort objects.
- `--page` `number` Page number.
- `--per-page` `number` Number of objects to return per page.
- `--order` `"name" | "created" | "modified"` Order stores by values in the given field.
- `--search` `string` Search stores using a filter string, filtering across name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `secrets-store stores get`

Returns details of a single store.

```sh
cf secrets-store stores get <store-id>
```

- `<STORE-ID>` `string` required

  Store identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `secrets-store quota`

Check how many secrets your account is using against your account limit.

### `secrets-store quota get`

Lists the number of secrets used in the account.

```sh
cf secrets-store quota get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `secrets-store secret`

Manage account secrets with Wrangler.

\`--remote\` option

To interact with Secrets Store in production, append `--remote` to your command. Without `--remote`, Wrangler defaults to [local development mode](https://developers.cloudflare.com/workers/local-development/). Local secrets are stored unencrypted in your project's [local data directory](https://developers.cloudflare.com/workers/local-development/local-data/#where-local-data-gets-stored).

### `secrets-store secret create`

Create a secret within a store

npmyarnpnpm

```
npx wrangler secrets-store secret create <STORE-ID> --name <NAME> --scopes <SCOPES>
```

```
yarn wrangler secrets-store secret create <STORE-ID> --name <NAME> --scopes <SCOPES>
```

```
pnpm wrangler secrets-store secret create <STORE-ID> --name <NAME> --scopes <SCOPES>
```

- `<STORE-ID>` `string` required

  ID of the store in which the secret resides
- `--name` `string` required

  Name of the secret
- `--value` `string` Value of the secret (Note: Only for testing. Not secure as this will leave secret value in plain-text in terminal history, exclude this flag and use automatic prompt instead)
- `--scopes` `string` required

  Scopes for the secret (comma-separated list of scopes eg:"workers")
- `--comment` `string` Comment for the secret
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store
- `--persist-to` `string` Directory for local persistence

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

The following example creates an account-level secret in production:

npmyarnpnpm

```
npx wrangler secrets-store secret create <STORE_ID> --name ServiceA_key-1 --scopes workers --remote
```

```
yarn wrangler secrets-store secret create <STORE_ID> --name ServiceA_key-1 --scopes workers --remote
```

```
pnpm wrangler secrets-store secret create <STORE_ID> --name ServiceA_key-1 --scopes workers --remote
```

```txt
✓ Enter a secret value: › ***

🔐 Creating secret... (Name: ServiceA_key-1, Value: REDACTED, Scopes: workers, Comment: undefined)
✓ Select an account: › My account
✅ Created secret! (ID: 13bc7498c6374a4e9d13be091c3c65f1)
```

### `secrets-store secret update`

Update a secret within a store

npmyarnpnpm

```
npx wrangler secrets-store secret update <STORE-ID> --secret-id <SECRET-ID>
```

```
yarn wrangler secrets-store secret update <STORE-ID> --secret-id <SECRET-ID>
```

```
pnpm wrangler secrets-store secret update <STORE-ID> --secret-id <SECRET-ID>
```

- `<STORE-ID>` `string` required

  ID of the store in which the secret resides
- `--secret-id` `string` required

  ID of the secret to update
- `--value` `string` Updated value of the secret (Note: Only for testing. Not secure as this will leave secret value in plain-text in terminal history, exclude this flag and use automatic prompt instead)
- `--scopes` `string` Updated scopes for the secret (comma-separated list of scopes eg:"workers")
- `--comment` `string` Updated comment for the secret
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store
- `--persist-to` `string` Directory for local persistence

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

### `secrets-store secret duplicate`

Duplicate a secret within a store

npmyarnpnpm

```
npx wrangler secrets-store secret duplicate <STORE-ID> --secret-id <SECRET-ID> --name <NAME> --scopes <SCOPES>
```

```
yarn wrangler secrets-store secret duplicate <STORE-ID> --secret-id <SECRET-ID> --name <NAME> --scopes <SCOPES>
```

```
pnpm wrangler secrets-store secret duplicate <STORE-ID> --secret-id <SECRET-ID> --name <NAME> --scopes <SCOPES>
```

- `<STORE-ID>` `string` required

  ID of the store in which the secret resides
- `--secret-id` `string` required

  ID of the secret to duplicate the secret value of
- `--name` `string` required

  Name of the new secret
- `--scopes` `string` required

  Scopes for the new secret
- `--comment` `string` Comment for the new secret
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store
- `--persist-to` `string` Directory for local persistence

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

### `secrets-store secret get`

Get a secret within a store

npmyarnpnpm

```
npx wrangler secrets-store secret get <STORE-ID> --secret-id <SECRET-ID>
```

```
yarn wrangler secrets-store secret get <STORE-ID> --secret-id <SECRET-ID>
```

```
pnpm wrangler secrets-store secret get <STORE-ID> --secret-id <SECRET-ID>
```

- `<STORE-ID>` `string` required

  ID of the store in which the secret resides
- `--secret-id` `string` required

  ID of the secret to retrieve
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store
- `--persist-to` `string` Directory for local persistence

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

### `secrets-store secret delete`

Delete a secret within a store

npmyarnpnpm

```
npx wrangler secrets-store secret delete <STORE-ID> --secret-id <SECRET-ID>
```

```
yarn wrangler secrets-store secret delete <STORE-ID> --secret-id <SECRET-ID>
```

```
pnpm wrangler secrets-store secret delete <STORE-ID> --secret-id <SECRET-ID>
```

- `<STORE-ID>` `string` required

  ID of the store in which the secret resides
- `--secret-id` `string` required

  ID of the secret to delete
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store
- `--persist-to` `string` Directory for local persistence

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

### `secrets-store secret list`

List secrets within a store

npmyarnpnpm

```
npx wrangler secrets-store secret list <STORE-ID>
```

```
yarn wrangler secrets-store secret list <STORE-ID>
```

```
pnpm wrangler secrets-store secret list <STORE-ID>
```

- `<STORE-ID>` `string` required

  ID of the store in which to list secrets
- `--page` `number` default: 1

  Page number of secrets listing results, can configure page size using "per-page"
- `--per-page` `number` default: 10

  Number of secrets to show per page
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store
- `--persist-to` `string` Directory for local persistence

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

## `secrets-store store`

Manage your account store with Wrangler.

Store limitation

[Secrets Store](https://developers.cloudflare.com/secrets-store/) is in open beta and supports one store per Cloudflare account. Your account's default store is created automatically when an administrator interacts with Secrets Store in the dashboard.

### `secrets-store store create`

Create a store within an account

npmyarnpnpm

```
npx wrangler secrets-store store create <NAME>
```

```
yarn wrangler secrets-store store create <NAME>
```

```
pnpm wrangler secrets-store store create <NAME>
```

- `<NAME>` `string` required

  Name of the store
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store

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

### `secrets-store store delete`

Delete a store within an account

npmyarnpnpm

```
npx wrangler secrets-store store delete <STORE-ID>
```

```
yarn wrangler secrets-store store delete <STORE-ID>
```

```
pnpm wrangler secrets-store store delete <STORE-ID>
```

- `<STORE-ID>` `string` required

  ID of the store
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store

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

### `secrets-store store list`

List stores within an account

npmyarnpnpm

```
npx wrangler secrets-store store list
```

```
yarn wrangler secrets-store store list
```

```
pnpm wrangler secrets-store store list
```

- `--page` `number` default: 1

  Page number of stores listing results, can configure page size using "per-page"
- `--per-page` `number` default: 10

  Number of stores to show per page
- `--remote` `boolean` default: false

  Execute command against remote Secrets Store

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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/secrets-store/cli-commands/#page","headline":"CLI commands","description":"Manage Secrets Store stores, secrets, and account quota using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/secrets-store/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/secrets-store/cli-commands/og.png?v=9206a8396c762e1b","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
