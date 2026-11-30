## Delete an eval

**delete** `/evals/{eval_id}`

Delete an evaluation.

Deprecated. OpenAI scheduled the shutdown of the Evals API for November 30, 2026.
[Migrate to Promptfoo](/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).

### Path Parameters

- `eval_id: string`

  The ID of the evaluation to delete.

### Returns

- `deleted: boolean`

- `eval_id: string`

- `object: string`

### Example

```http
curl https://api.openai.com/v1/evals/eval_abc123 \
  -X DELETE \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### Response example

```json
{
  "object": "eval.deleted",
  "deleted": true,
  "eval_id": "eval_abc123"
}
```
