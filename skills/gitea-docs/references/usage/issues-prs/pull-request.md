---
date: "2018-06-01T19:00:00+02:00"
aliases:
  - /en-us/pull-request
---

# Pull Request

## Creating a pull request

1. Fork the repository if you don't have write access.
2. Commit your changes and push your branch.
3. In the original repository, select **Pull Requests → New Pull Request**.
4. Select the source and target branches.
5. Enter a title and description, then select **Create Pull Request**.

Use [templates](issue-pull-request-templates.md) to prefill the form.

## Reviewing and closing a pull request

Maintainers can comment, request changes, approve or merge. Push revisions to the same branch to update the pull request.

Select **Close Pull Request** to close without merging.

## Work in progress

Prefix the title with `WIP:` or `[WIP]` to prevent merging. Configure prefixes in `app.ini`.

```ini
[repository.pull-request]
WORK_IN_PROGRESS_PREFIXES=WIP:,[WIP]
```

## Default pull request title

Set `DEFAULT_TITLE_SOURCE` in `app.ini`.

```ini
[repository.pull-request]
DEFAULT_TITLE_SOURCE = auto
```

| Value | Title |
| --- | --- |
| `auto` (default) | Commit summary for one commit, formatted branch name otherwise |
| `first-commit` | Summary of the oldest commit |
| `branch-name` | Unchanged branch name |

For example, `auto` formats `fix-user-login-flow` as `Fix user login flow`.
