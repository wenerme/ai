# Query Daily Bill

## Request URL

```bash
https://api.xiaomimimo.com/v1/platform/billing/daily?start_date=2026-10-01&end_date=2026-10-02
```

## Request Header

This interface supports the following two authentication methods. Please select one of them and add it to the request header (this interface requires a regular API Key `sk-`):

<Tab>
  <TabItem label={`API Key 鉴权`}>

```json
api-key: $MIMO_API_KEY
```

  </TabItem>
  <TabItem label={`Bearer Authentication`}>

```json
Authorization: Bearer $MIMO_API_KEY
```

  </TabItem>
</Tab>

## Query Parameters

<table>
<colgroup>
<col style="width: 23.49%" />
<col style="width: 14.89%" />
<col style="width: 14.89%" />
<col style="width: 46.730000000000004%" />
</colgroup>
<thead>
<tr>
<th><span style="display: inline-block; width: 100%; text-align: left;">Parameters</span></th>
<th><span style="display: inline-block; width: 100%; text-align: left;">Type</span></th>
<th><span style="display: inline-block; width: 100%; text-align: left;">Required</span></th>
<th><span style="display: inline-block; width: 100%; text-align: left;">Description</span></th>
</tr>
</thead>
<tbody>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">`start_date`</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">string</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Yes</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Start date, UTC calendar day, format: `YYYY-MM-DD`</span></td>
</tr>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">`end_date`</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">string</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Yes</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">End date, UTC calendar day, in the format of `YYYY-MM-DD`; the time span between this date and `start_date `shall not exceed 31 days</span></td>
</tr>
</tbody>
</table>

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

Note:

- The query interval is a closed interval. `end_date `If it is later than today, the result will be returned based on the existing data.

- The earliest queryable date is 2026-09-01. If the specified interval has no overlap with the queryable range, an empty list will be returned without any error reported.

- There is no pagination, and all records within the range are returned at one time. The results are sorted in descending order by date, and by currency for records on the same day.

- The scope of aggregation covers API call consumption and bonus write-off.

</div>

## response

<InlineSchemaV2 schema={`[
  {
    "name": "object",
    "type": "string",
    "isBold": true,
    "description": "Object type.<br />Optional values: <code class=\\"schema-inline-code\\">list</code>"
  },
  {
    "name": "data",
    "type": "array",
    "isBold": true,
    "description": "Daily billing record array.",
    "children": [
      {
        "name": "date",
        "type": "string",
        "isBold": true,
        "description": "Bill date, format <code class=\\"schema-inline-code\\">YYYY-MM-DD</code>."
      },
      {
        "name": "currency",
        "type": "string",
        "isBold": true,
        "description": "Currency."
      },
      {
        "name": "original_amount",
        "type": "string",
        "isBold": true,
        "description": "Original amount (before discount), 2 decimal places."
      },
      {
        "name": "discount_amount",
        "type": "string",
        "isBold": true,
        "description": "Discount amount = original amount - discounted amount, 2 decimal places."
      },
      {
        "name": "gift_amount",
        "type": "string",
        "isBold": true,
        "description": "Bonus deduction amount, with 2 decimal places."
      },
      {
        "name": "final_paid_amount",
        "type": "string",
        "isBold": true,
        "description": "Actual payment amount = Amount after discount - Bonus deduction, rounded to 2 decimal places."
      }
    ]
  }
]`} />

#### 

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

**Definition of Amount Caliber**

- **Original Amount**: Calculated based on the public standard unit price multiplied by Token consumption, without deducting any discounts, and only serves as a benchmark reference.

- **Discount Reduction Amount**: The amount of pricing discount enjoyed by the user.

- **Discounted Consumption Amount (Usage-based Consumption Amount)** : Original Amount - Discount Deduction Amount; it refers to the amount payable after deducting discounts and before deducting bonus funds, which is also the consumption amount returned by the usage interface and serves as the benchmark item for reconciliation.

- **Bonus Write-off Amount**: The amount deducted using bonus funds, which constitutes a deduction in the payment process and does not qualify as a pricing discount.

- **Final actual payment amount**: Consumption amount after discount - Bonus write-off amount, which refers to the actual cash expenditure of the user.

> Calculation formula: 
>
> - Discounted consumption amount = Original amount − Discount reduction amount 
>
> - Final actual payment amount = Discounted consumption amount − Bonus write-off amount

</div>
