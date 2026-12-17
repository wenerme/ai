# Concurrency Rules

# Concurrency Rules

Concurrency limits control how many generation tasks one account can process at the same time. The applicable quota depends on the account plan and configuration. Check the PixVerse API console for the current account limit.

## Concurrency Error

When the account reaches its concurrency limit, the creation endpoint may return:

| Code | Meaning | Recommended action |
| --- | --- | --- |
| `500044` | Concurrency limit reached | Wait for active tasks to reach a terminal state, then retry with exponential backoff and jitter. Reduce client-side parallelism if the error persists. |

## Recommended Request Pattern

Maintain a server-side task queue:

```text
Accept request -> Queue task -> Apply account concurrency limit -> Submit to PixVerse -> Poll status or wait for Webhook -> Release local slot
```

| Practice | Recommendation |
| --- | --- |
| Request tracing | Use a new `Ai-trace-id` for every submitted request. |
| Queue management | Limit concurrent submissions on the client side instead of retrying immediately. |
| Status retrieval | Poll Query Task Status at a moderate interval, or use Webhooks. |
| Retry behavior | Use exponential backoff and jitter for `500044` and temporary service errors. |
| Terminal states | Release the local concurrency slot when the task completes or fails. |

## Long-Running Tasks

- Do not submit duplicate creation requests merely because a task remains in `status=5`.
- Continue querying the original `video_id`, or wait for its Webhook callback.
- Delayed cleanup or refund processing may take time; use the final task state and account ledger as the authoritative record.
- Contact PixVerse Support if tasks remain non-terminal for an unusually long period or if the account requires a higher concurrency quota.

## Notes

- Avoid repeatedly polling the same `video_id` at high frequency.
- Keep the task queue and retry logic on the server side.
- Retain the request `Ai-trace-id`, `video_id`, HTTP status, `ErrCode`, and `ErrMsg` for troubleshooting.
