## List project health alert rules

**get** `/organization/projects/{project_id}/health/alert_rules`

List health alert rules owned by this project. Follow next even when a page has no data.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

### Query Parameters

- `enabled: optional boolean`

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `page: optional string`

  `maxLength: 8192`

- `type: optional "error_rate" or "prompt_cache_hit_rate" or "rate_limit_utilization" or "service_tier_fallback_rate"`

  - `"error_rate"`

  - `"prompt_cache_hit_rate"`

  - `"rate_limit_utilization"`

  - `"service_tier_fallback_rate"`

### Returns

- `data: array of HealthAlertRule`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

- `has_more: boolean`

- `next: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl 'https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules?limit=20' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "condition": {
        "status_class": "all",
        "status_codes": [
          0
        ],
        "threshold": 0,
        "type": "error_rate",
        "window_seconds": 0
      },
      "created_at": 0,
      "enabled": true,
      "filters": {
        "models": [
          "string"
        ],
        "observability_tags": [
          "string"
        ],
        "project_ids": [
          "string"
        ],
        "service_tiers": [
          "default"
        ]
      },
      "name": "name",
      "notifications": {
        "email": {
          "addresses": [
            "string"
          ],
          "enabled": true,
          "org_owners": true,
          "project_owners": true
        },
        "webhook": {
          "enabled": true
        }
      },
      "object": "health.alert_rule",
      "organization_id": "organization_id",
      "updated_at": 0,
      "version": 0
    }
  ],
  "has_more": true,
  "next": "next",
  "object": "page"
}
```
