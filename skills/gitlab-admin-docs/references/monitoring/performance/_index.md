# GitLab Performance Monitoring

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

Detect performance bottlenecks before they affect your users with GitLab Performance
Monitoring. When slow response times or memory issues occur, pinpoint their exact
cause through detailed metrics on SQL queries, Ruby processing, and system resources.

Administrators who implement performance monitoring gain immediate alerts to
potential problems before they cascade into instance-wide issues. Track transaction
times, query execution performance, and memory usage to maintain optimal GitLab
performance for your organization.

For more information on how to configure GitLab Performance Monitoring, see the:

- [Prometheus documentation](../prometheus/_index.md).
- [Grafana configuration](grafana_configuration.md).
- [Performance bar](performance_bar.md).

Two types of metrics are collected:

1. Transaction specific metrics.
1. Sampled metrics.

## Transaction Metrics

Transaction metrics are metrics that can be associated with a single
transaction. This includes statistics such as the transaction duration, timings
of any executed SQL queries, and time spent rendering HAML views. These metrics
are collected for every Rack request and Sidekiq job processed.

## Sampled Metrics

Sampled metrics are metrics that cannot be associated with a single transaction.
Examples include garbage collection statistics and retained Ruby objects. These
metrics are collected at a regular interval. This interval is made up of two
parts:

1. A user defined interval.
1. A randomly generated offset added on top of the interval, the same offset
   can't be used twice in a row.

The actual interval can be anywhere between a half of the defined interval and a
half above the interval. For example, for a user defined interval of 15 seconds
the actual interval can be anywhere between 7.5 and 22.5. The interval is
re-generated for every sampling run instead of being generated one time and reused
for the duration of the process' lifetime.

User defined intervals can be specified by means of environment variables.
The following environment variables are recognized:

- `RUBY_SAMPLER_INTERVAL_SECONDS`
- `DATABASE_SAMPLER_INTERVAL_SECONDS`
- `ACTION_CABLE_SAMPLER_INTERVAL_SECONDS`
- `PUMA_SAMPLER_INTERVAL_SECONDS`
- `THREADS_SAMPLER_INTERVAL_SECONDS`
- `GLOBAL_SEARCH_SAMPLER_INTERVAL_SECONDS`
- `SEMANTIC_SEARCH_SAMPLER_INTERVAL_SECONDS`
- `PG_ASH_SAMPLER_INTERVAL_SECONDS`

## Active session history

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed
- Status: Experiment

- Introduced in GitLab 19.5 as an [experiment](../../../policy/development_stages_support.md).
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264876) in GitLab 19.6 to delete collected history when the sample interval changes.

