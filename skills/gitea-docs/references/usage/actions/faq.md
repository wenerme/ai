---
date: "2023-04-27T15:00:00+08:00"
---

# Frequently Asked Questions

## How do I disable Actions by default for new repositories?

Remove `repo.actions` from `DEFAULT_REPO_UNITS`.

```ini
[repository]
DEFAULT_REPO_UNITS = repo.code,repo.releases,repo.issues,repo.pulls,repo.wiki,repo.projects,repo.packages
```

## Should I use `${{ github.xyz }}` or `${{ gitea.xyz }}`?

Both [contexts](variables.md#context-variables) work. Use `github.xyz` for GitHub compatibility.

## Where does the runner download actions?

The [default host](comparison.md#downloading-actions) is GitHub.

- `uses: https://gitea.com/owner/repo@ref`
- `uses: http://your_gitea_instance.com/owner/repo@ref`
- `uses: self:owner/repo@ref` for your Gitea instance

## How do I limit access?

Set [permissions](token-permissions.md) for `GITEA_TOKEN`. Store other credentials in [secrets](secrets.md).
Use only trusted runners and repositories. Isolate jobs in containers and require approval for fork pull requests.

## Which operating systems does Gitea Runner support?

[Official binaries](/runner/installation/binary/) cover Linux, macOS, Windows and FreeBSD.

## How do multiple runner labels work?

A runner needs all labels in `runs-on: [label_a, label_b]`. The first match sets the environment.
Mix labels and expressions with `runs-on: [linux, "${{ matrix.arch }}"]`.

Edit `runner.labels` and restart the runner to override [registered labels](/runner/labels/).

## What workflow trigger events does Gitea support?

| Trigger event | Activity types |
| --- | --- |
| `create` | None |
| `delete` | None |
| `fork` | None |
| `gollum` | None |
| `push` | None |
| `schedule` | None |
| `workflow_dispatch` | None |
| `workflow_call` | None |
| `issues` | `opened`, `edited`, `closed`, `reopened`, `assigned`, `unassigned`, `milestoned`, `demilestoned`, `labeled`, `unlabeled` |
| `issue_comment` | `created`, `edited`, `deleted` |
| `pull_request``pull_request_target` | `opened`, `edited`, `closed`, `reopened`, `assigned`, `unassigned`, `synchronize`, `labeled`, `unlabeled`, `milestoned`, `demilestoned`, `review_requested`, `review_request_removed`, `enqueued`, `dequeued` |
| `merge_group` | `checks_requested`, `destroyed` |
| `pull_request_review` | `submitted`, `edited` |
| `pull_request_review_comment` | `created`, `edited` |
| `release` | `published`, `edited` |
| `registry_package` | `published`, `deleted` (Gitea only) |
| `workflow_run` | `requested`, `in_progress`, `completed` |

Without `types:`, events trigger on all listed activities with two exceptions.

- `pull_request` and `pull_request_target` use `opened`, `reopened` and `synchronize`.
- `merge_group` uses `checks_requested`.

For `pull_request`, the test merge ref is `refs/pull/:prNumber/merge`.

## How do I share private actions and reusable workflows?

Configure [cross-repository access](token-permissions.md#cross-repository-access).

Reference them without credentials. The runner fetches them with `GITEA_TOKEN`.

```yaml
- uses: https://gitea.example.com/owner/private-action@v1
```

For actions on another host, check them out with a token and use them locally.

```yaml
- uses: actions/checkout@v4
  with:
    repository: owner/private-action
    github-server-url: https://other.example.com
    token: ${{ secrets.ACTION_TOKEN }}
    path: private-action
- uses: ./private-action
```
