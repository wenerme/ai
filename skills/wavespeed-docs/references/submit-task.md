# How to Submit Task

> Submit a generation task to any WaveSpeedAI model via the REST API: endpoint, headers, request body, webhooks, response fields and a Python example.

Source: https://wavespeed.ai/docs/submit-task

Submit generation tasks to WaveSpeedAI models via API.

## Endpoint

```
POST https://api.wavespeed.ai/api/v3/{model_id}
```

Replace `{model_id}` with the complete model ID shown on its model page, such as `wavespeed-ai/z-image/turbo` or `minimax/speech-2.6-hd`.

## Request Format

```bash
curl --fail-with-body --connect-timeout 10 --max-time 60 \
--request POST 'https://api.wavespeed.ai/api/v3/wavespeed-ai/z-image/turbo' \
--header "Authorization: Bearer $WAVESPEED_API_KEY" \
--header 'Content-Type: application/json' \
--data '{
    "prompt": "A cat wearing a space suit",
    "size": "1024*1024"
}'
```

## Headers

| Header | Required | Description |
|--------|----------|-------------|
| `Authorization` | Yes | `Bearer ${WAVESPEED_API_KEY}` |
| `Content-Type` | Yes | `application/json` |

## Request Body

The request body varies by model. Common parameters:

| Parameter | Type | Description |
|-----------|------|-------------|
| `prompt` | string | Text description |
| `size` | string | Output dimensions, when supported |
| `seed` | integer | Random seed |

Check the model's documentation for specific parameters.

### Global Request Options

These options work with every model and are not listed on model pages. Neither can be combined with a webhook.

| Parameter | Type | Description |
|-----------|------|-------------|
| `enable_sync_mode` | boolean | Wait up to the sync wait window for the result in the same HTTP response; a still-processing result returns a prediction ID to poll. See [Sync Mode](https://wavespeed.ai/docs/sync-mode.md) before using it in production. |
| `enable_base64_output` | boolean | Return each URL output as naked base64; other outputs are unchanged. See [Base64 Output](https://wavespeed.ai/docs/base64-output.md). |

## Response

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "pred_abc123",
    "model": "wavespeed-ai/z-image/turbo",
    "status": "created",
    "urls": {
      "get": "https://api.wavespeed.ai/api/v3/predictions/pred_abc123/result"
    },
    "created_at": "2024-01-01T12:00:00.000Z"
  }
}
```

## Response Fields

| Field | Description |
|-------|-------------|
| `data.id` | Task ID for polling |
| `data.status` | Initial status (`created`) |

## With Webhook

Receive notification when complete:

```bash
curl --fail-with-body --connect-timeout 10 --max-time 60 \
--request POST 'https://api.wavespeed.ai/api/v3/wavespeed-ai/z-image/turbo?standard_webhook=https%3A%2F%2Fyour-server.com%2Fwebhook' \
--header "Authorization: Bearer $WAVESPEED_API_KEY" \
--header 'Content-Type: application/json' \
--data-raw '{
    "prompt": "A cat in space",
    "size": "1024*1024"
}'
```

## Python Example

```python
import os
import requests

api_key = os.environ["WAVESPEED_API_KEY"]

response = requests.post(
    "https://api.wavespeed.ai/api/v3/wavespeed-ai/z-image/turbo",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    },
    json={
        "prompt": "A cat wearing a space suit",
        "size": "1024*1024"
    },
    timeout=(10, 60),
)
response.raise_for_status()
body = response.json()
if body.get("code") != 200:
    raise RuntimeError(body.get("message", "Task submission failed"))
task = body["data"]
task_id = task["id"]
print(f"Task submitted: {task_id}")
```

## Error Responses

| Code | Description |
|------|-------------|
| 400 | Invalid parameters |
| 401 | Invalid API key |
| 403 | Account issue, or the request's IP address is not on the API key's allowlist |
| 429 | Rate limit exceeded |
| 500 | Server error |

## Do not retry automatically

Send the submit request once. If the connection drops or you get a `5xx` response and you did not receive a task id, the task may still have been created and billed. Check [History](https://wavespeed.ai/history) (or [Predictions API](https://wavespeed.ai/docs/predictions-api.md)) for a matching task before submitting again, and only resubmit if none exists. If you have a task id, poll it instead. See [Errors, Retries and Timeouts](errors-retries-timeouts.md).

## Next Steps

After submitting, use [How to Get Result](get-result.md) to retrieve your output.
