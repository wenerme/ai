---
date: "2026-10-17T00:00:00+00:00"
---

# Pre-filling Issues and Pull Requests

Prefill a form with URL query parameters.

- Issue `/{owner}/{repo}/issues/new?…`
- Pull request `/{owner}/{repo}/compare/{base}...{head}?…`

```
https://gitea.example.com/owner/repo/issues/new?title=Dashboard+crashes&label=kind/bug,area/dashboard&assignee=alice
```

## Parameters

| Parameter | Value |
| --- | --- |
| `title` | Title |
| `body` | Description |
| `label` | Comma-separated label IDs or names |
| `labels` | Alias for `label` |
| `milestone` | Milestone ID or name |
| `project` | Comma-separated project IDs or titles |
| `assignee` | Comma-separated user IDs or usernames |
| `template` | [Template](issue-pull-request-templates.md) file name |
| `field:<id>` | Value for the YAML field with this `id` |

You can mix IDs and names. Gitea ignores case in names.
Milestones and projects require write access to issues or pull requests.

URL values override the template's title, description, labels and assignees.
