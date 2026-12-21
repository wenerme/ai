---
date: "2023-02-25T00:00:00+00:00"
---

# Badge

The [workflow badge](https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows/adding-a-workflow-status-badge) shows the status of the latest matching run.

```
https://your-gitea-instance.com/{owner}/{repo}/actions/workflows/{workflow_file}/badge.svg?branch={branch}&event={event}&style={style}
```

| Parameter | Value | Default |
| --- | --- | --- |
| `{owner}` | Repository owner | Required |
| `{repo}` | Repository name | Required |
| `{workflow_file}` | Workflow filename | Required |
| `{branch}` | Branch | Default branch |
| `{event}` | Trigger event | Any event |
| `{style}` | `flat` or `flat-square` | `flat` |
