# Checkpoints

## List fine-tuning checkpoints

**get** `/fine_tuning/jobs/{fine_tuning_job_id}/checkpoints`

This operation shut down for self-serve fine-tuning on December 15, 2026.
Existing fine-tuned models can serve requests until their base model shuts down.
See the [fine-tuning deprecation notice](/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).

List checkpoints for a fine-tuning job.

### Path Parameters

- `fine_tuning_job_id: string`

  The ID of the fine-tuning job to get checkpoints for.

### Query Parameters

- `after: optional string`

  Identifier for the last checkpoint ID from the previous pagination request.

- `limit: optional integer (default: 10)`

  Number of checkpoints to retrieve.

### Returns

- `data: array of FineTuningJobCheckpoint`

  - `id: string`

    The checkpoint identifier, which can be referenced in the API endpoints.

  - `created_at: integer`

    The Unix timestamp (in seconds) for when the checkpoint was created.

    `format: unixtime`

  - `fine_tuned_model_checkpoint: string`

    The name of the fine-tuned checkpoint model that is created.

  - `fine_tuning_job_id: string`

    The name of the fine-tuning job that this checkpoint was created from.

  - `metrics: object { full_valid_loss, full_valid_mean_token_accuracy, step, 4 more }`

    Metrics at the step number during the fine-tuning job.

    - `full_valid_loss: optional number`

    - `full_valid_mean_token_accuracy: optional number`

    - `step: optional number`

    - `train_loss: optional number`

    - `train_mean_token_accuracy: optional number`

    - `valid_loss: optional number`

    - `valid_mean_token_accuracy: optional number`

  - `object: "fine_tuning.job.checkpoint"`

    The object type, which is always "fine_tuning.job.checkpoint".

    - `"fine_tuning.job.checkpoint"`

  - `step_number: integer`

    The step number that the checkpoint was created at.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

## Domain Types

### Fine Tuning Job Checkpoint

- `FineTuningJobCheckpoint object { id, created_at, fine_tuned_model_checkpoint, 4 more }`

  The `fine_tuning.job.checkpoint` object represents a model checkpoint for a fine-tuning job that is ready to use.

  - `id: string`

    The checkpoint identifier, which can be referenced in the API endpoints.

  - `created_at: integer`

    The Unix timestamp (in seconds) for when the checkpoint was created.

    `format: unixtime`

  - `fine_tuned_model_checkpoint: string`

    The name of the fine-tuned checkpoint model that is created.

  - `fine_tuning_job_id: string`

    The name of the fine-tuning job that this checkpoint was created from.

  - `metrics: object { full_valid_loss, full_valid_mean_token_accuracy, step, 4 more }`

    Metrics at the step number during the fine-tuning job.

    - `full_valid_loss: optional number`

    - `full_valid_mean_token_accuracy: optional number`

    - `step: optional number`

    - `train_loss: optional number`

    - `train_mean_token_accuracy: optional number`

    - `valid_loss: optional number`

    - `valid_mean_token_accuracy: optional number`

  - `object: "fine_tuning.job.checkpoint"`

    The object type, which is always "fine_tuning.job.checkpoint".

    - `"fine_tuning.job.checkpoint"`

  - `step_number: integer`

    The step number that the checkpoint was created at.
