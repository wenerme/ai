# Projects

## Archive project

**post** `/organization/projects/{project_id}/archive`

Archives a project in the organization. Archived projects cannot be used or updated.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/archive \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "proj_abc",
    "object": "organization.project",
    "name": "Project DEF",
    "created_at": 1711471533,
    "archived_at": 1711471533,
    "status": "archived"
}
```

## Create project

**post** `/organization/projects`

Create a new project in the organization. Projects can be created and archived, but cannot be deleted.

### Body Parameters

Content type: `application/json`

- `name: string`

  The friendly name of the project, this name appears in reports.

- `external_key_id: optional string or null`

  External key ID to associate with the project.

- `geography: optional string or null`

  Create the project with the specified data residency region. Your organization must have access to Data residency functionality in order to use. See [data residency controls](/api/docs/guides/your-data#data-residency-controls) to review the functionality and limitations of setting this field.
  Deprecated: use `residency` instead. Do not provide both `geography` and `residency`.

- `residency: optional ProjectResidency or null`

  Create the project with the specified residency configuration. Your organization must have access to the requested residency configuration in order to use it. See [data residency controls](/api/docs/guides/your-data#data-residency-controls) to review the functionality and limitations of setting this field.

  - `"GLOBAL"`

  - `"US_STORAGE_PROCESSING"`

  - `"EU_STORAGE_PROCESSING"`

  - `"JP_STORAGE"`

  - `"JP_STORAGE_PROCESSING"`

  - `"KR_STORAGE"`

  - `"CA_STORAGE"`

  - `"SG_STORAGE"`

  - `"IN_STORAGE"`

  - `"IN_STORAGE_PROCESSING"`

  - `"AU_STORAGE"`

  - `"AU_STORAGE_PROCESSING"`

  - `"GB_STORAGE"`

  - `"AE_STORAGE"`

  - `"AE_STORAGE_PROCESSING"`

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Project ABC"
  }'
```

#### Response example

```json
{
    "id": "proj_abc",
    "object": "organization.project",
    "name": "Project ABC",
    "created_at": 1711471533,
    "archived_at": null,
    "status": "active"
}
```

## List projects

**get** `/organization/projects`

Returns a list of projects.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `include_archived: optional boolean (default: false)`

  If `true` returns all projects including those that have been `archived`. Archived projects are not included by default.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of Project`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects?after=proj_abc&limit=20&include_archived=false" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "proj_abc",
            "object": "organization.project",
            "name": "Project example",
            "created_at": 1711471533,
            "archived_at": null,
            "status": "active"
        }
    ],
    "first_id": "proj-abc",
    "last_id": "proj-xyz",
    "has_more": false
}
```

## Retrieve project

**get** `/organization/projects/{project_id}`

Retrieves a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "proj_abc",
    "object": "organization.project",
    "name": "Project example",
    "created_at": 1711471533,
    "archived_at": null,
    "status": "active"
}
```

## Modify project

**post** `/organization/projects/{project_id}`

Modifies a project in the organization.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `access_programs: optional object { cyber }`

  Access settings for an existing project. Omit this field to keep the current settings. Send changes to `external_key_id` in a separate request.

  - `cyber: optional "standard" or "daybreak_blue"`

    Use `standard` or `daybreak_blue` to disable or enable Daybreak Blue. The API rejects `daybreak_red` and changes to Cyber access on Red projects. Log into the dashboard using SSO or phishing-resistant MFA to change Daybreak Red access.

    - `"standard"`

    - `"daybreak_blue"`

- `external_key_id: optional string or null`

  External key ID to associate with the project.

- `geography: optional string or null`

  Geography for the project.
  Deprecated: use `residency` when creating a project to configure data residency. This field is retained for backward compatibility.

- `name: optional string or null`

  The updated name of the project, this name appears in reports.

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Project DEF"
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "object": "organization.project",
  "access_programs": {
    "cyber": "standard"
  },
  "archived_at": 0,
  "external_key_id": "external_key_id",
  "name": "name",
  "residency": "GLOBAL",
  "status": "status"
}
```

## Domain Types

### Project

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Project API Key Spend Limit

- `ProjectAPIKeySpendLimit object { currency, enforcement, interval, threshold_amount }`

  Represents a hard spend limit configured for a project API key.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: "inactive" or "enforcing"`

      The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

      - `"inactive"`

      - `"enforcing"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

### Project Residency

- `ProjectResidency = "GLOBAL" or "US_STORAGE_PROCESSING" or "EU_STORAGE_PROCESSING" or 12 more`

  - `"GLOBAL"`

  - `"US_STORAGE_PROCESSING"`

  - `"EU_STORAGE_PROCESSING"`

  - `"JP_STORAGE"`

  - `"JP_STORAGE_PROCESSING"`

  - `"KR_STORAGE"`

  - `"CA_STORAGE"`

  - `"SG_STORAGE"`

  - `"IN_STORAGE"`

  - `"IN_STORAGE_PROCESSING"`

  - `"AU_STORAGE"`

  - `"AU_STORAGE_PROCESSING"`

  - `"GB_STORAGE"`

  - `"AE_STORAGE"`

  - `"AE_STORAGE_PROCESSING"`

# API Key Expiry Policy

## Retrieve project API key expiry policy

**get** `/organization/projects/{project_id}/api_key_expiry_policy`

Retrieve the project's saved API key expiry limit and the effective limit. The shorter limit applies. If only one limit is set, it applies. When the limits are equal, `effective_max_expiry_seconds.source` is `project`. If `effective_max_expiry_seconds` is null, expiration is optional.

### Path Parameters

- `project_id: string`

  The ID of the project

### Returns

- `ProjectAPIKeyExpiryPolicy object { effective_max_expiry_seconds, max_expiry_seconds, object }`

  - `effective_max_expiry_seconds: object { source, value }  or null`

    The shortest configured limit and its source. Null when expiration is optional.

    - `source: "organization" or "project"`

      The scope that sets the effective limit. If the limits are equal, the source is `project`.

      - `"organization"`

      - `"project"`

    - `value: integer`

      A key must expire within this many seconds of creation or its latest expiration update. Changing the limit leaves existing expiration dates unchanged.

      `minimum: 1`

  - `max_expiry_seconds: integer or null`

    The project's saved limit in seconds, even if the organization sets a shorter limit. This value is null if the project has no limit or expiry policies are disabled.

    `minimum: 1`

  - `object: "project.api_key_expiry_policy" (default: "project.api_key_expiry_policy")`

    - `"project.api_key_expiry_policy"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/api_key_expiry_policy \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "project.api_key_expiry_policy",
  "max_expiry_seconds": 864000,
  "effective_max_expiry_seconds": {
    "value": 604800,
    "source": "organization"
  }
}
```

## Domain Types

### Project API Key Expiry Policy

- `ProjectAPIKeyExpiryPolicy object { effective_max_expiry_seconds, max_expiry_seconds, object }`

  - `effective_max_expiry_seconds: object { source, value }  or null`

    The shortest configured limit and its source. Null when expiration is optional.

    - `source: "organization" or "project"`

      The scope that sets the effective limit. If the limits are equal, the source is `project`.

      - `"organization"`

      - `"project"`

    - `value: integer`

      A key must expire within this many seconds of creation or its latest expiration update. Changing the limit leaves existing expiration dates unchanged.

      `minimum: 1`

  - `max_expiry_seconds: integer or null`

    The project's saved limit in seconds, even if the organization sets a shorter limit. This value is null if the project has no limit or expiry policies are disabled.

    `minimum: 1`

  - `object: "project.api_key_expiry_policy" (default: "project.api_key_expiry_policy")`

    - `"project.api_key_expiry_policy"`

# API Keys

## Delete project API key

**delete** `/organization/projects/{project_id}/api_keys/{api_key_id}`

Deletes an API key from the project, including keys owned by service accounts.

Requires permission to write project API keys. Deleting a service-account key
does not delete the service account or its other keys.

Returns confirmation of the key deletion.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `api_key_id: string`

  The ID of the API key.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.project.api_key.deleted"`

  - `"organization.project.api_key.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.api_key.deleted",
    "id": "key_abc",
    "deleted": true
}
```

## List project API keys

**get** `/organization/projects/{project_id}/api_keys`

Returns a list of API keys in the project. Use `status` to list active,
inactive, or all retained keys. Inactive keys include expired, disabled,
and revoked keys. Omitting `status` preserves the existing results and
ordering, which can include expired keys.

Status-filtered lists may take time to reflect changes, including revocations.
Keep filters unchanged between pages; each page is a separate read. To check
a known key's current retained metadata, use the retrieve endpoint with
`include_disabled=true`. Keys whose owner or redacted value is no longer
retained are omitted.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

- `owner_project_access: optional "active" or "inactive" or "any"`

  Filter API keys by whether the owner currently has effective access to the project. Use `active` for owners with access, `inactive` for owners without access, or `any` to include retained keys whose owners have lost access. This filter is independent of the key's `status`. If omitted, the endpoint applies its existing membership-based visibility rules.

  - `"active"`

  - `"inactive"`

  - `"any"`

- `status: optional "active" or "inactive" or "all"`

  Filter by the credential's status, independently of its owner's project access. Use `active` for enabled, unexpired keys, `inactive` for expired, disabled, or revoked keys, or `all` for both. If omitted, existing results and ordering are preserved, which can include expired keys.

  - `"active"`

  - `"inactive"`

  - `"all"`

### Returns

