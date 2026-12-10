# Query Account Balance

Query Account Balance

## Request URL

```bash
https://api.xiaomimimo.com/v1/platform/balance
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

## Response
<InlineSchemaV2 schema={`[
  {
    "name": "object",
    "type": "string",
    "isBold": true,
    "description": "Object type.<br />Optional values: <code class=\\"schema-inline-code\\">balance</code>"
  },
  {
    "name": "is_available",
    "type": "boolean",
    "isBold": true,
    "description": "Whether the account has an available balance: this is <code class=\\"schema-inline-code\\">true </code>when <code class=\\"schema-inline-code\\">total_available - frozen_balance</code>is greater than 0."
  },
  {
    "name": "balance_infos",
    "type": "array",
    "isBold": true,
    "description": "Balance detail array, which currently returns a fixed single element.",
    "children": [
      {
        "name": "currency",
        "type": "string",
        "isBold": true,
        "description": "Currency type."
      },
      {
        "name": "cash_balance",
        "type": "string",
        "isBold": true,
        "description": "Cash balance, 2 decimal places."
      },
      {
        "name": "gift_balance",
        "type": "string",
        "isBold": true,
        "description": "Bonus balance, with 2 decimal places."
      },
      {
        "name": "frozen_balance",
        "type": "string",
        "isBold": true,
        "description": "Frozen amount, with 2 decimal places."
      },
      {
        "name": "credit_limit",
        "type": "string",
        "isBold": true,
        "description": "Credit limit, 2 decimal places."
      },
      {
        "name": "credit_available",
        "type": "string",
        "isBold": true,
        "description": "Available credit limit, 2 decimal places."
      },
      {
        "name": "total_available",
        "type": "string",
        "isBold": true,
        "description": "Total available balance = cash balance + bonus balance + available credit limit (added back to frozen portion), 2 decimal places."
      }
    ]
  }
]`} />
