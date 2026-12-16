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
