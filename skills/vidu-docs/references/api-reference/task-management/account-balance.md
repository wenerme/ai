# Account Balance

```
GET /ent/v2/credits
```

## Headers

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `Authorization` | `string` | Required | Replace `{your api key}` with your token；Example: `Token {your api key}` |

## Body parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `show_detail` | `boolean` | Required | Whether to display details of all active resource packages Default: false, enum values: true, false |

## Request example

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.com/ent/v2/credits
```

## Response

### 200 OK

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `remaining_credits` | `array` | Optional | Total remaining available credits |
| ↳ `type` | `string` | Optional | Resource package type Possible values: `test` Test resource package, `metered` Credit resource package, `concurrent` Concurrency resource package |
| ↳ `credit_remain` | `integer` | Optional | Total remaining credits for this resource package type |
| ↳ `concurrency_limit` | `integer` | Optional | Maximum available concurrency limit |
| ↳ `current_concurrency` | `integer` | Optional | Currently used concurrency |
| ↳ `queue_count` | `integer` | Optional | Current number of queued tasks |
| `packages` | `array` | Optional | Resource package details |
| ↳ `id` | `string` | Optional | Resource package ID |
| ↳ `name` | `string` | Optional | Resource package name |
| ↳ `type` | `string` | Optional | Resource package type Possible values: `test` Test resource package, `metered` Credit resource package, `concurrent` Concurrency resource package |
| ↳ `concurrency` | `integer` | Optional | Concurrency |
| ↳ `credit_amount` | `integer` | Optional | Total credit amount |
| ↳ `credit_remain` | `integer` | Optional | Remaining credits |
| ↳ `created_at` | `string` | Optional | Order creation time |
| ↳ `purchase_at` | `string` | Optional | Purchase time |
| ↳ `valid_from` | `string` | Optional | Valid-from time |
| ↳ `valid_to` | `string` | Optional | Valid-to (expiration) time |

```json
{
    "remains": [
        {
            "type": "your_package_type",
            "credit_remain": your_credit_remain,
            "concurrency_limit": your_concurrency_limit,
            "current_concurrency": your_current_concurrency,
            "queue_count": 20
        }
    ],
      "packages": [
        {
            "id": "your_packages_id",
            "name": "your_packages_name",
            "type": "your_package_type",
            "concurrency": your_package_concurrency_limit,
            "credit_amount": your_package_credit_total_amount,
            "credit_remain": your_package_credit_remain_amount,
            "created_at": "your_package_created_time",
            "purchase_at": "your_package_purchase_time",
            "valid_from": "your_package_valid_from",
            "valid_to": "your_package_valid_to"
        }
    ]
}
```
