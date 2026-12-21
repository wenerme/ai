---
date: "2025-11-20T00:00:00-07:00"
aliases:
  - /en-us/protected-branches
  - /en-us/protected-branch
  - /protected-branches
---

# Protected branches

## Create or edit a rule

Repository owners and admins can manage rules.

1. Open **Settings → Branches**.
2. Select **Add New Rule** or **Edit**.
3. Enter a **Protected Branch Name Pattern** and choose restrictions.
4. Select **Save Rule**.

Rules apply immediately to current and future branches.

## Rule matching and priorities

Only the first match applies. Drag specific rules above `**`.
Plain names ignore case. Globs are case-sensitive and match the entire name.

| Pattern | Matches |
| --- | --- |
| `main` | The `main` branch |
| `release/*` | `release/v1.0`, `release/april` |
| `hotfix/**` | Branches under `hotfix/`, including `hotfix/security/CVE` |
| `*` | Branches without `/` |
| `**` | All branches |

### File patterns

Separate case-insensitive globs with semicolons. Use paths relative to the repository root without a leading `/`.
`*` stops at `/` and `.`. Use `**` to match both.

- **Protected file patterns** block direct pushes that change matching files, such as `.drone.yml` or `docs/**.txt`. To merge those changes, you must bypass branch protection.
- **Unprotected file patterns** let writers push changes to matching files only, even when direct pushes are disabled.

## Push and deletion permissions

| Action | Disable | Enable | Allowlist restricted |
| --- | --- | --- | --- |
| Push | Require a pull request | Anyone with [write access](./permissions.md) | Allowlisted writers |
| Force push | Block history rewrites | Anyone with push access | Allowlisted users with push access |
| Branch deletion | Block deletion (default) | Anyone with push access | Allowlisted users with push access |

Each action has its own allowlist of users and teams. You can include **Gitea Actions** and **Deploy Key** with write access.

Deletion rules cover `git push --delete`, the API, the web interface and post-merge cleanup.
You can't delete the default branch or the default pull request target branch.

**Require Signed Commits** rejects pushes with unsigned or unverifiable commits.

## Pull request merges and approvals

| Setting | Effect |
| --- | --- |
| Enable Merge Allowlist | Limit merges to selected users or teams |
| Required approvals | Set the minimum number of approvals (from writers by default) |
| Restrict approvals to allowlisted users or teams | Count only approvals from the allowlist |
| Dismiss stale approvals | Remove approvals when new commits change the pull request content |
| Ignore stale approvals | Keep older approvals without counting them |
| Block merge on rejected reviews | Block merges while an official reviewer requests changes |
| Block merge on official review requests | Wait for all requested official reviews |
| Require approval from code owners | Require one approval per applicable [CODEOWNERS](../repository/code-owners.md) rule |
| Block merge if pull request is outdated | Require the latest changes from the base branch |
| Administrators must follow branch protection rules | Remove the automatic bypass for repository admins |
| Allow selected users or teams to bypass branch protection | Let them bypass approvals, status checks and protected file rules when merging |

## Status checks

1. Select **Enable Status Check**.
2. Enter one glob per line in **Status check patterns**. Use `**` for all eligible CI contexts.
3. Preview matches against the past week's contexts.

Gitea Actions reports `<workflow> / <job> (<event>)`. Use `ci / test*` for jobs starting with `test` in `ci`.
Scoped workflows use `owner/repo: <workflow> / <job> (<event>)`.

Each pattern must match at least one context on the pull request's head commit. All matches must pass.

## Merge queue

Enable **Require merge queue** to test each pull request with those ahead of it. Run required checks on `merge_group`.

```yaml
on:
  pull_request:
  merge_group:
```

Exclude `gitea-merge-queue/**` from push workflows to avoid duplicate runs.

Select **Merge when ready** to queue a pull request once it meets all requirements. The queue merges pull requests that pass and removes those that fail, time out or conflict.

View the queue at `/{owner}/{repo}/queue/{branch}`. Admins can move a pull request to the front or clear the queue.

| Setting | Effect |
| --- | --- |
| Merge method | Choose how to merge queued pull requests |
| Build concurrency | Limit simultaneous builds (`0` pauses new builds) |
| Minimum group size | Set how many pull requests to wait for |
| Maximum group size | Limit pull requests per merge |
| Wait time to meet minimum group size | Set how long to wait before merging a smaller group |
| Require all queue entries to pass required checks | When off, only the last commit in each group must pass |
| Status check timeout | Fail checks that don't report results in time |
