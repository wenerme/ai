---
date: "2026-09-12T00:00:00+00:00"
aliases:
  - /en-us/audit-logging
---

# Audit Logging

Audit logging is off by default. See [Logging Configuration](logging-config.md) for application and request logs.

## Enable recording

1. Set these [audit options](config-cheat-sheet.md#audit-audit) in `app.ini`.

   ```ini
   [audit]
   RECORD_OUTPUT = database
   RETENTION_DAYS = 30
   ```

   For Docker, set `GITEA__audit__RECORD_OUTPUT=database` and `GITEA__audit__RETENTION_DAYS=30`.
2. Restart Gitea.

An invalid `RECORD_OUTPUT` disables recording.

## View events

| Audience | Location | Events shown |
| --- | --- | --- |
| Site administrators | Site administration → Monitoring → Audit Log | All |
| Signed-in users | User settings → Audit Log | Their account |
| Organization owners | Organization settings → Audit Log | That organization |
| Repository administrators | Repository settings → Audit Log | That repository |

Sort by time or filter by username, action or origin.

Site administrators can select **Export JSONL** to download filtered events.

## Event fields

| Field | Meaning |
| --- | --- |
| `action` | Event type, such as `repository:archive` |
| `actor` | User or [system actor](#actors-and-origins) |
| `impersonator` | Administrator acting as the user |
| `actor_credential` | Credential type and ID, such as `access-token:<id>` |
| `scope` | Affected `user`, `organization`, `repository` or `system` |
| `origin` | `ui`, `api`, `cli` or `system` |
| `message` | Description of the change |
| `metadata` | JSON details |
| `ip_address` | IP address, if available |
| `time` | Event timestamp |

```json
{"action":"repository:archive","actor":{"type":"user","id":1,"name":"alice"},"scope":{"type":"repository","id":42,"name":"org/repo"},"message":"Archived repository org/repo.","time":"2026-09-12T11:00:00Z","ip_address":"203.0.113.10","origin":"ui"}
```

## Actors and origins

| System actor | Activity |
| --- | --- |
| `gitea:cli` | `gitea admin` commands, `system:startup` and `system:shutdown` |
| `gitea:auth-source` | Authentication source syncs and account changes at sign-in |
| `gitea-actions` | Gitea Actions tasks |
| `gitea:deploy-key` | Pushes with a deploy key |
| `(Cron)` | Scheduled tasks |
| `Unknown` | No identifiable actor |

`gitea:cli` events use origin `cli`. Background tasks use `system`.

## What is recorded

| Area | Events |
| --- | --- |
| Users and organizations | Creation, deletion, name, visibility, OAuth2 applications, managed SSH keys, secrets, variables, webhooks, Actions runners and groups, package version deletion |
| User accounts | Type, admin status, restrictions, activation, login prohibition, email addresses and impersonation |
| User authentication | Password changes and reset requests, authentication source, 2FA changes and failures, WebAuthn, external logins, access tokens, OAuth2 grants, SSH, GPG and principal keys |
| Organizations | Member removal, teams and whether repository admins can manage team access |
| Repositories | Creation, forks, archiving, deletion, renaming, visibility, transfers, mirrors, default branch, webhooks, secrets, variables, Actions runners, release, tag and wiki deletion |
| Repository access | Signature verification settings, collaborators, team access, branch and tag protection, deploy keys |
| Issues and pull requests | Creation, deletion, comments, merges, review deletion and dismissal |
| Projects, project workflows and wiki pages | Creation, updates and deletion |
| Actions | Workflow activation, deactivation and dispatch |
| System | Startup, shutdown, instance-wide webhooks, authentication sources, OAuth2 applications, Actions runners and groups, variables and site administration settings |

## What is not recorded

- Browsing, clones, fetches and API GET requests
- Sign-ins, except failed 2FA. See the [access log](logging-config.md#access-logger) and [Fail2ban Setup](fail2ban-setup.md).
- Edits to issues and pull requests
- Token and secret values

## Retention

By default, cleanup runs daily (`SCHEDULE = @every 24h`) and deletes events older than 30 days.
Set `RETENTION_DAYS = 0` to keep events indefinitely. Disabling recording stops cleanup.
