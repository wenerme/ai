# Errors, Retries and Timeouts

> How to handle temporary errors, dropped connections and long-running tasks: what to retry while polling, why the submit request must not be retried automatically, and how to check History before resubmitting.

Source: https://wavespeed.ai/docs/errors-retries-timeouts

Temporary errors such as `429`, `500`, `502`, `503` and `504`, or a dropped connection, can occur on any request. When polling `GET /api/v3/predictions/{id}/result`, retry these with exponential backoff (honor `Retry-After`) and keep polling until the task reaches a terminal status (`completed`, `failed`, `cancelled`, `timeout` or `deleted`). Tasks can run for a long time, so do not give up just because your own clock ran out.

Do not automatically retry the submit `POST`. If the connection drops or you get a `5xx` and you did not receive a task id, the task may still have been created and billed. Before submitting again, check your recent predictions for a matching task. Only resubmit if none exists. If you have a task id, keep polling it instead of resubmitting.

A client-side timeout does not mean the task failed or was cancelled.

## Polling the result

| Situation | What to do |
| --- | --- |
| `completed` | Read `outputs`. |
| `failed`, `cancelled`, `timeout`, `deleted` | Stop and report the error, including the task id. |
| `created`, `processing` or any other status | Keep polling. |
| `429`, `500`, `502`, `503`, `504` or a network error | Wait with exponential backoff (use `Retry-After` when present), then poll again. |
| Other `4xx` (for example `401` or `404`) | Stop and fix the request; retrying will not help. |

Put a timeout on each HTTP request (for example 30 to 60 seconds) so a stalled connection does not hang your program. That timeout bounds one request, not the task. Do not set an overall deadline on polling unless you accept that the task may still finish after you stop watching. If you stop polling yourself, keep the task id so you can check the result later.

## Submitting a task

The submit request is sent once. If it fails before you receive a task id:

1. Open [History](https://wavespeed.ai/history), or list recent predictions with [`POST /api/v3/predictions`](https://wavespeed.ai/docs/predictions-api.md) (filter by `model_uuid` and `start_time`).
2. If a matching task exists, use its id and poll it.
3. Only if none exists, submit again.

If a response contains a task id, keep polling that id instead of resubmitting.

For long-running work you can also receive the result by [webhook](how-to-use-webhooks.md) instead of polling.

## Related Pages

- [Submit Task](submit-task.md)
- [Get Result](get-result.md)
- [Error Codes](https://wavespeed.ai/docs/error-codes.md)
- [Troubleshooting Guide](https://wavespeed.ai/docs/troubleshooting-guide.md)
