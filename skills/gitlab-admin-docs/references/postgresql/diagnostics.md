# Database diagnostics

Check the health of your PostgreSQL databases with the Database diagnostics page and Rake tasks.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

Database diagnostics report problems in the PostgreSQL databases that GitLab uses, such as missing
planner statistics, pending migrations, and autovacuum settings that can cause bloat. You can run
the checks in two ways:

- In the Admin area, on the  page. Some checks are also on the
   page.
- On the command line, with the `gitlab:db:diagnostics` Rake tasks. GitLab Support might ask you
  to run these tasks and share the output.

Not every check is available in both places. For the checks in each place, see
[Use the database diagnostics page](#use-the-database-diagnostics-page) and
[Run diagnostics with Rake tasks](#run-diagnostics-with-rake-tasks).

## Use the database diagnostics page

Prerequisites:

- You must have administrator access.

To view the page:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .

The  tab shows information for the `main` database only,
except the loose foreign keys backlog check, which reports on each database.
To check other databases, such as `ci`, use the [Rake tasks](#run-diagnostics-with-rake-tasks).
If `pg_ash` is installed, the
 tab shows the
[active session history](../monitoring/performance/_index.md#view-active-session-history)
of the main database.

The following table lists what the  tab shows.
Checks that run when the page loads need no action. To run a check that has a run button,
select the button. Selecting the button schedules a background job, so Sidekiq must be running.
The job reports information from the check to the page.

| Check or panel | Runs | Rake equivalent |
|----------------|------|-----------------|
| [Timeouts](#timeouts-check) | When the page loads | `timeouts` |
| [Planner statistics](#planner-statistics-check) | When the page loads | `planner_statistics` |
| [Pending migrations](#pending-migrations-check) | When the page loads | `pending_migrations` |
| [Batched background migrations](#batched-background-migrations-check) | When the page loads | `batched_background_migrations` |
|  panel | When the page loads | None |
|  panel | When the page loads | `autovacuum_backlog` |
|  panels | When the page loads | `autovacuum_settings` |
| [Collation health](#collation-health-check) | When you select  | None |
| [Loose foreign keys backlog](#loose-foreign-keys-backlog-check) | When you select  | None |

The vacuum activity and autovacuum panels read from the primary database, because autovacuum runs
only there.

### Vacuum activity

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239928) in GitLab 19.2.

The  section contains the
 panel. This panel has one row
for each vacuum running right now. The columns are Table, Type, Running for, Phase, Heap scanned,
Indexes processed, Dead tuples, Index passes, and Delay time. A row can carry these badges:

- : The vacuum is preventing transaction ID
  wraparound. This vacuum does not auto-cancel. Do not terminate it. If you do, the database can
  shut down to protect data.
- : The vacuum has run for more than six hours.
  Large tables can take this long, but a vacuum that never completes can be blocked or starved of
  resources.
- : The vacuum needed more than one index
  pass. The dead-tuple store filled up before the heap scan completed. Raise `maintenance_work_mem`
  or `autovacuum_work_mem`.

The panel requires PostgreSQL 17 or later. On earlier versions, the panel is empty. The Delay time
column requires PostgreSQL 18 or later.

The Type, Running for, and Anti-wraparound fields require a database role that can read the
activity of other backends. Grant the database role that GitLab uses membership in `pg_monitor`.
Without this membership, the progress columns still work, but these fields show `Not available`.

### Autovacuum backlog

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277746) in GitLab 19.8.

The  section also contains the
 panel. This panel shows the result of the
[autovacuum backlog check](#autovacuum-backlog-check): its warning, how many autovacuum workers
are running, and up to 20 of the tables. The
 column shows the dead tuples
of a table against its threshold, for example `250,000 of 200,000 (125%)`.

A row can carry these badges:

- : The table is over its vacuum threshold or its analyze
  threshold.
- : A vacuum of the table is running. The table
  shows  instead when the
  [vacuum activity](#vacuum-activity) panel cannot list the vacuum: on PostgreSQL 16 and earlier,
  and for a vacuum that another database role runs, such as an autovacuum, when the database role
  that GitLab uses is not a member of `pg_monitor`.
- : The table sets
  `autovacuum_enabled = false` in its storage parameters.

### Autovacuum configuration

- Autovacuum settings and findings [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/242428) in GitLab 19.4.
- Per-table overrides and scale factor risk [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/245561) in GitLab 19.5.
- Low autovacuum memory and disabled autovacuum logging findings [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273896) in GitLab 19.7.

The  section contains these panels:

- : The autovacuum settings the database
  actually uses, read from `pg_settings`. A  column marks each misconfiguration the
  checks find. When `autovacuum_vacuum_cost_limit` is `-1`, the panel also shows the effective
  limit it inherits from `vacuum_cost_limit`.
- : Tables that set an autovacuum
  parameter in their storage parameters. The panel shows the size, estimated row count, and
  overrides of each table. A table that disables autovacuum carries an
   badge. The panel lists up to 50 tables,
  with the tables that disable autovacuum first. The panel is hidden when no table has overrides.
- : Large tables where the scale factor in effect is still high. The panel is
  hidden when the check finds no such table.

Some findings concern a table, not a single setting. These findings appear as alerts above the
panels. For the conditions behind each finding, see
[Autovacuum findings](vacuum.md#autovacuum-findings).

## Run diagnostics with Rake tasks

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251254) in GitLab 19.4.
- Tasks for a single check [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251735) in GitLab 19.4.
- Menu removed for a single check [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257133) in GitLab 19.5.
- Planner statistics check [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/265314) in GitLab 19.6.
- Tables restored from a backup [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/636988) to the planner statistics check in GitLab 19.7.
- Tables outside the GitLab schemas [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274702) from the planner statistics check in GitLab 19.7.

Use the Rake tasks when you have no access to the UI, when you want the report from a script, or
when GitLab Support asks for a report.

For Linux package installations, run all checks:

```shell
sudo gitlab-rake gitlab:db:diagnostics
```

By default, the task reports on each database once. A database that shares its connection with
another database, such as `ci` when it uses the `main` database, is not reported separately.
To select databases, pass their names:

```shell
sudo gitlab-rake "gitlab:db:diagnostics[main,ci]"
```

To run one check only, use its own task. The tasks accept the same database names:

```shell
sudo gitlab-rake "gitlab:db:diagnostics:autovacuum_backlog[main,ci]"
```

To save the report to a file, for example to share it with GitLab Support, redirect the output:

```shell
sudo gitlab-rake gitlab:db:diagnostics > db_diagnostics.txt
```

For other installation types, see [Rake tasks](../raketasks/_index.md).

The following tasks are available:

| Task | Checks | UI equivalent |
|------|--------|---------------|
| `gitlab:db:diagnostics` | Every check listed in the rows that follow. | None |
| `gitlab:db:diagnostics:search_path` | [Search path](#search-path-check) |  page |
| `gitlab:db:diagnostics:timeouts` | [Timeouts](#timeouts-check) |  page |
| `gitlab:db:diagnostics:autovacuum_settings` | [Autovacuum settings](#autovacuum-settings-check) |  page |
| `gitlab:db:diagnostics:autovacuum_backlog` | [Autovacuum backlog](#autovacuum-backlog-check) |  page |
| `gitlab:db:diagnostics:planner_statistics` | [Planner statistics](#planner-statistics-check) |  page |
| `gitlab:db:diagnostics:pending_migrations` | [Pending migrations](#pending-migrations-check) |  page |
| `gitlab:db:diagnostics:batched_background_migrations` | [Batched background migrations](#batched-background-migrations-check) |  page |
| `gitlab:db:diagnostics:unvalidated_constraints` | [Unvalidated constraints](#unvalidated-constraints-check) | None |

No Rake task in this table runs the collation health check, the schema health check, or the
loose foreign keys backlog check. The Rake task for collation is
[`gitlab:db:collation_checker`](../raketasks/maintenance.md#detect-postgresql-collation-version-mismatches).
The Rake task for the schema health check is `gitlab:db:validate_schema`.

The report prints a summary first, then a section for each check.

The task exits with status `1` when it finds an error, so a monitoring job can use the exit code.
Otherwise, the task exits with status `0`.
A check that cannot run, for example because the database is unreachable, also counts as an
error. Unlike `gitlab:db:validate_schema`, the tasks have no separate exit status for this case.

In a terminal, the task shows a menu to open each section when it runs more than one check. When
it runs one check, or when you pipe or redirect the output, the task prints the whole report.

> [!note]
> The Rake tasks do not show vacuum activity. Vacuum activity is available only on the
> [database diagnostics page](#vacuum-activity).

## Check reference

### Collation health check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/555916) in GitLab 18.3.

The collation health check attempts to detect PostgreSQL issues that
result in corrupted indexes. This commonly happens if the previous
operating system running PostgreSQL used a version of `glibc` earlier than
version 2.28. For more information, see the documentation about
[upgrading operating systems for PostgreSQL](upgrading_os.md).

Any issues are listed in a  section. If you have issues, you can
[repair corrupted indexes](../raketasks/maintenance.md#repair-corrupted-database-indexes).

The collation health check also attempts to flag duplicates on commonly-affected tables:

- `ci_refs`
- `ci_resource_groups`
- `environments`
- `merge_request_diff_commit_users`
- `sbom_components`
- `tags`
- `topics`

For more information, see [issue 505982](https://gitlab.com/gitlab-org/gitlab/-/issues/505982).

The page lists the identical information shown by the `gitlab:db:collation_checker` Rake task.

### Planner statistics check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266548) in GitLab 19.6.

The planner statistics check runs when the page loads. For the `main` database, the
 section lists large tables with no
planner statistics on record, and large partitioned tables. Each row shows the heap size, the
estimated row count, the time since the last `ANALYZE`, the interval GitLab expects between
`ANALYZE` runs on a partitioned table, and a status. A table with a finding is marked
 or ,
and a healthy table . A table has no statistics after
a PostgreSQL major version upgrade before PostgreSQL 18 or after a restore from a backup, and
autovacuum never analyzes a partitioned table.

The **Planner statistics** section of the Rake task lists tables of 10 MiB or more that
PostgreSQL has never analyzed, and partitioned tables whose statistics are older than twice their
expected interval. After a restore, the section reports only tables the GitLab database role owns.

For the conditions behind each finding and how to fix them, see
[Planner statistics findings](vacuum.md#planner-statistics-findings).

### Pending migrations check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/634029) in GitLab 19.7.

The pending migrations check runs when the page loads. For the `main` database, the
 section lists the migrations that
have not run, with the version, the name, and the type of each migration. Use the check to
confirm that an upgrade is complete when you cannot run `gitlab-rake db:migrate:status` on
the host.

The check reports the two types of migration separately:

- A regular migration that has not run is an error. The database schema is behind the code
  that GitLab runs, which can cause errors. To fix the error, run the database migrations.
- A post-deployment migration that has not run is a warning. The warning is expected for a
  short time after an upgrade, for example during a
  [zero-downtime upgrade](../../update/zero_downtime.md). The upgrade is not complete until
  all post-deployment migrations have run. Until then,
  [batched background migrations](../../update/background_migrations.md) that those migrations
  queue are not listed on the background migrations page.

The check also reports what prevents a complete answer:

- A file in a migration directory that is not named like a migration is an error. Database
  migrations cannot run until you rename or remove the file.
- A process that has no post-deployment migration directory, for example because
  `SKIP_POST_DEPLOYMENT_MIGRATIONS` is set, gets a warning that post-deployment migrations
  were not checked.

### Batched background migrations check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/645803) in GitLab 19.8.
- [Added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/282658) to the database diagnostics page in GitLab 19.8.

The batched background migrations check runs when the page loads. For the `main` database, the
 section lists the batched
background migrations that failed or are not finished, with the ID, the job class, the table,
the column, and the status of each migration. The Rake task reports each database.

An upgrade can fail when a later migration finalizes a batched background migration that failed
or never finished. Use the check to find these migrations before you upgrade.

The check reports:

- A failed batched background migration is an error. To fix the error, see the failed migration on the
   >  page of the Admin area,
  and fix it before the next upgrade.
- A paused, active, or finalizing batched background migration is a warning. Wait for an active
  migration to finish. A paused migration does not finish on its own, so resume it from the
  same page before the next upgrade. A finalizing migration that stays in that state while no
  upgrade is running was interrupted. Run it again with the
  `gitlab:background_migrations:execute[<database>_<id>]` Rake task. The `ID` column on the page
  and in the console output shows this value.
- A database that should hold the `batched_background_migrations` table but does not gets a warning that
  batched background migrations were not checked. Databases that never hold the table, such as Geo and
  embedding, report nothing.

The check lists the first 50 migrations, with failed migrations first. The findings count every
failed and unfinished migration. For how to inspect and fix them, see
[batched background migrations](../../update/background_migrations.md).

### Unvalidated constraints check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/646316) in GitLab 19.8.

GitLab often adds a `CHECK` constraint in two steps. One release adds the constraint as
`NOT VALID`, and a later release validates it. If rows that already exist break the
constraint, the migration that validates it fails and the upgrade stops.

The unvalidated constraints check reports, for each database, the `NOT VALID` `CHECK`
constraints that have at least one row that breaks them. It also reports the constraints
it could not check, because it ran out of time or the database user cannot read the table.
The state of those constraints is unknown. Correct or remove the rows that break a
constraint before the next upgrade.

To find the rows that break a constraint, use the table and the definition from the report:

```sql
SELECT * FROM <table> WHERE NOT (<definition>);
```

If the query fails with an error, a row makes the expression of the constraint fail.
The check reports that constraint as violated, because the validation fails on the same row.

If a constraint is reported as not checked every time you run the check, its table is too
large to read in the time the check allows, or the database user cannot read it. Run the same
query for that constraint yourself, in a session with `statement_timeout` set to `0`, because
the query can take several minutes on a large table.
If the query returns no rows, the constraint is safe to validate.

Both findings are warnings, so they do not change the exit status of the task.
Some `NOT VALID` constraints are years old and are never validated, so the report does not
show which constraint the next upgrade validates.

The check runs only in the Rake task. It does not run on the database diagnostics page, because it
reads the tables. A large instance can take up to two minutes for each database.

The check reports a problem only after the `NOT VALID` constraint exists. It cannot report a
constraint that one upgrade both adds and validates.

### Loose foreign keys backlog check

- [Moved](https://gitlab.com/gitlab-org/gitlab/-/work_items/634440) to the database pre-upgrade checks page in GitLab 19.6.
- [Moved back](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277696) to the database diagnostics page in GitLab 19.7.

The loose foreign keys backlog check finds a backlog of loose foreign key cleanup, which can break
migrations that expect the cleanup to be complete. The check warns when the record that cleanup
processes next for a table is more than a day old. The check does not read the age of records that
cleanup rescheduled, which the  column counts, so a
rescheduled record can be older than the age shown.

To run the check, select  in the
 section. The check runs
only on the page.

### Timeouts check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/252148) in GitLab 19.5.
- `transaction_timeout` [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256057) in GitLab 19.6.

The timeouts check reports the PostgreSQL timeout settings that apply to GitLab and to other
database sessions. On the page, the check runs when the page loads. In the Rake task output, the
**Timeouts** section lists the findings first, then the following tables:

- **Effective settings**: One row for each setting, with the columns `SETTING`, `SESSION`,
  `CLUSTER DEFAULT`, and `SOURCE`. The settings are `statement_timeout`, `lock_timeout`,
  `idle_in_transaction_session_timeout`, and `transaction_timeout`. PostgreSQL added
  `transaction_timeout` in version 17, so the row is absent on earlier versions.
  - `SESSION` is the value on the connection GitLab uses. GitLab sets this value from the
    `variables` block in `database.yml`.
  - `CLUSTER DEFAULT` is the value any other session gets. It comes from `postgresql.conf` and
    from any `ALTER DATABASE` or `ALTER ROLE` default.
  - `SOURCE` is where PostgreSQL read the value. The column adds the file and line in parentheses
    when PostgreSQL records them.

  A value of `0` in the `SESSION` or `CLUSTER DEFAULT` column shows as `unlimited`.
- **Role and database defaults**: The table is present only when a role or a database sets its own
  timeout. The columns are `ROLE`, `DATABASE`, `SETTING`, and `VALUE`. When an entry applies to every
  role or every database, the column shows `(all)`.

The check judges only `statement_timeout`. The other settings are for context. It reports these
findings:

| Severity | Reported when | Action |
|----------|---------------|--------|
| Error    | `statement_timeout` is `0` on the connection GitLab uses. A query can then run with no limit, which can use up the connection pool and stop GitLab. | Set `statement_timeout` to 60,000 ms or less. |
| Warning  | `statement_timeout` on the connection GitLab uses is more than 60,000 ms. | Lower `statement_timeout` to 60,000 ms or less. |
| Warning  | The cluster default for `statement_timeout` is `0`, GitLab sets its own value, and no `ALTER DATABASE` or `ALTER ROLE` entry sets `statement_timeout`. Any other session, such as `psql` or a backup, can run a query with no limit. | Set `statement_timeout` in `postgresql.conf`, or with `ALTER DATABASE` or `ALTER ROLE`. |

For the settings that external PostgreSQL instances require, see
[Required settings for external instances](tune.md#required-settings-for-external-instances).

### Autovacuum settings check

The autovacuum settings check reports the findings, the effective settings, the per-table
overrides, and the scale factor risks. On the page, these are the
[autovacuum configuration](#autovacuum-configuration) panels, for the `main` database. The Rake
task reports each database.

### Autovacuum backlog check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277750) in GitLab 19.7.

The autovacuum backlog check lists tables whose dead tuples exceed their autovacuum threshold. It
also reports how many autovacuum workers are running. On the page, this is the
[autovacuum backlog](#autovacuum-backlog) panel, for the `main` database. The Rake task reports
each database.

To report the number of running workers, the database role that GitLab uses must be a member of
`pg_monitor`.

For how the check measures urgency and how to read the report, see
[Autovacuum backlog](vacuum.md#autovacuum-backlog).

## Pre-upgrade checks

The  page flags database problems that can cause an
upgrade to fail. The page has the search path check and the schema health check. For the upgrade
steps that use these checks, see [plan your upgrade](../../update/plan_your_upgrade.md).

Prerequisites:

- You must have administrator access.

To view the page:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .

### Schema health check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/199796) in GitLab 18.3 with missing indexes, tables, foreign keys, and sequences checks.
- Wrong sequence owners check [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/197521) in GitLab 18.4.
- [Moved](https://gitlab.com/gitlab-org/gitlab/-/work_items/634440) from the database diagnostics page to the database pre-upgrade checks page in GitLab 19.6.

The schema health check compares the state of the `main` database against the
[target schema](https://gitlab.com/groups/gitlab-org/-/work_items/3928) and lists detected
discrepancies. No automated schema repair tool is available.

To run the check, on the  page, select
. To run the same checks on the command line, use
[`gitlab:db:validate_schema`](../raketasks/maintenance.md#validate-the-database-schema).

If you notice any false positives or have any questions about the results of the check, see the
[feedback issue](https://gitlab.com/gitlab-org/gitlab/-/issues/567561).

### Search path check

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239913) in GitLab 19.2.
- Check for GitLab objects outside the search path [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/249289) in GitLab 19.3.
- [Moved](https://gitlab.com/gitlab-org/gitlab/-/work_items/634440) from the database diagnostics page to the database pre-upgrade checks page in GitLab 19.6.

The search path check runs when the  page loads.
On the page, the check covers the `main` database. The
 section shows the current user, the PostgreSQL
`search_path`, and the schemas in the database.

GitLab uses three schemas:

- One main schema that GitLab accesses through the search path. This schema is usually `public`,
  but can have a different name.
- `gitlab_partitions_dynamic` and `gitlab_partitions_static`, which contain partitions. GitLab
  references these schemas by their full name, so they must not be in the search path.

PostgreSQL resolves an unqualified name against the first schema in the search path that contains
it. If more than one schema in the search path contains GitLab objects, GitLab can read or change
the wrong object.

The check reports these findings:

| Severity | Finding | Description |
|----------|---------|-------------|
| Error    | More than one schema in the search path contains GitLab objects. | Only the main schema in the search path can contain GitLab objects. Fix this problem before you upgrade GitLab. |
| Warning  | The search path contains a GitLab partition schema. | Remove `gitlab_partitions_dynamic` and `gitlab_partitions_static` from the search path. |
| Warning  | More than one schema in the search path contains objects. | This can be intentional, for example for an extension or database administration tools. Unqualified names resolve against the first schema that matches. |
| Warning  | Schemas outside the search path contain GitLab objects. | GitLab does not use these objects. They can remain from a restore or from an earlier misconfiguration. |

## Related topics

- [Tune PostgreSQL autovacuum](vacuum.md)
- [Rake tasks for general maintenance](../raketasks/maintenance.md)
