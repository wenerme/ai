# Service Ping API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Use this API to interact with the GitLab Service Ping process.

## Export Service Ping data

Exports the JSON payload collected in Service Ping. If no payload data is available in the application cache, it returns an empty response.
If payload data is empty, make sure the [Service Ping feature is enabled](../administration/settings/usage_statistics.md#enable-or-disable-service-ping) and
wait for the cron job to be executed, or generate payload data manually.

Prerequisites:

- You must authenticate with a personal access token that has the `read_service_ping` scope.

```plaintext
GET /usage_data/service_ping
```

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/usage_data/service_ping"
```

Example response:

```json
  "recorded_at": "2024-01-15T23:33:50.387Z",
  "license": {},
  "counts": {
    "assignee_lists": 0,
    "ci_builds": 463,
    "ci_external_pipelines": 0,
    "ci_pipeline_config_auto_devops": 0,
    "ci_pipeline_config_repository": 0,
    "ci_triggers": 0,
    "ci_pipeline_schedules": 0
...
```

### Interpreting `schema_inconsistencies_metric`

The Service Ping JSON payload includes `schema_inconsistencies_metric`. Database schema inconsistencies are expected, and are unlikely to indicate a problem with your instance.

This metric is designed only for troubleshooting ongoing issues, and shouldn't be used as a regular health check. The metric should only be interpreted with
the guidance of GitLab Support. The metric reports the same database schema inconsistencies as the
[database schema checker Rake task](../administration/raketasks/maintenance.md#check-the-database-for-schema-inconsistencies).

For more information, see [issue 467544](https://gitlab.com/gitlab-org/gitlab/-/issues/467544).

## Export metric definitions

- Rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270522) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_metric_definitions`. Disabled by default.

> [!flag]
> The availability of the rate limit is controlled by a feature flag. For more information, see the history.

Exports all metric definitions as a single YAML file, similar to the [Metrics Dictionary](https://metrics.gitlab.com/), for easier importing.

This endpoint has a [rate limit](../rate_limits/non_configurable.md) for each IP address.
Caches can store responses for up to one hour, so after an upgrade, the export might not include new metric definitions right away.

```plaintext
GET /usage_data/metric_definitions
```

Example request:

```shell
curl --request GET \
  --url "https://gitlab.example.com/api/v4/usage_data/metric_definitions"
```

Example response:

```yaml
---
- key_path: redis_hll_counters.search.i_search_paid_monthly
  description: Calculated unique users to perform a search with a paid license enabled
    by month
  product_group: global_search
  value_type: number
  status: active
  time_frame: 28d
  data_source: redis_hll
  tier:
  - premium
  - ultimate
...
```

## List all Service Ping SQL queries

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/57016) in GitLab 13.11.
- [Deployed behind a feature flag](../administration/feature_flags/_index.md) named `usage_data_queries_api`, disabled by default.
- Feature flag `usage_data_queries_api` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/510638) in GitLab 19.5.

Lists all raw SQL queries used to compute Service Ping.
This action is available only for the GitLab instance [Administrator](../user/permissions.md) users.

```plaintext
GET /usage_data/queries
```

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/usage_data/queries"
```

Example response:

```json
{
  "recorded_at": "2021-03-23T06:31:21.267Z",
  "uuid": null,
  "hostname": "localhost",
  "version": "13.11.0-pre",
  "installation_type": "gitlab-development-kit",
  "active_user_count": "SELECT COUNT(\"users\".\"id\") FROM \"users\" WHERE (\"users\".\"state\" IN ('active')) AND (\"users\".\"user_type\" IS NULL OR \"users\".\"user_type\" IN (NULL, 6, 4))",
  "edition": "EE",
  "license_md5": "c701acc03844c45366dd175ef7a4e19c",
  "license_sha256": "366dd175ef7a4e19cc701acc03844c45366dd175ef7a4e19cc701acc03844c45",
  "license_id": null,
  "historical_max_users": 0,
  "licensee": {
    "Name": "John Doe1"
  },
  "license_user_count": null,
  "license_starts_at": "1970-01-01",
  "license_expires_at": "2022-02-23",
  "license_plan": "starter",
  "license_add_ons": {
    "GitLab_FileLocks": 1,
    "GitLab_Auditor_User": 1
  },
  "license_trial": null,
  "license_subscription_id": "0000",
  "license": {},
  "settings": {
    "ldap_encrypted_secrets_enabled": false,
    "operating_system": "mac_os_x-11.2.2"
  },
  "counts": {
    "assignee_lists": "SELECT COUNT(\"lists\".\"id\") FROM \"lists\" WHERE \"lists\".\"list_type\" = 3",
    "boards": "SELECT COUNT(\"boards\".\"id\") FROM \"boards\"",
    "ci_builds": "SELECT COUNT(\"ci_builds\".\"id\") FROM \"ci_builds\" WHERE \"ci_builds\".\"type\" = 'Ci::Build'",
    "ci_internal_pipelines": "SELECT COUNT(\"ci_pipelines\".\"id\") FROM \"ci_pipelines\" WHERE (\"ci_pipelines\".\"source\" IN (1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13) OR \"ci_pipelines\".\"source\" IS NULL)",
    "ci_external_pipelines": "SELECT COUNT(\"ci_pipelines\".\"id\") FROM \"ci_pipelines\" WHERE \"ci_pipelines\".\"source\" = 6",
    "ci_pipeline_config_auto_devops": "SELECT COUNT(\"ci_pipelines\".\"id\") FROM \"ci_pipelines\" WHERE \"ci_pipelines\".\"config_source\" = 2",
    "ci_pipeline_config_repository": "SELECT COUNT(\"ci_pipelines\".\"id\") FROM \"ci_pipelines\" WHERE \"ci_pipelines\".\"config_source\" = 1",
    "ci_runners": "SELECT COUNT(\"ci_runners\".\"id\") FROM \"ci_runners\"",
...
```

## List all non-SQL metrics

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/57050) in GitLab 13.11.
- [Deployed behind a feature flag](../administration/feature_flags/_index.md), named `usage_data_non_sql_metrics`, disabled by default.
- Feature flag `usage_data_non_sql_metrics` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/510637) in GitLab 19.5.

Lists all non-SQL metrics data used in the Service ping.
This action is available only for the GitLab instance [Administrator](../user/permissions.md) users.

```plaintext
GET /usage_data/non_sql_metrics
```

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/usage_data/non_sql_metrics"
```

Sample response:

```json
{
  "recorded_at": "2021-03-26T07:04:03.724Z",
  "uuid": null,
  "hostname": "localhost",
  "version": "13.11.0-pre",
  "installation_type": "gitlab-development-kit",
  "active_user_count": -3,
  "edition": "EE",
  "license_md5": "bb8cd0d8a6d9569ff3f70b8927a1f949",
  "license_sha256": "366dd175ef7a4e19cc701acc03844c45366dd175ef7a4e19cc701acc03844c45",
  "license_id": null,
  "historical_max_users": 0,
  "licensee": {
    "Name": "John Doe1"
  },
  "license_user_count": null,
  "license_starts_at": "1970-01-01",
  "license_expires_at": "2022-02-26",
  "license_plan": "starter",
  "license_add_ons": {
    "GitLab_FileLocks": 1,
    "GitLab_Auditor_User": 1
  },
  "license_trial": null,
  "license_subscription_id": "0000",
  "license": {},
  "settings": {
    "ldap_encrypted_secrets_enabled": false,
    "operating_system": "mac_os_x-11.2.2"
  },
...
```

## Track internal events

- Rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264988) in GitLab 19.6 [with a flag](../administration/feature_flags/_index.md) named `rate_limit_track_internal_events`. Disabled by default.
- Rejection of AI events when a write buffer reaches 80% of its capacity [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273892) in GitLab 19.7 [with a flag](../administration/feature_flags/_index.md) named `ai_usage_events_buffer_admission`. Disabled by default.

> [!flag]
> The availability of the rate limit and of the AI event rejection is controlled by feature flags.
> For more information, see the history.

Tracks internal events in the GitLab instance.

The `/track_event` and `/track_events` endpoints share a single rate limit for each user.
The limit is 200 events every minute.
Each event counts toward the limit individually,
so a `/track_events` request counts one unit for each event in the array.
When you exceed the limit, the endpoint returns
[`429 Too Many Requests`](rest/troubleshooting.md#status-codes).

Requests that contain at least one AI usage event can also return `429 Too Many Requests`.
This happens when any write buffer for AI usage events reaches 80% of its capacity.
The response has a `Retry-After` header of 180 seconds.
No event in the request is recorded, so you can resend the whole request after the delay.
Requests without AI usage events are not affected.

Prerequisites:

- You must authenticate with a personal access token that has either the `api` or `ai_workflows` scopes.

```plaintext
POST /usage_data/track_event
```

To track events to Snowplow, set the `send_to_snowplow` parameter to `true`.

Example request:

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
     --header "Content-Type: application/json" \
     --request POST \
     --data '{
       "event": "mr_name_changed",
       "send_to_snowplow": true,
       "namespace_id": 1,
       "project_id": 1,
       "additional_properties": {
         "lang": "eng"
       }
     }' \
     --url "https://gitlab.example.com/api/v4/usage_data/track_event"
```

If multiple events tracking is required, send an array of events to the `/track_events` endpoint:

```shell
curl --header "PRIVATE-TOKEN: <your_access_token>" \
     --header "Content-Type: application/json" \
     --request POST \
     --data '{
       "events": [
         {
           "event": "mr_name_changed",
           "namespace_id": 1,
           "project_id": 1,
           "additional_properties": {
             "lang": "eng"
           }
         },
         {
           "event": "mr_name_changed",
           "namespace_id": 2,
           "project_id": 2,
           "additional_properties": {
             "lang": "eng"
           }
         }
       ]
     }' \
     --url "https://gitlab.example.com/api/v4/usage_data/track_events"
```
