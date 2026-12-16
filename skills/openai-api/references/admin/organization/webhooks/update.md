## Update Organization Webhook Endpoint

**post** `/organization/webhook_endpoints/{webhook_endpoint_id}`

Updates a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Body Parameters

Content type: `application/json`

- `event_types: optional array of string`

  The complete set of event types that should trigger deliveries.

  `minItems: 1`

- `name: optional string`

  A new human-readable name for the webhook endpoint.

  `minLength: 1`, `maxLength: 256`

- `url: optional string`

  A new HTTPS URL that receives webhook deliveries.

  `pattern: ^https://[^/\s?#]+`, `maxLength: 2048`

### Returns

- `OrganizationWebhookEndpoint object { id, created_at, event_types, 5 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Operations warnings"}'
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint",
  "created_at": 1797379200,
  "name": "Operations warnings",
  "url": "https://example.com/openai/webhooks",
  "event_types": [
    "safety.warning_issued"
  ],
  "signing_secret_hint": "whsec_...abcd",
  "updated_at": 1797379800
}
```
