## Retrieve organization API key settings

**get** `/organization/api_key_settings`

Retrieve the organization policy for creating new project-attached keys.

### Returns

- `OrganizationAPIKeySettings object { creation, object }`

  - `creation: object { service_account_keys, user_owned_project_keys }  or null`

    Null when governance is unavailable.

    - `service_account_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

    - `user_owned_project_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

  - `object: "organization.api_key_settings" (default: "organization.api_key_settings")`

    - `"organization.api_key_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/api_key_settings \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "creation": {
    "service_account_keys": {
      "allowed": true
    },
    "user_owned_project_keys": {
      "allowed": true
    }
  },
  "object": "organization.api_key_settings"
}
```
