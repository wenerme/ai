---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for creating and managing Hyperdrive configurations.
title: CLI commands
image: https://developers.cloudflare.com/hyperdrive/reference/cli-commands/og.png?v=b6446a99f9dec7d2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/hyperdrive/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

The following [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) commands create and manage Hyperdrive configurations in your Cloudflare account.

Note

`cf hyperdrive create` and `cf hyperdrive replace` accept individual origin flags (`--origin-scheme`, `--origin-host`, `--origin-port`, `--origin-database`, `--origin-user`, and `--origin-password`) instead of a single connection string flag. `cf hyperdrive create` does not accept caching flags: use `cf hyperdrive edit` (`PATCH`) after creation to update caching settings, mTLS certificates, name, or `--origin-connection-limit` without resending origin credentials, and `cf hyperdrive replace` (`PUT`) to replace origin connection details.

`cf hyperdrive` commands operate on remote Cloudflare resources only (`--local` is not supported). For local development, configure `dev.connectionString` or `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_<BINDING_NAME>` as described in [Local development](https://developers.cloudflare.com/hyperdrive/configuration/local-development/).

## `hyperdrive create`

Creates and returns a new Hyperdrive configuration. For a PlanetScale integration, the Cloudflare account must already be linked to PlanetScale in the Hyperdrive dashboard.

```sh
cf hyperdrive create [options]
```

- `--mtls-ca-certificate-id` `string` Define CA certificate ID obtained after uploading CA cert.
- `--mtls-certificate-id` `string` Define mTLS certificate ID obtained after uploading client cert.
- `--mtls-sslmode` `"require" | "verify-ca" | "verify-full" | "REQUIRED" | "VERIFY_CA" | "VERIFY_IDENTITY"` PostgreSQL accepts `require`, `verify-ca`, and `verify-full`. MySQL accepts `REQUIRED`, `VERIFY_CA`, and `VERIFY_IDENTITY`. The verify modes require a CA certificate; the require modes cannot be used with a CA certificate.
- `--name` `string` required

  The name of the Hyperdrive configuration. Used to identify the configuration in the Cloudflare dashboard and API.
- `--origin-connection-limit` `number` The (soft) maximum number of connections the Hyperdrive is allowed to make to the origin database. Maximum allowed: 20 for free tier accounts, 100 for paid tier accounts. If not specified, defaults to 20 for free tier and 60 for paid tier. Certain Cloudflare-managed origins may be permitted a higher limit. Contact Cloudflare if you need a higher limit.
- `--integration-custom-database-name` `string` The database name to use when connecting. Defaults to `postgres` for PostgreSQL and `mysql` for MySQL.
- `--integration-database-branch-name` `string` The name of the PlanetScale database branch.
- `--integration-database-name` `string` The name of the PlanetScale database.
- `--integration-organization-name` `string` The name of the PlanetScale organization.
- `--integration-provider` `"planetscale"` The database integration provider used by this operation.
- `--integration-scheme` `"postgres" | "postgresql" | "mysql"` Specifies the URL scheme used to connect to your origin database.
- `--origin-database` `string` Set the name of your origin database.
- `--origin-password` `string` Set the password needed to access your origin database. The API never returns this write-only value.
- `--origin-scheme` `"postgres" | "postgresql" | "mysql"` Specifies the URL scheme used to connect to your origin database.
- `--origin-user` `string` Set the user of your origin database.
- `--origin-host` `string` Variant descriptions:
  - Defines the publicly reachable hostname or IP of your origin database. Private, loopback, and link-local IP addresses are not allowed.
  - Defines the host (hostname or IP) of your origin database.
- `--origin-port` `number` Defines the port of your origin database. Defaults to 5432 for PostgreSQL or 3306 for MySQL if not specified.
- `--origin-access-client-id` `string` Defines the Client ID of the Access token to use when connecting to the origin database.
- `--origin-access-client-secret` `string` Defines the Client Secret of the Access Token to use when connecting to the origin database. The API never returns this write-only value.
- `--origin-service-id` `string` The identifier of the Workers VPC Service to connect through. Hyperdrive will egress through the specified VPC Service to reach the origin database.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `hyperdrive delete`

Deletes the specified Hyperdrive.

```sh
cf hyperdrive delete <hyperdrive-id>
```

- `<HYPERDRIVE-ID>` `string` required

  The unique identifier of the Hyperdrive configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `hyperdrive edit`

Updates and returns the specified fields of the Hyperdrive configuration. Custom caching settings are not kept if caching is disabled. For an integration-backed configuration, the integration association is preserved but cannot be changed; omit the integration field.

```sh
cf hyperdrive edit <hyperdrive-id> [options]
```

- `<HYPERDRIVE-ID>` `string` required

  The unique identifier of the Hyperdrive configuration.
- `--caching-disabled` `boolean` Set to true to disable caching of SQL responses. Default is false.
- `--caching-max-age` `number` Specify the maximum duration (in seconds) items should persist in the cache. Defaults to 60 seconds if not specified.
- `--caching-stale-while-revalidate` `number` Specify the number of seconds the cache may serve a stale response. Defaults to 15 seconds if not specified.
- `--mtls-ca-certificate-id` `string` Define CA certificate ID obtained after uploading CA cert.
- `--mtls-certificate-id` `string` Define mTLS certificate ID obtained after uploading client cert.
- `--mtls-sslmode` `"require" | "verify-ca" | "verify-full" | "REQUIRED" | "VERIFY_CA" | "VERIFY_IDENTITY"` PostgreSQL accepts `require`, `verify-ca`, and `verify-full`. MySQL accepts `REQUIRED`, `VERIFY_CA`, and `VERIFY_IDENTITY`. The verify modes require a CA certificate; the require modes cannot be used with a CA certificate.
- `--name` `string` The name of the Hyperdrive configuration. Used to identify the configuration in the Cloudflare dashboard and API. An empty value leaves the name unchanged.
- `--origin-connection-limit` `number` The (soft) maximum number of connections the Hyperdrive is allowed to make to the origin database. Maximum allowed: 20 for free tier accounts, 100 for paid tier accounts. If not specified, defaults to 20 for free tier and 60 for paid tier. Certain Cloudflare-managed origins may be permitted a higher limit. Contact Cloudflare if you need a higher limit.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `hyperdrive get`

Returns the specified Hyperdrive configuration.

```sh
cf hyperdrive get <hyperdrive-id>
```

- `<HYPERDRIVE-ID>` `string` required

  The unique identifier of the Hyperdrive configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `hyperdrive integration planetscale signature`

Returns a short-lived signed authorization for creating a database that is billed through Cloudflare. The caller passes these values to the integration partner's own CLI, which verifies the signature before creating the database. Requires the account to be entitled to Cloudflare-billed databases for the integration.

```sh
cf hyperdrive integration planetscale signature
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `hyperdrive list`

Returns a list of Hyperdrives.

```sh
cf hyperdrive list [options]
```

- `--page` `number` Page number of paginated results.
- `--per-page` `number` Maximum number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `hyperdrive mtls bind`

Enables or disables an uploaded mTLS client or CA certificate for use by Hyperdrive. Enabling a certificate starts deploying it to the Cloudflare network so Hyperdrive configurations can reference it. A certificate cannot be disabled while a Hyperdrive configuration still references it; remove it from those configurations first. Requires Account SSL and Certificates Read in addition to Hyperdrive Write.

```sh
cf hyperdrive mtls bind [options]
```

- `--enabled` `boolean` required

  Set to true to enable the certificate for Hyperdrive, or false to disable it.
- `--mtls-certificate-id` `string` required

  Specifies the ID of the uploaded mTLS client or CA certificate.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `hyperdrive replace`

Replaces and returns the specified Hyperdrive configuration. The request must include the name and complete origin connection details. Omitted caching settings are reset to their defaults, while omitted mTLS settings and origin connection limits are preserved. The integration association is set only during creation and cannot be changed; omit the integration field even when replacing an integration-backed configuration. Use the update operation to modify only selected fields.

```sh
cf hyperdrive replace <hyperdrive-id> [options]
```

- `<HYPERDRIVE-ID>` `string` required

  The unique identifier of the Hyperdrive configuration.
- `--caching-disabled` `boolean` Set to true to disable caching of SQL responses. Default is false.
- `--caching-max-age` `number` Specify the maximum duration (in seconds) items should persist in the cache. Defaults to 60 seconds if not specified.
- `--caching-stale-while-revalidate` `number` Specify the number of seconds the cache may serve a stale response. Defaults to 15 seconds if not specified.
- `--mtls-ca-certificate-id` `string` Define CA certificate ID obtained after uploading CA cert.
- `--mtls-certificate-id` `string` Define mTLS certificate ID obtained after uploading client cert.
- `--mtls-sslmode` `"require" | "verify-ca" | "verify-full" | "REQUIRED" | "VERIFY_CA" | "VERIFY_IDENTITY"` PostgreSQL accepts `require`, `verify-ca`, and `verify-full`. MySQL accepts `REQUIRED`, `VERIFY_CA`, and `VERIFY_IDENTITY`. The verify modes require a CA certificate; the require modes cannot be used with a CA certificate.
- `--name` `string` required

  The name of the Hyperdrive configuration. Used to identify the configuration in the Cloudflare dashboard and API.
- `--origin-database` `string` required

  Set the name of your origin database.
- `--origin-password` `string` required

  Set the password needed to access your origin database. The API never returns this write-only value.
- `--origin-scheme` `"postgres" | "postgresql" | "mysql"` required

  Specifies the URL scheme used to connect to your origin database.
- `--origin-user` `string` required

  Set the user of your origin database.
- `--origin-host` `string` Variant descriptions:
  - Defines the publicly reachable hostname or IP of your origin database. Private, loopback, and link-local IP addresses are not allowed.
  - Defines the host (hostname or IP) of your origin database.
- `--origin-port` `number` Defines the port of your origin database. Defaults to 5432 for PostgreSQL or 3306 for MySQL if not specified.
- `--origin-access-client-id` `string` Defines the Client ID of the Access token to use when connecting to the origin database.
- `--origin-access-client-secret` `string` Defines the Client Secret of the Access Token to use when connecting to the origin database. The API never returns this write-only value.
- `--origin-service-id` `string` The identifier of the Workers VPC Service to connect through. Hyperdrive will egress through the specified VPC Service to reach the origin database.
- `--origin-connection-limit` `number` The (soft) maximum number of connections the Hyperdrive is allowed to make to the origin database. Maximum allowed: 20 for free tier accounts, 100 for paid tier accounts. If not specified, defaults to 20 for free tier and 60 for paid tier. Certain Cloudflare-managed origins may be permitted a higher limit. Contact Cloudflare if you need a higher limit.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `hyperdrive restart`

Restarts the connection pool for the specified Hyperdrive configuration without changing its configuration. Existing connections are drained and a new pool is established at the edge.

```sh
cf hyperdrive restart <hyperdrive-id>
```

- `<HYPERDRIVE-ID>` `string` required

  The unique identifier of the Hyperdrive configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

The following [Wrangler commands](https://developers.cloudflare.com/workers/wrangler/) apply to Hyperdrive.

## `hyperdrive create`

Create a Hyperdrive config

npmyarnpnpm

```
npx wrangler hyperdrive create <NAME>
```

```
yarn wrangler hyperdrive create <NAME>
```

```
pnpm wrangler hyperdrive create <NAME>
```

- `<NAME>` `string` required

  The name of the Hyperdrive config
- `--connection-string` `string` The connection string for the database you want Hyperdrive to connect to - ex: protocol://user:password@host:port/database
- `--service-id` `string` The Workers VPC Service ID of the origin database
- `--origin-host` `string` alias: --host

  The host of the origin database
- `--origin-port` `number` alias: --port

  The port number of the origin database
- `--origin-scheme` `string` alias: --schemedefault: postgresql

  The scheme used to connect to the origin database
- `--database` `string` The name of the database within the origin database
- `--origin-user` `string` alias: --user

  The username used to connect to the origin database
- `--origin-password` `string` alias: --password

  The password used to connect to the origin database
- `--access-client-id` `string` The Client ID of the Access token to use when connecting to the origin database
- `--access-client-secret` `string` The Client Secret of the Access token to use when connecting to the origin database
- `--caching-disabled` `boolean` Disables the caching of SQL responses
- `--max-age` `number` Specifies max duration for which items should persist in the cache, cannot be set when caching is disabled
- `--swr` `number` Indicates the number of seconds cache may serve the response after it becomes stale, cannot be set when caching is disabled
- `--ca-certificate-id` `string` alias: --ca-certificate-uuid

  Sets custom CA certificate when connecting to origin database. Must be valid UUID of already uploaded CA certificate.
- `--mtls-certificate-id` `string` alias: --mtls-certificate-uuid

  Sets custom mTLS client certificates when connecting to origin database. Must be valid UUID of already uploaded public/private key certificates.
- `--sslmode` `string` Sets sslmode for connecting to database. For PostgreSQL: 'require, verify-ca, verify-full'. For MySQL: 'REQUIRED, VERIFY\_CA, VERIFY\_IDENTITY'.
- `--origin-connection-limit` `number` The (soft) maximum number of connections that Hyperdrive may establish to the origin database
- `--binding` `string` The binding name of this resource in your Worker
- `--update-config` `boolean` Automatically update your config file with the newly added resource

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

## `hyperdrive delete`

Delete a Hyperdrive config

npmyarnpnpm

```
npx wrangler hyperdrive delete <ID>
```

```
yarn wrangler hyperdrive delete <ID>
```

```
pnpm wrangler hyperdrive delete <ID>
```

- `<ID>` `string` required

  The ID of the Hyperdrive config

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

## `hyperdrive get`

Get a Hyperdrive config

npmyarnpnpm

```
npx wrangler hyperdrive get <ID>
```

```
yarn wrangler hyperdrive get <ID>
```

```
pnpm wrangler hyperdrive get <ID>
```

- `<ID>` `string` required

  The ID of the Hyperdrive config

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

## `hyperdrive list`

List Hyperdrive configs

npmyarnpnpm

```
npx wrangler hyperdrive list
```

```
yarn wrangler hyperdrive list
```

```
pnpm wrangler hyperdrive list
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

## `hyperdrive planetscale signature`


Experimental

Generate a signed authorization for creating a Cloudflare-billed PlanetScale database

npmyarnpnpm

```
npx wrangler hyperdrive planetscale signature
```

```
yarn wrangler hyperdrive planetscale signature
```

```
pnpm wrangler hyperdrive planetscale signature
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

## `hyperdrive update`

Update a Hyperdrive config

npmyarnpnpm

```
npx wrangler hyperdrive update <ID>
```

```
yarn wrangler hyperdrive update <ID>
```

```
pnpm wrangler hyperdrive update <ID>
```

- `<ID>` `string` required

  The ID of the Hyperdrive config
- `--name` `string` Give your config a new name
- `--connection-string` `string` The connection string for the database you want Hyperdrive to connect to - ex: protocol://user:password@host:port/database
- `--service-id` `string` The Workers VPC Service ID of the origin database
- `--origin-host` `string` alias: --host

  The host of the origin database
- `--origin-port` `number` alias: --port

  The port number of the origin database
- `--origin-scheme` `string` alias: --scheme

  The scheme used to connect to the origin database
- `--database` `string` The name of the database within the origin database
- `--origin-user` `string` alias: --user

  The username used to connect to the origin database
- `--origin-password` `string` alias: --password

  The password used to connect to the origin database
- `--access-client-id` `string` The Client ID of the Access token to use when connecting to the origin database
- `--access-client-secret` `string` The Client Secret of the Access token to use when connecting to the origin database
- `--caching-disabled` `boolean` Disables the caching of SQL responses
- `--max-age` `number` Specifies max duration for which items should persist in the cache, cannot be set when caching is disabled
- `--swr` `number` Indicates the number of seconds cache may serve the response after it becomes stale, cannot be set when caching is disabled
- `--ca-certificate-id` `string` alias: --ca-certificate-uuid

  Sets custom CA certificate when connecting to origin database. Must be valid UUID of already uploaded CA certificate.
- `--mtls-certificate-id` `string` alias: --mtls-certificate-uuid

  Sets custom mTLS client certificates when connecting to origin database. Must be valid UUID of already uploaded public/private key certificates.
- `--sslmode` `string` Sets sslmode for connecting to database. For PostgreSQL: 'require, verify-ca, verify-full'. For MySQL: 'REQUIRED, VERIFY\_CA, VERIFY\_IDENTITY'.
- `--origin-connection-limit` `number` The (soft) maximum number of connections that Hyperdrive may establish to the origin database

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
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/hyperdrive/reference/cli-commands/#page","headline":"CLI commands","description":"Cloudflare CLI (cf) and Wrangler commands for creating and managing Hyperdrive configurations.","url":"https://developers.cloudflare.com/hyperdrive/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/hyperdrive/reference/cli-commands/og.png?v=b6446a99f9dec7d2","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
