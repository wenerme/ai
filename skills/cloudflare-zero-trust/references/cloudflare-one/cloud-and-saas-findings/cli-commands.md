---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage CASB with the Cloudflare CLI (cf).
title: CASB CLI commands
image: https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/cli-commands/og.png?v=e011bcb249f9946e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# CASB CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) to manage CASB integrations, findings, and policies. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **CASB Read** permission (or **CASB Write** to make changes).

Note

`cf zero-trust casb` commands operate on remote Cloudflare resources only (`--local` is not supported).

- `finding-types update`, `policies update`, and `webhooks update` replace the whole object. Pass every value you want to keep. Omitted optional values, such as a policy `--description`, are cleared.
- List commands write pagination metadata to standard error as a `result_info:` line. For details, refer to [Paginate results](https://developers.cloudflare.com/cf/get-started/resources/#paginate-results).
- Pass `-f` ( `--force`) to `delete` commands to skip the confirmation prompt in scripts, CI, or coding agents.

## `zero-trust casb applications`

List the SaaS applications and cloud environments that CASB can integrate with. `applications auth-methods list` returns each authentication method and the JSON schema of the credentials that `integrations create` expects.

### `zero-trust casb applications auth-methods list`

Returns available auth methods for the specified vendor, including credential schema, instructions, and example payloads. Use this to understand what credentials are required before calling POST /v2/integrations.

```sh
cf zero-trust casb applications auth-methods list [options]
```

- `--application-id` `string` required

  Application/vendor identifier.
- `--environment` `"fedramp" | "standard"` Environment to request (standard, fedramp). The result follows the account's FedRAMP entitlement: FedRAMP-enabled accounts always receive FedRAMP applications and other accounts receive standard applications. Any other non-empty value returns 400.
- `--page` `number` A page number within the paginated result set.
- `--page-size` `number` Number of results to return per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb applications get`

Returns full application details including auth methods, use cases, and permissions.

```sh
cf zero-trust casb applications get <application-id> [options]
```

- `<APPLICATION-ID>` `string` required

  Application/vendor identifier.
- `--environment` `"fedramp" | "standard"` Environment to request (standard, fedramp). The result follows the account's FedRAMP entitlement: FedRAMP-enabled accounts always receive FedRAMP applications and other accounts receive standard applications. Any other non-empty value returns 400.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb applications list`

Returns a list of available applications with use cases and permissions.

```sh
cf zero-trust casb applications list [options]
```

- `--environment` `"fedramp" | "standard"` Environment to request (standard, fedramp). The result follows the account's FedRAMP entitlement: FedRAMP-enabled accounts always receive FedRAMP applications and other accounts receive standard applications. Any other non-empty value returns 400.
- `--page` `number` A page number within the paginated result set.
- `--page-size` `number` Number of results to return per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust casb integrations`

Create and manage [Cloud and SaaS integrations](https://developers.cloudflare.com/cloudflare-one/integrations/cloud-and-saas/). Integrations that use OAuth require you to authorize access in the dashboard.

### `zero-trust casb integrations create`

Creates a new integration for the specified application. For other auth methods, use `GET /v2/applications/{application_id}/credential-guide` to see the required credential structure and example payloads for each vendor.

```sh
cf zero-trust casb integrations create [options]
```

- `--application` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT_INTERNAL" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "ZOOM"` required

  Vendor/application slug (e.g., GOOGLE\_WORKSPACE).
  - `ANTHROPIC` - ANTHROPIC
  - `AWS` - AWS
  - `BITBUCKET` - BITBUCKET
  - `BOX` - BOX
  - `CONFLUENCE` - CONFLUENCE
  - `DROPBOX` - DROPBOX
  - `GITHUB` - GITHUB
  - `GOOGLE_CLOUD_PLATFORM` - GOOGLE\_CLOUD\_PLATFORM
  - `GOOGLE_WORKSPACE` - GOOGLE\_WORKSPACE
  - `JIRA` - JIRA
  - `MICROSOFT_INTERNAL` - MICROSOFT\_INTERNAL
  - `OPENAI` - OPENAI
  - `SALESFORCE` - SALESFORCE
  - `SERVICENOW` - SERVICENOW
  - `SLACK` - SLACK
  - `ZOOM` - ZOOM
- `--auth-method` `string` Authentication method slug (uses default if omitted).
- `--credentials` `string` required

  Credentials for the integration. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": unknown}.
- `--dlp-profiles` `string` List of DLP profile IDs to associate.
- `--name` `string` required

  Name of the integration.
- `--permissions` `string` List of permission scopes (uses policy defaults if empty).
- `--use-cases` `string` required

  List of use case or feature slugs to enroll. At least one use case (casb, ces) is required; auto\_remediation may be added alongside casb (e.g., \['casb', 'ces', 'auto\_remediation']).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

### `zero-trust casb integrations delete`

Delete an integration by soft-deleting it.

```sh
cf zero-trust casb integrations delete <id>
```

- `<ID>` `string` required

  Integration ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust casb integrations get`

Returns full integration details including use cases and permissions.

```sh
cf zero-trust casb integrations get <id>
```

- `<ID>` `string` required

  Integration ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb integrations list`

Returns a paginated list of integrations for the account.

```sh
cf zero-trust casb integrations list [options]
```

- `--application` `string` Filter by application/vendor (e.g., GOOGLE\_WORKSPACE, MICROSOFT\_INTERNAL).
- `--direction` `"asc" | "desc"` Direction to order results.
- `--dlp-enabled` `boolean` Filter by DLP enabled status (true/false).
- `--order` `"application" | "created" | "name" | "status"` Field to order results by.
- `--page` `number` Page number within the paginated result set.
- `--page-size` `number` Number of results per page.
- `--search` `string` Search integrations by name or application.
- `--status` `"Healthy" | "Initializing" | "Offline" | "Unhealthy"` Filter by integration status.
- `--use-cases` `string` Filter by enabled use cases (e.g., casb, ces). Matches integrations enrolled in any of the specified values. Can be specified multiple times.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb integrations pause`

Pauses an integration, stopping all crawlers.

```sh
cf zero-trust casb integrations pause <id>
```

- `<ID>` `string` required

  Integration ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb integrations resume`

Resumes a paused integration, restarting crawlers.

```sh
cf zero-trust casb integrations resume <id>
```

- `<ID>` `string` required

  Integration ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb integrations update`

Updates an integration's name, permissions, DLP profiles, use cases, credentials, or GitLab resources.

```sh
cf zero-trust casb integrations update <id> [options]
```

- `<ID>` `string` required

  Integration ID.
- `--integration-config-gitlab-group-ids` `string` Selected top-level GitLab group IDs as string-encoded positive integers.
- `--integration-config-gitlab-project-ids` `string` Selected GitLab project IDs as string-encoded positive integers.
- `--credentials` `string` Partial credential fields to merge with existing. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": unknown}.
- `--dlp-profiles` `string` List of DLP profile IDs to associate with the integration.
- `--name` `string` Name of the integration.
- `--permissions` `string` List of permission scopes granted to the integration.
- `--use-cases` `string` List of use case or feature slugs to enroll (e.g., \['casb', 'ces', 'auto\_remediation']).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

## `zero-trust casb findings`

List [posture findings](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/manage-findings/#posture-findings) and their instances, ignore findings, hide (archive) instances, change severity, and export findings.

### `zero-trust casb findings export`

Creates a CSV export for findings and accepts optional filters in the payload.

```sh
cf zero-trust casb findings export [options]
```

- `--ignored` `boolean` Filter for only the ignored findings. Set to false to only see active items.
- `--integration-id` `string` Filter by multiple integration IDs.
- `--max-affliction-date` `string` Filter to view findings that occurred on or before the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--min-affliction-date` `string` Filter to view findings that occurred on or after the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--orders` `string` Which fields to use when ordering the findings. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"direction": "asc" | "desc", "name": "instance\_count" | "finding.name" | "integration.name" | ...more}].
- `--product` `"SaaS" | "Cloud"` Filter by finding's category product.
- `--search` `string` A search term.
- `--severities` `string` Filter by severity levels.
- `--vendors` `string` Filter by vendor types.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb findings get`

Gets a security Finding that has been identified as being problematic.

```sh
cf zero-trust casb findings get <finding-id>
```

- `<FINDING-ID>` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb findings ignore`

Given a list of findings, mark as ignored. Does nothing if Finding is already ignored.

```sh
cf zero-trust casb findings ignore [options]
```

- `--checks` `string` required

  A list of finding IDs to pass along.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb findings instances archive`

Archive one or more finding instances.

```sh
cf zero-trust casb findings instances archive <finding-id> [options]
```

- `<FINDING-ID>` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--check-instances` `string` required

  A list of finding instance IDs to pass along.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb findings instances export`

Creates a CSV export for Finding instances and accepts optional filters in the payload. Identify the finding as `<integration_id>-<finding_type_id>`: join the `integration.id` and `finding.id` of the finding (from the List posture findings response) with a hyphen.

```sh
cf zero-trust casb findings instances export <finding-namespace-id> [options]
```

- `<FINDING-NAMESPACE-ID>` `string` required

  Identifies the finding whose instances to export, in the form `&lt;integration_id&gt;-&lt;finding_type_id&gt;`. Take `integration.id` and `finding.id` from the finding in the List posture findings response and join them with a hyphen.
- `--archived` `boolean` Filter for archived status.
- `--max-affliction-date` `string` Filter to view findings that occurred on or before the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--min-affliction-date` `string` Filter to view findings that occurred on or after the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--orders` `string` Ordering specifications for the export. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"direction": "asc" | "desc", "name": "asset.name" | "affliction\_date"}].
- `--search` `string` A search term.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb findings instances get`

Gets a security Finding instance by id.

```sh
cf zero-trust casb findings instances get <instance-id> [options]
```

- `<INSTANCE-ID>` `string` required

  A uuid ID identifying this Finding instance.
- `--finding-id` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb findings instances list`

