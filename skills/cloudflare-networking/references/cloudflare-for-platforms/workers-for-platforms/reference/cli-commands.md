---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Workers for Platforms dispatch namespaces and user Workers using the Cloudflare CLI (cf) or Wrangler.
title: CLI commands
image: https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/reference/cli-commands/og.png?v=a9207e4fa0ae9554
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-for-platforms/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Manage Workers for Platforms [dispatch namespaces](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dispatch-namespace) and [user Workers](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#user-workers) from the command line.

Note

You must delete all user Workers in a dispatch namespace before you can delete it. You cannot rename a dispatch namespace after creating it. To use a different name, refer to [Dispatch namespace](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dispatch-namespace).

Note

`cf workers-for-platforms` commands operate on your remote Cloudflare account. To deploy a user Worker project directly to a dispatch namespace, run `cf deploy --dispatch-namespace <NAMESPACE_NAME>`. For more information, refer to [Develop, build, and deploy](https://developers.cloudflare.com/cf/projects/#deploy).

## `workers-for-platforms dispatch-namespaces create`

Create a new Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces create [options]
```

- `--name` `string` The name of the dispatch namespace.
- `--trusted-workers` `boolean` default: false

  Whether the Workers in the namespace are executed in a "trusted" manner. When a Worker is trusted, it has access to the shared caches for the zone in the Cache API, and has access to the `request.cf` object on incoming Requests. When a Worker is untrusted, caches are not shared across the zone, and `request.cf` is undefined. By default, Workers in a namespace are "untrusted".
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workers-for-platforms dispatch-namespaces delete`

Delete a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces delete <dispatch-namespace>
```

- `<DISPATCH-NAMESPACE>` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workers-for-platforms dispatch-namespaces get`

Get a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces get <dispatch-namespace>
```

- `<DISPATCH-NAMESPACE>` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces list`

Fetch a list of Workers for Platforms dispatch namespaces.

```sh
cf workers-for-platforms dispatch-namespaces list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts bindings get`

Fetch bindings from a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts bindings get <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts delete`

Delete a script from a Workers for Platforms dispatch namespace. This call has no response body on a successful delete.

```sh
cf workers-for-platforms dispatch-namespaces scripts delete <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--delete-with-references` `boolean` If true, delete the script even when other Workers still reference it. Service bindings in those Workers may be left broken. Durable Object namespaces implemented by the deleted script are deleted even if other Workers reference them.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workers-for-platforms dispatch-namespaces scripts get`

Fetch information about a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts get <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts list`

Fetch a list of scripts uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts list [options]
```

- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--tags` `string` Filter scripts by tags. Format: comma-separated list of tag:allowed pairs where allowed is 'yes' or 'no'.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts secrets bulk-edit`

Create, update, or delete multiple secrets on a Workers for Platforms script in a single operation using JSON Merge Patch (RFC 7396). This operation creates a single version with all changes included. Prefer this API instead of changing many secrets individually. Usage: - To create or update a secret, set its value to a secret object. - To delete a secret, set its value to `null`. - Secrets not included in the request are left unchanged.

```sh
cf workers-for-platforms dispatch-namespaces scripts secrets bulk-edit [options]
```

- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--script-name` `string` required

  Name of the script.
- `--secrets` `string` Map of secret names to secret values:
  - Set to a secret object to create or update.
  - Set to `null` to delete.
  - Omit to leave unchanged. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": ({...} | null)}.
- `--version-tags` `string` Optional version tags to apply to the new script version. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": unknown}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

## `workers-for-platforms dispatch-namespaces scripts secrets delete`

Remove a secret from a Workers for Platforms script by creating a new version without that secret. When changing more than one secret at a time, prefer the "Patch multiple script secrets" API instead of changing many secrets individually.

```sh
cf workers-for-platforms dispatch-namespaces scripts secrets delete <secret-name> [options]
```

- `<SECRET-NAME>` `string` required

  A JavaScript variable name for the secret binding.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--script-name` `string` required

  Name of the script.
- `--url-encoded` `boolean` Flag that indicates whether the secret name is URL encoded.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workers-for-platforms dispatch-namespaces scripts secrets get`

Get a given secret binding (value omitted) on a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts secrets get <secret-name> [options]
```

- `<SECRET-NAME>` `string` required

  A JavaScript variable name for the secret binding.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--script-name` `string` required

  Name of the script.
- `--url-encoded` `boolean` Flag that indicates whether the secret name is URL encoded.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts secrets list`

List secrets bound to a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts secrets list [options]
```

- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--script-name` `string` required

  Name of the script.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts secrets update`

Add a secret to a Workers for Platforms script by creating a new version with that secret. When changing more than one secret at a time, prefer the "Patch multiple script secrets" API instead of changing many secrets individually.

```sh
cf workers-for-platforms dispatch-namespaces scripts secrets update <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--name` `string` required

  A JavaScript variable name for the binding.
- `--text` `string` The secret value to use.
- `--type` `"secret_text" | "secret_key"` required

  The kind of resource that the binding provides.
- `--algorithm` `string` Algorithm-specific key parameters. [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#algorithm). Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": unknown}.
- `--format` `"raw" | "pkcs8" | "spki" | "jwk"` Data format of the key. [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#format).
- `--key-base64` `string` Base64-encoded key data. Required if `format` is "raw", "pkcs8", or "spki".
- `--key-jwk` `string` Key data in [JSON Web Key](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#json_web_key) format. Required if `format` is "jwk". Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": unknown}.
- `--usages` `string` Allowed operations with the key. [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#keyUsages).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workers-for-platforms dispatch-namespaces scripts settings edit`

Patch metadata for a script uploaded to a Workers for Platforms dispatch namespace, such as bindings.

```sh
cf workers-for-platforms dispatch-namespaces scripts settings edit <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body
- `--settings` `string` Script and version settings for Workers for Platforms namespace scripts. Same as script-and-version-settings-item but without annotations, which are not supported for namespace scripts.

## `workers-for-platforms dispatch-namespaces scripts settings get`

Get settings for a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts settings get <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts tags delete`

Delete a tag from a script uploaded to a Workers for Platforms dispatch namespace. On `api-version` dates on or after `2026-10-01`, `tag` identifies a key and the operation returns the complete updated tag map. Deleting a missing key succeeds. Earlier versions retain the legacy string-tag behavior and return a null result.

```sh
cf workers-for-platforms dispatch-namespaces scripts tags delete <tag> [options]
```

- `<TAG>` `string` required

  Tag
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--script-name` `string` required

  Name of the script.
- `--api-version` `string` Requested API compatibility date in `YYYY-MM-DD[.release]` format (UTC). The optional release suffix contains lowercase letters; for example, `2026-10-01.epoch`. Typed Worker tag operations require a date on or after `2026-10-01`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workers-for-platforms dispatch-namespaces scripts tags list`

Fetch tags from a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts tags list [options]
```

- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--script-name` `string` required

  Name of the script.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-for-platforms dispatch-namespaces scripts tags update`

Replace tags for a script uploaded to a Workers for Platforms dispatch namespace.

```sh
cf workers-for-platforms dispatch-namespaces scripts tags update <script-name> [options]
```

- `<SCRIPT-NAME>` `string` required

  Name of the script.
- `--dispatch-namespace` `string` required

  Name of the Workers for Platforms dispatch namespace.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

Wrangler commands for managing Workers for Platforms [dispatch namespaces](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/how-workers-for-platforms-works/#dispatch-namespace). To deploy a user Worker to a dispatch namespace with Wrangler, run `npx wrangler deploy --dispatch-namespace <NAMESPACE_NAME>`.

## `dispatch-namespace`

### `dispatch-namespace list`

List all dispatch namespaces

npmyarnpnpm

```
npx wrangler dispatch-namespace list
```

```
yarn wrangler dispatch-namespace list
```

```
pnpm wrangler dispatch-namespace list
```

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

### `dispatch-namespace get`

Get information about a dispatch namespace

npmyarnpnpm

```
npx wrangler dispatch-namespace get <NAME>
```

```
yarn wrangler dispatch-namespace get <NAME>
```

```
pnpm wrangler dispatch-namespace get <NAME>
```

- `<NAME>` `string` required

  Name of the dispatch namespace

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

### `dispatch-namespace create`

Create a dispatch namespace

npmyarnpnpm

```
npx wrangler dispatch-namespace create <NAME>
```

```
yarn wrangler dispatch-namespace create <NAME>
```

```
pnpm wrangler dispatch-namespace create <NAME>
```

- `<NAME>` `string` required

  Name of the dispatch namespace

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

### `dispatch-namespace delete`

Delete a dispatch namespace

npmyarnpnpm

```
npx wrangler dispatch-namespace delete <NAME>
```

```
yarn wrangler dispatch-namespace delete <NAME>
```

```
pnpm wrangler dispatch-namespace delete <NAME>
```

- `<NAME>` `string` required

  Name of the dispatch namespace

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

Note

`wrangler dispatch-namespace rename` returns error `100413`, because dispatch namespaces cannot be renamed.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/reference/cli-commands/#page","headline":"CLI commands","description":"Manage Workers for Platforms dispatch namespaces and user Workers using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/reference/cli-commands/og.png?v=a9207e4fa0ae9554","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
