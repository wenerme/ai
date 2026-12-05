## Delete a history store

**delete** `/agents/history_stores/{store_id}`

Delete a history store without deleting its source sessions.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `HistoryStoreDeleted object { id, deleted }`

  - `id: string`

    `minLength: 0`

  - `deleted: boolean`

### Example

```http
curl https://api.openai.com/v1/agents/history_stores/$STORE_ID \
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
