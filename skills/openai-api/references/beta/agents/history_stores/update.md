## Update a history store

**post** `/agents/history_stores/{store_id}`

Update a history store name or metadata.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Body Parameters

Content type: `application/json`

- `metadata: optional map[string]`

- `name: optional string`

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `HistoryStore object { id, created_at, metadata, name }`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `metadata: map[string] or null`

  - `name: string or null`

    `minLength: 0`

### Example

```http
curl https://api.openai.com/v1/agents/history_stores/$STORE_ID \
    -H 'Content-Type: application/json' \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{}'
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "metadata": {
    "foo": "string"
  },
  "name": "name"
}
```
