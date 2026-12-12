# Text Watermarking

## Get project text watermarking settings

**get** `/organization/projects/{project_id}/text_watermarking`

Get a project's effective text watermarking model selection. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Path Parameters

- `project_id: string`

### Returns

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/text_watermarking \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "project.text_watermarking",
  "source": "organization_default"
}
```

## Update project text watermarking settings

**post** `/organization/projects/{project_id}/text_watermarking`

Replace a project's text watermarking selection or restore the organization default. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Path Parameters

- `project_id: string`

### Body Parameters

Content type: `application/json`

- `enabled_model_ids: optional array of string`

  Replace the selected model IDs. An empty list disables watermarking. Accepts at most 100 distinct model IDs; duplicates are ignored.

- `source: optional "organization_default" or "project_override"`

  Use organization_default to restore inheritance without enabled_model_ids. Use project_override with enabled_model_ids to create an override. A model list without source also creates an override.

  - `"organization_default"`

  - `"project_override"`

### Returns

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/text_watermarking \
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
  "object": "project.text_watermarking",
  "source": "organization_default"
}
```

## Domain Types

### Project Text Watermarking

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`
