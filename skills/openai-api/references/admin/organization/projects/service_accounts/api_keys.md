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
