# CI/CD limits

Configure CI/CD limits for pipelines, jobs, schedules, and artifacts to control resource usage on your instance.

- Offering: GitLab Self-Managed, GitLab Dedicated

You can manage many CI/CD-related instance limits through the [admin area](../admin_area.md).
The other limits can only be changed by modifying the instance configuration through the GitLab Rails console.

GitLab.com might have different values than the defaults for GitLab Self-Managed.
Review the [CI/CD limits and settings for GitLab.com](../../user/gitlab_com/_index.md#cicd).

## Instance CI/CD variable limit

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/456845) in GitLab 17.1.

The number of [CI/CD variables](../../ci/variables/_index.md) that can be defined in
instance settings is limited. This limit is checked each time a new variable is created.
If a new variable would cause the total number of variables to exceed the limit,
the new variable is not created.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
   The default is `25`.
1. Select **Save Default limits**.

## Limit dotenv file size

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/155791) in GitLab 17.1.

You can set a limit on the maximum size of a dotenv artifact. This limit is checked
every time a dotenv file is exported as an artifact.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

Set the limit to `0` to disable it. Defaults to 5 KB.

## Limit dotenv variables

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/155791) in GitLab 17.1.

You can set a limit on the maximum number of variables inside of a dotenv artifact.
This limit is checked every time a dotenv file is exported as an artifact.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

Set the limit to `0` to disable it. Defaults to `20`.

You can also set this limit by using the [Plan limits API](../../api/plan_limits.md).

## Limit pipeline variables

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253433) in GitLab 19.6.

You can limit the number of [pipeline variables](../../ci/variables/_index.md#pipeline-variable-limits)
in a pipeline. This limit is checked every time a pipeline is created.

The size of each value is limited by [Limit CI/CD variable values](#limit-cicd-variable-values).

To configure the count limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

This limit is not set by default. Set it to `0` to disable it.

You can also set this limit by using the [Plan limits API](../../api/plan_limits.md).

## Limit CI/CD variable values

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253433) in GitLab 19.6.

You can limit the size of a CI/CD variable value.
These limits are shared by every kind of CI/CD variable.
File type values are written to a file instead of the environment, so they have their own limit.

To configure these limits:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for either of:
   - .
   - .
1. Select **Save Default limits**.

These limits are not set by default. Set a limit to `0` to disable it.

You can also set these limits by using the [Plan limits API](../../api/plan_limits.md).

## Limit pipeline schedule variables

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267557) in GitLab 19.7 [with a feature flag](../feature_flags/_index.md) named `ci_pipeline_schedule_variable_limits`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/640715) in GitLab 19.8. Feature flag `ci_pipeline_schedule_variable_limits` removed.

