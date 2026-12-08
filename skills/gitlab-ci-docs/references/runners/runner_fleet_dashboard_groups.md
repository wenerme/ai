# Runner fleet dashboard for groups

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/151640) as a [beta](../../policy/development_stages_support.md#beta) in GitLab 17.0 [with a feature flag](../../administration/feature_flags/_index.md) named `runners_dashboard_for_groups`. Disabled by default.
- Feature flag `runners_dashboard_for_groups` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/459052) in GitLab 17.2.

Users with the Maintainer or Owner role for a group can use the runner fleet dashboard to assess the health of group runners.

[Runner fleet dashboard for groups]

## Dashboard metrics

The following metrics are available in the runner fleet dashboard:

| Metric                  | Description |
|-------------------------|-------------|
| Online                  | Number of online runners. In the  area, this metric displays the number of runners for the entire instance. In a group, this metric displays the number of runners for the group and its subgroups. |
| Offline                 | Number of offline runners. |
| Most active runners     | Up to five runners assigned directly to the group with the most running jobs, and the number of jobs each one is running. Runners with no running jobs are not shown. |
| Runner usage[^self-managed-view] | Number of compute minutes used on group runners in the selected date range by the five projects and the five runners that used the most. The rest are combined into  and . The default range is the previous month, and a range can cover up to 365 days. Includes the option to export as CSV for cost analysis. |
| Wait time to pick a job | The median, 75th, 90th, and 99th percentile times that the 100 most recent jobs waited before a runner picked them up, for runners that belong to the group, its subgroups, or their projects. A chart also shows the wait time history for the past three hours[^self-managed-view], for runners assigned directly to the group only. This metric provides insights into whether the runners are capable of servicing the CI/CD job queue in your organization's target service-level objectives. |

[^self-managed-view]: For GitLab Self-Managed, to view the  metric and the wait time history chart,
    you must configure the [ClickHouse integration](../../integration/clickhouse.md).

## View the runner fleet dashboard for groups

Prerequisites:

- You must have the Maintainer role for the group.
- For GitLab Self-Managed, to view the  metric and the wait time history chart,
  configure the [ClickHouse integration](../../integration/clickhouse.md).

To view the runner fleet dashboard for groups:

1. In the top bar, select  and find your group.
1. In the left sidebar, select  > .
1. Select .
