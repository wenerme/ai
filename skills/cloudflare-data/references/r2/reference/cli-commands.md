---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare CLI (cf) and Wrangler commands for managing R2 buckets, objects, temporary credentials, and migrations.
title: CLI commands
image: https://developers.cloudflare.com/r2/reference/cli-commands/og.png?v=650935d334f78d53
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/r2/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

R2 commands in the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) manage buckets, objects, temporary credentials, and Super Slurper migrations from the command line. Commands operate on remote R2 resources by default. Pass `--local` to `cf r2 objects` commands to target local development state instead.

## `r2 buckets`

Create and configure R2 buckets, including CORS, custom and managed domains, event notifications, lifecycle rules, bucket locks, local uploads, Sippy, and background jobs.

### `r2 buckets cors delete`

Delete the CORS policy for a bucket.

```sh
cf r2 buckets cors delete <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 buckets cors get`

Get the CORS policy for a bucket.

```sh
cf r2 buckets cors get <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets cors replace`

Replaces the Cross-Origin Resource Sharing (CORS) rules for an R2 bucket. Rules specify which origins, methods, and headers are allowed for browser requests to objects in the bucket.

```sh
cf r2 buckets cors replace <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--rules` `string` The rules field. Provide as a JSON array of objects. Shape: \[{"allowed": {...}, "exposeHeaders"?: \[string], "id"?: string, "maxAgeSeconds"?: number}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets create`

Creates an R2 bucket in the account and selected jurisdiction, with an optional location hint and default storage class.

```sh
cf r2 buckets create [options]
```

- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--location-hint` `"apac" | "eeur" | "enam" | "weur" | "wnam" | "oc"` Location of the bucket.
- `--name` `string` required

  Name of the bucket.
- `--storage-class` `"Standard" | "InfrequentAccess"` default: Standard

  Storage class for newly uploaded objects, unless specified otherwise.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets delete`

Deletes an empty R2 bucket and its configuration. The bucket must have no objects, no in-progress multipart uploads, and no event notification rules; otherwise the request fails.

```sh
cf r2 buckets delete <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 buckets domains custom create`

Register a new custom domain for an existing R2 bucket.

```sh
cf r2 buckets domains custom create <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--ciphers` `string` An allowlist of ciphers for TLS termination. These ciphers must be in the BoringSSL format.
- `--domain` `string` required

  Name of the custom domain to be added.
- `--enabled` `boolean` required

  Whether to enable public bucket access at the custom domain. If undefined, the domain will be enabled.
- `--min-tls` `"1.0" | "1.1" | "1.2" | "1.3"` Minimum TLS Version the custom domain will accept for incoming connections. If not set, defaults to 1.0.
- `--zone-id` `string` required

  Zone ID of the custom domain.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets domains custom delete`

Disconnects a custom domain from an R2 bucket and removes its configuration. Access through other enabled custom domains or the bucket's r2.dev domain is unaffected.

```sh
cf r2 buckets domains custom delete <domain> [options]
```

- `<DOMAIN>` `string` required

  Name of the custom domain.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 buckets domains custom edit`

Edit the configuration for a custom domain on an existing R2 bucket.

```sh
cf r2 buckets domains custom edit <domain> [options]
```

- `<DOMAIN>` `string` required

  Name of the custom domain.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--ciphers` `string` An allowlist of ciphers for TLS termination. These ciphers must be in the BoringSSL format.
- `--enabled` `boolean` Whether to enable public bucket access at the specified custom domain.
- `--min-tls` `"1.0" | "1.1" | "1.2" | "1.3"` Minimum TLS Version the custom domain will accept for incoming connections. If not set, defaults to previous value.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets domains custom get`

Get the configuration for a custom domain on an existing R2 bucket.

```sh
cf r2 buckets domains custom get <domain> [options]
```

- `<DOMAIN>` `string` required

  Name of the custom domain.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets domains custom list`

Gets a list of all custom domains registered with an existing R2 bucket.

```sh
cf r2 buckets domains custom list [options]
```

- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets domains managed get`

Gets the R2 bucket's managed r2.dev domain and whether public access is enabled. The r2.dev domain is rate-limited and intended for development use.

```sh
cf r2 buckets domains managed get <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets domains managed replace`

Enables or disables public access to the R2 bucket through its managed r2.dev domain. Custom domain access is unaffected. The r2.dev domain is rate-limited and intended for development use.

```sh
cf r2 buckets domains managed replace <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--enabled` `boolean` required

  Whether to enable public bucket access at the r2.dev domain.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets edit`

Changes the default storage class for newly uploaded objects in an existing R2 bucket. Existing objects retain their storage class, and individual uploads can override the bucket default.

```sh
cf r2 buckets edit <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--cf-r2-storage-class` `string` required

  Storage class for newly uploaded objects, unless specified otherwise.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets event-notifications create`

Creates rules that send notifications for matching R2 object events to the specified Cloudflare Queue. Rules can filter objects by key prefix and suffix. New rules are added to any existing rules for the queue; a rule that overlaps an existing rule is rejected.

```sh
cf r2 buckets event-notifications create <queue-id> [options]
```

- `<QUEUE-ID>` `string` required

  ID of the Cloudflare Queue that receives notifications for matching R2 object events.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--rules` `string` required

  Array of rules to drive notifications. Provide as a JSON array of objects. Shape: \[{"actions": \["PutObject" | "CopyObject" | "DeleteObject" | ...more], "description"?: string, "prefix"?: string, "suffix"?: string}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets event-notifications delete`

Deletes the specified event notification rules for an R2 bucket and Cloudflare Queue. Provide ruleIds in the request body to select rules. If no body is provided, all rules for that bucket and queue are deleted.

```sh
cf r2 buckets event-notifications delete <queue-id> [options]
```

- `<QUEUE-ID>` `string` required

  ID of the Cloudflare Queue that receives notifications for matching R2 object events.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--rule-ids` `string` Array of rule ids to delete.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets event-notifications get`

Gets the event notification rules for the specified R2 bucket and Cloudflare Queue. The response includes the queue's configuration and its array of rules.

```sh
cf r2 buckets event-notifications get <queue-id> [options]
```

- `<QUEUE-ID>` `string` required

  ID of the Cloudflare Queue that receives notifications for matching R2 object events.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets event-notifications list`

Lists event notification rules for an R2 bucket, grouped by the Cloudflare Queue that receives matching object events.

```sh
cf r2 buckets event-notifications list [options]
```

- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets get`

Gets properties of an existing R2 bucket.

```sh
cf r2 buckets get <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets jobs create`

Creates a background job for an R2 bucket. The `jobType` field selects the job: - **`prefixDelete`**: deletes every object whose key begins with `prefix`. A non-empty prefix must end in `/`. An empty prefix (`""`) empties the entire bucket. - **`storageClassMigration`**: migrates every object in the bucket between storage classes. `sourceStorageClass` and `destinationStorageClass` must be provided together and must differ; omitting both migrates from `InfrequentAccess` to `Standard`. Poll the returned `id` with the Get Bucket Job endpoint. Small prefix-delete jobs can finish synchronously and return `COMPLETED`. Objects uploaded after a background job starts are not affected by that job. For prefix-delete jobs: abort active multipart uploads before submitting the request, since a synchronously completed job does not abort them, and avoid writing objects or starting multipart uploads while a bucket-emptying job is in progress. Each request creates a distinct job, and the number of active prefix-delete jobs is limited per bucket; wait for an existing job to finish before retrying a request rejected with HTTP 429. A bucket cannot be emptied while event notifications are configured (HTTP 409 / error code 10083). To protect a bucket with R2 Data Catalog enabled, send the `cf-r2-data-catalog-check` header; a conflict is returned with HTTP 409 / error code 10081. Prefix-delete jobs require permission to delete objects; storage-class migration jobs require permission to write to the bucket.

```sh
cf r2 buckets jobs create <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--cf-r2-data-catalog-check` `string` For prefix-delete jobs, set this header to reject the request when R2 Data Catalog is enabled for the bucket.
- `--job-type` `"prefixDelete" | "storageClassMigration"` required

  The jobType field
- `--prefix` `string` Prefix matched against object keys. A non-empty value must end in `/`. An empty string empties the entire bucket.
- `--destination-storage-class` `"Standard" | "InfrequentAccess"` The destinationStorageClass field
- `--source-storage-class` `"Standard" | "InfrequentAccess"` The sourceStorageClass field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets jobs get`

Gets the current status of a background job of any type for an R2 bucket. Poll this endpoint with the job identifier returned by Create Bucket Job until the status is `COMPLETED`, `FAILED`, or `CANCELLED`.

```sh
cf r2 buckets jobs get <job-id> [options]
```

- `<JOB-ID>` `string` required

  Identifier returned when the background job was submitted.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets jobs list`

Lists background jobs for an R2 bucket, including prefix-delete (and bucket-emptying) jobs and storage-class migration jobs. Jobs of every type are returned unless `jobType` is provided.

```sh
cf r2 buckets jobs list [options]
```

- `--bucket-name` `string` required

  Name of the bucket.
- `--job-type` `"prefixDelete" | "storageClassMigration"` Restricts results to jobs of the specified type.
- `--status` `"ENQUEUED" | "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED"` Restricts results to jobs with the specified status. `jobType` is required when this parameter is provided.
- `--max-keys` `number` Maximum number of jobs to return.
- `--continuation-token` `string` Pagination token received as `nextContinuationToken` in the previous response.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets lifecycle get`

Get object lifecycle rules for a bucket.

```sh
cf r2 buckets lifecycle get <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets lifecycle replace`

Replaces the object lifecycle rules for an R2 bucket. Rules match object-key prefixes and can expire objects, abort incomplete multipart uploads, or transition objects to Infrequent Access storage.

```sh
cf r2 buckets lifecycle replace <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--rules` `string` The rules field. Provide as a JSON array of objects. Shape: \[{"conditions": {...}, "enabled": boolean, "id": string, "abortMultipartUploadsTransition"?: {...}, "deleteObjectsTransition"?: {...}, ...more}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets list`

Lists a page of R2 buckets in the account and selected jurisdiction. Use the returned cursor to retrieve the next page.

```sh
cf r2 buckets list [options]
```

- `--name-contains` `string` Bucket names to filter by. Only buckets with this phrase in their name will be returned.
- `--start-after` `string` Bucket name to start searching after. Buckets are ordered lexicographically.
- `--per-page` `number` Maximum number of buckets to return in a single call.
- `--order` `"name"` Field to order buckets by.
- `--direction` `"asc" | "desc"` Direction to order buckets.
- `--cursor` `string` Pagination cursor received during the last List Buckets call. R2 buckets are paginated using cursors instead of page numbers.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets local-uploads get`

Gets the Local Uploads configuration for an R2 bucket. When enabled, object data is written near the client before being asynchronously copied to the bucket's primary region. Local Uploads is only supported in the default jurisdiction.

```sh
cf r2 buckets local-uploads get <bucket-name>
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets local-uploads replace`

Enables or disables Local Uploads for an R2 bucket in the default jurisdiction. When enabled, object data is written near the client before being asynchronously copied to the bucket's primary region. Disabling Local Uploads allows existing replication to finish.

```sh
cf r2 buckets local-uploads replace <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--enabled` `boolean` required

  Whether to enable local uploads for this bucket.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets locks delete`

Delete all lock rules for a bucket.

```sh
cf r2 buckets locks delete <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 buckets locks get`

Get lock rules for a bucket.

```sh
cf r2 buckets locks get <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets locks replace`

Replaces the lock rules for an R2 bucket. Enabled rules prevent matching objects from being overwritten or deleted for a duration, until a date, or indefinitely. Rules apply to existing and newly uploaded objects.

```sh
cf r2 buckets locks replace <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--rules` `string` The rules field. Provide as a JSON array of objects. Shape: \[{"condition": {...}, "enabled": boolean, "id": string, "prefix"?: string}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets metrics list`

Get Storage/Object Count Metrics across all buckets in your account. Note that Account-Level Metrics may not immediately reflect the latest data.

```sh
cf r2 buckets metrics list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 buckets sippy disable`

Disables Sippy on-demand migration for an R2 bucket. Requests no longer fetch missing objects from the source storage provider. Objects already copied to R2 remain in the bucket.

```sh
cf r2 buckets sippy disable <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 buckets sippy enable`

Configures and enables Sippy on-demand migration for an R2 bucket. When a requested object is missing from R2, Sippy serves it from the configured source storage provider and copies it to R2.

```sh
cf r2 buckets sippy enable <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--destination-access-key-id` `string` ID of a Cloudflare API token. This is the value labelled "Access Key ID" when creating an API. token from the [R2 dashboard](https://dash.cloudflare.com/?to=/:account/r2/api-tokens). Sippy will use this token when writing objects to R2, so it is best to scope this token to the bucket you're enabling Sippy for.
- `--destination-provider` `"r2"` The destination.provider field
- `--destination-secret-access-key` `string` Value of a Cloudflare API token. This is the value labelled "Secret Access Key" when creating an API. token from the [R2 dashboard](https://dash.cloudflare.com/?to=/:account/r2/api-tokens). Sippy will use this token when writing objects to R2, so it is best to scope this token to the bucket you're enabling Sippy for.
- `--source-access-key-id` `string` Access Key ID of an IAM credential (ideally scoped to a single S3 bucket).
- `--source-bucket` `string` Variant descriptions:
  - Name of the AWS S3 bucket. 3-255 characters of letters, digits, `.`, `_` and `-`, starting and ending with a letter or digit, with no adjacent periods.
  - Name of the GCS bucket. Lowercase letters, digits, `.`, `_` and `-`, starting and ending with a letter or digit, with no adjacent periods; at least 3 and at most 63 characters, or 222 characters for dot-separated names with labels of at most 63 characters.
- `--source-provider` `"aws" | "gcs" | "s3" | "azure"` The source.provider field
- `--source-region` `string` AWS region containing the source S3 bucket, in AWS region format (for example `us-east-1`).
- `--source-secret-access-key` `string` Secret Access Key of an IAM credential (ideally scoped to a single S3 bucket).
- `--source-client-email` `string` Client email of an IAM credential (ideally scoped to a single GCS bucket).
- `--source-private-key` `string` Private Key of an IAM credential (ideally scoped to a single GCS bucket).
- `--source-bucket-url` `string` URL to the S3-compatible API of the bucket. Must be an `https://` URL. It must not contain credentials, a query string or a fragment, and its hostname must not be an R2 or Cloudflare-internal host, `localhost`, a `.local`/ `.localdomain`/ `.internal`/ `.arpa` name, a single-label name, or a private, loopback, link-local or reserved IP address literal. A URL containing `cloudflarestorage.com` anywhere is also rejected. Hostnames are not resolved during validation. Redirects from the source are only followed to URLs that meet the same rules.
- `--source-account-key` `string` Access key for the Azure Storage account. Mutually exclusive with sasToken.
- `--source-account-name` `string` Name of the Azure Storage account. 3-24 lowercase letters and digits.
- `--source-container` `string` Name of the Azure Blob Storage container. 3-63 lowercase letters, digits and single hyphens, starting and ending with a letter or digit, or one of `$root`, `$web`, `$logs`.
- `--source-sas-token` `string` Shared Access Signature token for the Azure Storage account. Mutually exclusive with accountKey.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 buckets sippy get`

Gets configuration for Sippy for an existing R2 bucket.

```sh
cf r2 buckets sippy get <bucket-name> [options]
```

- `<BUCKET-NAME>` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `r2 objects`

Upload, download, list, and delete objects in an R2 bucket.

### `r2 objects bulk-delete`

Deletes the listed objects from an R2 bucket. Provide a JSON array of 1 to 1000 object keys in the request body. If any key cannot be deleted (for example, because it does not exist or is locked), the remaining keys are still deleted, but the response is HTTP 200 with `success: false`, `result: null` and one entry in `errors` per failed key. The entries in `errors` do not identify which key failed. To delete every object under a prefix, or to empty a bucket, create a `prefixDelete` job with the Create Bucket Job endpoint instead. The `prefix` query parameter on this endpoint is deprecated; it creates the same job, but responses to it carry a `Deprecation` header and a message pointing to Create Bucket Job. For most workloads, we recommend using R2's [S3-compatible API](https://developers.cloudflare.com/r2/api/s3/api/) or a [Worker with an R2 binding](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/) instead.

```sh
cf r2 objects bulk-delete [options]
```

- `--bucket-name` `string` required

  Name of the bucket.
- `--prefix` `string` Deprecated. Create a `prefixDelete` job with the Create Bucket Job endpoint instead. When present, the request body is ignored and a prefix-delete job is created for this prefix, exactly as Create Bucket Job does; an empty value empties the bucket. The response is the job descriptor, with a `Deprecation` header and a deprecation message in `messages`.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--cf-r2-data-catalog-check` `string` Set this header to reject the operation when R2 Data Catalog is enabled for the bucket.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 objects delete`

Deletes an object from an R2 bucket. For most workloads, we recommend using R2's [S3-compatible API](https://developers.cloudflare.com/r2/api/s3/api/) or a [Worker with an R2 binding](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/) instead.

```sh
cf r2 objects delete <object-key> [options]
```

- `<OBJECT-KEY>` `string` required

  The key (name) of the object to delete. May contain slashes for path-like keys. Slashes ( `/`) within the key MUST be sent literally and MUST NOT be percent-encoded (i.e. `%2F`); other reserved characters should be percent-encoded as usual.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 objects get`

Retrieves an object from an R2 bucket. Returns the object body along with metadata headers. For most workloads, we recommend using R2's [S3-compatible API](https://developers.cloudflare.com/r2/api/s3/api/) or a [Worker with an R2 binding](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/) instead.

```sh
cf r2 objects get <object-key> [options]
```

- `<OBJECT-KEY>` `string` required

  The key (name) of the object to retrieve. May contain slashes for path-like keys. Slashes ( `/`) within the key MUST be sent literally and MUST NOT be percent-encoded (i.e. `%2F`); other reserved characters should be percent-encoded as usual.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--if-none-match` `string` Returns the object only if its ETag does not match the given value.
- `--if-modified-since` `string` Returns the object only if it has been modified since the specified time. Must be formatted as an HTTP-date (RFC 7231), e.g. `Tue, 15 Jan 2024 10:30:00 GMT`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

### `r2 objects list`

Lists objects in an R2 bucket. Returns object metadata including key, size, etag, last modified date, HTTP metadata, and custom metadata. For most workloads, we recommend using R2's [S3-compatible API](https://developers.cloudflare.com/r2/api/s3/api/) or a [Worker with an R2 binding](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/) instead.

```sh
cf r2 objects list [options]
```

- `--bucket-name` `string` required

  Name of the bucket.
- `--per-page` `number` Maximum number of objects to return per page.
- `--prefix` `string` Restricts results to only those objects whose keys begin with the specified prefix.
- `--delimiter` `string` A single character used to group keys. All keys that contain the delimiter between the prefix and the first occurrence of the delimiter after the prefix are grouped under a single result element.
- `--cursor` `string` Pagination cursor received from a previous List Objects call. Used to retrieve the next page of results.
- `--start-after` `string` Returns objects with keys that come after the specified key in lexicographic order.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 objects put`

Uploads an object to an R2 bucket. The object body is provided as the request body. Returns metadata about the uploaded object. The maximum upload size for this endpoint is 300 MB. For most workloads, we recommend using R2's [S3-compatible API](https://developers.cloudflare.com/r2/api/s3/api/) or a [Worker with an R2 binding](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/) instead.

```sh
cf r2 objects put <object-key> [options]
```

- `<OBJECT-KEY>` `string` required

  The key (name) to assign to the object. May contain slashes for path-like keys. Slashes ( `/`) within the key MUST be sent literally and MUST NOT be percent-encoded (i.e. `%2F`); other reserved characters should be percent-encoded as usual.
- `--bucket-name` `string` required

  Name of the bucket.
- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--content-type` `string` The MIME type of the object being uploaded.
- `--content-length` `string` The size of the object body in bytes.
- `--cf-r2-storage-class` `string` Storage class for this object. Overrides the bucket default.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

## `r2 temporary-credentials`

Generate short-lived S3-compatible credentials scoped to a bucket and permitted operations.

### `r2 temporary-credentials create`

Creates temporary access credentials on a bucket that can be optionally scoped to prefixes or objects. The credentials grant either a permission level or an explicit list of S3 actions. Set `cf-r2-jurisdiction` to the bucket's jurisdiction; without the header the default jurisdiction is used. Credentials created for a non-default jurisdiction only work on that jurisdiction's S3 endpoint.

```sh
cf r2 temporary-credentials create [options]
```

- `--cf-r2-jurisdiction` `string` Jurisdiction where objects in this bucket are guaranteed to be stored.
- `--actions` `string` S3 actions allowed on the credentials; requests for any other action are denied. For example, `["GetObject", "HeadObject"]` allows reading objects without listing them. Exactly one of `permission` or `actions` must be provided. The parent token must have Object Read & Write permission if any action writes, and Object Read otherwise.
- `--bucket` `string` required

  Name of the R2 bucket.
- `--objects` `string` Optional object paths to scope the credentials to.
- `--parent-access-key-id` `string` required

  Access key ID of the parent R2 API token. The temporary credentials cannot exceed this token's permissions.
- `--permission` `"admin-read-write" | "admin-read-only" | "object-read-write" | "object-read-only"` Permissions allowed on the credentials. Exactly one of `permission` or `actions` must be provided.
- `--prefixes` `string` Optional prefix paths to scope the credentials to.
- `--ttl-seconds` `number` requireddefault: 900

  Lifetime of the temporary credentials in seconds, up to 604800 seconds (7 days).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `r2 super-slurper`

Run connectivity prechecks and manage [Super Slurper](https://developers.cloudflare.com/r2/data-migration/super-slurper/) bulk migration jobs.

### `r2 super-slurper connectivity-precheck source`

Check whether tokens are valid against the source bucket

```sh
cf r2 super-slurper connectivity-precheck source [options]
```

- `--bucket` `string` required

  The bucket field
- `--endpoint` `string` Custom S3-compatible endpoint that must use https://.
- `--keys` `string` The keys field
- `--path-prefix` `string` The pathPrefix field
- `--region` `string` The region field
- `--secret-access-key-id` `string` The secret.accessKeyId field
- `--secret-secret-access-key` `string` The secret.secretAccessKey field
- `--secret-client-email` `string` The secret.clientEmail field
- `--secret-private-key` `string` The secret.privateKey field
- `--vendor` `"s3" | "gcs" | "r2"` required

  The vendor field
- `--jurisdiction` `"default" | "eu" | "us" | "fedramp"` The jurisdiction field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 super-slurper connectivity-precheck target`

Check whether tokens are valid against the target bucket

```sh
cf r2 super-slurper connectivity-precheck target [options]
```

- `--bucket` `string` required

  The bucket field
- `--jurisdiction` `"default" | "eu" | "us" | "fedramp"` The jurisdiction field
- `--secret-access-key-id` `string` required

  The secret.accessKeyId field
- `--secret-secret-access-key` `string` required

  The secret.secretAccessKey field
- `--vendor` `"r2"` required

  The vendor field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 super-slurper jobs abort`

Cancels a specific R2 Super Slurper migration job. Any objects in the middle of a transfer will finish, but no new objects will start transferring.

```sh
cf r2 super-slurper jobs abort <job-id>
```

- `<JOB-ID>` `string` required

  Job ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 super-slurper jobs abort-all`

Cancels all running R2 Super Slurper migration jobs for the account. Any objects in the middle of a transfer will finish, but no new objects will start transferring.

```sh
cf r2 super-slurper jobs abort-all
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 super-slurper jobs create`

Creates a new R2 Super Slurper migration job to transfer objects from a source bucket (e.g. S3, GCS, R2) to R2.

```sh
cf r2 super-slurper jobs create [options]
```

- `--overwrite` `boolean` default: true

  The overwrite field
- `--source-bucket` `string` The source.bucket field
- `--source-endpoint` `string` Custom S3-compatible endpoint that must use https://.
- `--source-keys` `string` The source.keys field
- `--source-path-prefix` `string` The source.pathPrefix field
- `--source-region` `string` The source.region field
- `--source-secret-access-key-id` `string` The source.secret.accessKeyId field
- `--source-secret-secret-access-key` `string` The source.secret.secretAccessKey field
- `--source-secret-client-email` `string` The source.secret.clientEmail field
- `--source-secret-private-key` `string` The source.secret.privateKey field
- `--source-vendor` `"s3" | "gcs" | "r2"` The source.vendor field
- `--source-jurisdiction` `"default" | "eu" | "us" | "fedramp"` The source.jurisdiction field
- `--target-bucket` `string` The target.bucket field
- `--target-jurisdiction` `"default" | "eu" | "us" | "fedramp"` The target.jurisdiction field
- `--target-secret-access-key-id` `string` The target.secret.accessKeyId field
- `--target-secret-secret-access-key` `string` The target.secret.secretAccessKey field
- `--target-vendor` `"r2"` The target.vendor field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `r2 super-slurper jobs delete`

Deletes a completed, aborted, or errored R2 Super Slurper migration job. Active jobs cannot be deleted.

```sh
cf r2 super-slurper jobs delete <job-id>
```

- `<JOB-ID>` `string` required

  Job ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `r2 super-slurper jobs get`

Retrieves detailed status and configuration for a specific R2 Super Slurper migration job.

```sh
cf r2 super-slurper jobs get <job-id>
```

- `<JOB-ID>` `string` required

  Job ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 super-slurper jobs list`

Lists all R2 Super Slurper migration jobs for the account with their status.

```sh
cf r2 super-slurper jobs list [options]
```

- `--limit` `number` Limit
- `--offset` `number` Offset
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 super-slurper jobs logs list`

Gets log entries for an R2 Super Slurper migration job, showing migration status changes, errors, etc.

```sh
cf r2 super-slurper jobs logs list [options]
```

- `--job-id` `string` required

  Job ID
- `--limit` `number` Limit
- `--offset` `number` Offset
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 super-slurper jobs pause`

Pauses a running R2 Super Slurper migration job. The job can be resumed later to continue transferring.

```sh
cf r2 super-slurper jobs pause <job-id>
```

- `<JOB-ID>` `string` required

  Job ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 super-slurper jobs progress`

Retrieves current progress metrics for an R2 Super Slurper migration job

```sh
cf r2 super-slurper jobs progress <job-id>
```

- `<JOB-ID>` `string` required

  Job ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `r2 super-slurper jobs resume`

Resumes a paused R2 Super Slurper migration job, continuing the transfer from where it stopped.

```sh
cf r2 super-slurper jobs resume <job-id>
```

- `<JOB-ID>` `string` required

  Job ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `r2 bucket`

Interact with buckets in an R2 store.

Note

The `r2 bucket` commands allow you to manage application data in the Cloudflare network to be accessed from Workers using [the R2 API](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/).

### `r2 bucket create`

Create a new R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket create <NAME>
```

```
yarn wrangler r2 bucket create <NAME>
```

```
pnpm wrangler r2 bucket create <NAME>
```

- `<NAME>` `string` required

  The name of the new bucket
- `--location` `string` The optional location hint that determines geographic placement of the R2 bucket. Hints are only honored the first time a bucket name is created
- `--storage-class` `string` alias: --s

  The default storage class for objects uploaded to this bucket
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the new bucket will be created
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

### `r2 bucket info`

Get information about an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket info <BUCKET>
```

```
yarn wrangler r2 bucket info <BUCKET>
```

```
pnpm wrangler r2 bucket info <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the bucket to retrieve info for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--json` `boolean` default: false

  Return the bucket information as JSON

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

### `r2 bucket delete`

Delete an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket delete <BUCKET>
```

```
yarn wrangler r2 bucket delete <BUCKET>
```

```
pnpm wrangler r2 bucket delete <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the bucket to delete
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket list`

List R2 buckets

npmyarnpnpm

```
npx wrangler r2 bucket list
```

```
yarn wrangler r2 bucket list
```

```
pnpm wrangler r2 bucket list
```

- `--jurisdiction` `string` alias: --J

  The jurisdiction to list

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

## Basin Catalog

Enable Basin Catalog on a bucket:

npmyarnpnpm

```
npx wrangler basin catalog enable <BUCKET_NAME>
```

```
yarn wrangler basin catalog enable <BUCKET_NAME>
```

```
pnpm wrangler basin catalog enable <BUCKET_NAME>
```

Disable Basin Catalog on a bucket:

npmyarnpnpm

```
npx wrangler basin catalog disable <BUCKET_NAME>
```

```
yarn wrangler basin catalog disable <BUCKET_NAME>
```

```
pnpm wrangler basin catalog disable <BUCKET_NAME>
```

Get the Basin Catalog status for a bucket:

npmyarnpnpm

```
npx wrangler basin catalog get <BUCKET_NAME>
```

```
yarn wrangler basin catalog get <BUCKET_NAME>
```

```
pnpm wrangler basin catalog get <BUCKET_NAME>
```

### `basin catalog compaction enable`

Enable catalog-level compaction with a service token:

npmyarnpnpm

```
npx wrangler basin catalog compaction enable my-bucket --token <TOKEN>
```

```
yarn wrangler basin catalog compaction enable my-bucket --token <TOKEN>
```

```
pnpm wrangler basin catalog compaction enable my-bucket --token <TOKEN>
```

Enable table-level compaction:

npmyarnpnpm

```
npx wrangler basin catalog compaction enable my-bucket my-namespace my-table --target-size 256
```

```
yarn wrangler basin catalog compaction enable my-bucket my-namespace my-table --target-size 256
```

```
pnpm wrangler basin catalog compaction enable my-bucket my-namespace my-table --target-size 256
```

### `basin catalog compaction disable`

Disable catalog-level compaction:

npmyarnpnpm

```
npx wrangler basin catalog compaction disable my-bucket
```

```
yarn wrangler basin catalog compaction disable my-bucket
```

```
pnpm wrangler basin catalog compaction disable my-bucket
```

Disable table-level compaction:

npmyarnpnpm

```
npx wrangler basin catalog compaction disable my-bucket my-namespace my-table
```

```
yarn wrangler basin catalog compaction disable my-bucket my-namespace my-table
```

```
pnpm wrangler basin catalog compaction disable my-bucket my-namespace my-table
```

Enable snapshot expiration:

npmyarnpnpm

```
npx wrangler basin catalog snapshot-expiration enable <BUCKET_NAME>
```

```
yarn wrangler basin catalog snapshot-expiration enable <BUCKET_NAME>
```

```
pnpm wrangler basin catalog snapshot-expiration enable <BUCKET_NAME>
```

Disable snapshot expiration:

npmyarnpnpm

```
npx wrangler basin catalog snapshot-expiration disable <BUCKET_NAME>
```

```
yarn wrangler basin catalog snapshot-expiration disable <BUCKET_NAME>
```

```
pnpm wrangler basin catalog snapshot-expiration disable <BUCKET_NAME>
```

### `r2 bucket cors set`

Set the CORS configuration for an R2 bucket from a JSON file

npmyarnpnpm

```
npx wrangler r2 bucket cors set <BUCKET> --file <FILE>
```

```
yarn wrangler r2 bucket cors set <BUCKET> --file <FILE>
```

```
pnpm wrangler r2 bucket cors set <BUCKET> --file <FILE>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to set the CORS configuration for
- `--file` `string` required

  Path to the JSON file containing the CORS configuration
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket cors delete`

Clear the CORS configuration for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket cors delete <BUCKET>
```

```
yarn wrangler r2 bucket cors delete <BUCKET>
```

```
pnpm wrangler r2 bucket cors delete <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to delete the CORS configuration for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket cors list`

List the CORS rules for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket cors list <BUCKET>
```

```
yarn wrangler r2 bucket cors list <BUCKET>
```

```
pnpm wrangler r2 bucket cors list <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to list the CORS rules for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket dev-url enable`

Enable public access via the r2.dev URL for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket dev-url enable <BUCKET>
```

```
yarn wrangler r2 bucket dev-url enable <BUCKET>
```

```
pnpm wrangler r2 bucket dev-url enable <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to enable public access via its r2.dev URL
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket dev-url disable`

Disable public access via the r2.dev URL for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket dev-url disable <BUCKET>
```

```
yarn wrangler r2 bucket dev-url disable <BUCKET>
```

```
pnpm wrangler r2 bucket dev-url disable <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to disable public access via its r2.dev URL
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket dev-url get`

Get the r2.dev URL and status for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket dev-url get <BUCKET>
```

```
yarn wrangler r2 bucket dev-url get <BUCKET>
```

```
pnpm wrangler r2 bucket dev-url get <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket whose r2.dev URL status to retrieve
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket domain add`

Connect a custom domain to an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket domain add <BUCKET> --domain <DOMAIN> --zone-id <ZONE-ID>
```

```
yarn wrangler r2 bucket domain add <BUCKET> --domain <DOMAIN> --zone-id <ZONE-ID>
```

```
pnpm wrangler r2 bucket domain add <BUCKET> --domain <DOMAIN> --zone-id <ZONE-ID>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to connect a custom domain to
- `--domain` `string` required

  The custom domain to connect to the R2 bucket
- `--zone-id` `string` required

  The zone ID associated with the custom domain
- `--min-tls` `string` Set the minimum TLS version for the custom domain (defaults to 1.0 if not set)
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket domain remove`

Remove a custom domain from an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket domain remove <BUCKET> --domain <DOMAIN>
```

```
yarn wrangler r2 bucket domain remove <BUCKET> --domain <DOMAIN>
```

```
pnpm wrangler r2 bucket domain remove <BUCKET> --domain <DOMAIN>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to remove the custom domain from
- `--domain` `string` required

  The custom domain to remove from the R2 bucket
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket domain update`

Update settings for a custom domain connected to an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket domain update <BUCKET> --domain <DOMAIN>
```

```
yarn wrangler r2 bucket domain update <BUCKET> --domain <DOMAIN>
```

```
pnpm wrangler r2 bucket domain update <BUCKET> --domain <DOMAIN>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket associated with the custom domain to update
- `--domain` `string` required

  The custom domain whose settings will be updated
- `--min-tls` `string` Update the minimum TLS version for the custom domain
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket domain get`

Get custom domain connected to an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket domain get <BUCKET> --domain <DOMAIN>
```

```
yarn wrangler r2 bucket domain get <BUCKET> --domain <DOMAIN>
```

```
pnpm wrangler r2 bucket domain get <BUCKET> --domain <DOMAIN>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket whose custom domain to retrieve
- `--domain` `string` required

  The custom domain to get information for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket domain list`

List custom domains for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket domain list <BUCKET>
```

```
yarn wrangler r2 bucket domain list <BUCKET>
```

```
pnpm wrangler r2 bucket domain list <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket whose connected custom domains will be listed
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket lifecycle add`

Add a lifecycle rule to an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket lifecycle add <BUCKET> [NAME] [PREFIX]
```

```
yarn wrangler r2 bucket lifecycle add <BUCKET> [NAME] [PREFIX]
```

```
pnpm wrangler r2 bucket lifecycle add <BUCKET> [NAME] [PREFIX]
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to add a lifecycle rule to
- `[NAME]` `string` alias: --id

  A unique name for the lifecycle rule, used to identify and manage it.
- `[PREFIX]` `string` Prefix condition for the lifecycle rule (leave empty for all prefixes)
- `--expire-days` `number` Number of days after which objects expire
- `--expire-date` `string` Date after which objects expire (YYYY-MM-DD)
- `--ia-transition-days` `number` Number of days after which objects transition to Infrequent Access storage
- `--ia-transition-date` `string` Date after which objects transition to Infrequent Access storage (YYYY-MM-DD)
- `--abort-multipart-days` `number` Number of days after which incomplete multipart uploads are aborted
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

  Skip confirmation and Basin Catalog validation prompt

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

### `r2 bucket lifecycle remove`

Remove a lifecycle rule from an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket lifecycle remove <BUCKET> --name <NAME>
```

```
yarn wrangler r2 bucket lifecycle remove <BUCKET> --name <NAME>
```

```
pnpm wrangler r2 bucket lifecycle remove <BUCKET> --name <NAME>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to remove a lifecycle rule from
- `--name` `string` alias: --idrequired

  The unique name of the lifecycle rule to remove
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket lifecycle list`

List lifecycle rules for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket lifecycle list <BUCKET>
```

```
yarn wrangler r2 bucket lifecycle list <BUCKET>
```

```
pnpm wrangler r2 bucket lifecycle list <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to list lifecycle rules for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket lifecycle set`

Set the lifecycle configuration for an R2 bucket from a JSON file

npmyarnpnpm

```
npx wrangler r2 bucket lifecycle set <BUCKET> --file <FILE>
```

```
yarn wrangler r2 bucket lifecycle set <BUCKET> --file <FILE>
```

```
pnpm wrangler r2 bucket lifecycle set <BUCKET> --file <FILE>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to set lifecycle configuration for
- `--file` `string` required

  Path to the JSON file containing lifecycle configuration
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

  Skip confirmation and Basin Catalog validation prompt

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

### `r2 bucket lock add`

Add a lock rule to an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket lock add <BUCKET> [NAME] [PREFIX]
```

```
yarn wrangler r2 bucket lock add <BUCKET> [NAME] [PREFIX]
```

```
pnpm wrangler r2 bucket lock add <BUCKET> [NAME] [PREFIX]
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to add a bucket lock rule to
- `[NAME]` `string` alias: --id

  A unique name for the bucket lock rule, used to identify and manage it.
- `[PREFIX]` `string` Prefix condition for the bucket lock rule (set to "" for all prefixes)
- `--retention-days` `number` Number of days which objects will be retained for
- `--retention-date` `string` Date after which objects will be retained until (YYYY-MM-DD)
- `--retention-indefinite` `boolean` Retain objects indefinitely
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket lock remove`

Remove a bucket lock rule from an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket lock remove <BUCKET> --name <NAME>
```

```
yarn wrangler r2 bucket lock remove <BUCKET> --name <NAME>
```

```
pnpm wrangler r2 bucket lock remove <BUCKET> --name <NAME>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to remove a bucket lock rule from
- `--name` `string` alias: --idrequired

  The unique name of the bucket lock rule to remove
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket lock list`

List lock rules for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket lock list <BUCKET>
```

```
yarn wrangler r2 bucket lock list <BUCKET>
```

```
pnpm wrangler r2 bucket lock list <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to list lock rules for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket lock set`

Set the lock configuration for an R2 bucket from a JSON file

npmyarnpnpm

```
npx wrangler r2 bucket lock set <BUCKET> --file <FILE>
```

```
yarn wrangler r2 bucket lock set <BUCKET> --file <FILE>
```

```
pnpm wrangler r2 bucket lock set <BUCKET> --file <FILE>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to set lock configuration for
- `--file` `string` required

  Path to the JSON file containing lock configuration
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--force` `boolean` alias: --ydefault: false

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

### `r2 bucket notification create`

Create an event notification rule for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket notification create <BUCKET> --event-types <EVENT-TYPES> --queue <QUEUE>
```

```
yarn wrangler r2 bucket notification create <BUCKET> --event-types <EVENT-TYPES> --queue <QUEUE>
```

```
pnpm wrangler r2 bucket notification create <BUCKET> --event-types <EVENT-TYPES> --queue <QUEUE>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to create an event notification rule for
- `--event-types` `"object-create" | "object-delete"` alias: --event-typerequired

  The type of event(s) that will emit event notifications
- `--prefix` `string` The prefix that an object must match to emit event notifications (note: regular expressions not supported)
- `--suffix` `string` The suffix that an object must match to emit event notifications (note: regular expressions not supported)
- `--queue` `string` required

  The name of the queue that will receive event notification messages
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--description` `string` A description that can be used to identify the event notification rule after creation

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

### `r2 bucket notification delete`

Delete an event notification rule from an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket notification delete <BUCKET> --queue <QUEUE>
```

```
yarn wrangler r2 bucket notification delete <BUCKET> --queue <QUEUE>
```

```
pnpm wrangler r2 bucket notification delete <BUCKET> --queue <QUEUE>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to delete an event notification rule for
- `--queue` `string` required

  The name of the queue that corresponds to the event notification rule. If no rule is provided, all event notification rules associated with the bucket and queue will be deleted
- `--rule` `string` The ID of the event notification rule to delete
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket notification list`

List event notification rules for an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket notification list <BUCKET>
```

```
yarn wrangler r2 bucket notification list <BUCKET>
```

```
pnpm wrangler r2 bucket notification list <BUCKET>
```

- `<BUCKET>` `string` required

  The name of the R2 bucket to get event notification rules for
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket sippy enable`

Enable Sippy on an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket sippy enable <NAME>
```

```
yarn wrangler r2 bucket sippy enable <NAME>
```

```
pnpm wrangler r2 bucket sippy enable <NAME>
```

- `<NAME>` `string` required

  The name of the bucket
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists
- `--provider` `"AWS" | "GCS"`
- `--bucket` `string` The name of the upstream bucket
- `--region` `string` (AWS provider only) The region of the upstream bucket
- `--access-key-id` `string` (AWS provider only) The secret access key id for the upstream bucket
- `--secret-access-key` `string` (AWS provider only) The secret access key for the upstream bucket
- `--service-account-key-file` `string` (GCS provider only) The path to your Google Cloud service account key JSON file
- `--client-email` `string` (GCS provider only) The client email for your Google Cloud service account key
- `--private-key` `string` (GCS provider only) The private key for your Google Cloud service account key
- `--r2-access-key-id` `string` The secret access key id for this R2 bucket
- `--r2-secret-access-key` `string` The secret access key for this R2 bucket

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

### `r2 bucket sippy disable`

Disable Sippy on an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket sippy disable <NAME>
```

```
yarn wrangler r2 bucket sippy disable <NAME>
```

```
pnpm wrangler r2 bucket sippy disable <NAME>
```

- `<NAME>` `string` required

  The name of the bucket
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

### `r2 bucket sippy get`

Check the status of Sippy on an R2 bucket

npmyarnpnpm

```
npx wrangler r2 bucket sippy get <NAME>
```

```
yarn wrangler r2 bucket sippy get <NAME>
```

```
pnpm wrangler r2 bucket sippy get <NAME>
```

- `<NAME>` `string` required

  The name of the bucket
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the bucket exists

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

## `r2 object`

Interact with R2 objects.

Note

The `r2 object` commands allow you to manage application data in the Cloudflare network to be accessed from Workers using [the R2 API](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/).

### `r2 object get`

Fetch an object from an R2 bucket

npmyarnpnpm

```
npx wrangler r2 object get <OBJECTPATH>
```

```
yarn wrangler r2 object get <OBJECTPATH>
```

```
pnpm wrangler r2 object get <OBJECTPATH>
```

- `<OBJECTPATH>` `string` required

  The source object path in the form of {bucket}/{key}
- `--file` `string` alias: --f

  The destination file to create
- `--pipe` `boolean` alias: --p

  Enables the file to be piped to a destination, rather than specified with the --file option
- `--local` `boolean` Interact with local storage
- `--remote` `boolean` Interact with remote storage
- `--persist-to` `string` Directory for local persistence
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the object exists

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

### `r2 object put`

Create an object in an R2 bucket

npmyarnpnpm

```
npx wrangler r2 object put <OBJECTPATH>
```

```
yarn wrangler r2 object put <OBJECTPATH>
```

```
pnpm wrangler r2 object put <OBJECTPATH>
```

- `<OBJECTPATH>` `string` required

  The destination object path in the form of {bucket}/{key}
- `--content-type` `string` alias: --ct

  A standard MIME type describing the format of the object data
- `--content-disposition` `string` alias: --cd

  Specifies presentational information for the object
- `--content-encoding` `string` alias: --ce

  Specifies what content encodings have been applied to the object and thus what decoding mechanisms must be applied to obtain the media-type referenced by the Content-Type header field
- `--content-language` `string` alias: --cl

  The language the content is in
- `--cache-control` `string` alias: --cc

  Specifies caching behavior along the request/reply chain
- `--expires` `string` The date and time at which the object is no longer cacheable
- `--local` `boolean` Interact with local storage
- `--remote` `boolean` Interact with remote storage
- `--persist-to` `string` Directory for local persistence
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the object will be created
- `--storage-class` `string` alias: --s

  The storage class of the object to be created
- `--force` `boolean` alias: --ydefault: false

  Skip Basin Catalog validation prompt
- `--file` `string` alias: --f

  The path of the file to upload
- `--pipe` `boolean` alias: --p

  Enables the file to be piped in, rather than specified with the --file option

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

### `r2 object delete`

Delete an object in an R2 bucket

npmyarnpnpm

```
npx wrangler r2 object delete <OBJECTPATH>
```

```
yarn wrangler r2 object delete <OBJECTPATH>
```

```
pnpm wrangler r2 object delete <OBJECTPATH>
```

- `<OBJECTPATH>` `string` required

  The destination object path in the form of {bucket}/{key}
- `--local` `boolean` Interact with local storage
- `--remote` `boolean` Interact with remote storage
- `--persist-to` `string` Directory for local persistence
- `--jurisdiction` `string` alias: --J

  The jurisdiction where the object exists
- `--force` `boolean` alias: --ydefault: false

  Skip Basin Catalog validation prompt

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
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/r2/reference/cli-commands/#page","headline":"CLI commands","description":"Cloudflare CLI (cf) and Wrangler commands for managing R2 buckets, objects, temporary credentials, and migrations.","url":"https://developers.cloudflare.com/r2/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/r2/reference/cli-commands/og.png?v=650935d334f78d53","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
