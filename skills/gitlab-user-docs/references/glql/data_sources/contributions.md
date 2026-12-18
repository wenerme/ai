# Contributions

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Experiment

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/21212) in GitLab 19.2.
- Configurable `granularity` parameter [introduced](https://gitlab.com/gitlab-org/glql/-/issues/130) in GitLab 19.3.
- `!=` and `not in` operators on the `user` filter [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/537) in GitLab 19.5.
- `organization` scope [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/585) in GitLab 19.7.
- `workforceUnit` filter [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/592) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `workforce_unit_filter`. Disabled by default.

Contributions is a data source that provides aggregated metrics about
contribution activity (such as commits, issues, and merge requests) across
your projects or groups.

## Allowed modes

- [`analytics`](../_index.md#analytics-mode)

## Allowed scopes

| Scope     | Description                                                              |
| --------- | ------------------------------------------------------------------------ |
| `project` | Query contributions in a specific project.                               |
| `group`   | Query contributions across all projects in a group, including subgroups. |
| `organization` | Query contributions across an [organization](_index.md#organization). |

To aggregate contributions across [multiple groups and projects](_index.md#multiple-groups-and-projects), use a list with the `in` operator.

## Query filters

Use these fields in the `query` parameter to filter your results.

| Field                      | Name      | Operators                 |
| -------------------------- | --------- | ------------------------- |
| [Created at](#created-at)  | `created` | `=`, `>`, `<`, `>=`, `<=` |
| [User](#user)              | `user`    | `=`, `!=`, `in`, `not in` |
| [Workforce unit](#workforce-unit) | `workforceUnit` | `=`, `in`                 |

### Created at

**Description**: Filter contributions by date when they were created.

**Allowed value types**:

- `AbsoluteDate` (in the format `YYYY-MM-DD`)
- `RelativeDate` (in the format `<sign><digit><unit>`, where sign is `+`, `-`, or omitted,
  digit is an integer, and `unit` is one of `d` (days), `w` (weeks), `m` (months) or `y` (years))

**Additional details**:

- For the `=` operator, GLQL considers the time range from 00:00 to 23:59 in the user's time zone.

### User

**Description**: Filter by the user who made the contributions.

**Allowed value types**:

- `Number` (user ID)
- `List` (use `in` or `not in` operator for multiple user IDs)

> [!note]
> Support for username filtering is being tracked in [GLQL issue 143](https://gitlab.com/gitlab-org/glql/-/work_items/143).

### Workforce unit

- Tier: Ultimate
- Offering: GitLab.com

> [!flag]
> The availability of the `workforceUnit` filter is controlled by a feature flag.
> For more information, see the history.
> This filter is available for testing, but not ready for production use.

**Description**: Filter results to the members of workforce units and their descendant units.

**Allowed value types**:

- `String` (a workforce unit global ID, for example `"gid://gitlab/Workforce::Unit/1"`)
- `List` (use the `in` operator for multiple workforce unit global IDs)

**Additional details**:

- Workforce units are imported by the [Workday integration](../../../api/group_integrations.md#workday).
  To find the global ID of a unit, use the GraphQL [`workforceHierarchies`](../../../api/graphql/reference/queries.md#workforcehierarchies) query.
- Scope the query to a group, an organization, or a list of groups and projects with `in`.
  A query scoped to a single project with `project =` returns an error.
- A query can use `workforceUnit` only once.
- The selected units and their descendant units can include at most 1,000 users.
  A larger selection returns an error.

## Dimensions

| Dimension  | Name      | Description                                          |
| ---------- | --------- | ----------------------------------------------------- |
| Created at | `created` | Group by contribution creation date. Accepts a [`granularity` parameter](../_index.md#field-parameters) of `daily`, `weekly`, `monthly`, or a number of days such as `30d` (default: `monthly`), and an optional `origin`. For example, `created(weekly)` or `created(granularity=30d, origin=2026-07-16)`. |

## Metrics

| Metric      | Name         | Description                    |
| ----------- | ------------ | ------------------------------- |
| Total count | `totalCount` | Total number of contributions. |
| Users count | `usersCount` | Number of unique contributors. |

## Sort fields

Sort by any field included in your selected dimensions or metrics. For more
information, see [analytics mode sorting](../_index.md#sorting).

## Examples

- Monthly contribution trend for a project:

  ````yaml
  ```glql
  title: "Monthly contributions"
  display: table
  mode: analytics
  query: type = Contribution and project = "gitlab-org/gitlab"
  dimensions: created as "Month"
  metrics: totalCount as "Total", usersCount as "Contributors"
  sort: created desc
  ```
  ````

- Contribution trend for a set of users:

  ````yaml
  ```glql
  title: "Contributions from a set of users"
  display: table
  mode: analytics
  query: type = Contribution and project = "gitlab-org/gitlab" and user in (1234567, 2345678) and created >= -90d
  dimensions: created as "Month"
  metrics: totalCount as "Total"
  sort: created desc
  ```
  ````

- A specific user's contributions over the last year, by month:

  ````yaml
  ```glql
  title: "User contribution history"
  display: table
  mode: analytics
  query: type = Contribution and group = "gitlab-org" and user = 1234567 and created >= -365d
  dimensions: created as "Month"
  metrics: totalCount as "Total"
  sort: created asc
  ```
  ````

- Overall contribution metrics for a group, without grouping:

  ````yaml
  ```glql
  title: "Overall contribution metrics"
  display: table
  mode: analytics
  query: type = Contribution and group = "gitlab-org" and created >= -90d
  metrics: totalCount as "Total", usersCount as "Contributors"
  ```
  ````

- Monthly contribution trend across an organization:

  ````yaml
  ```glql
  title: "Monthly contributions across an organization"
  display: table
  mode: analytics
  query: type = Contribution and organization = "gid://gitlab/Organizations::Organization/1" and created >= -365d
  dimensions: created as "Month"
  metrics: totalCount as "Total", usersCount as "Contributors"
  sort: created desc
  ```
  ````
