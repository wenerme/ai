---
date: "2021-09-02T16:00:00+08:00"
aliases:
  - /en-us/upgrade-from-gitea
---

# Upgrade Gitea

## Before upgrading

1. Check the [changelog](https://blog.gitea.com/) for breaking changes.
2. Resolve **Site Administration** configuration warnings to prevent startup failures.
3. Check custom templates against the new release.

## Backup for downgrade

Before every upgrade, stop Gitea and [back up](../administration/backup-and-restore.md) the database, configuration, `APP_DATA_PATH` and external storage.

Gitea migrates the database on first startup before serving requests.
To downgrade after migration, restore the pre-upgrade backup.

| From | To | Result |
| --- | --- | --- |
| 1.27.0 | 1.27.1 | ✅ Patch upgrade |
| 1.27.1 | 1.27.0 | ⚠️ Avoid downgrading |
| 28.0.x | 28.1.y | ✅ Upgrade with database migration |
| 28.1.y | 28.0.x | ❌ Restore the pre-upgrade backup |

## Upgrade with Docker

1. Pull the image with `docker pull`.
2. Stop Gitea and [back it up](#backup-for-downgrade).
3. Start the new container with `docker` or [`docker compose`](with-docker.md#upgrading).

## Upgrade from package

[Stop Gitea and back it up](#backup-for-downgrade). Upgrade with your package manager and start Gitea.

## Upgrade from binary

1. Download the [new binary](from-binary.md) to a temporary directory.
2. Stop Gitea and [back it up](#backup-for-downgrade).
3. Replace the installed binary and start Gitea.

On Linux, automate the upgrade with [`contrib/upgrade.sh`](https://github.com/go-gitea/gitea/blob/main/contrib/upgrade.sh).

## Troubleshoot custom templates

For `50x` errors, missing controls or broken layouts, update or remove incompatible templates.