Lists all security finding instances for a given security finding.

```sh
cf zero-trust casb findings instances list [options]
```

- `--finding-id` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--archived` `boolean` Archived
- `--cursor` `string` A cursor for pagination. Obtained from the `result_info.cursor` field of a previous response.
- `--direction` `"asc" | "desc"` Direction to order results.
- `--max-affliction-date` `string` Filter to view findings that occurred on or before the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--min-affliction-date` `string` Filter to view findings that occurred on or after the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--order` `"affliction_date" | "asset.name" | "remediation.status"` Which field to use when ordering the Finding's instances. When ordering by 'remediation.status', only the most recent non-stale remediation job is considered. Stale jobs (created before the instance's affliction\_date) are treated as having no status for ordering purposes.
- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--search` `string` A search term.
- `--remediation-statuses` `"none" | "pending" | "processing" | "validating" | "completed" | "failed"` Filter finding instances by most recent remediation job status. Supports multiple comma-separated values. Use 'none' to filter instances with no remediation jobs or instances where the most recent job is stale. Note: Stale jobs (created before the instance's affliction\_date) are ignored for filtering purposes, but are still included in the 'remediations' array with stale=true.
- `--finding-instance-ids` `string` Filter finding instances by an array of finding instance IDs. Supports multiple comma-separated values.
- `--asset-ids` `string` Filter finding instances by an array of asset IDs. Supports multiple comma-separated values.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb findings instances unarchive`

Remove the archive marking from one or more finding instances.

```sh
cf zero-trust casb findings instances unarchive <finding-id> [options]
```

- `<FINDING-ID>` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--check-instances` `string` required

  A list of finding instance IDs to pass along.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb findings list`

List all security findings that have been identified as being problematic. This will return a list of findings regardless if they have been ignored or not.

```sh
cf zero-trust casb findings list [options]
```

- `--cursor` `string` A cursor for pagination. Obtained from the `result_info.cursor` field of a previous response.
- `--direction` `"asc" | "desc"` Direction to order results.
- `--ignored` `boolean` Filter for only the ignored findings. Set to false to only see "active" items
- `--integration-id` `string` Filter by an integration ID
- `--max-affliction-date` `string` Filter to view findings that occurred on or before the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--min-affliction-date` `string` Filter to view findings that occurred on or after the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--observation` `"Activity" | "Insight" | "Issue"` Filter by observation type of the finding
- `--order` `"finding.name" | "instance_count" | "integration.name" | "latest_affliction_date" | "severity"` Which field to use when ordering the findings.
- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--product` `"Cloud" | "Saas"` Filter by product category of the finding
- `--search` `string` A search term.
- `--severity` `"Critical" | "High" | "Medium" | "Low"` Filter by severity
- `--type` `"Content" | "Posture"` Filter by type of the finding
- `--vendor` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT" | "MICROSOFT_INTERNAL" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "ZOOM"` Filter by vendor
- `--finding-type-ids` `string` A comma separated list of UUIDs identifying the finding type(s).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb findings reset-severity`

If a Finding's severity has been changed, reset it back to default value. Does nothing if no override exists.

```sh
cf zero-trust casb findings reset-severity <finding-id>
```

- `<FINDING-ID>` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb findings tune-severity`

Update the severity of a Finding. This will update the `severity_override` field on the Finding payload with the new severity value.

```sh
cf zero-trust casb findings tune-severity <finding-id> [options]
```

- `<FINDING-ID>` `string` required

  The `id` of a finding, as returned in each item of the List posture findings response. It is a base64-encoded identifier.
- `--new-severity` `number` required

  The numeric severity value to apply to the finding.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb findings unignore`

Ability to un-ignore a Finding if it's previously been ignored. Does nothing if the Finding is not ignored.

```sh
cf zero-trust casb findings unignore [options]
```

- `--checks` `string` required

  A list of finding IDs to pass along.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust casb content`

List and export [content findings](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/manage-findings/#content-findings) detected by DLP.

### `zero-trust casb content export`

Creates a CSV export for content and accepts optional filters in the payload.

```sh
cf zero-trust casb content export [options]
```

- `--dlp-profile-id` `string` Filter by DLP profile IDs.
- `--dlp-profile-information` `string` required

  DLP profile metadata for the export. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"entries": \[{...}], "id": string, "name": string}].
