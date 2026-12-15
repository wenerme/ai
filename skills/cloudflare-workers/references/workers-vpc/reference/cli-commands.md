---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for creating and managing Workers VPC services.
title: CLI commands
image: https://developers.cloudflare.com/workers-vpc/reference/cli-commands/og.png?v=6138e0e60472e3a9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers-vpc/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Create, inspect, update, and delete Workers VPC services from the command line using the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) or [Wrangler](https://developers.cloudflare.com/workers/wrangler/).

Both CLIs interact with the same Workers VPC API:

- All Workers VPC commands call the remote Cloudflare API and do not run against a local simulation.
- Updating a service sends a `PUT` request that replaces the entire service configuration. Inspect the current configuration with `get` first ( `cf workers-vpc services get <SERVICE_ID>` or `wrangler vpc service get <SERVICE_ID>`) and include every field and TLS setting you want to keep.

The following [`cf`](https://developers.cloudflare.com/cf/) commands manage Workers VPC services. When creating or updating a service, pass `--host-network-tunnel-id` with `--host-ipv4` or `--host-ipv6`, and pass `--host-resolver-network-tunnel-id` with `--host-hostname`.

## `workers-vpc services create`

Creates a new Workers VPC connectivity service in the account.

```sh
cf workers-vpc services create [options]
```

- `--host-ipv4` `string` The host.ipv4 field
- `--host-network-tunnel-id` `string` The host.network.tunnel\_id field
- `--host-ipv6` `string` The host.ipv6 field
- `--host-hostname` `string` The host.hostname field
- `--host-resolver-network-resolver-ips` `string` The host.resolver\_network.resolver\_ips field
- `--host-resolver-network-tunnel-id` `string` The host.resolver\_network.tunnel\_id field
- `--name` `string` required

  The name field
- `--tls-settings-cert-verification-mode` `string` TLS certificate verification mode for the connection to the origin.
  - `"verify_full"` — verify certificate chain and hostname (default)
  - `"verify_ca"` — verify certificate chain only, skip hostname check
  - `"disabled"` — do not verify the server certificate at all `disabled` cannot be combined with `certificate_authority`: a custom CA is only used to verify the server certificate.
- `--tls-settings-certificate-authority` `string` UUID of the custom CA certificate or chain.
- `--tls-settings-client-certificate` `string` UUID of the mTLS client certificate and private key.
- `--type` `"tcp" | "http"` required

  The type field
- `--http-port` `number` The http\_port field
- `--https-port` `number` The https\_port field
- `--app-protocol` `"postgresql" | "mysql"` The app\_protocol field
- `--tcp-port` `number` The tcp\_port field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `workers-vpc services delete`

Removes a single Workers VPC connectivity service by its ID. Any Worker bindings referencing this service will stop working.

```sh
cf workers-vpc services delete <service-id>
```

- `<SERVICE-ID>` `string` required

  Service ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `workers-vpc services get`

Fetches a single Workers VPC connectivity service by its ID.

```sh
cf workers-vpc services get <service-id>
```

- `<SERVICE-ID>` `string` required

  Service ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-vpc services list`

Lists the Workers VPC connectivity services in the account.

```sh
cf workers-vpc services list [options]
```

- `--type` `"tcp" | "http"` Type
- `--page` `number` Current page in the response
- `--per-page` `number` Max amount of entries returned per page
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `workers-vpc services update`

Updates an existing Workers VPC connectivity service by its ID.

```sh
cf workers-vpc services update <service-id> [options]
```

- `<SERVICE-ID>` `string` required

  Service ID
- `--host-ipv4` `string` The host.ipv4 field
- `--host-network-tunnel-id` `string` The host.network.tunnel\_id field
- `--host-ipv6` `string` The host.ipv6 field
- `--host-hostname` `string` The host.hostname field
- `--host-resolver-network-resolver-ips` `string` The host.resolver\_network.resolver\_ips field
- `--host-resolver-network-tunnel-id` `string` The host.resolver\_network.tunnel\_id field
- `--name` `string` required

  The name field
- `--tls-settings-cert-verification-mode` `string` TLS certificate verification mode for the connection to the origin.
  - `"verify_full"` — verify certificate chain and hostname (default)
  - `"verify_ca"` — verify certificate chain only, skip hostname check
  - `"disabled"` — do not verify the server certificate at all `disabled` cannot be combined with `certificate_authority`: a custom CA is only used to verify the server certificate.
- `--tls-settings-certificate-authority` `string` UUID of the custom CA certificate or chain.
- `--tls-settings-client-certificate` `string` UUID of the mTLS client certificate and private key.
- `--type` `"tcp" | "http"` required

  The type field
- `--http-port` `number` The http\_port field
- `--https-port` `number` The https\_port field
- `--app-protocol` `"postgresql" | "mysql"` The app\_protocol field
- `--tcp-port` `number` The tcp\_port field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

The following [Wrangler](https://developers.cloudflare.com/workers/wrangler/) commands manage Workers VPC services.

## `vpc service create`

Create a new VPC service

npmyarnpnpm

```
npx wrangler vpc service create <NAME> --type <TYPE> --tunnel-id <TUNNEL-ID>
```

```
yarn wrangler vpc service create <NAME> --type <TYPE> --tunnel-id <TUNNEL-ID>
```

```
pnpm wrangler vpc service create <NAME> --type <TYPE> --tunnel-id <TUNNEL-ID>
```

- `<NAME>` `string` required

  The name of the VPC service
- `--type` `string` required

  The type of the VPC service
- `--tcp-port` `number` TCP port number
- `--app-protocol` `string` Application protocol for the TCP service
- `--http-port` `number` HTTP port (default: 80)
- `--https-port` `number` HTTPS port number (default: 443)
- `--ipv4` `string` IPv4 address for the host \[conflicts with --ipv6]
- `--ipv6` `string` IPv6 address for the host \[conflicts with --ipv4]
- `--hostname` `string` Hostname for the host
- `--resolver-ips` `string` Comma-separated list of resolver IPs
- `--tunnel-id` `string` required

  UUID of the Cloudflare tunnel
- `--cert-verification-mode` `string` Origin verification: verify\_full checks chain and hostname; verify\_ca checks chain only; disabled skips verification and cannot be used with a custom CA. Required when providing certificates. On update, TLS options you omit are cleared
- `--certificate-authority` `string` UUID returned by wrangler cert upload certificate-authority
- `--client-certificate` `string` UUID returned by wrangler cert upload mtls-certificate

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

## `vpc service delete`

Delete a VPC service

npmyarnpnpm

```
npx wrangler vpc service delete <SERVICE-ID>
```

```
yarn wrangler vpc service delete <SERVICE-ID>
```

```
pnpm wrangler vpc service delete <SERVICE-ID>
```

- `<SERVICE-ID>` `string` required

  The ID of the service to delete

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

## `vpc service get`

Get a VPC service

npmyarnpnpm

```
npx wrangler vpc service get <SERVICE-ID>
```

```
yarn wrangler vpc service get <SERVICE-ID>
```

```
pnpm wrangler vpc service get <SERVICE-ID>
```

- `<SERVICE-ID>` `string` required

  The ID of the VPC service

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

## `vpc service list`

List VPC services

npmyarnpnpm

```
npx wrangler vpc service list
```

```
yarn wrangler vpc service list
```

```
pnpm wrangler vpc service list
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

## `vpc service update`

Update a VPC service

npmyarnpnpm

```
npx wrangler vpc service update <SERVICE-ID> --name <NAME> --type <TYPE> --tunnel-id <TUNNEL-ID>
```

```
yarn wrangler vpc service update <SERVICE-ID> --name <NAME> --type <TYPE> --tunnel-id <TUNNEL-ID>
```

```
pnpm wrangler vpc service update <SERVICE-ID> --name <NAME> --type <TYPE> --tunnel-id <TUNNEL-ID>
```

- `<SERVICE-ID>` `string` required

  The ID of the VPC service to update
- `--name` `string` required

  The name of the VPC service
- `--type` `string` required

  The type of the VPC service
- `--tcp-port` `number` TCP port number
- `--app-protocol` `string` Application protocol for the TCP service
- `--http-port` `number` HTTP port (default: 80)
- `--https-port` `number` HTTPS port number (default: 443)
- `--ipv4` `string` IPv4 address for the host \[conflicts with --ipv6]
- `--ipv6` `string` IPv6 address for the host \[conflicts with --ipv4]
- `--hostname` `string` Hostname for the host
- `--resolver-ips` `string` Comma-separated list of resolver IPs
- `--tunnel-id` `string` required

  UUID of the Cloudflare tunnel
- `--cert-verification-mode` `string` Origin verification: verify\_full checks chain and hostname; verify\_ca checks chain only; disabled skips verification and cannot be used with a custom CA. Required when providing certificates. On update, TLS options you omit are cleared
- `--certificate-authority` `string` UUID returned by wrangler cert upload certificate-authority
- `--client-certificate` `string` UUID returned by wrangler cert upload mtls-certificate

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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers-vpc/reference/cli-commands/#page","headline":"CLI commands","description":"Cloudflare CLI (cf) and Wrangler commands for creating and managing Workers VPC services.","url":"https://developers.cloudflare.com/workers-vpc/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/workers-vpc/reference/cli-commands/og.png?v=6138e0e60472e3a9","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
