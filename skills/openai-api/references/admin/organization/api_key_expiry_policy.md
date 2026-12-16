# API Key Expiry Policy

## Retrieve organization API key expiry policy

**get** `/organization/api_key_expiry_policy`

Retrieve the organization's API key expiry policy. A null maximum means the organization does not require expiration. Individual projects can set a stricter limit.

### Returns

- `OrganizationAPIKeyExpiryPolicy object { max_expiry_seconds, object }`

  - `max_expiry_seconds: integer or null`

    When you create a key or update its expiration, the key must expire within this many seconds. If null, this policy does not require expiration. Changing the limit does not change existing expiration dates.

    `minimum: 1`

  - `object: "organization.api_key_expiry_policy" (default: "organization.api_key_expiry_policy")`

    - `"organization.api_key_expiry_policy"`

### Example

```http
curl https://api.openai.com/v1/organization/api_key_expiry_policy \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "organization.api_key_expiry_policy",
  "max_expiry_seconds": 604800
}
```

## Domain Types

### Organization API Key Expiry Policy

- `OrganizationAPIKeyExpiryPolicy object { max_expiry_seconds, object }`

  - `max_expiry_seconds: integer or null`

    When you create a key or update its expiration, the key must expire within this many seconds. If null, this policy does not require expiration. Changing the limit does not change existing expiration dates.

    `minimum: 1`

  - `object: "organization.api_key_expiry_policy" (default: "organization.api_key_expiry_policy")`

    - `"organization.api_key_expiry_policy"`
