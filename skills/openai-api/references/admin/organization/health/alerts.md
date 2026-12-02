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
