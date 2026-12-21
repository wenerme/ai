---
date: "2017-01-01T16:00:00+02:00"
aliases:
  - /en-us/backup-and-restore
---

# Backup and Restore

**Keep Gitea stopped during backups and restores.**

## Back up Gitea

If you disabled attachments, add `--skip-attachment-data` to `gitea dump`.

For [binary installations](../installation/from-binary.md), switch to the service account (`su git`). Run the dump in a writable directory.

```sh
GITEA_WORK_DIR=/var/lib/gitea /usr/local/bin/gitea dump -c /etc/gitea/app.ini
```

### Back up with Docker

1. In the Compose directory, create `backup/` writable by `RUN_USER` (default `git`, UID and GID 1000).
2. Stop the Gitea service (`server` here) and run the dump. For the rootless image, omit `su-exec git`.

   ```sh
   docker compose stop server
   docker compose run --rm -v "$PWD/backup:/backup" -w /backup server su-exec git gitea dump
   ```

### Archive contents

`gitea dump` writes `gitea-dump-<timestamp>.zip` to the current directory. Use `--file` to change the destination.

| Path | Contents |
| --- | --- |
| `app.ini` | Gitea configuration |
| `custom/` | Custom files outside `data/` |
| `data/` | `APP_DATA_PATH` contents except file sessions |
| `data/attachments/`, `data/lfs/`, `data/packages/` | Local or S3/MinIO objects for enabled features |
| `repos/` | Git repositories |
| `gitea-db.sql` | SQL dump |
| `log/` | Logs |

Use `--skip-lfs-data` or `--skip-package-data` to omit objects. `--skip-repository` also skips LFS.
Back up data for disabled features, skipped files and other bucket contents separately.
For the standard Docker image, also back up and restore `/data/ssh`.

### Back up the database

For MySQL or PostgreSQL, also create a native dump. The archived SQL can fail to import.

- MySQL `mysqldump -u "$USER" -p "$DATABASE" > gitea-native.sql`
- PostgreSQL `pg_dump -U "$USER" "$DATABASE" > gitea-native.sql`

Restart Gitea after all backups finish (`docker compose up -d server` for Docker).

## Restore Gitea

1. Stop Gitea (`docker compose stop server` for Docker).
2. Set aside the old data. Use an empty database and clean directories or volumes.
3. In the backup directory, run `unzip gitea-dump-1610949662.zip -d restore`.
4. Restore the [database](#database), then follow the [binary](#binary-installation) or [Docker](#docker) steps.

When migrating, move `app.ini`, custom files and SQLite to their new locations. Update paths before regenerating hooks.
Restore attachments, LFS objects and packages to their configured paths or original bucket prefixes.

### Database

In the backup directory, import `gitea-native.sql` or use `restore/gitea-db.sql` if you only have the ZIP.

- MySQL `mysql --default-character-set=utf8mb4 -u "$USER" -p "$DATABASE" < gitea-native.sql`
- PostgreSQL `psql -U "$USER" -d "$DATABASE" < gitea-native.sql`

For SQLite, skip the import if the archive includes the file at `[database] PATH`. Otherwise, run `sqlite3 /path/to/gitea.db < restore/gitea-db.sql` on an empty database.

### Binary installation

1. Restore the files as root.

   ```sh
   cd restore
   cp app.ini /etc/gitea/app.ini
   cp -a data/. /var/lib/gitea/data/
   cp -a repos/. /var/lib/gitea/data/gitea-repositories/
   if [ -d custom ]; then cp -a custom/. /var/lib/gitea/custom/; fi
   chown root:git /etc/gitea/app.ini
   chmod 640 /etc/gitea/app.ini
   chown -R git:git /var/lib/gitea
   ```

2. As `git`, run `export GITEA_WORK_DIR=/var/lib/gitea`.
   - If paths or the installation method changed, run `gitea admin regenerate hooks -c /etc/gitea/app.ini`.
   - If Gitea manages OpenSSH's `authorized_keys`, run `gitea admin regenerate keys -c /etc/gitea/app.ini`.
3. Run `service gitea start` as root.

For diagnostics, run `gitea doctor check -c /etc/gitea/app.ini` as `git`. Add `--fix` to apply repairs.

### Docker

1. From the Compose directory, open a shell with the backup mounted.

   ```sh
   docker compose run --rm -v "$PWD/backup/restore:/tmp/restore:ro" -w /tmp/restore server bash
   ```

2. Restore the files for your image.

   **Standard image**

   ```sh
   cp -a data/. /data/gitea/
   if [ -d data/lfs ]; then mv /data/gitea/lfs /data/git/; fi
   mkdir -p /data/git/repositories
   cp -a repos/. /data/git/repositories/
   chown -R git:git /data/gitea /data/git
   su-exec git gitea admin regenerate hooks
   su-exec git gitea admin regenerate keys
   ```

   **Rootless image**

   ```sh
   cp app.ini /etc/gitea/app.ini
   cp -a data/. /var/lib/gitea/
   mkdir -p /var/lib/gitea/git/repositories /var/lib/gitea/data
   if [ -d data/lfs ]; then mv /var/lib/gitea/lfs /var/lib/gitea/git/; fi
   if [ -d data/attachments ]; then mv /var/lib/gitea/attachments /var/lib/gitea/data/; fi
   cp -a repos/. /var/lib/gitea/git/repositories/
   gitea admin regenerate hooks
   ```

3. Run `exit`, then `docker compose up -d server` on the host.

## Convert database types

**Stop Gitea and back up the original database first.**

1. Run `gitea doctor check --all --fix`, then `gitea doctor recreate-table`.
2. For PostgreSQL, run `gitea dump --database postgres` and extract `gitea-db.sql` from the ZIP.
3. Create the PostgreSQL user and database, then run `psql -h localhost -U gitea -d gitea`.
4. Import the SQL file. With `synchronous_commit` off, a crash can cause data loss.

   ```sql
   SET synchronous_commit TO off;
   \set ON_ERROR_STOP on
   \i gitea-db.sql
   ```

5. After a successful import, configure Gitea to use PostgreSQL and start it.
