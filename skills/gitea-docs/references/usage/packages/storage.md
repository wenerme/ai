---
date: "2022-11-01T00:00:00+00:00"
---

# Storage

## Deduplication

Gitea stores identical files once but shows each package's full size.
The [cleanup job](../../administration/config-cheat-sheet.md#cron---cleanup-expired-packages-croncleanup_packages) deletes unused files older than `OLDER_THAN`.

## Cleanup rules

Set rules for your user or organization.

| Setting | Description |
| --- | --- |
| Enabled | Run the rule periodically |
| Type | Package type |
| Apply pattern to full package name | Match `package/version` instead of `version` |
| Keep the most recent | Newest versions to keep per package |
| Keep versions matching | Regex (empty keeps none, `.+` keeps all) |
| Remove versions older than | Minimum age in days |
| Remove versions matching | Regex (empty or `.+` matches all) |

Gitea deletes a version only if both removal conditions match and no keep condition does.

Preview rules before enabling them. Gitea keeps the `latest` container tag.
For generic packages, explicitly keep `latest` even if the preview omits it.

### Regex examples

Patterns ignore case and match the full value. Omit anchors. In keep patterns, group alternatives in parentheses, as `v.+|release` also keeps `prerelease`.

| Pattern | Description |
| --- | --- |
| `.*` | Any version |
| `v.+` | `v` followed by text |
| `release` | Exactly `release` |
| `release.*` | Starts with `release` |
| `.+-temp-.+` | `-temp-` with text on both sides |
| `(v.+\|release)` | `v` followed by text, or exactly `release` |
| `(package/v.+\|other/release)` | `v.+` for `package` or `release` for `other` (enable full names) |
