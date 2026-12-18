## Delete eval run

**delete** `/evals/{eval_id}/runs/{run_id}`

Delete an eval run.

The Evals API shut down on November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to delete the run from.

- `run_id: string`

  The ID of the run to delete.

### Returns

- `deleted: optional boolean`

- `object: optional string`

- `run_id: optional string`