- `data: array of ProjectAPIKey`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/api_keys \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "created_at": 0,
      "last_used_at": 0,
      "name": "name",
      "object": "organization.project.api_key",
      "owner": {
        "service_account": {
          "id": "id",
          "created_at": 0,
          "name": "name",
          "role": "role"
        },
        "type": "user",
        "user": {
          "id": "id",
          "created_at": 0,
          "email": "email",
          "name": "name",
          "role": "role"
        }
      },
      "owner_project_access": "active",
      "redacted_value": "redacted_value",
      "status": "active",
      "deleted_at": 0,
      "expires_at": 0,
      "spend_limit": {
        "currency": "USD",
        "enforcement": {
          "status": "inactive"
        },
        "interval": "month",
        "threshold_amount": 0
      }
    }
  ],
  "has_more": true,
  "object": "list",
  "first_id": "first_id",
  "last_id": "last_id"
}
```

### List inactive keys

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys?status=inactive&limit=20&owner_project_access=any" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.api_key",
            "redacted_value": "sk-abc...def",
            "name": "Revoked API Key",
            "created_at": 1711471533,
            "status": "inactive",
            "deleted_at": 1711557933,
            "expires_at": null,
            "last_used_at": 1711471534,
            "id": "key_revoked",
            "owner_project_access": "active",
            "owner": {
                "type": "user",
                "user": {
                    "id": "user_abc",
                    "name": "First Last",
                    "email": "user@example.com",
                    "role": "owner",
                    "created_at": 1711471533
                }
            }
        }
    ],
    "first_id": "key_revoked",
    "last_id": "key_revoked",
    "has_more": false
}
```

### List project keys

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys?limit=20&owner_project_access=any" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.api_key",
            "redacted_value": "sk-abc...def",
            "name": "My API Key",
            "created_at": 1711471533,
            "status": "active",
            "deleted_at": null,
            "expires_at": null,
            "last_used_at": 1711471534,
            "id": "key_abc",
            "owner_project_access": "active",
            "owner": {
                "type": "user",
                "user": {
                    "id": "user_abc",
                    "name": "First Last",
                    "email": "user@example.com",
                    "role": "owner",
                    "created_at": 1711471533
                }
            }
        }
    ],
    "first_id": "key_abc",
    "last_id": "key_abc",
    "has_more": false
}
```

## Retrieve project API key

**get** `/organization/projects/{project_id}/api_keys/{api_key_id}`

Retrieves an API key's current retained metadata in the project.

Set `include_disabled=true` to retrieve disabled or revoked keys, or active
keys whose owners have lost project access. Revoked keys return
`status: "inactive"`. Without this option, existing not-found responses are
preserved. Keys whose owner or redacted value is no longer retained return
`404` even when `include_disabled=true`.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `api_key_id: string`

  The ID of the API key.

### Query Parameters

- `include_disabled: optional boolean (default: false)`

  Allow retrieval of disabled or revoked keys with retained owner and redacted metadata. Also returns active keys whose owners have lost project access; their `owner_project_access` is `inactive`. Defaults to `false`, preserving existing not-found responses.

### Returns

- `ProjectAPIKey object { id, created_at, last_used_at, 9 more }`

  Represents an individual API key in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/api_keys/$API_KEY_ID \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "last_used_at": 0,
  "name": "name",
  "object": "organization.project.api_key",
  "owner": {
    "service_account": {
      "id": "id",
      "created_at": 0,
      "name": "name",
      "role": "role"
    },
    "type": "user",
    "user": {
      "id": "id",
      "created_at": 0,
      "email": "email",
      "name": "name",
      "role": "role"
    }
  },
  "owner_project_access": "active",
  "redacted_value": "redacted_value",
  "status": "active",
  "deleted_at": 0,
  "expires_at": 0,
  "spend_limit": {
    "currency": "USD",
    "enforcement": {
      "status": "inactive"
    },
    "interval": "month",
    "threshold_amount": 0
  }
}
```

### Retrieve a key

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_abc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.api_key",
    "redacted_value": "sk-abc...def",
    "name": "My API Key",
    "created_at": 1711471533,
    "status": "active",
    "deleted_at": null,
    "expires_at": null,
    "last_used_at": 1711471534,
    "id": "key_abc",
    "owner_project_access": "active",
    "owner": {
        "type": "user",
        "user": {
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "created_at": 1711471533
        }
    }
}
```

### Retrieve a revoked key

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_revoked?include_disabled=true" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.api_key",
    "redacted_value": "sk-abc...def",
    "name": "Revoked API Key",
    "created_at": 1711471533,
    "status": "inactive",
    "deleted_at": 1711557933,
    "expires_at": null,
    "last_used_at": 1711471534,
    "id": "key_revoked",
    "owner_project_access": "active",
    "owner": {
        "type": "user",
        "user": {
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "created_at": 1711471533
        }
    }
}
```

## Update project API key

**post** `/organization/projects/{project_id}/api_keys/{api_key_id}`

Updates the scopes, expiration, or monthly hard spend limit of an existing
project API key, including keys owned by service accounts. Requires
permission to write project API keys.

Provide at least one of `scopes`, `expires_in_seconds`, or `spend_limit`.
Omitted fields stay unchanged. Set `spend_limit` to `null` to remove the limit.

`scopes` replaces the key's scope restrictions using the same scope identifiers
as the dashboard. An empty array means All permissions, subject to the owner's
effective access; it does not mean no access. Use `["api.all.read"]` for read-only
access or specific scopes such as `["api.files.read"]` for restricted access.
This does not change user or service-account roles or grant admin permissions.
Scope changes follow the same authentication-cache propagation as dashboard edits.

Provide `expires_in_seconds` to set the expiration relative to this request.
The value must satisfy the organization's and project's expiry policies.
Expired keys cannot be updated. Retrying resets the expiration relative to
the new request. The response contains only the redacted key, not its secret.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `api_key_id: string`

  The ID of the API key.

### Body Parameters

Content type: `application/json`

- `expires_in_seconds: optional integer`

  Number of seconds from this request until the API key expires. Must comply with the organization and project expiry policies. Expired keys cannot be updated. Retrying resets the expiry relative to the new request. Omit to keep the current expiration.

  `minimum: 1`, `maximum: 31536000`

- `scopes: optional array of string`

  Replace the API key scope restrictions. Omit to leave scopes unchanged. An empty array removes key restrictions (All permissions), subject to the owner's effective permissions. Use ["api.all.read"] for read-only access. Scopes do not change the owner's roles or grant administrative permissions.

- `spend_limit: optional object { currency, interval, threshold_amount }  or null`

  The monthly hard spend limit for this API key. Set to `null` to remove the limit.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

    `minimum: 1`

### Returns

- `ProjectAPIKey object { id, created_at, last_used_at, 9 more }`

  Represents an individual API key in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"scopes": ["api.all.read"], "expires_in_seconds": 86400}'
```

#### Response example

```json
{
    "object": "organization.project.api_key",
    "redacted_value": "sk-abc...def",
    "name": "My API Key",
    "created_at": 1711471533,
    "status": "active",
    "deleted_at": null,
    "expires_at": 1711557933,
    "last_used_at": null,
    "id": "key_abc",
    "owner_project_access": "active",
    "owner": {
        "type": "service_account",
        "service_account": {
            "id": "svc_acct_abc",
            "name": "My Service Account",
            "role": "member",
            "created_at": 1711471533
        }
    }
}
```

## Domain Types

### API Key Delete Response

- `APIKeyDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.project.api_key.deleted"`

    - `"organization.project.api_key.deleted"`

### Project API Key

- `ProjectAPIKey object { id, created_at, last_used_at, 9 more }`

  Represents an individual API key in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

# Certificates

## Activate certificates for project

**post** `/organization/projects/{project_id}/certificates/activate`

Activate certificates at the project level.

You can atomically and idempotently activate up to 10 certificates at a time.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `certificate_ids: array of string`

  `minItems: 1`, `maxItems: 10`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

- `object: "organization.project.certificate.activation"`

  The project certificate activation result type.

  - `"organization.project.certificate.activation"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/certificates/activate \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "certificate_ids": ["cert_abc", "cert_def"]
}'
```

#### Response example

```json
{
  "object": "organization.project.certificate.activation",
  "data": [
    {
      "object": "organization.project.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    },
    {
      "object": "organization.project.certificate",
      "id": "cert_def",
      "name": "My Example Certificate 2",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ]
}
```

## Deactivate certificates for project

**post** `/organization/projects/{project_id}/certificates/deactivate`

Deactivate certificates at the project level. You can atomically and
idempotently deactivate up to 10 certificates at a time.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `certificate_ids: array of string`

  `minItems: 1`, `maxItems: 10`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

- `object: "organization.project.certificate.deactivation"`

  The project certificate deactivation result type.

  - `"organization.project.certificate.deactivation"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/certificates/deactivate \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "certificate_ids": ["cert_abc", "cert_def"]
}'
```

#### Response example

```json
{
  "object": "organization.project.certificate.deactivation",
  "data": [
    {
      "object": "organization.project.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": false,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    },
    {
      "object": "organization.project.certificate",
      "id": "cert_def",
      "name": "My Example Certificate 2",
      "active": false,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ]
}
```

## List project certificates

**get** `/organization/projects/{project_id}/certificates`

List certificates for this project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

- `order: optional "asc" or "desc" (default: "desc")`

  Sort order by the `created_at` timestamp of the objects. `asc` for ascending order and `desc` for descending order.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list"`

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/certificates \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.project.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ],
  "first_id": "cert_abc",
  "last_id": "cert_abc",
  "has_more": false
}
```

## Domain Types

### Certificate Activate Response

- `CertificateActivateResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

### Certificate Deactivate Response

- `CertificateDeactivateResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

### Certificate List Response

- `CertificateListResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

# Data Retention

## Retrieve project data retention

**get** `/organization/projects/{project_id}/data_retention`

Retrieves project data retention controls.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Returns

