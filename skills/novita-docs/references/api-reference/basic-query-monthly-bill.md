---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.novita.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Query Monthly Bill

> Page through monthly bills from a YYYY-MM start month, with original and payable totals, voucher and cash payments, debt, tax, status, and invoice URL.

## Request Headers

**Content-Type** `string` *required*

Enum: `application/json`

**Authorization** `string` *required*

Bearer authentication format, for example: Bearer \{\{API Key}}.

## Query Parameters

**startMonth** `string`

Start month, in `YYYY-MM` format, for example `2025-10`. Monthly bill data is available starting from `2025-10`.

**page** `int32`

Page number, starting from `1`.

**pageSize** `int32`

Number of items per page.

> [!NOTE]
>
> The current production environment fills months starting from `startMonth`, so the returned item count may not strictly equal `pageSize`.

## Amount Precision

All Decimal amount fields are decimal strings in USD, with up to 12 decimal places and trailing zeros removed.

Legacy integer amount fields remain available for compatibility and are marked as deprecated. They are returned as JSON strings. Their unit is 1/10000 USD, except `taxAmount` and `grossAmount`, which are in cents (1/100 USD). Decimal fields are already in USD and must not be divided by 10000.

## Response Parameters

**data** `object[]` *required*

Monthly bill list.

**properties**

**billId** `string` *required*

Monthly bill ID.

**userId** `string` *required*

User account ID.

**billingMonth** `string` *required*

Billing month, in `YYYY-MM` format.

**originAmountDecimal** `string` *required*

Original total amount before discounts or deductions, represented as a decimal string in USD.

**totalAmountDecimal** `string` *required*

Total amount payable, represented as a decimal string in USD.

**voucherPayAmountDecimal** `string` *required*

Amount paid by vouchers, represented as a decimal string in USD.

**cashPayAmountDecimal** `string` *required*

Amount paid in cash, represented as a decimal string in USD.

**debtAmountDecimal** `string` *required*

Overdue amount, represented as a decimal string in USD.

**repaidAmountDecimal** `string` *required*

Repaid amount, represented as a decimal string in USD.

**taxAmountDecimal** `string` *required*

Tax amount, represented as a decimal string in USD.

**grossAmountDecimal** `string` *required*

Total amount including tax, represented as a decimal string in USD.

**precisionDiffDecimal** `string` *required*

Precision loss in USD, represented as a decimal string: `max(totalAmountDecimal - voucherPayAmountDecimal - cashPayAmountDecimal - debtAmountDecimal, 0)`. May be nonzero for billing months from `2026-07`; earlier months and overpayments return `"0"`.

**status** `string` *required*

Monthly bill status. Possible values:

* `pending`
* `outed`
* `paid`
* `overdue`
* `voided`

**invoiceUrl** `string` *required*

Bill or invoice download URL. Empty string means no downloadable file is available.

**startTime** `string` *required*

Billing period start time, Unix timestamp in seconds.

**endTime** `string` *required*

Billing period end time, Unix timestamp in seconds.

**originTotalAmount** `string` *required* *deprecated*

Deprecated. Original total amount before discounts or deductions, unit is 1/10000 USD. The integer is returned as a JSON string. Use `originAmountDecimal`, which is in USD.

**totalAmount** `string` *required* *deprecated*

Deprecated. Total amount payable, unit is 1/10000 USD. The integer is returned as a JSON string. Use `totalAmountDecimal`, which is in USD.

**voucherPayAmount** `string` *required* *deprecated*

Deprecated. Amount paid by vouchers, unit is 1/10000 USD. The integer is returned as a JSON string. Use `voucherPayAmountDecimal`, which is in USD.

**cashPayAmount** `string` *required* *deprecated*

Deprecated. Amount paid in cash, unit is 1/10000 USD. The integer is returned as a JSON string. Use `cashPayAmountDecimal`, which is in USD.

**debtAmount** `string` *required* *deprecated*

Deprecated. Overdue amount, unit is 1/10000 USD. The integer is returned as a JSON string. Use `debtAmountDecimal`, which is in USD.

**repaidAmount** `string` *required* *deprecated*

Deprecated. Repaid amount, unit is 1/10000 USD. The integer is returned as a JSON string. Use `repaidAmountDecimal`, which is in USD.

**taxAmount** `string` *required* *deprecated*

Deprecated. Tax amount, unit is cents (1/100 USD). The integer is returned as a JSON string. Use `taxAmountDecimal`, which is in USD.

**grossAmount** `string` *required* *deprecated*

Deprecated. Total amount including tax, unit is cents (1/100 USD). The integer is returned as a JSON string. Use `grossAmountDecimal`, which is in USD.

```bash theme={"system"}
curl --request GET \
  --url 'https://api.novita.ai/openapi/v1/billing/monthly/bill?startMonth=2025-10&page=1&pageSize=20' \
  --header 'Authorization: Bearer <API_KEY>'
```

```json 200 theme={"system"}
{
  "data": [
    {
      "billId": "<string>",
      "userId": "<string>",
      "billingMonth": "2026-09",
      "totalAmount": "1000000",
      "originTotalAmount": "1200000",
      "voucherPayAmount": "200000",
      "cashPayAmount": "800000",
      "debtAmount": "0",
      "status": "paid",
      "invoiceUrl": "",
      "startTime": "1788192000",
      "endTime": "1790783999",
      "repaidAmount": "0",
      "originAmountDecimal": "120.000019",
      "totalAmountDecimal": "100.000019",
      "voucherPayAmountDecimal": "20",
      "cashPayAmountDecimal": "80",
      "debtAmountDecimal": "0",
      "repaidAmountDecimal": "0",
      "taxAmountDecimal": "0",
      "grossAmountDecimal": "100.000019",
      "precisionDiffDecimal": "0.000019",
      "taxAmount": "0",
      "grossAmount": "10000"
    }
  ]
}
```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
