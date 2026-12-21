# DORA metrics

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/625) in GitLab 19.8 as an [experiment](../../../policy/development_stages_support.md#experiment).

This data source provides aggregated [DevOps Research and Assessment (DORA) metrics](../../analytics/dora_metrics.md)
for the environments in your project or group.
These metrics include deployment frequency, lead time for changes,
time to restore service, and change failure rate.
The data comes from daily records, one for each environment for each day.

By default, only production environments are counted.
To include other environments, use the [`environmentTier`](#environment-tier) filter.

## Allowed modes

- [`analytics`](../_index.md#analytics-mode)

## Allowed scopes

| Scope          | Description |
|:---------------|:------------|
| `project`      | Query DORA metrics for a specific project. |
| `group`        | Query DORA metrics across all projects in a group, including subgroups. |
| `organization` | Query DORA metrics across an [organization](_index.md#organization). |

To aggregate DORA metrics across [multiple groups and projects](_index.md#multiple-groups-and-projects), use a list with the `in` operator.

## Query filters

Use these fields in the `query` parameter to filter your results.

| Field                                 | Name              | Operators                 |
|:--------------------------------------|:------------------|:--------------------------|
| [Date](#date)                         | `date`            | `=`, `>`, `<`, `>=`, `<=` |
| [Environment](#environment)           | `environment`     | `=`, `!=`, `in`, `not in` |
| [Environment tier](#environment-tier) | `environmentTier` | `=`, `in`                 |

### Date

**Description**: Filter DORA metrics by date.

**Allowed value types**:

- `AbsoluteDate` (in the format `YYYY-MM-DD`)
- `RelativeDate` (in the format `<sign><digit><unit>`, where sign is `+`, `-`, or omitted,
  digit is an integer, and `unit` is one of `d` (days), `w` (weeks), `m` (months), or `y` (years))

**Additional details**:

- The filter compares whole days. Any time of day is ignored.
- For the `=` operator, only that day is included.
- `>` and `<` exclude the given day. For example, `date > 2026-11-01` starts on November 2.
- To use the `deploymentFrequency` metric without a `date` dimension, set both a lower and
  an upper bound, or use `=`. For more information, see [metrics](#metrics).

### Environment

**Description**: Filter DORA metrics by environment.

**Allowed value types**:

- `Number` (an environment ID)
- `List` (use `in` or `not in` operator for multiple values)

### Environment tier

**Description**: Filter DORA metrics by the [deployment tier](../../../ci/environments/_index.md#deployment-tier-of-environments)
of the environment.

**Allowed value types**:

- `Enum`, one of `production`, `staging`, `testing`, `development`, or `other`
- `List` (use the `in` operator for multiple values)

**Additional details**:

- Without this filter, only `production` environments are counted. To include all environments,
  use `environmentTier in (production, staging, testing, development, other)`.

## Dimensions

| Dimension   | Name          | Description |
|:------------|:--------------|:------------|
| Date        | `date`        | Group by date. Accepts a [`granularity` parameter](../_index.md#field-parameters) of `daily`, `weekly`, `monthly`, or a number of days such as `30d` (default: `daily`). For example, `date(weekly)` or `date(30d)`. |
| Environment | `environment` | Group by environment. |
| Group       | `group`       | Group by group. Accepts a `depth` parameter counted from the top-level group, from `1` to `99` (default: `1`), so `group` returns top-level groups and `group(depth=2)` their subgroups. Projects above that depth, or at that depth rather than in a subgroup (for example, a project directly under the top-level group when `depth=2`), have no group, and the result can contain more than one row with no group. |
| Project     | `project`     | Group by project. |

## Metrics

| Metric                          | Name                           | Description |
|:--------------------------------|:-------------------------------|:------------|
| Change failure rate             | `changeFailureRate`            | Incidents per deployment. A row with incidents but no deployments counts as one deployment. |
| Deployment count                | `deploymentCount`              | Number of deployments. |
| Deployment frequency            | `deploymentFrequency`          | Average number of deployments per day. Requires a `date` dimension, or a `date` filter with both bounds or `=`. |
| Lead time for changes quantile  | `leadTimeForChangesQuantile`   | Time from merge to deployment, in seconds, rendered as a duration. Returns a quantile of the daily median lead times. Accepts a [`quantile` parameter](../_index.md#field-parameters) between `0.01` and `0.99` (default: `0.5`, the median). For example, `leadTimeForChangesQuantile(0.9)`. |
| Time to restore service quantile | `timeToRestoreServiceQuantile` | Time an incident stays open, in seconds, rendered as a duration. Returns a quantile of the daily median times to restore service. Accepts a [`quantile` parameter](../_index.md#field-parameters) between `0.01` and `0.99` (default: `0.5`, the median). For example, `timeToRestoreServiceQuantile(0.9)`. |
| Total count                     | `totalCount`                   | Total number of daily records, one for each environment for each day. |

`deploymentFrequency` divides the number of deployments by a number of days:

- With a `date` dimension, it uses the days in each date bucket that are in the range of the `date` filter.
- Without a `date` dimension, it uses the days the `date` filter spans. A query that has neither
  a `date` dimension nor a `date` filter with both bounds or `=` fails with an error.

Without an upper bound on the `date` filter, the last date bucket counts all of its days,
including days that haven't happened yet. The current week or month then reports a lower
frequency than the real rate. To count only the days up to today, add `date <= today()`.

The quantile metrics return no value when none of the daily records in a row has one.
For example, a project with no incidents has no time to restore service.

## Sort fields

Sort by any field included in your selected dimensions or metrics. For more
information, see [analytics mode sorting](../_index.md#sorting).

## Examples

- Weekly deployment frequency and change failure rate for a project:

  ````yaml
  ```glql
  title: "Weekly deployment frequency and change failure rate"
  display: table
  mode: analytics
  query: type = Dora and project = "gitlab-org/gitlab" and date >= -90d and date <= today()
  dimensions: date(weekly) as "Week"
  metrics: deploymentFrequency as "Deployments per day", changeFailureRate as "Change failure rate"
  sort: date desc
  ```
  ````

- Overall DORA metrics for a group in a date range:

  ````yaml
  ```glql
  title: "DORA metrics for gitlab-org (November 2026)"
  display: table
  mode: analytics
  query: type = Dora and group = "gitlab-org" and date >= 2026-11-01 and date <= 2026-11-30
  metrics: deploymentFrequency as "Deployments per day", leadTimeForChangesQuantile as "Lead time", timeToRestoreServiceQuantile as "Time to restore", changeFailureRate as "Change failure rate"
  ```
  ````

- Projects in a group by deployments to production and staging, with median lead time:

  ````yaml
  ```glql
  title: "Deployments by project (last 30 days)"
  display: table
  mode: analytics
  query: type = Dora and group = "gitlab-org" and date >= -30d and environmentTier in (production, staging)
  dimensions: project as "Project"
  metrics: deploymentCount as "Deployments", leadTimeForChangesQuantile as "Median lead time"
  sort: deploymentCount desc
  limit: 20
  ```
  ````

- Monthly DORA metrics across an organization:

  ````yaml
  ```glql
  title: "Monthly DORA metrics across an organization (last year)"
  display: table
  mode: analytics
  query: type = Dora and organization = "gid://gitlab/Organizations::Organization/1" and date >= -1y and date <= today()
  dimensions: date(monthly) as "Month"
  metrics: deploymentFrequency as "Deployments per day", leadTimeForChangesQuantile as "Median lead time", changeFailureRate as "Change failure rate"
  sort: date desc
  ```
  ````

- 90th percentile of the daily median lead time, by month:

  ````yaml
  ```glql
  title: "p90 of daily median lead time by month"
  display: table
  mode: analytics
  query: type = Dora and project = "gitlab-org/gitlab" and date >= -1y
  dimensions: date(monthly) as "Month"
  metrics: leadTimeForChangesQuantile(0.9) as "p90 lead time", deploymentCount as "Deployments"
  sort: date desc
  ```
  ````

- Deployments by environment in a project:

  ````yaml
  ```glql
  title: "Deployments by environment (last 30 days)"
  display: table
  mode: analytics
  query: type = Dora and project = "gitlab-org/gitlab" and date >= -30d and environmentTier in (production, staging, testing, development, other)
  dimensions: environment as "Environment"
  metrics: deploymentCount as "Deployments", changeFailureRate as "Change failure rate"
  sort: deploymentCount desc
  ```
  ````
