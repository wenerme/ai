---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for creating, managing, and querying Vectorize indexes.
title: CLI commands
image: https://developers.cloudflare.com/vectorize/reference/cli-commands/og.png?v=a9cd8a667c128377
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/vectorize/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Note

Vectorize CLI commands operate against remote Vectorize indexes in your Cloudflare account. Vectorize does not support `--local` simulations. For a full walkthrough, refer to [Introduction to Vectorize](https://developers.cloudflare.com/vectorize/get-started/intro/).

## `vectorize create`

Creates and returns a new Vectorize Index.

```sh
cf vectorize create [options]
```

- `--index-config-dimensions` `number` Specifies the number of dimensions for the index
- `--index-config-metric` `"cosine" | "euclidean" | "dot-product"` Specifies the type of metric to use calculating distance.
- `--index-config-preset` `"@cf/baai/bge-small-en-v1.5" | "@cf/baai/bge-base-en-v1.5" | "@cf/baai/bge-large-en-v1.5" | "openai/text-embedding-ada-002" | "cohere/embed-multilingual-v2.0"` Specifies the preset to use for the index.
- `--description` `string` Specifies the description of the index.
- `--name` `string` required

  The name field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `vectorize delete`

Deletes the specified Vectorize Index.

```sh
cf vectorize delete <index-name>
```

- `<INDEX-NAME>` `string` required

  Index name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `vectorize get`

Returns the specified Vectorize Index.

```sh
cf vectorize get <index-name>
```

- `<INDEX-NAME>` `string` required

  Index name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `vectorize info`

Get information about a vectorize index.

```sh
cf vectorize info <index-name>
```

- `<INDEX-NAME>` `string` required

  Index name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `vectorize list`

Returns a list of Vectorize Indexes

```sh
cf vectorize list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `vectorize metadata-indexes create`

Enable metadata filtering based on metadata property. Limited to 10 properties.

```sh
cf vectorize metadata-indexes create <index-name> [options]
```

- `<INDEX-NAME>` `string` required

  Index name
- `--index-type` `"string" | "number" | "boolean"` required

  Specifies the type of metadata property to index.
- `--property-name` `string` required

  Specifies the metadata property to index.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `vectorize metadata-indexes delete`

Allow Vectorize to delete the specified metadata index.

```sh
cf vectorize metadata-indexes delete <index-name> [options]
```

- `<INDEX-NAME>` `string` required

  Index name
- `--property-name` `string` required

  Specifies the metadata property for which the index must be deleted.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `vectorize metadata-indexes list`

List Metadata Indexes for the specified Vectorize Index.

```sh
cf vectorize metadata-indexes list [options]
```

- `--index-name` `string` required

  Index name
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `vectorize vectors bulk-delete`

Delete a set of vectors from an index by their vector identifiers.

```sh
cf vectorize vectors bulk-delete [options]
```

- `--index-name` `string` required

  Index name
- `--ids` `string` A list of vector identifiers to delete from the index indicated by the path.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `vectorize vectors bulk-get`

Get a set of vectors from an index by their vector identifiers.

```sh
cf vectorize vectors bulk-get [options]
```

- `--index-name` `string` required

  Index name
- `--ids` `string` A list of vector identifiers to retrieve from the index indicated by the path.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `vectorize vectors insert`

Inserts vectors into the specified index and returns a mutation id corresponding to the vectors enqueued for insertion.

```sh
cf vectorize vectors insert <index-name> [options]
```

- `<INDEX-NAME>` `string` required

  Index name
- `--unparsable-behavior` `"error" | "discard"` Behavior for ndjson parse failures.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

## `vectorize vectors list`

Returns a paginated list of vector identifiers from the specified index.

```sh
cf vectorize vectors list [options]
```

- `--index-name` `string` required

  Index name
- `--result-count` `number` Maximum number of vectors to return
- `--cursor` `string` Cursor for pagination to get the next page of results
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `vectorize vectors query`

Finds vectors closest to a given vector in an index.

```sh
cf vectorize vectors query <index-name> [options]
```

- `<INDEX-NAME>` `string` required

  Index name
- `--filter` `string` A metadata filter expression used to limit nearest neighbor results. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": unknown}.
- `--return-metadata` `"none" | "indexed" | "all"` default: none

  Whether to return no metadata, indexed metadata or all metadata associated with the closest vectors.
- `--return-values` `boolean` default: false

  Whether to return the values associated with the closest vectors.
- `--top-k` `number` default: 5

  The number of nearest neighbors to find.
- `--vector` `string` required

  The search vector that will be used to find the nearest neighbors.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `vectorize vectors upsert`

Upserts vectors into the specified index, creating them if they do not exist and returns a mutation id corresponding to the vectors enqueued for upsertion.

```sh
cf vectorize vectors upsert <index-name> [options]
```

- `<INDEX-NAME>` `string` required

  Index name
- `--unparsable-behavior` `"error" | "discard"` Behavior for ndjson parse failures.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

Vectorize uses the following [Wrangler commands](https://developers.cloudflare.com/workers/wrangler/commands/).

## `vectorize create`

Create a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize create <NAME>
```

```
yarn wrangler vectorize create <NAME>
```

```
pnpm wrangler vectorize create <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index to create (must be unique).
- `--dimensions` `number` The dimension size to configure this index for, based on the output dimensions of your ML model.
- `--metric` `string` The distance metric to use for searching within the index.
- `--preset` `string` The name of an preset representing an embeddings model: Vectorize will configure the dimensions and distance metric for you when provided.
- `--description` `string` An optional description for this index.
- `--json` `boolean` default: false

  Return output as JSON
- `--deprecated-v1` `boolean` default: false

  Create a deprecated Vectorize V1 index. This is not recommended and indexes created with this option need all other Vectorize operations to have this option enabled.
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

## `vectorize delete`

Delete a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize delete <NAME>
```

```
yarn wrangler vectorize delete <NAME>
```

```
pnpm wrangler vectorize delete <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index
- `--force` `boolean` alias: --ydefault: false

  Skip confirmation
- `--deprecated-v1` `boolean` default: false

  Delete a deprecated Vectorize V1 index.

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

## `vectorize get`

Get a Vectorize index by name

npmyarnpnpm

```
npx wrangler vectorize get <NAME>
```

```
yarn wrangler vectorize get <NAME>
```

```
pnpm wrangler vectorize get <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--json` `boolean` default: false

  Return output as JSON
- `--deprecated-v1` `boolean` default: false

  Fetch a deprecated V1 Vectorize index. This must be enabled if the index was created with V1 option.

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

## `vectorize list`

List your Vectorize indexes

npmyarnpnpm

```
npx wrangler vectorize list
```

```
yarn wrangler vectorize list
```

```
pnpm wrangler vectorize list
```

- `--json` `boolean` default: false

  Return output as JSON
- `--deprecated-v1` `boolean` default: false

  List deprecated Vectorize V1 indexes for your account.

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

## `vectorize list-vectors`

List vector identifiers in a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize list-vectors <NAME>
```

```
yarn wrangler vectorize list-vectors <NAME>
```

```
pnpm wrangler vectorize list-vectors <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index
- `--count` `number` Maximum number of vectors to return (1-1000)
- `--cursor` `string` Cursor for pagination to get the next page of results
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

## `vectorize query`

Query a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize query <NAME>
```

```
yarn wrangler vectorize query <NAME>
```

```
pnpm wrangler vectorize query <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index
- `--vector` `number` Vector to query the Vectorize Index
- `--vector-id` `string` Identifier for a vector in the index against which the index should be queried
- `--top-k` `number` default: 5

  The number of results (nearest neighbors) to return
- `--return-values` `boolean` default: false

  Specify if the vector values should be included in the results
- `--return-metadata` `string` default: none

  Specify if the vector metadata should be included in the results
- `--namespace` `string` Filter the query results based on this namespace
- `--filter` `string` Filter the query results based on this metadata filter.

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

## `vectorize insert`

Insert vectors into a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize insert <NAME> --file <FILE>
```

```
yarn wrangler vectorize insert <NAME> --file <FILE>
```

```
pnpm wrangler vectorize insert <NAME> --file <FILE>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--file` `string` required

  A file containing line separated json (ndjson) vector objects.
- `--batch-size` `number` default: 1000

  Number of vector records to include when sending to the Cloudflare API.
- `--json` `boolean` default: false

  return output as JSON
- `--deprecated-v1` `boolean` default: false

  Insert into a deprecated V1 Vectorize index. This must be enabled if the index was created with the V1 option.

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

## `vectorize upsert`

Upsert vectors into a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize upsert <NAME> --file <FILE>
```

```
yarn wrangler vectorize upsert <NAME> --file <FILE>
```

```
pnpm wrangler vectorize upsert <NAME> --file <FILE>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--file` `string` required

  A file containing line separated json (ndjson) vector objects.
- `--batch-size` `number` default: 5000

  Number of vector records to include in a single upsert batch when sending to the Cloudflare API.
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

## `vectorize get-vectors`

Get vectors from a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize get-vectors <NAME> --ids <IDS>
```

```
yarn wrangler vectorize get-vectors <NAME> --ids <IDS>
```

```
pnpm wrangler vectorize get-vectors <NAME> --ids <IDS>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--ids` `string` required

  Vector identifiers to be fetched from the Vectorize Index. Example: `--ids a 'b' 1 '2'`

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

## `vectorize delete-vectors`

Delete vectors in a Vectorize index

npmyarnpnpm

```
npx wrangler vectorize delete-vectors <NAME> --ids <IDS>
```

```
yarn wrangler vectorize delete-vectors <NAME> --ids <IDS>
```

```
pnpm wrangler vectorize delete-vectors <NAME> --ids <IDS>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--ids` `string` required

  Vector identifiers to be deleted from the Vectorize Index. Example: `--ids a 'b' 1 '2'`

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

## `vectorize info`

Get additional details about the index

npmyarnpnpm

```
npx wrangler vectorize info <NAME>
```

```
yarn wrangler vectorize info <NAME>
```

```
pnpm wrangler vectorize info <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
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

## `vectorize create-metadata-index`

Enable metadata filtering on the specified property

npmyarnpnpm

```
npx wrangler vectorize create-metadata-index <NAME> --property-name <PROPERTY-NAME> --type <TYPE>
```

```
yarn wrangler vectorize create-metadata-index <NAME> --property-name <PROPERTY-NAME> --type <TYPE>
```

```
pnpm wrangler vectorize create-metadata-index <NAME> --property-name <PROPERTY-NAME> --type <TYPE>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--property-name` `string` required

  The name of the metadata property to index.
- `--type` `string` required

  The type of metadata property to index. Valid types are 'string', 'number' and 'boolean'.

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

## `vectorize list-metadata-index`

List metadata properties on which metadata filtering is enabled

npmyarnpnpm

```
npx wrangler vectorize list-metadata-index <NAME>
```

```
yarn wrangler vectorize list-metadata-index <NAME>
```

```
pnpm wrangler vectorize list-metadata-index <NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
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

## `vectorize delete-metadata-index`

Delete metadata indexes

npmyarnpnpm

```
npx wrangler vectorize delete-metadata-index <NAME> --property-name <PROPERTY-NAME>
```

```
yarn wrangler vectorize delete-metadata-index <NAME> --property-name <PROPERTY-NAME>
```

```
pnpm wrangler vectorize delete-metadata-index <NAME> --property-name <PROPERTY-NAME>
```

- `<NAME>` `string` required

  The name of the Vectorize index.
- `--property-name` `string` required

  The name of the metadata property to index.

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
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/vectorize/reference/cli-commands/#page","headline":"CLI commands","description":"Cloudflare CLI (cf) and Wrangler commands for creating, managing, and querying Vectorize indexes.","url":"https://developers.cloudflare.com/vectorize/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/vectorize/reference/cli-commands/og.png?v=a9cd8a667c128377","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