- `--integration-id` `string` Filter by integration IDs.
- `--max-affliction-date` `string` Filter to view content flagged on or before this date.
- `--min-affliction-date` `string` Filter to view content flagged on or after this date.
- `--orders` `string` Ordering specifications for the export. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"direction": "asc" | "desc", "name": string} & {"name": "asset\_name" | "dlp\_profile\_count" | "integration\_name" | ...more})].
- `--search` `string` Search term to filter content.
- `--vendors` `string` Filter by vendor types.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb content list`

List DLP content findings

```sh
cf zero-trust casb content list [options]
```

- `--direction` `"asc" | "desc"` Direction to order results.
- `--dlp-profile-id` `string` Filter by an DLP profile ID
- `--integration-id` `string` Filter by an integration ID
- `--max-affliction-date` `string` Filter to view findings that occurred on or before the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--min-affliction-date` `string` Filter to view findings that occurred on or after the affliction date. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--order` `"asset_name" | "dlp_profile_count" | "integration_name" | "latest_affliction_date"` Which field to use when ordering content assets.
- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--search` `string` A search term.
- `--vendor` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT" | "MICROSOFT_INTERNAL" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "ZOOM"` Filter by vendor
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust casb finding-types`

List standard and custom finding types, and create, validate, update, and delete [custom finding types](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/custom-finding-types/).

### `zero-trust casb finding-types create`

Create a new custom finding type with policy definition.

```sh
cf zero-trust casb finding-types create [options]
```

- `--applies-to-all-integrations` `boolean` required

  When true, this finding type applies to every current and future integration of the vendor.
- `--asset-class` `string` required

  Asset class this finding type applies to (PascalCase, e.g. GoogleWorkspaceFile)
- `--asset-vendor` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "ZOOM"` required

  Vendors whose assets a finding type can evaluate.
