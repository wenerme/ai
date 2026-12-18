# GitLab MCP server CI/CD tools

Reference for the GitLab MCP server CI/CD tools.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

> [!warning]
> To provide feedback on this feature, leave a comment on [issue 630189](https://gitlab.com/gitlab-org/gitlab/-/issues/630189).

These tools are part of the `ci` [toolset](mcp_server.md#select-tool-groups-toolsets).
Use them to read pipelines, jobs, job artifacts, pipeline schedules, environments, and deployments.
You can also run, retry, cancel, rename, and delete pipelines, and play manual jobs.

For a list of all tools, see [GitLab MCP server tools](mcp_server_tools.md).

## `get_pipeline`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/605853) in GitLab 19.3.
- `artifacts` facet [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/585022) in GitLab 19.5.
- Support for child pipeline IDs [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/632987) in GitLab 19.6.
- `poll_after_seconds` hint [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/635912) in GitLab 19.7.

Retrieves a pipeline, and optionally its jobs, downstream pipelines, bridge (trigger) jobs, or the
artifacts its jobs produced. For pipelines in an active state (`created`, `canceling`, `scheduled`,
`preparing`, `pending`, `running`, `waiting_for_callback`, or `waiting_for_resource`), the response
includes a `poll_after_seconds: 30` hint indicating when callers should poll again.

| Parameter     | Type    | Required | Description |
|---------------|---------|----------|-------------|
| `id`          | string  | Yes      | ID or full path of the project. |
| `pipeline_id` | integer | Yes      | ID of the pipeline. |
| `include`     | array   | No       | Facet to include alongside the pipeline, one per call: `jobs`, `downstream_pipelines`, `bridge_jobs`, or `artifacts`. |
| `job_status`  | string  | No       | Filters the `jobs` facet by status (for example, `failed`). Only applies when `include` is `jobs`. |
| `first`       | integer | No       | Number of items to return for the selected `include` facet. For the `artifacts` facet, this is the number of jobs whose artifacts are returned. Default is `20`, maximum is `100`. |
| `after`       | string  | No       | Cursor for forward pagination of the selected `include` facet. Use `page_info.end_cursor` from a previous response. |

A bridge job's `downstream_pipeline` is omitted (`null`) both when the trigger job hasn't
triggered a downstream pipeline yet, and when you don't have access to that pipeline.

Each downstream pipeline includes a `project_full_path`, because a downstream pipeline can belong to
a different project. Use that value as the `id` of a follow-up call.

To inspect a child pipeline, use the `id` of a pipeline in the `downstream_pipelines` facet, or the
`downstream_pipeline.id` of a job in the `bridge_jobs` facet, as the `pipeline_id` of a follow-up
call.
For example, pass it with `include: ["jobs"]` and `job_status: "failed"` to find the failed jobs
of a child pipeline.

The `artifacts` facet returns a flat list of artifacts. Each artifact carries its `name`, `size`,
`file_type`, expiry information, and the `job_id` and `job_name` of the job that produced it.
Pagination pages over the pipeline's jobs, not over the artifacts.

Examples:

- Get a pipeline:

  > Get the status of pipeline 12345 in project `gitlab-org/gitlab`

- Get a pipeline's failed jobs:

  > Show me the failed jobs in pipeline 12345 for project `gitlab-org/gitlab`

- Get a pipeline's downstream pipelines:

  > Show me the downstream pipelines triggered by pipeline 12345 in project `gitlab-org/gitlab`

- Get the artifacts a pipeline produced:

  > List the artifacts of pipeline 12345 in project `gitlab-org/gitlab`

## `get_pipeline_jobs`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/203055) in GitLab 18.4.
- [Unlisted](https://gitlab.com/gitlab-org/gitlab/-/work_items/622712) in GitLab 19.5. Superseded by [`get_pipeline`](#get_pipeline) with `include: ["jobs"]`.

Superseded by [`get_pipeline`](#get_pipeline) with `include: ["jobs"]`, which returns jobs alongside
the rest of the pipeline's data in a single call. The `jobs` facet returns fewer fields per job:
it does not include `failure_reason`, `duration`, `queued_duration`, or timestamps. This tool no
longer appears in `tools/list` but remains callable while callers migrate.

Retrieves the jobs for a specific GitLab CI/CD pipeline.

| Parameter     | Type    | Required | Description |
|---------------|---------|----------|-------------|
| `id`          | string  | Yes      | ID or full path of the project. |
| `pipeline_id` | integer | Yes      | ID of the pipeline. |
| `per_page`    | integer | No       | Number of jobs per page. |
| `page`        | integer | No       | Current page number. |

Example:

> Show me all jobs in pipeline 12345 for project `gitlab-org/gitlab`

## `get_job`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/605856) in GitLab 19.3.
- [Renamed](https://gitlab.com/gitlab-org/gitlab/-/work_items/605856) from `get_job_log` in GitLab 19.3. `get_job_log` continues to work as an alias and always returns the `log` facet, capped at `byte_limit`.
- `artifacts` facet [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/585022) in GitLab 19.5.
- Opt-in log tail reads [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/633041) in GitLab 19.6.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/630771) to accept more than one `include` facet per call in GitLab 19.6.
- `poll_after_seconds` hint [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645602) in GitLab 19.8.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/646067) to return the last log window by default in GitLab 19.8.

Gets a CI/CD job's metadata, and optionally its trace/log or the artifacts it produced.
For jobs in an active state (`created`, `canceling`, `scheduled`, `preparing`, `pending`,
`running`, `waiting_for_callback`, or `waiting_for_resource`), the response includes a
`poll_after_seconds: 30` hint that instructs callers when to poll again.
A `created` job has no hint while its pipeline waits for a manual job.

| Parameter     | Type    | Required | Description |
|---------------|---------|----------|-------------|
| `id`          | string  | Yes      | ID or full path of the project. |
| `job_id`      | integer | Yes      | ID of the job. |
| `include`     | array   | No       | Facets to include alongside the job: `log`, `artifacts`, or both. |
| `from`        | string  | No       | Set `start` to read forward, or `end` to read the last `byte_limit` bytes. Only applies to the `log` facet.If you omit `from`, `byte_offset`, and `byte_limit`, the tool returns the last `512000` bytes. If you omit `from` and set `byte_offset` or `byte_limit`, the tool reads forward.Cannot combine `end` with `byte_offset`. |
| `byte_offset` | integer | No       | Byte offset for a forward read of the `log` facet. If you omit `byte_offset` for a forward read, the window starts at byte zero. |
| `byte_limit`  | integer | No       | Maximum number of source bytes to return for the `log` facet. The default and maximum are both `512000`. |

The `log` facet returns these fields:

| Field | Type | Description |
|-------|------|-------------|
| `log.content` | string | Text in the returned window. |
| `log.metadata.total_bytes` | integer | Size of the full log, in source bytes. |
| `log.metadata.returned.start` | integer | Offset of the first returned byte. |
| `log.metadata.returned.end` | integer | Offset where the returned range ends. The range excludes this byte. |
| `log.metadata.truncated` | boolean | `true` when bytes remain after the returned window. |
| `log.system_instruction` | string | For a forward read, the next `byte_offset` if bytes remain. |

Byte offsets refer to the original log, before replacement of incomplete UTF-8 characters.

To read from byte zero, set `from: "start"` and omit `byte_offset`.
To read the last 32 KiB, set `from: "end"` and `byte_limit: 32768`.
For a tail read that reaches the end, `log.metadata.truncated` is `false`, even when earlier bytes exist.
If earlier bytes exist, `log.system_instruction` provides arguments for the preceding window.
To read earlier bytes:

1. Send the request again with the `from`, `byte_offset`, and `byte_limit` values from `log.system_instruction`, including `from: "start"`.
1. To step back again, subtract the window size you want from the returned `start`.
   If the result is negative, use `0`.
1. Send the request with `byte_offset` set to that result, and `byte_limit` set to the difference between that result and the returned `start`.
1. Repeat steps 2 and 3 until the returned `start` is `0`.

The `artifacts` facet lists every artifact the job produced, with its `name`, `size`, `file_type`,
and expiry information.

Examples:

- Get a job's metadata:

  > Get the status of job 88 in project `gitlab-org/gitlab`

- Get the end of a job's log:

  > Show me the end of the log for job 88 in project `gitlab-org/gitlab`

- Get the last 32 KiB of a job's log:

  > Show me the last 32 KiB of log output for job 88 in project `gitlab-org/gitlab`

- Get a job's artifacts:

  > What artifacts did job 88 in project `gitlab-org/gitlab` produce?

## `get_artifact_file`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/585022) in GitLab 19.5.
- `file_type` parameter [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/632278) in GitLab 19.6.
- Default `byte_limit` [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/633042) from 1 MiB to 32 KiB in GitLab 19.7.

Reads a file from the artifacts of a CI/CD job as text: either a file inside the artifacts archive, or a
report artifact stored as its own file, such as a `junit` or `sast` report. To discover what a job or
pipeline produced, use the `get_job` or `get_pipeline` tool with `include: artifacts`.

| Parameter       | Type    | Required | Description |
|-----------------|---------|----------|-------------|
| `url`           | string  | No       | URL of the job.Provide either this URL or both `project_id` and `job_id`. |
| `project_id`    | string  | No       | ID or full path of the project.Required if you omit `url`. |
| `job_id`        | integer | No       | ID of the job.Required if you omit `url`. |
| `artifact_path` | string  | No       | Path of the file inside the artifacts archive, for example `coverage/index.html`.Required for `archive`. |
| `file_type`     | string  | No       | Artifact type, which defaults to `archive`.For a standalone report, specify the `artifacts:reports` type, for example `junit` or `sast`, and omit `artifact_path`. |
| `byte_offset`   | integer | No       | Offset in source bytes where the window starts.The default is `0` and the maximum is `20971520` (20 MiB). |
| `byte_limit`    | integer | No       | Maximum number of source bytes in a window, before any UTF-8 replacement.The default is `32768` (32 KiB) and the maximum is `1048576` (1 MiB). |

Report artifacts from `artifacts:reports` are stored as separate files, not inside the archive. To read
one, set `file_type` to the report type. Compressed reports are decompressed before they are returned.

`metadata.total_bytes` is the size of the file in source bytes. For Gzip reports, the size count
stops at 21 MiB (`MAX_COUNTED_BYTES`) of decompressed data. If the count reaches that cap,
`metadata.total_bytes` is a lower bound.

`metadata.returned.end` is the exclusive end offset in source bytes before any UTF-8 replacement.
If `metadata.truncated` is `true`, check `system_instruction`. If the next offset is at most
20 MiB (`MAX_BYTE_OFFSET`), the instruction gives the next `byte_offset` and repeats `byte_limit`
if you supplied it. Use those values with the same job and artifact arguments. If the next offset
exceeds 20 MiB, the instruction gives a download URL.

A window can end early so the next window starts with a complete UTF-8 character. The tool
substitutes `U+FFFD` for invalid UTF-8, for example if the offset falls inside a character or the
window is too small for a complete character. The serialized response can exceed `byte_limit`
because it also contains metadata and JSON-escaped content in both text and structured form.

Binary files are not returned. The error names the file,
its size and type, and where to view it in the browser.

Examples:

- Read a test report from a job's artifacts:

  > Read `coverage/index.html` from the artifacts of job 88 in project `gitlab-org/gitlab`

- Investigate a failed end-to-end test:

  > Find the JUnit report in the artifacts of job 88 in `gitlab-org/gitlab` and summarize the failures

- Read a report artifact that is not in the archive:

  > Read the SAST report of job 88 in `gitlab-org/gitlab`

## `list_pipelines`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/605854) in GitLab 19.3.

Lists pipelines in a GitLab project, with optional filters.

| Parameter        | Type    | Required | Description |
|------------------|---------|----------|-------------|
| `id`             | string  | Yes      | ID or full path of the project. |
| `ref`            | string  | No       | Branch or tag name. Filters pipelines by ref. |
| `status`         | string  | No       | Filters pipelines by status (for example, `running`, `success`, `failed`). |
| `source`         | string  | No       | Filters pipelines by source (for example, `push`, `web`, `schedule`). |
| `created_after`  | string  | No       | Returns pipelines created after the specified datetime (ISO 8601 format). |
| `created_before` | string  | No       | Returns pipelines created before the specified datetime (ISO 8601 format). |
| `order_by`       | string  | No       | Orders pipelines by `id`, `status`, `ref`, `updated_at`, or `user_id`. Default is `id`. |
| `sort`           | string  | No       | Sort direction, `asc` or `desc`. Default is `desc`. |
| `page`           | integer | No       | Current page number. Default is `1`. |
| `per_page`       | integer | No       | Number of items per page. Default is `20`. |

Child pipelines are excluded from the results by default. To return only child pipelines, set `source` to `parent_pipeline`.

The default order (`id`, `desc`) returns pipelines with the highest ID first. ID order usually matches creation order, but the two aren't guaranteed to agree. Use `created_after` or `created_before` to filter by an explicit time boundary. A caller can page through results and stop at the first pipeline outside its target range.

Example:

> List all failed pipelines on the main branch for project `gitlab-org/gitlab`

## `list_pipeline_schedules`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/635913) in GitLab 19.6.

Lists pipeline schedules for a GitLab project.

| Parameter  | Type    | Required | Description |
|------------|---------|----------|-------------|
| `id`       | string  | Yes      | ID or full path of the project. |
| `scope`    | string  | No       | Filters schedules by status: `active` or `inactive`. |
| `page`     | integer | No       | Page number to retrieve. Default is `1`. |
| `per_page` | integer | No       | Number of items per page. Default is `20`, maximum is `100`. |

The response includes `inputs` only for the schedule owner and users with the Maintainer or Owner role.

Example:

> List active pipeline schedules for project `gitlab-org/gitlab`

## `list_environments`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631983) in GitLab 19.8.

Lists environments in a project. Each item includes the environment ID, name, state, tier,
external URL, and last update time.

| Parameter  | Type    | Required | Description |
|------------|---------|----------|-------------|
| `id`       | string  | Yes      | ID or full path of the project. |
| `name`     | string  | No       | Exact environment name. |
| `search`   | string  | No       | Search term for the environment name. Must have at least three characters. Use either `name` or `search`. |
| `states`   | string  | No       | Environment state, such as `available` or `stopped`. |
| `page`     | integer | No       | Page number. Default is `1`. |
| `per_page` | integer | No       | Number of items per page. Default is `20`. |

For this tool, `metadata.has_more` is always `false`.
To retrieve all results, increment `page` until a successful response has an
empty `structuredContent.items` list.

For an exact lookup, call `list_environments` with `name` set to the full environment name.
Use the returned environment ID with [`get_environment`](#get_environment) to get the last successful deployment.

Example:

> Find the environment named production in project `gitlab-org/gitlab`

## `get_environment`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631983) in GitLab 19.8.

Retrieves an environment by ID. The response includes the fields from [`list_environments`](#list_environments)
and the last successful deployment's ID, internal ID (IID), ref, commit SHA, status, and last update time.
If the environment has no successful deployment, `last_deployment` is `null`.

| Parameter        | Type    | Required | Description |
|------------------|---------|----------|-------------|
| `id`             | string  | Yes      | ID or full path of the project. |
| `environment_id` | integer | Yes      | ID of the environment. |

Example:

> Show the last successful deployment for environment 42 in project `gitlab-org/gitlab`

## `list_deployments`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631983) in GitLab 19.8.

Lists deployments in a project. Each item includes the deployment ID, IID, ref, commit SHA, status,
creation time, and last update time. It also includes the deploying user's username, the environment
ID and name, and the job's ID, name, status, and pipeline ID.

| Parameter         | Type    | Required | Description |
|-------------------|---------|----------|-------------|
| `id`              | string  | Yes      | ID or full path of the project. |
| `environment`     | string  | No       | Environment name to filter by. |
| `status`          | string  | No       | Deployment status, such as `success` or `failed`. |
| `order_by`        | string  | No       | Field to sort by: `id`, `iid`, `created_at`, `updated_at`, or `finished_at`. Default is `id`. |
| `sort`            | string  | No       | Sort direction, `asc` or `desc`. Default is `asc`. |
| `updated_after`   | string  | No       | Returns deployments updated after the specified time (ISO 8601). Requires `order_by: updated_at`. |
| `updated_before`  | string  | No       | Returns deployments updated before the specified time (ISO 8601). Requires `order_by: updated_at`. |
| `finished_after`  | string  | No       | Returns deployments finished after the specified time (ISO 8601). Requires `order_by: finished_at` and `status: success`. |
| `finished_before` | string  | No       | Returns deployments finished before the specified time (ISO 8601). Requires `order_by: finished_at` and `status: success`. |
| `page`            | integer | No       | Page number. Default is `1`. |
| `per_page`        | integer | No       | Number of items per page. Default is `20`. |

For this tool, `metadata.has_more` is always `false`.
To retrieve all results, increment `page` until a successful response has an
empty `structuredContent.items` list.

The tool returns a validation error in these cases:

- You set `updated_after` or `updated_before` without `order_by: updated_at`.
- You set `finished_after` or `finished_before` without both `order_by: finished_at` and `status: success`.
- You set `order_by: finished_at` and provide neither a finish-time filter nor a status of `success`, `failed`, or `canceled`.
- You combine an update-time filter with a finish-time filter.

Example:

> List failed deployments to production in project `gitlab-org/gitlab`, newest first by creation time

## `get_deployment`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631983) in GitLab 19.8.

Retrieves a deployment by ID. The response includes the fields from [`list_deployments`](#list_deployments).

GitLab Enterprise Edition returns `pending_approval_count` and `approval_summary` on all tiers.
If the environment has no [deployment approval rules](../../ci/environments/deployment_approvals.md),
`pending_approval_count` is `0` and `approval_summary.rules` is an empty list.
GitLab Community Edition omits both approval fields.

| Parameter       | Type    | Required | Description |
|-----------------|---------|----------|-------------|
| `id`            | string  | Yes      | ID or full path of the project. |
| `deployment_id` | integer | Yes      | ID of the deployment. |

Example:

> Show deployment ID 123 in project `gitlab-org/gitlab`, including any pending approvals

## `save_pipeline`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/605855) in GitLab 19.3.
- `update` action [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/619469) in GitLab 19.4.
- `merge_request_iid` parameter [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264858) in GitLab 19.6.

Runs, retries, cancels, or renames a CI/CD pipeline in a GitLab project. To list pipelines,
use the `list_pipelines` tool instead.

If a fine-grained token can create, retry, or cancel a pipeline but cannot read the result,
the tool reports success and lists the missing read permissions.
Do not repeat a successful create call because it creates another pipeline.

| Parameter           | Type    | Required    | Description |
|---------------------|---------|-------------|-------------|
| `url`               | string  | No          | GitLab URL of the project. Used only to create a pipeline. Provide this, or `project_id`. |
| `project_id`        | string  | No          | ID or full path of the project. Used only to create a pipeline. Provide this, or `url`. |
| `merge_request_iid` | integer | No          | Internal ID of a merge request to create a pipeline for. |
| `pipeline_id`       | integer | No          | ID of an existing pipeline to target. When set, requires `action`. Omit to create a new pipeline. |
| `action`            | string  | No          | Lifecycle action to perform on `pipeline_id`: `retry`, `cancel`, or `update`. Required when `pipeline_id` is set. |
| `ref`               | string  | No          | Branch or tag name. Required to create a pipeline on a branch or tag (when `pipeline_id` and `merge_request_iid` are absent). |
| `name`              | string  | No          | New pipeline name. Required for `action: "update"`. |
| `variables`         | array   | No          | Pipeline variables in array format (`[{key, value, variable_type}]`). |
| `inputs`            | hash    | No          | Pipeline input parameters as key-value pairs. |

Examples:

- Create a pipeline:

  > Create a pipeline on the main branch for project `gitlab-org/gitlab`

- Create a pipeline for a merge request:

  > Create a pipeline for merge request 42 in project `gitlab-org/gitlab`

- Retry a pipeline:

  > Retry failed jobs in pipeline 12345 for project `gitlab-org/gitlab`

- Cancel a pipeline:

  > Cancel pipeline 12345 in project `gitlab-org/gitlab`

- Rename a pipeline:

  > Rename pipeline 12345 to "Nightly security scan" in project `gitlab-org/gitlab`

## `save_pipeline_job`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/597698) in GitLab 19.6.

Prerequisites:

- The job must belong to the specified project, be in the manual state, and be playable.
- You must have permission to play the job, including access to any protected environment it deploys to.
- To pass variables, the authenticated user must have permission to override pipeline variables in the project.

The `save_pipeline_job` plays an existing manual CI/CD job in a GitLab project, optionally with CI/CD variables.

If you play a job, it might trigger a deployment.
Before you play the job, check it with [`get_job`](#get_job).

Provide either the job's `url`, or both `project_id` and `job_id`.
You can also provide `url` with `project_id`, `job_id`, or both.
All supplied identifiers must refer to the same project and job.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `url` | string | No | Full job URL, for example `https://gitlab.example.com/group/project/-/jobs/12345`. Required if `project_id` and `job_id` are not provided. |
| `project_id` | string | No | ID or full path of the project. Required if `url` is not provided. |
| `job_id` | integer | No | ID of the manual job to play. Required if `url` is not provided. |
| `variables` | array | No | CI/CD variables in array format (`[{key, value, variable_type}]`). Each variable requires `key` and `value`. The optional `variable_type` is `env_var` (default) or `file`. |

If a fine-grained token can play the job but cannot read the result, the tool reports success
and lists the missing read permissions instead of returning job details.

Returns the following job details:

| Field | Type | Description |
|-------|------|-------------|
| `id` | integer | Job ID. |
| `name` | string | Job name. |
| `status` | string | Job status after playing, in lowercase (for example, `pending`). |
| `stage` | string | Stage name. |
| `pipeline_id` | integer | Pipeline ID. |
| `web_url` | string | URL of the job. |
| `pipeline_web_url` | string | URL of the pipeline. |

Example:

> Check job 12345 in project `example/my-project`, then play it with `DEPLOY_ENV` set to staging

## `delete_pipeline`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631276) in GitLab 19.7.

> [!warning]
> Deleting a pipeline expires all pipeline caches
> and deletes all immediately related objects, such as jobs, logs, artifacts, and triggers. This
> action cannot be undone. Deleting a pipeline does not delete its child pipelines, but it can cancel
> their running jobs.

Prerequisites:

- You must have the Owner role for the project.

Deletes a specified pipeline in a GitLab project.

Pipeline deletion is [rate limited](../../administration/cicd/limits.md#pipeline-deletion-rate-limits).

To create, retry, cancel, or rename a pipeline, use the [`save_pipeline`](#save_pipeline) tool
instead. To list pipelines, use the [`list_pipelines`](#list_pipelines) tool instead.

| Parameter     | Type    | Required | Description |
|---------------|---------|----------|-------------|
| `id`          | string  | Yes      | ID or full path of the project. |
| `pipeline_id` | integer | Yes      | ID of the pipeline to delete. |

Example:

> Delete pipeline 12345 in project `gitlab-org/gitlab`

## `validate_ci_file`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267734) in GitLab 19.7. `ci_linter` is also accepted as an alias.

Validates the syntax and structure of a CI/CD configuration. The tool does not create a pipeline.
The response includes `valid` (`true` or `false`), `errors`, and `warnings`.

Prerequisites:

- You must have at least the Developer role for the project.

| Parameter    | Type   | Required | Description |
|--------------|--------|----------|-------------|
| `content`    | string | Yes      | CI/CD YAML content to validate. |
| `url`        | string | No       | GitLab URL of the project. Provide this, or `project_id`. |
| `project_id` | string | No       | ID or full path of the project. Provide this, or `url`. |
| `ref`        | string | No       | Branch or tag used to resolve `include:` entries. Omit to use the default branch of the project. |

Example:

> Check whether this CI/CD configuration is valid for project `gitlab-org/gitlab` before I commit it

## `manage_pipeline`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/583826) in GitLab 18.10.
- [Removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/247806) the `list` action in favor of the `list_pipelines` tool in GitLab 19.3.
- [Removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/605855) the `create`, `retry`, and `cancel` actions in favor of the `save_pipeline` tool in GitLab 19.3.
- [Unlisted](https://gitlab.com/gitlab-org/gitlab/-/work_items/631276) in GitLab 19.5. To rename a pipeline, use [`save_pipeline`](#save_pipeline) with `action: "update"`.
- [Removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/631276) pipeline deletion in favor of the [`delete_pipeline`](#delete_pipeline) tool in GitLab 19.7.

> [!warning]
> This tool is no longer listed but remains callable by agents that have an outdated tools list
> or have stored the tool name. To rename a pipeline, use [`save_pipeline`](#save_pipeline) with
> `action: "update"` instead. To delete a pipeline, use [`delete_pipeline`](#delete_pipeline).

Renames a pipeline in a GitLab project. To create, retry, or cancel a pipeline, use the
`save_pipeline` tool instead. To list pipelines, use the `list_pipelines` tool instead. To delete a
pipeline, use the `delete_pipeline` tool.

| Parameter     | Type    | Required    | Description |
|---------------|---------|-------------|-------------|
| `id`          | string  | Yes         | ID or full path of the project. |
| `pipeline_id` | integer | Yes         | ID of the pipeline to update. |
| `name`        | string  | Yes         | New name of the pipeline. |

Example:

> Rename pipeline 12345 to "My deploy pipeline" in project `gitlab-org/gitlab`
