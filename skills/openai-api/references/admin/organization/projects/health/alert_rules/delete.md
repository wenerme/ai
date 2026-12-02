## Delete a project health alert rule

**delete** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Delete a project-owned health alert rule using its current version.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Query Parameters

- `expected_version: integer`

  `minimum: 1`

### Returns

- `DeletedHealthAlertRule object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "health.alert_rule.deleted" (default: "health.alert_rule.deleted")`

    - `"health.alert_rule.deleted"`

### Example

```http
curl -X DELETE 'https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222?expected_version=2' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "alertrule_22222222222222222222222222222222",
  "object": "health.alert_rule.deleted",
  "deleted": true
}
```