- `--description` `string` required

  Human-readable description of the finding type. Cannot be empty. Maximum 4096 characters.
- `--expression` `string` required

  Rego expression body for the policy. `package cloudflare.casb.custom` and `import rego.v1` are added automatically. Do not include package or import declarations. This field cannot be changed after creation. Maximum 4096 characters.
- `--integration-ids` `string` Required and non-empty when applies\_to\_all\_integrations is false; omit when it is true.
- `--name` `string` required

  Human-readable name for the finding type. Maximum 256 characters.
- `--severity` `"Critical" | "High" | "Medium" | "Low"` required

  The severity level of a finding.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb finding-types delete`

Delete an existing custom finding type. **Security**: Only custom finding types (not system-managed) can be deleted.

```sh
cf zero-trust casb finding-types delete <finding-type-id>
```

- `<FINDING-TYPE-ID>` `string` required

  A UUID string identifying the finding type.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust casb finding-types get`

Retrieve a specific finding type by its unique identifier.

```sh
cf zero-trust casb finding-types get <finding-type-id>
```

- `<FINDING-TYPE-ID>` `string` required

  A UUID string identifying the finding type.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb finding-types list`

List all available finding types with pagination support.

```sh
cf zero-trust casb finding-types list [options]
```

- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--vendors` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "ZOOM"` Filter finding types by vendor. Supports multiple comma-separated values. Each value may be either the vendor enum (GOOGLE\_WORKSPACE) or the friendly name returned by the read routes (Google Workspace).
- `--types` `"Content" | "Posture"` Filter finding types by category type. Supports multiple comma-separated, case-insensitive values.
- `--origins` `"custom" | "system"` Filter finding types by origin. Supports multiple comma-separated, case-insensitive values.
- `--severities` `"critical" | "high" | "medium" | "low"` Filter finding types by severity. Supports multiple comma-separated, case-insensitive values.
- `--search` `string` Filter finding types by name or ID (case-insensitive substring match).
- `--quarantined` `boolean` When true, return only quarantined finding types; when false, return only non-quarantined finding types. Omit to return both.
- `--min-updated-at` `string` Return only finding types updated at or after this RFC 3339 timestamp (inclusive).
- `--max-updated-at` `string` Return only finding types updated at or before this RFC 3339 timestamp (inclusive).
- `--order` `"created" | "updated" | "match_count" | "name" | "vendor" | "type" | "origin" | "severity"` Field to sort by (case-insensitive). Defaults to 'created'. Name and vendor sorting is case-insensitive; vendor uses friendly provider names. Ascending order: type Content then Posture; origin custom then system; severity Low, Medium, High, Critical.
- `--direction` `"asc" | "desc"` Sort direction for the primary field. Defaults to 'desc'. Ties are resolved by case-insensitive name, then ID, both ascending regardless of direction.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb finding-types remediation-types list`

