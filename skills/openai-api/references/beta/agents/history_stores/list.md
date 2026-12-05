## List history stores

**get** `/agents/history_stores`

List history stores.

### Query Parameters

- `limit: optional integer or null (default: 20)`

  `format: int64`, `minimum: 1`, `maximum: 100`

- `page: optional string or null`

  Pass the next cursor from the previous page, even if that page was empty.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `data: array of HistoryStore`

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `metadata: map[string] or null`

  - `name: string or null`

    `minLength: 0`

- `has_more: boolean`

  More candidates remain to check. A page can contain fewer than limit results or be empty.

- `next: string or null`

  Pass this cursor as page to continue scanning. Null means the scan is complete.

  `minLength: 0`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl https://api.openai.com/v1/agents/history_stores \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "created_at": 0,
      "metadata": {
        "foo": "string"
      },
      "name": "name"
    }
  ],
  "has_more": true,
  "next": "next",
  "object": "page"
}
```
