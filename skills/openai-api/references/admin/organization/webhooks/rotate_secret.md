## Rotate Organization Webhook Endpoint Signing Secret

**post** `/organization/webhook_endpoints/{webhook_endpoint_id}/rotate_secret`

Rotates the signing secret for a webhook endpoint in the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Body Parameters

Content type: `application/json`

- `keep_old_secret_active_for_24_hours: optional boolean`

  Whether to keep the previous signing secret valid for 24 hours after rotation. Defaults to true for workspace safety alerts and false for other organization webhooks. Set to false to invalidate the previous secret immediately.

### Returns

- `OrganizationWebhookEndpointWithSecret object { id, created_at, event_types, 6 more }`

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

  - `signing_secret: string`

    The endpoint's signing secret. This is returned only when the endpoint is created or the secret is rotated.

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID/rotate_secret" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keep_old_secret_active_for_24_hours": true}'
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
  "signing_secret_hint": "whsec_...wxyz",
  "updated_at": 1797380100,
  "signing_secret": "whsec_example_wxyz"
}
```
