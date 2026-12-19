## Costs

**get** `/organization/costs`

Get costs details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only costs for these API keys.

- `api_source: optional "agents_api" or "unlabeled"`

  Filter by product attribution. agents_api selects activity attributed to Agents; unlabeled selects all other activity this endpoint reports, including missing or unknown attribution. Unlabeled does not necessarily mean Direct API usage. Omit to include all eligible sources.

  - `"agents_api"`

  - `"unlabeled"`

- `bucket_width: optional "1d" (default: "1d")`

  Width of each time bucket in response. Currently only `1d` is supported, default to `1d`.

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "line_item" or 4 more`

  Group the costs by the specified fields. Supported fields include `project_id`, `user_id`, `line_item`, `api_key_id`, `model_family`, `api_source`, and `completion_window`. Support for combining `user_id` with `project_id` grouping or the `project_ids` filter depends on the organization and requested time range. Unsupported combinations return HTTP 400. When grouped by `api_source`, results use `agents_api` for attributed Agents API activity and `unlabeled` for all other activity. Without source grouping, `api_source` is null. When grouped by `model_family`, results include the billing reporting-family label. Charges without a mapping remain in the null family group so totals still reconcile. Without family grouping, `model_family` is null, including when a family filter is used. Family names may be added over time; clients should accept names they do not recognize. When grouped by `completion_window`, results use `2h`, `8h`, or `unlabeled` when no known or applicable window is available. Without window grouping, `completion_window` is null. Unlabeled does not imply Standard traffic. The field may be omitted when completion-window reporting is unavailable. Batch's 24h window and legacy Flex scheduling are not included. Existing line item names and exact-name filters are unchanged. Keep the same grouping and filters when following `next_page`.

  - `"project_id"`

  - `"user_id"`

  - `"line_item"`

  - `"api_key_id"`

  - `"model_family"`

  - `"api_source"`

  - `"completion_window"`

- `limit: optional integer (default: 7)`

  A limit on the number of buckets to be returned. Limit can range between 1 and 180, and the default is 7.

- `line_items: optional array of string`

  Return only costs for these exact line item names. Each value must match the complete `line_item` value, for example `gpt-6.3-astra, input_tokens`.

- `model_families: optional string or "gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more or array of CostModelFamily`

  Filter by exact billing reporting-family names. Pass one name or repeat model_families[] for multiple names; any listed name may match, and other filters still apply. Unknown nonempty names match no records. Omit for all families. Empty strings, empty arrays, and empty array entries are invalid. Wildcards, aliases, and a selector for the null family are not supported.

  - `string`

    `minLength: 1`

  - `"gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more`

    - `"gpt-5.5"`

    - `"gpt-5.4"`

    - `"gpt-5.2"`

    - `"gpt-5.1"`

    - `"gpt-5"`

    - `"gpt-4.1"`

    - `"gpt-4o"`

    - `"o3"`

    - `"o4-mini"`

  - `array of CostModelFamily`

    `minItems: 1`

    - `string`

      `minLength: 1`

    - `"gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more`

      - `"gpt-5.5"`

      - `"gpt-5.4"`

      - `"gpt-5.2"`

      - `"gpt-5.1"`

      - `"gpt-5"`

      - `"gpt-4.1"`

      - `"gpt-4o"`

      - `"o3"`

      - `"o4-mini"`

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only costs for these projects.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket" (default: "bucket")`

    - `"bucket"`

  - `results: array of object { amount, line_item, object, 11 more }`

    - `amount: object { currency, value }`

      - `currency: string`

      - `value: number`

    - `line_item: string or null`

    - `object: "organization.costs.result" (default: "organization.costs.result")`

      - `"organization.costs.result"`

    - `project_id: string or null`

    - `api_key_id: optional string or null`

    - `api_source: optional string or null`

      API source (agents_api or unlabeled) when grouped by api_source; otherwise null. Unlabeled includes records without published source attribution.

    - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

      The background completion window for this result. When group_by includes completion_window, the value is 2h, 8h, or unlabeled if the window is unknown or does not apply. Otherwise, the value is null.

      - `"2h"`

      - `"8h"`

      - `"unlabeled"`

    - `list_amount: optional object { currency, value }  or null`

      Cost at the list prices in effect when the usage occurred, before discounts and incentives. Includes signed adjustments. Null for buckets before December 17, 2026 (UTC).

      - `currency: string`

      - `value: number`

    - `model: optional string or null`

      The model associated with the billed product, including purchased capacity. This may differ from the model ID used in a request, including fine-tuned model IDs. Null when line_item is null or a model association is unavailable or not applicable.

    - `model_family: optional string or null`

      Billing reporting-family label when grouped by model_family. Null for charges without a mapping, or when not grouped by family, even if filtered. New labels may be added, and some labels describe non-model charges.

    - `quantity: optional number or null`

    - `quantity_unit: optional string or "tokens" or "1000_tokens" or "duration_seconds" or 5 more or null`

      - `string`

      - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

        - `"tokens"`

        - `"1000_tokens"`

        - `"duration_seconds"`

        - `"duration_minutes"`

        - `"duration_hours"`

        - `"gibibyte_hours"`

        - `"images"`

        - `"characters"`

    - `token_type: optional string or null`

      The billed token category: `input`, `output`, `input_cached`, `input_cache_write_30m`, `input_cache_write_12h`, or `total`. For inference charges, `input` excludes separately billed cache reads and writes. For Scale Tier purchases, these categories describe purchased capacity. Null when line_item is null or when the category is unknown or inapplicable. Additional values may be introduced in the future.

    - `user_id: optional string or null`

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/costs?start_time=1797465600" \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — default

```json
{
  "object": "page",
  "data": [
    {
      "object": "bucket",
      "start_time": 1797465600,
      "end_time": 1797552000,
      "results": [
        {
          "object": "organization.costs.result",
          "amount": {
            "value": 0.054,
            "currency": "usd"
          },
          "list_amount": {
            "value": 0.06,
            "currency": "usd"
          },
          "line_item": null,
          "model": null,
          "token_type": null,
          "model_family": null,
          "api_source": null,
          "completion_window": null,
          "project_id": null
        }
      ]
    }
  ],
  "has_more": false,
  "next_page": null
}
```

### Costs by line item and completion window

```http
curl "https://api.openai.com/v1/organization/costs?start_time=1797465600&end_time=1797552000&group_by=line_item&group_by=completion_window" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1797465600,
            "end_time": 1797552000,
            "results": [
                {
                    "object": "organization.costs.result",
                    "amount": {
                        "value": 0.054,
                        "currency": "usd"
                    },
                    "list_amount": {
                        "value": 0.06,
                        "currency": "usd"
                    },
                    "line_item": "gpt-6.3-astra, input_tokens",
                    "model": "gpt-6.3-astra",
                    "token_type": "input",
                    "completion_window": "2h",
                    "project_id": null,
                    "api_key_id": null,
                    "quantity": 10000,
                    "quantity_unit": "tokens"
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

### Total costs

```http
curl "https://api.openai.com/v1/organization/costs?start_time=1797465600&end_time=1797552000" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1797465600,
            "end_time": 1797552000,
            "results": [
                {
                    "object": "organization.costs.result",
                    "amount": {
                        "value": 0.054,
                        "currency": "usd"
                    },
                    "list_amount": {
                        "value": 0.06,
                        "currency": "usd"
                    },
                    "line_item": null,
                    "model": null,
                    "token_type": null,
                    "completion_window": null,
                    "project_id": null,
                    "api_key_id": null,
                    "quantity": null,
                    "quantity_unit": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```
