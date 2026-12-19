---
date: "2026-12-11T00:00:00+00:00"
aliases:
  - /migration
---

# Migration

Gitea can import repositories from other Git hosting services, with their wiki, issues, pull requests, releases and more where the source provides them.

## Ways to migrate

| Method | Use it for |
| --- | --- |
| Built-in migration | One repository at a time: `+` > **New Migration** in the web UI, or `POST /api/v1/repos/migrate`. |
| [Pull mirror](./repo-mirror.md) | Keeping a copy in sync with the source until you switch over. A mirror copies Git data, wiki and LFS objects only. |
| [Gitea Importer](#bulk-migration-with-gitea-importer) | Many repositories or whole organizations, with a resumable plan. |

## Supported sources

Items a source does not support are skipped.

| Source | Git | LFS | Wiki | Issues | Labels | Milestones | Pull requests | Reviews | Comments | Releases | Reactions |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| GitHub | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| GitLab | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓¹ | ✓ | ✓ | ✓ |
| Gitea | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Forgejo | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Gogs | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | | | ✓ | | |
| OneDev | ✓ | ✓ | | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | | |
| GitBucket | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | | ✓ | ✓ | |
| Codebase | ✓ | ✓ | | ✓ | ✓ | ✓ | ✓ | | ✓ | | |
| AWS CodeCommit | ✓ | | | | | | ✓ | | ✓² | | |
| Bitbucket Cloud | ✓ | ✓ | | | | | ✓ | ✓ | ✓² | | |
| Bitbucket Server / Data Center | ✓ | ✓ | | | | | ✓ | ✓ | ✓² | | |
| Git (any host) | ✓ | ✓ | | | | | | | | | |

¹ Approvals only.
² Pull request comments only.

Not migrated from any source: users, teams, permissions, CI history, webhooks, deploy keys and branch protection. Workflow files come with the Git data, and Gitea Actions runs `.github/workflows` when there is no `.gitea/workflows`.

Both Bitbucket variants are under **Bitbucket** in the web UI. Bitbucket Cloud URLs must point to `bitbucket.org`.

## Migrating a repository

### Web UI

1. Click `+` in the top bar, choose **New Migration** and pick the source.
2. Enter the repository URL and the credentials. Issues, pull requests and the other metadata need credentials.
3. Select the items to migrate, the owner and the repository name, and click **Migrate Repository**.

The migration runs in the background, with its progress on the repository page. A failed migration can be retried there, and its error is logged under **Site Administration** > **System Notices**.

### API

```shell
curl -X POST "https://gitea.example.com/api/v1/repos/migrate" \
  -H "Authorization: token $GITEA_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "clone_addr": "https://github.com/example/project",
    "service": "github",
    "auth_token": "'"$GITHUB_TOKEN"'",
    "repo_owner": "example",
    "repo_name": "project",
    "wiki": true, "labels": true, "milestones": true,
    "issues": true, "pull_requests": true, "releases": true,
    "lfs": true
  }'
```

`service` is one of `git`, `github`, `gitea`, `gitlab`, `gogs`, `onedev`, `gitbucket`, `codebase`, `codecommit`, `bitbucketserver`, `forgejo` and `bitbucket` (Bitbucket Cloud). The request returns once the migration is finished, so allow a long HTTP timeout. Comments are copied with `issues` or `pull_requests`. With `"mirror": true`, only Git data, wiki and LFS are copied. See the [API reference](https://docs.gitea.com/api/next/operations/repo-migrate/) for all fields.

Site administrators can migrate into any user or organization, other users only into their own account or organizations they own.

### Credentials

| Source | Credentials |
| --- | --- |
| GitHub | Personal access token. Comma-separated tokens of several accounts combine their rate limits. |
| GitLab | Personal, group or project access token with `read_api` and `read_repository`. |
| Gitea, Forgejo | Access token with `read:repository` and `read:issue`. |
| Gogs | Access token. |
| Bitbucket Cloud | Atlassian API token, or a repository, project or workspace access token, with read access to repositories and pull requests. Required for private repositories and pull requests. |
| Bitbucket Server / Data Center | User name and password, or an HTTP access token. |
| Codebase | `<account>/<user name>` as user name and the API key as password. |
| OneDev, GitBucket, Git | User name and password. |
| AWS CodeCommit | AWS access key ID and secret access key, plus HTTPS Git credentials. See [AWS CodeCommit](#aws-codecommit). |

Revoke the credentials on the source once the migration is complete, unless a pull mirror still uses them.

### Settings

| Setting | Description |
| --- | --- |
| `[repository] DISABLE_MIGRATIONS` | Turns migrations off. |
| `[repository] FORCE_PRIVATE` | Makes every migrated repository private. |
| `[server] LFS_START_SERVER` | Must be `true` to copy LFS objects. |
| `[migrations] EGRESS_MODE` | `lax` (default) allows public hosts, `strict` only hosts in `ALLOWED_HOST_LIST`. |
| `[migrations] ALLOWED_HOST_LIST`, `BLOCKED_HOST_LIST` | Hosts migrations and mirrors may or may never call: host names, `*.example.com`, CIDRs and the built-ins `private` and `loopback`, each with an optional port. Non-public addresses need a CIDR or built-in entry. |
| `[migrations] SKIP_TLS_VERIFY` | Skips TLS verification, for a source with a self-signed certificate. |
| `[migrations] MAX_ATTEMPTS`, `RETRY_BACKOFF` | Attempts per source API call (default `3`) and seconds between them (default `3`). |
| `[git.timeout] MIGRATE` | Timeout of the Git clone in seconds (default `600`). Raise it for large repositories. |

To migrate from a server on your internal network:

```ini
[migrations]
ALLOWED_HOST_LIST = 10.0.0.0/8
```

`ALLOWED_DOMAINS`, `BLOCKED_DOMAINS` and `ALLOW_LOCALNETWORKS` are deprecated since 28.0 and only read when the new keys are not set. See the [configuration cheat sheet](../../administration/config-cheat-sheet.md#migrations-migrations) for details.

## Bulk migration with Gitea Importer

[Gitea Importer](https://gitea.com/gitea/importer) is the recommended tool for migrating many repositories or whole organizations. It creates missing owners on the target and runs Gitea's built-in migration for each repository. Creating users needs an admin token on the target.

- **Two phases**: `scan` writes a migration plan, `run` executes a plan, or scans and runs in one step.
- **Resumable**: the plan file tracks every repository. `--resume` retries only what did not finish, `--ignore-errors` keeps going past failures, and repositories that already exist on the target are skipped.
- **Sources**: GitHub, GitLab, Gitea, Forgejo, GitBucket, Gogs, OneDev, Bitbucket Cloud, Bitbucket Server and local directories of Git repositories.
- **Scopes**: repositories (`--source-repos`), users or organizations (`--source-owners`), or the whole source (`--instance`, coverage depends on the source).
- **Users and organizations**: `--sync-profiles owners` or `all` copies profiles, `--sync-avatars` avatars. `--auth-source-id <id>` assigns created users to an existing authentication source, whose ID is in its admin URL (`/-/admin/auths/<id>`).
- **Archived repositories** are archived again on the target, unless `--exclude-archived` is given.
- **Projects** (boards) are copied between Gitea instances with `--projects`.

Local directories are pushed with Git. Other sources use the target's built-in migrator, and Gitea 28 migrates Bitbucket and Forgejo sources as plain Git.

Download a release from the [repository](https://gitea.com/gitea/importer/releases) or use the `gitea/importer` Docker image. Tokens are passed as `env://VAR` (recommended), `pat://TOKEN` or `basic://USER:PASSWORD`.

Write a plan for some repositories without migrating them:

```shell
importer scan \
    --source-type github \
    --source-url https://github.com \
    --source-auth env://GH_TOKEN \
    --source-repos example1/repo1,example2/repo2 \
    --plan plan.json
```

Migrate organizations:

```shell
importer run \
    --source-type github \
    --source-url https://github.com \
    --source-auth env://GH_TOKEN \
    --source-owners example1,example2 \
    --target-type gitea \
    --target-url https://gitea.example.com \
    --target-auth env://GITEA_TOKEN \
    --target-owners example1,example2
```

Save the plan, keep going on errors, then retry what failed:

```shell
importer run --plan plan.json --ignore-errors ...   # first run, keeps going on errors
importer run --plan plan.json --resume ...          # retry only what did not finish
```

The plan holds no tokens, so pass the same options again when resuming. See the [README](https://gitea.com/gitea/importer) for all options.

## Attributing migrated content to users

A migration creates no users. Issues, pull requests, comments, reviews, reactions and releases by a source account with no linked Gitea user are created under the migrating user and show the original author's name.

A Gitea user is linked to a source account through an [OAuth2 authentication source](../../administration/authentication.md#oauth2-and-openid-connect) whose **name** equals the migration source, for example `github` or `gitlab`:

- Linking the account in **Settings** > **Security** re-attributes the user's migrated content right away.
- Signing in or registering through the source is picked up by the `update_migration_poster_id` cron task, which runs at startup and nightly by default.

Links can be created before or after the migration.

## AWS CodeCommit

Gitea needs an access key ID and secret access key for the CodeCommit API. Create a dedicated [IAM user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users_create.html) for the migration with these minimum permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "codecommit:GetRepository",
        "codecommit:GitPull",
        "codecommit:ListPullRequests",
        "codecommit:GetPullRequest",
        "codecommit:GetCommentsForPullRequest"
      ],
      "Resource": [
        "arn:aws:codecommit:<region>:<account>:<Repo-to-Migrate>"
      ]
    }
  ]
}
```

Drop `ListPullRequests`, `GetPullRequest` and `GetCommentsForPullRequest` if you do not migrate pull requests.

Cloning also needs [HTTPS Git credentials](https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-gc.html).