- `ProjectDataRetention object { object, type }`

  Represents a project's data retention control setting.

  - `object: "project.data_retention"`

    The object type, which is always `project.data_retention`.

    - `"project.data_retention"`

  - `type: "organization_default" or "none" or "zero_data_retention" or 3 more`

    The configured project data retention type.

    - `"organization_default"`

    - `"none"`

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/data_retention \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.data_retention",
    "type": "organization_default"
}
```

## Update project data retention

**post** `/organization/projects/{project_id}/data_retention`

Updates project data retention controls.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `retention_type: "organization_default" or "none" or "zero_data_retention" or 3 more`

  The desired project data retention type.

  - `"organization_default"`

  - `"none"`

  - `"zero_data_retention"`

  - `"modified_abuse_monitoring"`

  - `"enhanced_zero_data_retention"`

  - `"enhanced_modified_abuse_monitoring"`

### Returns

- `ProjectDataRetention object { object, type }`

  Represents a project's data retention control setting.

  - `object: "project.data_retention"`

    The object type, which is always `project.data_retention`.

    - `"project.data_retention"`

  - `type: "organization_default" or "none" or "zero_data_retention" or 3 more`

    The configured project data retention type.

    - `"organization_default"`

    - `"none"`

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/data_retention \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "retention_type": "modified_abuse_monitoring"
  }'
```

#### Response example

```json
{
    "object": "project.data_retention",
    "type": "modified_abuse_monitoring"
}
```

## Domain Types

### Project Data Retention

- `ProjectDataRetention object { object, type }`

  Represents a project's data retention control setting.

  - `object: "project.data_retention"`

    The object type, which is always `project.data_retention`.

    - `"project.data_retention"`

  - `type: "organization_default" or "none" or "zero_data_retention" or 3 more`

    The configured project data retention type.

    - `"organization_default"`

    - `"none"`

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

# Groups

## Add project group

**post** `/organization/projects/{project_id}/groups`

Grants a group access to a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `group_id: string`

  Identifier of the group to add to the project.

- `role: string`

  Identifier of the project role to grant to the group.

### Returns

- `ProjectGroup object { created_at, group_id, group_name, 3 more }`

  Details about a group's membership in a project.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc123/groups \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "group_id": "group_01J1F8ABCDXYZ",
      "role": "role_01J1F8PROJ"
  }'
```

#### Response example

```json
{
    "object": "project.group",
    "project_id": "proj_abc123",
    "group_id": "group_01J1F8ABCDXYZ",
    "group_name": "Support Team",
    "group_type": "group",
    "created_at": 1711471533
}
```

## Remove project group

**delete** `/organization/projects/{project_id}/groups/{group_id}`

Revokes a group's access to a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `group_id: string`

  The ID of the group to remove from the project.

### Returns

- `deleted: boolean`

  Whether the group membership in the project was removed.

- `object: "project.group.deleted"`

  Always `project.group.deleted`.

  - `"project.group.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc123/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.group.deleted",
    "deleted": true
}
```

## List project groups

**get** `/organization/projects/{project_id}/groups`

Lists the groups that have access to a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the ID of the last group from the previous response to fetch the next page.

- `limit: optional integer (default: 20)`

  A limit on the number of project groups to return. Defaults to 20.

  `minimum: 0`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned groups.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of ProjectGroup`

  Project group memberships returned in the current page.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

- `has_more: boolean`

  Whether additional project group memberships are available.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more results.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc123/groups?limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "project.group",
            "project_id": "proj_abc123",
            "group_id": "group_01J1F8ABCDXYZ",
            "group_name": "Support Team",
            "group_type": "group",
            "created_at": 1711471533
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project group

**get** `/organization/projects/{project_id}/groups/{group_id}`

Retrieves a project's group.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `group_id: string`

  The ID of the group to retrieve.

### Query Parameters

- `group_type: optional "group" or "tenant_group" (default: "group")`

  The type of group to retrieve.

  - `"group"`

  - `"tenant_group"`

### Returns

- `ProjectGroup object { created_at, group_id, group_name, 3 more }`

  Details about a group's membership in a project.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc123/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.group",
    "project_id": "proj_abc123",
    "group_id": "group_01J1F8ABCDXYZ",
    "group_name": "Support Team",
    "group_type": "group",
    "created_at": 1711471533
}
```

## Domain Types

### Group Delete Response

- `GroupDeleteResponse object { deleted, object }`

  Confirmation payload returned after removing a group from a project.

  - `deleted: boolean`

    Whether the group membership in the project was removed.

  - `object: "project.group.deleted"`

    Always `project.group.deleted`.

    - `"project.group.deleted"`

### Project Group

- `ProjectGroup object { created_at, group_id, group_name, 3 more }`

  Details about a group's membership in a project.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

# Roles

## Assign project role to group

**post** `/projects/{project_id}/groups/{group_id}/roles`

Assigns a project role to a group within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `group_id: string`

  The ID of the group that should receive the project role.

### Body Parameters

Content type: `application/json`

- `role_id: string`

  Identifier of the role to assign.

### Returns

- `group: object { id, created_at, name, 2 more }`

  Summary information about a group returned in role assignment responses.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `name: string`

    Display name of the group.

  - `object: "group"`

    Always `group`.

    - `"group"`

  - `scim_managed: boolean`

    Whether the group is managed through SCIM.

- `object: "group.role"`

  Always `group.role`.

  - `"group.role"`

- `role: Role`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_id": "role_01J1F8PROJ"
  }'
```

#### Response example

```json
{
    "object": "group.role",
    "group": {
        "object": "group",
        "id": "group_01J1F8ABCDXYZ",
        "name": "Support Team",
        "created_at": 1711471533,
        "scim_managed": false
    },
    "role": {
        "object": "role",
        "id": "role_01J1F8PROJ",
        "name": "API Project Key Manager",
        "description": "Allows managing API keys for the project",
        "permissions": [
            "api.organization.projects.api_keys.read",
            "api.organization.projects.api_keys.write"
        ],
        "resource_type": "api.project",
        "predefined_role": false
    }
}
```

## Unassign project role from group

**delete** `/projects/{project_id}/groups/{group_id}/roles/{role_id}`

Unassigns a project role from a group within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to modify.

- `group_id: string`

  The ID of the group whose project role assignment should be removed.

- `role_id: string`

  The ID of the project role to remove from the group.

### Returns

- `deleted: boolean`

  Whether the assignment was removed.

- `object: string`

  Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Example

```http
curl -X DELETE https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "group.role.deleted",
    "deleted": true
}
```

## List project group role assignments

**get** `/projects/{project_id}/groups/{group_id}/roles`

Lists the project roles assigned to a group within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `group_id: string`

  The ID of the group to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing project roles.

- `limit: optional integer`

  A limit on the number of project role assignments to return.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc"`

  Sort order for the returned project roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, assignment_sources, created_at, 9 more }`

  Role assignments returned in the current page.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

- `has_more: boolean`

  Whether additional assignments are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more assignments.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "role_01J1F8PROJ",
            "name": "API Project Key Manager",
            "permissions": [
                "api.organization.projects.api_keys.read",
                "api.organization.projects.api_keys.write"
            ],
            "resource_type": "api.project",
            "predefined_role": false,
            "description": "Allows managing API keys for the project",
            "created_at": 1711471533,
            "updated_at": 1711472599,
            "created_by": "user_abc123",
            "created_by_user_obj": {
                "id": "user_abc123",
                "name": "Ada Lovelace",
                "email": "ada@example.com"
            },
            "metadata": {},
            "assignment_sources": [
                {
                    "principal_id": "group_01J1F8ABCDXYZ",
                    "principal_type": "group"
                }
            ]
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project group role

**get** `/projects/{project_id}/groups/{group_id}/roles/{role_id}`

Retrieves a project role assigned to a group.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `group_id: string`

  The ID of the group to inspect.

- `role_id: string`

  The ID of the project role to retrieve for the group.

### Returns

- `id: string`

  Identifier for the role.

- `assignment_sources: array of object { principal_id, principal_type }  or null`

  Principals from which the role assignment is inherited, when available.

  - `principal_id: string`

  - `principal_type: string`

- `created_at: integer or null`

  When the role was created.

  `format: unixtime`

- `created_by: string or null`

  Identifier of the actor who created the role.

- `created_by_user_obj: map[unknown] or null`

  User details for the actor that created the role, when available.

- `description: string or null`

  Description of the role.

- `metadata: map[unknown] or null`

  Arbitrary metadata stored on the role.

- `name: string`

  Name of the role.

- `permissions: array of string`

  Permissions associated with the role.

- `predefined_role: boolean`

  Whether the role is predefined by OpenAI.

- `resource_type: string`

  Resource type the role applies to.

- `updated_at: integer or null`

  When the role was last updated.

  `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false,
    "description": "Allows managing API keys for the project",
    "created_at": 1711471533,
    "updated_at": 1711472599,
    "created_by": "user_abc123",
    "created_by_user_obj": null,
    "metadata": {},
    "assignment_sources": null
}
```

## Domain Types

### Role Create Response

- `RoleCreateResponse object { group, object, role }`

  Role assignment linking a group to a role.

  - `group: object { id, created_at, name, 2 more }`

    Summary information about a group returned in role assignment responses.

    - `id: string`

      Identifier for the group.

    - `created_at: integer`

      Unix timestamp (in seconds) when the group was created.

      `format: unixtime`

    - `name: string`

      Display name of the group.

    - `object: "group"`

      Always `group`.

      - `"group"`

    - `scim_managed: boolean`

      Whether the group is managed through SCIM.

  - `object: "group.role"`

    Always `group.role`.

    - `"group.role"`

  - `role: Role`

    Details about a role that can be assigned through the public Roles API.

    - `id: string`

      Identifier for the role.

    - `description: string or null`

      Optional description of the role.

    - `name: string`

      Unique name for the role.

    - `object: "role"`

      Always `role`.

      - `"role"`

    - `permissions: array of string`

      Permissions granted by the role.

    - `predefined_role: boolean`

      Whether the role is predefined and managed by OpenAI.

    - `resource_type: string`

      Resource type the role is bound to (for example `api.organization` or `api.project`).

### Role Delete Response

- `RoleDeleteResponse object { deleted, object }`

  Confirmation payload returned after unassigning a role.

  - `deleted: boolean`

    Whether the assignment was removed.

  - `object: string`

    Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Role List Response

- `RoleListResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