List all remediation types for a given finding type. This endpoint supports both cursor and offset pagination. Note that `cursor` and `page` are mutually exclusive.

```sh
cf zero-trust casb finding-types remediation-types list [options]
```

- `--finding-type-id` `string` required

  A UUID string identifying the finding type.
- `--integration-id` `string` Filter by an integration ID
- `--cursor` `string` A cursor for pagination.
- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb finding-types update`

Update an existing custom finding type. **Immutable fields**: asset\_vendor, asset\_class, expression, and category cannot be changed after creation. **Security**: Only custom finding types (not system-managed) can be updated.

```sh
cf zero-trust casb finding-types update <finding-type-id> [options]
```

- `<FINDING-TYPE-ID>` `string` required

  A UUID string identifying the finding type.
- `--applies-to-all-integrations` `boolean` required

  When true, this finding type applies to every current and future integration of the vendor.
- `--description` `string` Optional description of the finding type. Cannot be empty if provided. Maximum 4096 characters.
- `--integration-ids` `string` Required and non-empty when applies\_to\_all\_integrations is false; omit when it is true.
- `--name` `string` Human-readable name for the finding type. Cannot be empty if provided. Maximum 256 characters.
- `--severity` `"Critical" | "High" | "Medium" | "Low"` The severity level of a finding.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb finding-types validate`

Check a candidate custom finding type without creating it, so problems can be corrected before publishing. The request body is the same shape as `CreateFindingType`, and the candidate is checked against the same rules, so a valid result means the definition itself is sound. It is not a reservation: a create can still be rejected for a reason that does not belong to the definition, such as the account already holding the maximum number of custom finding types. A candidate that fails validation is still a **200** with `result.valid: false` and one entry in `result.errors` per problem — that is the answer this endpoint exists to give. `4xx` is reserved for a request that could not be processed at all, such as a body that will not parse.