Active session history samples `pg_stat_activity` on the main database, so you can see what the
database was doing at a point in the past.
GitLab vendors [pg_ash](https://github.com/NikolayS/pg_ash) to collect and store the samples.

This feature is an experiment and is not ready for production use.
Test it outside of production first.

`pg_ash` is not installed by default, and sampling is off by default.

Prerequisites:

- For the database user that GitLab connects as:
  - The `CREATE` privilege on the main database
  - The `SELECT` privilege on `pg_stat_activity` and the `EXECUTE` privilege on
    `pg_stat_get_activity(integer)`

PostgreSQL grants the `pg_stat_activity` privileges to all users by default.
If a privilege is missing, the install Rake task stops and prints the `GRANT` statements
to run as a database superuser.
If the `pg_stat_activity` privileges are missing after the install, the status Rake task
prints the same statements.

Without the privileges of the `pg_read_all_stats` role, `pg_ash` samples only the sessions of
the database user that GitLab connects as.
PostgreSQL hides what the sessions of other users are doing, such as a console session that holds a lock.
In this case, the install Rake task prints a warning with the `GRANT` statement.
The `pg_read_all_stats` role also allows reading the queries and statistics of all database users.

### Linux package (Omnibus)

To install `pg_ash`:

```shell
sudo gitlab-rake gitlab:db:pg_ash:install
```

To check an install:

```shell
sudo gitlab-rake gitlab:db:pg_ash:status
```

To show the vendored and installed `pg_ash` versions:

```shell
sudo gitlab-rake gitlab:db:pg_ash:info
```

To remove `pg_ash` and every sample it holds:

```shell
sudo gitlab-rake gitlab:db:pg_ash:uninstall
```

### Helm chart (Kubernetes)

To install `pg_ash`:

```shell
kubectl exec -it <toolbox-pod-name> -- gitlab-rake gitlab:db:pg_ash:install
```

To check an install:

```shell
kubectl exec -it <toolbox-pod-name> -- gitlab-rake gitlab:db:pg_ash:status
```

To show the vendored and installed `pg_ash` versions:

```shell
kubectl exec -it <toolbox-pod-name> -- gitlab-rake gitlab:db:pg_ash:info
```

To remove `pg_ash` and every sample it holds:

```shell
kubectl exec -it <toolbox-pod-name> -- gitlab-rake gitlab:db:pg_ash:uninstall
```

### Docker

To install `pg_ash`:

```shell
sudo docker exec -t <container-name> gitlab-rake gitlab:db:pg_ash:install
```

To check an install:

```shell
sudo docker exec -t <container-name> gitlab-rake gitlab:db:pg_ash:status
```

To show the vendored and installed `pg_ash` versions:

```shell
sudo docker exec -t <container-name> gitlab-rake gitlab:db:pg_ash:info
```

To remove `pg_ash` and every sample it holds:

```shell
sudo docker exec -t <container-name> gitlab-rake gitlab:db:pg_ash:uninstall
```

### Self-compiled (source)

To install `pg_ash`:

```shell
sudo -u git -H bundle exec rake gitlab:db:pg_ash:install RAILS_ENV=production
```

To check an install:

```shell
sudo -u git -H bundle exec rake gitlab:db:pg_ash:status RAILS_ENV=production
```

To show the vendored and installed `pg_ash` versions:

```shell
sudo -u git -H bundle exec rake gitlab:db:pg_ash:info RAILS_ENV=production
```

To remove `pg_ash` and every sample it holds:

```shell
sudo -u git -H bundle exec rake gitlab:db:pg_ash:uninstall RAILS_ENV=production
```

Each GitLab version supports one `pg_ash` version.
If the  tab says
that this version of GitLab needs another `pg_ash` version, for example after you upgrade GitLab,
uninstall `pg_ash` and install it again. Uninstalling deletes every sample.

To turn on sampling:

1. Sign in as a user with administrator access.
1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **Metrics and profiling**.
1. Expand the **Active session history** section.
1. Select the **Turn on session sampling** checkbox.
1. Optional. Change **Sample interval (seconds)**. The default is one second.
1. Select **Save changes**.

A background thread in the Sidekiq process takes the samples.
Only one process samples at a time, so the interval you set is the interval for the whole instance.
Sampling needs the GitLab Prometheus metrics endpoint, which is on by default.
Sampling stops when Sidekiq stops, so a restart or a deployment can lose samples.
If three samples in a row fail, no process tries to sample again for about 90 seconds.

A change to either setting applies without a restart, but not at once.
Each Sidekiq process reads the new value in up to 90 seconds.

> [!warning]
> When a new sample interval applies, GitLab deletes all samples and summaries collected so far.
> Samples taken at different intervals can't be compared.
> If sampling is already off when you change the interval, GitLab deletes them when you turn sampling back on.

`PG_ASH_SAMPLER_INTERVAL_SECONDS` sets how often a Sidekiq process checks whether it should take
over as the sampling process.
It does not set the sample interval.

### View active session history

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/608101) as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.6.

View the load on the main database in a time range, by wait event type, and the queries that caused it.

Prerequisites:

- Administrator access.
- `pg_ash` installed. Session sampling must be turned on to record new activity.

To view active session history:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Select the  tab.
1. Optional. From the  dropdown list, select a time range.
   The default is the last hour.
   To choose a start and end, select ,
   then select the  and  dates and times.

A time range can be up to 24 hours long, and start up to 30 days ago.
A time range shorter than 61 minutes starts earlier, so that it is 61 minutes long.
The data ends at the last minute that the `pg_ash_rollup_minute_worker` job summarized,
so the newest data is usually one or two minutes old.
The tab shows:

- : A chart of the average number of active sessions in each minute,
  stacked by wait event type.
  An average of 1 means one session ran or waited for the whole minute, or two sessions for half a minute.
- : The share of the load for each wait event type,
  and the average and peak number of active sessions.
  `CPU*` counts sessions that were active without a wait event.
  These sessions were running on the CPU, or in a part of PostgreSQL that does not report wait events.
  `Client` counts sessions that PostgreSQL reported as waiting for the application,
  which include sessions that were idle in a transaction.
  `pg_ash` does not sample sessions that are idle outside a transaction,
  so idle connections (for example, in a connection pool) do not count toward `Client`.
  `IdleTx` counts only the sessions that PostgreSQL reported as idle in a transaction
  without a wait event.
- : The queries that caused the most load across all wait event types.
  Like the queries behind a wait event type, this list has up to 10 rows,
  so the shares can add up to less than 100%.

When a time range starts before the oldest minute summary in `pg_ash`,
for example on the first day after you install it, `pg_ash` reads hourly summaries instead:

- The time range widens to whole hours.
  The current hour has no hourly summary yet, so its load is missing.
- The  chart shows the average load in each hour.
  An hour without an hourly summary, such as the current hour, shows as a gap.
-  shows .
- Time without summarized samples, such as before the install or the current hour, counts as no load,
  so averages are lower than the load while sampling ran.

The tab shows only sessions on the primary database, so load on read replicas does not appear.
Sessions of other database users appear only if the GitLab database user has the `pg_read_all_stats` role.

#### View the queries behind a wait event type

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266416) in GitLab 19.7.

To view the queries behind a wait event type:

1. Do one of the following:
   - On the  tab, select a wait event type.
     The queries are from the five minutes with the most load of that wait event type in the time range.
   - In the  chart, select a point.
     The queries are from the five minutes around that point, for the wait event type you selected.
     If you select above the stacked areas, the queries are for the wait event type
     with the most load in those minutes.
     If no wait event type has load in them, nothing opens.
     This choice ignores wait event types that you hide in the chart legend.

   The queries open in a drawer, and the chart marks the minutes they are from.
1. Optional. To see the minutes before or after, in the drawer,
   select  ()
   or  ().
1. To close the drawer, select **Close drawer** () or press <kbd>Escape</kbd>.

