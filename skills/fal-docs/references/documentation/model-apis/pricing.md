---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://fal.ai/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Model API Pricing: Billing Units, Estimates and Pricing API

> fal Model APIs bill per output: per image or megapixel, per video second, or per character. Estimate what a request costs from its input before you run it.

When you call a pre-trained model through fal's Model APIs, you are billed based on the output you generate. Each model on fal has its own pricing and billing unit, visible on the model's page in the [gallery](https://fal.ai/models) and at [fal.ai/pricing](https://fal.ai/pricing). You pay only for successful outputs, and you are never charged for server errors or time spent waiting in the queue.

fal uses a prepaid credit model. You purchase credits in advance and they are drawn down as you use the platform. Credits fund both Model API usage and your [concurrency limit](https://fal.ai/docs/documentation/model-apis/concurrency-limits.md), which scales with your purchase history. If you deploy your own applications on [Serverless](https://fal.ai/docs/documentation/serverless.md), billing works differently. fal bills [serverless GPUs](https://fal.ai/serverless) and other machine types per second while your runners are alive. See the [Serverless pricing](https://fal.ai/docs/documentation/serverless/pricing.md) page for details.

## How a Request Is Priced

The price of a request comes from the output that the request makes. fal's price list gives each endpoint one or more components. Each component counts one thing that the request uses, for example images, megapixels, seconds of video, or characters of text.

Each component has a rate per unit. A rate can change with a property of the output, for example the resolution of an image. Some endpoints also have a minimum or a maximum price for a request.

| Model type | Typical components | How it works |
| - | - | - |
| Image generation | Images or megapixels | A rate per image, or a rate per megapixel of output |
| Video generation | Seconds of video or videos | A rate per second of video, or a rate per video |
| Speech and text | Characters or tokens | A rate per character or per token |
| Other models | Requests or compute seconds | A rate per request, or per-second billing by GPU type |

Models that do not have a fixed per-output price use per-second billing. The rate comes from the GPU [machine type](https://fal.ai/docs/documentation/deployment/machine-types.md) that runs the request. This fallback applies to some less common models and to your own Serverless endpoints.

> [!NOTE]
>
> Prices vary by model and can change. Check the model's page or the [pricing page](https://fal.ai/pricing) for current rates. To get the price of a specific request, [estimate it from its input](#estimate-a-request-before-you-run-it).

## What You Pay For

You are billed for successfully generated outputs. The billing unit (image, megapixel, video second, etc.) is defined per model. When a model does not have a fixed output price, billing falls back to per-second pricing based on the GPU machine type that processed your request.

## What You Are Not Charged For

Server errors are never billed. If a request fails with an HTTP 500 or higher status code, no charge is incurred. Time spent waiting in the [queue](inference/queue.md) before a runner starts processing your request is also free. Only the actual inference work counts toward your bill.

## Estimate a Request Before You Run It

Send the request that you plan to run to the [estimate API](https://fal.ai/docs/platform-apis/v1/models/pricing/estimate.md). fal reads the input to predict what the request uses. Then fal prices the request from the current price list of the endpoint. The result tells you what the request costs if it succeeds.

```bash theme={null}
curl -X POST "https://api.fal.ai/v1/models/pricing/estimate" \
  -H "Authorization: Key $FAL_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"endpoint_id": "xai/tts/v1", "input": {"text": "Hello from fal"}}
    ]
  }'
```

The response gives the price of each item and the total. It also shows each component, with its quantity, its rate and its amount. This example does not show all the fields:

```json theme={null}
{
  "currency": "USD",
  "estimated_at": "2026-11-25T17:14:40.118Z",
  "status": "complete",
  "confidence": "exact",
  "cost_subtotal": "0.000210000",
  "cost_discount": "0.000000000",
  "cost_total": "0.000210000",
  "pricing": "public",
  "items": [
    {
      "index": 0,
      "endpoint_id": "xai/tts/v1",
      "status": "complete",
      "warnings": [],
      "error": null,
      "cost_subtotal": "0.000210000",
      "percent_discount": "0",
      "cost_discount": "0.000000000",
      "cost_total": "0.000210000",
      "per_request": {
        "components": [
          {
            "metric": "characters",
            "billing_unit": {"kind": "unit", "name": "character"},
            "quantity": "14",
            "rate": "0.000015",
            "dimensions": [],
            "amount": "0.00021",
            "confidence": "exact"
          }
        ],
        "cost_subtotal": "0.000210000",
        "minimum": null,
        "maximum": null
      },
      "priced_as": "xai/tts/v1"
    }
  ]
}
```

Use these rules to read an estimate:

* **Amounts.** Each amount is a decimal string in USD with nine decimal places. The `cost_subtotal` is the list price, before discounts. The `cost_total` is the price after the discounts that `pricing` shows. The `cost_discount` is the difference between the two amounts. Each item also shows the discount as a percentage in `percent_discount`. The [usage and billing events APIs](https://fal.ai/docs/api-reference/platform-apis/for-models.md) use the same names for the same amounts.
* **Items.** You can send 1 to 20 items in one call. fal prices each item on its own. When fal cannot price an item, the item shows the reason in `error`. The other items are not affected.
* **Status.** `complete` means that fal knows the full price. `partial` means that fal cannot predict a part of the price from the input. The `quantity_unavailable` warning shows which part, and `cost_subtotal` includes only the parts that fal knows. `unavailable` means that the item has no price. The total `cost_subtotal` is `null` when an item is `unavailable`.
* **Confidence.** `exact` means that the input sets the value. `approximate` means that a successful request can bill a different value, for example a token count that fal can only approximate. `unavailable` means that fal cannot know the value before the request runs.

### Estimate With the Prices of Your Account

By default, an estimate uses public prices, and the response shows `"pricing": "public"`. A public price is the list price, or a promotional price that all accounts get.

To use the prices of your account, add `expand=account_pricing` to the request:

```bash theme={null}
curl -X POST "https://api.fal.ai/v1/models/pricing/estimate?expand=account_pricing" \
  -H "Authorization: Key $FAL_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"endpoint_id": "xai/tts/v1", "input": {"text": "Hello from fal"}}
    ]
  }'
```

The response then shows `"pricing": "account"`. The `cost_total` includes the custom prices of your account, your subscription discount and your plan discounts. The `cost_subtotal` stays at the list price.

Any API key that can call the estimate API can get the prices of its own account. The key does not need a billing permission.

Sometimes fal knows the price of an item but cannot calculate its discount. In this case, the item shows a `discount_unavailable` warning. Its `cost_discount` and `cost_total` are `null`, and its `cost_subtotal` shows the list price. The total `cost_discount` and `cost_total` are also `null`.

### Warnings

| `warnings[].type` | Meaning |
| - | - |
| `quantity_unavailable` | fal cannot predict a quantity from the input. The `cost_subtotal` includes only the parts that fal knows. |
| `discount_unavailable` | fal knows the price but cannot calculate the discount. The `cost_discount` and `cost_total` are `null`. |

### Why an Item Has No Price

| `error.type` | Meaning |
| - | - |
| `endpoint_not_found` | The endpoint does not exist, or you cannot call it. |
| `invalid_input` | The input does not match the input schema of the endpoint. `error.errors` shows each problem. |
| `not_supported` | The endpoint does not support estimates yet. |
| `quantity_unavailable` | fal cannot predict any quantity that the price uses. |
| `estimate_unavailable` | fal cannot estimate this endpoint now. |

### Limits of an Estimate

* An estimate tells you the price before the request runs. It does not lock the price.
* An estimate assumes that the request succeeds.
* An estimate can differ slightly from the amount that fal bills for the request.
* Without `expand=account_pricing`, the `cost_total` uses public prices. It does not include the custom prices or the discounts of your account.
* fal does not bill an estimate, and it does not run the model.

> [!NOTE]
>
> The legacy estimate types are deprecated. These are requests with `estimate_type` set to `historical_api_price` or `unit_price`. They continue to work for now. Use `items` for new integrations.

## Unit Prices by Endpoint

To compare models, get the unit price of an endpoint from the [Platform APIs](https://fal.ai/docs/api-reference/platform-apis/for-models.md):

```bash theme={null}
curl "https://api.fal.ai/v1/models/pricing?endpoint_id=fal-ai/flux/dev" \
  -H "Authorization: Key $FAL_KEY"
```

The response includes the billing unit and unit price for each endpoint:

```json theme={null}
{
  "prices": [
    {
      "endpoint_id": "fal-ai/flux/dev",
      "unit_price": 0.025,
      "unit": "image",
      "currency": "USD"
    }
  ],
  "next_cursor": null,
  "has_more": false
}
```

The unit price is one rate for the main billing unit of the endpoint. It does not show other components, rates that change with resolution, or a minimum or maximum price. It can also include the pricing of your account. An estimate shows the list price in `cost_subtotal` and the price after discounts in `cost_total`. To get the price of one request, estimate the request.

You can also query usage line items with unit quantities and prices, and get time-bucketed analytics for spend tracking.

> [card] [Platform APIs for Models](https://fal.ai/docs/api-reference/platform-apis/for-models.md)
>
> Full reference for pricing, estimate, usage, and analytics APIs

## Enterprise Pricing

Enterprise customers can receive custom per-endpoint pricing and volume discounts. These are configured per account and apply automatically to all requests. Contact the [sales team](https://fal.ai/enterprise#contact-sales) for details.

## Monitoring Your Usage

The billing dashboard shows your overall spend, invoices, and payment history. For per-model cost breakdowns and request-level detail, use the usage and analytics Platform APIs, or check the billing reports available in the dashboard. To get alerts or block new requests when spend crosses a threshold, use [Spending Controls](https://fal.ai/docs/documentation/organizations/spending-controls.md).

> [card] [Dashboard Billing](https://fal.ai/dashboard/billing)
>
> View your overall spend, invoices, and payment methods

> [card] [Concurrency Limits](https://fal.ai/docs/documentation/model-apis/concurrency-limits.md)
>
> Understand how credit purchases affect your concurrency limit
