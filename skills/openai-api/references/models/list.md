## List models

**get** `/models`

Lists the models available to your organization.

When pagination is enabled, the response includes `first_id`, `last_id`,
and `has_more`. When pagination is disabled, the full list is returned
with only `object` and `data`, and valid paging parameters are ignored.

### Query Parameters

- `after: optional string`

  Pass the previous page's last_id to continue when has_more is true. Each request uses the current catalog and permissions. If the model is no longer visible, the request returns a 400 error. Omit after to restart from the beginning.

  `minLength: 1`

- `limit: optional integer (default: 10000)`

  Maximum number of models to return. Defaults to 10,000.

  `minimum: 1`, `maximum: 10000`

- `order: optional "asc" or "desc" (default: "desc")`

  Sort by creation time. Use `desc` for newest first (the default) or `asc` for oldest first. Exact ties are ordered by model ID in the same direction. Keep the same order when continuing.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of Model`

  - `id: string`

    The model identifier, which can be referenced in the API endpoints.

  - `created: integer`

    The Unix timestamp (in seconds) when the model was created.

    `format: unixtime`

  - `object: "model"`

    The object type, which is always "model".

    - `"model"`

  - `owned_by: string`

    The organization that owns the model.

  - `shutdown_date: optional string or null`

    The date when the model will shut down, or null if not announced.

    `format: date`

- `first_id: optional string or null`

- `has_more: optional boolean`

- `object: "list"`

  - `"list"`

- `last_id: optional string or null`

### Example

```http
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### Response example

```json
{
  "object": "list",
  "first_id": "gpt-6.3-astra",
  "last_id": "gpt-6.3-astra",
  "has_more": false,
  "data": [
    {
      "id": "gpt-6.3-astra",
      "object": "model",
      "created": 1686935002,
      "owned_by": "openai",
      "shutdown_date": null
    },
    {
      "id": "gpt-6.2-sol",
      "object": "model",
      "created": 1686935002,
      "owned_by": "openai",
      "shutdown_date": null
    },
    {
      "id": "gpt-6-luna",
      "object": "model",
      "created": 1686935002,
      "owned_by": "openai",
      "shutdown_date": null
    }
  ]
}
```
