# Database migrations API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

Use this API to manage GitLab database migrations.

Prerequisites:

- You must have administrator access to the instance.

## Mark a migration as successful

Marks pending migrations as successfully executed to prevent them from being executed by the `db:migrate` tasks.
Use this API to skip failing migrations after you determine they are safe to skip.

```plaintext
POST /api/v4/admin/migrations/:version/mark
```

| Attribute       | Type           | Required | Description                                                                                                                                                                                      |
|-----------------|----------------|----------|----------------------------------------------------------------------------------|
| `version`       | integer        | yes      | Version timestamp of the migration to be skipped                                 |
| `database`      | string         | no       | The database name for which the migration is skipped. Defaults to `main`.        |

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/admin/migrations/:version/mark"
```

## List pending migrations

Returns a list of all pending (not yet executed) migrations for a specified database.

```plaintext
GET /api/v4/admin/migrations/pending
```

| Attribute       | Type           | Required | Description                                                                      |
|-----------------|----------------|----------|-----------------------------------------------------------------------------------|
| `database`      | string         | no       | The database name to query. Defaults to `main`.                                  |

Example request:

```shell
curl --request GET \
   --header "PRIVATE-TOKEN: <your_access_token>" \
   --url "https://gitlab.example.com/api/v4/admin/migrations/pending?database=main"
```

Example response:

```json
{
  "pending_migrations": [
    {
      "version": 20240101120000,
      "name": "create_users_table",
      "filename": "20240101120000_create_users_table.rb",
      "status": "pending"
    },
    {
      "version": 20240102150000,
      "name": "add_email_to_users",
      "filename": "20240102150000_add_email_to_users.rb",
      "status": "pending"
    }
  ],
  "database": "main",
  "total_pending": 2
}
```

## List pending ClickHouse migrations

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645807) in GitLab 19.7.

Lists the ClickHouse migrations that are not recorded as executed, sorted by version.
The list includes post-deployment migrations.

```plaintext
GET /api/v4/admin/clickhouse/migrations/pending
```

| Attribute  | Type   | Required | Description |
|------------|--------|----------|-------------|
| `database` | string | no       | The ClickHouse database to query. Defaults to `main`. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response attributes:

| Attribute                       | Type    | Description |
|---------------------------------|---------|-------------|
| `database`                      | string  | Name of the ClickHouse database. |
| `pending_migrations`            | array   | Migrations, including post-deployment migrations, that are not recorded as executed, sorted by `version`. |
| `pending_migrations[].filename` | string  | Filename of the migration. |
| `pending_migrations[].name`     | string  | Class name of the migration. |
| `pending_migrations[].version`  | integer | Version of the migration. |
| `total_pending`                 | integer | Number of pending migrations. |

If the ClickHouse database is not configured, returns `404 Not Found`.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/admin/clickhouse/migrations/pending"
```

Example response:

```json
{
  "pending_migrations": [
    {
      "version": 20261203102740,
      "name": "RebuildAgentPlatformSessionsWithTraversalPathV2",
      "filename": "20261203102740_rebuild_agent_platform_sessions_with_traversal_path_v2.rb"
    }
  ],
  "database": "main",
  "total_pending": 1
}
```

## Mark a ClickHouse migration as successful

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645807) in GitLab 19.7.

Marks a pending ClickHouse migration as successfully executed without running it,
so that the `gitlab:clickhouse:migrate` Rake task skips it.
Use this API to skip a failing ClickHouse migration after you determine it is safe to skip.

```plaintext
POST /api/v4/admin/clickhouse/migrations/:version/mark
```

| Attribute  | Type    | Required | Description |
|------------|---------|----------|-------------|
| `version`  | integer | yes      | Version timestamp of the migration to skip. |
| `database` | string  | no       | The ClickHouse database for which the migration is skipped. Defaults to `main`. |

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes).
Otherwise, returns one of these status codes:

- `400 Bad Request`: `version` is not a positive integer, or `database` is not a ClickHouse database.
- `404 Not Found`: the ClickHouse database is not configured, or no migration has the version.
- `409 Conflict`: a ClickHouse migration is running. Try again after it finishes.
- `422 Unprocessable Entity`: the migration is already marked as executed.

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/admin/clickhouse/migrations/20261203102740/mark"
```
