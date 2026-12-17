# How to Check Usage

> Retrieve usage statistics for your account, including per-model breakdown, daily usage, and summary totals.

Source: https://wavespeed.ai/docs/check-usage

Retrieve usage statistics for your account, including per-model breakdown, daily usage, and summary totals.

> **Note:** Usage is counted per UTC calendar date. `start_time` and `end_time` select whole UTC dates, both included: a range from 10:00 to 11:00 returns that entire day. A request may cover at most 31 dates. Without either bound the response covers yesterday and today (UTC), two whole dates. Usage reports are refreshed periodically, so today's figures may lag recent activity.

> **Note:** Every level of the response reports the same four values: `total_cost`, `total_count`, `success_count`, and `failed_count`. Costs count successful requests only: failed requests are refunded and excluded. Amounts are exact to $0.000001, the same precision as [How to Check Billings](https://wavespeed.ai/docs/check-billings.md), which lists each charge and refund as it happens.

> **Note:** Usage statistics cover model predictions only and do not include LLM usage. For LLM spend, requests, and tokens, use [LLM Monitor](https://wavespeed.ai/llm/monitor); LLM charges also appear in [How to Check Billings](https://wavespeed.ai/docs/check-billings.md).

## Endpoint

```
POST https://api.wavespeed.ai/api/v3/user/usage_stats
```

> **Team organizations:** This endpoint requires a key created by a current Owner, Admin, or Billing member. It returns organization-wide usage rather than usage scoped to the calling key. Developer keys can read the organization balance but cannot use this endpoint. These role restrictions do not apply to personal organizations.

## Request

```bash
curl --fail-with-body --connect-timeout 10 --max-time 60 --request POST 'https://api.wavespeed.ai/api/v3/user/usage_stats' \
--header "Authorization: Bearer ${WAVESPEED_API_KEY}" \
--header 'Content-Type: application/json' \
--data-raw '{
    "start_time": "2025-10-01T00:00:00Z",
    "end_time": "2025-10-12T23:59:59Z"
}'
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `start_time` | string | No | First date of the range, as Unix seconds, milliseconds, nanoseconds, `YYYY-MM-DD`, `YYYY-MM-DD HH:MM:SS` (UTC), or RFC 3339. Only its UTC date is used. Defaults to 24 hours before `end_time`, which is always the previous UTC date |
| `end_time` | string | No | Last date of the range, in the same formats. Only its UTC date is used. Defaults to now |
| `model_uuid` | string | No | Filter by model ID, such as `wavespeed-ai/z-image/turbo` |

## Response

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "per_model_usage": [
      {
        "model_uuid": "pixverse/pixverse-v5.5/image-to-video",
        "model_type": "image-to-video",
        "base_price": 0.488,
        "last_used_date": "2025-10-12",
        "total_cost": 1298.08,
        "total_count": 2700,
        "success_count": 2660,
        "failed_count": 40
      }
    ],
    "daily_usage": [
      {
        "date": "2025-10-01",
        "total_cost": 242.3,
        "total_count": 8200,
        "success_count": 8095,
        "failed_count": 105,
        "per_model_usage": [
          {
            "model_uuid": "pixverse/pixverse-v5.5/image-to-video",
            "total_cost": 130.144,
            "total_count": 270,
            "success_count": 266,
            "failed_count": 4
          }
        ]
      }
    ],
    "summary": {
      "total_cost": 2423.0,
      "total_count": 98765,
      "success_count": 95432,
      "failed_count": 3333
    }
  }
}
```

## Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `data.per_model_usage` | array | Usage for each model over the whole range |
| `data.daily_usage` | array | Usage for each UTC date that had requests; dates without requests are omitted |
| `data.summary` | object | Usage over the whole range |

Each of these levels, and each entry of `daily_usage[].per_model_usage`, carries the same four values:

| Field | Type | Description |
|-------|------|-------------|
| `total_cost` | float | Cost of the successful requests in USD |
| `total_count` | integer | Requests, successful and failed |
| `success_count` | integer | Successful requests |
| `failed_count` | integer | Failed requests, which are refunded |

### per_model_usage

In addition to the four values:

| Field | Type | Description |
|-------|------|-------------|
| `model_uuid` | string | Model ID |
| `model_type` | string | Model type, such as `text-to-image` |
| `base_price` | float | The model's base price in USD, as [List Models](list-models.md) reports it; the charge per request can differ with its inputs |
| `last_used_date` | string | Last UTC date in the range with a request for this model (`YYYY-MM-DD`) |

### daily_usage

In addition to the four values:

| Field | Type | Description |
|-------|------|-------------|
| `date` | string | UTC date (`YYYY-MM-DD`) |
| `per_model_usage` | array | Usage for each model on that date: `model_uuid` and the four values |

## Python Example

```python
import os
import requests

api_key = os.environ["WAVESPEED_API_KEY"]

def get_usage(start_time, end_time, model_uuid=None):
    payload = {
        "start_time": start_time,
        "end_time": end_time
    }
    if model_uuid:
        payload["model_uuid"] = model_uuid

    response = requests.post(
        "https://api.wavespeed.ai/api/v3/user/usage_stats",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        },
        json=payload,
        timeout=(10, 60),
    )
    response.raise_for_status()
    body = response.json()
    if body.get("code") != 200:
        raise RuntimeError(body.get("message", "Failed to retrieve usage"))
    return body["data"]

# Get usage for a time range
usage = get_usage("2025-10-01T00:00:00Z", "2025-10-12T23:59:59Z")

print(f"Total cost: ${usage['summary']['total_cost']}")
print(f"Requests: {usage['summary']['total_count']} ({usage['summary']['failed_count']} failed)")

# Show top models
for model in usage["per_model_usage"][:5]:
    print(f"- {model['model_uuid']}: {model['total_count']} requests ({model['failed_count']} failed), ${model['total_cost']}")
```

## Filter by Model

```bash
curl --fail-with-body --connect-timeout 10 --max-time 60 --request POST 'https://api.wavespeed.ai/api/v3/user/usage_stats' \
--header "Authorization: Bearer ${WAVESPEED_API_KEY}" \
--header 'Content-Type: application/json' \
--data-raw '{
    "start_time": "2025-10-01T00:00:00Z",
    "end_time": "2025-10-12T23:59:59Z",
    "model_uuid": "pixverse/pixverse-v5.5/image-to-video"
}'
```

## Error Responses

| Code | Message | Description |
|------|---------|-------------|
| 400 | `The usage time range is invalid. end_time must be after start_time.` | Invalid time range |
| 400 | `The selected time range is too large. Please choose a range of 31 days or fewer.` | The range covers more than 31 UTC dates |
| 401 | `Missing API key. Send it as: Authorization: Bearer <your API key>.` | Missing API key; an invalid or inactive key returns a corresponding authentication error |
| 403 | Forbidden | The key creator's current role cannot use API keys, or the key does not have access to this endpoint |

## Related Pages

- [API Authentication and Role Permissions](api-authentication.md)
- [How to Check Balance](check-balance.md)
- [How to Check Billings](https://wavespeed.ai/docs/check-billings.md)
- [How Pricing Works](https://wavespeed.ai/docs/how-pricing-works.md)