### Role Retrieve Response

- `RoleRetrieveResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

# Health

# Alert Rules

## Create a project health alert rule

**post** `/organization/projects/{project_id}/health/alert_rules`

Create a project-owned health alert rule. Project filters are bound to the URL project.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

### Body Parameters

Content type: `application/json`

- `condition: ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `name: string`

  `minLength: 1`, `maxLength: 256`

- `enabled: optional boolean or null`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }  or null`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `notifications: optional object { email, webhook }  or null`

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Project API errors",
    "condition": {
      "type": "error_rate",
      "threshold": 0.05,
      "window_seconds": 300
    },
    "notifications": {
      "email": {
        "enabled": true,
        "project_owners": true
      }
    }
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

## Delete a project health alert rule

**delete** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Delete a project-owned health alert rule using its current version.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Query Parameters

- `expected_version: integer`

  `minimum: 1`

### Returns

- `DeletedHealthAlertRule object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "health.alert_rule.deleted" (default: "health.alert_rule.deleted")`

    - `"health.alert_rule.deleted"`

### Example

```http
curl -X DELETE 'https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222?expected_version=2' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "alertrule_22222222222222222222222222222222",
  "object": "health.alert_rule.deleted",
  "deleted": true
}
```

## List project health alert rules

**get** `/organization/projects/{project_id}/health/alert_rules`

List health alert rules owned by this project. Follow next even when a page has no data.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

### Query Parameters

- `enabled: optional boolean`

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `page: optional string`

  `maxLength: 8192`

- `type: optional "error_rate" or "prompt_cache_hit_rate" or "rate_limit_utilization" or "service_tier_fallback_rate"`

  - `"error_rate"`

  - `"prompt_cache_hit_rate"`

  - `"rate_limit_utilization"`

  - `"service_tier_fallback_rate"`

### Returns

- `data: array of HealthAlertRule`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

- `has_more: boolean`

- `next: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl 'https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules?limit=20' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "condition": {
        "status_class": "all",
        "status_codes": [
          0
        ],
        "threshold": 0,
        "type": "error_rate",
        "window_seconds": 0
      },
      "created_at": 0,
      "enabled": true,
      "filters": {
        "models": [
          "string"
        ],
        "observability_tags": [
          "string"
        ],
        "project_ids": [
          "string"
        ],
        "service_tiers": [
          "default"
        ]
      },
      "name": "name",
      "notifications": {
        "email": {
          "addresses": [
            "string"
          ],
          "enabled": true,
          "org_owners": true,
          "project_owners": true
        },
        "webhook": {
          "enabled": true
        }
      },
      "object": "health.alert_rule",
      "organization_id": "organization_id",
      "updated_at": 0,
      "version": 0
    }
  ],
  "has_more": true,
  "next": "next",
  "object": "page"
}
```

## Retrieve a project health alert rule

**get** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Retrieve the current configuration of a health alert rule owned by this project.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

## Update a project health alert rule

**post** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Update a project-owned health alert rule using its current version. Omitted fields are preserved.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Body Parameters

Content type: `application/json`

- `expected_version: integer`

  `minimum: 1`

- `condition: optional ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  Update settings for the current condition type. To change the type, create a new alert rule.

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `enabled: optional boolean`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `name: optional string`

  `minLength: 1`, `maxLength: 256`

- `notifications: optional object { email, webhook }`

  Partially update notification settings. Omitted channels and fields retain their current values. An empty object resets both channels to disabled.

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "expected_version": 1,
    "condition": {
      "type": "error_rate",
      "threshold": 0.03,
      "window_seconds": 300
    }
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

# Alerts

## Retrieve a project health alert

**get** `/organization/projects/{project_id}/health/alerts/{alert_id}`

Retrieve a retained notification owned by this project using an organization Admin API key.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_id: string`

  The notification ID from the webhook's data.id.

### Returns

- `HealthAlert object { id, alert_rule_id, created_at, 7 more }`

  - `id: string`

  - `alert_rule_id: string`

  - `created_at: integer`

    Initial notification persistence, in Unix seconds.

  - `dimensions: object { model, project_id, service_tier, 2 more }`

    - `model: string or null`

    - `project_id: string or null`

    - `service_tier: string or null`

    - `http_status: optional integer`

      Independently evaluated 4xx or 5xx code. Omitted for legacy aggregate snapshots and other alert types.

    - `observability_tag: optional string`

  - `measurement: ErrorRate { error_count, request_count, threshold, 2 more }  or PromptCacheHitRate { cached_input_token_count, input_token_count, threshold, 2 more }  or RateLimitUtilization { consecutive_minutes, metric, rate_limit_scope, 3 more }  or ServiceTierFallbackRate { eligible_attempt_count, fallback_count, source_tier, 3 more }`

    - `ErrorRate object { error_count, request_count, threshold, 2 more }`

      - `error_count: integer`

        Requests with dimensions.http_status for per-status rules; all 5xx errors for legacy aggregate snapshots.

      - `request_count: integer`

        All matching requests, including successes and other HTTP statuses.

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `value: number`

    - `PromptCacheHitRate object { cached_input_token_count, input_token_count, threshold, 2 more }`

      - `cached_input_token_count: integer`

      - `input_token_count: integer`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

      - `value: number`

    - `RateLimitUtilization object { consecutive_minutes, metric, rate_limit_scope, 3 more }`

      - `consecutive_minutes: integer`

        Configured consecutive breaching minutes required to trigger.

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `rate_limit_scope: string`

        Enforced quota scope, which can be shared by multiple models.

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

      - `value: number`

        Peak utilization of the enforced bucket in the evaluated minute.

    - `ServiceTierFallbackRate object { eligible_attempt_count, fallback_count, source_tier, 3 more }`

      - `eligible_attempt_count: integer`

        Eligible routing attempts in the evaluated window.

      - `fallback_count: integer`

        Eligible attempts downgraded to standard due to capacity.

      - `source_tier: "fast"`

        Effective requested service tier.

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

      - `value: number`

        Fallback count divided by eligible attempt count.

  - `object: "health.alert" or "service_health.alert"`

    - `"health.alert"`

    - `"service_health.alert"`

  - `occurred_at: integer`

    Evaluated transition time, in Unix seconds.

  - `type: "triggered" or "resolved"`

    - `"triggered"`

    - `"resolved"`

  - `window: object { ended_at, started_at }`

    - `ended_at: integer`

      Exclusive window end, in Unix seconds.

    - `started_at: integer`

      Inclusive window start, in Unix seconds.

  - `group_by: optional array of string`

    Present only on legacy notifications.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_example/health/alerts/alertnotif_22222222222222222222222222222222 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "alert_rule_id": "alert_rule_id",
  "created_at": 0,
  "dimensions": {
    "model": "model",
    "project_id": "project_id",
    "service_tier": "service_tier",
    "http_status": 0,
    "observability_tag": "observability_tag"
  },
  "measurement": {
    "error_count": 0,
    "request_count": 0,
    "threshold": 0,
    "type": "error_rate",
    "value": 0
  },
  "object": "health.alert",
  "occurred_at": 0,
  "type": "triggered",
  "window": {
    "ended_at": 0,
    "started_at": 0
  },
  "group_by": [
    "string"
  ]
}
```

# Hosted Tool Permissions

## Retrieve project hosted tool permissions

**get** `/organization/projects/{project_id}/hosted_tool_permissions`

Returns hosted tool permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `ProjectHostedToolPermissions object { code_interpreter, file_search, image_generation, 2 more }`

  Represents hosted tool permissions for a project.

  - `code_interpreter: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `file_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `image_generation: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `mcp: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `web_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/hosted_tool_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "file_search": {
        "enabled": true
    },
    "web_search": {
        "enabled": true
    },
    "image_generation": {
        "enabled": true
    },
    "mcp": {
        "enabled": true
    },
    "code_interpreter": {
        "enabled": true
    }
}
```

## Modify project hosted tool permissions

**post** `/organization/projects/{project_id}/hosted_tool_permissions`

Updates hosted tool permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `code_interpreter: optional object { enabled }  or null`

  The code interpreter permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `file_search: optional object { enabled }  or null`

  The file search permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `image_generation: optional object { enabled }  or null`

  The image generation permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `mcp: optional object { enabled }  or null`

  The MCP permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `web_search: optional object { enabled }  or null`

  The web search permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

### Returns

- `ProjectHostedToolPermissions object { code_interpreter, file_search, image_generation, 2 more }`

  Represents hosted tool permissions for a project.

  - `code_interpreter: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `file_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `image_generation: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `mcp: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `web_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/hosted_tool_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "file_search": {
          "enabled": true
      },
      "image_generation": {
          "enabled": false
      }
  }'
```

#### Response example

```json
{
    "file_search": {
        "enabled": true
    },
    "web_search": {
        "enabled": true
    },
    "image_generation": {
        "enabled": false
    },
    "mcp": {
        "enabled": true
    },
    "code_interpreter": {
        "enabled": true
    }
}
```

## Domain Types

### Project Hosted Tool Permissions

