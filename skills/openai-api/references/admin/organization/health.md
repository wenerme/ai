# Health

# Alert Rules

## Create a health alert rule

**post** `/organization/health/alert_rules`

Create an organization-owned health alert rule.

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
curl -X POST https://api.openai.com/v1/organization/health/alert_rules \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Production API errors",
    "condition": {
      "type": "error_rate",
      "threshold": 0.05,
      "window_seconds": 300
    },
    "filters": {
      "project_ids": [
        "proj_example"
      ]
    },
    "notifications": {
      "email": {
        "enabled": true,
        "org_owners": true
      }
    }
  }'
```

#### Response example

```json
{
  "id": "alertrule_11111111111111111111111111111111",
  "object": "health.alert_rule",
  "organization_id": "org_example",
  "name": "Production API errors",
  "enabled": true,
  "condition": {
    "type": "error_rate",
    "threshold": 0.05,
    "window_seconds": 300,
    "status_class": "all",
    "status_codes": null
  },
  "filters": {
    "project_ids": [
      "proj_example"
    ],
    "models": [],
    "service_tiers": [],
    "observability_tags": []
  },
  "notifications": {
    "webhook": {
      "enabled": false
    },
    "email": {
      "enabled": true,
      "org_owners": true,
      "project_owners": false,
      "addresses": []
    }
  },
  "version": 1,
  "created_at": 1780000000,
  "updated_at": 1780000000
}
```

## Delete a health alert rule

**delete** `/organization/health/alert_rules/{alert_rule_id}`

Delete an organization-owned health alert rule using its current version.

### Path Parameters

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
curl -X DELETE 'https://api.openai.com/v1/organization/health/alert_rules/alertrule_11111111111111111111111111111111?expected_version=2' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "alertrule_11111111111111111111111111111111",
  "object": "health.alert_rule.deleted",
  "deleted": true
}
```

## List health alert rules

**get** `/organization/health/alert_rules`

List organization-owned health alert rules. Follow next even when a page has no data.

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
curl 'https://api.openai.com/v1/organization/health/alert_rules?limit=20' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "page",
  "data": [],
  "has_more": true,
  "next": "opaque_next_page_token"
}
```

## Retrieve a health alert rule

**get** `/organization/health/alert_rules/{alert_rule_id}`

Retrieve the current configuration of an organization-owned health alert rule.

### Path Parameters

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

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
curl https://api.openai.com/v1/organization/health/alert_rules/alertrule_11111111111111111111111111111111 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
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

## Update a health alert rule

**post** `/organization/health/alert_rules/{alert_rule_id}`

Update an organization-owned health alert rule using its current version. Omitted fields are preserved.

### Path Parameters

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Body Parameters

Content type: `application/json`

- `expected_version: integer`

  `minimum: 1`

- `condition: optional ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  Update settings for the current condition type. To change the type, create a new alert rule.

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

