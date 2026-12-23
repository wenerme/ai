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
