---
date: "2026-03-19T00:00:00+01:00"
---

# Actions job token permissions (`GITEA_TOKEN`)

Use `${{ secrets.GITEA_TOKEN }}` for Git over HTTP(S) or [API requests](../../development/api-usage.md#authentication).

## Permission precedence

Gitea uses the first available setting, subject to the [maximum](#maximum-token-permissions-clamping).

1. `jobs.<job_id>.permissions`
2. Workflow `permissions`
3. Repository or owner defaults

## Workflow syntax

Set all scopes at once.

```yaml
permissions: read-all   # or: write-all
```

Or set each scope to `read`, `write` or `none`.

```yaml
permissions:
  contents: read
  issues: write
  pull-requests: none
```

### Supported scopes

- `contents` sets `code` and `releases` unless you set them separately.
- `issues: write` or `pull-requests: write` lets jobs create or edit issues, pull requests, comments, reactions and reviews.
- `actions`, `wiki` and `projects`
- `packages` where supported
- `id-token: write` lets jobs request [OpenID Connect tokens](openid-connect.md).

Gitea does not support `statuses`, `checks`, `deployments`, `security-events` or `pages`.

## Default permissions

- **Permissive** (default) grants read and write access to most units in the job's repository.
- **Restricted** grants read-only access to `code`, `releases` and `packages`.

Neither mode grants `id-token`.

## Maximum token permissions (clamping)

Set a maximum for each repository unit and `id-token`. The default maximum is `write`.

## Configuration

1. Set defaults and maximums under **Settings → Actions → General** for the user or organization.
2. To override them, open the same page in the repository. Enable **Repository Actions** and select **Override owner-level configuration**.

## Protected branches

Pushes require `code: write` and must follow [branch protection rules](../access-control/protected-branches.md).

## Fork pull requests

Fork pull requests get at most read access to repository contents.
They cannot request OpenID Connect tokens or access other private repositories.

## Cross-repository access

By default, the token can access the job's repository and read public repositories.
The token can access issues and pull requests only in the job's repository.

Grant read-only access to private actions and reusable workflows under **Settings → Actions → General**.

- For the **same owner**, select private repositories under **Cross-Repository Access** in user or organization settings.
- For **other owners**, add collaborative owners in the private repository's settings. Only their private repositories gain access.
