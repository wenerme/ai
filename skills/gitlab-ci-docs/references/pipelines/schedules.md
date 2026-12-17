# Scheduled pipelines

Create and manage schedules to run CI/CD pipelines automatically using cron patterns.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Create pipeline schedules to run pipelines at regular intervals based on cron patterns.
Use pipeline schedules for tasks that need to run on a time-based schedule rather than triggered by code changes.

Unlike pipelines triggered by commits or merge requests, scheduled pipelines run independently of code changes.
This makes them suitable for tasks that need to happen regardless of development activity,
such as keeping deployments current or running periodic maintenance.

Scheduled pipelines stop running when a project or group is marked for deletion.

## Create a pipeline schedule

- Inputs option [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/525504) in GitLab 17.11.

When you create a pipeline schedule, you become the schedule owner.
The pipeline runs with your permissions and can access [protected environments](../environments/protected_environments.md)
and use the [CI/CD job token](../jobs/ci_job_token.md) based on your access level.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role for the project.
- Your primary email address must be verified.
- For schedules that target [protected branches](../../user/project/repository/branches/protected.md#protect-a-branch),
  you must have merge permissions for the target branch.
- Your `.gitlab-ci.yml` file must have valid syntax. You can [validate your configuration](../yaml/lint.md) before scheduling.

To create a pipeline schedule:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
1. Complete the fields.
   - : Select one of the preconfigured intervals, or enter a custom
     interval in [cron notation](../../topics/cron/_index.md). You can use any cron value,
     but scheduled pipelines cannot run more frequently than the instance's
     [maximum scheduled pipeline frequency](../../administration/cicd/limits.md#maximum-scheduled-pipeline-frequency).
   - : Select the branch or tag for the pipeline.
   - : Set values for any [CI/CD inputs](../inputs/_index.md) defined in your pipeline's `spec:inputs` section.
     These input values are used every time the scheduled pipeline runs. By default, [a schedule can have up to 20 inputs](../../administration/cicd/limits.md#maximum-number-of-cicd-inputs).
     If a scheduled pipeline has more inputs than the limit, the pipeline does not get created.
   - : Add any number of [CI/CD variables](../variables/_index.md) to the schedule.
     These variables are available only when the scheduled pipeline runs,
     and not in any other pipeline run. Inputs are recommended for pipeline configuration instead of variables
     because they offer improved security and flexibility.

If the project has reached the [maximum number of pipeline schedules](../../administration/cicd/limits.md#number-of-pipeline-schedules),
delete unused schedules before adding another.

## Edit a pipeline schedule

Prerequisites:

- You must be the schedule owner or take ownership of the schedule.
- You must have the Developer, Maintainer, or Owner role for the project.
- For schedules that target [protected branches](../../user/project/repository/branches/protected.md#protect-a-branch),
  you must have merge permissions for the target branch.
- For schedules that run on [protected tags](../../user/project/protected_tags.md#configure-protected-tags),
  you must be allowed to create protected tags.

To edit a pipeline schedule:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Next to the schedule, select  ().
1. Make your changes, then select .

## Run manually

You can manually run scheduled pipelines once per minute.
When you run a scheduled pipeline manually, it uses your permissions instead of the schedule owner's permissions.
If the schedule targets a protected branch, you must have merge permissions for that branch.
If the schedule runs on a protected tag, you must be allowed to create protected tags.

To trigger a pipeline schedule immediately instead of waiting for the next scheduled time:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Next to the schedule, select  ().

## Take ownership

If a pipeline schedule becomes inactive because the original owner is unavailable, you can take ownership.

Scheduled pipelines execute with the permissions of the user who owns the schedule.

Prerequisites:

- You must have the Maintainer or Owner role for the project.

To take ownership of a schedule:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Next to the schedule, select  ().
1. In the dialog, select .

## View your scheduled pipelines

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/558979) in GitLab 18.4.

To view the active pipeline schedules that you own across all your projects:

1. In the upper-right corner, select your avatar.
1. Select .
1. Select .
1. Scroll to .

## Pipeline schedule variable limits

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267557) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `ci_pipeline_schedule_variable_limits`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/640715) in GitLab 19.8. Feature flag `ci_pipeline_schedule_variable_limits` removed.

Pipeline schedule variables have
[limits](../../administration/cicd/limits.md#limit-pipeline-schedule-variables).
The two size limits are shared with every other kind of CI/CD variable.

| Limit                           | GitLab.com | Default (GitLab Self-Managed and GitLab Dedicated) |
|---------------------------------|------------|----------------------------------------------------|
| Variables per schedule          | 1,200      | Not set                                            |
| Value size                      | 128 KiB    | Not set                                            |
| Value size, file type variables | 1 MiB      | Not set                                            |

GitLab checks the count limit when you add a variable to a schedule, and the
size limits when you change a variable value or type. When a limit is exceeded,
the variable is not saved and an error names the limit, or the variable for a
size limit.

Existing data is not affected. A schedule that already holds more variables than
the limit keeps working and can still be edited, and a variable whose stored
value is already over the size limit keeps working until someone changes it.

## Related topics

- [CI/CD pipelines](_index.md)
- [Run jobs for scheduled pipelines](../jobs/job_rules.md#run-jobs-for-scheduled-pipelines)
- [Pipeline schedules API](../../api/pipeline_schedules.md)
- [Pipeline efficiency](pipeline_efficiency.md#reduce-how-often-jobs-run)

## Troubleshooting

When working with pipeline schedules, you might encounter the following issues.

### Scheduled pipeline becomes inactive

If a scheduled pipeline status changes to `Inactive` unexpectedly,
the schedule owner might have been blocked or removed from the project.

Take ownership of the schedule to reactivate it.

### No pipeline appears after a schedule runs

Pipeline schedules create pipelines in the background,
both at the scheduled time and when you run a schedule manually.
If GitLab cannot create the pipeline, no pipeline appears on the  page
and GitLab does not display an error.

To resolve this issue, check for these causes:

- The [`rules`](../yaml/_index.md#rules) for every job exclude scheduled pipelines.
  Update the `rules` so that at least one job runs when `$CI_PIPELINE_SOURCE` is `schedule`.
- The [`workflow:rules`](../yaml/_index.md#workflowrules) exclude scheduled pipelines.
  Update the `workflow:rules` so that the pipeline runs when `$CI_PIPELINE_SOURCE` is `schedule`.
- The target branch or tag of the schedule does not exist.
  Edit the schedule and select an existing branch or tag.
- The target branch or tag of the schedule does not have a CI/CD configuration file.
  Add the configuration file to the branch or tag,
  or edit the schedule and select a branch or tag that has one.
- For scheduled runs, the schedule owner cannot run pipelines on the protected target branch or tag.
  Update the protection rules to include the owner,
  or take ownership of the schedule with a user who can run pipelines there.

Other configuration errors do not cause this issue.
For example, when a job `needs` a job that does not run in scheduled pipelines,
GitLab creates a failed pipeline that shows the error.

On GitLab Self-Managed, administrators can find the reason in the
[`application_json.log`](../../administration/logs/_index.md#application_jsonlog) file.
Search for entries that contain `Failed to create a scheduled pipeline`.

### Distribute pipeline schedules to prevent system load

To prevent excessive load from too many pipelines starting simultaneously,
review and distribute your pipeline schedules:

1. Run this command to extract and format schedule data:

   ```shell
   outfile=/tmp/gitlab_ci_schedules.tsv
   sudo gitlab-psql --command "
    COPY (SELECT
        ci_pipeline_schedules.cron,
        ci_pipeline_schedules.cron_timezone,
        namespaces.path AS group,
        projects.path   AS project,
        users.email
    FROM ci_pipeline_schedules
    JOIN projects ON projects.id = ci_pipeline_schedules.project_id
    JOIN namespaces ON namespaces.id = projects.namespace_id
    JOIN users    ON users.id    = ci_pipeline_schedules.owner_id
    WHERE ci_pipeline_schedules.active = 't'
    ) TO '$outfile' CSV HEADER DELIMITER E'\t' ;"
   sort  "$outfile" | uniq -c | sort -n
   ```

1. Review the output to identify popular `cron` patterns.
   For example, many schedules might run at the start of every hour (`0 * * * *`).
1. Adjust the schedules to create a staggered [`cron` pattern](../../topics/cron/_index.md#cron-syntax), especially for large repositories.
   For example, instead of multiple schedules running at the start of every hour,
   distribute them throughout the hour (`5 * * * *`, `15 * * * *`, `25 * * * *`).
