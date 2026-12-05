## Delete a memory note

**delete** `/agents/memory_stores/{store_id}/notes/{note_id}`

Delete a memory note.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

- `note_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Query Parameters

- `expected_revision: integer`

  `format: int64`, `minimum: 0`

### Returns

- `MemoryNoteDeleted object { id, deleted }`

  - `id: string`

    `minLength: 0`

  - `deleted: boolean`

### Example

```http
curl "https://api.openai.com/v1/agents/memory_stores/$STORE_ID/notes/$NOTE_ID?expected_revision=0" \
    -X DELETE \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "deleted": true
}
```
