# Tune PostgreSQL autovacuum

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

Use this page to tune PostgreSQL autovacuum and to troubleshoot common autovacuum problems.

## How autovacuum works

PostgreSQL uses [multiversion concurrency control (MVCC)](https://www.postgresql.org/docs/current/mvcc-intro.html).
When you update or delete a row, PostgreSQL does not remove the old row version right away.
Instead, PostgreSQL marks the old version as dead and keeps it until no running transaction can
still see it. Autovacuum is the background process that removes these dead row versions, also
called dead tuples. It reclaims the space they occupy, updates the planner statistics, and
maintains the visibility map.

Autovacuum is critical for database health. Without it, dead rows accumulate as table and index
bloat. Bloat slows down queries, wastes disk space, and inflates backup and maintenance times.
Autovacuum also prevents
[transaction ID wraparound](https://www.postgresql.org/docs/current/routine-vacuuming.html#VACUUM-FOR-WRAPAROUND),
which stops the database from accepting writes.

### When autovacuum runs

Autovacuum periodically checks each table and runs a vacuum when the number of dead tuples passes
this threshold:

```plaintext
autovacuum_vacuum_threshold + autovacuum_vacuum_scale_factor × estimated_number_of_rows
```

By default, PostgreSQL sets `autovacuum_vacuum_scale_factor` to `0.2`. PostgreSQL then vacuums a
table only after 20% of its rows become dead. On large tables, 20% is a large number of dead
tuples. A table then bloats for a long time before autovacuum acts. To reduce this delay, GitLab
Linux package installations lower `autovacuum_vacuum_scale_factor` to `0.02` (2%) by default. The
largest or most frequently updated tables can still need a lower per-table value. See
[Tune large tables individually](#tune-large-tables-individually).

## Recommended autovacuum settings

GitLab Linux package installations ship autovacuum defaults that suit most workloads. Change these
settings when [monitoring](#monitor-autovacuum) shows that autovacuum cannot keep up with dead
tuples. The goal is to let autovacuum reclaim dead tuples as fast as your workload creates them,
without starving the database of I/O.

The changes with the largest impact are usually raising `autovacuum_vacuum_cost_limit`, raising
`autovacuum_max_workers`, and lowering the scale factor on the largest tables. Treat the values in
this section as starting points and validate them against your own workload.

### Cluster-wide settings

For GitLab Linux package installations, set cluster-wide values in `/etc/gitlab/gitlab.rb`, then run
`sudo gitlab-ctl reconfigure`.

```ruby
postgresql['autovacuum_max_workers'] = "<value>"
postgresql['autovacuum_vacuum_cost_limit'] = "<value>"
postgresql['autovacuum_vacuum_cost_delay'] = "<value>"
postgresql['maintenance_work_mem'] = "<value>"
postgresql['log_autovacuum_min_duration'] = "<value>"
```

For an [external PostgreSQL instance](external.md), set the same parameters in `postgresql.conf`
instead, then reload PostgreSQL:

```ini
autovacuum_max_workers = <value>
autovacuum_vacuum_cost_limit = <value>
autovacuum_vacuum_cost_delay = <value>
maintenance_work_mem = <value>
autovacuum_work_mem = <value>
log_autovacuum_min_duration = <value>
```

Reload PostgreSQL with `SELECT pg_reload_conf();` or by reloading the service. For both
installation types, settings such as `autovacuum_max_workers` require a full PostgreSQL restart.
A reload or reconfigure is not enough.

The following settings have the largest effect on whether autovacuum keeps up:

| Setting                          | Recommended value           | Description                                                                                                                                                                                                                                                                                                                                                 |
|----------------------------------|-----------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `autovacuum_max_workers`         | About 25% of the vCPU count | Maximum number of autovacuum processes that run at the same time. The default is often too low for large, multi-core database hosts. Each worker adds memory and I/O load.                                                                                                                                                                                  |
| `autovacuum_vacuum_scale_factor` | `0.01` to `0.02`            | Fraction of a table's rows that must be dead before autovacuum runs. GitLab lowers the PostgreSQL default to `0.02`. Lower it further for large, frequently updated tables. See [Tune large tables individually](#tune-large-tables-individually).                                                                                                          |
| `autovacuum_vacuum_cost_limit`   | 800 for SSD                 | I/O cost autovacuum accumulates before it pauses. When set to `-1`, it inherits the value of `vacuum_cost_limit`. That value is well below the throughput of modern SSD-backed storage. Set it explicitly. Raising it is often the highest-impact change.                                                                                                         |
| `autovacuum_vacuum_cost_delay`   | 2 ms                        | Time autovacuum pauses after it reaches the cost limit. Lower it to make autovacuum more aggressive. Never set it to `0`. See [Settings to avoid](#settings-to-avoid).                                                                                                                                                                                      |
| `maintenance_work_mem`           | 1 GB to 2 GB                | Memory for maintenance operations such as index creation. Each autovacuum worker also uses this much to track dead tuples when `autovacuum_work_mem` is `-1`. A low value makes a worker scan indexes repeatedly on large tables. Size it against the available RAM and the worker count.                                                                   |
| `autovacuum_work_mem`            | 512 MB                      | Memory each autovacuum worker uses to track dead tuples. When set to `-1`, workers inherit `maintenance_work_mem`. Total autovacuum memory then scales with the worker count. PostgreSQL 17 removed the 1 GB cap on this memory. Bound it explicitly when you raise the worker count. Linux package installations cannot set this parameter in `gitlab.rb`. |
| `autovacuum_naptime`             | A few seconds (optional)    | Time autovacuum waits between checks of a database. Lower it for databases with rapid churn so autovacuum responds faster.                                                                                                                                                                                                                                  |

To see how often autovacuum runs and how long each run takes, also set
`log_autovacuum_min_duration`. A value of `0` logs every autovacuum run. A duration in milliseconds
logs only the runs that take longer. Linux package installations ship `-1`, which disables this
logging.

### Tune large tables individually

The largest tables can bloat even with a low cluster-wide scale factor. For these tables, set a
lower per-table scale factor or threshold directly in PostgreSQL. A scale factor around `0.01` (1%)
is common for very large, frequently updated tables:

```sql
ALTER TABLE <table_name> SET (autovacuum_vacuum_scale_factor = 0.01);
```

Per-table settings override the cluster-wide values for that table only. Use
[monitoring](#monitor-autovacuum) to find which tables fall behind, and test changes in a
non-production environment first.

### Settings to avoid

> [!warning]
> Do not disable autovacuum (`autovacuum = off`). Without autovacuum, dead tuples accumulate. The
> database then moves toward transaction ID wraparound. Wraparound stops the database from
> accepting writes.

Avoid these configurations:

- `autovacuum_vacuum_cost_delay = 0` removes I/O throttling. Autovacuum then runs without pausing
  and can saturate disk I/O. Queries slow down.
- The default scale factor on the largest tables. These tables then vacuum too rarely. Set a lower
  per-table value instead.
- Relying on `-1` inheritance for `autovacuum_vacuum_cost_limit`. The effective value then lives in
  another setting, where you can overlook it. Set it explicitly.

## Monitor autovacuum

### Database diagnostics page

- Vacuum activity [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239928) in GitLab 19.2.
- Autovacuum settings and findings [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/242428) in GitLab 19.4.
- Per-table overrides and scale factor risk [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245561) in GitLab 19.5.
- Low autovacuum memory and disabled autovacuum logging findings [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273896) in GitLab 19.7.

The Database diagnostics page shows vacuum activity and autovacuum settings for each database.

Prerequisites:

- You must have administrator access.

To view the page:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Monitoring** > **Database diagnostics**.

Two sections of the page relate to autovacuum. Each section has one card for each database in the
installation.

The **Vacuum information** section contains the **Vacuum activity** panel. This panel has one row
for each vacuum running right now. The columns are Table, Type, Running for, Phase, Heap scanned,
Indexes processed, Dead tuples, Index passes, and Delay time. A row can carry these badges:

- **Anti-wraparound**: the vacuum is preventing transaction ID wraparound. This vacuum does not
  auto-cancel. Do not terminate it. If you do, the database can shut down to protect data.
- **Long-running**: the vacuum has run for more than 6 hours. Large tables can take this long,
  but a vacuum that never completes can be blocked or starved of resources.
- **Memory pressure**: the vacuum needed more than one index pass. The dead-tuple store filled up
  before the heap scan completed. Raise `maintenance_work_mem` or `autovacuum_work_mem`.

The **Autovacuum configuration** section contains these panels:

- **Effective settings**: the autovacuum settings the database actually uses, read from
  `pg_settings`. A **Status** column marks each misconfiguration the checks find. When
  `autovacuum_vacuum_cost_limit` is `-1`, the panel also shows the effective limit it inherits
  from `vacuum_cost_limit`.
- **Per-table overrides**: tables that set an autovacuum parameter in their storage parameters.
  The panel shows the size, estimated row count, and overrides of each table. A table that
  disables autovacuum carries an **Autovacuum disabled** badge. The panel lists up to 50 tables,
  with the tables that disable autovacuum first. The panel is hidden when no table has overrides.
- **Scale factor risk**: large tables where the scale factor in effect is still high. The panel
  is hidden when the check finds no such table.

Some findings concern a table, not a single setting. These findings appear as alerts above the
panels. For the conditions behind each finding, see [Autovacuum findings](#autovacuum-findings).

> [!note]
> The **Vacuum activity** panel needs PostgreSQL 17 or later. On earlier versions, the panel is
> empty. The Delay time column needs PostgreSQL 18 or later. The Type and Running for columns, and
> the **Anti-wraparound** badge, need a database role that can read the activity of other
> backends. Grant the role membership in `pg_monitor`. Without this membership, the progress
> columns still work, but the Type, Running for, and Anti-wraparound fields show `Not available`.

Both sections read from the primary database, because autovacuum runs only there.

### Report diagnostics on the console

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251254) in GitLab 19.4.
- Tasks for a single check [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251735) in GitLab 19.4.
- Menu removed for a single check [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257133) in GitLab 19.5.
- Planner statistics check [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265314) in GitLab 19.6.
- Tables restored from a backup [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/636988) to the planner statistics check in GitLab 19.7.
- Tables outside the GitLab schemas [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274702) from the planner statistics check in GitLab 19.7.
- Autovacuum backlog check [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277750) in GitLab 19.7.

Use the Rake task when you have no access to the UI, or when you want the report from a script.

For Linux package installations:

```shell
sudo gitlab-rake gitlab:db:diagnostics
```

By default, the task reports on every database. To select databases, pass their names:

```shell
sudo gitlab-rake "gitlab:db:diagnostics[main,ci]"
```

To run one check only, use its own task. The tasks accept the same database names:

```shell
sudo gitlab-rake "gitlab:db:diagnostics:autovacuum_settings[main,ci]"
sudo gitlab-rake "gitlab:db:diagnostics:autovacuum_backlog[main,ci]"
sudo gitlab-rake "gitlab:db:diagnostics:planner_statistics[main,ci]"
```

The report prints a summary first, then a section for each check. The **Autovacuum settings**
section lists the findings, the effective settings, the per-table overrides, and the scale factor
risks for each database.

The **Autovacuum backlog** section lists tables whose dead tuples exceed their autovacuum
threshold. It also reports how many autovacuum workers are running. See
[Autovacuum backlog](#autovacuum-backlog).

The **Planner statistics** section lists tables of 10 MiB or more that PostgreSQL has never
analyzed, and partitioned tables whose statistics are older than twice their expected interval.
Statistics are missing after a PostgreSQL major version upgrade before PostgreSQL 18 and after a
restore from a backup, and autovacuum never analyzes a partitioned table. After a restore, the
section reports only tables the GitLab database role owns.
See [Planner statistics findings](#planner-statistics-findings).

The task exits with status `1` when it finds an error, so a monitoring job can use the exit code.

In a terminal, the task shows a menu to open each section when it runs more than one check. When
it runs one check, or when you pipe or redirect the output, the task prints the whole report.

> [!note]
> The Rake task does not show vacuum activity. Vacuum activity is available only on the
> [Database diagnostics page](#database-diagnostics-page).

### Autovacuum findings

The Database diagnostics page and the Rake task use the same checks. Both report the same
findings. The first seven findings each concern one setting and appear in the **Status** column of
the **Effective settings** panel. The last two concern tables and appear as alerts.

| Finding             | Setting                          | Severity | Reported when                                                                                                                                                                                                                                                                                                                                             | Action                                                                                                                                                                                                                  |
|---------------------|----------------------------------|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Disabled            | `autovacuum`                     | Error    | `autovacuum` is `off`. Dead tuples are never reclaimed automatically. This risks bloat and eventually transaction ID wraparound.                                                                                                                                                                                                                          | Turn autovacuum on. See [Settings to avoid](#settings-to-avoid).                                                                                                                                                        |
| Throttling disabled | `autovacuum_vacuum_cost_delay`   | Error    | The cost delay is `0`. Autovacuum then runs at full speed. This can cause write storms and replication lag.                                                                                                                                                                                                                                               | Set a non-zero delay. See [Settings to avoid](#settings-to-avoid).                                                                                                                                                      |
| Low                 | `autovacuum_max_workers`         | Warning  | Fewer than three workers are configured. This can be too few for a large or decomposed database.                                                                                                                                                                                                                                                          | Raise the worker count. See [Cluster-wide settings](#cluster-wide-settings).                                                                                                                                            |
| Low                 | `autovacuum_vacuum_cost_limit`   | Warning  | The effective limit is `200` or less. That limit is likely too low for modern storage. The check uses the value inherited from `vacuum_cost_limit` when the setting is `-1`. Linux package installations ship `-1` by default. The PostgreSQL default for `vacuum_cost_limit` is `200`. This finding therefore appears on a default Linux package installation. | Set the limit explicitly. See [Cluster-wide settings](#cluster-wide-settings).                                                                                                                                          |
| Inherited           | `autovacuum_work_mem`            | Warning  | The setting is `-1`. Each worker inherits `maintenance_work_mem`.                                                                                                                                                                                                                                                                                         | Set it explicitly to bound the memory each worker uses. Linux package installations cannot set this parameter in `gitlab.rb`; tune `maintenance_work_mem` instead. See [Cluster-wide settings](#cluster-wide-settings). |
| Low                 | `maintenance_work_mem` or `autovacuum_work_mem` | Warning  | Each autovacuum worker has less than 64 MB to track dead tuples. A worker can then scan the indexes of a large table more than once. The check uses `autovacuum_work_mem`, or `maintenance_work_mem` when `autovacuum_work_mem` is `-1`, and reports the finding on the setting that supplies the memory. Linux package installations ship `maintenance_work_mem` at 16 MB. This finding therefore appears on a default Linux package installation. 64 MB is the lowest value the check accepts, not a recommended value. | When the finding is on `maintenance_work_mem`: on a Linux package installation, raise `maintenance_work_mem`. On an external PostgreSQL instance, set `autovacuum_work_mem`. When the finding is on `autovacuum_work_mem`, raise that setting. Raising `maintenance_work_mem` has no effect on autovacuum in that case. For recommended values, see [Cluster-wide settings](#cluster-wide-settings). |
| Disabled            | `log_autovacuum_min_duration`    | Warning  | The setting is `-1`. PostgreSQL then logs no autovacuum run, so the logs do not show how often autovacuum runs or how long it takes. Linux package installations ship `-1` by default. This finding therefore appears on a default Linux package installation. | Set it to `0` to log every run, or to a duration to log only the runs that take longer. On a Linux package installation, set `postgresql['log_autovacuum_min_duration']` in `gitlab.rb`. See [Cluster-wide settings](#cluster-wide-settings). |
| Tables disabled     | Per-table `autovacuum_enabled`   | Error    | One or more tables set `autovacuum_enabled = false` in their storage parameters. Their dead tuples are never reclaimed automatically. The **Per-table overrides** panel marks each such table.                                                                                                                                                            | Turn autovacuum back on for each table with `ALTER TABLE <table_name> RESET (autovacuum_enabled);`.                                                                                                                     |
| Scale factor risk   | `autovacuum_vacuum_scale_factor` | Warning  | The cluster-wide scale factor is `0.1` or more, and one of the 20 largest tables is 10 GiB or more with a scale factor in effect of `0.1` or more. Linux package installations ship `0.02`. This finding therefore appears mainly on external PostgreSQL instances that keep the PostgreSQL default of `0.2`.                                             | Lower the cluster-wide scale factor, or set a per-table value on the listed tables. See [Tune large tables individually](#tune-large-tables-individually).                                                              |

The scale factor in effect is the per-table override when set, otherwise the cluster-wide value.
A per-table `autovacuum_vacuum_threshold` does not exempt a table. The check skips tables with
autovacuum disabled.

> [!note]
> The checks report only clear misconfigurations. The checks also use lower thresholds than the
> values in [Recommended autovacuum settings](#recommended-autovacuum-settings). A setting can
> pass the checks and still be too low for your workload. For example, three autovacuum workers
> passes the check, but is low for a host with many vCPUs.

### Autovacuum backlog

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277750) in GitLab 19.7.

The autovacuum backlog check lists the tables that have more dead tuples than the threshold at
which PostgreSQL vacuums them, and warns when a table is far past that threshold. It reports only
tables with more than 10,000 dead tuples. Use it to find the tables that autovacuum does not keep
up with. The worker count in the report helps you find the cause.

#### How the check measures urgency

For each table, the check computes the threshold PostgreSQL itself uses to decide when to vacuum
the table:

```plaintext
autovacuum_vacuum_threshold + autovacuum_vacuum_scale_factor × estimated_number_of_rows
```

The check applies the same rules as PostgreSQL:

- A storage parameter of the table takes precedence over the cluster-wide setting of the same
  name.
- The estimated number of rows is the count that the last vacuum or analyze recorded for the table
  in `pg_class.reltuples`. PostgreSQL takes the count as zero for a table that was never vacuumed
  or analyzed. The threshold of such a table is `autovacuum_vacuum_threshold` alone.
- On PostgreSQL 18 and later, the threshold cannot exceed `autovacuum_vacuum_max_threshold`,
  unless that setting is `-1`.
- Autovacuum vacuums a table when its dead tuples exceed the threshold. A table whose dead tuples
  equal the threshold is not yet due.

A table is due when its dead tuples exceed the threshold. Autovacuum vacuums it on its next pass
when a worker is free, unless autovacuum is disabled for the table.

The urgency of a table is the share of this threshold that its dead tuples have reached. The
report shows the share as a percentage, rounded down. A table at `200%` has twice the dead tuples
that trigger autovacuum.

For analyze, the check compares the number of rows changed after the last analyze with the
analyze threshold in the same way. The check computes the analyze threshold from
`autovacuum_analyze_threshold` and `autovacuum_analyze_scale_factor`.

#### Read the report

Three values precede the table for each database:

- **Statistics reset**: the time PostgreSQL last reset its statistics counters, when it recorded
  one. A reset sets the dead-tuple count of every table to zero.
- **Autovacuum workers running now**: the number of autovacuum workers running when the report
  ran, and the most that can run. The limit is `autovacuum_max_workers`, or on PostgreSQL 18 and
  later the lower of that setting and `autovacuum_worker_slots`. The workers serve every database
  on the same PostgreSQL server, so the value describes the server, not one database.
- **Tables over vacuum threshold**: the number of due tables that the check reports.

The table lists up to 20 of these tables, the most urgent first:

| Column           | Description |
|------------------|-------------|
| Table            | The schema and name of the table. |
| Dead tuples      | The number of dead tuples PostgreSQL estimates for the table. |
| Vacuum threshold | The number of dead tuples the table must exceed before autovacuum vacuums it. |
| Vacuum status    | `due`, with the share of the vacuum threshold that the dead tuples have reached in parentheses, for example `due (249%)`. When the threshold is `0`, the column shows `threshold is 0` in place of the share. |
| Last vacuum      | The time elapsed after the most recent manual or automatic vacuum of the table. The column shows `not recorded` when PostgreSQL has no vacuum time for the table: the table was never vacuumed, or the statistics were reset. |
| Analyze status   | `due` when the rows changed after the last analyze exceed the analyze threshold, otherwise `not due`. The share of the analyze threshold that the changes have reached follows in parentheses. |
| Autovacuum       | `disabled` when the table sets `autovacuum_enabled = false` in its storage parameters, otherwise `enabled`. |

A table that changes at a steady rate is vacuumed soon after it passes its threshold. A table far
past its threshold is one autovacuum does not keep up with, unless a bulk delete or update has
just completed. The **Autovacuum workers running now** value shows where to look next:

- Every worker is running: autovacuum has too little capacity for the workload. See
  [Autovacuum cannot keep up with a table](#autovacuum-cannot-keep-up-with-a-table).
- Workers are free: autovacuum can reach the table but cannot remove its dead tuples, or the table
  has autovacuum disabled. A long-running transaction or a replication slot that falls behind
  prevents the removal of dead tuples that an older snapshot can still see.

#### Autovacuum backlog finding

The check reports one finding. The finding counts every table that meets its condition, not only
the tables the report lists.

| Finding         | Severity | Reported when | Action |
|-----------------|----------|---------------|--------|
| Backlog overdue | Warning  | One or more tables have more than three times as many dead tuples as their vacuum threshold. The report lists these tables first. | After a bulk delete or update, no action is needed: autovacuum clears the backlog when it reaches the table. Otherwise, use the **Autovacuum workers running now** value to find the cause, as described in [Read the report](#read-the-report). |

#### Limits of the check

- A table that is due only for an analyze is not listed.
- The check covers the schemas in the `search_path` of the GitLab database role and the GitLab
  partition schemas.
- The check takes a single reading and does not compare it with earlier reports. It cannot tell
  a table that passed its threshold a moment ago from a table that has been due for a long time.
- The check lists partitions, not partitioned tables. Autovacuum processes each partition as a
  separate table, and a partitioned table has no rows of its own.
- The check does not list the tables in the `pg_toast` schema, where PostgreSQL stores oversized
  column values. PostgreSQL vacuums those tables separately.
- The dead-tuple counts are estimates. PostgreSQL loses them when it recovers from a crash and
  when the database is restored from a backup. After such an event the backlog looks empty until
  the counts build up again.
- The worker count is a single sample, taken when the report runs. The workers can all be busy
  or all be free a moment later.
- The worker count requires a database role that can read the activity of other backends. Grant
  the role membership in `pg_monitor`. Without this membership, the report shows `not available`
  in place of the count.
- The check does not evaluate the threshold PostgreSQL applies to inserts
  (`autovacuum_vacuum_insert_threshold`).

### Planner statistics findings

The [Database diagnostics page](../admin_area.md#planner-statistics-check) and the Rake task
report the same two findings. Both concern tables of 10 MiB or more, measured by heap size
without indexes. The checks cover only the schemas in the `search_path` of the GitLab database
role and the GitLab partition schemas. Tables that other tools create in the same database, such
as the `ash` schema of pg_ash, are not reported.

| Finding            | Severity | Reported when                                                                                                                                                                                                                                                                                                           | Action                                                                                                                                                                                                                                                                                             |
|--------------------|----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Statistics missing | Error    | PostgreSQL has never analyzed a table or a partitioned table, so it has no column statistics to plan queries against it. This is the state after a PostgreSQL major version upgrade before PostgreSQL 18, and after a restore from a backup, where only tables the GitLab database role owns are reported. The check looks at the 100 largest such tables and lists up to 50; when all 100 are 10 MiB or more, the finding says "at least 100". | Run `ANALYZE` on each table in a session with `statement_timeout` set to `0`. `ANALYZE` on a partitioned table covers its partitions as well. When the finding says "at least 100", run `ANALYZE` with no table name to cover the whole database.                                                 |
| Statistics stale   | Warning  | A partitioned table was last analyzed more than twice its expected interval ago. The **Expected interval** column on the page, and the **Interval** column in the Rake task, show that interval: one week, or a shorter interval for tables GitLab analyzes more often. A partitioned table with no interval is not analyzed on a schedule, because an `ANALYZE` of all its partitions takes too long for one transaction. | Run `ANALYZE` on the table in a session with `statement_timeout` set to `0`, and check that the `postgres_dynamic_partitions_manager` cron job runs.                                                                                                   |

### Check dead tuples and freeze age

The Rake task reports tables whose dead tuples exceed their autovacuum threshold. See
[Autovacuum backlog](#autovacuum-backlog).

Neither the Database diagnostics page nor the Rake task reports freeze age. Query the database
for that information instead. On Linux package installations, connect with:

```shell
sudo gitlab-psql
```

To find the freeze age of each table:

```sql
SELECT n.nspname AS schema_name, c.relname AS table_name, age(c.relfrozenxid) AS xid_age
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE c.relkind IN ('r', 'm')
  AND n.nspname NOT IN ('pg_catalog', 'information_schema')
ORDER BY xid_age DESC
LIMIT 20;
```

`xid_age` counts the transactions that ran after PostgreSQL last froze the table. Compare it
against `autovacuum_freeze_max_age`. The **Effective settings** panel reports this value. When a
table passes this value, PostgreSQL starts an anti-wraparound autovacuum on it. A freeze age that
keeps rising means autovacuum cannot freeze rows fast enough. See
[Transaction ID wraparound is approaching](#transaction-id-wraparound-is-approaching).

## Troubleshoot common issues

### Autovacuum cannot keep up with a table

A table accumulates dead tuples faster than autovacuum removes them. The dead-tuple count keeps
rising, the table bloats, and queries against it slow down. This problem has two common causes:

- A high rate of changes. A database migration, or an endpoint that updates rows often, creates
  dead tuples faster than autovacuum clears them.
- A busy table that uses the cluster-wide settings. Large, frequently updated tables often need
  their own autovacuum settings.

To find which tables fall behind, check the vacuum status and the time of the last vacuum of
each table. See [Autovacuum backlog](#autovacuum-backlog). To resolve the problem:

- Set a lower per-table scale factor or threshold. For more information, see
  [Tune large tables individually](#tune-large-tables-individually).
- Raise `autovacuum_vacuum_cost_limit` and `autovacuum_max_workers`. For more information, see
  [Recommended autovacuum settings](#recommended-autovacuum-settings).
- If a migration or application change is the source of the churn, pause or revert it.

### Transaction ID wraparound is approaching

PostgreSQL assigns each transaction an ID (XID). As the oldest unfrozen XID ages, PostgreSQL runs
anti-wraparound autovacuums to freeze old rows. If these vacuums cannot complete, the database
eventually stops accepting writes to protect your data.

To track this risk, monitor the freeze age of each database and table. See
[Monitor autovacuum](#monitor-autovacuum). A rising freeze age means autovacuum is not freezing
rows fast enough.

To resolve it, make sure autovacuum runs and is not blocked. See
[Autovacuum cannot keep up with a table](#autovacuum-cannot-keep-up-with-a-table). If the database
has already stopped accepting writes, follow the recovery steps in
[Database is not accepting commands to avoid wraparound data loss](../troubleshooting/postgresql.md#database-is-not-accepting-commands-to-avoid-wraparound-data-loss).

### Autovacuum uses too many resources

Autovacuum creates I/O traffic that can slow down other queries. PostgreSQL throttles this traffic
with a cost-based delay. The delay is balanced across all running autovacuum workers. The total
I/O impact then stays about the same no matter how many workers run.

To reduce the effect on other queries, raise `autovacuum_vacuum_cost_delay` so workers pause more
often. A higher delay slows down vacuuming. Balance it against the need to keep up with dead
tuples. Never set the delay to `0`. This removes throttling entirely. For more information, see
[Settings to avoid](#settings-to-avoid).
