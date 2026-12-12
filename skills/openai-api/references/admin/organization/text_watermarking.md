# Text Watermarking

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

## Update organization text watermarking settings

**post** `/organization/text_watermarking`

Replace the organization's default text watermarking model selection. The bare model ID covers every `service_tier` except `ultrafast`, including `default`, `flex`, `fast`, and `priority`. For `auto`, the resolved tier determines the selection. To enable both regular and ultrafast requests where supported, send `{"enabled_model_ids": ["gpt-5.6-sol", "gpt-5.6-sol (ultrafast)"]}`. Use the suffix only in watermarking settings. Keep the bare model ID in generation requests. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Body Parameters

Content type: `application/json`

- `enabled_model_ids: optional array of string`

  Replace the selected model IDs. An empty list disables watermarking. Accepts at most 100 distinct model IDs; duplicates are ignored.

### Returns

- `OrganizationTextWatermarking object { enabled_model_ids, object }`

  - `enabled_model_ids: array of string`

  - `object: "organization.text_watermarking" (default: "organization.text_watermarking")`

    - `"organization.text_watermarking"`

### Example

```http
curl https://api.openai.com/v1/organization/text_watermarking \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{}'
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

## Domain Types

### Organization Text Watermarking

- `OrganizationTextWatermarking object { enabled_model_ids, object }`

  - `enabled_model_ids: array of string`

  - `object: "organization.text_watermarking" (default: "organization.text_watermarking")`

    - `"organization.text_watermarking"`
