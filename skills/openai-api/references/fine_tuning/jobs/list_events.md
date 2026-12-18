## List fine-tuning events

**get** `/fine_tuning/jobs/{fine_tuning_job_id}/events`

This operation shut down for self-serve fine-tuning on December 15, 2026.
Existing fine-tuned models can serve requests until their base model shuts down.
See the [fine-tuning deprecation notice](/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).

Get status updates for a fine-tuning job.

### Path Parameters

- `fine_tuning_job_id: string`

  The ID of the fine-tuning job to get events for.

### Query Parameters

- `after: optional string`

  Identifier for the last event from the previous pagination request.

- `limit: optional integer (default: 20)`

  Number of events to retrieve.

### Returns

- `data: array of FineTuningJobEvent`

  - `id: string`

    The object identifier.

  - `created_at: integer`

    The Unix timestamp (in seconds) for when the fine-tuning job was created.

    `format: unixtime`

  - `level: "info" or "warn" or "error"`

    The log level of the event.

    - `"info"`

    - `"warn"`

    - `"error"`

  - `message: string`

    The message of the event.

  - `object: "fine_tuning.job.event"`

    The object type, which is always "fine_tuning.job.event".

    - `"fine_tuning.job.event"`

  - `data: optional unknown or null`

    The data associated with the event.

  - `type: optional "message" or "metrics"`

    The type of event.

    - `"message"`

    - `"metrics"`

- `has_more: boolean`

- `object: "list"`

  - `"list"`
