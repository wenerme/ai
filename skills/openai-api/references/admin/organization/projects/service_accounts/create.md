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
