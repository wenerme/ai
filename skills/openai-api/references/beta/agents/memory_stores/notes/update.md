## Update a memory note

**post** `/agents/memory_stores/{store_id}/notes/{note_id}`

Update a memory note.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

- `note_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Body Parameters

Content type: `application/json`

- `content: string`

  `minLength: 0`, `maxLength: 1048576`

- `expected_revision: integer`

  `format: int64`, `minimum: 0`

### Returns

- `MemoryNote object { id, content, created_at, 3 more }`

  - `id: string`

    `minLength: 0`

  - `content: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `path: string`

    `minLength: 0`

  - `revision: integer`

    `format: int64`, `minimum: 0`

  - `updated_at: integer`

    `format: int64`

### Example

```http
curl https://api.openai.com/v1/agents/memory_stores/$STORE_ID/notes/$NOTE_ID \
    -H 'Content-Type: application/json' \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{
          "content": "content",
          "expected_revision": 0
        }'
```

#### 200 — Example

```json
{
  "id": "id",
  "content": "content",
  "created_at": 0,
  "path": "path",
  "revision": 0,
  "updated_at": 0
}
```
