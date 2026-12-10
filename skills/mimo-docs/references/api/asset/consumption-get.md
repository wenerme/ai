# Query Daily Consumption

## Request URL

```bash
https://api.xiaomimimo.com/v1/platform/usage/daily?start_date=2026-10-01&end_date=2026-10-02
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
<col style="width: 15.15%" />
<col style="width: 15.15%" />
<col style="width: 46.21%" />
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

**Description**

- The query interval is a closed interval. `end_date `If it is later than today, the result will be returned based on the existing data.

- The earliest queryable date is 2026-09-01. An empty list will be returned without errors when the interval has no intersection with the queryable range (`end_date `is earlier than the start date, or `start_date `is later than today).

- There is no pagination, and all records within the range are returned at one time. Model records are listed before plugin records within the same day.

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
    "description": "An array of usage records, with elements being model records or plugin records.",
    "children": [
      {
        "name": "date",
        "type": "string",
        "isBold": true,
        "description": "Usage date, format <code class=\\"schema-inline-code\\">YYYY-MM-DD</code>."
      },
      {
        "name": "resource_type",
        "type": "string",
        "isBold": true,
        "description": "Record type. Optional values: <code class=\\"schema-inline-code\\">model</code> (model), <code class=\\"schema-inline-code\\">plugin</code> (plugin)"
      },
      {
        "name": "name",
        "type": "string",
        "isBold": true,
        "description": "Name. The model record is the model name, and the plugin record is the plugin name."
      },
      {
        "name": "masked_api_key",
        "type": "string",
        "isBold": true,
        "description": "Generate the API Key (desensitized value) for this amount."
      },
      {
        "name": "currency",
        "type": "string",
        "isBold": true,
        "description": "Currency."
      },
      {
        "name": "consumed_amount",
        "type": "string",
        "isBold": true,
        "description": "Consumption amount, 6 decimal places."
      },
      {
        "name": "request_count",
        "type": "integer",
        "isBold": true,
        "description": "Number of requests."
      },
      {
        "name": "input_cache_hit_amount",
        "type": "string",
        "isBold": true,
        "description": "Enter cache hit amount, 6 decimal places. Only model records are returned."
      },
      {
        "name": "input_cache_miss_amount",
        "type": "string",
        "isBold": true,
        "description": "Enter cache miss amount, 6 decimal places. Only model records are returned."
      },
      {
        "name": "output_amount",
        "type": "string",
        "isBold": true,
        "description": "Output amount, 6 decimal places. Only model records are returned."
      },
      {
        "name": "total_tokens",
        "type": "integer",
        "isBold": true,
        "description": "Total number of tokens. Only model records are returned."
      },
      {
        "name": "input_cache_hit_tokens",
        "type": "integer",
        "isBold": true,
        "description": "Input cache hit Token number. Only model records are returned."
      },
      {
        "name": "input_cache_miss_tokens",
        "type": "integer",
        "isBold": true,
        "description": "Enter the number of tokens missed in the cache. Only the model record is returned."
      },
      {
        "name": "output_tokens",
        "type": "integer",
        "isBold": true,
        "description": "Output Token number. Only model records are returned."
      },
      {
        "name": "audio_transcription_seconds",
        "type": "integer",
        "isBold": true,
        "description": "Audio transcription duration in seconds; it is <code class=\\"schema-inline-code\\">null </code>when there is no audio transcription. Only returned in model records."
      },
      {
        "name": "inference_type",
        "type": "string",
        "isBold": true,
        "description": "Inference type. Only returned for model records.<br />Optional values: <code class=\\"schema-inline-code\\">online</code> (online), <code class=\\"schema-inline-code\\">batch</code> (batch)"
      }
    ]
  }
]`} />

#### 

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

**Description of the Amount Standard Returned by the Interface** 

Usage Consumption Amount (Post-discount Consumption Amount)

- Definition: The amount of consumption payable after the generation of inference requests and the deduction of discount benefits, but before the offset of bonus funds.

- Calculation formula: Discounted consumption amount = Original amount − Discount deduction amount

- Note: This interface only returns the consumption amount after discount, and does not return data related to the original amount, discount reduction, and bonus write-off; please query the above information through the daily bill interface.

</div>
