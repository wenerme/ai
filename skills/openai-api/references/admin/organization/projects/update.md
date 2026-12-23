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
