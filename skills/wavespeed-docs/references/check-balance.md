# How to Check Balance

> Retrieve your WaveSpeedAI account balance in USD using an authenticated API request. See the endpoint and response example.

Source: https://wavespeed.ai/docs/check-balance

Check your WaveSpeedAI account balance (in USD).

## Endpoint

```
GET https://api.wavespeed.ai/api/v3/balance
```

> **Team organizations:** This endpoint is available to keys created by a current Owner, Admin, Developer, or Billing member. It does not apply to personal organizations, which are not role-restricted.

## Request

```bash
curl --fail-with-body --connect-timeout 10 --max-time 60 --request GET 'https://api.wavespeed.ai/api/v3/balance' \
--header "Authorization: Bearer ${WAVESPEED_API_KEY}"
```

## Response

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "balance": 50.25
  }
}
```

## Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `code` | integer | HTTP status code (200 for success) |
| `message` | string | Status message |
| `data.balance` | number | Account balance in USD |

## Python Example

```python
import os
import requests

api_key = os.environ["WAVESPEED_API_KEY"]

def check_balance():
    response = requests.get(
        "https://api.wavespeed.ai/api/v3/balance",
        headers={"Authorization": f"Bearer {api_key}"},
        timeout=(10, 60),
    )
    response.raise_for_status()
    body = response.json()
    if body.get("code") != 200:
        raise RuntimeError(body.get("message", "Failed to retrieve balance"))
    return body["data"]["balance"]

# Check balance
balance = check_balance()
print(f"Current balance: ${balance}")

# Check before expensive operation
if balance < 10:
    print("Warning: Low balance, consider topping up")
```

## Use Cases

| Use Case | Description |
|----------|-------------|
| **Pre-check** | Verify balance before expensive tasks |
| **Monitoring** | Track spending over time |
| **Alerts** | Notify when balance is low |
| **Automation** | Auto-pause when balance depleted |

## Related Pages

- [How to Check Usage](check-usage.md)
- [How to Check Billings](https://wavespeed.ai/docs/check-billings.md)
- [How Pricing Works](https://wavespeed.ai/docs/how-pricing-works.md)