- `ProjectHostedToolPermissions object { code_interpreter, file_search, image_generation, 2 more }`

  Represents hosted tool permissions for a project.

  - `code_interpreter: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `file_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `image_generation: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `mcp: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `web_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

# Model Permissions

## Delete project model permissions

**delete** `/organization/projects/{project_id}/model_permissions`

Deletes model permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `ProjectModelPermissionsDeleted object { deleted, object }`

  Confirmation payload returned after deleting project model permissions.

  - `deleted: boolean`

    Whether the project model permissions were deleted.

  - `object: "project.model_permissions.deleted"`

    The object type, which is always `project.model_permissions.deleted`.

    - `"project.model_permissions.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/model_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.model_permissions.deleted",
    "deleted": true
}
```

## Retrieve project model permissions

**get** `/organization/projects/{project_id}/model_permissions`

Returns model permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `ProjectModelPermissions object { mode, model_ids, object }`

  Represents the model allowlist or denylist policy for a project.

  - `mode: "allow_list" or "deny_list"`

    Whether the project uses an allowlist or a denylist.

    - `"allow_list"`

    - `"deny_list"`

  - `model_ids: array of string`

    The model IDs included in the model permissions policy.

  - `object: "project.model_permissions"`

    The object type, which is always `project.model_permissions`.

    - `"project.model_permissions"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/model_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.model_permissions",
    "mode": "allow_list",
    "model_ids": [
        "gpt-6.3-astra",
        "gpt-6.2-sol"
    ]
}
```

## Modify project model permissions

**post** `/organization/projects/{project_id}/model_permissions`

Updates model permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `mode: "allow_list" or "deny_list"`

  The model permissions mode to apply.

  - `"allow_list"`

  - `"deny_list"`

- `model_ids: array of string`

  The model IDs included in this permissions policy.

### Returns

- `ProjectModelPermissions object { mode, model_ids, object }`

  Represents the model allowlist or denylist policy for a project.

  - `mode: "allow_list" or "deny_list"`

    Whether the project uses an allowlist or a denylist.

    - `"allow_list"`

    - `"deny_list"`

  - `model_ids: array of string`

    The model IDs included in the model permissions policy.

  - `object: "project.model_permissions"`

    The object type, which is always `project.model_permissions`.

    - `"project.model_permissions"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/model_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "mode": "deny_list",
      "model_ids": [
          "gpt-6.2-sol"
      ]
  }'
```

#### Response example

```json
{
    "object": "project.model_permissions",
    "mode": "deny_list",
    "model_ids": [
        "gpt-6.2-sol"
    ]
}
```

## Domain Types

### Project Model Permissions

- `ProjectModelPermissions object { mode, model_ids, object }`

  Represents the model allowlist or denylist policy for a project.

  - `mode: "allow_list" or "deny_list"`

    Whether the project uses an allowlist or a denylist.

    - `"allow_list"`

    - `"deny_list"`

  - `model_ids: array of string`

    The model IDs included in the model permissions policy.

  - `object: "project.model_permissions"`

    The object type, which is always `project.model_permissions`.

    - `"project.model_permissions"`

### Project Model Permissions Deleted

- `ProjectModelPermissionsDeleted object { deleted, object }`

  Confirmation payload returned after deleting project model permissions.

  - `deleted: boolean`

    Whether the project model permissions were deleted.

  - `object: "project.model_permissions.deleted"`

    The object type, which is always `project.model_permissions.deleted`.

    - `"project.model_permissions.deleted"`

# Rate Limits

## List project rate limits

**get** `/organization/projects/{project_id}/rate_limits`

Returns the rate limits per model for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `before: optional string`

  A cursor for use in pagination. `before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, beginning with obj_foo, your subsequent call can include before=obj_foo in order to fetch the previous page of the list.

- `limit: optional integer (default: 100)`

  A limit on the number of objects to be returned. The default is 100.

### Returns

- `data: array of ProjectRateLimit`

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `max_requests_per_1_minute: integer`

    The maximum requests per minute.

  - `max_tokens_per_1_minute: integer`

    The maximum tokens per minute.

  - `model: string`

    The model this rate limit applies to.

  - `object: "project.rate_limit"`

    The object type, which is always `project.rate_limit`

    - `"project.rate_limit"`

  - `batch_1_day_max_input_tokens: optional integer`

    The maximum batch input tokens per day. Only present for relevant models.

  - `max_audio_megabytes_per_1_minute: optional integer`

    The maximum audio megabytes per minute. Only present for relevant models.

  - `max_images_per_1_minute: optional integer`

    The maximum images per minute. Only present for relevant models.

  - `max_requests_per_1_day: optional integer`

    The maximum requests per day. Only present for relevant models.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/rate_limits?after=rl_xxx&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
          "object": "project.rate_limit",
          "id": "rl_abc123",
          "model": "gpt-6-luna",
          "max_requests_per_1_minute": 600,
          "max_tokens_per_1_minute": 150000,
          "max_images_per_1_minute": 10
        }
    ],
    "first_id": "rl_abc123",
    "last_id": "rl_abc123",
    "has_more": false
}
```

## Modify project rate limit

**post** `/organization/projects/{project_id}/rate_limits/{rate_limit_id}`

Updates a project rate limit.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `rate_limit_id: string`

  The ID of the rate limit.

### Body Parameters

Content type: `application/json`

- `batch_1_day_max_input_tokens: optional integer`

  The maximum batch input tokens per day. Only relevant for certain models.

- `max_audio_megabytes_per_1_minute: optional integer`

  The maximum audio megabytes per minute. Only relevant for certain models.

- `max_images_per_1_minute: optional integer`

  The maximum images per minute. Only relevant for certain models.

- `max_requests_per_1_day: optional integer`

  The maximum requests per day. Only relevant for certain models.

- `max_requests_per_1_minute: optional integer`

  The maximum requests per minute.

- `max_tokens_per_1_minute: optional integer`

  The maximum tokens per minute.

### Returns

- `ProjectRateLimit object { id, max_requests_per_1_minute, max_tokens_per_1_minute, 6 more }`

  Represents a project rate limit config.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `max_requests_per_1_minute: integer`

    The maximum requests per minute.

  - `max_tokens_per_1_minute: integer`

    The maximum tokens per minute.

  - `model: string`

    The model this rate limit applies to.

  - `object: "project.rate_limit"`

    The object type, which is always `project.rate_limit`

    - `"project.rate_limit"`

  - `batch_1_day_max_input_tokens: optional integer`

    The maximum batch input tokens per day. Only present for relevant models.

  - `max_audio_megabytes_per_1_minute: optional integer`

    The maximum audio megabytes per minute. Only present for relevant models.

  - `max_images_per_1_minute: optional integer`

    The maximum images per minute. Only present for relevant models.

  - `max_requests_per_1_day: optional integer`

    The maximum requests per day. Only present for relevant models.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/rate_limits/rl_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "max_requests_per_1_minute": 500
  }'
```

#### Response example

```json
{
    "object": "project.rate_limit",
    "id": "rl_abc123",
    "model": "gpt-6-luna",
    "max_requests_per_1_minute": 600,
    "max_tokens_per_1_minute": 150000,
    "max_images_per_1_minute": 10
  }
```

## Domain Types

### Project Rate Limit

- `ProjectRateLimit object { id, max_requests_per_1_minute, max_tokens_per_1_minute, 6 more }`

  Represents a project rate limit config.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `max_requests_per_1_minute: integer`

    The maximum requests per minute.

  - `max_tokens_per_1_minute: integer`

    The maximum tokens per minute.

  - `model: string`

    The model this rate limit applies to.

  - `object: "project.rate_limit"`

    The object type, which is always `project.rate_limit`

    - `"project.rate_limit"`

  - `batch_1_day_max_input_tokens: optional integer`

    The maximum batch input tokens per day. Only present for relevant models.

  - `max_audio_megabytes_per_1_minute: optional integer`

    The maximum audio megabytes per minute. Only present for relevant models.

  - `max_images_per_1_minute: optional integer`

    The maximum images per minute. Only present for relevant models.

  - `max_requests_per_1_day: optional integer`

    The maximum requests per day. Only present for relevant models.

# Roles

## Create project role

**post** `/projects/{project_id}/roles`

Creates a custom role for a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `permissions: array of string`

  Permissions to grant to the role.

- `role_name: string`

  Unique name for the role.

- `description: optional string or null`

  Optional description of the role.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_name": "API Project Key Manager",
      "permissions": [
          "api.organization.projects.api_keys.read",
          "api.organization.projects.api_keys.write"
      ],
      "description": "Allows managing API keys for the project"
  }'
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "description": "Allows managing API keys for the project",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false
}
```

## Delete project role

**delete** `/projects/{project_id}/roles/{role_id}`

Deletes a custom role from a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `role_id: string`

  The ID of the role to delete.

### Returns

- `id: string`

  Identifier of the deleted role.

- `deleted: boolean`

  Whether the role was deleted.

- `object: "role.deleted"`

  Always `role.deleted`.

  - `"role.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/projects/proj_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "role.deleted",
    "id": "role_01J1F8PROJ",
    "deleted": true
}
```

## List project roles

**get** `/projects/{project_id}/roles`

Lists the roles configured for a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing roles.

- `limit: optional integer (default: 1000)`

  A limit on the number of roles to return. Defaults to 1000.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of Role`

  Roles returned in the current page.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

- `has_more: boolean`

  Whether more roles are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no additional roles.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/projects/proj_abc123/roles?limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "role",
            "id": "role_01J1F8PROJ",
            "name": "API Project Key Manager",
            "description": "Allows managing API keys for the project",
            "permissions": [
                "api.organization.projects.api_keys.read",
                "api.organization.projects.api_keys.write"
            ],
            "resource_type": "api.project",
            "predefined_role": false
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project role

**get** `/projects/{project_id}/roles/{role_id}`

