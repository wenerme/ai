## Get organization text watermarking settings

**get** `/organization/text_watermarking`

Get the organization's default text watermarking model selection. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Returns

- `OrganizationTextWatermarking object { enabled_model_ids, object }`

  - `enabled_model_ids: array of string`

  - `object: "organization.text_watermarking" (default: "organization.text_watermarking")`

    - `"organization.text_watermarking"`

### Example

```http
curl https://api.openai.com/v1/organization/text_watermarking \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "organization.text_watermarking"
}
```