- `enabled: optional boolean`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }`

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

- `name: optional string`

  `minLength: 1`, `maxLength: 256`

- `notifications: optional object { email, webhook }`

  Partially update notification settings. Omitted channels and fields retain their current values. An empty object resets both channels to disabled.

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
curl -X POST https://api.openai.com/v1/organization/health/alert_rules/alertrule_11111111111111111111111111111111 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "expected_version": 1,
    "condition": {
      "type": "error_rate",
      "threshold": 0.03,
      "window_seconds": 300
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

## Domain Types

### Deleted Health Alert Rule

- `DeletedHealthAlertRule object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "health.alert_rule.deleted" (default: "health.alert_rule.deleted")`

    - `"health.alert_rule.deleted"`

### Health Alert Rule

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

# Alerts

## Retrieve a health alert

**get** `/organization/health/alerts/{alert_id}`

Retrieve an immutable trigger or recovery snapshot, retained for 30 days.

### Path Parameters

- `alert_id: string`

  The notification ID from the webhook's data.id.

### Returns

- `HealthAlert object { id, alert_rule_id, created_at, 7 more }`

  - `id: string`

  - `alert_rule_id: string`

  - `created_at: integer`

    Initial notification persistence, in Unix seconds.

  - `dimensions: object { model, project_id, service_tier, 2 more }`

    - `model: string or null`

    - `project_id: string or null`

    - `service_tier: string or null`

    - `http_status: optional integer`

      Independently evaluated 4xx or 5xx code. Omitted for legacy aggregate snapshots and other alert types.

    - `observability_tag: optional string`

  - `measurement: ErrorRate { error_count, request_count, threshold, 2 more }  or PromptCacheHitRate { cached_input_token_count, input_token_count, threshold, 2 more }  or RateLimitUtilization { consecutive_minutes, metric, rate_limit_scope, 3 more }  or ServiceTierFallbackRate { eligible_attempt_count, fallback_count, source_tier, 3 more }`

    - `ErrorRate object { error_count, request_count, threshold, 2 more }`

      - `error_count: integer`

        Requests with dimensions.http_status for per-status rules; all 5xx errors for legacy aggregate snapshots.

      - `request_count: integer`

        All matching requests, including successes and other HTTP statuses.

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `value: number`

    - `PromptCacheHitRate object { cached_input_token_count, input_token_count, threshold, 2 more }`

      - `cached_input_token_count: integer`

      - `input_token_count: integer`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

      - `value: number`

    - `RateLimitUtilization object { consecutive_minutes, metric, rate_limit_scope, 3 more }`

      - `consecutive_minutes: integer`

        Configured consecutive breaching minutes required to trigger.

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `rate_limit_scope: string`

        Enforced quota scope, which can be shared by multiple models.

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

      - `value: number`

        Peak utilization of the enforced bucket in the evaluated minute.

    - `ServiceTierFallbackRate object { eligible_attempt_count, fallback_count, source_tier, 3 more }`

      - `eligible_attempt_count: integer`

        Eligible routing attempts in the evaluated window.

      - `fallback_count: integer`

        Eligible attempts downgraded to standard due to capacity.

      - `source_tier: "fast"`

        Effective requested service tier.

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

      - `value: number`

        Fallback count divided by eligible attempt count.

  - `object: "health.alert" or "service_health.alert"`

    - `"health.alert"`

    - `"service_health.alert"`

  - `occurred_at: integer`

    Evaluated transition time, in Unix seconds.

  - `type: "triggered" or "resolved"`

    - `"triggered"`

    - `"resolved"`

  - `window: object { ended_at, started_at }`

    - `ended_at: integer`

      Exclusive window end, in Unix seconds.

    - `started_at: integer`

      Inclusive window start, in Unix seconds.

  - `group_by: optional array of string`

    Present only on legacy notifications.

### Example

```http
curl https://api.openai.com/v1/organization/health/alerts/alertnotif_11111111111111111111111111111111 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "alert_rule_id": "alert_rule_id",
  "created_at": 0,
  "dimensions": {
    "model": "model",
    "project_id": "project_id",
    "service_tier": "service_tier",
    "http_status": 0,
    "observability_tag": "observability_tag"
  },
  "measurement": {
    "error_count": 0,
    "request_count": 0,
    "threshold": 0,
    "type": "error_rate",
    "value": 0
  },
  "object": "health.alert",
  "occurred_at": 0,
  "type": "triggered",
  "window": {
    "ended_at": 0,
    "started_at": 0
  },
  "group_by": [
    "string"
  ]
}
```

## Domain Types

### Health Alert

- `HealthAlert object { id, alert_rule_id, created_at, 7 more }`

  - `id: string`

  - `alert_rule_id: string`

  - `created_at: integer`

    Initial notification persistence, in Unix seconds.

  - `dimensions: object { model, project_id, service_tier, 2 more }`

    - `model: string or null`

    - `project_id: string or null`

    - `service_tier: string or null`

    - `http_status: optional integer`

      Independently evaluated 4xx or 5xx code. Omitted for legacy aggregate snapshots and other alert types.

    - `observability_tag: optional string`

  - `measurement: ErrorRate { error_count, request_count, threshold, 2 more }  or PromptCacheHitRate { cached_input_token_count, input_token_count, threshold, 2 more }  or RateLimitUtilization { consecutive_minutes, metric, rate_limit_scope, 3 more }  or ServiceTierFallbackRate { eligible_attempt_count, fallback_count, source_tier, 3 more }`

    - `ErrorRate object { error_count, request_count, threshold, 2 more }`

      - `error_count: integer`

        Requests with dimensions.http_status for per-status rules; all 5xx errors for legacy aggregate snapshots.

      - `request_count: integer`

        All matching requests, including successes and other HTTP statuses.

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `value: number`

    - `PromptCacheHitRate object { cached_input_token_count, input_token_count, threshold, 2 more }`

      - `cached_input_token_count: integer`

      - `input_token_count: integer`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

      - `value: number`

    - `RateLimitUtilization object { consecutive_minutes, metric, rate_limit_scope, 3 more }`

      - `consecutive_minutes: integer`

        Configured consecutive breaching minutes required to trigger.

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `rate_limit_scope: string`

        Enforced quota scope, which can be shared by multiple models.

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

      - `value: number`

        Peak utilization of the enforced bucket in the evaluated minute.

    - `ServiceTierFallbackRate object { eligible_attempt_count, fallback_count, source_tier, 3 more }`

      - `eligible_attempt_count: integer`

        Eligible routing attempts in the evaluated window.

      - `fallback_count: integer`

        Eligible attempts downgraded to standard due to capacity.

      - `source_tier: "fast"`

        Effective requested service tier.

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

      - `value: number`

        Fallback count divided by eligible attempt count.

  - `object: "health.alert" or "service_health.alert"`

    - `"health.alert"`

    - `"service_health.alert"`

  - `occurred_at: integer`

    Evaluated transition time, in Unix seconds.

  - `type: "triggered" or "resolved"`

    - `"triggered"`

    - `"resolved"`

  - `window: object { ended_at, started_at }`

    - `ended_at: integer`

      Exclusive window end, in Unix seconds.

    - `started_at: integer`

      Inclusive window start, in Unix seconds.

  - `group_by: optional array of string`

    Present only on legacy notifications.