Retrieves a project role.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `role_id: string`

  The ID of the role to retrieve.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "description": "Allows managing API keys for the project",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false
}
```

## Update project role

**post** `/projects/{project_id}/roles/{role_id}`

Updates an existing project role.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `role_id: string`

  The ID of the role to update.

### Body Parameters

Content type: `application/json`

- `description: optional string or null`

  New description for the role.

- `permissions: optional array of string or null`

  Updated set of permissions for the role.

- `role_name: optional string or null`

  New name for the role.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_name": "API Project Key Manager",
      "permissions": [
          "api.organization.projects.api_keys.read",
          "api.organization.projects.api_keys.write"
      ],
      "description": "Allows managing API keys for the project"
  }'
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "description": "Allows managing API keys for the project",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false
}
```

## Domain Types

### Role Delete Response

- `RoleDeleteResponse object { id, deleted, object }`

  Confirmation payload returned after deleting a role.

  - `id: string`

    Identifier of the deleted role.

  - `deleted: boolean`

    Whether the role was deleted.

  - `object: "role.deleted"`

    Always `role.deleted`.

    - `"role.deleted"`

# Service Accounts

## Create project service account

**post** `/organization/projects/{project_id}/service_accounts`

Creates a new service account in the project. By default, this also returns an unredacted API key for the service account.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `name: string`

  The name of the service account being created.

- `create_service_account_only: optional boolean or null`

  Create the service account without default roles or an API key.

- `expires_in_seconds: optional integer or null`

  Number of seconds until the initial API key expires. If omitted or null, the key does not expire unless the effective organization or project policy requires an expiration. When a policy sets a maximum lifetime, this value must be provided and must not exceed that limit. A non-null value cannot be used when `create_service_account_only` is true.

  `minimum: 1`, `maximum: 31536000`

- `spend_limit: optional object { currency, interval, threshold_amount }  or null`

  The monthly hard spend limit to set on the API key.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

    `minimum: 1`

### Returns

- `id: string`

- `api_key: object { id, created_at, name, 4 more }  or null`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `name: string`

  - `object: "organization.project.service_account.api_key"`

    The object type, which is always `organization.project.service_account.api_key`

    - `"organization.project.service_account.api_key"`

  - `value: string`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

- `created_at: integer`

  `format: unixtime`

- `name: string`

- `object: "organization.project.service_account"`

  - `"organization.project.service_account"`

- `role: "member" or "none"`

  Service accounts created with default project membership have role `member`. Accounts created with `create_service_account_only` have role `none`.

  - `"member"`

  - `"none"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/service_accounts \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Production App"
  }'
```

#### Response example

```json
{
    "object": "organization.project.service_account",
    "id": "svc_acct_abc",
    "name": "Production App",
    "role": "member",
    "created_at": 1711471533,
    "api_key": {
        "object": "organization.project.service_account.api_key",
        "value": "sk-abcdefghijklmnop123",
        "name": "Secret Key",
        "created_at": 1711471533,
        "id": "key_abc"
    }
}
```

## Delete project service account

**delete** `/organization/projects/{project_id}/service_accounts/{service_account_id}`

Deletes a service account from the project.

Returns confirmation of service account deletion, or an error if the project
is archived (archived projects have no service accounts).

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.project.service_account.deleted"`

  - `"organization.project.service_account.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.service_account.deleted",
    "id": "svc_acct_abc",
    "deleted": true
}
```

## List project service accounts

**get** `/organization/projects/{project_id}/service_accounts`

Returns a list of service accounts in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of ProjectServiceAccount`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/service_accounts?after=custom_id&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.service_account",
            "id": "svc_acct_abc",
            "name": "Service Account",
            "role": "owner",
            "created_at": 1711471533
        }
    ],
    "first_id": "svc_acct_abc",
    "last_id": "svc_acct_xyz",
    "has_more": false
}
```

## Retrieve project service account

**get** `/organization/projects/{project_id}/service_accounts/{service_account_id}`

Retrieves a service account in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Returns

- `ProjectServiceAccount object { id, created_at, name, 2 more }`

  Represents an individual service account in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.service_account",
    "id": "svc_acct_abc",
    "name": "Service Account",
    "role": "owner",
    "created_at": 1711471533
}
```

## Update project service account

**post** `/organization/projects/{project_id}/service_accounts/{service_account_id}`

Updates a service account in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Body Parameters

Content type: `application/json`

- `name: optional string`

  The updated service account name.

- `role: optional "member" or "owner"`

  The updated service account role.

  - `"member"`

  - `"owner"`

### Returns

- `ProjectServiceAccount object { id, created_at, name, 2 more }`

  Represents an individual service account in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Updated service account",
      "role": "member"
  }'
```

#### Response example

```json
{
    "object": "organization.project.service_account",
    "id": "svc_acct_abc",
    "name": "Updated service account",
    "role": "member",
    "created_at": 1711471533
}
```

## Domain Types

### Project Service Account

- `ProjectServiceAccount object { id, created_at, name, 2 more }`

  Represents an individual service account in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

### Service Account Create Response

- `ServiceAccountCreateResponse object { id, api_key, created_at, 3 more }`

  - `id: string`

  - `api_key: object { id, created_at, name, 4 more }  or null`

    - `id: string`

    - `created_at: integer`

      `format: unixtime`

    - `name: string`

    - `object: "organization.project.service_account.api_key"`

      The object type, which is always `organization.project.service_account.api_key`

      - `"organization.project.service_account.api_key"`

    - `value: string`

    - `expires_at: optional integer or null`

      The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

      `format: unixtime`

    - `spend_limit: optional ProjectAPIKeySpendLimit or null`

      Represents a hard spend limit configured for a project API key.

      - `currency: "USD" (default: "USD")`

        The currency for the threshold amount. Currently, only `USD` is supported.

        - `"USD"`

      - `enforcement: object { status }`

        The current enforcement state of the hard spend limit.

        - `status: "inactive" or "enforcing"`

          The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

          - `"inactive"`

          - `"enforcing"`

      - `interval: "month" (default: "month")`

        The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

        - `"month"`

      - `threshold_amount: integer`

        The monthly hard spend limit amount, in USD cents.

  - `created_at: integer`

    `format: unixtime`

  - `name: string`

  - `object: "organization.project.service_account"`

    - `"organization.project.service_account"`

  - `role: "member" or "none"`

    Service accounts created with default project membership have role `member`. Accounts created with `create_service_account_only` have role `none`.

    - `"member"`

    - `"none"`

### Service Account Delete Response

- `ServiceAccountDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.project.service_account.deleted"`

    - `"organization.project.service_account.deleted"`

# API Keys

## Create an API key for a service account

**post** `/organization/projects/{project_id}/service_accounts/{service_account_id}/api_keys`

Creates an API key for a service account in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Body Parameters

Content type: `application/json`

- `expires_in_seconds: optional integer or null`

  Number of seconds until the API key expires.

  `minimum: 1`, `maximum: 31536000`

- `name: optional string`

  API key name.

- `scopes: optional array of string`

  API key scopes.

- `spend_limit: optional object { currency, interval, threshold_amount }  or null`

  The monthly hard spend limit for the new API key.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

    `minimum: 1`

### Returns

- `id: string`

  The identifier of the API key.

- `created_at: integer`

  The Unix timestamp (in seconds) when the API key was created.

  `format: unixtime`

- `name: string`

  The name of the API key.

- `object: "organization.project.service_account.api_key" (default: "organization.project.service_account.api_key")`

  The object type, which is always `organization.project.service_account.api_key`

  - `"organization.project.service_account.api_key"`

- `value: string`

  The unredacted API key value.

- `expires_at: optional integer or null`

  The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

  `format: unixtime`

- `spend_limit: optional ProjectAPIKeySpendLimit or null`

  The hard spend limit for this API key, or null if no limit is configured.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: "inactive" or "enforcing"`

      The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

      - `"inactive"`

      - `"enforcing"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc/api_keys \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Production App",
      "scopes": ["api.responses.write"]
  }'
```

#### Response example

```json
{
    "object": "organization.project.service_account.api_key",
    "value": "sk-abcdefghijklmnop123",
    "name": "Production App",
    "created_at": 1711471533,
    "id": "key_abc"
}
```

## Domain Types

### API Key Create Response

- `APIKeyCreateResponse object { id, created_at, name, 4 more }`

  - `id: string`

    The identifier of the API key.

  - `created_at: integer`

    The Unix timestamp (in seconds) when the API key was created.

    `format: unixtime`

  - `name: string`

    The name of the API key.

  - `object: "organization.project.service_account.api_key" (default: "organization.project.service_account.api_key")`

    The object type, which is always `organization.project.service_account.api_key`

    - `"organization.project.service_account.api_key"`

  - `value: string`

    The unredacted API key value.

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    The hard spend limit for this API key, or null if no limit is configured.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

# Service Tier Settings

## Retrieve project service tier settings

**get** `/organization/projects/{project_id}/service_tier_settings`

Retrieve the configured default and enabled service tiers for a project.

### Path Parameters

- `project_id: string`

  The ID of the project

### Returns

- `ProjectServiceTierSettings object { default, enabled_tiers, object }`

  - `default: "standard" or "fast" or "scale"`

    Default tier for requests that omit service_tier or use auto.

    - `"standard"`

    - `"fast"`

    - `"scale"`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "project.service_tier_settings" (default: "project.service_tier_settings")`

    - `"project.service_tier_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/service_tier_settings \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "project.service_tier_settings",
  "default": "standard",
  "enabled_tiers": "all"
}
```

## Update project service tier settings

**post** `/organization/projects/{project_id}/service_tier_settings`

Update the default or enabled service tiers atomically. Supply at least one field. Omitted fields keep their current values.

### Path Parameters

- `project_id: string`

  The ID of the project

### Body Parameters

Content type: `application/json`

- `default: optional "standard" or "fast" or "scale"`

  Default tier for requests that omit service_tier or use auto.

  - `"standard"`

  - `"fast"`

  - `"scale"`

- `enabled_tiers: optional "all" or array of ProjectOptionalServiceTier`

  Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

  - `"all"`

    - `"all"`

  - `array of ProjectOptionalServiceTier`

    - `"flex"`

    - `"fast"`

    - `"ultrafast"`

