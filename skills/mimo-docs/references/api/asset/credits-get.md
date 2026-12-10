# Query Token Plan Credits

Query the remaining balance of the personal edition package under the account.

## Request URL

```bash
https://token-plan-cn.xiaomimimo.com/v1/platform/token_plan
```

Go to [Token Plan ](https://mimo.mi.com/platform/console/plan-manage)to get your dedicated Base URL and API Key.

## Request Header

This interface supports the following two authentication methods. Please select one of them and add it to the request header (this interface requires a dedicated API Key for Token Plan `tp-`):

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
    "description": "Object type.<br />Optional values: <code class=\\"schema-inline-code\\">token_plan</code>"
  },
  {
    "name": "plan_code",
    "type": "string",
    "isBold": true,
    "description": "Package identification."
  },
  {
    "name": "period",
    "type": "object",
    "isBold": true,
    "description": "Current billing cycle.",
    "children": [
      {
        "name": "start_at",
        "type": "string",
        "isBold": true,
        "description": "Period start time, in UTC, format: <code class=\\"schema-inline-code\\">YYYY-MM-DD HH: mm: ss</code>."
      },
      {
        "name": "end_at",
        "type": "string",
        "isBold": true,
        "description": "Period end time, in UTC, format: <code class=\\"schema-inline-code\\">YYYY-MM-DD HH: mm: ss</code>."
      }
    ]
  },
  {
    "name": "quota",
    "type": "object",
    "isBold": true,
    "description": "Periodic credit limit.",
    "children": [
      {
        "name": "total_credits",
        "type": "integer",
        "isBold": true,
        "description": "Total period limit (including compensation points)."
      },
      {
        "name": "used_credits",
        "type": "integer",
        "isBold": true,
        "description": "The period has been integrated."
      },
      {
        "name": "remaining_credits",
        "type": "integer",
        "isBold": true,
        "description": "Period remaining integral = max (0, total amount - used integral)."
      }
    ]
  },
  {
    "name": "auto_renew",
    "type": "boolean",
    "isBold": true,
    "description": "Whether to enable automatic renewal."
  },
  {
    "name": "claw_enabled",
    "type": "boolean",
    "isBold": true,
    "description": "Whether to enable MiMo Claw."
  }
]`} />
