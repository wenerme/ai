## Create a project health alert rule

**post** `/organization/projects/{project_id}/health/alert_rules`

Create a project-owned health alert rule. Project filters are bound to the URL project.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

### Body Parameters

Content type: `application/json`

- `condition: ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `name: string`

  `minLength: 1`, `maxLength: 256`

- `enabled: optional boolean or null`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }  or null`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `notifications: optional object { email, webhook }  or null`

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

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

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Project API errors",
    "condition": {
      "type": "error_rate",
      "threshold": 0.05,
      "window_seconds": 300
    },
    "notifications": {
      "email": {
        "enabled": true,
        "project_owners": true
      }
    }
  }'
```

#### 200 — Example

```json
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
```