You can limit the number of
[pipeline schedule variables](../../ci/pipelines/schedules.md#pipeline-schedule-variable-limits)
on a single schedule. This limit is checked every time a variable is added to a schedule.

The size of each value is limited by [Limit CI/CD variable values](#limit-cicd-variable-values).

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

This limit is not set by default. Set it to `0` to disable it.

You can also set this limit by using the [Plan limits API](../../api/plan_limits.md).

## Limit CycloneDX artifact size

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/248527) in GitLab 19.3.

You can set a limit on the maximum size of a
[CycloneDX SBOM](../../ci/yaml/artifacts_reports.md#artifactsreportscyclonedx) artifact.
This limit is checked every time a CycloneDX report is uploaded as an artifact.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

Set the limit to `0` to use the [maximum artifacts size](#maximum-artifacts-size) instead.
Defaults to `1` MB.

## Maximum number of jobs in a pipeline

- Setting [moved](https://gitlab.com/gitlab-org/gitlab/-/issues/287669) from GitLab Enterprise Edition to GitLab Community Edition in 17.6.

You can limit the maximum number of jobs in a pipeline. The number
of jobs in a pipeline is checked at pipeline creation and when new commit statuses are created.
Pipelines that have too many jobs fail with a `size_limit_exceeded` error.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

Set the limit to `0` to disable it. Disabled by default.

## Maximum number of jobs defined in a pipeline configuration

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273615) in GitLab 19.7 [with a feature flag](../feature_flags/_index.md) named `ci_pipeline_job_candidates_limit`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/642757) in GitLab 19.8.

> [!flag]
> The availability of this limit is controlled by a feature flag.
> For more information, see the history.
> When the feature flag is disabled, pipelines over the defined limit are still created, but GitLab adds an
> entry with the message `job candidates limit exceeded` to the [`application_json.log`](../logs/_index.md#application_jsonlog) file.
> The entry includes the project ID, the number of jobs defined, and the limit.
> To check which projects exceed the limit before pipelines fail, disable the feature flag, set the limit, and review the log entries.

Limit the number of jobs that a pipeline configuration can define. When a pipeline is created,
GitLab evaluates the [`rules`](../../ci/yaml/_index.md#rules) of every job defined in the configuration.
A configuration with many excluded jobs can slow down pipeline creation.

The limit counts:

- Every job defined in the configuration, including jobs that `rules` exclude from the pipeline.
- Each job that [`parallel`](../../ci/yaml/_index.md#parallel) or
  [`parallel:matrix`](../../ci/yaml/_index.md#parallelmatrix) creates.
- Jobs from [pipeline execution policies](../../user/application_security/policies/pipeline_execution_policies.md).

The [maximum number of jobs in a pipeline](#maximum-number-of-jobs-in-a-pipeline) limit counts only the jobs
that the pipeline creates.

Pipelines that define more jobs than the limit fail with a `job_candidates_limit_exceeded` error.

To set this limit, use the [application settings API](../../api/settings.md#update-application-settings)
to update `ci_max_job_candidates_per_pipeline`:

```shell
curl --request PUT \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/application/settings?ci_max_job_candidates_per_pipeline=3000"
```

The limit must be between `0` and `10000`. Set the limit to `0` to disable it. Disabled by default.

## Number of jobs in active pipelines

The total number of jobs in active pipelines can be limited per project. This limit is checked
each time a new pipeline is created. An active pipeline is any pipeline in one of the following states:

- `created`
- `pending`
- `running`

If a new pipeline would cause the total number of jobs to exceed the limit, the pipeline
fails with a `job_activity_limit_exceeded` error.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

Set the limit to `0` to disable it. Disabled by default.

## Number of CI/CD subscriptions to a project

The total number of subscriptions can be limited per project. This limit is
checked each time a new subscription is created.

If a new subscription would cause the total number of subscriptions to exceed the
limit, the subscription is considered invalid.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

By default, there is a limit of `2` subscriptions. Set the limit to `0` to disable it.

## Number of pipeline schedules

The total number of pipeline schedules can be limited per project. This limit is
checked each time a new pipeline schedule is created. If a new pipeline schedule
would cause the total number of pipeline schedules to exceed the limit, the
pipeline schedule is not created.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

By default, there is a limit of `10` pipeline schedules.

You can also use the [Plan Limits API](../../api/plan_limits.md).

## Maximum number of needs dependencies

You can set a maximum number of needs dependencies that a single job can have.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

This limit cannot be disabled. Defaults to `50`.

Set to `0` to block all needs dependencies. Pipelines with jobs configured to use `needs`
then return the error `job can only need 0 others`.

## Maximum number of CI/CD inputs

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/601218) in GitLab 19.7.

You can set a maximum number of [CI/CD inputs](../../ci/inputs/_index.md) that a single pipeline can take.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

The default is `20`. You can set a value from `0` to `500`. Set to `0` to block all CI/CD inputs.
Values above `20` are supported, but the pipeline UI is designed for the default limit. For example,
with a high number of inputs the page for running a pipeline can be slow to load, because the input
fields are not paginated.

You can also set this limit by using the [Plan limits API](../../api/plan_limits.md).

## Limit job variables

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254701) in GitLab 19.6.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271800) in GitLab 19.7 [with a feature flag](../feature_flags/_index.md) named `ci_job_variable_limits`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/640709) in GitLab 19.8. Feature flag `ci_job_variable_limits` removed.

You can limit the number of [job variables](../../ci/jobs/job_control.md#job-variable-limits)
in a job. This limit is checked every time a user runs or retries a manual job with variables.

The size of each value is limited by [Limit CI/CD variable values](#limit-cicd-variable-values).

To configure the count limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

This limit is not set by default. Set it to `0` to disable it.

You can also set this limit by using the [Plan limits API](../../api/plan_limits.md).

## Number of registered runners for groups and projects

- Runner stale timeout [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/155795) from 3 months to 7 days in GitLab 17.1.

The total number of registered runners is limited for groups and projects. Each time a new runner is registered,
GitLab checks these limits against runners created or active in the last 7 days.
A runner's registration fails if it exceeds the limit for the scope determined by the runner registration token.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for either:
   -
   -
1. Select **Save Default limits**.

Set the limit to `0` to disable it.

## Limit pipeline hierarchy size

By default, a [pipeline hierarchy](../../ci/pipelines/downstream_pipelines.md) can contain up to 1000 downstream pipelines.
When this limit is exceeded, pipeline creation fails with the error `downstream pipeline tree is too large`.

> [!warning]
> Increasing this limit is not recommended. The default limit protects your GitLab instance from excessive resource consumption,
> potential pipeline recursion, and database overload.
>
> Instead of increasing the limit, restructure your CI/CD configuration by splitting large pipeline hierarchies into smaller pipelines.
> Consider using `needs` between jobs or dependent stages in a single pipeline.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
1. Select **Save Default limits**.

You can also use the [Plan Limits API](../../api/plan_limits.md).

## Merge train parallel pipeline limit

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/374188) in GitLab 19.0.

By default, each [merge train](../../ci/pipelines/merge_trains.md) can run
a maximum of 20 pipelines in parallel. When this limit is reached,
additional merge requests are queued until a pipeline slot is available.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for .
   The minimum value is `1`. A value of `1` processes merge requests sequentially with no parallelism.
1. Select **Save Default limits**.

You can also use the [Plan Limits API](../../api/plan_limits.md).

You can set a different value [for a specific project](../../ci/pipelines/merge_trains.md#merge-train-parallel-pipeline-limit).

## Merge train removal rate limits

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271199) in GitLab 19.7 [with a feature flag](../feature_flags/_index.md) named `rate_limit_merge_train_removal`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

When a merge request is removed from a merge train, the pipelines for all merge requests
queued after it restart. Repeated removals from one user can add up to excessive load on
your instance. You can limit how often a user can remove merge requests from merge trains
to protect against this.

This rate limit applies to removals made in the GitLab UI, with the
[cancel auto-merge REST API endpoints](../../api/merge_requests.md#cancel-auto-merge),
or with the `mergeTrainsDeleteCar` GraphQL mutation.

GitLab limits each user to a configurable number of removals each minute across all projects,
with a default of `30`. Set the limit to `0` to disable rate limiting for removals.
When a user exceeds the limit, the merge request stays on the merge train.
While the feature flag is disabled, GitLab logs removals over the limit but does not block them.

To configure the limit, set `merge_train_removal_limit_per_user` with the
[application settings API](../../api/settings.md#update-application-settings).

## Maximum time jobs can run

The default maximum time that jobs can run for is 60 minutes. Jobs that run for
more than 60 minutes time out.

You can change the maximum time a job can run before it times out:

- For a project in the [project's CI/CD settings](../../ci/pipelines/settings.md#set-a-limit-for-how-long-jobs-can-run)
  for a given project. This limit must be between 10 minutes and 1 month.
- [For a runner](../../ci/runners/configure_runners.md#set-the-maximum-job-timeout).
  This limit must be 10 minutes or longer.

Regardless of configured timeout limits, GitLab terminates any job that has been inactive for 60 minutes.
An inactive job is one that has produced no new logs or trace updates.

## Number of pipelines per Git push

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/186134) in GitLab 18.0.

> [!warning]
> Increasing this limit is not recommended. It can cause excessive load on your GitLab instance if many changes are pushed simultaneously, potentially creating a flood of pipelines.

When pushing multiple changes with a single Git push, like multiple tags or branches,
only four tag or branch pipelines can be triggered by default. This limit prevents the accidental
creation of a large number of pipelines when using `git push --all` or `git push --mirror`.

[Merge request pipelines](../../ci/pipelines/merge_request_pipelines.md) are limited.
If the Git push updates multiple merge requests at the same time, a merge request pipeline
can trigger for every updated merge request before reaching the limit.

The default value is `4` for GitLab Self-Managed and GitLab.com.

To change this limit on your GitLab Self-Managed instance:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Change the value of .
1. Select .

## Pipeline creation rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/362475) in GitLab 15.0 [with a feature flag](../feature_flags/_index.md) named `ci_enforce_throttle_pipelines_creation`. Disabled by default. Enabled on GitLab.com.
- [Enabled by default](https://gitlab.com/gitlab-org/gitlab/-/work_items/366925) in 18.3.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/366925) in GitLab 18.4. Feature flag `ci_enforce_throttle_pipelines_creation` removed.
- CI Lint rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/599486) in GitLab 19.2 [with a feature flag](../feature_flags/_index.md) named `ci_enforce_ci_lint_rate_limit`. Disabled by default.
- `ci_lint_limit_per_user` [reset to `0`](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256176) on all instances in GitLab 19.5.
- CI Lint rate limit [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264018) in GitLab 19.6. Feature flag `ci_enforce_ci_lint_rate_limit` removed.
- Child pipelines counting toward the per-user limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/636881) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `ci_rate_limit_child_pipelines_per_user`. Disabled by default.
- Child pipelines counting toward the per-user limit [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270500) in GitLab 19.7. Feature flag `ci_rate_limit_child_pipelines_per_user` removed.

You can set limits so that users and processes can't request more than a certain number of pipelines each minute.
These limits can help save resources and improve stability.
Each limit resets after one minute.

GitLab enforces the following rate limits in this section:

- **Per project, commit, and user**: Limits pipelines created for the same combination of project,
  commit SHA, and user. Set to `0` (no limit) by default. [Child pipelines](../../ci/pipelines/downstream_pipelines.md#parent-child-pipelines)
  do not count toward this limit.
- **Per user**: Limits total pipelines created by a user across all projects, including child pipelines.
  Set to `0` (no limit) by default.
- **Per user for CI lint requests**: Limits [CI lint](../../ci/yaml/lint.md) requests made by a user across all
  projects. CI lint requests do not count toward the pipeline creation limits, except requests that
  [simulate a pipeline](../../ci/yaml/lint.md#simulate-a-pipeline), which count toward both.

By default, `ci_lint_limit_per_user` is set to `0` (no limit).
Upgrading to GitLab 19.5 resets this value to `0` on every instance, even where an administrator
had previously set a limit. If you want to limit CI lint requests, set the value again after upgrading.

For example, if you set a per-user limit of `100`, and a user sends `101` pipeline creation requests
to the [trigger API](../../ci/triggers/_index.md) within one minute across different projects,
the 101st request is blocked. Access to the endpoint is allowed again after one minute.

These limits are not applied per IP address.

Requests that exceed the limits are logged in the `application_json.log` file.

### Set pipeline request limits

Prerequisites:

- Administrator access.

To limit the number of pipeline requests:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
   - Under , enter a value greater than `0` to limit pipelines
     for the same project, commit, and user combination. Set to `0` for unlimited requests per minute.
   - Under , enter a value greater than `0` to limit total pipelines created by each user.
     Set to `0` for unlimited requests per minute.
   - Under , enter a value greater than `0` to limit CI lint requests
     made by each user.
1. Select .

The rate limits are evaluated independently:

- A user creating multiple pipelines for the same commit SHA in a project is subject to the per project, user, and commit limit.
- A user creating pipelines across different projects or commits is subject to the per user limit.
- A user sending CI lint requests across projects is subject to the per user for CI lint requests limit.
- If a limit is exceeded, the request is blocked.

## Limit downstream pipeline trigger rate

Restrict how many [downstream pipelines](../../ci/pipelines/downstream_pipelines.md)
can be triggered per minute from a single source.

The maximum downstream pipeline trigger rate limits how many downstream pipelines
can be triggered per minute for a given combination of project, user, and commit.
The default value is `0`, which means there is no restriction.

To configure this limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Pipeline cancellation rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627270) in GitLab 19.5.

Canceling a pipeline stops every cancelable job in its [pipeline hierarchy](../../ci/pipelines/downstream_pipelines.md),
so the cost of canceling scales with the size of the pipeline. Repeated cancellations,
whether on one large pipeline or spread across many pipelines in a project, can add up to excessive load on your instance.
You can limit how often pipelines can be canceled to protect against this.

This rate limit applies to pipeline cancellations made with the
[cancel pipeline REST API](../../api/pipelines.md#cancel-all-jobs-for-a-pipeline), the
[`pipelineCancel`](../../api/graphql/reference/mutations.md#pipelinecancel) GraphQL mutation, or the GitLab UI.
The limit does not apply to automatic cancellations (for example, `auto_cancel_on_job_failure`).

GitLab enforces the following limits:

- Per user and pipeline: Fixed at `5` requests each minute. This limit is not configurable and always applies.
- Per user and project: Configurable, with a default of `120` requests each minute.
  Set the limit to `0` to disable this per-project limit. The per user and pipeline limit still applies.

If either limit is exceeded, the cancellation request is blocked.

To configure the per user and project limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Pipeline retry rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627233) in GitLab 19.5 [with a feature flag](../feature_flags/_index.md) named `rate_limit_pipeline_retry`. Disabled by default.
- Generally available in GitLab 19.6. Feature flag `rate_limit_pipeline_retry` removed.

Retrying a pipeline clones every retryable job, so the cost of retrying scales with the size of the pipeline.
Repeated retries, whether on one large pipeline or spread across many pipelines in a project, can add up to
excessive load on your instance. You can limit how often pipelines can be retried to protect against this.

This rate limit applies to pipeline retries made with the
[retry pipeline REST API](../../api/pipelines.md#retry-jobs-in-a-pipeline), the
[`pipelineRetry`](../../api/graphql/reference/mutations.md#pipelineretry) GraphQL mutation, or the GitLab UI.
The limit does not apply to automatic job retries, such as those triggered by the
[`retry`](../../ci/yaml/_index.md#retry) keyword, which uses a different code path.

GitLab enforces the following limits:

- Per user and pipeline: Fixed at `5` requests each minute. This limit is not configurable and always applies.
- Per user and project: Configurable, with a default of `200` requests each minute.
  Set the limit to `0` to disable this per-project limit. The per user and pipeline limit still applies.

If either limit is exceeded, the retry request is blocked.

To configure the per user and project limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Pipeline schedule management rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/636908) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `rate_limit_pipeline_schedule_management`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

Creating, updating, or deleting a pipeline schedule, or taking ownership of one, writes to the
project and recalculates when the schedule next runs. Repeated changes from one user can add up to
excessive load on your instance. You can limit how often a user can change pipeline schedules to
protect against this.

This rate limit applies to changes made with the
[pipeline schedules REST API](../../api/pipeline_schedules.md), the `pipelineScheduleCreate`,
`pipelineScheduleUpdate`, `pipelineScheduleDelete`, and `pipelineScheduleTakeOwnership`
GraphQL mutations, or the GitLab UI. All four actions count toward the same limit.
Running a schedule manually is [limited separately](../../ci/pipelines/schedules.md#run-manually).

GitLab limits each user to a configurable number of changes each minute across all projects,
with a default of `300`. Set the limit to `0` to disable rate limiting for these changes.
When a user exceeds the limit, GitLab blocks the change.

To configure the limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Pipeline trigger token management rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/636907) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `rate_limit_pipeline_trigger_management`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

Creating, updating, or deleting a pipeline trigger token writes to the project and, for new
tokens, generates and stores a secret. Repeated changes from one user can add up to excessive
load on your instance. You can limit how often a user can change pipeline trigger tokens to
protect against this.

This rate limit applies to changes made with the
[pipeline trigger tokens REST API](../../api/pipeline_triggers.md), the `pipelineTriggerCreate`,
`pipelineTriggerUpdate`, and `pipelineTriggerDelete` GraphQL mutations, or the GitLab UI.
All three actions count toward the same limit. Using a token to
[trigger a pipeline](../../api/pipeline_triggers.md#trigger-a-pipeline-with-a-token) is covered by the
[pipeline creation rate limits](#pipeline-creation-rate-limits) instead.

GitLab limits each user to a configurable number of changes each minute across all projects,
with a default of `300`. Set the limit to `0` to disable rate limiting for these changes.
When a user exceeds the limit, GitLab blocks the change.

To configure the limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Job retry and manual job run rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/627273) in GitLab 19.5 [with feature flags](../feature_flags/_index.md) named `rate_limit_job_retry` and `rate_limit_job_play`. Disabled by default.
- Generally available in GitLab 19.6. Feature flags `rate_limit_job_retry` and `rate_limit_job_play` [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261718).

Retrying a job or running a manual job creates a new job and re-evaluates the pipeline,
so repeated requests add up to significant load on your instance. You can limit how often
jobs can be retried or run to protect against this.

These rate limits apply to job retries and manual job runs made with the
[retry job](../../api/jobs.md#retry-a-job) and [run job](../../api/jobs.md#run-a-job) REST API endpoints,
the [`jobRetry`](../../api/graphql/reference/mutations.md#jobretry) and
[`jobPlay`](../../api/graphql/reference/mutations.md#jobplay) GraphQL mutations, or the GitLab UI.
The limits do not apply to automatic retries (for example, `retry:` in the CI/CD configuration) or automatic rollbacks.

GitLab enforces the following limits:

- Job retry, per user and job: Fixed at `3` requests each minute. Not configurable.
- Job retry, per user and project: Configurable, with a default of `320` requests each minute. Set to `0` to disable.
- Manual job run, per user and job: Fixed at `3` requests each minute. Not configurable.
- Manual job run, per user and project: Configurable, with a default of `200` requests each minute. Set to `0` to disable.

If a limit is exceeded, the request is blocked.

To configure the per user and project limits:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set values for  and .
1. Select .

## Pipeline deletion rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627268) in GitLab 19.5 [with a feature flag](../feature_flags/_index.md) named `rate_limit_pipeline_delete`. Disabled by default.
- Generally available in GitLab 19.6. Feature flag `rate_limit_pipeline_delete` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/631179).

Deleting a pipeline cancels every job in the pipeline tree before the records are removed, so the
work involved scales with the size of the pipeline. You can limit how often a user can delete a
pipeline to protect your instance from excessive load. Each limit resets after one minute.

This rate limit applies when a user deletes a pipeline with the
[delete pipeline REST API](../../api/pipelines.md#delete-a-pipeline), the
[`pipelineDestroy`](../../api/graphql/reference/mutations.md#pipelinedestroy) GraphQL mutation,
or the GitLab UI. It does not apply to pipelines removed by
[automatic cleanup](../settings/continuous_integration.md), project deletion, or issue deletion,
because those use a different code path.

GitLab enforces the following limits:

- Per user and pipeline: Fixed at `5` requests each minute. This limit is not configurable and always applies.
- Per user and project: Configurable, with a default of `400` requests each minute.
  Set the limit to `0` to remove this per-project limit. The per user and pipeline limit still applies.

If either limit is exceeded, the delete request is blocked.

To configure the per user and project limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Job erasure rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/627274) in GitLab 19.5 [with a feature flag](../feature_flags/_index.md) named `rate_limit_job_erase`. Disabled by default.
- Generally available in GitLab 19.6. Feature flag `rate_limit_job_erase` removed.

Erasing a job removes its artifacts and log. One erase request is small, but a user who sends
many requests can strain your instance. For example, a script that erases every job in a
project can send hundreds of requests a minute. To protect your instance from this load,
you can limit how often a user erases jobs.

This rate limit applies to job erasures made with the
[erase job REST API](../../api/jobs.md#erase-a-job) or the GitLab UI.

GitLab enforces the following limits:

- Per user and job: Fixed at `5` requests each minute. This limit is not configurable and always applies.
- Per user and project: Configurable, with a default of `400` requests each minute.
  Set the limit to `0` to disable this per-project limit. The per user and job limit still applies.

If either limit is exceeded, the erase request is blocked.

To configure the per user and project limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Job cancellation rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/627274) in GitLab 19.6.

A single user who sends many cancel requests can put significant load on your instance.
To protect against this, you can limit how many cancel requests each user can send.

This rate limit applies to job cancellations made with the
[cancel job REST API](../../api/jobs.md#cancel-a-job), the
[`jobCancel`](../../api/graphql/reference/mutations.md#jobcancel) GraphQL mutation, or the GitLab UI.
The limit does not apply to jobs canceled as part of
[canceling a whole pipeline](#pipeline-cancellation-rate-limits), which has its own limit,
or to automatic cancellations, such as auto-cancel of redundant pipelines.

GitLab enforces the following limits:

- Per user and job: Fixed at `5` requests each minute. This limit is not configurable and always applies.
- Per user and project: Configurable, with a default of `150` requests each minute.
  Set the limit to `0` to disable this per-project limit. The per user and job limit still applies.

If either limit is exceeded, the cancellation request is blocked.

To configure the per user and project limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Runner job list rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268206) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `ci_rate_limit_runner_job_list_completed_statuses`. Disabled by default.
- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268904) for the REST API in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `ci_rate_limit_rest_runner_job_list_completed_statuses`. Disabled by default.
- Enforcement of the limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268904) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `ci_enforce_runner_job_list_completed_statuses_limit`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

Repeated requests that list a runner's jobs filtered by a completed status can put significant load on your instance.
To protect against this, you can limit how many of these requests each user can send.

This rate limit applies to:

- The `jobs` field of the [`CiRunner`](../../api/graphql/reference/objects.md#cirunner)
  GraphQL type when its `statuses` argument includes `SUCCESS`, `FAILED`, or `CANCELED`.
- The [list all jobs processed by a runner](../../api/runners.md#list-all-jobs-processed-by-a-runner)
  REST API endpoint when its `status` attribute is `success`, `failed`, or `canceled`.

This limit does not apply to requests filtered only by other statuses, or not filtered by status.
Statuses that a runner's jobs cannot have, such as pending, match no jobs.

GitLab enforces the following limit:

- Per user: Configurable, with a default of `330` requests each minute.

Requests to both APIs count toward the same per-user limit. Set the limit to `0` to disable it.
If the limit is exceeded, the REST API returns `429 Too Many Requests`, and GraphQL returns an
error for the `jobs` field.

To configure the limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Runner job list rate limits for user projects

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268997) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `ci_rate_limit_rest_runner_job_list_project_filtered`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

Repeated requests that list a runner's jobs filtered to the user's projects can put significant load on your instance.
To protect against this, you can limit how many of these requests each user can send.

This rate limit applies to the [list all jobs processed by a runner](../../api/runners.md#list-all-jobs-processed-by-a-runner)
REST API endpoint, which lists only jobs from the user's projects.
This limit does not apply to administrators in Admin Mode or auditors, because the endpoint lists all of a runner's jobs for them.

GitLab enforces the following limit:

- Per user: Configurable, with a default of `330` requests each minute.

Set the limit to `0` to disable it. If the limit is exceeded, the REST API returns `429 Too Many Requests`.

To configure the limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Runner manager list rate limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269229) in GitLab 19.6 [with a feature flag](../feature_flags/_index.md) named `ci_rate_limit_rest_runner_manager_list`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

Repeated requests that list a runner's managers can put significant load on your instance.
To protect against this, you can limit how many runner managers each user can list.

This rate limit applies to the [list all runner's managers](../../api/runners.md#list-all-runners-managers)
REST API endpoint.
Each request counts the runner's managers toward the limit.
A request for a runner with more managers than the remaining limit is refused,
and refused requests also count toward the limit.

GitLab enforces the following limit:

- Per user: Configurable, with a default of `300000` runner managers each minute.

Set the limit to `0` to disable it.
If the limit is exceeded, the REST API returns `429 Too Many Requests`.

To configure the limit:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Set a value for .
1. Select .

## Maximum artifacts size

Set size limits for job artifacts to control storage use.
Each artifact file in a job has a default maximum size of 100 MB.

Job artifacts defined with `artifacts:reports` can have [different limits](#maximum-file-size-per-type-of-artifact).
When different limits apply, the smaller value is used.

> [!note]
> This setting applies to the size of the final archive file, not individual files in a job.

You can configure artifact size limits for:

- An instance: The base setting that applies to all projects and groups.
- A group: Overrides the instance setting for all projects in the group.
- A project: Overrides both instance and group settings for a specific project.

For GitLab.com limits, see [Artifacts maximum size](../../user/gitlab_com/_index.md#cicd).

To change the maximum artifact size for an instance:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Enter a value in the  text box.
1. Select .

## Maximum number of includes

Limit how many external YAML files a pipeline can include using the [`include` keyword](../../ci/yaml/includes.md).
This limit prevents performance issues when pipelines include too many files.

By default, a pipeline can include up to 150 files.
When a pipeline exceeds this limit, it fails with an error.

To set the maximum number of included files per pipeline:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Enter a value in the  text box.
1. Select .

## Maximum size of the CI artifacts archive

This setting restricts YAML sizes for [dynamic child pipelines](../../ci/pipelines/downstream_pipelines.md#dynamic-child-pipelines).

The default maximum size of the CI artifacts archive is 5 megabytes.

To change this limit in the Admin area:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Enter a value in the  text box.
1. Select .

To change this limit using the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session),
update `max_artifacts_content_include_size` with the new value. For example, to set it to 20 MB:

```ruby
ApplicationSetting.update(max_artifacts_content_include_size: 20.megabytes)
```

## Maximum number of caches per job

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/237685) as a [beta](../../policy/development_stages_support.md#beta) in GitLab 18.10.8, 18.11.5, 19.0.2, and 19.1.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/242691) in GitLab 19.2.

Limit how many [`cache`](../../ci/yaml/_index.md#cache) entries a single CI/CD job can define.
This limit caps the number of Gitaly calls a job can trigger during pipeline creation when caches use `cache:key:files`.

By default, a job can define up to 4 caches.
When a job exceeds this limit, the configuration fails to parse with an error.

The value must be at least 1. Raising the limit above the default can impact pipeline creation performance.

To change the maximum number of caches per job:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Enter a value in the  text box.
1. Select .

## CI/CD limits instance configuration

- Offering: GitLab Self-Managed

Some CI/CD limits can only be changed by editing the instance configuration.

Prerequisites:

- You must have access to the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session)
  for the instance.

### Maximum number of deployment jobs in a pipeline

You can limit the maximum number of deployment jobs in a pipeline. A deployment is
any job with an [`environment`](../../ci/environments/_index.md) specified. The number
of deployments in a pipeline is checked at pipeline creation. Pipelines that have
too many deployments fail with a `deployments_limit_exceeded` error.

To change the limit, change the `default` plan's limit with the following
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session) command:

```ruby
Plan.default.actual_limits.update!(ci_pipeline_deployments: 500)
```

The default limit is `500`. Set the limit to `0` to disable it.

### Limit the number of pipeline triggers

You can set a limit on the maximum number of pipeline triggers per project. This
limit is checked every time a new trigger is created.

If a new trigger would cause the total number of pipeline triggers to exceed the
limit, the trigger is considered invalid.

Set the limit to `0` to disable it. Defaults to `25000`.

To set this limit to `100`, run the following in the
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(pipeline_triggers: 100)
```

### Limit the number of pipelines created by a pipeline schedule each day

You can limit the number of pipelines that each individual pipeline schedule can trigger per day.

Schedules that try to run pipelines more frequently than the limit are slowed to a maximum frequency.
The frequency is calculated by dividing 1440 (the number minutes in a day) by the
limit value. For example, for a maximum frequency of:

- Once per minute, the limit must be `1440`.
- Once per 10 minutes, the limit must be `144`.
- Once per 60 minutes, the limit must be `24`

The minimum value is `24`, or one pipeline per 60 minutes.
There is no maximum value.

To set this limit to `1440` on a GitLab Self-Managed instance, run the following in the
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(ci_daily_pipeline_schedule_triggers: 1440)
```

### Maximum scheduled pipeline frequency

[Scheduled pipelines](../../ci/pipelines/schedules.md) can be configured with any [cron value](../../topics/cron/_index.md),
but they do not always run exactly when scheduled. An internal process, called the
"pipeline schedule worker", queues all the scheduled pipelines, but does not
run continuously. The worker runs on its own schedule, and scheduled pipelines that
are ready to start are only queued the next time the worker runs. Scheduled pipelines
can't run more frequently than the worker.

The default frequency of the pipeline schedule worker is `3-59/10 * * * *` (every ten minutes,
starting with `0:03`, `0:13`, `0:23`, and so on). The default frequency for GitLab.com
is listed in the [GitLab.com settings](../../user/gitlab_com/_index.md#cicd).

To change the frequency of the pipeline schedule worker:

1. Edit the `gitlab_rails['pipeline_schedule_worker_cron']` value in your instance's `gitlab.rb` file.
1. [Reconfigure GitLab](../restart_gitlab.md#reconfigure-a-linux-package-installation) for the changes to take effect.

For example, to set the maximum frequency of pipelines to twice a day, set `pipeline_schedule_worker_cron`
to a cron value of `0 */12 * * *` (`00:00` and `12:00` every day).

When many pipeline schedules run at the same time, additional delays can occur.
The pipeline schedule worker processes pipelines in [batches](https://gitlab.com/gitlab-org/gitlab/-/blob/3426be1b93852c5358240c5df40970c0ddfbdb2a/app/workers/pipeline_schedule_worker.rb#L13-14)
with a small delay between each batch to distribute system load. This can cause pipeline
schedules to start several minutes to over an hour after their scheduled time, depending on system load.

### Limit the number of schedule rules defined for security policy project

You can limit the total number of schedule rules per security policy project. This limit is
checked each time policies with schedule rules are updated. If a new schedule rule would
cause the total number of schedule rules to exceed the limit, the new schedule rule is
not processed.

By default, GitLab does not limit the number of processable schedule rules.

To set this limit, run the following in the
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(security_policy_scan_execution_schedules: 100)
```

### Group and project CI/CD variable limits

The number of [CI/CD variables](../../ci/variables/_index.md) that can be defined in groups and projects
is limited for the entire instance. These limits are checked each time a new variable is created.
If a new variable would cause the total number of variables to exceed the respective limit,
the new variable is not created.

The size of each variable value is limited separately. These size limits are shared
by every kind of CI/CD variable, and are set under [Limit CI/CD variable values](#limit-cicd-variable-values).
For group and project variables, GitLab checks them each time a variable value or type
changes. A variable whose stored value is already over the limit keeps working until
someone changes it.

To update the `default` plan of one of these limits, in the
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session) run the following command:

- [Group-level CI/CD variable](../../ci/variables/_index.md#for-a-group) limit per group (default: `30000`):

  ```ruby
  Plan.default.actual_limits.update!(group_ci_variables: 40000)
  ```

- [Project-level CI/CD variable](../../ci/variables/_index.md#for-a-project) limit per project (default: `8000`):

  ```ruby
  Plan.default.actual_limits.update!(project_ci_variables: 10000)
  ```

#### Count limits per plan

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/613420) in GitLab 19.7 [with feature flags](../feature_flags/_index.md) named `ci_project_variable_limits` and `ci_group_variable_limits`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/639853) for group variables in GitLab 19.8. Feature flag `ci_group_variable_limits` removed.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Groups and projects also have a count limit for each plan. GitLab checks this limit each time
a new variable is created, in addition to the limits above. If the group or project already
holds the limit, the new variable is not created.

To configure these limits:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Under , set a value for
   or .
1. Select **Save Default limits**.

These limits are not set by default. Set them to `0` to disable them.

You can also set these limits by using the [Plan limits API](../../api/plan_limits.md).

### Maximum file size per type of artifact

- `ci_max_artifact_size_jacoco` limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/159696) in GitLab 17.3
- `ci_max_artifact_size_lsif` limit [increased](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/175684) in GitLab 17.8.

Job artifacts defined with [`artifacts:reports`](../../ci/yaml/_index.md#artifactsreports)
that are uploaded by the runner are rejected if the file size exceeds the maximum
file size limit. The limit is determined by comparing the project's
[maximum artifact size setting](#maximum-artifacts-size)
with the instance limit for the given artifact type, and choosing the smaller value.

Limits are set in megabytes, so the smallest possible value that can be defined is `1 MB`.

Each type of artifact has a size limit that can be set. A default of `0` means there
is no limit for that specific artifact type, and the project's maximum artifact size
setting is used:

| Artifact limit name                         | Default value |
|---------------------------------------------|---------------|
| `ci_max_artifact_size_accessibility`        | 0             |
| `ci_max_artifact_size_annotations`          | 0             |
| `ci_max_artifact_size_api_fuzzing`          | 0             |
| `ci_max_artifact_size_archive`              | 0             |
| `ci_max_artifact_size_browser_performance`  | 0             |
| `ci_max_artifact_size_cluster_applications` | 0             |
| `ci_max_artifact_size_cobertura`            | 0             |
| `ci_max_artifact_size_codequality`          | 0             |
| `ci_max_artifact_size_container_scanning`   | 0             |
| `ci_max_artifact_size_coverage_fuzzing`     | 0             |
| `ci_max_artifact_size_dast`                 | 0             |
| `ci_max_artifact_size_dependency_scanning`  | 0             |
| `ci_max_artifact_size_dotenv`               | 0             |
| `ci_max_artifact_size_jacoco`               | 0             |
| `ci_max_artifact_size_junit`                | 0             |
| `ci_max_artifact_size_license_management`   | 0             |
| `ci_max_artifact_size_license_scanning`     | 0             |
| `ci_max_artifact_size_load_performance`     | 0             |
| `ci_max_artifact_size_lsif`                 | 200 MB        |
| `ci_max_artifact_size_metadata`             | 0             |
| `ci_max_artifact_size_metrics_referee`      | 0             |
| `ci_max_artifact_size_metrics`              | 0             |
| `ci_max_artifact_size_network_referee`      | 0             |
| `ci_max_artifact_size_performance`          | 0             |
| `ci_max_artifact_size_requirements`         | 0             |
| `ci_max_artifact_size_requirements_v2`      | 0             |
| `ci_max_artifact_size_sarif`                | 10 MB         |
| `ci_max_artifact_size_sast`                 | 0             |
| `ci_max_artifact_size_secret_detection`     | 0             |
| `ci_max_artifact_size_terraform`            | 5 MB          |
| `ci_max_artifact_size_trace`                | 0             |
| `ci_max_artifact_size_cyclonedx`            | 1 MB          |

For example, to set the `ci_max_artifact_size_junit` limit to 10 MB on
GitLab Self-Managed, run the following in the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(ci_max_artifact_size_junit: 10)
```

You can also set `ci_max_artifact_size_cyclonedx` in the  area. For more information, see
[Limit CycloneDX artifact size](#limit-cyclonedx-artifact-size).

### Maximum file size for job logs

The job log file size limit in GitLab is 100 megabytes by default. Any job that exceeds the
limit is marked as failed, and dropped by the runner.

You can change the limit in the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session).
Update `ci_jobs_trace_size_limit` with the new value in megabytes:

```ruby
Plan.default.actual_limits.update!(ci_jobs_trace_size_limit: 125)
```

GitLab Runner also has an [`output_limit` setting](https://docs.gitlab.com/runner/configuration/advanced-configuration/#the-runners-section)
that configures the maximum log size in a runner. Jobs that exceed the runner limit
continue to run, but the log is truncated when it hits the limit.

### Maximum number of active DAST profile schedules per project

Limit the number of active DAST profile schedules per project. A DAST profile schedule can be active or inactive.

You can change the limit in the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session).
Update `dast_profile_schedules` with the new value:

```ruby
Plan.default.actual_limits.update!(dast_profile_schedules: 50)
```

### Maximum size and depth of CI/CD configuration YAML files

- Default value for `max_yaml_size_bytes` [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/160826) in GitLab 17.3.

The default maximum size of a single CI/CD configuration YAML file is 2 megabytes and the
default depth is 100.

You can change these limits in the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

- To update the maximum YAML size, update `max_yaml_size_bytes` with the new value in megabytes:

  ```ruby
  ApplicationSetting.update(max_yaml_size_bytes: 4.megabytes)
  ```

  The `max_yaml_size_bytes` value is not directly tied to the size of the YAML file,
  but rather the memory allocated for the relevant objects.

- To update the maximum YAML depth, update `max_yaml_depth` with the new value in number of lines:

  ```ruby
  ApplicationSetting.update(max_yaml_depth: 125)
  ```

### Maximum size of the entire CI/CD configuration

- Default value for `max_yaml_size_bytes` [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/160826) in GitLab 17.3.
- Default value for `ci_max_total_yaml_size_bytes` [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/160826) in GitLab 17.3.

The maximum amount of memory, in bytes, that can be allocated for the full pipeline configuration,
with all included YAML configuration files.

The default value is calculated by multiplying [`max_yaml_size_bytes`](#maximum-size-and-depth-of-cicd-configuration-yaml-files) (default 2 MB) with [`ci_max_includes`](../../api/settings.md#available-settings) (default 150):

- In GitLab 17.2 and earlier: 1 MB × 150 = `157286400` bytes (150 MB).
- In GitLab 17.3 and later: 2 MB × 150 = `314572800` bytes (314.6 MB).

You can change this limit by using the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session).
To update the maximum memory that can be allocated for the CI/CD configuration,
update `ci_max_total_yaml_size_bytes` with the new value. For example, to set it to 20 MB:

```ruby
ApplicationSetting.update(ci_max_total_yaml_size_bytes: 20.megabytes)
```

This limit also bounds the compiled configuration stored for a single CI/CD job when a pipeline is created.
A single job's configuration is always a subset of the entire pipeline configuration, so it cannot exceed this limit.

### Limit CI/CD job annotations

You can set a limit on the maximum number of [annotations](../../ci/yaml/artifacts_reports.md#artifactsreportsannotations)
per CI/CD job.

Set the limit to `0` to disable it. Defaults to `20`.

To set this limit to `100` on your instance, run the following command in the
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(ci_job_annotations_num: 100)
```

### Limit CI/CD job annotations file size

You can set a limit on the maximum size of a CI/CD job [annotation](../../ci/yaml/artifacts_reports.md#artifactsreportsannotations).

Set the limit to `0` to disable it. Defaults to 80 KB.

To set this limit to 100 KB, run the following in the
[GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session):

```ruby
Plan.default.actual_limits.update!(ci_job_annotations_size: 100.kilobytes)
```

### Maximum time window for CI/CD partitions

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/577314) in GitLab 18.10.

The time window, in seconds, before new CI partitions are created and the system switches
to the next set of partitions. Must be between 1 month and 6 months. Defaults to 1 month (2592000 seconds).

You can change this limit by using the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session).
To change the limit, update `ci_partitions_in_seconds_limit` with the new value. For example, to set it to 3 months:

```ruby
ApplicationSetting.update(ci_partitions_in_seconds_limit: ChronicDuration.parse('3 months'))
```

### Maximum retention period for automatic pipeline cleanup

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/189191) in GitLab 18.0.

Configures the upper limit for [automatic pipeline cleanup](../../ci/pipelines/settings.md#automatic-pipeline-cleanup).
Defaults to 1 year.

You can change this limit by using the [GitLab Rails console](../operations/rails_console.md#starting-a-rails-console-session).
To change the limit, update `ci_delete_pipelines_in_seconds_limit_human_readable` with the new value.
For example, to set it to 3 years:

```ruby
ApplicationSetting.update(ci_delete_pipelines_in_seconds_limit_human_readable: '3 years')
```