These queries come from raw samples, which are slow to read, so they cover five minutes at a time.
Raw samples are kept for less time than the summaries that the chart and tables use.
When the raw samples for those minutes are removed, the queries cannot be shown.
For how long each is kept, see [Rollup and retention](#rollup-and-retention).

When the tab reads hourly summaries, the queries are not available.
A time range is at least 61 minutes long, so this can happen to every time range
until `pg_ash` has more than an hour of minute summaries,
for example right after you install it or change the sample interval.
To see the queries, choose a time range that starts later, or wait.

#### Query IDs and text

`pg_ash` records the query ID that PostgreSQL reports for each active session.
PostgreSQL computes query IDs when `compute_query_id` is `on`,
or when it is `auto` and the `pg_stat_statements` library is loaded.
For a session that is idle in a transaction,
PostgreSQL reports the last statement that the session ran, such as `BEGIN`.
The session is not running that statement while it's idle.

Load without a query ID shows as .
This load includes queries that are waiting for a table lock,
because PostgreSQL usually assigns a query ID only after a query gets its table locks.
In , this row also includes the load
from queries outside the top queries of each minute,
or with fewer than three samples in that minute.
On hourly summaries, it also includes queries outside the top 100 of each hour.

The query text comes from the `pg_stat_statements` extension in the main database.
Queries, transaction commands, and schema changes or maintenance that can hold heavy locks,
such as `ALTER TABLE`, `CREATE INDEX`, or `VACUUM`, show their text.
Values, such as strings and numbers, show as placeholders, for example `$1`.
Comments are removed, and names, such as table and column names, show as written.
A query shows  when:

- The extension is not installed or no longer has the query.
- The statement is another type, such as `ALTER ROLE` or `COPY` to a file,
  because these can contain passwords.
- The text contains a backslash. With `standard_conforming_strings` turned off,
  a backslash can change where a value ends.
- The statement has not finished. `pg_stat_statements` stores text only for finished statements,
  so a schema change that is still waiting for a lock shows only its query ID.
  The text appears after the same statement finishes, also for the minutes it spent waiting.

To read a query that does not fit, select .
Query text is limited to 1,000 characters.

### Create an active session history report

- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/608101) as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.7.

Create a report of the load on the main database for a time range.
Read the report in a terminal or save it as a JSON file to attach to a support ticket.

The report contains what the  tab shows
for the time range and the following:

- The queries behind up to three wait event types with the most load,
  for the two consecutive minutes with the most load in the time range you ask for.
  `pg_ash` has these queries only while it has the raw samples of those minutes,
  so create the report soon after an incident.
  When `pg_ash` reads hourly summaries for the time range, the report does not have these queries.
- What limits the data at the time you create the report.

The report says whether:

- Sampling is turned on, including when `pg_ash` took the last sample.
- The samples include the sessions of all database users.
- Query text is available.

Prerequisites:

- `pg_ash` installed.

To create a report of the last hour as text, run the following task:

### Linux package (Omnibus)

```shell
sudo gitlab-rake gitlab:db:pg_ash:report
```

### Helm chart (Kubernetes)

```shell
kubectl exec <toolbox-pod-name> -- gitlab-rake gitlab:db:pg_ash:report
```

### Docker

```shell
sudo docker exec <container-name> gitlab-rake gitlab:db:pg_ash:report
```

### Self-compiled (source)

```shell
sudo -u git -H bundle exec rake gitlab:db:pg_ash:report RAILS_ENV=production
```

To change the report, add these variables after the name of the task:

| Variable     | Description |
|--------------|-------------|
| `FROM`       | Start of the time range. Format is ISO 8601 (`YYYY-MM-DDTHH:MM:SSZ`). |
| `TO`         | End of the time range. Format is ISO 8601 (`YYYY-MM-DDTHH:MM:SSZ`). |
| `FORMAT`     | `json` to create a JSON document. Default is `text`. |
| `QUERY_TEXT` | `false` to leave query text out of the report. Default is `true`. |

For example, to save a report of two hours as a JSON file for a Linux package installation,
run the following task:

```shell
sudo gitlab-rake gitlab:db:pg_ash:report FROM=2026-01-31T14:00:00Z TO=2026-01-31T16:00:00Z FORMAT=json > ash_report.json
```

The task writes only the report to standard output and
messages that are not part of the report to standard error.
Apart from query text, the report does not contain
user names, client addresses, or host names.

A read of active session history or query text that takes too long is canceled.
The task exits with status `1` when:

- Part of the report cannot be read.
  That part is listed under `Errors` or under `errors` in a JSON document.
- A variable is not valid.
- The time range starts after the newest minute summary of `pg_ash`.

The task exits with status `0` when `pg_ash` is not installed or GitLab cannot read its version.

The text report shows the timeline in at most 61 rows.
For a time range longer than 61 minutes, the report groups the minutes into rows.
Each row shows the average and the busiest minute of its group.
To get every minute that has samples, use `FORMAT=json`.
When `pg_ash` reads hourly summaries for the time range, each row is an hour in both formats.

