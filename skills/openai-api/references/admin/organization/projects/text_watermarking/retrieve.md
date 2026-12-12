## Get project text watermarking settings

**get** `/organization/projects/{project_id}/text_watermarking`

Get a project's effective text watermarking model selection. If the project cannot see all selected fine-tuned models, the read fails with HTTP 409 and `error.code` set to `text_watermarking_selection_incomplete`. Restore access to read the full list. The saved selection stays intact. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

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
