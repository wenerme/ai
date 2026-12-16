## List Organization Webhook Endpoints

**get** `/organization/webhook_endpoints`

Returns webhook endpoints for the authenticated organization in creation order.

### Query Parameters

- `after: optional string or null`

  ID of the last webhook endpoint from the previous page.

- `limit: optional integer`

  Maximum number of webhook endpoints to return. Defaults to 20.

  `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc"`

  Creation order, with ID as the tie-breaker.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of OrganizationWebhookEndpoint`

  The webhook endpoints in this page.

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

- `first_id: string or null`

  The ID of the first endpoint in this page.

- `has_more: boolean`

  Whether more webhook endpoints are available.

- `last_id: string or null`

  The ID of the last endpoint in this page.

- `object: "list" (default: "list")`

  The object type, which is always list.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/webhook_endpoints \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "id": "whe_123",
      "object": "webhook_endpoint",
      "created_at": 1797379200,
      "name": "Safety warnings",
      "url": "https://example.com/openai/webhooks",
      "event_types": [
        "safety.warning_issued"
      ],
      "signing_secret_hint": "whsec_...abcd",
      "updated_at": null
    }
  ],
  "first_id": "whe_123",
  "last_id": "whe_123",
  "has_more": false
}
```
