---
date: "2019-11-21T17:00:00-03:00"
aliases:
  - /en-us/automatically-linked-references
---

# Automatically Linked References

Gitea links references in issues, pull requests, comments and commit messages.
Keep references outside code and separate them with spaces.

## Mentions

- `@username` links to the user's profile and can notify them if they have access.
- `@organization/team` can email team members if the team has repository access.
- `@organization` links to the organization without emailing members.

Mentions in commit messages don't send notifications.

## Commits

Use at least the first seven characters of the commit hash, such as `e59ff077`.

## Issues and pull requests

Use `#1234` for an issue or `!1234` for a pull request. For another repository, use `owner/repository#1234`.

## Closing and reopening issues

Add a keyword before the reference in a pull request or commit message, as in `closes #1234`.
You can close issues and pull requests but reopen only issues.

| Action | Default keywords |
| --- | --- |
| Close | `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves`, `resolved` |
| Reopen | `reopen`, `reopens`, `reopened` |

Site administrators can [change these keywords](../../administration/config-cheat-sheet.md#repository---pull-request-repositorypull-request).

**Commit messages** take effect on push. You need permission to close or reopen the issue. Push to the issue's branch or the default branch if none is set.

**Pull requests** take effect on merge. The issue shows the pending action.

## Tracking time

To log time when a commit closes an issue, add `@<number><time-unit>` after the issue number.
Use `m` for minutes, `h` for hours, `d` for eight-hour days and `w` for five-day weeks.
You can use decimals (`@1.5h`) and combine units (`@1h10m`).

> Fixed #123 spent @1h, refs #102, fixes #124 @1.5h

## External trackers

| Reference in `User1/Repo1` | Target repository | Built-in tracker | External numeric tracker |
| --- | --- | --- | --- |
| `#1234` | `User1/Repo1` | Issue or pull request | External issue |
| `!1234` | `User1/Repo1` | Issue or pull request | Pull request |
| `User1/Repo1#1234` | `User1/Repo1` | Issue or pull request | External issue |
| `User1/Repo1!1234` | `User1/Repo1` | Issue or pull request | Pull request |
| `UserZ/RepoZ#1234` | `UserZ/RepoZ` | Issue or pull request | External issue |
| `UserZ/RepoZ!1234` | `UserZ/RepoZ` | Issue or pull request | Pull request |

For alphanumeric trackers, use the issue ID directly.

| Target repository | External issue | Gitea pull request |
| --- | --- | --- |
| `User1/Repo1` | `AAA-1234` | `!1234` or `User1/Repo1!1234` |
| `UserZ/RepoZ` | Unsupported | `UserZ/RepoZ!1234` |

> **note**: Links between repositories with different tracker types can point to the wrong page.