A JSON document has the following fields.
The `legend` field explains the sections and values.

| Field                      | Description |
|----------------------------|-------------|
| `schema_version`           | Version of the format. |
| `generated_at`             | When the report was created. |
| `gitlab_version`           | Version of GitLab. |
| `postgresql_version`       | Version of PostgreSQL. |
| `pg_ash_version`           | Installed version of `pg_ash`. |
| `supported_pg_ash_version` | Version of `pg_ash` that this version of GitLab reads. |
| `database`                 | Database that the report describes. |
| `installed`                | Whether `pg_ash` is installed. |
| `supported`                | Whether this version of GitLab reads the installed version of `pg_ash`. Absent when `pg_ash` is not installed. |
| `message`                  | Why the document has no data. Present when `pg_ash` is not installed or not supported. |
| `window`                   | Time range you asked for, time range the report read, and period that `pg_ash` covered. |
| `data_quality`             | What limits the data, with warnings. |
| `errors`                   | Parts of the report that could not be read. |
| `read_duration_s`          | Seconds that each part took to read. |
| `legend`                   | Explanation of the fields and values. |
| `limits`                   | Most rows in each list, most characters of query text, and whether query text is included. |
| `total_avg_aas`            | Load in the time range. |
| `wait_event_types`         | Load in the time range by wait event type. |
| `top_queries`              | Queries with the most load in the time range. |
| `busiest_period`           | Busiest minutes in the time range, their load, and the queries behind it. |
| `timeline`                 | Load by wait event type for each minute that has samples, or each hour when `pg_ash` reads hourly summaries. |

The format can change while the feature is an experiment.
Fields can be added at any time.
The `schema_version` field changes when a field is removed or its meaning changes.

#### Sample output as text

