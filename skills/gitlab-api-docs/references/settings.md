# Application settings API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Use this API to interact with the
[application settings](#available-settings)
for your GitLab instance.

Changes to your application settings are subject to caching and might not immediately take effect.
By default, GitLab caches application settings for 60 seconds.
For information on how to control the application settings cache for an instance, see [Application cache interval](../administration/application_settings_cache.md).

Prerequisites:

- You must have administrator access to the instance.

## Retrieve details on current application settings

Retrieves details on the current [application settings](#available-settings) for this GitLab instance.

```plaintext
GET /application/settings
```

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/application/settings"
```

Example response:

```json
{
  "default_projects_limit" : 100000,
  "signup_enabled" : true,
  "id" : 1,
  "default_branch_protection" : 2,
  "default_branch_protection_defaults": {
        "allowed_to_push": [
            {
                "access_level": 40
            }
        ],
        "allow_force_push": false,
        "allowed_to_merge": [
            {
                "access_level": 40
            }
        ]
    },
  "default_preferred_language" : "en",
  "deletion_adjourned_period": 7,
  "failed_login_attempts_unlock_period_in_minutes": 30,
  "restricted_visibility_levels" : [],
  "sign_in_restrictions": {},
  "password_authentication_enabled_for_web" : true,
  "after_sign_out_path" : null,
  "max_attachment_size" : 100,
  "max_decompressed_archive_size": 25600,
  "max_export_size": 50,
  "max_import_size": 50,
  "max_import_record_size": 50,
  "max_import_remote_file_size": 10240,
  "max_login_attempts": 3,
  "user_oauth_applications" : true,
  "updated_at" : "2016-01-04T15:44:55.176Z",
  "session_expire_delay" : 10080,
  "home_page_url" : null,
  "default_snippet_visibility" : "private",
  "outbound_local_requests_whitelist": [],
  "domain_allowlist" : [],
  "domain_denylist_enabled" : false,
  "domain_denylist" : [],
  "created_at" : "2016-01-04T15:44:55.176Z",
  "default_ci_config_path" : null,
  "default_project_visibility" : "private",
  "default_group_visibility" : "private",
  "gravatar_enabled" : true,
  "container_expiration_policies_enable_historic_entries": true,
  "container_registry_cleanup_tags_service_max_list_size": 200,
  "container_registry_delete_tags_service_timeout": 250,
  "container_registry_expiration_policies_caching": true,
  "container_registry_expiration_policies_worker_capacity": 4,
  "container_registry_token_expire_delay": 5,
  "oauth_access_token_expires_in": 7200,
  "decompress_archive_file_timeout": 210,
  "repository_storages_weighted": {"default": 100},
  "plantuml_enabled": false,
  "plantuml_url": null,
  "diagramsnet_enabled": true,
  "diagramsnet_url": "https://embed.diagrams.net",
  "kroki_enabled": false,
  "kroki_url": null,
  "terminal_max_session_time": 0,
  "polling_interval_multiplier": 1.0,
  "rsa_key_restriction": 0,
  "dsa_key_restriction": 0,
  "ecdsa_key_restriction": 0,
  "ed25519_key_restriction": 0,
  "ecdsa_sk_key_restriction": 0,
  "ed25519_sk_key_restriction": 0,
  "mldsa44_ed25519_key_restriction": 0,
  "first_day_of_week": 0,
  "enforce_terms": true,
  "terms": "Hello world!",
  "inactive_resource_access_tokens_delete_after_days": 30,
  "performance_bar_allowed_group_id": 42,
  "user_show_add_ssh_key_message": true,
  "allow_account_deletion": true,
  "updating_name_disabled_for_users": false,
  "local_markdown_version": 0,
  "allow_local_requests_from_hooks_and_services": true,
  "allow_local_requests_from_web_hooks_and_services": true,
  "allow_local_requests_from_system_hooks": false,
  "asset_proxy_enabled": true,
  "asset_proxy_url": "https://assets.example.com",
  "asset_proxy_whitelist": ["example.com", "*.example.com", "your-instance.com"],
  "asset_proxy_allowlist": ["example.com", "*.example.com", "your-instance.com"],
  "maven_package_requests_forwarding": true,
  "npm_package_requests_forwarding": true,
  "pypi_package_requests_forwarding": true,
  "rubygems_package_requests_forwarding": false,
  "snippet_size_limit": 52428800,
  "issues_create_limit": 300,
  "raw_blob_request_limit": 300,
  "raw_blob_request_limit_unauthenticated": 800,
  "wiki_page_max_content_bytes": 5242880,
  "require_admin_approval_after_user_signup": false,
  "require_personal_access_token_expiry": true,
  "personal_access_token_prefix": "glpat-",
  "rate_limiting_response_text": null,
  "keep_latest_artifact": true,
  "admin_mode": false,
  "floc_enabled": false,
  "external_pipeline_validation_service_timeout": null,
  "external_pipeline_validation_service_token": null,
  "external_pipeline_validation_service_url": null,
  "jira_connect_application_key": null,
  "jira_connect_public_key_storage_enabled": false,
  "jira_connect_proxy_url": null,
  "jira_connect_additional_audience_url": null,
  "jira_connect_domain_allowlist": [],
  "silent_mode_enabled": false,
  "package_registry_allow_anyone_to_pull_option": true,
  "bulk_import_max_download_file_size": 5120,
  "project_jobs_api_rate_limit": 600,
  "runner_jobs_request_api_limit": 2000,
  "runner_jobs_patch_trace_api_limit": 200,
  "runner_jobs_endpoints_api_limit": 200,
  "runner_manager_creation_limit": 1000,
  "security_txt_content": null,
  "security_scan_stale_after_days": 90,
  "bulk_import_concurrent_pipeline_batch_limit": 25,
  "concurrent_relation_batch_export_limit": 25,
  "concurrent_relation_export_limit": 25,
  "relation_export_batch_size": 50,
  "concurrent_github_import_jobs_limit": 1000,
  "concurrent_bitbucket_import_jobs_limit": 100,
  "concurrent_bitbucket_server_import_jobs_limit": 100,
  "concurrent_pull_request_import_jobs_limit": 200,
  "import_jobs_concurrency_limit": 100,
  "silent_admin_exports_enabled": false,
  "top_level_group_creation_enabled": true,
  "disable_invite_members": false,
  "enforce_pipl_compliance": true,
  "model_prompt_cache_enabled": true,
  "lock_model_prompt_cache_enabled": false
}
```

Users on [GitLab Premium or Ultimate](https://about.gitlab.com/pricing/) may also see
these parameters:

- `allow_all_integrations`
- `allowed_integrations`
- `audit_events_api_limit`
- `default_project_deletion_protection`
- `delete_unconfirmed_users`
- `dependency_scanning_sbom_scan_api_download_limit`
- `dependency_scanning_sbom_scan_api_upload_limit`
- `disable_personal_access_tokens`
- `duo_agent_platform_enabled`
- `duo_project_memory_enabled`
- `duo_availability`
- `duo_features_enabled`
- `duo_remote_flows_enabled`
- `elasticsearch_index_settings`
- `file_template_project_id`
- `geo_node_allowed_ips`
- `geo_status_timeout`
- `group_audit_events_api_limit`
- `group_owners_can_manage_default_branch_protection`
- `lock_duo_features_enabled`
- `project_audit_events_api_limit`
- `scan_execution_policies_action_limit`
- `scan_execution_policies_schedule_limit`
- `secret_push_protection_available`
- `security_approval_policies_limit`
- `security_policy_global_group_approvers_enabled`
- `unconfirmed_users_delete_after_days`
- `use_clickhouse_for_analytics`
- `virtual_registries_endpoints_api_limit`
- `project_secrets_limit`
- `group_secrets_limit`
- `security_mr_report_cache_lifetime_minutes`
- `security_scan_stale_after_days`
- `service_access_tokens_expiration_enforced`

```json
{
  "allow_all_integrations": true,
  "allowed_integrations": [],
  "default_project_deletion_protection": false,
  "disable_personal_access_tokens": false,
  "duo_features_enabled": true,
  "elasticsearch_index_settings": [
    {
      "alias_name": "gitlab-production",
      "number_of_shards": 5,
      "number_of_replicas": 1
    }
  ],
  "file_template_project_id": 1,
  "geo_node_allowed_ips": "0.0.0.0/0, ::/0",
  "group_owners_can_manage_default_branch_protection": true,
  "id": 1,
  "lock_duo_features_enabled": false,
  "signup_enabled": true,
  "virtual_registries_endpoints_api_limit": 4000,
  "project_secrets_limit": 100,
  "group_secrets_limit": 500
  ...
}
```

## Update application settings

- `default_branch_protection` [deprecated](https://gitlab.com/gitlab-org/gitlab/-/issues/408314) in GitLab 17.0. Use `default_branch_protection_defaults` instead.
- `ai_governance_dap_dashboard_enabled`, `ai_governance_external_agents_dashboard_enabled`, `ai_governance_mcp_auditing_enabled`, and their `lock_` settings [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `ai_governance_settings_page`. Disabled by default.

Updates the current [application settings](#available-settings) for this GitLab instance.

```plaintext
PUT /application/settings
```

```shell
curl --request PUT \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/application/settings" \
  --data "signup_enabled=false" \
  --data "default_project_visibility=internal"
```

Example response:

```json
{
  "id": 1,
  "default_projects_limit": 100000,
  "default_preferred_language": "en",
  "failed_login_attempts_unlock_period_in_minutes": 30,
  "signup_enabled": false,
  "password_authentication_enabled_for_web": true,
  "gravatar_enabled": true,
  "created_at": "2015-06-12T15:51:55.432Z",
  "updated_at": "2015-06-30T13:22:42.210Z",
  "home_page_url": "",
  "default_branch_protection": 2,
  "default_branch_protection_defaults": {
    "allowed_to_push": [
        {
            "access_level": 40
        }
    ],
    "allow_force_push": false,
    "allowed_to_merge": [
        {
            "access_level": 40
        }
    ]
  },
  "restricted_visibility_levels": [],
  "sign_in_restrictions": {},
  "max_attachment_size": 100,
  "max_decompressed_archive_size": 25600,
  "max_export_size": 50,
  "max_import_size": 50,
  "max_import_record_size": 50,
  "max_import_remote_file_size": 10240,
  "max_login_attempts": 3,
  "session_expire_delay": 10080,
  "default_ci_config_path" : null,
  "default_project_visibility": "internal",
  "default_snippet_visibility": "private",
  "default_group_visibility": "private",
  "outbound_local_requests_whitelist": [],
  "domain_allowlist": [],
  "domain_denylist_enabled" : false,
  "domain_denylist" : [],
  "external_authorization_service_enabled": true,
  "external_authorization_service_url": "https://authorize.me",
  "external_authorization_service_default_label": "default",
  "external_authorization_service_timeout": 0.5,
  "user_oauth_applications": true,
  "after_sign_out_path": "",
  "container_expiration_policies_enable_historic_entries": true,
  "container_registry_cleanup_tags_service_max_list_size": 200,
  "container_registry_delete_tags_service_timeout": 250,
  "container_registry_expiration_policies_caching": true,
  "container_registry_expiration_policies_worker_capacity": 4,
  "container_registry_token_expire_delay": 5,
  "oauth_access_token_expires_in": 7200,
  "decompress_archive_file_timeout": 210,
  "package_registry_cleanup_policies_worker_capacity": 2,
  "plantuml_enabled": false,
  "plantuml_url": null,
  "diagramsnet_enabled": true,
  "diagramsnet_url": "https://embed.diagrams.net",
  "terminal_max_session_time": 0,
  "polling_interval_multiplier": 1.0,
  "rsa_key_restriction": 0,
  "dsa_key_restriction": 0,
  "ecdsa_key_restriction": 0,
  "ed25519_key_restriction": 0,
  "ecdsa_sk_key_restriction": 0,
  "ed25519_sk_key_restriction": 0,
  "mldsa44_ed25519_key_restriction": 0,
  "first_day_of_week": 0,
  "enforce_terms": true,
  "terms": "Hello world!",
  "inactive_resource_access_tokens_delete_after_days": 30,
  "performance_bar_allowed_group_id": 42,
  "user_show_add_ssh_key_message": true,
  "file_template_project_id": 1,
  "local_markdown_version": 0,
  "asset_proxy_enabled": true,
  "asset_proxy_url": "https://assets.example.com",
  "asset_proxy_allowlist": ["example.com", "*.example.com", "your-instance.com"],
  "globally_allowed_ips": "",
  "geo_node_allowed_ips": "0.0.0.0/0, ::/0",
  "allow_local_requests_from_hooks_and_services": true,
  "allow_local_requests_from_web_hooks_and_services": true,
  "allow_local_requests_from_system_hooks": false,
  "maven_package_requests_forwarding": true,
  "npm_package_requests_forwarding": true,
  "pypi_package_requests_forwarding": true,
  "rubygems_package_requests_forwarding": false,
  "snippet_size_limit": 52428800,
  "issues_create_limit": 300,
  "raw_blob_request_limit": 300,
  "raw_blob_request_limit_unauthenticated": 800,
  "release_evidence_collections_limit_per_user": 10,
  "release_writes_limit_per_project": 300,
  "release_writes_limit_per_user": 600,
  "wiki_page_max_content_bytes": 5242880,
  "require_admin_approval_after_user_signup": false,
  "require_personal_access_token_expiry": true,
  "personal_access_token_prefix": "glpat-",
  "rate_limiting_response_text": null,
  "keep_latest_artifact": true,
  "admin_mode": false,
  "external_pipeline_validation_service_timeout": null,
  "external_pipeline_validation_service_token": null,
  "external_pipeline_validation_service_url": null,
  "can_create_group": false,
  "jira_connect_application_key": "123",
  "jira_connect_public_key_storage_enabled": true,
  "jira_connect_proxy_url": "http://gitlab.example.com",
  "jira_connect_domain_allowlist": ["example.atlassian.net"],
  "user_defaults_to_private_profile": true,
  "projects_api_rate_limit_unauthenticated": 400,
  "runner_jobs_request_api_limit": 2000,
  "runner_jobs_patch_trace_api_limit": 200,
  "runner_jobs_endpoints_api_limit": 200,
  "runner_manager_creation_limit": 1000,
  "users_api_limit_followers": 100,
  "users_api_limit_following": 100,
  "users_api_limit_status": 240,
  "users_api_limit_ssh_keys": 120,
  "users_api_limit_ssh_key": 120,
  "users_api_limit_gpg_keys": 120,
  "users_api_limit_gpg_key": 120,
  "gitlab_shell_operation_per_actor_limit": 6000,
  "git_push_per_project_limit": 600,
  "group_hooks_create_limit": 10,
  "discussions_resolve_limit": 0,
  "merge_requests_create_limit": 0,
  "environment_delete_rows_limit_per_user": 20000,
  "feature_flag_user_list_write_bytes_limit_per_user": 16777216,
  "merge_requests_merge_ref_limit": 0,
  "merge_requests_rebase_limit": 0,
  "draft_notes_create_limit": 0,
  "notes_update_limit": 0,
  "pages_domain_create_limit": 50,
  "pages_domain_verify_limit": 5,
  "merge_requests_read_diffs_limit": 300,
  "project_value_stream_analytics_limit": 0,
  "value_stream_stage_metrics_limit": 0,
  "project_hooks_create_limit": 5,
  "system_hooks_create_limit": 5,
  "web_hook_event_resend_limit": 5,
  "web_hook_test_limit": 5,
  "github_gists_import_limit": 6,
  "bitbucket_server_import_limit": 6,
  "gitea_import_limit": 6,
  "silent_mode_enabled": false,
  "security_policy_global_group_approvers_enabled": true,
  "security_approval_policies_limit": 5,
  "scan_execution_policies_action_limit": 0,
  "scan_execution_policies_schedule_limit": 0,
  "package_registry_allow_anyone_to_pull_option": true,
  "bulk_import_max_download_file_size": 5120,
  "project_jobs_api_rate_limit": 600,
  "security_txt_content": null,
  "security_scan_stale_after_days": 90,
  "bulk_import_concurrent_pipeline_batch_limit": 25,
  "concurrent_relation_batch_export_limit": 25,
  "concurrent_relation_export_limit": 25,
  "relation_export_batch_size": 50,
  "downstream_pipeline_trigger_limit_per_project_user_sha": 0,
  "pipeline_cancel_limit_per_user_project": 120,
  "pipeline_retry_limit_per_user_project": 200,
  "runner_job_list_completed_statuses_limit_per_user": 330,
  "runner_job_list_project_filtered_limit_per_user": 330,
  "runner_manager_list_limit_per_user": 300000,
  "pipeline_schedule_management_limit_per_user": 300,
  "pipeline_trigger_management_limit_per_user": 300,
  "job_retry_limit_per_user_project": 320,
  "job_play_limit_per_user_project": 200,
  "pipeline_delete_limit_per_user_project": 400,
  "job_erase_limit_per_user_project": 400,
  "job_cancel_limit_per_user_project": 150,
  "concurrent_github_import_jobs_limit": 1000,
  "concurrent_bitbucket_import_jobs_limit": 100,
  "concurrent_bitbucket_server_import_jobs_limit": 100,
  "concurrent_pull_request_import_jobs_limit": 200,
  "import_jobs_concurrency_limit": 100,
  "silent_admin_exports_enabled": false,
  "enforce_pipl_compliance": true
}
```

Users on [GitLab Premium or Ultimate](https://about.gitlab.com/pricing/) may also see
these parameters:

- `allow_all_integrations`
- `allowed_integrations`
- `audit_events_api_limit`
- `group_audit_events_api_limit`
- `project_audit_events_api_limit`
- `group_owners_can_manage_default_branch_protection`
- `file_template_project_id`
- `geo_node_allowed_ips`
- `geo_status_timeout`
- `default_project_deletion_protection`
- `disable_personal_access_tokens`
- `security_policy_global_group_approvers_enabled`
- `security_approval_policies_limit`
- `scan_execution_policies_action_limit`
- `scan_execution_policies_schedule_limit`
- `delete_unconfirmed_users`
- `unconfirmed_users_delete_after_days`
- `duo_agent_platform_enabled`
- `duo_project_memory_enabled`
- `duo_availability`
- `duo_features_enabled`
- `lock_duo_features_enabled`
- `use_clickhouse_for_analytics`
- `virtual_registries_endpoints_api_limit`
- `lock_memberships_to_saml`
- `security_mr_report_cache_lifetime_minutes`
- `security_scan_stale_after_days`
- `service_access_tokens_expiration_enforced`

Example responses:

```json
  "file_template_project_id": 1,
  "geo_node_allowed_ips": "0.0.0.0/0, ::/0",
  "duo_features_enabled": true,
  "lock_duo_features_enabled": false,
  "allow_all_integrations": true,
  "allowed_integrations": [],
  "virtual_registries_endpoints_api_limit": 4000
```

## Available settings

In general, all settings are optional. When enabling some settings, you might also need
to configure other related settings. These requirements are in the `Required` column of the following table.

| Attribute                                | Type             | Required                             | Description |
|------------------------------------------|------------------|:------------------------------------:|-------------|
| `admin_mode`                             | boolean          | no                                   | Require administrators to enable Admin Mode by re-authenticating for administrative tasks. |
| `admin_notification_email`               | string           | no                                   | Deprecated: Use `abuse_notification_email` instead. If set, [abuse reports](../administration/review_abuse_reports.md) are sent to this address. Abuse reports are always available in the **Admin** area. |
| `abuse_notification_email`               | string           | no                                   | If set, [abuse reports](../administration/review_abuse_reports.md) are sent to this address. Abuse reports are always available in the **Admin** area. |
| `dast_configuration_show_limit`          | integer          | no                                   | Maximum number of views every minute of the DAST configuration page for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `10`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272432) in GitLab 19.7. Applies only when the `dast_configuration_rate_limit` feature flag is enabled. |
| `notify_on_unknown_sign_in`              | boolean          | no                                   | Enable sending notification if sign in from unknown IP address happens. |
| `after_sign_out_path`                    | string           | no                                   | Where to redirect users after logout. |
| `email_restrictions_enabled`             | boolean          | no                                   | Prevent new users from creating an account by email. |
| `email_restrictions`                     | string           | required by: `email_restrictions_enabled` | Regular expression that is checked against the email used during registration. |
| `after_sign_up_text`                     | string           | no                                   | Text shown to the user after signing up. |
| `ai_action_api_rate_limit`               | integer          | no                                   | Maximum number of requests allowed to the `aiAction` GraphQL mutation for each user every eight hours. Default: `160`. Must be greater than `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/149945) in GitLab 17.2. |
| `ai_audit_events_storage_enabled`        | boolean          | no                                   | Indicates whether AI audit events are stored for all groups and projects. Default: `false`. Changing the value updates all groups and projects. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/635618) in GitLab 19.7. |
| `ai_governance_dap_dashboard_enabled`    | boolean          | no                                   | Indicates whether the AI Governance dashboard for GitLab Duo Agent Platform is turned on for all groups and projects. Default: `false`. Changing the value updates all groups and projects. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7. Takes effect only when the `ai_governance_session_gate` feature flag is enabled. Until then, AI audit event storage follows `ai_audit_events_storage_enabled`. For more information, see [AI Governance settings](../user/ai-governance/settings.md). |
| `ai_governance_enabled`                  | boolean          | no                                   | Indicates whether AI Governance is turned on for all groups and projects. Default: `false`. Changing the value updates all groups and projects. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/635618) in GitLab 19.7. |
| `ai_governance_external_agents_dashboard_enabled`    | boolean          | no                                   | Indicates whether the AI Governance dashboard for external agents is turned on for all groups and projects. Default: `false`. Changing the value updates all groups and projects. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7. Takes effect only when the `ai_governance_session_gate` feature flag is enabled. When the flag is off, the  setting on the top-level group controls whether GitLab captures external agent sessions. AI audit event storage follows `ai_audit_events_storage_enabled` while the flag is off. For more information, see [AI Governance settings](../user/ai-governance/settings.md). |
| `ai_governance_mcp_auditing_enabled`     | boolean          | no                                   | Indicates whether MCP auditing is turned on for all groups and projects. Default: `false`. Changing the value updates all groups and projects. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7. Takes effect only when the `ai_governance_session_gate` feature flag is enabled. Until then, AI audit event storage follows `ai_audit_events_storage_enabled`. For more information, see [AI Governance settings](../user/ai-governance/settings.md). |
| `lock_ai_audit_events_storage_enabled`   | boolean          | no                                   | Indicates whether the `ai_audit_events_storage_enabled` setting is enforced for all groups and projects. Default: `false`. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/635618) in GitLab 19.7. |
| `lock_ai_governance_dap_dashboard_enabled` | boolean        | no                                   | Indicates whether the `ai_governance_dap_dashboard_enabled` setting is enforced for all groups and projects. Default: `false`. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7. For more information, see [AI Governance settings](../user/ai-governance/settings.md). |
| `lock_ai_governance_enabled`             | boolean          | no                                   | Indicates whether the `ai_governance_enabled` setting is enforced for all groups and projects. Default: `false`. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/635618) in GitLab 19.7. |
| `lock_ai_governance_external_agents_dashboard_enabled` | boolean        | no                                   | Indicates whether the `ai_governance_external_agents_dashboard_enabled` setting is enforced for all groups and projects. Default: `false`. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7. For more information, see [AI Governance settings](../user/ai-governance/settings.md). |
| `lock_ai_governance_mcp_auditing_enabled` | boolean         | no                                   | Indicates whether the `ai_governance_mcp_auditing_enabled` setting is enforced for all groups and projects. Default: `false`. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7. For more information, see [AI Governance settings](../user/ai-governance/settings.md). |
| `akismet_api_key`                        | string           | required by: `akismet_enabled`       | API key for Akismet spam protection. |
| `akismet_enabled`                        | boolean          | no                                   | (**If enabled, requires**: `akismet_api_key`) Enable or disable Akismet spam protection. |
| `allow_all_integrations`                 | boolean          | no                                   | When `false`, only integrations in `allowed_integrations` are allowed on the instance. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/500610) in GitLab 17.6. |
| `allowed_integrations`                   | array of strings | no                                   | When `allow_all_integrations` is `false`, only integrations in this list are allowed on the instance. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/500610) in GitLab 17.6. |
| `allow_account_deletion`                 | boolean          | no                                   | Set to `true` to allow users to delete their accounts. Premium and Ultimate only. |
| `allow_group_owners_to_manage_ldap`      | boolean          | no                                   | Set to `true` to allow group owners to manage LDAP. Premium and Ultimate only. |
| `allow_local_requests_from_hooks_and_services` | boolean    | no                                   | (Deprecated: Use `allow_local_requests_from_web_hooks_and_services` instead) Allow requests to the local network from webhooks and integrations. |
| `allow_local_requests_from_system_hooks` | boolean          | no                                   | Allow requests to the local network from system hooks. |
| `allow_local_requests_from_web_hooks_and_services` | boolean | no                                  | Allow requests to the local network from webhooks and integrations. |
| `allow_project_creation_for_guest_and_below` | boolean      | no                                   | Indicates whether users assigned up to the Guest role can create groups and personal projects. Defaults to `true`. |
| `allow_runner_registration_token`        | boolean          | no                                   | Allow using a registration token to create a runner. Defaults to `true`. |
| `archive_builds_in_human_readable`       | string           | no                                   | Set the duration for which the jobs are considered as old and expired. After that time passes, the jobs are archived and no longer able to be retried. Make it empty to never expire jobs. It has to be no less than 1 day, for example: `15 days`, `1 month`, `2 years`. |
| `asset_proxy_enabled`                    | boolean          | no                                   | (**If enabled, requires**: `asset_proxy_url`) Enable proxying of assets. GitLab restart is required to apply changes. |
| `asset_proxy_secret_key`                 | string           | no                                   | Shared secret with the asset proxy server. GitLab restart is required to apply changes. |
| `asset_proxy_url`                        | string           | no                                   | URL of the asset proxy server. GitLab restart is required to apply changes. |
| `asset_proxy_whitelist`                  | string or array of strings | no                         | (Deprecated: Use `asset_proxy_allowlist` instead) Assets that match these domains are not proxied. Wildcards allowed. Your GitLab installation URL is automatically allowlisted. GitLab restart is required to apply changes. |
| `asset_proxy_allowlist`                  | string or array of strings | no                         | Assets that match these domains are not proxied. Wildcards allowed. Your GitLab installation URL is automatically allowlisted. GitLab restart is required to apply changes. |
| `audit_events_api_limit`                 | integer          | no                                   | Maximum number of requests to the [instance audit events API](audit_events.md#instance-audit-events) every minute for each user. Default: 200. Set to `0` to disable the rate limit. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/248055) in GitLab 19.4. |
| `authn_data_retention_cleanup_enabled`   | boolean          | no                                   | If `true`, runs cleanup workers that permanently delete authentication login history older than one year, previously revoked OAuth access tokens and grants older than one month, and delivered IAM outbox rows older than seven days. Default value: `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/579002) in GitLab 18.7. Deletion of delivered IAM outbox rows [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/648627) in GitLab 19.8. |
| `authorized_keys_enabled`                | boolean          | no                                   | By default, the `authorized_keys` file supports Git over SSH without additional configuration. GitLab can be optimized to authenticate SSH keys via the database file. Only disable this if you have configured your OpenSSH server to use the AuthorizedKeysCommand. |
| `auto_accept_awarded_achievements`       | boolean          | no                                   | If `true`, newly awarded achievements are accepted automatically and appear on user profiles immediately. Does not affect achievements awarded before this setting is enabled. Recipients can still hide any achievement. Default value: `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/607750) in GitLab 19.4. |
| `auto_devops_domain`                     | string           | no                                   | Specify a domain to use by default for every project's Auto Review Apps and Auto Deploy stages. |
| `auto_devops_enabled`                    | boolean          | no                                   | Enable Auto DevOps for projects by default. It automatically builds, tests, and deploys applications based on a predefined CI/CD configuration. |
| `autocomplete_users_limit`               | integer          | no                                   | Maximum number of authenticated requests every minute to the `GET /autocomplete/users` endpoint. |
| `autocomplete_users_unauthenticated_limit` | integer          | no                                   | Maximum number of unauthenticated requests every minute to the `GET /autocomplete/users` endpoint. |
| `automatic_purchased_storage_allocation` | boolean          | no                                   | Enabling this permits automatic allocation of purchased storage in a namespace. Relevant only to EE distributions. |
| `billed_users_scan_per_day_limit` | integer | no | Maximum number of requests that calculate billable users every day for each user in each top-level group. Default: `20000`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271937) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_billed_users_scan_rate_limits`. Disabled by default. |
| `billed_users_scan_per_hour_limit` | integer | no | Maximum number of requests that calculate billable users every hour for each user in each top-level group. Default: `2500`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271937) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_billed_users_scan_rate_limits`. Disabled by default. |
| `billed_users_scan_per_minute_limit` | integer | no | Maximum number of requests that calculate billable users every minute for each user in each top-level group. Default: `500`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271937) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_billed_users_scan_rate_limits`. Disabled by default. |
| `bitbucket_server_import_limit` | integer | no | Maximum number of Bitbucket Server repository list requests every minute for each user when importing. Default: `6`. Set to `0` to disable the rate limit. See [Change an import or export rate limit](../administration/settings/import_export_rate_limits.md#change-an-import-or-export-rate-limit). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277692) in GitLab 19.7. |
| `budget_cap_update_per_day_limit` | integer | no | Maximum number of `upsertUserBudgetCapOverrides` and `upsertFlatUserCap` GraphQL mutation calls every day for each user. Default: `20000`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268308) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_budget_cap_rate_limits`. Disabled by default. |
| `budget_cap_update_per_hour_limit` | integer | no | Maximum number of `upsertUserBudgetCapOverrides` and `upsertFlatUserCap` GraphQL mutation calls every hour for each user. Default: `1000`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268308) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_budget_cap_rate_limits`. Disabled by default. |
| `budget_cap_update_per_minute_limit` | integer | no | Maximum number of `upsertUserBudgetCapOverrides` and `upsertFlatUserCap` GraphQL mutation calls every minute for each user. Default: `150`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268308) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_budget_cap_rate_limits`. Disabled by default. |
| `bulk_import_enabled`                    | boolean          | no                                   | Enable migrating GitLab groups by direct transfer. Setting also [available](../administration/settings/import_and_export_settings.md#enable-migration-of-groups-and-projects-by-direct-transfer) in the **Admin** area. |
| `offline_transfer_exports_enabled`       | boolean          | no                                   | Enable exporting GitLab groups and projects by offline transfer. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/588971) in GitLab 19.3. |
| `offline_transfer_imports_enabled`       | boolean          | no                                   | Enable importing GitLab groups and projects by offline transfer. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/588971) in GitLab 19.3. |
| `bulk_import_max_download_file_size`     | integer          | no                                   | Maximum download file size when importing from source GitLab instances by direct transfer. |
| `allow_bypass_placeholder_confirmation`  | boolean          | no                                   | Skip confirmation when administrators reassign placeholder users. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/534330) in GitLab 18.0. |
| `allow_s3_compatible_storage_for_offline_transfer` | boolean | no                                  | Allow S3-compatible object storage for offline transfer. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/579705) in GitLab 18.9. |
| `allow_application_default_credentials_for_offline_transfer` | boolean | no                        | Allow Google Cloud Application Default Credentials for offline transfer. Even when enabled, only administrators can use these credentials, and the bucket name must start with `gitlab-offline-transfer-`. Has no effect on GitLab.com. For more information, see [Allow application default credentials for offline transfer](../administration/settings/import_and_export_settings.md#allow-application-default-credentials-for-offline-transfer). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/602489) in GitLab 19.3. |
| `built_in_project_templates_enabled`     | boolean          | no                                   | Enable built-in project templates when users create projects. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/235284) in GitLab 19.0 [with a feature flag](../administration/feature_flags/_index.md) named `use_built_in_project_templates_enabled`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/593623) in GitLab 19.2. Feature flag `use_built_in_project_templates_enabled` removed. |
| `lock_built_in_project_templates_enabled` | boolean         | no                                   | Enforce the `built_in_project_templates_enabled` setting for all groups. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/235284) in GitLab 19.0 [with a feature flag](../administration/feature_flags/_index.md) named `use_built_in_project_templates_enabled`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/593623) in GitLab 19.2. Feature flag `use_built_in_project_templates_enabled` removed. |
| `can_create_group`                       | boolean          | no                                   | Indicates whether users can create top-level groups. Defaults to `true`. |
| `check_namespace_plan`                   | boolean          | no                                   | Enabling this makes only licensed EE features available to projects if the project namespace's plan includes the feature or if the project is public. Premium and Ultimate only. |
| `ci_delete_pipelines_in_seconds_limit_human_readable` | string | no                                | Maximum value that is allowed for configuring pipeline retention. Defaults to `1 year`. |
| `ci_job_live_trace_enabled`              | boolean          | no                                   | Turns on incremental logging for job logs. When turned on, archived job logs are incrementally uploaded to object storage. Object storage must be configured. You can also configure this setting in the [**Admin** area](../administration/settings/continuous_integration.md#access-job-log-settings). |
| `ci_job_trace_update_interval`           | integer          | no                                   | Job log update interval when the job log is not open, in seconds. Must be between `3` and `3600`. Default is `60`. |
| `ci_job_trace_update_interval_when_being_watched` | integer | no                                  | Job log update interval when the job log is open, in seconds. Must be between `3` and `3600` and less than or equal to `ci_job_trace_update_interval`. Default is `3`. |
| `git_push_pipeline_limit`                | integer          | no                                   | Set the maximum number of tag or branch pipelines that can be triggered by a single Git push. For more information about this limit, see [number of pipelines per Git push](../administration/cicd/limits.md#number-of-pipelines-per-git-push). |
| `ci_lint_api_require_authentication`     | boolean          | no                                   | If `true`, `GET /projects/:id/ci/lint` requires authentication, including for public projects. Default is `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267969) in GitLab 19.6. |
| `ci_max_total_yaml_size_bytes`           | integer          | no                                   | The maximum amount of memory, in bytes, that can be allocated for the pipeline configuration, with all included YAML configuration files. |
| `ci_max_includes`                        | integer          | no                                   | The [maximum number of includes](../administration/cicd/limits.md#maximum-number-of-includes) for each pipeline. Default is `150`. |
| `ci_max_job_candidates_per_pipeline`     | integer          | no                                   | The [maximum number of jobs defined in a pipeline configuration](../administration/cicd/limits.md#maximum-number-of-jobs-defined-in-a-pipeline-configuration), including jobs that `rules` exclude. Must be between `0` and `10000`. Default is `0`, which disables the limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273615) in GitLab 19.7. Pipelines fail over the limit only [with a feature flag](../administration/feature_flags/_index.md) named `ci_pipeline_job_candidates_limit`. [Enabled by default](https://gitlab.com/gitlab-org/gitlab/-/work_items/642757) in GitLab 19.8. |
| `ci_max_runner_managers_per_runner`      | integer          | no                                   | Maximum number of runner managers for each runner. If a runner exceeds this limit, GitLab deletes managers that have not contacted GitLab for at least two hours, starting with the most stale, until the runner is at the limit. Default: 100000. To remove the limit, set to 0. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267942) in GitLab 19.6 [with feature flags](../administration/feature_flags/_index.md) named `log_runner_manager_cap` and `enforce_runner_manager_cap`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279961) in GitLab 19.8. Feature flags `log_runner_manager_cap` and `enforce_runner_manager_cap` removed. |
| `ci_minutes_usage_projects_per_hour_limit` | integer | no | Maximum number of `ciMinutesUsage` GraphQL requests that select `projects`, every hour for each user. Default: `600`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269636) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_ci_minutes_usage_rate_limits`. Disabled by default. |
| `ci_minutes_usage_projects_per_minute_limit` | integer | no | Maximum number of `ciMinutesUsage` GraphQL requests that select `projects`, every minute for each user. Default: `60`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269636) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_ci_minutes_usage_rate_limits`. Disabled by default. |
| `ci_runner_manager_cap_deletions_per_run` | integer         | no                                   | Maximum number of runner managers deleted by each run of the runner manager cap. Default: 1000. Introduced in GitLab 19.6. |
| `ci_runner_manager_cap_cleanup_backlog_limit` | integer     | no                                   | Number of deleted runner manager records still waiting for background cleanup, above which the runner manager cap stops deleting. Default: 10000. Introduced in GitLab 19.6. |
| `ci_runner_manager_creation_ceiling`     | integer          | no                                   | Number of runner managers for each runner at which the runner cannot create new runner managers. Existing runner managers continue to work. Default: 0, which disables the limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268813) in GitLab 19.6 [with feature flags](../administration/feature_flags/_index.md) named `log_runner_manager_cap` and `enforce_runner_manager_ceiling`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279961) in GitLab 19.8. Feature flags `log_runner_manager_cap` and `enforce_runner_manager_ceiling` removed. |
| `ci_stale_runner_managers_cleanup_deletions_per_run` | integer | no                              | Maximum number of stale runner managers deleted by each run of the stale runner manager cleanup. Default: 500. Introduced in GitLab 19.6. |
| `ci_stale_runner_managers_cleanup_backlog_limit` | integer | no                              | Number of deleted runner manager records still waiting for background cleanup, above which the stale runner manager cleanup stops deleting. If higher than `ci_runner_manager_cap_cleanup_backlog_limit`, that value is used instead. Default: 5000. Introduced in GitLab 19.6. |
| `ci_partitions_size_limit`               | integer          | no                                   | The maximum amount of disk space, in bytes, that can be used by a database partition for the CI tables before creating new partitions. Default is `100 GB`. [Removed](https://gitlab.com/gitlab-org/gitlab/-/issues/429675) in GitLab 18.11. |
| `ci_partitions_in_seconds_limit_human_readable` | string    | no                                   | The time window before new CI partitions are created and the system switches to the next set of partitions. Must be between `1 month` and `6 months`. Defaults to `1 month`. |
| `ci_partitions_in_seconds_limit`         | integer          | no                                   | The time window, in seconds, before new CI partitions are created and the system switches to the next set of partitions. Must be between 1 month and 6 months. Default is 1 month (`2592000`). Write-only. Not returned in GET responses. Deprecated in favor of `ci_partitions_in_seconds_limit_human_readable` and is scheduled for removal in API v5. |
| `code_dropdown_custom_clients`           | array of hashes  | no                                   | Custom "Open with" clients shown in the project **Code** dropdown list. Each entry has a `name` and at least one of `ssh_url_template` or `http_url_template`, each containing `{url}` exactly once. |
| `concurrent_github_import_jobs_limit`    | integer          | no                                   | Maximum number of simultaneous import jobs for the GitHub importer. Default is 1000. |
| `concurrent_bitbucket_import_jobs_limit` | integer          | no                                   | Maximum number of simultaneous import jobs for the Bitbucket Cloud importer. Default is 100. |
| `concurrent_bitbucket_server_import_jobs_limit` | integer   | no                                   | Maximum number of simultaneous import jobs for the Bitbucket Server importer. Default is 100. |
| `concurrent_pull_request_import_jobs_limit` | integer | no                                         | Maximum number of simultaneous pull request import jobs for the GitHub, Bitbucket Cloud, and Bitbucket Server importers. Default is 200. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251353) in GitLab 19.4, replacing hardcoded limits for the Bitbucket Server (50) and GitHub (200) importers. |
| `import_jobs_concurrency_limit`          | integer          | no                                   | Maximum number of concurrently running jobs for each import worker type (project and group file base import, Direct Transfer, and GitHub, Bitbucket Cloud, Bitbucket Server, and Jira importer stages). Applied independently for each worker type. Default is 100. Introduced in GitLab 19.1 |
| `commit_email_hostname`                  | string           | no                                   | Custom hostname (for private commit emails). |
| `container_expiration_policies_enable_historic_entries`   | boolean | no                           | Enable [cleanup policies](../user/packages/container_registry/reduce_container_registry_storage.md#enable-the-cleanup-policy) for all projects. |
| `container_registry_cleanup_tags_service_max_list_size`   | integer | no                           | The maximum number of tags that can be deleted in a single execution of [cleanup policies](../user/packages/container_registry/reduce_container_registry_storage.md#set-cleanup-limits-to-conserve-resources). |
| `container_registry_delete_tags_service_timeout`          | integer | no                           | The maximum time, in seconds, that the cleanup process can take to delete a batch of tags for [cleanup policies](../user/packages/container_registry/reduce_container_registry_storage.md#set-cleanup-limits-to-conserve-resources). |
| `container_registry_expiration_policies_caching`          | boolean | no                           | Caching during the execution of [cleanup policies](../user/packages/container_registry/reduce_container_registry_storage.md#set-cleanup-limits-to-conserve-resources). |
| `container_registry_expiration_policies_worker_capacity`  | integer | no                           | Number of workers for [cleanup policies](../user/packages/container_registry/reduce_container_registry_storage.md#set-cleanup-limits-to-conserve-resources). |
| `container_registry_token_expire_delay`                   | integer | no                           | Container registry token duration in minutes. |
| `credits_usage_per_day_limit` | integer | no | Maximum number of `creditsUsage` GraphQL requests every day for each user. Default: `3000`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268363) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_credits_usage_rate_limits`. Disabled by default. |
| `credits_usage_per_hour_limit` | integer | no | Maximum number of `creditsUsage` GraphQL requests every hour for each user. Default: `300`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268363) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_credits_usage_rate_limits`. Disabled by default. |
| `credits_usage_per_minute_limit` | integer | no | Maximum number of `creditsUsage` GraphQL requests every minute for each user. Default: `60`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268363) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_credits_usage_rate_limits`. Disabled by default. |
| `package_registry_cleanup_policies_worker_capacity`       | integer | no                           | Number of workers assigned to the packages cleanup policies. |
| `create_organization_api_limit`          | integer          | no                                   | Maximum number of requests every minute for each user to create an organization with `POST /organizations`. When the `organization_rate_limit` feature flag is enabled, it also applies to the `organizationCreate` GraphQL mutation and to creating an organization from a group's settings. Default: `10`. Set to `0` to disable the rate limit. See [Organizations API rate limits](../rate_limits/api/organizations.md). |
| `cross_reference_checks_limit`           | integer          | no                                   | Maximum number of references that GitLab checks for "mentioned in" notes every minute for each user, when the user saves a description or comment. Commits do not count. Default: `800`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268220) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `enforce_cross_reference_limits`. Disabled by default. |
| `delete_merged_branches_limit`           | integer          | no                                   | Maximum number of requests every minute for each user to [delete all merged branches](branches.md#delete-all-merged-branches), through the API or the UI. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `60`. See [Projects API rate limits](../rate_limits/api/projects.md#configure-rate-limits-on-deleting-merged-branches). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272637) in GitLab 19.7. |
| `scanned_resources_artifacts_count_limit` | integer          | no                                   | Maximum number of DAST and API fuzzing artifacts that the scanned resources CSV and the `scannedResources` and `scannedResourcesCount` GraphQL fields parse for a pipeline. Default: `0`, which disables the limit. On GitLab.com, the limit is `100`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272432) in GitLab 19.7. Applies to the scanned resources CSV when the `scanned_resources_csv_limits` feature flag is enabled, and to the GraphQL fields when the `scanned_resources_graphql_limits` feature flag is enabled. |
| `scanned_resources_artifacts_size_limit_megabytes` | integer          | no                                   | Maximum total size, in megabytes, of the DAST and API fuzzing artifacts that the scanned resources CSV and the `scannedResources` and `scannedResourcesCount` GraphQL fields parse for a pipeline. Default: `0`, which disables the limit. On GitLab.com, the limit is `20`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272432) in GitLab 19.7. Applies to the scanned resources CSV when the `scanned_resources_csv_limits` feature flag is enabled, and to the GraphQL fields when the `scanned_resources_graphql_limits` feature flag is enabled. |
| `scanned_resources_csv_download_limit`   | integer          | no                                   | Maximum number of scanned resources CSV downloads every minute for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `5`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272432) in GitLab 19.7. Applies only when the `scanned_resources_csv_limits` feature flag is enabled. |
| `scanned_resources_pipelines_query_limit`        | integer          | no                                   | Maximum number of pipelines every minute, for each user, whose `scannedResources` or `scannedResourcesCount` GraphQL fields are requested. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `60`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272432) in GitLab 19.7. Applies only when the `scanned_resources_graphql_limits` feature flag is enabled. |
| `updating_name_disabled_for_users`       | boolean          | no                                   | [Disable user profile name changes](../administration/settings/account_and_limit_settings.md#disable-user-profile-name-changes). |
| `user_add_on_assignment_bulk_create_limit` | integer | no | Maximum number of `userAddOnAssignmentBulkCreate` GraphQL mutation calls every minute for each user. Default: `0`, which disables the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270545) in GitLab 19.7. |
| `deactivate_dormant_users`               | boolean          | no                                   | Enable [automatic deactivation of dormant users](../administration/moderate_users.md#automatically-deactivate-dormant-users). |
| `deactivate_dormant_users_period`        | integer          | no                                   | Length of time (in days) after which a user is considered dormant. |
| `decompress_archive_file_timeout`        | integer          | no                                   | Default timeout for decompressing archived files, in seconds. Set to 0 to disable timeouts. |
| `default_artifacts_expire_in`            | string           | no                                   | Set the default expiration time for each job's artifacts. |
| `default_branch_name`                    | string           | no                                   | [Set the initial branch name](../user/project/repository/branches/default.md#change-the-default-branch-name-for-new-projects-in-an-instance) for all projects in an instance. |
| `default_branch_protection`              | integer          | no                                   | [Deprecated](https://gitlab.com/gitlab-org/gitlab/-/issues/408314) in GitLab 17.0. Use `default_branch_protection_defaults` instead. |
| `default_branch_protection_defaults`     | hash             | no                                   | [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/408314) in GitLab 17.0. For available options, see [Options for `default_branch_protection_defaults`](groups.md#options-for-default_branch_protection_defaults). |
| `default_ci_config_path`                 | string           | no                                   | Default CI/CD configuration file and path for new projects (`.gitlab-ci.yml` if not set). |
| `default_group_visibility`               | string           | no                                   | What visibility level new groups receive. Can take `private`, `internal`, and `public` as a parameter. Default is `private`. Cannot be set to any levels in `restricted_visibility_levels`. |
| `default_preferred_language`             | string           | no                                   | Default preferred language for users who are not logged in. |
| `default_project_creation`               | integer          | no                                   | Default minimum role required to create projects. Can take: `0` _(No one)_, `1` _(Maintainers)_, `2` _(Developers)_, `3` _(Administrators)_, or `4` _(Owners)_. |
| `default_project_visibility`             | string           | no                                   | What visibility level new projects receive. Can take `private`, `internal`, and `public` as a parameter. Default is `private`. Cannot be set to any levels in `restricted_visibility_levels`. |
| `default_projects_limit`                 | integer          | no                                   | Project limit for each user. Default is `100000`. |
| `default_remove_source_branch_after_merge` | boolean        | no                                   | Select the **Delete source branch** option by default for new projects. Default is `true`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260680) in GitLab 19.6. |
| `default_snippet_visibility`             | string           | no                                   | What visibility level new snippets receive. Can take `private`, `internal`, and `public` as a parameter. Default is `private`. |
| `default_syntax_highlighting_theme`      | integer          | no                                   | Default syntax highlighting theme for users who are new or not signed in. See [IDs of available themes](https://gitlab.com/gitlab-org/gitlab/blob/master/lib/gitlab/themes.rb#L16). |
| `default_dark_syntax_highlighting_theme` | integer          | no                                   | Default dark mode syntax highlighting theme for users who are new or not signed in. See [IDs of available themes](https://gitlab.com/gitlab-org/gitlab/blob/master/lib/gitlab/themes.rb#L16). |
| `default_project_deletion_protection`    | boolean          | no                                   | Enable default project deletion protection so only administrators can delete projects. Default is `false`. GitLab Self-Managed, Premium and Ultimate only. |
| `delete_unconfirmed_users`               | boolean          | no                                   | Specifies whether users who have not confirmed their email should be deleted. Default is `false`. When set to `true`, unconfirmed users are deleted after `unconfirmed_users_delete_after_days` days. GitLab Self-Managed, Premium and Ultimate only. |
| `deletion_adjourned_period`              | integer          | no                                   | Number of days to wait before deleting a project or group that is marked for deletion. Value must be between `1` and `90`. Defaults to `30`. |
| `dependency_firewall_cache_evaluation_limit` | integer          | no                                   | Maximum number of packages the dependency firewall evaluates from a CI/CD cache every minute for each project, pipeline, and user. Each package counts once. When the `dependency_firewall_cache_verdict_reuse` feature flag is enabled, a request answered by a stored verdict counts as one. Default: `5000`. Set to `0` to disable the rate limit. A value below `500`, the most packages the cache check sends in one request, makes every full request fail with `429`. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281457) in GitLab 19.8. |
| `dependency_firewall_evaluation_limit`   | integer          | no                                   | Maximum number of packages the dependency firewall job proxy evaluates every minute for each project, pipeline, and user. Default: `5000`. Set to `0` to disable the rate limit. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/284232) in GitLab 19.8. |
| `dependency_firewall_policies_per_configuration_limit`  | integer          | no                                   | Maximum number of dependency firewall policies allowed for each security policy configuration. Default: `5`. Maximum: `20`. Ultimate only. See [security policies](../user/application_security/policies/_index.md). |
| `dependency_management_settings`         | hash             | no                                   | Dependency management settings. Set `security_update_scheduler_max_concurrency` (integer) to cap the number of security update scheduler jobs that run concurrently across the Sidekiq fleet. Default: `30`. Capped at `200`. Set to `0` to remove the concurrency limit. Set `security_update_scheduler_project_period_in_seconds` (integer) to the number of seconds between auto-remediation scheduler runs for each project. Default: `300`. Maximum: `86400`. Set the period to `0` to remove the rate limit. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239173) in GitLab 19.1. |
| `dependency_scanning_sbom_scan_api_download_limit`  | integer          | no                                   | Maximum number of scan result downloads every hour for each project through the dependency scanning SBOM scan API. Default: `6000`. Set to `0` to disable the rate limit. Ultimate only. |
| `dependency_scanning_sbom_scan_api_upload_limit`  | integer          | no                                   | Maximum number of SBOM uploads every hour for each project through the dependency scanning SBOM scan API. Default: `400`. Set to `0` to disable the rate limit. Ultimate only. |
| `description_and_note_max_size`          | integer          | no                                   | Maximum work item, merge request, and vulnerability description and comment content size in bytes. Default is `1048576`. |
| `diagramsnet_enabled`                    | boolean          | no                                   | (If enabled, requires `diagramsnet_url`) Enable [Diagrams.net integration](../administration/integration/diagrams_net.md). Default is `true`. |
| `diagramsnet_url`                        | string           | required by: `diagramsnet_enabled`   | The Diagrams.net instance URL for integration. |
| `diff_max_patch_bytes`                   | integer          | no                                   | Maximum [diff patch size](../administration/diff_limits.md), in bytes. |
| `diff_max_files`                         | integer          | no                                   | Maximum [files in a diff](../administration/diff_limits.md). |
| `diff_max_lines`                         | integer          | no                                   | Maximum [lines in a diff](../administration/diff_limits.md). |
| `diff_max_versions`                      | integer          | no                                   | Maximum number of [diff versions](../administration/diff_limits.md) for each merge request. |
| `diff_max_commits`                       | integer          | no                                   | Maximum number of [diff commits](../administration/diff_limits.md) for each merge request. |
| `disable_admin_oauth_scopes`             | boolean          | no                                   | Stops administrators from connecting their GitLab accounts to non-trusted OAuth 2.0 applications that have the `api`, `read_api`, `read_repository`, `write_repository`, `read_registry`, `write_registry`, or `sudo` scopes. |
| `disable_feed_token`                     | boolean          | no                                   | Disable display of RSS/Atom and calendar feed tokens. |
| `disable_personal_access_tokens`         | boolean          | no                                   | Disable personal access tokens. GitLab Self-Managed, Premium and Ultimate only. There is no method available to enable a personal access token that's been disabled through the API. This is a [known issue](https://gitlab.com/gitlab-org/gitlab/-/issues/399233). For more information about available workarounds, see [Workaround](https://gitlab.com/gitlab-org/gitlab/-/issues/399233#workaround).     |
| `block_jwt_for_reclaimed_paths`          | boolean          | no                                   | Block CI/CD JWT and OIDC token generation for projects that have reclaimed a previously used namespace path. Default is `true` (restriction active). Disable only if you understand and accept the namespace-reclamation authentication bypass risk. GitLab Self-Managed, GitLab Dedicated only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/623356) in GitLab 19.4. |
| `disabled_oauth_sign_in_sources`         | array of strings | no                                   | Disabled OAuth sign-in sources. |
| `discussions_resolve_limit`              | integer          | no                                   | Maximum number of thread resolve and unresolve requests per minute for each user. Default: `0`, which disables the rate limit. See [Thread resolution](../rate_limits/content_creation.md#thread-resolution). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264595) in GitLab 19.6. |
| `draft_notes_create_limit`               | integer          | no                                   | Maximum number of draft note create requests per minute for each user. Default: `0`, which disables the rate limit. See [Draft note creation](../rate_limits/content_creation.md#draft-note-creation). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267498) in GitLab 19.6. |
| `disable_password_authentication_for_users_with_sso_identities` | boolean | no                     | Disable password authentication in the web interface for users with an SSO identity. This does not affect Git operations over HTTP(S). Default is `false`. |
| `dns_rebinding_protection_enabled`       | boolean          | no                                   | Enforce DNS-rebinding attack protection. |
| `domain_denylist_enabled`                | boolean          | no                                   | (**If enabled, requires**: `domain_denylist`) Allows you to block new user accounts with emails from specific domains. |
| `domain_denylist`                        | array of strings | no                                   | Users with email addresses that match these domains cannot create new accounts. Wildcards allowed. Enter multiple entries on separate lines. For example: `domain.com`, `*.domain.com`. |
| `domain_allowlist`                       | array of strings | no                                   | Force people to use only corporate emails when creating accounts. Default is `null`, meaning there is no restriction. |
| `downstream_pipeline_trigger_limit_per_project_user_sha` | integer | no                            | [Maximum downstream pipeline trigger rate](../administration/cicd/limits.md#limit-downstream-pipeline-trigger-rate). Default: `0` (no restriction). |
| `pipeline_cancel_limit_per_user_project` | integer          | no                                   | [Pipeline cancellation rate limits](../administration/cicd/limits.md#pipeline-cancellation-rate-limits). Default: `120`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/255403) in GitLab 19.5. |
| `job_retry_limit_per_user_project`       | integer          | no                                   | [Job retry rate limits](../administration/cicd/limits.md#job-retry-and-manual-job-run-rate-limits). Default: `320`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256678) in GitLab 19.5 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_job_retry`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261718) in GitLab 19.6. Feature flag `rate_limit_job_retry` removed. |
| `job_play_limit_per_user_project`        | integer          | no                                   | [Manual job run rate limits](../administration/cicd/limits.md#job-retry-and-manual-job-run-rate-limits). Default: `200`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256678) in GitLab 19.5 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_job_play`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261718) in GitLab 19.6. Feature flag `rate_limit_job_play` removed. |
| `pipeline_delete_limit_per_user_project` | integer | no | [Pipeline deletion rate limits](../administration/cicd/limits.md#pipeline-deletion-rate-limits). Default: `400`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257908) in GitLab 19.5 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_pipeline_delete`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/631179) in GitLab 19.6. Feature flag `rate_limit_pipeline_delete` removed. |
| `job_erase_limit_per_user_project`       | integer          | no                                   | [Job erasure rate limits](../administration/cicd/limits.md#job-erasure-rate-limits). Default: `400`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259439) in GitLab 19.5 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_job_erase`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/632455) in GitLab 19.6. Feature flag `rate_limit_job_erase` removed. |
| `job_cancel_limit_per_user_project`      | integer          | no                                   | [Job cancellation rate limits](../administration/cicd/limits.md#job-cancellation-rate-limits). Default: `150`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259438) in GitLab 19.6. |
| `dsa_key_restriction`                    | integer          | no                                   | The minimum allowed bit length of an uploaded DSA key. Default is `0` (no restriction). `-1` disables DSA keys. |
| `ecdsa_key_restriction`                  | integer          | no                                   | The minimum allowed curve size (in bits) of an uploaded ECDSA key. Default is `0` (no restriction). `-1` disables ECDSA keys. |
| `ecdsa_sk_key_restriction`               | integer          | no                                   | The minimum allowed curve size (in bits) of an uploaded ECDSA_SK key. Default is `0` (no restriction). `-1` disables ECDSA_SK keys. |
| `ed25519_key_restriction`                | integer          | no                                   | The minimum allowed curve size (in bits) of an uploaded ED25519 key. Default is `0` (no restriction). `-1` disables ED25519 keys. |
| `ed25519_sk_key_restriction`             | integer          | no                                   | The minimum allowed curve size (in bits) of an uploaded ED25519_SK key. Default is `0` (no restriction). `-1` disables ED25519_SK keys. |
| `eks_access_key_id`                      | string           | no                                   | AWS IAM access key ID. |
| `eks_account_id`                         | string           | no                                   | Amazon account ID. |
| `eks_integration_enabled`                | boolean          | no                                   | Enable integration with Amazon EKS. |
| `eks_secret_access_key`                  | string           | no                                   | AWS IAM secret access key. |
| `elasticsearch_aws_access_key`           | string           | no                                   | AWS IAM access key. Premium and Ultimate only. |
| `elasticsearch_aws_region`               | string           | no                                   | The AWS region the Elasticsearch domain is configured. Premium and Ultimate only. |
| `elasticsearch_aws_secret_access_key`    | string           | no                                   | AWS IAM secret access key. Premium and Ultimate only. |
| `elasticsearch_aws`                      | boolean          | no                                   | Enable the use of AWS hosted Elasticsearch. Premium and Ultimate only. |
| `elasticsearch_client_adapter`           | string           | no                                   | The Faraday adapter used by the Elasticsearch Ruby Client. Defaults to `typhoeus`. Possible values are `typhoeus` and `net_http`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/550805) in GitLab 18.5. Premium and Ultimate only. |
| `elasticsearch_indexed_field_length_limit` | integer        | no                                   | Maximum size of text fields to index by Elasticsearch. 0 value means no limit. This does not apply to repository and wiki indexing. Premium and Ultimate only. |
| `elasticsearch_indexed_file_size_limit_kb` | integer        | no                                   | Maximum size of repository and wiki files that are indexed by Elasticsearch. Premium and Ultimate only. |
| `elasticsearch_indexing`                   | boolean        | no                                   | Turn on indexing for advanced search. Premium and Ultimate only. |
| `elasticsearch_requeue_workers`            | boolean        | no                                   | Enable automatic requeuing of indexing workers. This improves non-code indexing throughput by enqueuing Sidekiq jobs until all documents are processed. Premium and Ultimate only. |
| `elasticsearch_limit_indexing`             | boolean        | no                                   | Limit Elasticsearch to index certain namespaces and projects. Premium and Ultimate only. |
| `elasticsearch_max_bulk_concurrency`       | integer        | no                                   | Maximum concurrency of Elasticsearch bulk requests for each indexing operation. This only applies to repository indexing operations. Premium and Ultimate only. |
| `elasticsearch_max_code_indexing_concurrency` | integer     | no                                   | Maximum concurrency of Elasticsearch code indexing background jobs. This only applies to repository indexing operations. Premium and Ultimate only. |
| `elasticsearch_worker_number_of_shards`    | integer        | no                                   | Number of indexing worker shards. This improves non-code indexing throughput by enqueuing more parallel Sidekiq jobs. Default is `2`. Premium and Ultimate only. |
| `elasticsearch_max_bulk_size_mb`           | integer        | no                                   | Maximum size of Elasticsearch bulk indexing requests in MB. This only applies to repository indexing operations. Premium and Ultimate only. |
| `elasticsearch_namespace_ids`              | array of integers | no                                | The namespaces to index via Elasticsearch if `elasticsearch_limit_indexing` is enabled. Premium and Ultimate only. |
| `elasticsearch_project_ids`                | array of integers | no                                | The projects to index via Elasticsearch if `elasticsearch_limit_indexing` is enabled. Premium and Ultimate only. |
| `elasticsearch_search`                     | boolean        | no                                   | Enable Elasticsearch search. Premium and Ultimate only. |
| `elasticsearch_url`                        | string or array of strings | no                       | The URL to use for connecting to Elasticsearch. Use a comma-separated list or an array to support cluster (for example, `http://localhost:9200, http://localhost:9201` or `["http://localhost:9200", "http://localhost:9201"]`). Premium and Ultimate only. |
| `elasticsearch_username`                   | string         | no                                   | The `username` of your Elasticsearch instance. Premium and Ultimate only. |
| `elasticsearch_password`                   | string         | no                                   | The password of your Elasticsearch instance. Premium and Ultimate only. |
| `elasticsearch_prefix`                     | string         | no                                   | Custom prefix for Elasticsearch index names. Defaults to `gitlab`. Must be 1-100 characters, contain only lowercase alphanumeric characters, hyphens, and underscores, and cannot start or end with a hyphen or underscore. Premium and Ultimate only. |
| `elasticsearch_retry_on_failure`           | integer        | no                                   | Maximum number of possible retries for Elasticsearch search requests. Premium and Ultimate only. |
| `elasticsearch_shards`                     | integer or object | Yes, if `elasticsearch_replicas` is defined as an object | Number of shards for Elasticsearch indices. Use an integer to set all indices to the same value. Use an object to set values for each index. For example: `{"gitlab-production": 5, "gitlab-production-notes": 3}`. When using an object, you must provide both `elasticsearch_shards` and `elasticsearch_replicas` for each index. If either value is missing for an index, that index is skipped. Premium and Ultimate only. |
| `elasticsearch_replicas`                   | integer or object | Yes, if `elasticsearch_shards` is defined as an object | Number of replicas for Elasticsearch indices. Use an integer to set all indices to the same value. Use an object to set values for each index. For example: `{"gitlab-production": 1, "gitlab-production-notes": 2}`. When using an object, you must provide both `elasticsearch_shards` and `elasticsearch_replicas` for each index. If either value is missing for an index, that index is skipped. Premium and Ultimate only. |
| `email_additional_text`                    | string         | no                                   | Additional text added to the bottom of every email for legal/auditing/compliance reasons. Premium and Ultimate only. |
| `email_author_in_body`                   | boolean          | no                                   | Some email servers do not support overriding the email sender name. Enable this option to include the name of the author of the issue, merge request, or comment in the email body instead. |
| `email_confirmation_setting`             | string           | no                                   | Specifies whether users must confirm their email before sign in. Possible values are `off`, `soft`, and `hard`. |
| `email_otp_enabled`                      | boolean          | no                                   | Enable Email-based one-time passwords (OTP) as a multi-factor authentication method. Disabled by default. Requires `require_email_verification_on_account_locked` to be `true`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236437) in GitLab 19.1. |
| `custom_http_clone_url_root`             | string           | no                                   | Set a custom Git clone URL for HTTP(S). |
| `enabled_git_access_protocol`            | string           | no                                   | Enabled protocols for Git access. Allowed values are: `ssh`, `http`, and `all` to allow both protocols. |
| `enforce_namespace_storage_limit`        | boolean          | no                                   | Enabling this permits enforcement of namespace storage limits. |
| `enforce_terms`                          | boolean          | no                                   | (**If enabled, requires**: `terms`) Enforce application ToS to all users. |
| `environment_delete_rows_limit_per_user` | integer          | no                                   | Maximum number of deployment, job, and merge request link rows each user can delete with environments every minute. Default: `20000`. Set to `0` to disable the rate limit. See [Environments API rate limits](../rate_limits/api/environments.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269154) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_environment_delete_rows`. Disabled by default. |
| `epic_move_list_limit`                   | integer          | no                                   | Maximum number of epic board moves every minute for each user. Default: `200`. Set to `0` to disable the rate limit. Premium and Ultimate only. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268609) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `epic_move_list_rate_limit`. Disabled by default. |
| `external_auth_client_cert`              | string           | no                                   | (**If enabled, requires**: `external_auth_client_key`) The certificate to use to authenticate with the external authorization service. |
| `external_auth_client_key_pass`          | string           | no                                   | Passphrase to use for the private key when authenticating with the external service this is encrypted when stored. |
| `external_auth_client_key`               | string           | required by: `external_auth_client_cert` | Private key for the certificate when authentication is required for the external authorization service, this is encrypted when stored. |
| `external_authorization_service_default_label` | string     | required by:`external_authorization_service_enabled` | The default classification label to use when requesting authorization and no classification label has been specified on the project. |
| `external_authorization_service_enabled`       | boolean    | no                                   | (**If enabled, requires**: `external_authorization_service_default_label`, `external_authorization_service_timeout`, and `external_authorization_service_url`) Enable using an external authorization service for accessing projects. |
| `external_authorization_service_timeout`       | float      | required by:`external_authorization_service_enabled` | The timeout after which an authorization request is aborted, in seconds. When a request times out, access is denied to the user. (min: 0.001, max: 10, step: 0.001). |
| `external_authorization_service_url`           | string     | required by:`external_authorization_service_enabled` | URL to which authorization requests are directed. |
| `external_pipeline_validation_service_url`     | string     | no                                   | URL to use for pipeline validation requests. |
| `external_pipeline_validation_service_token`   | string     | no                                   | Optional. Token to include as the `X-Gitlab-Token` header in requests to the URL in `external_pipeline_validation_service_url`. |
| `external_pipeline_validation_service_timeout` | integer    | no                                   | How long to wait for a response from the pipeline validation service. Assumes `OK` if it times out. |
| `static_objects_external_storage_url`        | string       | no                                   | URL to an external storage for repository static objects. |
| `static_objects_external_storage_auth_token` | string       | required by: `static_objects_external_storage_url` | Authentication token for the external storage linked in `static_objects_external_storage_url`. |
| `failed_login_attempts_unlock_period_in_minutes` | integer  | no                                   | Time period in minutes after which the user is unlocked when maximum number of failed sign-in attempts reached. |
| `feature_flag_user_list_write_bytes_limit_per_user` | integer | no | Maximum number of bytes of feature flag user lists each user can write every minute. Default: `16777216`. Set to `0` to disable the rate limit. See [Feature flag user lists API rate limits](../rate_limits/api/feature-flag-user-lists.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269126) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_feature_flag_user_list_write_bytes`. Disabled by default. |
| `file_template_project_id`               | integer          | no                                   | The ID of a project to load custom file templates from. Premium and Ultimate only. |
| `first_day_of_week`                      | integer          | no                                   | Start day of the week for calendar views and date pickers. Valid values are `0` (default) for Sunday, `1` for Monday, and `6` for Saturday. |
| `globally_allowed_ips`                   | string           | no                                   | Comma-separated list of IP addresses and CIDRs always allowed for inbound traffic. For example, `1.1.1.1, 2.2.2.0/24`. |
| `geo_node_allowed_ips`                   | string           | yes                                  | Comma-separated list of IPs and CIDRs of allowed secondary nodes. For example, `1.1.1.1, 2.2.2.0/24`. GitLab Self-Managed, Premium and Ultimate only. |
| `geo_status_timeout`                     | integer          | no                                   | The amount of seconds after which a request to get a secondary node status times out. GitLab Self-Managed, Premium and Ultimate only. |
| `git_push_per_project_limit`             | integer          | no                                   | Maximum number of Git pushes every minute to one project, over HTTPS and SSH. Default: `600`. Set to `0` to disable the limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269867) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_git_push_per_project`. Disabled by default. |
| `git_two_factor_session_expiry`          | integer          | no                                   | Maximum duration (in minutes) of a session for Git operations when 2FA is enabled. Premium and Ultimate only. |
| `gitaly_timeout_default`                 | integer          | no                                   | Default Gitaly timeout, in seconds. This timeout is not enforced for Git fetch/push operations or Sidekiq jobs. Set to `0` to disable timeouts. |
| `gitaly_timeout_fast`                    | integer          | no                                   | Gitaly fast operation timeout, in seconds. Some Gitaly operations are expected to be fast. If they exceed this threshold, there may be a problem with a storage shard and 'failing fast' can help maintain the stability of the GitLab instance. Set to `0` to disable timeouts. |
| `gitaly_timeout_medium`                  | integer          | no                                   | Medium Gitaly timeout, in seconds. This should be a value between the Fast and the Default timeout. Set to `0` to disable timeouts. |
| `gitea_import_limit` | integer | no | Maximum number of Gitea repository list requests every minute for each user when importing. Default: `6`. Set to `0` to disable the rate limit. See [Change an import or export rate limit](../administration/settings/import_export_rate_limits.md#change-an-import-or-export-rate-limit). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277692) in GitLab 19.7. |
| `github_gists_import_limit`              | integer          | no                                   | Maximum number of GitHub gists import requests every minute for each user. Default: `6`. Set to `0` to disable the rate limit. See [Change the GitHub gists import rate limit](../administration/settings/import_export_rate_limits.md#change-the-github-gists-import-rate-limit). |
| `gitlab_dedicated_instance`              | boolean          | no                                   | Indicates whether the instance was provisioned for GitLab Dedicated. |
| `gitlab_environment_toolkit_instance`    | boolean          | no                                   | Indicates whether the instance was provisioned with the GitLab Environment Toolkit for Service Ping reporting. |
| `gitlab_shell_operation_limit`           | integer          | no                                   | Maximum number of Git operations every minute a user can perform. Default: `600`. |
| `gitlab_shell_operation_per_actor_limit` | integer          | no                                   | Maximum number of Git operations one user or deploy key can perform every minute across all repositories. Default: `6000`. Set to `0` to disable the limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267274) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_gitlab_shell_operation_per_actor`. Disabled by default. |
| `glql_db_seconds_per_ip_limit`           | integer          | no                                   | Maximum database time, in seconds, across all databases and their replicas, that GLQL queries from each unauthenticated IP address can use every 15 minutes. Default: `0`. Set to `0` to turn off the rate limit. This setting is an experiment and might be replaced by a central cost-based rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267232) as an [experiment](../policy/development_stages_support.md#experiment) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_glql_db_time_budgets`. Disabled by default. |
| `glql_db_seconds_per_query_limit`        | integer          | no                                   | Maximum database time, in seconds, across all databases and their replicas, that each GLQL query can use every 15 minutes, across all users. Default: `0`. Set to `0` to turn off the rate limit. This setting is an experiment and might be replaced by a central cost-based rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267232) as an [experiment](../policy/development_stages_support.md#experiment) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_glql_db_time_budgets`. Disabled by default. |
| `glql_db_seconds_per_user_limit`         | integer          | no                                   | Maximum database time, in seconds, across all databases and their replicas, that GLQL queries from each user can use every 15 minutes. Default: `0`. Set to `0` to turn off the rate limit. This setting is an experiment and might be replaced by a central cost-based rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267232) as an [experiment](../policy/development_stages_support.md#experiment) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_glql_db_time_budgets`. Disabled by default. |
| `glql_duo_db_seconds_per_user_limit`     | integer          | no                                   | Maximum database time, in seconds, across all databases and their replicas, that GLQL queries from each user's GitLab Duo Agent Platform flows can use every 15 minutes. Separate from `glql_db_seconds_per_user_limit`. Default: `0`. Set to `0` to turn off the rate limit. This setting is an experiment and might be replaced by a central cost-based rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267232) as an [experiment](../policy/development_stages_support.md#experiment) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_glql_db_time_budgets`. Disabled by default. |
| `grafana_enabled`                        | boolean          | no                                   | Enable Grafana. |
| `grafana_url`                            | string           | no                                   | Grafana URL. |
| `graphql_participant_fields_request_limit` | integer | no | Maximum number of GraphQL requests every minute for each authenticated user, or for each IP address for unauthenticated requests, that resolve the `participants` and `subscribed` fields more than 20 times in total. Default: `100`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271502) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `graphql_participant_fields_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `gravatar_enabled`                       | boolean          | no                                   | Enable Gravatar. |
| `group_api_limit`                        | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /groups/:id`. Default: `400`. Set to `0` to disable the rate limit. See [Groups API rate limits](../rate_limits/api/groups.md). |
| `group_archive_unarchive_api_limit`      | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `POST /groups/:id/archive` and `POST /groups/:id/unarchive`. Default: `60`. Set to `0` to disable the rate limit. See [Groups API rate limits](../rate_limits/api/groups.md). |
| `group_audit_events_api_limit`           | integer          | no                                   | Maximum number of requests to the [group audit events API](audit_events.md#group-audit-events) every minute for each user and group. Default: 200. Set to `0` to disable the rate limit. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/255336) in GitLab 19.5. |
| `group_create_limit`                     | integer          | no                                   | Maximum number of requests every day for each user to `POST /groups`. Default: `200`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245318) in GitLab 19.3 with a feature flag named `namespace_create_rate_limit`. Disabled by default. |
| `group_download_export_limit`            | integer          | no                                   | Maximum number of group export downloads every minute for each user and group. Default: `1`. Set to `0` to disable the rate limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). |
| `group_export_limit`                     | integer          | no                                   | Maximum number of group exports every minute for each user. Default: `6`. Set to `0` to disable the rate limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). |
| `group_hooks_create_limit`               | integer          | no                                   | Maximum number of group webhooks a user can create every minute for a given group. Default: 10. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264311) in GitLab 19.6. |
| `group_import_limit`                     | integer          | no                                   | Maximum number of group imports every minute for each user. Default: `6`. Set to `0` to disable the rate limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). |
| `group_invited_groups_api_limit`         | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /groups/:id/invited_groups`. Default: `60`. Set to `0` to disable the rate limit. See [Groups API rate limits](../rate_limits/api/groups.md). |
| `group_owners_can_manage_default_branch_protection` | boolean | no                                 | Prevent overrides of default branch protection. GitLab Self-Managed, Premium and Ultimate only. |
| `group_projects_api_limit`               | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /groups/:id/projects`. Default: `600`. Set to `0` to disable the rate limit. See [Groups API rate limits](../rate_limits/api/groups.md). |
| `group_relations_export_download_limit`  | integer          | no                                   | Maximum number of group relations export downloads every minute for each user and group during direct transfer migrations. Default: `100`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264070) in GitLab 19.6. |
| `group_relations_export_limit`           | integer          | no                                   | Maximum number of group relations export requests every minute for each user and group during direct transfer migrations. Default: `6`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264070) in GitLab 19.6. |
| `group_shared_groups_api_limit`          | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /groups/:id/groups/shared`. Default: `60`. Set to `0` to disable the rate limit. See [Groups API rate limits](../rate_limits/api/groups.md). |
| `groups_api_limit`                       | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /groups`. Default: `200`. Set to `0` to disable the rate limit. See [Groups API rate limits](../rate_limits/api/groups.md). |
| `hand_raise_lead_create_limit`           | integer          | no                                   | Maximum number of hand-raise lead requests every hour for each user. Default: `10`. Set to `0` to disable the rate limit. GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271030) in GitLab 19.7. |
| `hashed_storage_enabled`                 | boolean          | no                                   | Create new projects using hashed storage paths: Enable immutable, hash-based paths and repository names to store repositories on disk. This prevents repositories from having to be moved or renamed when the Project URL changes and may improve disk I/O performance. Always enabled. |
| `help_page_hide_commercial_content`      | boolean          | no                                   | Hide marketing-related entries from help. |
| `help_page_support_url`                  | string           | no                                   | Alternate support URL for help page and help dropdown list. |
| `help_page_documentation_base_url`       | string           | no                                   | Alternate documentation pages URL. |
| `help_page_text`                         | string           | no                                   | Custom text displayed on the help page. |
| `hide_third_party_offers`                | boolean          | no                                   | Do not display offers from third parties in GitLab. |
| `home_page_url`                          | string           | no                                   | Redirect to this URL when not logged in. |
| `housekeeping_bitmaps_enabled`           | boolean          | no                                   | Deprecated. Git packfile bitmap creation is always enabled and cannot be changed via API and UI. Always returns `true`. |
| `housekeeping_enabled`                   | boolean          | no                                   | Enable or disable Git housekeeping. Requires additional fields to be set. |
| `housekeeping_full_repack_period`        | integer          | no                                   | Deprecated. Number of Git pushes after which an incremental `git repack` is run. Use `housekeeping_optimize_repository_period` instead. |
| `housekeeping_gc_period`                 | integer          | no                                   | Deprecated. Number of Git pushes after which `git gc` is run. Use `housekeeping_optimize_repository_period` instead. |
| `housekeeping_incremental_repack_period` | integer          | no                                   | Deprecated. Number of Git pushes after which an incremental `git repack` is run. Use `housekeeping_optimize_repository_period` instead. |
| `housekeeping_optimize_repository_period` | integer          | no                                   | Number of Git pushes after which an incremental `git repack` is run. |
| `html_emails_enabled`                    | boolean          | no                                   | Enable HTML emails. |
| `import_sources`                         | array of strings | no                                   | Sources to allow project import from, possible values: `github`, `bitbucket`, `bitbucket_server`, `fogbugz`, `git`, `gitlab_project`, `gitea`, and `manifest`. |
| `insights_query_limit`                   | integer          | no                                   | Maximum number of [Insights](../user/project/insights/_index.md) chart queries every minute for each user, or each IP address for unauthenticated requests, in each group or project. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `60`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267890) in GitLab 19.6. |
| `invisible_captcha_enabled`              | boolean          | no                                   | Enable Invisible CAPTCHA spam detection during account creation. Disabled by default. |
| `ipv6_rate_limit_prefix_length`          | integer          | no                                   | Network prefix length that IPv6 client addresses are grouped by in rate limits for each IP address. All addresses in the same network share one rate limit counter. IPv4 addresses are not grouped. Must be between `48` and `128`. Default: `64`. Set to `128` to count each IPv6 address separately. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268782) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limiter_bucket_ipv6_by_prefix`. Disabled by default. |
| `issuable_csv_import_limit`              | integer          | no                                   | Maximum number of CSV imports of issues, work items, and requirements every hour for each user. Default: `20`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266323) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `issuable_csv_import_rate_limit`. Disabled by default. |
| `issues_analytics_limit`                 | integer          | no                                   | Maximum number of [issue analytics](../user/group/issues_analytics/_index.md) chart requests a user can make every minute in a group or project. For unauthenticated requests, the limit applies to each IP address. Default: `60`. Set to `0` to disable the rate limit. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269532) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `issues_analytics_rate_limit_enforce`. Disabled by default. |
| `issues_create_limit`                    | integer          | no                                   | Maximum number of issue creation requests every minute for each user. Disabled by default. |
| `jira_connect_application_key`           | string           | no                                   | ID of the OAuth application used to authenticate with the GitLab for Jira Cloud app. |
| `jira_connect_public_key_storage_enabled` | boolean         | no                                   | Enable public key storage for the GitLab for Jira Cloud app. |
| `jira_connect_proxy_url`                 | string           | no                                   | URL of the GitLab instance used as a proxy for the GitLab for Jira Cloud app. |
| `jira_connect_domain_allowlist`          | array of strings | no                                   | List of Jira domains that can install the GitLab for Jira Cloud app. Applies to the Connect app only. If empty, all domains are allowed. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256324) in GitLab 19.6. |
| `jira_connect_domain_allowlist_raw`      | string           | no                                   | Raw newline- or comma-separated list of Jira domains that can install the GitLab for Jira Cloud app. Applies to the Connect app only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256324) in GitLab 19.6. |
| `jira_forge_app_id`                      | string           | no                                   | Atlassian Forge app IDs (ARIs) of the GitLab for Jira Cloud app, used to verify inbound Forge Invocation Tokens. Separate several IDs with commas or new lines. Several IDs [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279016) in GitLab 19.7. |
| `keep_latest_artifact`                   | boolean          | no                                   | Prevent the deletion of the artifacts from the most recent successful jobs, regardless of the expiry time. Enabled by default. |
| `label_delete_limit`                     | integer          | no                                   | Maximum number of project and group label deletions every minute for each user. Default: `500`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267374) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `label_delete_rate_limit`. Disabled by default. |
| `local_markdown_version`                 | integer          | no                                   | Increase this value when any cached Markdown should be invalidated. |
| `lock_memberships_to_saml`               | boolean          | no                                   | Enforce a [global lock on SAML group memberships](../user/group/saml_sso/group_sync.md#global-saml-group-memberships-lock). |
| `mailgun_signing_key`                    | string           | no                                   | The Mailgun HTTP webhook signing key for receiving events from webhook. |
| `mailgun_events_enabled`                 | boolean          | no                                   | Enable Mailgun event receiver. |
| `maintenance_mode_message`               | string           | no                                   | Message displayed when instance is in maintenance mode. Premium and Ultimate only. |
| `maintenance_mode`                       | boolean          | no                                   | When instance is in maintenance mode, non-administrative users can sign in with read-only access and make read-only API requests. Premium and Ultimate only. |
| `markdown_upload_limit_megabytes_per_day` | integer         | no                                   | Maximum size in MB of the files a user can upload for use in Markdown in a 24-hour window that starts with the user's first upload. Unauthenticated uploads are limited for each IP address. Applies to uploads in the UI, with the REST API, and with the GraphQL API. Default: `10240`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269433) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `markdown_uploads_rate_limit_enforce`. Disabled by default. |
| `max_artifacts_size`                     | integer          | no                                   | Maximum artifacts size in MB. |
| `max_attachment_size`                    | integer          | no                                   | Limit attachment size in MB. |
| `max_decompressed_archive_size`          | integer          | no                                   | Maximum decompressed file size for imported archives in MB. Set to `0` for unlimited. Default is `25600`. |
| `max_export_size`                        | integer          | no                                   | Maximum export size in MB. 0 for unlimited. Default = 0 (unlimited). |
| `max_github_response_size_limit`         | integer          | no                                   | Maximum allowed GitHub API response size in MB. 0 for unlimited. |
| `max_github_response_json_value_count`   | integer          | no                                   | Maximum allowed value count for GitHub API responses. 0 for unlimited. Count is an estimate based on the number of `:`, `,`, `{`, and `[` occurrences in the response. |
| `max_http_decompressed_size`             | integer          | no                                   | Maximum allowed size in MiB for Gzip-compressed HTTP responses from outbound requests after decompression. 0 for unlimited. |
| `max_http_response_json_depth`           | integer          | no                                   | Maximum allowed nesting depth in JSON HTTP responses from outbound requests. |
| `max_http_response_json_structural_chars` | integer         | no                                   | Maximum allowed object count in JSON HTTP responses from outbound requests. Count is an estimate based on the number of `:`, `,`, `{`, and `[` occurrences in the response. Introduced in GitLab 18.4. |
| `max_http_response_xml_structural_chars` | integer          | no                                   | Maximum allowed object count in XML HTTP responses from outbound requests. Count is an estimate based on the number of `<`, and `=` occurrences in the response. Introduced in GitLab 18.4. |
| `max_http_response_csv_structural_chars` | integer          | no                                   | Maximum allowed object count in CSV HTTP responses from outbound requests. Count is an estimate based on the number of `,`, `;`, `\t`, and `\n` occurrences in the response. Introduced in GitLab 18.4. |
| `max_http_response_size_limit`           | integer          | no                                   | Maximum allowed size in MiB for HTTP responses from outbound requests. 0 for unlimited. Applicable for integrations, importers, and webhooks. Introduced in GitLab 18.4. |
| `max_import_record_size`                 | integer          | no                                   | Maximum size in MiB of a single record, such as a merge request or issue, in files imported by file export, direct transfer, or offline transfer. Set to `0` for unlimited. Default: 50. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631025) in GitLab 19.7. |
| `max_import_size`                        | integer          | no                                   | Maximum import size in MB. 0 for unlimited. Default = 0 (unlimited). |
| `max_import_remote_file_size`            | integer          | no                                   | Maximum remote file size for imports from external object storages. |
| `max_login_attempts`                     | integer          | no                                   | Maximum number of sign-in attempts before locking out the user. |
| `max_pages_size`                         | integer          | no                                   | Maximum size of pages repositories in MB. |
| `max_personal_access_token_lifetime`     | integer          | no                                   | Maximum allowable lifetime for access tokens in days. When left blank and `require_personal_access_token_expiry` is `true`, a default value of 365 is applied. When left blank and `require_personal_access_token_expiry` is `false`, new access tokens have no maximum lifetime. When set, value must be 365 or less. When set for the first time or changed, existing access tokens with an expiration date beyond the maximum allowable lifetime are revoked. GitLab Self-Managed, Ultimate only. In GitLab 17.6 or later, the maximum lifetime limit can be [extended to 400 days](https://gitlab.com/gitlab-org/gitlab/-/issues/461901) by enabling a [feature flag](../administration/feature_flags/_index.md) named `buffered_token_expiration_limit`. |
| `max_refs_per_push`                      | integer          | no                                   | Maximum number of refs (branches or tags) that a single Git push can create, update, or delete. Set to `0` to disable the limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271573) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `git_push_ref_limit_enforce`. Disabled by default. While the flag is disabled, GitLab logs pushes over the limit instead of rejecting them. |
| `max_ssh_key_lifetime`                   | integer          | no                                   | Maximum allowable lifetime for SSH keys in days. GitLab Self-Managed, Ultimate only. In GitLab 17.6 or later, the maximum lifetime limit can be [extended to 400 days](https://gitlab.com/gitlab-org/gitlab/-/issues/461901) by enabling a [feature flag](../administration/feature_flags/_index.md) named `buffered_token_expiration_limit`. |
| `max_terraform_state_size_bytes`         | integer          | no                                   | Maximum size in bytes of the [Terraform state](../administration/terraform_state.md) files. Set this to 0 for unlimited file size. |
| `merge_requests_rebase_limit`            | integer          | no                                   | Maximum number of merge request rebases per minute for each user. Applies to the [rebase a merge request](merge_requests.md#rebase-a-merge-request) endpoint, rebasing from the UI, and the `/rebase` quick action. Default: `0`, which turns off the rate limit. On GitLab.com, the limit is `30`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267972) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `merge_requests_rebase_rate_limit`. Disabled by default. Default [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/283724) to `0` in GitLab 19.8. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/283724) in GitLab 19.8. Feature flag `merge_requests_rebase_rate_limit` removed. |
| `merge_requests_read_diffs_limit`        | integer          | no                                   | Maximum number of requests per minute for each authenticated user, or for each IP address for unauthenticated requests. Applies to the REST API endpoints that retrieve merge request changes, diffs, raw diffs, and diff versions, which share the limit. Default: `300`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270291) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_requests_read_diffs_rate_limit_enforce`. Disabled by default. |
| `metrics_method_call_threshold`          | integer          | no                                   | A method call is only tracked when it takes longer than the given amount of milliseconds. |
| `max_number_of_repository_downloads`     | integer          | no                                   | Maximum number of unique repositories a user can download in the specified time period before they are banned. Default: 0, Maximum: 10,000 repositories. GitLab Self-Managed, Ultimate only. |
| `max_number_of_repository_downloads_within_time_period` | integer | no                             | Reporting time period (in seconds). Default: 0, Maximum: 864000 seconds (10 days). GitLab Self-Managed, Ultimate only. |
| `max_yaml_depth`                         | integer          | no                                   | The maximum depth of nested CI/CD configuration added with the [`include` keyword](../ci/yaml/_index.md#include). Default: `100`. |
| `max_yaml_size_bytes`                    | integer          | no                                   | The maximum size in bytes of a single CI/CD configuration file. Default: `2097152`. |
| `members_delete_limit`                   | integer          | no                                   | Maximum number of member deletions every minute for each user in each project or group. Default: `60`. Set to `0` to disable the rate limit. See [rate limits on deleting project members](../rate_limits/api/projects.md#configure-rate-limits-on-deleting-project-members). |
| `merge_request_branches_autocomplete_request_limit` | integer | no | Maximum number of merge request source and target branch autocomplete requests every minute for each authenticated user. Source and target branch requests count toward the same limit. Default: `300`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275316) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_branches_autocomplete_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_request_branches_autocomplete_unauthenticated_request_limit` | integer | no | Maximum number of unauthenticated merge request source and target branch autocomplete requests every minute for each IP address. Source and target branch requests count toward the same limit. Default: `10`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275316) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_branches_autocomplete_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_request_closes_issues_request_limit` | integer       | no                                   | Maximum number of requests every minute to [list the issues that close on merge](merge_requests.md#list-issues-that-close-on-merge), for each authenticated user, or for each IP address for unauthenticated requests. Applies to projects that use an [external issue tracker](../integration/external-issue-tracker.md). Default: `2500`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice.  [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268860) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_closes_issues_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_request_diff_download_request_limit` | integer       | no                                   | Maximum number of merge request `.diff` and `.patch` downloads every minute for each authenticated user, or for each IP address for unauthenticated requests. Default: `120`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270001) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_diff_download_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_request_diff_resources_request_limit` | integer | no | Maximum number of requests every minute to load the diff resources of a merge request **Changes** page (`diffs_stream`, `diffs_stats`, and `diff_files_metadata`), for each authenticated user, or for each IP address for unauthenticated requests. The three resources share one limit. Default: `360`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269240) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_diff_resources_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_request_diffs_page_request_limit` | integer | no | Maximum number of merge request **Changes** page loads every minute for each authenticated user, or for each IP address for unauthenticated requests. Default: `120`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268216) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_diffs_page_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_request_notes_index_unauthenticated_limit` | integer | no | Maximum number of unauthenticated requests to fetch new and changed merge request comments. Requests are counted every minute for each IP address. Default: `60`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272455) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_request_notes_index_unauthenticated_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `merge_requests_create_limit`            | integer          | no                                   | Maximum number of merge requests a user can create per minute. Default: `0`, which disables the rate limit. See [Merge request creation](../rate_limits/content_creation.md#merge-request-creation). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264619) in GitLab 19.6. |
| `merge_requests_merge_ref_limit`         | integer          | no                                   | Maximum number of requests every minute to [merge to the default merge ref path](merge_requests.md#merge-to-default-merge-ref-path), for each user or IP address. Default: `0`, which disables the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270070) in GitLab 19.7. |
| `merge_requests_update_limit`            | integer          | no                                   | Maximum number of merge request updates every minute for each user. Default: `600`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270214) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `merge_requests_update_rate_limit`. Disabled by default. |
| `merge_train_removal_limit_per_user`     | integer          | no                                   | Maximum number of merge requests each user can remove from merge trains every minute. Default: `30`. Set to `0` to disable the rate limit. Premium and Ultimate only. See [Merge train removal rate limits](../administration/cicd/limits.md#merge-train-removal-rate-limits). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271196) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_merge_train_removal`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `milestone_destroy_limit`                | integer          | no                                   | Maximum number of deletions every minute for each user of project or group milestones that have more than 10 issues and merge requests. Default: `10`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266700) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `milestone_destroy_rate_limit`. Disabled by default. |
| `git_rate_limit_users_allowlist`         | array of strings  | no                                  | List of usernames excluded from Git anti-abuse rate limits. Default: `[]`, Maximum: 100 usernames. GitLab Self-Managed, Ultimate only. |
| `git_rate_limit_users_alertlist`         | array of integers | no                                  | List of user IDs that are emailed when the Git abuse rate limit is exceeded. Default: `[]`, Maximum: 100 user IDs. GitLab Self-Managed, Ultimate only. |
| `auto_ban_user_on_excessive_projects_download` | boolean    | no                                   | When enabled, users will get automatically banned from the application when they download more than the maximum number of unique projects in the time period specified by `max_number_of_repository_downloads` and `max_number_of_repository_downloads_within_time_period`. GitLab Self-Managed, Ultimate only. |
| `mirror_available`                       | boolean          | no                                   | Allow repository mirroring to configured by project Maintainers. If disabled, only Administrators can configure repository mirroring. |
| `mirror_capacity_threshold`              | integer          | no                                   | Minimum capacity to be available before scheduling more mirrors preemptively. Premium and Ultimate only. |
| `mirror_max_capacity`                    | integer          | no                                   | Maximum number of mirrors that can be synchronizing at the same time. Premium and Ultimate only. |
| `mirror_max_delay`                       | integer          | no                                   | Maximum time (in minutes) between updates that a mirror can have when scheduled to synchronize. Premium and Ultimate only. |
| `mldsa44_ed25519_key_restriction`        | integer          | no                                   | The minimum allowed size (in bits) of an uploaded MLDSA44_ED25519 key. Default is `0` (no restriction). `-1` disables MLDSA44_ED25519 keys. Not available in FIPS mode. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/605614) in GitLab 19.7. |
| `ml_experiment_tracking_run_retention_days` | integer      | no                                   | Number of days to keep model experiment runs that no model version uses, and experiments that have no runs left. Deletion starts no earlier than one period after retention is turned on. `0` keeps all runs and experiments. Maximum: `36500`. Default: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270962) in GitLab 19.7. |
| `maven_package_requests_forwarding`      | boolean          | no                                   | Use repo.maven.apache.org as a default remote repository when the package is not found in the GitLab package registry for Maven. Premium and Ultimate only. |
| `notes_create_limit`                     | integer          | no                                   | Maximum number of note creation requests every minute for each user. Default: `300`. Set to `0` to disable the rate limit. See [Content creation rate limits](../rate_limits/content_creation.md#note-creation). |
| `notes_create_limit_allowlist_raw`       | string           | no                                   | Raw newline-, comma-, or whitespace-separated list of usernames excluded from the `notes_create_limit`, `draft_notes_create_limit`, and `notes_update_limit` rate limits. |
| `notes_update_limit`                     | integer          | no                                   | Maximum number of note edit requests per minute for each user. Default: `0`, which disables the rate limit. See [Note edits](../rate_limits/content_creation.md#note-edits). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274796) in GitLab 19.7. |
| `npm_package_requests_forwarding`        | boolean          | no                                   | Use npmjs.org as a default remote repository when the package is not found in the GitLab package registry for npm. Premium and Ultimate only. |
| `pypi_package_requests_forwarding`       | boolean          | no                                   | Use pypi.org as a default remote repository when the package is not found in the GitLab package registry for PyPI. Premium and Ultimate only. |
| `rubygems_package_requests_forwarding`   | boolean          | no                                   | Use rubygems.org as a default remote repository when the package is not found in the GitLab package registry for RubyGems. Premium and Ultimate only. |
| `o11y_provisioner_api_key`               | string           | no                                   | API key that GitLab sends to the GitLab Observability provisioner. Maximum 510 characters. Not returned in responses. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262322) in GitLab 19.6. |
| `o11y_provisioner_url`                   | string           | no                                   | URL of the GitLab Observability provisioner API. Maximum 255 characters. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262322) in GitLab 19.6. |
| `oauth_access_token_expires_in`          | integer          | no                                   | Maximum lifetime in seconds of all new OAuth access tokens issued by the instance. Minimum value: `300` (5 minutes). Default value: `7200` (2 hours). If blank or `null`, uses default value. Does not affect existing OAuth access tokens. |
| `orbit_indexing_status_limit`            | integer          | no                                   | Maximum number of GitLab Orbit indexing status requests every minute for each user. Default: `30`. Set to `0` to disable the rate limit. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/476) in GitLab 19.6. |
| `orbit_item_counts_limit`                | integer          | no                                   | Maximum number of GitLab Orbit item count requests every minute for each user. Default: `30`. Set to `0` to disable the rate limit. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/476) in GitLab 19.6. |
| `orbit_query_limit`                      | integer          | no                                   | Maximum number of GitLab Orbit queries every minute for each user. Default: `60`. Set to `0` to disable the rate limit. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/476) in GitLab 19.6. |
| `orbit_rate_limit_allowlist_raw`         | string           | no                                   | Raw newline-, comma-, or whitespace-separated list of usernames excluded from the GitLab Orbit rate limits. Maximum: 100 usernames. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/orbit/knowledge-graph/-/work_items/476) in GitLab 19.6. |
| `outbound_local_requests_whitelist`      | array of strings | no                                   | Define a list of trusted domains or IP addresses to which local requests are allowed when local requests for webhooks and integrations are disabled. Currently, this attribute can not be updated. For details, see [issue 569729](https://gitlab.com/gitlab-org/gitlab/-/issues/569729). |
| `package_registry_allow_anyone_to_pull_option` | boolean    | no                                   | Enable to [allow anyone to pull from package registry](../user/packages/package_registry/_index.md#allow-anyone-to-pull-from-package-registry) visible and changeable. |
| `package_metadata_purl_types`            | array of integers | no                                  | List of [package registry metadata to sync](../administration/settings/security_and_compliance.md#choose-package-registry-metadata-to-sync). See [the list](https://gitlab.com/gitlab-org/gitlab/-/blob/ace16c20d5da7c4928dd03fb139692638b557fe3/app/models/concerns/enums/package_metadata.rb#L5) of the available values. GitLab Self-Managed, Premium and Ultimate only. On Premium, the dependency firewall must be available. |
| `pages_domain_create_limit`              | integer          | no                                   | Maximum number of Pages custom domains each user can create per day. Default: `50`. Set to `0` to disable the rate limit. See [Pages domain rate limits](../administration/settings/pages_domain_rate_limits.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268633) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `pages_domain_rate_limits`. Disabled by default. Enabled on GitLab.com in GitLab 19.7. While the flag is disabled, requests over the limit are logged but not blocked. |
| `pages_domain_verify_limit`              | integer          | no                                   | Maximum number of Pages custom domain verification requests per minute for each user. Default: `5`. Set to `0` to disable the rate limit. See [Pages domain rate limits](../administration/settings/pages_domain_rate_limits.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268633) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `pages_domain_rate_limits`. Disabled by default. Enabled on GitLab.com in GitLab 19.7. While the flag is disabled, requests over the limit are logged but not blocked. |
| `pages_domain_verification_enabled`       | boolean         | no                                   | Require users to prove ownership of custom domains. Domain verification is an essential security measure for public GitLab sites. Users are required to demonstrate they control a domain before it is enabled. |
| `pages_deployments_api_limit`            | integer          | no                                   | Maximum number of times every minute the GraphQL `pagesDeployments` field can be resolved for each user. Each project a query resolves the field for counts once. Unauthenticated requests are limited for each IP address. Default: `2000`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267669) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `pages_deployments_api_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `pages_unique_domain_default_enabled`    | boolean         | no                                   | Enable unique domains by default for Pages sites to avoid cookie sharing between sites under a given namespace. Default is `true`. |
| `participant_walk_seconds_limit` | integer | no | Maximum number of seconds every minute that each authenticated user, or each IP address for unauthenticated requests, can spend finding the participants of issues and work items in REST API requests. Default: `120`. Set to `0` to disable the rate limit. See [rate limits](../rate_limits/_index.md). This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276027) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `participant_walk_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `password_authentication_enabled_for_git` | boolean         | no                                   | Enable authentication for Git over HTTP(S) via a GitLab account password. Default is `true`. |
| `password_authentication_enabled_for_web` | boolean         | no                                   | Enable authentication for the web interface via a GitLab account password. Default is `true`. |
| `minimum_password_length`                | integer          | no                                   | Minimum number of characters in a user password. Must be between `8` and `128`. Default: `8`. |
| `password_number_required`               | boolean          | no                                   | Indicates whether passwords require at least one number. Premium and Ultimate only. |
| `password_symbol_required`               | boolean          | no                                   | Indicates whether passwords require at least one symbol character. Premium and Ultimate only. |
| `password_uppercase_required`            | boolean          | no                                   | Indicates whether passwords require at least one uppercase letter. Premium and Ultimate only. |
| `password_lowercase_required`            | boolean          | no                                   | Indicates whether passwords require at least one lowercase letter. Premium and Ultimate only. |
| `performance_bar_allowed_group_id`       | string           | no                                   | (Deprecated: Use `performance_bar_allowed_group_path` instead) Path of the group that is allowed to toggle the performance bar. |
| `performance_bar_allowed_group_path`     | string           | no                                   | Path of the group that is allowed to toggle the performance bar. |
| `performance_bar_enabled`                | boolean          | no                                   | (Deprecated: Pass `performance_bar_allowed_group_path: nil` instead) Allow enabling the performance bar. |
| `personal_access_token_prefix`           | string           | no                                   | Prefix for all generated personal access tokens. |
| `pg_ash_sample_interval_seconds`         | integer          | no                                   | Seconds between active session history samples. Must be between `1` and `60`. Default is `1`. Changing it deletes all collected active session history. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250170) in GitLab 19.4. |
| `pg_ash_sampling_enabled`                | boolean          | no                                   | Whether to sample active session history. Has no effect until pg_ash is installed. Default is `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250170) in GitLab 19.4. |
| `pipeline_execution_policies_per_configuration_limit`  | integer          | no                                   | Maximum number of pipeline execution policies allowed for each security policy configuration. Default: `5`. Maximum: `20`. Ultimate only. See [security policies](../user/application_security/policies/_index.md). |
| `pipeline_limit_per_project_user_sha`    | integer          | no                                   | Maximum number of pipeline creation requests every minute for each user and commit. Disabled by default. |
| `pipeline_limit_per_user`                | integer          | no                                   | Maximum number of pipeline creation requests every minute for each user. |
| `pipeline_retry_limit_per_user_project`  | integer          | no                                   | [Pipeline retry rate limits](../administration/cicd/limits.md#pipeline-retry-rate-limits). Default: `200`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254367) in GitLab 19.5 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_pipeline_retry`. Disabled by default. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263011) in GitLab 19.6. Feature flag `rate_limit_pipeline_retry` removed. |
| `runner_job_list_completed_statuses_limit_per_user` | integer | no | [Runner job list rate limits](../administration/cicd/limits.md#runner-job-list-rate-limits), per user. Default: `330`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268206) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `ci_rate_limit_runner_job_list_completed_statuses`. Disabled by default. |
| `runner_job_list_project_filtered_limit_per_user` | integer | no | [Runner job list rate limits for user projects](../administration/cicd/limits.md#runner-job-list-rate-limits-for-user-projects), per user. Default: `330`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268997) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `ci_rate_limit_rest_runner_job_list_project_filtered`. Disabled by default. |
| `runner_manager_list_limit_per_user` | integer | no | [Runner manager list rate limits](../administration/cicd/limits.md#runner-manager-list-rate-limits), in runner managers listed each minute per user. Default: `300000`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269229) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `ci_rate_limit_rest_runner_manager_list`. Disabled by default. |
| `pipeline_schedule_management_limit_per_user` | integer | no | [Pipeline schedule management rate limits](../administration/cicd/limits.md#pipeline-schedule-management-rate-limits), per user. Default: `300`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267727) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_pipeline_schedule_management`. Disabled by default. |
| `pipeline_trigger_management_limit_per_user` | integer | no | [Pipeline trigger token management rate limits](../administration/cicd/limits.md#pipeline-trigger-token-management-rate-limits), per user. Default: `300`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268076) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_pipeline_trigger_management`. Disabled by default. |
| `ci_lint_limit_per_user`                 | integer          | no                                   | Maximum number of CI Lint requests every minute for each user. Disabled by default. |
| `gitpod_enabled`                         | boolean          | no                                   | (**If enabled, requires**: `gitpod_url`) Enable [Ona integration](../integration/gitpod.md). Default is `false`. |
| `gitpod_url`                             | string           | required by: `gitpod_enabled`        | The Ona instance URL for integration. |
| `inactive_resource_access_tokens_delete_after_days` | integer | no                                   | Specifies retention period for inactive project and group access tokens. Default is `30`. |
| `kroki_enabled`                          | boolean          | no                                   | (**If enabled, requires**: `kroki_url`) Enable [Kroki integration](../administration/integration/kroki.md). Default is `false`. |
| `kroki_url`                              | string           | required by: `kroki_enabled`         | The Kroki instance URL for integration. |
| `kroki_formats`                          | object           | no                                   | Additional formats supported by the Kroki instance. Possible values are `true` or `false` for formats `bpmn`, `blockdiag`, `excalidraw`, and `mermaid` in the format `<format>: true` or `<format>: false`. |
| `kroki_diagram_proxy_enabled`            | boolean          | no                                   | Enable [Kroki diagram proxy](../administration/integration/diagram_proxy.md). Default is `false`. |
| `plantuml_enabled`                       | boolean          | no                                   | (**If enabled, requires**: `plantuml_url`) Enable [PlantUML integration](../administration/integration/plantuml.md). Default is `false`. |
| `plantuml_url`                           | string           | required by: `plantuml_enabled`      | The PlantUML instance URL for integration. |
| `plantuml_diagram_proxy_enabled`         | boolean          | no                                   | Enable [PlantUML diagram proxy](../administration/integration/diagram_proxy.md). Default is `false`. |
| `polling_interval_multiplier`            | float            | no                                   | Interval multiplier used by endpoints that perform polling. Set to `0` to disable polling. |
| `preview_billable_user_change_limit`     | integer          | no                                   | Maximum number of `gitlabSubscriptionsPreviewBillableUserChange` GraphQL requests every minute for each user. Default: `0`, which disables the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271586) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `preview_billable_user_change_rate_limit`. Disabled by default. |
| `project_api_limit`                      | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /projects/:id`. Default: `400`. Set to `0` to disable the rate limit. See [Projects API rate limits](../rate_limits/api/projects.md). |
| `project_audit_events_api_limit`         | integer          | no                                   | Maximum number of requests to the [project audit events API](audit_events.md#project-audit-events) every minute for each user and project. Default: 200. Set to `0` to disable the rate limit. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253781) in GitLab 19.5. |
| `project_create_limit`                   | integer          | no                                   | Maximum number of requests every day for each user to `POST /projects`. Default: `200`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245318) in GitLab 19.3 with a feature flag named `namespace_create_rate_limit`. Disabled by default. |
| `project_download_export_limit`          | integer          | no                                   | Maximum number of project export downloads every minute for each user and project. Default: `1`. Set to `0` to disable the rate limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). |
| `project_export_enabled`                 | boolean          | no                                   | Enable project export. |
| `project_export_limit`                   | integer          | no                                   | Maximum number of project exports every minute for each user. Default: `6`. Set to `0` to disable the rate limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). |
| `project_export_limit_per_root_namespace` | integer | no | Maximum number of project export requests every 10 minutes for each top-level group or personal namespace, counted across all projects in the group and its subgroups. Default: `0`. Set to `0` for no limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269619) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `project_export_by_root_namespace_rate_limit`. Disabled by default. |
| `project_hooks_create_limit`             | integer          | no                                   | Maximum number of project webhooks a user can create every minute for a given project. Default: 5. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263931) in GitLab 19.6. |
| `project_import_limit`                   | integer          | no                                   | Maximum number of project imports every minute for each user. Default: `6`. Set to `0` to disable the rate limit. See [Import and export rate limits](../administration/settings/import_export_rate_limits.md). |
| `project_invited_groups_api_limit`       | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /projects/:id/invited_groups`. Default: `60`. Set to `0` to disable the rate limit. See [Projects API rate limits](../rate_limits/api/projects.md). |
| `project_jobs_api_rate_limit`            | integer          | no                                   | Maximum authenticated requests to `/project/:id/jobs` every minute. Default: 600. |
| `project_members_api_limit`              | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /projects/:id/members/all` and `GET /groups/:id/members/all`. Default: `200`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/211239) in GitLab 18.6. |
| `project_relations_export_download_limit` | integer         | no                                   | Maximum number of project relations export downloads every minute for each user and project during direct transfer migrations. Default: `100`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264070) in GitLab 19.6. |
| `project_relations_export_limit`         | integer          | no                                   | Maximum number of project relations export requests every minute for each user and project during direct transfer migrations. Default: `6`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264070) in GitLab 19.6. |
| `project_repositories_blobs_batch_limit`  | integer          | no                                   | Maximum number of requests every minute for each user and project to `POST /projects/:id/repository/blobs/batch`. Default: `5`. Set to `0` to disable the rate limit. The endpoint was [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/234457) in GitLab 19.3 with a feature flag named `repository_blobs_batch_api`. Disabled by default. |
| `project_repositories_archive_limit`     | integer          | no                                   | Maximum number of authenticated archive download requests every minute for each user, across all projects. Requires the `archive_rate_limit` [feature flag](../administration/feature_flags/_index.md). Default: `200`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270059) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `cross_project_archive_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `project_repositories_archive_unauthenticated_limit` | integer | no                                   | Maximum number of unauthenticated archive download requests every minute for each IP address, across all projects. Requires the `archive_rate_limit` [feature flag](../administration/feature_flags/_index.md). Default: `100`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270059) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `cross_project_archive_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `project_repositories_blame_limit`       | integer          | no                                   | Maximum number of authenticated requests every minute to the [file blame API](repository_files.md#retrieve-file-blame-history-from-a-repository) and the GraphQL `blame` field, for each user and project. Default: `400`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261912) in GitLab 19.6. |
| `project_repositories_blame_unauthenticated_limit` | integer          | no                                   | Maximum number of unauthenticated requests every minute to the [file blame API](repository_files.md#retrieve-file-blame-history-from-a-repository) and the GraphQL `blame` field, for each IP address. Default: `400`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261912) in GitLab 19.6. |
| `project_repository_commits_api_limit`   | integer          | no                                   | Maximum number of commits with stats every minute, for each user or IP address, from the [list repository commits API](commits.md#list-repository-commits) when the `with_stats` or `all` parameter is used. A `with_stats` request counts as the number of commits returned, and a request that uses the `all` parameter counts as `3` more. Default: `5000`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267664) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_project_repository_commits_api`. Disabled by default. |
| `project_repositories_compare_limit`     | integer          | no                                   | Maximum number of authenticated requests every minute to the [compare API](repositories.md#compare-branches-tags-or-commits), for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `5000`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268459) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `compare_api_rate_limit`. Disabled by default. |
| `project_repositories_compare_unauthenticated_limit` | integer | no                                 | Maximum number of unauthenticated requests every minute to the [compare API](repositories.md#compare-branches-tags-or-commits), for each IP address. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `100`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268459) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `compare_api_rate_limit`. Disabled by default. |
| `project_topics_require_authentication`  | boolean          | no                                   | If `true`, project topics are visible only to authenticated users, including topics on public projects. Default is `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/282823) in GitLab 19.8. |
| `project_value_stream_analytics_limit`   | integer          | no                                   | Maximum number of requests every minute for each user and project, or for each IP address and project for unauthenticated requests. Applies to the requests that load the project [value stream analytics](../user/group/value_stream_analytics/_index.md) summary, time summary, stage events, and the page JSON format. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `60`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272568) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `project_value_stream_analytics_rate_limit`. Disabled by default. |
| `projects_api_limit`                     | integer          | no                                   | Maximum number of requests every 10 minutes for each user for authenticated requests to the [list all projects API](projects.md#list-all-projects). Default: `2000`. Set to `0` to disable the rate limit. |
| `projects_api_rate_limit_unauthenticated` | integer         | no                                   | Maximum number of requests every 10 minutes for each IP address for unauthenticated requests to the [list all projects API](projects.md#list-all-projects). Default: 400. To disable throttling, set to 0. |
| `runner_jobs_request_api_limit`          | integer          | no                                   | Maximum number of requests every minute for each runner token for requests to the `/jobs/request` runner jobs API endpoint. Default: 2000. To disable throttling, set to 0. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/206712) in GitLab 18.5. |
| `runner_jobs_patch_trace_api_limit`      | integer          | no                                   | Maximum number of requests every minute for each runner token for requests to the `PATCH /jobs/:id/trace` runner jobs API endpoint. Default: 2000. To disable throttling, set to 0. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/206712) in GitLab 18.5. |
| `runner_jobs_endpoints_api_limit`        | integer          | no                                   | Maximum number of requests every minute for each job token for requests to `/jobs/*` requests to the runner jobs API endpoints. Default: 200. To disable throttling, set to 0. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/206712) in GitLab 18.5. |
| `runner_manager_creation_limit`          | integer          | no                                   | Maximum number of runner managers each runner can create every 10 minutes. Default: 1000. To disable the limit, set to 0. Introduced in GitLab 19.6. |
| `users_api_limit_following` | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 100. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `users_api_limit_followers` | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 100. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `users_api_limit_status`    | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 240. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `users_api_limit_ssh_keys`  | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 120. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `users_api_limit_ssh_key`   | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 120. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `users_api_limit_gpg_keys`  | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 120. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `users_api_limit_gpg_key`   | integer |    no    | Maximum number of requests every minute, for each user or IP address. Default: 120. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/181054) in GitLab 17.10. |
| `user_contributed_projects_api_limit`    | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /users/:user_id/contributed_projects`. Default: `100`. Set to `0` to disable the rate limit. See [Projects API rate limits](../rate_limits/api/projects.md). |
| `user_projects_api_limit`                | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /users/:user_id/projects`. Default: `300`. Set to `0` to disable the rate limit. See [Projects API rate limits](../rate_limits/api/projects.md). |
| `user_starred_projects_api_limit`        | integer          | no                                   | Maximum number of requests every minute for each user or IP address to `GET /users/:user_id/starred_projects`. Default: `100`. Set to `0` to disable the rate limit. See [Projects API rate limits](../rate_limits/api/projects.md). |
| `users_get_by_id_limit`                  | integer          | no                                   | Maximum number of requests every 10 minutes for each user to `GET /users/:id`. Default: `300`. Set to `0` to disable the rate limit. |
| `users_get_by_id_limit_allowlist_raw`    | string           | no                                   | Raw newline-, comma-, or whitespace-separated list of usernames excluded from the `users_get_by_id_limit` rate limit. |
| `virtual_registries_endpoints_api_limit`          | integer          | no                                   | Maximum number of requests on virtual registries endpoints, for each IP address, every 15 seconds. Default: 4000. To disable limits, set to `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/521692) in GitLab 17.11. |
| `project_secrets_limit`                           | integer          | no                                   | Maximum number of secrets allowed for each project in Secrets Manager. Default: 100. To disable the limit, set to `0`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/219436) in GitLab 18.9. |
| `group_secrets_limit`                             | integer          | no                                   | Maximum number of secrets allowed for each group in Secrets Manager. Default: 500. To disable the limit, set to `0`. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/219436) in GitLab 18.9. |
| `prometheus_metrics_enabled`             | boolean          | no                                   | Enable Prometheus metrics. |
| `protected_branch_write_limit`           | integer          | no                                   | Maximum number of protected branches a user can create and delete in each top-level group or personal namespace every hour. Applies to the REST API, the GraphQL API, and the UI. Default: `5000`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267714) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `protected_branch_write_rate_limit_enforce`. Disabled by default. |
| `protected_ci_variables`                 | boolean          | no                                   | CI/CD variables are protected by default. |
| `disable_overriding_approvers_per_merge_request` | boolean  | no                                   | Prevent editing approval rules in projects and merge requests |
| `prevent_merge_requests_author_approval`         | boolean  | no                                   | Prevent approval by merge request creator (author) |
| `prevent_merge_requests_committers_approval`     | boolean  | no                                   | Prevent approval by committers to merge requests |
| `push_event_activities_limit`            | integer          | no                                   | Maximum number of changes (branches or tags) in a single push above which a [bulk push event is created](../administration/settings/push_event_activities_limit.md). Setting to `0` does not disable throttling. |
| `push_event_hooks_limit`                 | integer          | no                                   | Maximum number of changes (branches or tags) in a single push above which webhooks and integrations are not triggered. Setting to `0` does not disable throttling. Default: `3`. |
| `rate_limiting_response_text`            | string           | no                                   | When rate limiting is enabled via the `throttle_*` settings, send this plain text response when a rate limit is exceeded. 'Retry later' is sent if this is blank. |
| `raw_blob_request_limit`                 | integer          | no                                   | Maximum number of requests every minute for each raw path (default is `300`). Set to `0` to disable throttling. |
| `raw_blob_request_limit_unauthenticated` | integer          | no                                   | Maximum number of unauthenticated requests every minute across all raw paths in a project (default is `800`). Set to `0` to disable throttling. |
| `release_evidence_collections_limit_per_user` | integer | no | Maximum number of release evidence collection requests every minute for each user. Default: `10`. Set to `0` to disable the rate limit. See [Releases API rate limits](../rate_limits/api/releases.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269672) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_release_evidence_collections_per_user`. Disabled by default. |
| `release_writes_limit_per_project` | integer | no | Maximum number of release create and update requests every minute for each project. Default: `300`. Set to `0` to disable the rate limit. See [Releases API rate limits](../rate_limits/api/releases.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269134) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_release_writes_per_project`. Disabled by default. |
| `release_writes_limit_per_user` | integer | no | Maximum number of release create and update requests every minute for each user. Default: `600`. Set to `0` to disable the rate limit. See [Releases API rate limits](../rate_limits/api/releases.md). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269134) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `rate_limit_release_writes_per_user`. Disabled by default. |
| `repository_read_request_limit`          | integer          | no                                   | Maximum number of repository read requests every minute for each user. Default: `0`, which disables the rate limit. Requests over the limit are logged but not rejected unless the `enforce_repository_read_rate_limit` feature flag is enabled. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268940) in GitLab 19.7. |
| `repository_read_request_limit_unauthenticated` | integer   | no                                   | Maximum number of unauthenticated repository read requests every minute for each IP address. Default: `0`, which disables the rate limit. Requests over the limit are logged but not rejected unless the `enforce_repository_read_rate_limit` feature flag is enabled. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268940) in GitLab 19.7. |
| `repository_read_request_limit_unauthenticated_per_namespace` | integer | no                           | Maximum number of unauthenticated repository read requests every minute for each top-level namespace. Default: `0`, which disables the rate limit. Requests over the limit are logged but not rejected unless the `enforce_repository_read_rate_limit` feature flag is enabled. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268940) in GitLab 19.7. |
| `search_rate_limit`                      | integer          | no                                   | Maximum number of requests every minute for performing a search while authenticated. Default: 30. To disable throttling, set to 0. |
| `search_rate_limit_unauthenticated`      | integer          | no                                   | Maximum number of requests every minute for performing a search while unauthenticated. Default: 10. To disable throttling, set to 0. |
| `search_rate_limit_allowlist_raw`        | string           | no                                   | Raw newline-, comma-, or whitespace-separated list of usernames excluded from the `search_rate_limit` rate limit. Maximum: 100 usernames. |
| `seat_usage_export_limit` | integer | no | Maximum number of seat usage CSV exports every hour for each user in each top-level group. Default: `10`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271937) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_billed_users_scan_rate_limits`. Disabled by default. |
| `recaptcha_enabled`                      | boolean          | no                                   | (**If enabled, requires**: `recaptcha_private_key` and `recaptcha_site_key`) Enable reCAPTCHA. |
| `login_recaptcha_protection_enabled`     | boolean          | no                                   | Enable reCAPTCHA for login. |
| `recaptcha_private_key`                  | string           | required by: `recaptcha_enabled`     | Private key for reCAPTCHA. |
| `recaptcha_site_key`                     | string           | required by: `recaptcha_enabled`     | Site key for reCAPTCHA. |
| `receptive_cluster_agents_enabled`       | boolean          | no                                   | Enable receptive mode for GitLab agents for Kubernetes. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/463427) in GitLab 17.4. |
| `receive_max_input_size`                 | integer          | no                                   | Maximum push size (MB). |
| `relation_export_batch_size`             | integer          | no                                   | The size of each batch when exporting batched relations. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/194607) in GitLab 18.2. |
| `release_evidence_max_size_bytes`        | integer          | no                                   | Maximum size, in bytes, of each [release evidence](../administration/instance_limits.md#release-evidence-size-limit). Applies only when the `release_evidence_size_limit` feature flag is enabled. Default: `2097152` (2 MiB). To disable the limit, set to `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269740) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `release_evidence_size_limit`. Disabled by default. |
| `remember_me_enabled`                    | boolean          | no                                   | Enable [**Remember me** setting](../administration/settings/account_and_limit_settings.md#configure-the-remember-me-option). |
| `repository_checks_enabled`              | boolean          | no                                   | GitLab periodically runs `git fsck` in all project and wiki repositories to look for silent disk corruption issues. |
| `repository_size_limit`                  | integer          | no                                   | Size limit for each repository (MB). Premium and Ultimate only. |
| `repository_storages_weighted`           | hash of strings to integers | no                        | Hash of names of taken from `gitlab.yml` to [weights](../administration/repository_storage_paths.md#configure-where-new-repositories-are-stored). New projects are created in one of these stores, chosen by a weighted random selection. |
| `require_admin_approval_after_user_signup` | boolean        | no                                   | When enabled, any user that signs up for an account using the registration form is placed under a **Pending approval** state and has to be explicitly [approved](../administration/moderate_users.md) by an administrator. |
| `require_email_verification_on_account_locked` | boolean    | no                                   | If `true`, all users on the instance must verify their identity after suspicious sign-in activity is detected. |
| `require_personal_access_token_expiry`   | boolean          | no                                   | When enabled, users must set an expiration date when creating a group or project access token, or a personal access token owned by a non-service account. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/470192) in GitLab 17.3. |
| `require_sha_for_merge`                  | boolean          | no                                   | Instance default that requires a valid commit `sha` for calls to the [merge a merge request](merge_requests.md#merge-a-merge-request) endpoint. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236732) in GitLab 19.2. |
| `lock_require_sha_for_merge`             | boolean          | no                                   | Enforce the `require_sha_for_merge` setting for all groups on the instance. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236732) in GitLab 19.2. |
| `require_two_factor_authentication`      | boolean          | no                                   | (**If enabled, requires**: `two_factor_grace_period`) Require all users to set up two-factor authentication. |
| `resource_usage_limits`                | hash             | no                                   | Definition for resource usage limits enforced in Sidekiq workers. This setting is available for GitLab.com only. |
| `restricted_visibility_levels`           | array of strings | no                                   | Selected levels cannot be used by non-Administrator users for groups, projects, or snippets. Can take `private`, `internal`, and `public` as a parameter. Default is `null` which means there is no restriction. Cannot select levels that are set as `default_project_visibility` and `default_group_visibility`. |
| `rsa_key_restriction`                    | integer          | no                                   | The minimum allowed bit length of an uploaded RSA key. Default is `0` (no restriction). `-1` disables RSA keys. |
| `session_expire_delay`                   | integer          | no                                   | Session duration in minutes. GitLab restart is required to apply changes. |
| `session_expire_from_init`               | boolean          | no                                   | If `true`, sessions expire a number of minutes after the session was created rather than after the last activity. This lifetime of a session is defined by `session_expire_delay`. |
| `security_policy_global_group_approvers_enabled` | boolean  | no                                   | Whether to look up merge request approval policy approval groups globally or within project hierarchies. |
| `security_approval_policies_limit`       | integer          | no                                   | Maximum number of active merge request approval policies for each security policy project. Default: 5. Maximum: 20 |
| `scan_execution_policies_action_limit`   | integer          | no                                   | Maximum number of `actions` for each scan execution policy. Default: 0. Maximum: 20 |
| `scan_execution_policies_per_configuration_limit`  | integer          | no                                   | Maximum number of scan execution policies allowed for each security policy configuration. Default: `5`. Maximum: `20`. Ultimate only. See [security policies](../user/application_security/policies/_index.md). |
| `scan_execution_policies_schedule_limit` | integer          | no                                   | Maximum number of `type: schedule` rules for each scan execution policy. Default: 0. Maximum: 20 |
| `security_txt_content`                    | string          | no                                   | [Public security contact information](../administration/settings/security_contact_information.md). |
| `security_mr_report_cache_lifetime_minutes` | integer       | no                                   | Number of minutes to cache security reports on merge requests (10-60). Default: 10. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/223399) in GitLab 18.10. |
| `security_scan_stale_after_days`          | integer          | no                                   | Number of days to retain security scan data before purging. Must be between 7 and 90 days. Default: 30 days for GitLab.com, 90 days for GitLab Self-Managed. Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/222998) in GitLab 18.9. |
| `service_access_tokens_expiration_enforced` | boolean       | no                                   | Flag to indicate if token expiry date can be optional for service account users. Premium and Ultimate only. |
| `shared_runners_enabled`                 | boolean          | no                                   | (**If enabled, requires**: `shared_runners_text` and `shared_runners_minutes`) Enable instance runners for new projects. |
| `shared_runners_minutes`                 | integer          | required by: `shared_runners_enabled` | Set the maximum number of compute minutes that a group can use on instance runners every month. Premium and Ultimate only. |
| `shared_runners_text`                    | string           | required by: `shared_runners_enabled` | Instance runners text. |
| `runner_token_expiration_interval`         | integer        | no                                   | Set the expiration time (in seconds) of authentication tokens of newly registered instance runners. Minimum value is 7200 seconds. For more information, see [Automatically rotate authentication tokens](../ci/runners/configure_runners.md#automatically-rotate-runner-authentication-tokens). |
| `group_runner_token_expiration_interval`   | integer        | no                                   | Set the expiration time (in seconds) of authentication tokens of newly registered group runners. Minimum value is 7200 seconds. For more information, see [Automatically rotate authentication tokens](../ci/runners/configure_runners.md#automatically-rotate-runner-authentication-tokens). |
| `project_runner_token_expiration_interval` | integer        | no                                   | Set the expiration time (in seconds) of authentication tokens of newly registered project runners. Minimum value is 7200 seconds. For more information, see [Automatically rotate authentication tokens](../ci/runners/configure_runners.md#automatically-rotate-runner-authentication-tokens). |
| `sidekiq_job_limiter_mode`                        | string  | no                                   | `track` or `compress`. Sets the behavior for [Sidekiq job size limits](../administration/settings/sidekiq.md). Default: 'compress'. |
| `sidekiq_job_limiter_compression_threshold_bytes` | integer | no                                   | The threshold in bytes at which Sidekiq jobs are compressed before being stored in Redis. Default: 100,000 bytes (100 KB). |
| `sidekiq_job_limiter_limit_bytes`                 | integer | no                                   | The threshold in bytes at which Sidekiq jobs are rejected. Default: 0 bytes (doesn't reject any job). |
| `sidekiq_timezone_override`               | string           | no                                   | IANA timezone identifier (for example, `America/Chicago`) applied to all Sidekiq cron jobs. When blank, no override is applied and cron jobs use the Rails application timezone. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/244922) in GitLab 19.2. |
| `signin_enabled`                         | string           | no                                   | (Deprecated: Use `password_authentication_enabled_for_web` instead) Flag indicating if password authentication is enabled for the web interface. |
| `sign_in_restrictions`                   | hash             | no                                   | Application sign in restrictions. |
| `signup_enabled`                         | boolean          | no                                   | Enable registration. Default is `true`. |
| `silent_admin_exports_enabled`           | boolean          | no                                   | Enable [Silent admin exports](../administration/settings/import_and_export_settings.md#enable-silent-admin-exports). Default is `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/148918) in GitLab 17.0. |
| `silent_mode_enabled`                    | boolean          | no                                   | Enable [Silent mode](../administration/silent_mode/_index.md). Default is `false`. |
| `slack_app_enabled`                      | boolean          | no                                   | (**If enabled, requires**: `slack_app_id`, `slack_app_secret`, `slack_app_signing_secret`, and `slack_app_verification_token`) Enable the GitLab for Slack app. |
| `slack_app_id`                           | string           | required by: `slack_app_enabled`     | The client ID of the GitLab for Slack app. |
| `slack_app_secret`                       | string           | required by: `slack_app_enabled`     | The client secret of the GitLab for Slack app. Used for authenticating OAuth requests from the app. |
| `slack_app_signing_secret`               | string           | required by: `slack_app_enabled`     | The signing secret of the GitLab for Slack app. Used for authenticating API requests from the app. |
| `slack_app_verification_token`           | string           | required by: `slack_app_enabled`     | The verification token of the GitLab for Slack app. This method of authentication is deprecated by Slack and used only for authenticating slash commands from the app. |
| `snippet_size_limit`                     | integer          | no                                   | Maximum snippet content size in bytes. Default: 52428800 bytes (50 MB). |
| `snowplow_app_id`                        | string           | no                                   | The Snowplow site name / application ID. (for example, `gitlab`) |
| `snowplow_collector_hostname`            | string           | required by: `snowplow_enabled`      | The Snowplow collector hostname. (for example, `your-snowplow-collector.example.com`) |
| `snowplow_database_collector_hostname`   | string           | no                                   | The Snowplow collector for database events hostname. (for example, `your-db-snowplow-collector.example.com`) |
| `snowplow_cookie_domain`                 | string           | no                                   | The Snowplow cookie domain. (for example, `.gitlab.com`) |
| `snowplow_enabled`                       | boolean          | no                                   | Enable snowplow tracking. |
| `sourcegraph_enabled`                    | boolean          | no                                   | Enables Sourcegraph integration. Default is `false`. **If enabled, requires** `sourcegraph_url`. |
| `sourcegraph_public_only`                | boolean          | no                                   | Blocks Sourcegraph from being loaded on private and internal projects. Default is `true`. |
| `sourcegraph_url`                        | string           | required by: `sourcegraph_enabled`   | The Sourcegraph instance URL for integration. |
| `spam_check_endpoint_enabled`            | boolean          | no                                   | Enables spam checking using external Spam Check API endpoint. Default is `false`. |
| `spam_check_endpoint_url`                | string           | no                                   | URL of the external Spamcheck service endpoint. Valid URI schemes are `grpc` or `tls`. Specifying `tls` forces communication to be encrypted. |
| `spam_check_api_key`                     | string           | no                                   | API key used by GitLab for accessing the Spam Check service endpoint. |
| `enable_artifact_external_redirect_warning_page` | boolean  | no                                   | Show the external redirect page that warns you about user-generated content in GitLab Pages. |
| `subscription_usage_per_day_limit` | integer | no | Maximum number of `subscriptionUsage` and `trialUsage` GraphQL requests every day for each user. Default: `40000`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268308) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_subscription_usage_rate_limits`. Disabled by default. |
| `subscription_usage_per_hour_limit` | integer | no | Maximum number of `subscriptionUsage` and `trialUsage` GraphQL requests every hour for each user. Default: `10000`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268308) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_subscription_usage_rate_limits`. Disabled by default. |
| `subscription_usage_per_minute_limit` | integer | no | Maximum number of `subscriptionUsage` and `trialUsage` GraphQL requests every minute for each user. Default: `300`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268308) in GitLab 19.6. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_subscription_usage_rate_limits`. Disabled by default. |
| `subscriptions_payment_form_per_hour_limit` | integer | no | Maximum number of payment form requests every hour for each authenticated user, or for each IP address during identity verification. Default: `35`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269651) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_subscriptions_payment_form_rate_limits`. Disabled by default. |
| `subscriptions_validate_payment_method_per_hour_limit` | integer | no | Maximum number of payment method validation requests every hour for each authenticated user, or for each IP address during identity verification. Default: `10`. Set to `0` to disable the rate limit. This setting is available for GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269651) in GitLab 19.7. Requests over this limit are rejected only [with a feature flag](../administration/feature_flags/_index.md) named `enforce_subscriptions_payment_form_rate_limits`. Disabled by default. |
| `system_hooks_create_limit`              | integer          | no                                   | Maximum number of system hooks a user can create every minute. Default: 5. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264311) in GitLab 19.6. |
| `tags_create_limit`                      | integer          | no                                   | Maximum number of tag creation requests allowed every 30 minutes for each project. Applies to the REST API endpoint for creating a tag, the GraphQL `tagCreate` mutation, tag creation in the UI, and the `/tag` quick action. Default: `100`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/252393) in GitLab 19.4. |
| `terminal_max_session_time`              | integer          | no                                   | Maximum time for web terminal websocket connection (in seconds). Set to `0` for unlimited time. |
| `terms`                                  | text             | required by: `enforce_terms`         | (**Required by**: `enforce_terms`) Markdown content for the ToS. |
| `third_party_agents_direct_access_limit` | integer          | no                                   | Maximum number of requests every minute for each user to `POST /ai/third_party_agents/direct_access`. Default: `50`. Set to `0` to disable the rate limit. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276989) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `third_party_agents_direct_access_rate_limit`. Disabled by default. |
| `throttle_authenticated_api_enabled`                      | boolean | no                                                              | (**If enabled, requires**: `throttle_authenticated_api_period_in_seconds` and `throttle_authenticated_api_requests_per_period`) Enable authenticated API request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). |
| `throttle_authenticated_api_period_in_seconds`            | integer | required by:`throttle_authenticated_api_enabled`            | Rate limit period (in seconds). |
| `throttle_authenticated_api_requests_per_period`          | integer | required by:`throttle_authenticated_api_enabled`            | Maximum requests in each period for each user. |
| `throttle_authenticated_dependency_proxy_enabled`             | boolean | conditionally | If `true`, enforces the authenticated dependency proxy request rate limit. Default value: `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627044) in GitLab 19.4. |
| `throttle_authenticated_dependency_proxy_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_authenticated_dependency_proxy_enabled` must be `true`. Default value: `15`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627044) in GitLab 19.4. |
| `throttle_authenticated_dependency_proxy_requests_per_period` | integer | no            | Maximum requests in each period for each user. `throttle_authenticated_dependency_proxy_enabled` must be `true`. Default value: `1000`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627044) in GitLab 19.4. |
| `throttle_authenticated_deprecated_api_enabled`             | boolean | no            | If `true`, enforces the authenticated request rate limit for [deprecated API endpoints](../rate_limits/api/deprecated.md). Default value: `false`. |
| `throttle_authenticated_deprecated_api_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_authenticated_deprecated_api_enabled` must be `true`. Default value: `3600`. |
| `throttle_authenticated_deprecated_api_requests_per_period` | integer | no            | Maximum requests in each period for each user. `throttle_authenticated_deprecated_api_enabled` must be `true`. Default value: `3600`. |
| `throttle_authenticated_files_api_enabled`             | boolean | no            | If `true`, enforces the authenticated request rate limit for the [Repository files API](../rate_limits/api/repository-files.md). Default value: `false`. |
| `throttle_authenticated_files_api_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_authenticated_files_api_enabled` must be `true`. Default value: `15`. |
| `throttle_authenticated_files_api_requests_per_period` | integer | no            | Maximum requests in each period for each user. `throttle_authenticated_files_api_enabled` must be `true`. Default value: `500`. |
| `throttle_authenticated_git_http_enabled`             | boolean | conditionally | If `true`, enforces the authenticated Git HTTP request rate limit. Default value: `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/191552) in GitLab 18.1 [with a feature flag](../administration/feature_flags/_index.md) named `git_authenticated_http_limit`. Disabled by default. [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/543768) in GitLab 18.3. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/561577) in GitLab 18.4. Feature flag `git_authenticated_http_limit` removed. |
| `throttle_authenticated_git_http_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_authenticated_git_http_enabled` must be `true`. Default value: `3600`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/191552) in GitLab 18.1 [with a feature flag](../administration/feature_flags/_index.md) named `git_authenticated_http_limit`. Disabled by default. [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/543768) in GitLab 18.3. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/561577) in GitLab 18.4. Feature flag `git_authenticated_http_limit` removed. |
| `throttle_authenticated_git_http_requests_per_period` | integer | no            | Maximum requests in each period for each user. `throttle_authenticated_git_http_enabled` must be `true`. Default value: `3600`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/191552) in GitLab 18.1 [with a feature flag](../administration/feature_flags/_index.md) named `git_authenticated_http_limit`. Disabled by default. [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/issues/543768) in GitLab 18.3. [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/561577) in GitLab 18.4. Feature flag `git_authenticated_http_limit` removed. |
| `throttle_authenticated_git_lfs_enabled`             | boolean | no            | If `true`, enforces the authenticated [Git LFS](../rate_limits/git.md#git-lfs) request rate limit. Default value: `false`. |
| `throttle_authenticated_git_lfs_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_authenticated_git_lfs_enabled` must be `true`. Default value: `60`. |
| `throttle_authenticated_git_lfs_requests_per_period` | integer | no            | Maximum requests in each period for each user. `throttle_authenticated_git_lfs_enabled` must be `true`. Default value: `1000`. |
| `throttle_authenticated_mcp_enabled`                                    | boolean | no                                                              | If `true`, enforces the rate limit on requests to the MCP Server endpoint, `/api/v4/mcp`, for any HTTP method. Does not apply to other MCP endpoints. Default value: `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256468) in GitLab 19.5. |
| `throttle_authenticated_mcp_period_in_seconds`                          | integer | no                                                              | Rate limit period in seconds. `throttle_authenticated_mcp_enabled` must be `true`. Default value: `60`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256468) in GitLab 19.5. |
| `throttle_authenticated_mcp_requests_per_period`                        | integer | no                                                              | Maximum requests in each period for each user. `throttle_authenticated_mcp_enabled` must be `true`. Default value: `600`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256468) in GitLab 19.5. |
| `throttle_authenticated_packages_api_enabled`             | boolean | no                                                              | (**If enabled, requires**: `throttle_authenticated_packages_api_period_in_seconds` and `throttle_authenticated_packages_api_requests_per_period`) Enable authenticated API request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). View [package registry rate limits](../rate_limits/api/package-registry.md) for more details. |
| `throttle_authenticated_packages_api_period_in_seconds`   | integer | required by:`throttle_authenticated_packages_api_enabled`   | Rate limit period (in seconds). View [package registry rate limits](../rate_limits/api/package-registry.md) for more details. |
| `throttle_authenticated_packages_api_requests_per_period` | integer | required by:`throttle_authenticated_packages_api_enabled`   | Maximum requests in each period for each user. View [package registry rate limits](../rate_limits/api/package-registry.md) for more details. |
| `throttle_authenticated_web_enabled`                      | boolean | no                                                              | (**If enabled, requires**: `throttle_authenticated_web_period_in_seconds` and `throttle_authenticated_web_requests_per_period`) Enable authenticated web request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). |
| `throttle_authenticated_web_period_in_seconds`            | integer | required by:`throttle_authenticated_web_enabled`            | Rate limit period (in seconds). |
| `throttle_authenticated_web_requests_per_period`          | integer | required by:`throttle_authenticated_web_enabled`            | Maximum requests in each period for each user. |
| `throttle_incident_management_notification_enabled`  | boolean          | no                                   | If `true`, enforces the inbound incident management alert rate limit for each project. Default value: `false`. GitLab Self-Managed and GitLab Dedicated, Ultimate only. See [Incident management rate limits](../administration/settings/incident_management_rate_limits.md). |
| `throttle_incident_management_notification_period_in_seconds`  | integer          | no                                   | Rate limit period in seconds. `throttle_incident_management_notification_enabled` must be `true`. Default value: `3600`. GitLab Self-Managed and GitLab Dedicated, Ultimate only. |
| `throttle_incident_management_notification_per_period`  | integer          | no                                   | Maximum inbound alert requests in each period for each project. `throttle_incident_management_notification_enabled` must be `true`. Default value: `3600`. GitLab Self-Managed and GitLab Dedicated, Ultimate only. |
| `throttle_protected_paths_enabled`             | boolean | no            | If `true`, enforces the rate limit on [protected paths](../administration/settings/protected_paths.md). Default value: `false`. |
| `throttle_protected_paths_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_protected_paths_enabled` must be `true`. Default value: `60`. |
| `throttle_protected_paths_requests_per_period` | integer | no            | Maximum requests in each period for each IP address. `throttle_protected_paths_enabled` must be `true`. Default value: `10`. |
| `throttle_unauthenticated_enabled`                        | boolean | no                                                              | ([Deprecated](https://gitlab.com/gitlab-org/gitlab/-/issues/335300) in GitLab 14.3. Use `throttle_unauthenticated_web_enabled` or `throttle_unauthenticated_api_enabled` instead.) (**If enabled, requires**: `throttle_unauthenticated_period_in_seconds` and `throttle_unauthenticated_requests_per_period`) Enable unauthenticated web request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). |
| `throttle_unauthenticated_period_in_seconds`              | integer | required by:`throttle_unauthenticated_enabled`              | ([Deprecated](https://gitlab.com/gitlab-org/gitlab/-/issues/335300) in GitLab 14.3. Use `throttle_unauthenticated_web_period_in_seconds` or `throttle_unauthenticated_api_period_in_seconds` instead.) Rate limit period in seconds. |
| `throttle_unauthenticated_requests_per_period`            | integer | required by:`throttle_unauthenticated_enabled`              | ([Deprecated](https://gitlab.com/gitlab-org/gitlab/-/issues/335300) in GitLab 14.3. Use `throttle_unauthenticated_web_requests_per_period` or `throttle_unauthenticated_api_requests_per_period` instead.) Maximum requests in each period for each IP. |
| `throttle_unauthenticated_api_enabled`                    | boolean | no                                                              | (**If enabled, requires**: `throttle_unauthenticated_api_period_in_seconds` and `throttle_unauthenticated_api_requests_per_period`) Enable unauthenticated API request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). |
| `throttle_unauthenticated_api_period_in_seconds`          | integer | required by:`throttle_unauthenticated_api_enabled`          | Rate limit period in seconds. |
| `throttle_unauthenticated_api_requests_per_period`        | integer | required by:`throttle_unauthenticated_api_enabled`          | Maximum requests in each period for each IP. |
| `throttle_unauthenticated_deprecated_api_enabled`             | boolean | no            | If `true`, enforces the unauthenticated request rate limit for deprecated API endpoints. Default value: `false`. |
| `throttle_unauthenticated_deprecated_api_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_unauthenticated_deprecated_api_enabled` must be `true`. Default value: `3600`. |
| `throttle_unauthenticated_deprecated_api_requests_per_period` | integer | no            | Maximum requests in each period for each IP address. `throttle_unauthenticated_deprecated_api_enabled` must be `true`. Default value: `1800`. |
| `throttle_unauthenticated_files_api_enabled`             | boolean | no            | If `true`, enforces the unauthenticated request rate limit for the Repository files API. Default value: `false`. |
| `throttle_unauthenticated_files_api_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_unauthenticated_files_api_enabled` must be `true`. Default value: `15`. |
| `throttle_unauthenticated_files_api_requests_per_period` | integer | no            | Maximum requests in each period for each IP address. `throttle_unauthenticated_files_api_enabled` must be `true`. Default value: `125`. |
| `throttle_unauthenticated_git_http_enabled`             | boolean | conditionally | If `true`, enforces the unauthenticated Git HTTP request rate limit. Default value: `false`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/147112) in GitLab 17.0. |
| `throttle_unauthenticated_git_http_period_in_seconds`   | integer | no            | Rate limit period in seconds. `throttle_unauthenticated_git_http_enabled` must be `true`. Default value: `3600`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/147112) in GitLab 17.0. |
| `throttle_unauthenticated_git_http_requests_per_period` | integer | no            | Maximum requests in each period for each IP. `throttle_unauthenticated_git_http_enabled` must be `true`. Default value: `3600`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/147112) in GitLab 17.0. |
| `throttle_unauthenticated_packages_api_enabled`           | boolean | no                                                              | (**If enabled, requires**: `throttle_unauthenticated_packages_api_period_in_seconds` and `throttle_unauthenticated_packages_api_requests_per_period`) Enable unauthenticated API request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). View [package registry rate limits](../rate_limits/api/package-registry.md) for more details. |
| `throttle_unauthenticated_packages_api_period_in_seconds` | integer | required by:`throttle_unauthenticated_packages_api_enabled` | Rate limit period (in seconds). View [package registry rate limits](../rate_limits/api/package-registry.md) for more details. |
| `throttle_unauthenticated_packages_api_requests_per_period` | integer | required by:`throttle_unauthenticated_packages_api_enabled` | Maximum requests in each period for each user. View [package registry rate limits](../rate_limits/api/package-registry.md) for more details. |
| `throttle_unauthenticated_web_enabled`                    | boolean | no                                                              | (**If enabled, requires**: `throttle_unauthenticated_web_period_in_seconds` and `throttle_unauthenticated_web_requests_per_period`) Enable unauthenticated web request rate limit. Helps reduce request volume (for example, from crawlers or abusive bots). |
| `throttle_unauthenticated_web_period_in_seconds`          | integer | required by:`throttle_unauthenticated_web_enabled`          | Rate limit period in seconds. |
| `throttle_unauthenticated_web_requests_per_period`        | integer | required by:`throttle_unauthenticated_web_enabled`          | Maximum requests in each period for each IP. |
| `time_tracking_limit_to_hours`           | boolean          | no                                   | Limit display of time tracking units to hours. Default is `false`. |
| `todos_list_api_limit`                   | integer          | no                                   | Maximum number of requests every minute for each user to the [list to-do items](todos.md#list-all-to-do-items) endpoint (`GET /todos`). Default: `300`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265469) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `todos_list_api_rate_limit`. Disabled by default. |
| `top_level_group_creation_enabled`           | boolean          | no                                   | Allows a user to create top-level-groups. Default is `true`. |
| `track_namespace_visits_limit`           | integer          | no                                   | Maximum number of group and project visits tracked every minute for each user. Default: `60`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272280) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `enforce_track_namespace_visits_rate_limit`. Disabled by default. While the flag is disabled, requests over the limit are logged but not blocked. |
| `trial_create_limit`                     | integer          | no                                   | Maximum number of trial creation requests every hour for each user. Default: `10`. Set to `0` to disable the rate limit. GitLab.com only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271030) in GitLab 19.7. |
| `two_factor_grace_period`                | integer          | required by: `require_two_factor_authentication` | Amount of time (in hours) that users are allowed to skip forced configuration of two-factor authentication. |
| `unconfirmed_users_delete_after_days`    | integer          | no                                   | Specifies how many days after account creation to delete users who have not confirmed their email. Only applicable if `delete_unconfirmed_users` is set to `true`. Must be `1` or greater. Default is `7`. GitLab Self-Managed, Premium and Ultimate only. |
| `unique_ips_limit_enabled`               | boolean          | no                                   | (**If enabled, requires**: `unique_ips_limit_per_user` and `unique_ips_limit_time_window`) Limit sign in from multiple IPs. |
| `unique_ips_limit_per_user`              | integer          | required by: `unique_ips_limit_enabled` | Maximum number of IPs for each user. |
| `unique_ips_limit_time_window`           | integer          | required by: `unique_ips_limit_enabled` | How many seconds an IP is counted towards the limit. |
| `update_runner_versions_enabled`         | boolean          | no                                   | Fetch GitLab Runner release version data from GitLab.com. For more information, see how to [determine which runners need to be upgraded](../ci/runners/runners_scope.md#determine-which-runners-need-to-be-upgraded). |
| `usage_ping_enabled`                     | boolean          | no                                   | Every week GitLab reports license usage back to GitLab, Inc. |
| `gitlab_product_usage_data_enabled`      | boolean          | no                                   | Indicates if product usage data collection is enabled. When the `GITLAB_PRODUCT_USAGE_DATA_ENABLED` environment variable is set, the API returns the effective value from the environment variable. |
| `gitlab_product_usage_data_source`       | string           | no                                   | Read-only. Indicates the source of the `gitlab_product_usage_data_enabled` setting. Returns `environment` if the `GITLAB_PRODUCT_USAGE_DATA_ENABLED` environment variable is set, otherwise returns `database`. |
| `use_clickhouse_for_analytics`           | boolean          | no                                   | Enables ClickHouse as a data source for analytics reports. ClickHouse must be configured for this setting to take effect. Available on Premium and Ultimate only. |
| `use_nats_for_audit_streaming`           | boolean          | no                                   | Route audit event streaming through NATS JetStream. NATS must be configured for this setting to take effect. Available on Premium and Ultimate only. |
| `include_optional_metrics_in_service_ping` | boolean         | no                                   | Whether or not optional metrics are enabled in Service Ping. |
| `user_deactivation_emails_enabled`       | boolean          | no                                   | Send an email to users upon account deactivation. |
| `user_default_external`                  | boolean          | no                                   | Newly registered users are external by default. |
| `user_default_internal_regex`            | string           | no                                   | Specify an email address regex pattern to identify default internal users. |
| `user_defaults_to_private_profile`       | boolean          | no                                   | Newly created users have private profile by default. Defaults to `false`. |
| `user_oauth_applications`                | boolean          | no                                   | Allow users to register any application to use GitLab as an OAuth provider. This setting does not affect group-level OAuth applications. |
| `user_show_add_ssh_key_message`          | boolean          | no                                   | When set to `false` disable the `You won't be able to pull or push repositories via SSH until you add an SSH key to your profile` warning shown to users with no uploaded SSH key. |
| `version_check_enabled`                  | boolean          | no                                   | Let GitLab inform you when an update is available. |
| `valid_runner_registrars`                | array of strings | no                                   | List of types which are allowed to register a GitLab Runner. Can be `[]`, `['group']`, `['project']`, or `['group', 'project']`. |
| `value_stream_stage_metrics_limit`       | integer          | no                                   | Maximum number of [value stream analytics](../user/group/value_stream_analytics/_index.md) stage metrics loaded through the GraphQL API every minute for each user, or for each IP address for unauthenticated requests. Each stage in a request counts once. Default: `0`, which disables the rate limit. On GitLab.com, the limit is `150`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272568) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `vsa_stage_metrics_rate_limit`. Disabled by default. |
| `vscode_extension_marketplace`           | hash             | no                                   | Settings for VS Code Extension Marketplace. Used by [Web IDE](../user/project/web_ide/_index.md) and [Workspaces](../user/workspace/_index.md). |
| `vulnerability_bulk_dismiss_per_hour_limit` | integer          | no                                   | Maximum number of `vulnerabilitiesDismiss` GraphQL mutation calls every hour for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is 11,200. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276040) in GitLab 19.7. Calls over the limit are rejected only when the `enforce_vulnerability_bulk_dismiss_rate_limit` feature flag is enabled. Otherwise, they are only logged. |
| `vulnerability_bulk_dismiss_per_minute_limit` | integer          | no                                   | Maximum number of `vulnerabilitiesDismiss` GraphQL mutation calls every minute for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is 520. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276040) in GitLab 19.7. Calls over the limit are rejected only when the `enforce_vulnerability_bulk_dismiss_rate_limit` feature flag is enabled. Otherwise, they are only logged. |
| `vulnerability_management_policies_per_configuration_limit`  | integer          | no                                   | Maximum number of vulnerability management policies allowed for each security policy configuration. Default: `5`. Maximum: `20`. Ultimate only. See [security policies](../user/application_security/policies/_index.md). |
| `vulnerability_severity_override_per_hour_limit` | integer          | no                                   | Maximum number of `vulnerabilitiesSeverityOverride` GraphQL mutation calls every hour for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is 4,000. Calls over the limit are rejected only when the `enforce_vulnerability_severity_override_rate_limit` feature flag is enabled. Otherwise, they are only logged. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276041) in GitLab 19.7. |
| `vulnerability_severity_override_per_minute_limit` | integer          | no                                   | Maximum number of `vulnerabilitiesSeverityOverride` GraphQL mutation calls every minute for each user. Default: `0`, which disables the rate limit. On GitLab.com, the limit is 160. Calls over the limit are rejected only when the `enforce_vulnerability_severity_override_rate_limit` feature flag is enabled. Otherwise, they are only logged. Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276041) in GitLab 19.7. |
| `web_hook_event_resend_limit`            | integer          | no                                   | Maximum number of webhook event resend requests every minute, for each user, for a given project or group. Default: 5. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/587887) in GitLab 19.3. |
| `web_hook_test_limit`                    | integer          | no                                   | Maximum number of webhook test requests every minute, for each user, for a given project, group, or organization. Default: 5. Set to `0` to disable limits. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/587887) in GitLab 19.3. |
| `work_item_hierarchy_add_children_limit` | integer          | no                                   | Maximum number of child items each user can add to work items or epics every minute. Applies to the `workItemHierarchyAddChildrenItems` GraphQL mutation, `childrenIds` in the `workItemUpdate` GraphQL mutation, the `/add_child` quick action, and the REST API endpoints for [assigning an issue to an epic](epic_issues.md#assign-an-issue-to-an-epic) and [assigning a child epic](epic_links.md#assign-a-child-epic). Default: `300`. Set to `0` to disable the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266141) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `work_item_hierarchy_add_children_limits`. Disabled by default. |
| `work_item_move_limit`                   | integer          | no                                   | Maximum number of issue and work item moves and clones every minute for each user. Default: `100`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268181) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `work_item_move_rate_limit_enforce`. Disabled by default. |
| `work_item_update_limit`                 | integer          | no                                   | Maximum number of issue, epic, and work item updates every minute for each user. Default: `1200`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268180) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `work_item_update_rate_limit`. Disabled by default. |
| `whats_new_variant`                      | string           | no                                   | What's new variant, possible values: `all_tiers`, `current_tier`, and `disabled`. |
| `wiki_page_max_content_bytes`            | integer          | no                                   | Maximum wiki page content size in bytes. Default: 5242880 bytes (5 MB). The minimum value is 1024 bytes. |
| `wiki_read_request_limit_unauthenticated` | integer         | no                                   | Maximum number of requests every minute from unauthenticated users to read a project or group wiki. Applies to the wiki pages in the UI and to the REST API endpoints that list and retrieve wiki pages. Default: `500`. Set to `0` to turn off the rate limit. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266523) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `wiki_read_unauthenticated_rate_limit_enforce`. Disabled by default. |
| `bulk_import_concurrent_pipeline_batch_limit` | integer     | no                                   | Maximum simultaneous direct transfer batch exports to process. |
| `concurrent_relation_batch_export_limit` | integer          | no                                   | Maximum number of simultaneous batch export jobs to process. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/169122) in GitLab 17.6. |
| `concurrent_relation_export_limit`       | integer          | no                                   | Maximum number of simultaneous project file exports to process. Default: 25. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250244) in GitLab 19.4 [with a feature flag](../administration/feature_flags/_index.md) named `limit_concurrent_project_exports`. [Enabled by default](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273045) in GitLab 19.7. |
| `asciidoc_max_includes`                  | integer          | no                                   | Maximum limit of AsciiDoc include directives being processed in any one document. Default: 32. Maximum: 64. |
| `duo_agent_platform_enabled`             | boolean          | no                                   | Indicates whether GitLab Duo Agent Platform features are turned on for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. |
| `duo_project_memory_enabled`             | boolean          | no                                   | If `true`, allows project memory for this instance. Default: `false`. GitLab Self-Managed and GitLab Dedicated, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/649165) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.8. |
| `duo_availability`                       | string           | no                                   | GitLab Duo availability setting for this instance. Valid values are `always_on`, `default_on`, `default_off`, and `never_on`. `default_on` and `default_off` turn GitLab Duo on and off by default. `always_on` and `never_on` lock GitLab Duo on and off for a top-level group. `never_on` also turns off experiment and beta GitLab Duo features. Sets `duo_features_enabled` and `lock_duo_features_enabled`. GitLab Self-Managed, Premium and Ultimate only. |
| `duo_code_review_default_level`           | string           | no                                   | Default review level for Code Review Flow. One of `lite` or `standard`. Default: `lite`. If `duo_code_review_level_allowed` is `false`, `standard` is saved as `lite`. See [review level](../user/duo_agent_platform/flows/foundational_flows/code_review/_index.md#review-level). Beta. [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/23598) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `duo_code_review_deep_flow`. Disabled by default. Feature flag `duo_code_review_deep_flow` [renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23598) to `duo_code_review_standard_flow` in GitLab 19.7. [Renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23598) from `duo_code_review_default_depth` in GitLab 19.7. Values `standard` and `deep` [renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23598) to `lite` and `standard` in GitLab 19.7. [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268528) in GitLab 19.7. |
| `duo_code_review_level_allowed`           | boolean          | no                                   | If `true`, Code Review Flow can run Standard reviews. Default: `true`. See [review level](../user/duo_agent_platform/flows/foundational_flows/code_review/_index.md#review-level). Beta. [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/23598) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `duo_code_review_deep_flow`. Disabled by default. Feature flag `duo_code_review_deep_flow` [renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23598) to `duo_code_review_standard_flow` in GitLab 19.7. [Renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23598) from `duo_code_review_depth_allowed` in GitLab 19.7. [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268528) in GitLab 19.7. |
| `duo_code_suggestions_enabled`           | boolean          | no                                   | Indicates whether GitLab Duo Code Suggestions is turned on for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/638481) in GitLab 19.7. |
| `duo_custom_agents_enabled`              | boolean          | no                                   | Indicates whether custom agents are allowed for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/594615) in GitLab 19.0. |
| `duo_custom_flows_enabled`               | boolean          | no                                   | Indicates whether custom flows are allowed for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/594615) in GitLab 19.0. |
| `duo_external_agents_enabled`            | boolean          | no                                   | Indicates whether external agents are allowed for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/594615) in GitLab 19.0. |
| `duo_features_enabled`                   | boolean          | no                                   | Indicates whether GitLab Duo features are enabled for this instance. GitLab Self-Managed, Premium and Ultimate only. |
| `duo_remote_flows_enabled`               | boolean          | no                                   | Indicates whether GitLab Duo remote flows are turned on for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. |
| `duo_scheduled_automations_enabled`      | boolean          | no                                   | Indicates whether GitLab Duo flows are allowed to run on a schedule for this instance. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139) in GitLab 19.6. |
| `duo_token_usage_tracking_enabled`       | boolean          | no                                   | Indicates whether GitLab records the input and output tokens that each GitLab Duo Non-Agentic Chat request uses, by user and model. Default: `true`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631777) in GitLab 19.6. |
| `duo_workflow_file_attachments_enabled`  | boolean          | no                                   | Indicates whether users can attach files to GitLab Duo Chat messages. Default: `true`. GitLab Self-Managed and GitLab Dedicated, Premium and Ultimate only. [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/20481) in GitLab 19.6. |
| `lock_duo_code_suggestions_enabled`      | boolean          | no                                   | Indicates whether the Code Suggestions enabled setting is enforced for all groups. Default: `false`. Always `true` when `duo_code_suggestions_enabled` is `false`. Becomes `false` when `duo_code_suggestions_enabled` changes to `true`, unless the same request sets this attribute. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/638481) in GitLab 19.7. |
| `lock_duo_custom_agents_enabled`         | boolean          | no                                   | Indicates whether the custom agents enabled setting is enforced for all groups. Default: `false`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/594615) in GitLab 19.0. |
| `lock_duo_custom_flows_enabled`          | boolean          | no                                   | Indicates whether the custom flows enabled setting is enforced for all groups. Default: `false`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/594615) in GitLab 19.0. |
| `lock_duo_external_agents_enabled`       | boolean          | no                                   | Indicates whether the external agents enabled setting is enforced for all groups. Default: `false`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/594615) in GitLab 19.0. |
| `lock_duo_features_enabled`              | boolean          | no                                   | Indicates whether the GitLab Duo features enabled setting is enforced for all subgroups. GitLab Self-Managed, Premium and Ultimate only. |
| `lock_duo_remote_flows_enabled`          | boolean          | no                                   | Indicates whether the GitLab Duo remote flows enabled setting is enforced for all groups and projects. Default: `false`. GitLab Self-Managed, Premium and Ultimate only. |
| `lock_duo_scheduled_automations_enabled` | boolean          | no                                   | Indicates whether the scheduled automations enabled setting is enforced for all groups. Default: `false`. GitLab Self-Managed, Premium and Ultimate only. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634139) in GitLab 19.6. |
| `nuget_skip_metadata_url_validation` | boolean     | no                                   | Indicates whether to skip metadata URL validation for the NuGet package. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/145887) in GitLab 17.0. |
| `helm_max_packages_count` | integer     | no                                   | Maximum number of Helm packages that can be listed for each channel. Must be at least 1. Default is 1000. |
| `require_admin_two_factor_authentication` | boolean         | no | Allow administrators to require 2FA for all administrators on the instance. |
| `secret_push_protection_available` | boolean         | no | Allow projects to enable secret push protection. This does not enable secret push protection. Ultimate only. |
| `disable_invite_members` | boolean         | no | Disable invite members functionality for group. |
| `enforce_pipl_compliance` | boolean | no | Sets whether pipl compliance is enforced for the saas application or not |
| `iframe_rendering_enabled`               | boolean          | no                                   | Allow rendering of iframes. Disabled by default. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/200864) in GitLab 18.7. |
| `iframe_rendering_allowlist`             | array of strings | no                                   | IDs of the embed providers users can embed content from. For more information, see [embedded content](../user/markdown.md#embedded-content). [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/200864) in GitLab 18.7. [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254945) to accept embed provider IDs instead of domains in GitLab 19.5. |
| `iframe_rendering_allowlist_raw`         | string           | no                                   | Raw newline- or comma-separated list of IDs of the embed providers users can embed content from. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/200864) in GitLab 18.7. [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254945) to accept embed provider IDs instead of domains in GitLab 19.5. |
| `usage_billing`                          | object           | no                                   | Usage Billing Settings. Check `ee/app/validators/json_schemas/usage_billing_settings.json` for schema definition |

### Dormant project settings

You can configure dormant projects deletion or turn it off.

| Attribute                                | Type             | Required                             | Description |
|------------------------------------------|------------------|:------------------------------------:|-------------|
| `delete_inactive_projects`               | boolean          | no                                   | Enable [dormant project deletion](../administration/dormant_project_deletion.md). Default is `false`. |
| `inactive_projects_delete_after_months`  | integer          | no                                   | If `delete_inactive_projects` is `true`, the time (in months) to wait before deleting dormant projects. Default is `2`. |
| `inactive_projects_min_size_mb`          | integer          | no                                   | If `delete_inactive_projects` is `true`, the minimum repository size for projects to be checked for inactivity. Default is `0`. |
| `inactive_projects_send_warning_email_after_months` | integer | no                                 | If `delete_inactive_projects` is `true`, sets the time (in months) to wait before emailing Maintainers that the project is scheduled to be deleted because it is dormant. Default is `1`. |

### Package registry settings: Package file size limits

The package file size limits are not part of the Application settings API.
Instead, these settings can be accessed using the [Plan limits API](plan_limits.md).

## Related topics

- [Options for `default_branch_protection_defaults`](groups.md#options-for-default_branch_protection_defaults)