```sh
cf zero-trust casb finding-types validate [options]
```

- `--applies-to-all-integrations` `boolean` required

  When true, this finding type applies to every current and future integration of the vendor.
- `--asset-class` `string` required

  Asset class this finding type applies to (PascalCase, e.g. GoogleWorkspaceFile)
- `--asset-vendor` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "ZOOM"` required

  Vendors whose assets a finding type can evaluate.
- `--description` `string` required

  Human-readable description of the finding type. Cannot be empty. Maximum 4096 characters.
- `--expression` `string` required

  Rego expression body for the policy. `package cloudflare.casb.custom` and `import rego.v1` are added automatically. Do not include package or import declarations. This field cannot be changed after creation. Maximum 4096 characters.
- `--integration-ids` `string` Required and non-empty when applies\_to\_all\_integrations is false; omit when it is true.
- `--name` `string` required

  Human-readable name for the finding type. Maximum 256 characters.
- `--severity` `"Critical" | "High" | "Medium" | "Low"` required

  The severity level of a finding.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust casb asset-schemas`

List the asset vendors and asset classes available to your account, and get the fields of an asset class for use in custom finding type expressions.

### `zero-trust casb asset-schemas get`

Returns the fields and related attributes a custom finding type may reference for the given asset class (JSON Schema). Used by the custom finding types builder.

```sh
cf zero-trust casb asset-schemas get <asset-class>
```

- `<ASSET-CLASS>` `string` required

  Asset class identifier (PascalCase), e.g. AnthropicApiKey.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb asset-schemas list`

Returns the catalog of asset classes available when authoring custom findings, grouped by vendor. Optionally filter to a single vendor with the `vendor` query parameter.

```sh
cf zero-trust casb asset-schemas list [options]
```

- `--vendor` `"ANTHROPIC" | "AWS" | "BITBUCKET" | "BOX" | "CONFLUENCE" | "DROPBOX" | "GITHUB" | "GOOGLE_CLOUD_PLATFORM" | "GOOGLE_WORKSPACE" | "JIRA" | "MICROSOFT" | "OPENAI" | "SALESFORCE" | "SERVICENOW" | "SLACK" | "WORKDAY" | "ZOOM"` Restrict the result to a single vendor. Unknown values return 400.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust casb policies`

Create and manage [remediation policies](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/policies/) that act on new finding instances automatically.

### `zero-trust casb policies create`

Creates a new policy configuration that defines automated actions to be executed when security findings are detected. A policy can include multiple remediation and/or webhook actions that will be triggered automatically.

```sh
cf zero-trust casb policies create [options]
```

- `--actions-remediation-types` `string` Remediation actions to execute (at most one). Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"remediation\_type\_id": string}].
- `--actions-webhook-configs` `string` Webhook actions to execute. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"webhook\_config\_id": string}].
- `--applies-to-all-integrations` `boolean` required

  When true, the policy applies to all integrations for the account. When false, integration\_ids must be provided.
- `--description` `string` Optional description of what this policy does.
- `--display-name` `string` required

  Display name for the policy configuration.
- `--enabled` `boolean` required

  Boolean specifying if the policy is enabled or disabled.
- `--finding-type-id` `string` required

  The finding type this policy is associated with. All remediation actions must match this finding type.
- `--integration-ids` `string` The integrations this policy applies to. Required when applies\_to\_all\_integrations is false.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb policies delete`

Deletes a policy configuration.

```sh
cf zero-trust casb policies delete <policy-id>
```

- `<POLICY-ID>` `string` required

  A UUID identifying the policy.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust casb policies get`

Retrieves the details of a specific policy configuration, including its associated remediation and webhook actions.

```sh
cf zero-trust casb policies get <policy-id>
```

- `<POLICY-ID>` `string` required

  The UUID of the policy configuration to retrieve.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb policies list`

Returns a list of integration-scoped policy configurations for the given account. This endpoint supports cursor based pagination. By default, results are returned in sorted order based on created\_at.

```sh
cf zero-trust casb policies list [options]
```

- `--cursor` `string` Cursor for pagination. Obtained from the `result_info.cursor` field of a previous response.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb policies update`