### Returns

- `ProjectServiceTierSettings object { default, enabled_tiers, object }`

  - `default: "standard" or "fast" or "scale"`

    Default tier for requests that omit service_tier or use auto.

    - `"standard"`

    - `"fast"`

    - `"scale"`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "project.service_tier_settings" (default: "project.service_tier_settings")`

    - `"project.service_tier_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/service_tier_settings \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"default":"standard","enabled_tiers":[]}'
```

#### Response example

```json
{
  "object": "project.service_tier_settings",
  "default": "standard",
  "enabled_tiers": []
}
```

## Domain Types

### Project Optional Service Tier

- `ProjectOptionalServiceTier = "flex" or "fast" or "ultrafast"`

  - `"flex"`

  - `"fast"`

  - `"ultrafast"`

### Project Service Tier Settings

- `ProjectServiceTierSettings object { default, enabled_tiers, object }`

  - `default: "standard" or "fast" or "scale"`

    Default tier for requests that omit service_tier or use auto.

    - `"standard"`

    - `"fast"`

    - `"scale"`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "project.service_tier_settings" (default: "project.service_tier_settings")`

    - `"project.service_tier_settings"`

# Spend Alerts

## Create project spend alert

**post** `/organization/projects/{project_id}/spend_alerts`

Creates a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold.

  - `"month"`

- `notification_channel: object { recipients, type, subject_prefix }`

  Email notification settings for a spend alert.

  - `recipients: array of string`

    Email addresses that receive the spend alert notification.

  - `type: "email"`

    The notification channel type. Currently only `email` is supported.

    - `"email"`

  - `subject_prefix: optional string or null`

    Optional subject prefix for alert emails.

- `threshold_amount: integer`

  The alert threshold amount, in cents.

  `minimum: 0`

### Returns

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 100000,
      "currency": "USD",
      "interval": "month",
      "notification_channel": {
          "type": "email",
          "recipients": ["finance@example.com"],
          "subject_prefix": "OpenAI spend alert"
      }
  }'
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert",
    "threshold_amount": 100000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Delete project spend alert

**delete** `/organization/projects/{project_id}/spend_alerts/{alert_id}`

Deletes a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `alert_id: string`

  The ID of the spend alert to delete.

### Returns

- `ProjectSpendAlertDeleted object { id, deleted, object }`

  Confirmation payload returned after deleting a project spend alert.

  - `id: string`

    The deleted spend alert ID.

  - `deleted: boolean`

    Whether the spend alert was deleted.

  - `object: "project.spend_alert.deleted"`

    Always `project.spend_alert.deleted`.

    - `"project.spend_alert.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert.deleted",
    "deleted": true
}
```

## List project spend alerts

**get** `/organization/projects/{project_id}/spend_alerts`

Lists project spend alerts.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the ID of the last spend alert from the previous response to fetch the next page.

- `before: optional string`

  Cursor for pagination. Provide the ID of the first spend alert from the previous response to fetch the previous page.

- `limit: optional integer`

  A limit on the number of spend alerts to return. Defaults to 20.

  `minimum: 0`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned spend alerts.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of ProjectSpendAlert`

  Spend alerts returned in the current page.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

- `first_id: string or null`

  The ID of the first spend alert in this page.

- `has_more: boolean`

  Whether more spend alerts are available when paginating.

- `last_id: string or null`

  The ID of the last spend alert in this page.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts?limit=20&order=asc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "alert_abc123",
            "object": "project.spend_alert",
            "threshold_amount": 100000,
            "currency": "USD",
            "interval": "month",
            "notification_channel": {
                "type": "email",
                "recipients": ["finance@example.com"],
                "subject_prefix": "OpenAI spend alert"
            }
        }
    ],
    "first_id": "alert_abc123",
    "last_id": "alert_abc123",
    "has_more": false
}
```

## Retrieve project spend alert

**get** `/organization/projects/{project_id}/spend_alerts/{alert_id}`

Retrieves a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `alert_id: string`

  The ID of the spend alert to retrieve.

### Returns

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert",
    "threshold_amount": 150000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Update project spend alert

**post** `/organization/projects/{project_id}/spend_alerts/{alert_id}`

Updates a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `alert_id: string`

  The ID of the spend alert to update.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold.

  - `"month"`

- `notification_channel: object { recipients, type, subject_prefix }`

  Email notification settings for a spend alert.

  - `recipients: array of string`

    Email addresses that receive the spend alert notification.

  - `type: "email"`

    The notification channel type. Currently only `email` is supported.

    - `"email"`

  - `subject_prefix: optional string or null`

    Optional subject prefix for alert emails.

- `threshold_amount: integer`

  The alert threshold amount, in cents.

  `minimum: 0`

### Returns

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 150000,
      "currency": "USD",
      "interval": "month",
      "notification_channel": {
          "type": "email",
          "recipients": ["finance@example.com"],
          "subject_prefix": "OpenAI spend alert"
      }
  }'
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert",
    "threshold_amount": 150000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Domain Types

### Project Spend Alert

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Project Spend Alert Deleted

- `ProjectSpendAlertDeleted object { id, deleted, object }`

  Confirmation payload returned after deleting a project spend alert.

  - `id: string`

    The deleted spend alert ID.

  - `deleted: boolean`

    Whether the spend alert was deleted.

  - `object: "project.spend_alert.deleted"`

    Always `project.spend_alert.deleted`.

    - `"project.spend_alert.deleted"`

# Spend Limit

## Delete project spend limit

**delete** `/organization/projects/{project_id}/spend_limit`

Delete a project's hard spend limit.

### Path Parameters

- `project_id: string`

  The ID of the project whose hard spend limit is being managed.

### Returns

- `ProjectSpendLimitDeleted object { deleted, object }`

  Confirmation payload returned after deleting a project hard spend limit.

  - `deleted: boolean`

    Whether the hard spend limit was deleted.

  - `object: "project.spend_limit.deleted" (default: "project.spend_limit.deleted")`

    The object type, which is always `project.spend_limit.deleted`.

    - `"project.spend_limit.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.spend_limit.deleted",
    "deleted": true
}
```

## Get project spend limit

**get** `/organization/projects/{project_id}/spend_limit`

Get a project's hard spend limit.

### Path Parameters

- `project_id: string`

  The ID of the project whose hard spend limit is being managed.

### Returns

- `ProjectSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the project level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "project.spend_limit" (default: "project.spend_limit")`

    The object type, which is always `project.spend_limit`.

    - `"project.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.spend_limit",
    "threshold_amount": 10000,
    "currency": "USD",
    "interval": "month",
    "enforcement": {
        "status": "enforcing"
    }
}
```

## Update project spend limit

**post** `/organization/projects/{project_id}/spend_limit`

Create or replace a project's hard spend limit.

### Path Parameters

- `project_id: string`

  The ID of the project whose hard spend limit is being managed.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount. Currently, only `USD` is supported.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

  - `"month"`

- `threshold_amount: integer`

  The hard spend limit amount, in cents.

  `minimum: 1`

- `notification_channel: optional object { type, recipients, subject_prefix }  or null`

  Configure email notifications when the spend limit is reached. Leave this out to keep the current settings, or send null to reset to owner-only notifications.

  - `type: "email" (default: "email")`

    - `"email"`

  - `recipients: optional array of string`

    Additional email recipients. Omit to keep them unchanged; send [] to clear them.

  - `subject_prefix: optional string or null`

    Email subject prefix. Omit to keep it unchanged; send null or an empty string to clear it.

### Returns

- `ProjectSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the project level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "project.spend_limit" (default: "project.spend_limit")`

    The object type, which is always `project.spend_limit`.

    - `"project.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 10000,
      "currency": "USD",
      "interval": "month"
  }'
```

#### Response example

```json
{
    "object": "project.spend_limit",
    "threshold_amount": 10000,
    "currency": "USD",
    "interval": "month",
    "enforcement": {
        "status": "enforcing"
    }
}
```

## Domain Types

### Project Spend Limit

- `ProjectSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the project level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "project.spend_limit" (default: "project.spend_limit")`

    The object type, which is always `project.spend_limit`.

    - `"project.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Project Spend Limit Deleted

- `ProjectSpendLimitDeleted object { deleted, object }`

  Confirmation payload returned after deleting a project hard spend limit.

  - `deleted: boolean`

    Whether the hard spend limit was deleted.

  - `object: "project.spend_limit.deleted" (default: "project.spend_limit.deleted")`

    The object type, which is always `project.spend_limit.deleted`.

    - `"project.spend_limit.deleted"`

# Text Watermarking

## Get project text watermarking settings

**get** `/organization/projects/{project_id}/text_watermarking`

Get a project's effective text watermarking model selection. If the project cannot see all selected fine-tuned models, the read fails with HTTP 409 and `error.code` set to `text_watermarking_selection_incomplete`. Restore access to read the full list. The saved selection stays intact. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Path Parameters

- `project_id: string`

### Returns

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/text_watermarking \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "project.text_watermarking",
  "source": "organization_default"
}
```

## Update project text watermarking settings

**post** `/organization/projects/{project_id}/text_watermarking`

Replace a project's text watermarking selection or restore the organization default. The bare model ID covers every `service_tier` except `ultrafast`, including `default`, `flex`, `fast`, and `priority`. For `auto`, the resolved tier determines the selection. To enable both regular and ultrafast requests where supported, send `{"enabled_model_ids": ["gpt-6.2-sol", "gpt-6.2-sol (ultrafast)"]}`. Use the suffix only in watermarking settings. Keep the bare model ID in generation requests. An empty object reads the current settings without changing them. If the project cannot see all selected fine-tuned models, the read fails with HTTP 409 and `error.code` set to `text_watermarking_selection_incomplete`. Restore access to read the full list. The saved selection stays intact. A concurrent write can also return HTTP 409 with a null error code. In that case, read the latest settings and retry. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Path Parameters

