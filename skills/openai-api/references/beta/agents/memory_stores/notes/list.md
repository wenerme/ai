## List memory notes

**get** `/agents/memory_stores/{store_id}/notes`

List memory notes.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `after: optional string or null`

  `minLength: 0`, `maxLength: 1048576`

- `limit: optional integer or null (default: 20)`

  `format: int64`, `minimum: 1`, `maximum: 100`

### Returns

- `data: array of MemoryNoteMetadata`

  The resources returned in this page, in the requested sort order.

  `minItems: 0`, `maxItems: 2000`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `path: string`

    `minLength: 0`

  - `revision: integer`

    `format: int64`, `minimum: 0`

  - `updated_at: integer`

    `format: int64`

- `first_id: string or null`

  The ID of the first resource in `data`, or `null` if the page is empty.

  `minLength: 0`

- `has_more: boolean`

  Whether there are more resources to retrieve after this page.

- `last_id: string or null`

  The ID of the last resource in `data`, or `null` if the page is empty. Pass this as `after` with the same order and filters.

  `minLength: 0`

- `object: "list" (default: "list")`

  The object type, which is always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/agents/memory_stores/$STORE_ID/notes \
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
      "path": "path",
      "revision": 0,
      "updated_at": 0
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```