Updates an existing policy configuration and replaces its actions.

```sh
cf zero-trust casb policies update <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  Policy configuration ID
- `--actions-remediation-types` `string` Remediation actions to execute (at most one). Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"remediation\_type\_id": string}].
- `--actions-webhook-configs` `string` Webhook actions to execute. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"webhook\_config\_id": string}].
- `--applies-to-all-integrations` `boolean` required

  When true, the policy applies to all integrations for the account. When false, integration\_ids must be provided.
- `--description` `string` Optional description of what this policy does.
- `--display-name` `string` required

  Display name for the policy configuration.
- `--enabled` `boolean` required

  Boolean specifying if the policy is enabled or disabled.
- `--integration-ids` `string` The integrations this policy applies to. Required when applies\_to\_all\_integrations is false.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust casb webhooks`

Create and manage [CASB webhooks](https://developers.cloudflare.com/cloudflare-one/integrations/cloud-and-saas/webhooks/), test delivery, and send finding instances to webhooks.

### `zero-trust casb webhooks create`

Creates a new webhook configuration for sending finding notifications to external endpoints.

```sh
cf zero-trust casb webhooks create [options]
```

- `--authentication-type` `"Basic Auth" | "None" | "Bearer Auth" | "Static Headers" | "HMAC-Signing"` required

  Type of authentication used for the webhook.
- `--destination-url` `string` required

  Target URL for the webhook configuration. Where resulting data will be sent.
- `--headers` `string` List of custom headers to include in webhook requests. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"key": string, "value"?: (string | null)}]. ? marks optional keys.
- `--label` `string` required

  Account-specified display label for the webhook configuration.
- `--signing-secret` `string` Secret key used for HMAC signing when authentication\_type is "HMAC-Signing".
- `--status` `"enabled" | "disabled"` default: enabled

  Status of the webhook configuration. Defaults to enabled when omitted.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb webhooks delete`

Soft deletes a webhook configuration by its unique identifier. The webhook will be marked as deleted and will no longer be available for use.

```sh
cf zero-trust casb webhooks delete <webhook-id>
```

- `<WEBHOOK-ID>` `string` required

  A UUID identifying the webhook configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust casb webhooks evaluate`

Sends a test webhook event to the specified destination URL to verify the webhook endpoint is reachable and properly configured. This allows customers to validate their webhook configuration before creating the actual webhook resource. The test payload includes: - event\_type: "webhook.test" - timestamp: Current UTC timestamp - message: Test message indicating this is from Cloudflare CASB - data: Object with test: true

```sh
cf zero-trust casb webhooks evaluate [options]
```

- `--authentication-type` `"Basic Auth" | "None" | "Bearer Auth" | "Static Headers" | "HMAC-Signing"` required

  Type of authentication to use for the test webhook request.
- `--destination-url` `string` required

  Target URL to send the test webhook event to.
- `--headers` `string` List of custom headers to include in the test webhook request. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"key": string, "value"?: (string | null)}]. ? marks optional keys.
- `--signing-secret` `string` Secret key used for HMAC signing when authentication\_type is "HMAC-Signing".
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb webhooks evaluate-existing`

Sends a test webhook event using an existing webhook configuration. This allows customers to verify their webhook endpoint is still reachable and properly configured after creating the webhook resource. The test payload includes: - event\_type: "webhook.test" - timestamp: Current UTC timestamp - message: Test message indicating this is from Cloudflare CASB - data: Object with test: true

```sh
cf zero-trust casb webhooks evaluate-existing <webhook-id>
```

- `<WEBHOOK-ID>` `string` required

  A UUID identifying the webhook configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb webhooks get`

Retrieves a specific webhook configuration by its unique identifier.

```sh
cf zero-trust casb webhooks get <webhook-id>
```

- `<WEBHOOK-ID>` `string` required

  A UUID identifying the webhook configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb webhooks jobs create`

Creates webhook jobs to send a finding instance to one or more configured webhooks.

```sh
cf zero-trust casb webhooks jobs create [options]
```

- `--finding-instance-ids` `string` required

  Array of finding instance IDs to send to the webhooks.
- `--webhook-ids` `string` required

  Array of webhook IDs to trigger jobs for.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb webhooks list`

