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
curl https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID \
    -X DELETE \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "deleted": true,
  "object": "webhook_endpoint.deleted"
}
```
