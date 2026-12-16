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

#### 200 — Example

```json
{
  "data": [
    "string"
  ],
  "object": "list"
}
```
