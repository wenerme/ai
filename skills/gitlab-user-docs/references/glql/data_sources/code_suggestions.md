# Code suggestions

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/21212) in GitLab 19.1.
- `daily`, `weekly`, and fixed-day `granularity` values for `timestamp` [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/528) in GitLab 19.5.
- `!=` and `not in` operators on the `ideName`, `language`, and `user` filters [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/537) in GitLab 19.5.
- `organization` scope [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/585) in GitLab 19.7.
- `workforceUnit` filter [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/592) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `workforce_unit_filter`. Disabled by default.
- `status` parameter on `suggestionSizeSum` [introduced](https://gitlab.com/gitlab-org/glql/-/merge_requests/601) in GitLab 19.8.

Code suggestions is a data source that provides aggregated metrics about
[GitLab Duo Code Suggestions](../../project/repository/code_suggestions/_index.md)
usage across your project or group.

## Allowed modes

- [`analytics`](../_index.md#analytics-mode)

## Allowed scopes

| Scope     | Description                                                                 |
| --------- | --------------------------------------------------------------------------- |
| `project` | Query code suggestions in a specific project.                               |
| `group`   | Query code suggestions across all projects in a group, including subgroups. |
| `organization` | Query code suggestions across an [organization](_index.md#organization). |

To aggregate code suggestions across [multiple groups and projects](_index.md#multiple-groups-and-projects), use a list with the `in` operator.

## Query filters

Use these fields in the `query` parameter to filter your results.

| Field                                      | Name (and alias) | Operators                 |
| ------------------------------------------ | ---------------- | ------------------------- |
| [IDE name](#ide-name)                   | `ideName`        | `=`, `!=`, `in`, `not in` |
| [Language](#language)                    | `language`       | `=`, `!=`, `in`, `not in` |
| [Timestamp](#timestamp)                 | `timestamp`      | `=`, `>`, `<`, `>=`, `<=` |
| [User](#user)                           | `user`           | `=`, `!=`, `in`, `not in` |
| [Workforce unit](#workforce-unit)          | `workforceUnit`  | `=`, `in`                 |

### IDE name

**Description**: Filter by the IDE used to generate suggestions.

**Allowed value types**:

- `String`
- `List` (use `in` or `not in` operator for multiple values)

### Language

**Description**: Filter by the programming language of the suggestion.

**Allowed value types**:

- `String`
- `List` (use `in` or `not in` operator for multiple values)

### Timestamp

**Description**: Filter by when the suggestion was generated.
Use range operators to define a time window.

**Allowed value types**:

- `AbsoluteDate` (in the format `YYYY-MM-DD`)
- `RelativeDate` (in the format `<sign><digit><unit>`, where sign is `+`, `-`, or omitted,
  digit is an integer, and `unit` is one of `d` (days), `w` (weeks), `m` (months) or `y` (years))

### User

**Description**: Filter by the user who received the suggestion.

**Allowed value types**:

- `Number` (user ID)
- `List` (use `in` or `not in` operator for multiple user IDs)

> [!note]
> Support for username filtering is being tracked in [issue 599750](https://gitlab.com/gitlab-org/gitlab/-/work_items/599750).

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

The following dimensions are supported:

| Dimension | Name (and alias) | Description                                          |
|-----------|------------------|------------------------------------------------------|
| IDE name  | `ideName`        | Group by IDE used (for example, VSCode, JetBrains).  |
| Language  | `language`       | Group by programming language.                       |
| Timestamp | `timestamp`      | Group by date. Accepts a [`granularity` parameter](../_index.md#field-parameters) of `daily`, `weekly`, `monthly`, or a number of days such as `30d` (default: `monthly`), and an optional `origin`. For example, `timestamp(weekly)` or `timestamp(granularity=30d, origin=2026-07-16)`. |
| User      | `user`           | Group by user (displays avatar, name, and username). |

## Metrics

The following metrics are supported:

| Metric              | Name (and alias)    | Description                             |
|---------------------|---------------------|-----------------------------------------|
| Acceptance rate     | `acceptanceRate`    | Ratio of accepted to shown suggestions. |
| Accepted count      | `acceptedCount`     | Number of accepted suggestions.         |
| Rejected count      | `rejectedCount`     | Number of rejected suggestions.         |
| Shown count         | `shownCount`        | Number of suggestions shown to users.   |
| Suggestion size sum | `suggestionSizeSum` | Total volume of suggestions. Accepts an optional `status` parameter with one or more of `accepted`, `rejected`, or `shown`, to count only suggestions with those statuses. For example, `suggestionSizeSum(status="accepted")` or `suggestionSizeSum(status=["accepted", "rejected"])`. Without the parameter, all suggestions are counted. |
| Total count         | `totalCount`        | Total number of suggestions.            |
| Users count         | `usersCount`        | Number of unique users.                 |

## Sort fields

Sort by any field included in your selected dimensions or metrics. For more
information, see [analytics mode sorting](../_index.md#sorting).

## Examples

- Acceptance rate by language for the last 30 days:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= -30d
  dimensions: language as "Language"
  metrics: totalCount as "Total", acceptanceRate as "Acceptance Rate"
  sort: acceptanceRate desc
  ```
  ````

- Usage by IDE:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= -30d
  dimensions: ideName as "IDE"
  metrics: totalCount as "Total Suggestions", usersCount as "Active Users"
  sort: totalCount desc
  ```
  ````

- Overall metrics without grouping:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= -30d
  metrics: totalCount as "Total", acceptedCount as "Accepted", rejectedCount as "Rejected", shownCount as "Shown", acceptanceRate as "Acceptance Rate"
  ```
  ````

- Monthly volume of accepted and shown suggestions:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= -180d
  dimensions: timestamp as "Month"
  metrics: suggestionSizeSum(status="accepted") as "Accepted volume", suggestionSizeSum(status="shown") as "Shown volume"
  sort: timestamp asc
  ```
  ````

- Suggestions per user for a specific project, filtered to Ruby:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= -30d and language = "ruby"
  dimensions: user as "User"
  metrics: totalCount as "Total", acceptanceRate as "Acceptance Rate"
  sort: totalCount desc
  limit: 10
  ```
  ````

- Suggestions over time by language in a date range:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= "2026-01-01" and timestamp <= "2026-03-31"
  dimensions: timestamp as "Date", language as "Language"
  metrics: totalCount as "Total", acceptanceRate as "Acceptance Rate"
  sort: timestamp desc
  ```
  ````

- Filter to specific IDEs and languages:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and timestamp >= -7d and ideName in ("Visual Studio Code", "RubyMine") and language in ("ruby", "python")
  dimensions: ideName as "IDE", language as "Language"
  metrics: totalCount as "Total", acceptanceRate as "Rate"
  sort: totalCount desc
  ```
  ````

- Acceptance rate by language across an organization:

  ````yaml
  ```glql
  display: table
  mode: analytics
  query: type = CodeSuggestion and organization = "gid://gitlab/Organizations::Organization/1" and timestamp >= -30d
  dimensions: language as "Language"
  metrics: totalCount as "Total", acceptanceRate as "Acceptance Rate"
  sort: acceptanceRate desc
  ```
  ````
