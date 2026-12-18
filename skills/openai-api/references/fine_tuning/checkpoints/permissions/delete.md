## Delete checkpoint permission

**delete** `/fine_tuning/checkpoints/{fine_tuned_model_checkpoint}/permissions/{permission_id}`

This operation shut down for self-serve fine-tuning on December 15, 2026.
Existing fine-tuned models can serve requests until their base model shuts down.
See the [fine-tuning deprecation notice](/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).

**NOTE:** This endpoint requires an [admin API key](/api/reference/resources/admin/subresources/organization/subresources/admin_api_keys).

Organization owners can use this endpoint to delete a permission for a fine-tuned model checkpoint.

### Path Parameters

- `fine_tuned_model_checkpoint: string`

  The ID of the fine-tuned model checkpoint to delete a permission for.

- `permission_id: string`

  The ID of the fine-tuned model checkpoint permission to delete.

### Returns

- `id: string`

  The ID of the fine-tuned model checkpoint permission that was deleted.

- `deleted: boolean`

  Whether the fine-tuned model checkpoint permission was successfully deleted.

- `object: "checkpoint.permission"`

  The object type, which is always "checkpoint.permission".

  - `"checkpoint.permission"`
