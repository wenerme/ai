## Create checkpoint permissions

**post** `/fine_tuning/checkpoints/{fine_tuned_model_checkpoint}/permissions`

This operation shut down for self-serve fine-tuning on December 15, 2026.
Existing fine-tuned models can serve requests until their base model shuts down.
See the [fine-tuning deprecation notice](/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).

**NOTE:** Calling this endpoint requires an [admin API key](/api/reference/resources/admin/subresources/organization/subresources/admin_api_keys).

This enables organization owners to share fine-tuned models with other projects in their organization.

### Path Parameters

- `fine_tuned_model_checkpoint: string`

  The ID of the fine-tuned model checkpoint to create a permission for.

### Body Parameters

Content type: `application/json`

- `project_ids: array of string`

  The project identifiers to grant access to.

### Returns

- `data: array of object { id, created_at, object, project_id }`

  - `id: string`

    The permission identifier, which can be referenced in the API endpoints.

  - `created_at: integer`

    The Unix timestamp (in seconds) for when the permission was created.

    `format: unixtime`

  - `object: "checkpoint.permission"`

    The object type, which is always "checkpoint.permission".

    - `"checkpoint.permission"`

  - `project_id: string`

    The project identifier that the permission is for.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`
