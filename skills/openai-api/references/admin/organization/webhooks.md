# Webhooks

## Create Organization Webhook Endpoint

**post** `/organization/webhook_endpoints`

Creates a webhook endpoint and returns its signing secret once. If a retry reports that the URL already exists after a lost response, list the endpoints and rotate the matching endpoint's secret.

### Body Parameters

Content type: `application/json`

- `event_types: array of string`

  The event types that trigger deliveries to this endpoint.

  `minItems: 1`

- `name: string`

  A human-readable name for the webhook endpoint.

  `minLength: 1`, `maxLength: 256`

- `url: string`

  The HTTPS URL that receives webhook deliveries.

  `pattern: ^https://[^/\s?#]+`, `maxLength: 2048`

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
curl https://api.openai.com/v1/organization/webhook_endpoints \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Safety warnings",
    "url": "https://example.com/openai/webhooks",
    "event_types": [
      "safety.warning_issued"
    ]
  }'
```

#### Response example

```json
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
  "updated_at": null,
  "signing_secret": "whsec_example_abcd"
}
```

## Delete Organization Webhook Endpoint

**delete** `/organization/webhook_endpoints/{webhook_endpoint_id}`

Deletes a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Returns

- `OrganizationWebhookDeletion object { id, deleted, object }`

  Confirmation that the organization webhook endpoint was deleted.

  - `id: string`

    The ID of the deleted webhook endpoint.

  - `deleted: true (default: true)`

    Always true after deletion.

    - `true`

  - `object: "webhook_endpoint.deleted" (default: "webhook_endpoint.deleted")`

    The object type, which is always webhook_endpoint.deleted.

    - `"webhook_endpoint.deleted"`

### Example

```http
curl -X DELETE "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint.deleted",
  "deleted": true
}
```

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

## Retrieve Organization Webhook Endpoint

**get** `/organization/webhook_endpoints/{webhook_endpoint_id}`

Retrieves a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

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
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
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
```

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

## Test Organization Webhook Endpoint

**post** `/organization/webhook_endpoints/{webhook_endpoint_id}/test`

Sends a sample event to a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Body Parameters

Content type: `application/json`

- `event_type: string`

  The event type to send as a sample delivery.

  `minLength: 1`

### Returns

- `OrganizationWebhookTestResult object { event_type, object, status_code, 2 more }`

  The destination response for an organization webhook test delivery.

  - `event_type: string`

    The event type sent in the test.

  - `object: "webhook_endpoint.test" (default: "webhook_endpoint.test")`

    The object type, which is always webhook_endpoint.test.

    - `"webhook_endpoint.test"`

  - `status_code: integer`

    The HTTP status code returned by the endpoint.

  - `success: true (default: true)`

    Whether the test request completed. Always true for returned results; use status_code to determine the endpoint response.

    - `true`

  - `webhook_endpoint_id: string`

    The ID of the webhook endpoint that received the test.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID/test" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"event_type": "safety.warning_issued"}'
```

#### Response example

```json
{
  "object": "webhook_endpoint.test",
  "webhook_endpoint_id": "whe_123",
  "event_type": "safety.warning_issued",
  "status_code": 204,
  "success": true
}
```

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

## Domain Types

### Organization Webhook Deletion

- `OrganizationWebhookDeletion object { id, deleted, object }`

  Confirmation that the organization webhook endpoint was deleted.

  - `id: string`

    The ID of the deleted webhook endpoint.

  - `deleted: true (default: true)`

    Always true after deletion.

    - `true`

  - `object: "webhook_endpoint.deleted" (default: "webhook_endpoint.deleted")`

    The object type, which is always webhook_endpoint.deleted.

    - `"webhook_endpoint.deleted"`

### Organization Webhook Endpoint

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

### Organization Webhook Endpoint With Secret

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

### Organization Webhook Event Type List

- `OrganizationWebhookEventTypeList object { data, object }`

  Webhook event types available to the authenticated organization.

  - `data: array of string`

    The webhook event types available to the authenticated organization.

  - `object: "list" (default: "list")`

    The object type, which is always list.

    - `"list"`

### Organization Webhook Test Result

- `OrganizationWebhookTestResult object { event_type, object, status_code, 2 more }`

  The destination response for an organization webhook test delivery.

  - `event_type: string`

    The event type sent in the test.

  - `object: "webhook_endpoint.test" (default: "webhook_endpoint.test")`

    The object type, which is always webhook_endpoint.test.

    - `"webhook_endpoint.test"`

  - `status_code: integer`

    The HTTP status code returned by the endpoint.

  - `success: true (default: true)`

    Whether the test request completed. Always true for returned results; use status_code to determine the endpoint response.

    - `true`

  - `webhook_endpoint_id: string`

    The ID of the webhook endpoint that received the test.

# Event Types

## List Organization Webhook Event Types

**get** `/organization/webhook_event_types`

Returns webhook event types visible to the authenticated organization.

### Returns

- `OrganizationWebhookEventTypeList object { data, object }`

  Webhook event types available to the authenticated organization.

  - `data: array of string`

    The webhook event types available to the authenticated organization.

  - `object: "list" (default: "list")`

    The object type, which is always list.

    - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/webhook_event_types \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    "safety.warning_issued",
    "safety.deactivation_issued"
  ]
}
```
