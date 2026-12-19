## Test Webhook Endpoint

**post** `/webhook_endpoints/{webhook_endpoint_id}/test`

Sends a sample event to a webhook endpoint for the authenticated project.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint to test.

### Body Parameters

Content type: `application/json`

- `event_type: "health.alert.triggered" or "health.alert.resolved" or "batch.completed" or 28 more`

  The event type to send as a sample delivery.

  - `"health.alert.triggered"`

  - `"health.alert.resolved"`

  - `"batch.completed"`

  - `"batch.failed"`

  - `"batch.expired"`

  - `"batch.cancelled"`

  - `"response.completed"`

  - `"response.failed"`

  - `"response.cancelled"`

  - `"response.incomplete"`

  - `"eval.run.succeeded"`

  - `"eval.run.failed"`

  - `"eval.run.canceled"`

  - `"fine_tuning.job.succeeded"`

  - `"fine_tuning.job.failed"`

  - `"fine_tuning.job.cancelled"`

  - `"realtime.call.incoming"`

  - `"video.completed"`

  - `"video.failed"`

  - `"agent.environment.ready"`

  - `"agent.environment.failed"`

  - `"agent.environment.suspended"`

  - `"agent.environment.expired"`

  - `"agent.fleet.finished"`

  - `"agent.session.created"`

  - `"agent.session.action_required"`

  - `"agent.session.async_action_requested"`

  - `"agent.session.in_progress"`

  - `"agent.session.idle"`

  - `"agent.session.failed"`

  - `"safety.alert.created"`

### Returns

- `WebhookEndpointTestResult object { event_type, object, status_code, 2 more }`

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
curl https://api.openai.com/v1/webhook_endpoints/$WEBHOOK_ENDPOINT_ID/test \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{
          "event_type": "health.alert.triggered"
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
