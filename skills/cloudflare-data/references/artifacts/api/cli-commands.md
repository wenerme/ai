---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Artifacts namespaces, repositories, and repo tokens from the command line using the Cloudflare CLI (cf) or Wrangler.
title: CLI commands
image: https://developers.cloudflare.com/artifacts/api/cli-commands/og.png?v=4397c81a3b10ba3b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Use [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) `cf artifacts` commands to manage Artifacts namespaces, repositories, repository content, and repo-scoped tokens from the command line.

Note

`cf artifacts` commands operate on remote Cloudflare resources only (`--local` is not supported). For local development, use the local Artifacts simulator described in [Local development](https://developers.cloudflare.com/artifacts/guides/local-development/).

When forking a repository with `cf artifacts namespaces repos fork`, pass the new repository name in `--body` (for example, `cf artifacts namespaces repos fork <SOURCE_REPO> --namespace <NAMESPACE> --body '{"name":"<NEW_REPO>"}'`), because the positional `<name>` argument identifies the source repository. Because `--body` bypasses individual body flags, include any optional fields such as `description`, `read_only`, or `default_branch_only` inside the same JSON object.

## `artifacts namespaces create`

Creates an empty Artifacts namespace for an account.

```sh
cf artifacts namespaces create [options]
```

- `--jurisdiction` `"unrestricted" | "us" | "eu" | "fedramp"` default: unrestricted

  The jurisdiction field
- `--namespace` `string` required

  The namespace field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `artifacts namespaces delete`

Deletes an empty Artifacts namespace.

```sh
cf artifacts namespaces delete <namespace>
```

- `<NAMESPACE>` `string` required

  Artifacts namespace name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `artifacts namespaces get`

Returns an Artifacts namespace summary.

```sh
cf artifacts namespaces get <namespace>
```

- `<NAMESPACE>` `string` required

  Artifacts namespace name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces list`

Lists Artifacts namespaces for an account.

```sh
cf artifacts namespaces list [options]
```

- `--limit` `number` Limit
- `--cursor` `string` Cursor
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces repos blobs get`

Returns raw bytes for an immutable Git blob object. Blob responses are cacheable forever by hash.

```sh
cf artifacts namespaces repos blobs get <hash> [options]
```

- `<HASH>` `string` required

  40-character lowercase hexadecimal Git object hash.
- `--namespace` `string` required

  Artifacts namespace name.
- `--name` `string` required

  Repository name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

## `artifacts namespaces repos commits get`

Returns decoded metadata for an immutable Git commit object. Commit responses are cacheable forever by hash.

```sh
cf artifacts namespaces repos commits get <hash> [options]
```

- `<HASH>` `string` required

  40-character lowercase hexadecimal Git object hash.
- `--namespace` `string` required

  Artifacts namespace name.
- `--name` `string` required

  Repository name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces repos create`

Creates a Git-compatible Artifacts repository in a namespace.

```sh
cf artifacts namespaces repos create <namespace> [options]
```

- `<NAMESPACE>` `string` required

  Artifacts namespace name.
- `--default-branch` `string` Git branch name. Must match /^\[a-zA-Z0-9]\[a-zA-Z0-9.\_/-]\*$/, must not contain '..', and must not end with '/' or '.'.
- `--description` `string` The description field
- `--name` `string` required

  The name field
- `--read-only` `boolean` The read\_only field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `artifacts namespaces repos delete`

Deletes a repository and schedules cleanup of its backing data.

```sh
cf artifacts namespaces repos delete <name> [options]
```

- `<NAME>` `string` required

  Repository name.
- `--namespace` `string` required

  Artifacts namespace name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `artifacts namespaces repos files get`

Returns raw bytes for a file resolved by ref and path.

```sh
cf artifacts namespaces repos files get <name> [options]
```

- `<NAME>` `string` required

  Repository name.
- `--namespace` `string` required

  Artifacts namespace name.
- `--ref` `string` required

  Git ref, branch, tag, or commit hash.
- `--path` `string` required

  File path.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

## `artifacts namespaces repos fork`

Forks a source repository into a new repository.

```sh
cf artifacts namespaces repos fork <name> [options]
```

- `<NAME>` `string` required

  Repository name.
- `--namespace` `string` required

  Artifacts namespace name.
- `--default-branch-only` `boolean` The default\_branch\_only field
- `--description` `string` The description field
- `--read-only` `boolean` The read\_only field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `artifacts namespaces repos get`

Returns repository metadata.

```sh
cf artifacts namespaces repos get <name> [options]
```

- `<NAME>` `string` required

  Repository name.
- `--namespace` `string` required

  Artifacts namespace name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces repos import`

Imports an HTTPS Git repository into an Artifacts repository.

```sh
cf artifacts namespaces repos import <name> [options]
```

- `<NAME>` `string` required

  Repository name.
- `--namespace` `string` required

  Artifacts namespace name.
- `--branch` `string` Git branch name. Must match /^\[a-zA-Z0-9]\[a-zA-Z0-9.\_/-]\*$/, must not contain '..', and must not end with '/' or '.'.
- `--depth` `number` The depth field
- `--read-only` `boolean` The read\_only field
- `--url` `string` required

  The url field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `artifacts namespaces repos list`

Lists repositories in a namespace.

```sh
cf artifacts namespaces repos list [options]
```

- `--namespace` `string` required

  Artifacts namespace name.
- `--limit` `number` Limit
- `--cursor` `string` Cursor
- `--search` `string` Search
- `--sort` `"created_at" | "updated_at" | "last_push_at" | "name"` Sort
- `--direction` `"asc" | "desc"` Direction
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces repos logs get`

Returns commit metadata walking backwards from a ref, branch, tag, or HEAD.

```sh
cf artifacts namespaces repos logs get <name> [options]
```

- `<NAME>` `string` required

  Repository name.
- `--namespace` `string` required

  Artifacts namespace name.
- `--ref` `string` Git ref, branch, tag, or commit hash. Defaults to HEAD.
- `--limit` `number` Limit
- `--offset` `number` Offset
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces repos raw get`

Returns file bytes resolved by ref and path, with a sniffed content type and browser-safe response headers.

```sh
cf artifacts namespaces repos raw get <path> [options]
```

- `<PATH>` `string` required

  File path. May contain slashes.
- `--namespace` `string` required

  Artifacts namespace name.
- `--name` `string` required

  Repository name.
- `--ref` `string` required

  Git ref, branch, tag, or 40-character commit hash.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

## `artifacts namespaces repos tokens list`

Lists tokens for a repository.

```sh
cf artifacts namespaces repos tokens list [options]
```

- `--namespace` `string` required

  Artifacts namespace name.
- `--name` `string` required

  Repository name.
- `--state` `"active" | "expired" | "revoked" | "all"` State
- `--page` `number` Page
- `--per-page` `number` Per page
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces repos trees get`

Returns decoded entries for an immutable Git tree object. A commit hash returns that commit's root tree; a blob or tag hash returns 422. Tree responses are cacheable forever by hash.

```sh
cf artifacts namespaces repos trees get <hash> [options]
```

- `<HASH>` `string` required

  40-character lowercase hexadecimal Git object hash.
- `--namespace` `string` required

  Artifacts namespace name.
- `--name` `string` required

  Repository name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `artifacts namespaces tokens create`

Creates a scoped Git token for a repository.

```sh
cf artifacts namespaces tokens create <namespace> [options]
```

- `<NAMESPACE>` `string` required

  Artifacts namespace name.
- `--repo` `string` required

  The repo field
- `--scope` `"read" | "write"` The scope field
- `--ttl` `number` The ttl field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `artifacts namespaces tokens revoke`

Revokes an Artifacts repository token. Token IDs are resolved through an eventually consistent index, so revoking a token within about a second of creating it can return 404; retry after a short delay.

```sh
cf artifacts namespaces tokens revoke <id> [options]
```

- `<ID>` `string` required

  Token ID. Must match /^\[0-9a-z]{16}$/.
- `--namespace` `string` required

  Artifacts namespace name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

Use `wrangler artifacts` commands to manage Artifacts namespaces, repositories, and repo-scoped tokens from the command line.

## `artifacts namespaces list`

List Artifacts namespaces

npmyarnpnpm

```
npx wrangler artifacts namespaces list
```

```
yarn wrangler artifacts namespaces list
```

```
pnpm wrangler artifacts namespaces list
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

## `artifacts namespaces get`

Get an Artifacts namespace

npmyarnpnpm

```
npx wrangler artifacts namespaces get <NAME>
```

```
yarn wrangler artifacts namespaces get <NAME>
```

```
pnpm wrangler artifacts namespaces get <NAME>
```

- `<NAME>` `string` required

  The Artifacts namespace name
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

## `artifacts repos create`

Create an Artifacts repository

npmyarnpnpm

```
npx wrangler artifacts repos create <NAME> --namespace <NAMESPACE>
```

```
yarn wrangler artifacts repos create <NAME> --namespace <NAMESPACE>
```

```
pnpm wrangler artifacts repos create <NAME> --namespace <NAMESPACE>
```

- `<NAME>` `string` required

  The Artifacts repository name
- `--namespace` `string` required

  The Artifacts namespace name
- `--description` `string` An optional description for the repository
- `--default-branch` `string` The default branch for the repository
- `--read-only` `boolean` Create the repository as read-only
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

## `artifacts repos list`

List Artifacts repositories in a namespace

npmyarnpnpm

```
npx wrangler artifacts repos list --namespace <NAMESPACE>
```

```
yarn wrangler artifacts repos list --namespace <NAMESPACE>
```

```
pnpm wrangler artifacts repos list --namespace <NAMESPACE>
```

- `--namespace` `string` required

  The Artifacts namespace name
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

## `artifacts repos get`

Get an Artifacts repository

npmyarnpnpm

```
npx wrangler artifacts repos get <NAME> --namespace <NAMESPACE>
```

```
yarn wrangler artifacts repos get <NAME> --namespace <NAMESPACE>
```

```
pnpm wrangler artifacts repos get <NAME> --namespace <NAMESPACE>
```

- `<NAME>` `string` required

  The Artifacts repository name
- `--namespace` `string` required

  The Artifacts namespace name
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

## `artifacts repos delete`

Delete an Artifacts repository

npmyarnpnpm

```
npx wrangler artifacts repos delete <NAME> --namespace <NAMESPACE>
```

```
yarn wrangler artifacts repos delete <NAME> --namespace <NAMESPACE>
```

```
pnpm wrangler artifacts repos delete <NAME> --namespace <NAMESPACE>
```

- `<NAME>` `string` required

  The Artifacts repository name
- `--namespace` `string` required

  The Artifacts namespace name
- `--force` `boolean` alias: --ydefault: false

  Skip confirmation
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

## `artifacts repos issue-token`

Issue a repo-scoped Artifacts token

npmyarnpnpm

```
npx wrangler artifacts repos issue-token <REPO> --namespace <NAMESPACE>
```

```
yarn wrangler artifacts repos issue-token <REPO> --namespace <NAMESPACE>
```

```
pnpm wrangler artifacts repos issue-token <REPO> --namespace <NAMESPACE>
```

- `<REPO>` `string` required

  The Artifacts repository name
- `--namespace` `string` required

  The Artifacts namespace name
- `--scope` `string` The token scope
- `--ttl` `number` The token TTL in seconds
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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/api/cli-commands/#page","headline":"CLI commands","description":"Manage Artifacts namespaces, repositories, and repo tokens from the command line using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/artifacts/api/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/api/cli-commands/og.png?v=4397c81a3b10ba3b","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
