# Plan limits API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Use this API to view and change the [application limits](../administration/instance_limits.md) for your instance.

On GitLab Self-Managed and GitLab Dedicated, all limits are set on the `default` plan.
These limits are instance settings and do not depend on your subscription tier.
Other plans exist only for GitLab.com.

Prerequisites:

- You must have administrator access to the instance.

## Retrieve current plan limits

Retrieves the current limits of a plan on the GitLab instance.

```plaintext
GET /application/plan_limits
```

| Attribute                         | Type    | Required | Description |
| --------------------------------- | ------- | -------- | ----------- |
| `plan_name`                       | string  | no       | Name of the plan to get the limits from. Default: `default`. |

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/application/plan_limits"
```

Example response:

```json
{
  "ai_project_memories_per_user": 50,
  "ci_instance_level_variables": 25,
  "ci_pipeline_inputs_count": 20,
  "ci_pipeline_size": 0,
  "ci_pipeline_variables_count": 0,
  "ci_variable_value_size": 0,
  "ci_variable_file_value_size": 0,
  "ci_active_jobs": 0,
  "ci_project_subscriptions": 2,
  "ci_pipeline_schedules": 10,
  "ci_needs_size_limit": 50,
  "ci_job_variables_count": 0,
  "ci_project_variables_count": 0,
  "ci_group_variables_count": 0,
  "ci_pipeline_schedule_variables_count": 0,
  "ci_registered_group_runners": 1000,
  "ci_registered_project_runners": 1000,
  "dotenv_size": 5120,
  "dotenv_variables": 20,
  "cargo_max_file_size": 5368709120,
  "conan_max_file_size": 3221225472,
  "dap_concurrent_sessions": 0,
  "draft_notes_per_merge_request": 200,
  "enforcement_limit": 10000,
  "generic_packages_max_file_size": 5368709120,
  "git_egress_bytes_per_month": 0,
  "git_egress_limit_mode": "log",
  "helm_max_file_size": 5242880,
  "notification_limit": 10000,
  "maven_max_file_size": 3221225472,
  "npm_max_file_size": 524288000,
  "nuget_max_file_size": 524288000,
  "organization_hooks": 50,
  "max_pipelines_per_merge_train": 20,
  "pipeline_hierarchy_size": 1000,
  "pypi_max_file_size": 3221225472,
  "service_desk_outbound_emails_per_hour": 0,
  "service_desk_outbound_emails_per_day": 0,
  "swift_max_file_size": 104857600,
  "terraform_module_max_file_size": 1073741824,
  "storage_size_limit": 15000
}
```

## Update plan limits

Updates the limits of a plan on the GitLab instance.

```plaintext
PUT /application/plan_limits
```

| Attribute                         | Type    | Required | Description |
| --------------------------------- | ------- | -------- | ----------- |
| `plan_name`                       | string  | yes      | Name of the plan to update. |
| `ai_project_memories_per_user`    | integer | no       | Maximum number of project memory entries one user can keep in a project. Default: `50`. Set to `0` for unlimited. GitLab does not enforce this limit yet. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280720) in GitLab 19.8. |
| `ci_instance_level_variables`     | integer | no       | Maximum number of Instance-level CI/CD variables that can be defined. |
| `ci_pipeline_inputs_count`        | integer | no       | Maximum number of CI/CD inputs in a single pipeline. Default: `20`. Maximum: `500`. Set to `0` to block all CI/CD inputs. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/601218) in GitLab 19.7. |
| `ci_pipeline_size`                | integer | no       | Maximum number of jobs in a single pipeline. |
| `ci_pipeline_variables_count`     | integer | no       | Maximum number of pipeline variables in a single pipeline. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253433) in GitLab 19.6. |
| `ci_variable_value_size`          | integer | no       | Maximum size of a CI/CD variable value in bytes. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253433) in GitLab 19.6. |
| `ci_variable_file_value_size`     | integer | no       | Maximum size of a file type CI/CD variable value in bytes. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253433) in GitLab 19.6. |
| `ci_active_jobs`                  | integer | no       | Total number of jobs in currently active pipelines. |
| `ci_project_subscriptions`        | integer | no       | Maximum number of pipeline subscriptions to and from a project. |
| `ci_pipeline_schedules`           | integer | no       | Maximum number of pipeline schedules. |
| `ci_needs_size_limit`             | integer | no       | Maximum number of [`needs`](../ci/yaml/needs.md) dependencies that a job can have. |
| `ci_job_variables_count`       | integer | no       | Maximum number of job variables in a single job. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254701) in GitLab 19.6. |
| `ci_project_variables_count`      | integer | no       | Maximum number of CI/CD variables in a project. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/613420) in GitLab 19.7. |
| `ci_group_variables_count`        | integer | no       | Maximum number of CI/CD variables in a group. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/613419) in GitLab 19.7. |
| `ci_pipeline_schedule_variables_count` | integer | no  | Maximum number of variables in a single pipeline schedule. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267557) in GitLab 19.7. |
| `ci_registered_group_runners`     | integer | no       | Maximum number of runners created or active in a group during the past seven days. |
| `ci_registered_project_runners`   | integer | no       | Maximum number of runners created or active in a project during the past seven days. |
| `dotenv_size`                     | integer | no       | Maximum size of a dotenv artifact in bytes. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/432529) in GitLab 17.1. |
| `dotenv_variables`                | integer | no       | Maximum number of variables in a dotenv artifact. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/432529) in GitLab 17.1. |
| `cargo_max_file_size`             | integer | no       | Maximum Cargo package file size in bytes. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/33060) in GitLab 19.3. |
| `conan_max_file_size`             | integer | no       | Maximum Conan package file size in bytes. |
| `dap_concurrent_sessions`         | integer | no       | Maximum number of active GitLab Duo Agent Platform sessions per top-level namespace. Set to `0` for unlimited. Default value: `0`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281067) in GitLab 19.8. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. |
| `draft_notes_per_merge_request`   | integer | no       | Maximum number of draft notes one user can have on a merge request. Set to `0` for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267480) in GitLab 19.6. |
| `enforcement_limit`               | integer | no       | Maximum storage size for root namespace limit enforcement in MiB. |
| `generic_packages_max_file_size`  | integer | no       | Maximum generic package file size in bytes. |
| `git_egress_bytes_per_month`      | integer | no       | Maximum number of bytes a top-level group or personal namespace can fetch through Gitway each month. Set to `0` for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645014) in GitLab 19.7. |
| `git_egress_limit_mode`           | string  | no       | What Gitway does with Git requests for a namespace that has reached `git_egress_bytes_per_month` this month. `log`, the default, allows them and logs them. `throttle` allows them and slows down clones and fetches over HTTPS and SSH at a rate that Gitway sets. `hard` refuses them. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645014) in GitLab 19.7. `throttle` mode [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/648167) in GitLab 19.8. |
| `helm_max_file_size`              | integer | no       | Maximum Helm chart file size in bytes. |
| `maven_max_file_size`             | integer | no       | Maximum Maven package file size in bytes. |
| `notification_limit`              | integer | no       | Maximum storage size for root namespace limit notifications in MiB. |
| `npm_max_file_size`               | integer | no       | Maximum NPM package file size in bytes. |
| `nuget_max_file_size`             | integer | no       | Maximum NuGet package file size in bytes. |
| `organization_hooks`              | integer | no       | Maximum number of system hooks per organization, for hooks managed by organization administrators. Set to `0` for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/632599) in GitLab 19.6. |
| `integration_executions`          | integer | no       | Maximum number of integration executions that can be enqueued per minute per top-level namespace. Datadog is counted separately. Set to `0` for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266721) in GitLab 19.6. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. |
| `integration_executions_datadog`  | integer | no       | Maximum number of Datadog integration executions that can be enqueued per minute per top-level namespace. Set to `0` for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266721) in GitLab 19.6. This attribute is in [beta](../policy/development_stages_support.md#beta) and might be changed or removed without notice. |
| `max_pipelines_per_merge_train`   | integer | no       | Maximum number of parallel pipelines per merge train. Default value: `20`. Minimum value: `1`. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/374188) in GitLab 19.0. |
| `pipeline_hierarchy_size`         | integer | no       | Maximum number of downstream pipelines in a pipeline's hierarchy tree. Default value: `1000`. Values greater than 1000 are [not recommended](../administration/cicd/limits.md#limit-pipeline-hierarchy-size). |
| `pypi_max_file_size`              | integer | no       | Maximum PyPI package file size in bytes. |
| `service_desk_outbound_emails_per_hour` | integer | no       | Maximum number of outbound Service Desk emails per hour per top-level namespace. 0 for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253087) in GitLab 19.4. |
| `service_desk_outbound_emails_per_day`  | integer | no       | Maximum number of outbound Service Desk emails per day per top-level namespace. 0 for unlimited. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253087) in GitLab 19.4. |
| `swift_max_file_size`             | integer | no       | Maximum Swift package file size in bytes. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/12233) in GitLab 19.6. |
| `terraform_module_max_file_size`  | integer | no       | Maximum Terraform Module package file size in bytes. |
| `storage_size_limit`              | integer | no       | Maximum storage size for the root namespace in MiB. |
| `web_hook_calls`                  | integer | no       | Maximum number of times a webhook can be called per minute per top-level namespace. [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/571738) in GitLab 18.5. |

```shell
curl --request PUT \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/application/plan_limits?plan_name=default&conan_max_file_size=3221225472"
```

Example response:

```json
{
  "ai_project_memories_per_user": 50,
  "ci_instance_level_variables": 25,
  "ci_pipeline_inputs_count": 20,
  "ci_pipeline_size": 0,
  "ci_pipeline_variables_count": 0,
  "ci_variable_value_size": 0,
  "ci_variable_file_value_size": 0,
  "ci_active_jobs": 0,
  "ci_project_subscriptions": 2,
  "ci_pipeline_schedules": 10,
  "ci_needs_size_limit": 50,
  "ci_job_variables_count": 0,
  "ci_project_variables_count": 0,
  "ci_group_variables_count": 0,
  "ci_pipeline_schedule_variables_count": 0,
  "ci_registered_group_runners": 1000,
  "ci_registered_project_runners": 1000,
  "cargo_max_file_size": 5368709120,
  "conan_max_file_size": 3221225472,
  "dap_concurrent_sessions": 0,
  "dotenv_variables": 20,
  "dotenv_size": 5120,
  "draft_notes_per_merge_request": 200,
  "generic_packages_max_file_size": 5368709120,
  "git_egress_bytes_per_month": 0,
  "git_egress_limit_mode": "log",
  "helm_max_file_size": 5242880,
  "maven_max_file_size": 3221225472,
  "npm_max_file_size": 524288000,
  "nuget_max_file_size": 524288000,
  "organization_hooks": 50,
  "max_pipelines_per_merge_train": 20,
  "pipeline_hierarchy_size": 1000,
  "pypi_max_file_size": 3221225472,
  "service_desk_outbound_emails_per_hour": 0,
  "service_desk_outbound_emails_per_day": 0,
  "swift_max_file_size": 104857600,
  "terraform_module_max_file_size": 1073741824
}
```
