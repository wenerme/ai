## Update organization

**post** `/organization`

Update the organization bound to the Admin API key. Requires organization.write.

### Body Parameters

Content type: `application/json`

- `description: optional string`

  Organization description. Send an empty string to clear it.

- `title: optional string`

  Organization display name, with at least one non-whitespace character.

  `pattern: ^\s*\S`, `minLength: 1`, `maxLength: 96`

### Returns

- `OrganizationProfile object { id, created_at, description, 4 more }`

  - `id: string`

    The public organization ID.

  - `created_at: integer`

    `format: unixtime`

  - `description: string or null`

  - `name: string or null`

    The organization slug.

  - `object: "organization" (default: "organization")`

    - `"organization"`

  - `personal: boolean`

  - `title: string or null`

    The organization display name.

### Example

```http
curl https://api.openai.com/v1/organization \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "title": "x"
        }'
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "description": "description",
  "name": "name",
  "object": "organization",
  "personal": true,
  "title": "title"
}
```
