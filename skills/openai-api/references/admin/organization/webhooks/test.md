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
curl https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID/test \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "event_type": "x"
        }'
```

#### 200 — Example

```json
{
  "event_type": "event_type",
  "object": "webhook_endpoint.test",
  "status_code": 0,
  "success": true,
  "webhook_endpoint_id": "webhook_endpoint_id"
}
```
