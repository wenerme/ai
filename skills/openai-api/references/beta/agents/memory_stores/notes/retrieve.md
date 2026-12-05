## Retrieve a memory note

**get** `/agents/memory_stores/{store_id}/notes/{note_id}`

Retrieve a memory note.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

- `note_id: string`

  `minLength: 0`, `maxLength: 1048576`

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
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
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