- `project_id: string`

### Body Parameters

Content type: `application/json`

- `enabled_model_ids: optional array of string`

  Replace the selected model IDs. An empty list disables watermarking. Accepts at most 100 distinct model IDs; duplicates are ignored.

- `source: optional "organization_default" or "project_override"`

  Use organization_default to restore inheritance without enabled_model_ids. Use project_override with enabled_model_ids to create an override. A model list without source also creates an override.

  - `"organization_default"`

  - `"project_override"`

### Returns

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/text_watermarking \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{}'
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "project.text_watermarking",
  "source": "organization_default"
}
```

## Domain Types

### Project Text Watermarking

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

# Users

## Create project user

**post** `/organization/projects/{project_id}/users`

Adds a user to the project. Users must already be members of the organization to be added to a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `role: string`

  `owner` or `member`

- `email: optional string or null`

  Email of the user to add.

- `user_id: optional string or null`

  The ID of the user.

### Returns

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/users \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "user_id": "user_abc",
      "role": "member"
  }'
```

#### Response example

```json
{
    "object": "organization.project.user",
    "id": "user_abc",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Delete project user

**delete** `/organization/projects/{project_id}/users/{user_id}`

Deletes a user from the project.

Returns confirmation of project user deletion, or an error if the project is
archived (archived projects have no users).

### Path Parameters

- `project_id: string`

  The ID of the project.

- `user_id: string`

  The ID of the user.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.project.user.deleted"`

  - `"organization.project.user.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.user.deleted",
    "id": "user_abc",
    "deleted": true
}
```

## List project users

**get** `/organization/projects/{project_id}/users`

Returns a list of users in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of ProjectUser`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

- `has_more: boolean`

- `object: string`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/users?after=user_abc&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.user",
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "added_at": 1711471533
        }
    ],
    "first_id": "user-abc",
    "last_id": "user-xyz",
    "has_more": false
}
```

## Retrieve project user

**get** `/organization/projects/{project_id}/users/{user_id}`

Retrieves a user in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `user_id: string`

  The ID of the user.

### Returns

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.user",
    "id": "user_abc",
    "name": "First Last",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Modify project user

**post** `/organization/projects/{project_id}/users/{user_id}`

Modifies a user's role in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `user_id: string`

  The ID of the user.

### Body Parameters

Content type: `application/json`

- `role: optional string or null`

  `owner` or `member`

### Returns

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role": "owner"
  }'
```

#### Response example

```json
{
    "object": "organization.project.user",
    "id": "user_abc",
    "name": "First Last",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Domain Types

### Project User

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### User Delete Response

- `UserDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.project.user.deleted"`

    - `"organization.project.user.deleted"`

# Roles

## Assign project role to user

**post** `/projects/{project_id}/users/{user_id}/roles`

Assigns a project role to a user within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `user_id: string`

  The ID of the user that should receive the project role.

### Body Parameters

Content type: `application/json`

- `role_id: string`

  Identifier of the role to assign.

### Returns

- `object: "user.role"`

  Always `user.role`.

  - `"user.role"`

- `role: Role`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

- `user: OrganizationUser`

  Represents an individual `user` within an organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_id": "role_01J1F8PROJ"
  }'
```

#### Response example

```json
{
    "object": "user.role",
    "user": {
        "object": "organization.user",
        "id": "user_abc123",
        "name": "Ada Lovelace",
        "email": "ada@example.com",
        "role": "owner",
        "added_at": 1711470000
    },
    "role": {
        "object": "role",
        "id": "role_01J1F8PROJ",
        "name": "API Project Key Manager",
        "description": "Allows managing API keys for the project",
        "permissions": [
            "api.organization.projects.api_keys.read",
            "api.organization.projects.api_keys.write"
        ],
        "resource_type": "api.project",
        "predefined_role": false
    }
}
```

## Unassign project role from user

**delete** `/projects/{project_id}/users/{user_id}/roles/{role_id}`

Unassigns a project role from a user within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to modify.

- `user_id: string`

  The ID of the user whose project role assignment should be removed.

- `role_id: string`

  The ID of the project role to remove from the user.

### Returns

- `deleted: boolean`

  Whether the assignment was removed.

- `object: string`

  Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Example

```http
curl -X DELETE https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "user.role.deleted",
    "deleted": true
}
```

## List project user role assignments

**get** `/projects/{project_id}/users/{user_id}/roles`

Lists the project roles assigned to a user within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `user_id: string`

  The ID of the user to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing project roles.

- `limit: optional integer`

  A limit on the number of project role assignments to return.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc"`

  Sort order for the returned project roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, assignment_sources, created_at, 9 more }`

  Role assignments returned in the current page.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

- `has_more: boolean`

  Whether additional assignments are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more assignments.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "role_01J1F8PROJ",
            "name": "API Project Key Manager",
            "permissions": [
                "api.organization.projects.api_keys.read",
                "api.organization.projects.api_keys.write"
            ],
            "resource_type": "api.project",
            "predefined_role": false,
            "description": "Allows managing API keys for the project",
            "created_at": 1711471533,
            "updated_at": 1711472599,
            "created_by": "user_abc123",
            "created_by_user_obj": {
                "id": "user_abc123",
                "name": "Ada Lovelace",
                "email": "ada@example.com"
            },
            "metadata": {},
            "assignment_sources": [
                {
                    "principal_id": "user_abc123",
                    "principal_type": "user"
                }
            ]
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project user role

**get** `/projects/{project_id}/users/{user_id}/roles/{role_id}`

Retrieves a project role assigned to a user.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `user_id: string`

  The ID of the user to inspect.

- `role_id: string`

  The ID of the project role to retrieve for the user.

### Returns

- `id: string`

  Identifier for the role.

- `assignment_sources: array of object { principal_id, principal_type }  or null`

  Principals from which the role assignment is inherited, when available.

  - `principal_id: string`

  - `principal_type: string`

- `created_at: integer or null`

  When the role was created.

  `format: unixtime`

- `created_by: string or null`

  Identifier of the actor who created the role.

- `created_by_user_obj: map[unknown] or null`

  User details for the actor that created the role, when available.

- `description: string or null`

  Description of the role.

- `metadata: map[unknown] or null`

  Arbitrary metadata stored on the role.

- `name: string`

  Name of the role.

- `permissions: array of string`

  Permissions associated with the role.

- `predefined_role: boolean`

  Whether the role is predefined by OpenAI.

- `resource_type: string`

  Resource type the role applies to.

- `updated_at: integer or null`

  When the role was last updated.

  `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false,
    "description": "Allows managing API keys for the project",
    "created_at": 1711471533,
    "updated_at": 1711472599,
    "created_by": "user_abc123",
    "created_by_user_obj": null,
    "metadata": {},
    "assignment_sources": null
}
```

## Domain Types

### Role Create Response

- `RoleCreateResponse object { object, role, user }`

  Role assignment linking a user to a role.

  - `object: "user.role"`

    Always `user.role`.

    - `"user.role"`

  - `role: Role`

    Details about a role that can be assigned through the public Roles API.

    - `id: string`

      Identifier for the role.

    - `description: string or null`

      Optional description of the role.

    - `name: string`

      Unique name for the role.

    - `object: "role"`

      Always `role`.

      - `"role"`

    - `permissions: array of string`

      Permissions granted by the role.

    - `predefined_role: boolean`

      Whether the role is predefined and managed by OpenAI.

    - `resource_type: string`

      Resource type the role is bound to (for example `api.organization` or `api.project`).

  - `user: OrganizationUser`

    Represents an individual `user` within an organization.

    - `id: string`

      The identifier, which can be referenced in API endpoints

    - `added_at: integer`

      The Unix timestamp (in seconds) of when the user was added.

      `format: unixtime`

    - `object: "organization.user"`

      The object type, which is always `organization.user`

      - `"organization.user"`

    - `api_key_last_used_at: optional integer or null`

      The Unix timestamp (in seconds) of the user's last API key usage.

      `format: unixtime`

    - `created: optional integer`

      The Unix timestamp (in seconds) of when the user was created.

      `format: unixtime`

    - `developer_persona: optional string or null`

      The developer persona metadata for the user.

    - `email: optional string or null`

      The email address of the user

    - `is_default: optional boolean`

      Whether this is the organization's default user.

    - `is_scale_tier_authorized_purchaser: optional boolean or null`

      Whether the user is an authorized purchaser for Scale Tier.

    - `is_scim_managed: optional boolean`

      Whether the user is managed through SCIM.

    - `is_service_account: optional boolean`

      Whether the user is a service account.

    - `name: optional string or null`

      The name of the user

    - `projects: optional object { data, object }  or null`

      Projects associated with the user, if included.

      - `data: array of object { id, name, role }`

        - `id: optional string or null`

        - `name: optional string or null`

        - `role: optional string or null`

      - `object: "list"`

        - `"list"`

    - `role: optional string or null`

      `owner` or `reader`

    - `technical_level: optional string or null`

      The technical level metadata for the user.

    - `user: optional object { id, object, banned, 5 more }`

      Nested user details.

      - `id: string`

      - `object: "user"`

        - `"user"`

      - `banned: optional boolean or null`

      - `banned_at: optional integer or null`

        `format: unixtime`

      - `email: optional string or null`

      - `enabled: optional boolean or null`

      - `name: optional string or null`

      - `picture: optional string or null`

### Role Delete Response

- `RoleDeleteResponse object { deleted, object }`

  Confirmation payload returned after unassigning a role.

  - `deleted: boolean`

    Whether the assignment was removed.

  - `object: string`

    Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Role List Response

- `RoleListResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

### Role Retrieve Response

- `RoleRetrieveResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`
