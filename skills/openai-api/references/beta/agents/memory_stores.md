# Memory Stores

## Create a memory store

**post** `/agents/memory_stores`

Create a memory store.

### Body Parameters

Content type: `application/json`

- `metadata: optional map[string]`

- `name: optional string`

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `MemoryStore object { id, created_at, metadata, name }`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `metadata: map[string] or null`

  - `name: string or null`

    `minLength: 0`

### Example

```http
curl https://api.openai.com/v1/agents/memory_stores \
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

## List memory stores

**get** `/agents/memory_stores`

List memory stores.

### Query Parameters

- `limit: optional integer or null (default: 20)`

  `format: int64`, `minimum: 1`, `maximum: 100`

- `page: optional string or null`

  Pass the next cursor from the previous page, even if that page was empty.

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `data: array of MemoryStore`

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
curl https://api.openai.com/v1/agents/memory_stores \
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

## Retrieve a memory store

**get** `/agents/memory_stores/{store_id}`

Retrieve a memory store.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `MemoryStore object { id, created_at, metadata, name }`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `metadata: map[string] or null`

  - `name: string or null`

    `minLength: 0`

### Example

```http
curl https://api.openai.com/v1/agents/memory_stores/$STORE_ID \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY"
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

## Update a memory store

**post** `/agents/memory_stores/{store_id}`

Update a memory store.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Body Parameters

Content type: `application/json`

- `metadata: optional map[string]`

- `name: optional string`

  `minLength: 0`, `maxLength: 1048576`

### Returns

- `MemoryStore object { id, created_at, metadata, name }`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `metadata: map[string] or null`

  - `name: string or null`

    `minLength: 0`

### Example

```http
curl https://api.openai.com/v1/agents/memory_stores/$STORE_ID \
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

## Domain Types

### Memory Store

- `MemoryStore object { id, created_at, metadata, name }`

  - `id: string`

    `minLength: 0`

  - `created_at: integer`

    `format: int64`

  - `metadata: map[string] or null`

  - `name: string or null`

    `minLength: 0`

# Notes

## Create a memory note

**post** `/agents/memory_stores/{store_id}/notes`

Create a memory note.

### Path Parameters

- `store_id: string`

  `minLength: 0`, `maxLength: 1048576`

### Body Parameters

Content type: `application/json`

- `content: string`

  `minLength: 0`, `maxLength: 1048576`

- `path: string`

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
curl https://api.openai.com/v1/agents/memory_stores/$STORE_ID/notes \
    -H 'Content-Type: application/json' \
    -H 'OpenAI-Beta: agents=v1' \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{
          "content": "content",
          "path": "path"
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

## Domain Types

### Memory Note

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

### Memory Note Deleted

- `MemoryNoteDeleted object { id, deleted }`

  - `id: string`

    `minLength: 0`

  - `deleted: boolean`

### Memory Note Metadata

- `MemoryNoteMetadata object { id, created_at, path, 2 more }`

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