Retrieves all webhook configurations for the authenticated account. Returns an array of webhook configurations that can be used to send finding notifications.

```sh
cf zero-trust casb webhooks list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb webhooks update`

Updates an existing webhook configuration with new settings.

```sh
cf zero-trust casb webhooks update <webhook-id> [options]
```

- `<WEBHOOK-ID>` `string` required

  A UUID identifying the webhook configuration.
- `--authentication-type` `"Basic Auth" | "None" | "Bearer Auth" | "Static Headers" | "HMAC-Signing"` required

  Type of authentication used for the webhook.
- `--destination-url` `string` required

  Target URL for the webhook configuration. Where resulting data will be sent.
- `--headers` `string` List of custom headers to include in webhook requests. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"key": string, "value"?: (string | null)}]. ? marks optional keys.
- `--label` `string` required

  Account-specified display label for the webhook configuration.
- `--signing-secret` `string` Secret key used for HMAC signing when authentication\_type is "HMAC-Signing".
- `--status` `"enabled" | "disabled"` required

  Status of the webhook configuration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust casb remediations`

Run [remediations](https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/manage-findings/#remediate-findings) on finding instances and review remediation jobs.

### `zero-trust casb remediations jobs create`

Create one or more remediation jobs tied to a specific Cloudflare Account.

```sh
cf zero-trust casb remediations jobs create [options]
```

- `--finding-instance-ids` `string` required

  UUIDs identifying Finding Instances.
- `--remediation-type-id` `string` required

  A UUID identifying this Remediation Type.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb remediations jobs export`

Creates a CSV export for remediation jobs and accepts optional filters in the payload.

```sh
cf zero-trust casb remediations jobs export [options]
```

- `--integration-id` `string` Filter by multiple integration IDs.
- `--max-updated-at` `string` Filter to view remediation jobs updated on or before this datetime. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--min-updated-at` `string` Filter to view remediation jobs updated on or after this datetime. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--orders` `string` Ordering specifications for the export. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"direction": "asc" | "desc", "name": "asset\_name" | "finding\_type\_name" | "integration\_name" | ...more}].
- `--search` `string` A search term.
- `--status` `string` Filter by remediation job status.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust casb remediations jobs list`

List all remediation jobs tied to a specific Cloudflare Account. Note that `cursor` and `page` are mutually exclusive.

```sh
cf zero-trust casb remediations jobs list [options]
```

- `--cursor` `string` A cursor for pagination.
- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--search` `string` A search term.
- `--min-updated-at` `string` Filter to view remediations updated on or after the min updated datetime. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--max-updated-at` `string` Filter to view remediations updated on or before the max updated datetime. Can be a date-time in ISO 8601 format or an epoch timestamp.
- `--status` `"pending" | "processing" | "completed" | "failed" | "validating"` Filter to view remediations with the given status.
- `--triggered-by-actor` `"user" | "account_token"` Filter remediations by what kind of actor triggered them. Supports multiple comma-separated values.
- `--integration-id` `string` Filter by an integration ID
- `--order` `"created_at" | "affliction_date" | "integration_name" | "status" | "last_updated_at" | "asset_name" | "finding_type_name"` An optional param to sort the results by the given field.
- `--direction` `"asc" | "desc"` Direction to order results.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust casb exports`

Check the status of findings and content exports.

### `zero-trust casb exports get`

Retrieves a single export job by its unique identifier

```sh
cf zero-trust casb exports get <id>
```

- `<ID>` `string` required

  Unique identifier for the export job
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust casb exports list`

List all export jobs for a given requestor's organization

```sh
cf zero-trust casb exports list [options]
```

- `--page` `number` A page number within the paginated result set.
- `--per-page` `number` Number of results to return per page.
- `--status` `"Pending" | "Success" | "Failure" | "Rescheduled" | "In-Progress"` Filter on export job's status
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/cli-commands/#page","headline":"CASB CLI commands","description":"Manage CASB with the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/cloud-and-saas-findings/cli-commands/og.png?v=e011bcb249f9946e","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