```plaintext
Active session history report
Generated at 2026-11-23T10:52:17Z
GitLab 19.7.0, PostgreSQL 17.8, pg_ash 2.0, main database

Time range (UTC)
  Requested  2026-11-23T06:30:00Z to 2026-11-23T07:30:00Z
  Read       2026-11-23T06:29:00Z to 2026-11-23T07:30:00Z
  Covered    2026-11-23T06:29:00Z to 2026-11-23T07:30:00Z from rollup_1m

Data quality (when the report was created)
  Sampling turned on           yes
  All sessions sampled         yes
  Query text available         yes
  sample_interval              PT5S
  last_sample_ts               2026-11-23 10:52:15+00
  missed_samples               2
  skipped_samples              3
  insert_errors                0
  consecutive_rotate_failures  0
  raw_retention_start          2026-10-27 09:46:00+00
  rollup_1m_oldest             2026-11-05 17:24:00+00
  rollup_1m_newest             2026-11-23 10:41:00+00
  last_rollup_1m_ts            2026-11-23 10:42:00+00

Load by wait event type (average active sessions)
  Wait event type  Average  Peak   p99    Share
  ---------------  -------  -----  -----  ------
  Lock             3.60     11.83  11.78  74.35%
  Timeout          0.86     2.83   2.83   17.88%
  CPU*             0.36     1.75   1.63   7.40%
  IO               0.01     0.08   0.08   0.23%
  Client           0.00     0.25   0.18   0.08%
  IPC              0.00     0.17   0.12   0.06%

Top queries
  Query ID              Average  Peak   p99    Share   Query
  --------------------  -------  -----  -----  ------  --------------------------------------------------------------------------------
  -5437515161187323548  0.55     1.83   1.78   11.36%  SELECT count(*), pg_sleep($1) FROM builds WHERE id < $2
  2819966809402733923   0.32     1.17   1.17   6.69%   not available
  -8054442623989310696  0.31     1.25   1.23   6.50%   not available
  ...
  not attributed        3.14     10.17  10.12  64.92%

Timeline (average active sessions)
  Start (UTC)           Total  Lock   Timeout  CPU*  IO    Client  IPC
  --------------------  -----  -----  -------  ----  ----  ------  ----
  2026-11-23T06:29:00Z  6.42   4.67   1.33     0.42  0.00  0.00    0.00
  2026-11-23T06:30:00Z  7.66   5.83   1.33     0.50  0.00  0.00    0.00
  2026-11-23T06:31:00Z  6.92   5.25   1.25     0.42  0.00  0.00    0.00
  ...
  31 of 61 minutes have samples. The others are not listed.

Queries in the busiest minutes
  2026-11-23T06:56:00Z to 2026-11-23T06:58:00Z (UTC), 15.16 average active sessions
  Lock
    Query ID              Average  Peak   p99   Share   Query
    --------------------  -------  -----  ----  ------  -------------------------------------------------------------------------
    7412279102881225187   1.04     1.08   1.08  9.03%   ALTER TABLE builds ADD COLUMN IF NOT EXISTS status_reason text DEFAULT $1
    -3725720620571416769  0.58     0.67   0.67  5.05%   ALTER TABLE builds DROP COLUMN IF EXISTS status_reason
    7728640994882223737   0.33     0.50   0.50  2.89%   not available
    not attributed        9.58     10.00  9.99  83.03%
  Timeout
    Query ID              Average  Peak  p99   Share   Query
    --------------------  -------  ----  ----  ------  -------------------------------------------------------
    -5437515161187323548  1.67     1.67  1.67  64.52%  SELECT count(*), pg_sleep($1) FROM builds WHERE id < $2
    -8054442623989310696  0.92     1.17  1.16  35.48%  not available
  ...

Notes
  - Load is in average active sessions: the average number of sessions that were running or waiting at
    the same time.
  - Share is the share of the load in the covered period. In Queries in the busiest minutes, it is the
    share of the load of that wait event type in those minutes.
  - "not attributed" is load that pg_ash could not attribute to a query, such as queries that wait for a
    table lock. In Top queries, it is also the load of queries that were not among the top queries of a
    minute.
  - A query is "not available" when pg_stat_statements has no text for it, when its statement type is
    not shown, or when Errors lists query_text.
  - A minute without samples counts as no load, so no load does not prove that the database was idle.
  - Only the main database on the primary is covered. Load on read replicas is not included.

Read from the database in 0.28 seconds
```

### Rollup and retention

While sampling is on, Sidekiq cron jobs summarize and remove old samples:

| Job | Runs | Effect |
|-----|------|--------|
| `pg_ash_rollup_minute_worker` | Every minute | Summarizes raw samples into one row per minute. |
| `pg_ash_rollup_hour_worker` | Every hour | Summarizes minute rows into one row per hour. |
| `pg_ash_rotate_worker` | Every hour from 00:03 to 05:03 | Removes the oldest day of raw samples once a day. The other runs are retries. |
| `pg_ash_rollup_cleanup_worker` | Every hour from 03:07 to 05:07 | Removes minute and hour rows older than their retention. |

Times are in the [cron jobs time zone](../../settings/sidekiq.md#cron-jobs-time-zone), UTC by default.

With the `pg_ash` defaults, raw samples are kept for one full day plus the current day,
minute rows for 30 days, and hour rows for five years.
The retention values are in the `ash.config` table.
An admin setting for them is proposed in
[issue 608100](https://gitlab.com/gitlab-org/gitlab/-/work_items/608100).

Raw samples are removed only after they are summarized.
If a rotation cannot confirm this, it fails and the `gitlab_pg_ash_consecutive_rotate_failures`
metric increases. The `gitlab:db:pg_ash:status` Rake task shows the same counter.

The jobs stop when you turn off sampling. Data collected until then stays until you uninstall `pg_ash` or a new sample interval applies.
