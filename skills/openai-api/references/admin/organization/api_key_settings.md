# API Key Settings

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

## Update organization API key settings

**post** `/organization/api_key_settings`

Update which project-attached keys can be created. Requires organization.read and organization.write. Omitted key types retain their current policy.

### Body Parameters

Content type: `application/json`

- `creation: APIKeyCreationUpdate`

  - `service_account_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

  - `user_owned_project_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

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
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "creation": {
            "user_owned_project_keys": {
              "allowed": true
            }
          }
        }'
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

## Domain Types

### API Key Creation Update

- `APIKeyCreationUpdate object { service_account_keys, user_owned_project_keys }`

  - `service_account_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

  - `user_owned_project_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

### Organization API Key Settings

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
