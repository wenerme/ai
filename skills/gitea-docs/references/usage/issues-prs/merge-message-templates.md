---
date: "2022-08-31T17:35:40+08:00"
aliases:
  - /en-us/merge-message-templates
---

# Merge Message templates

## File names

Add templates to the base repository's default branch.
Gitea falls back to `.gitea/default_merge_message/DEFAULT_TEMPLATE.md`.

| Merge style | Template |
| --- | --- |
| Merge | `.gitea/default_merge_message/MERGE_TEMPLATE.md` |
| Rebase, then fast-forward | `.gitea/default_merge_message/REBASE_TEMPLATE.md` |
| Rebase, then create a merge commit | `.gitea/default_merge_message/REBASE-MERGE_TEMPLATE.md` |
| Squash | `.gitea/default_merge_message/SQUASH_TEMPLATE.md` |

## Variables

| Variable | Value |
| --- | --- |
| `${BaseRepoOwnerName}` | Target repository owner |
| `${BaseRepoName}` | Target repository name |
| `${BaseBranch}` | Target branch |
| `${HeadRepoOwnerName}` | Source repository owner |
| `${HeadRepoName}` | Source repository name |
| `${HeadBranch}` | Source branch |
| `${PullRequestTitle}` | Pull request title |
| `${PullRequestDescription}` | Pull request description |
| `${PullRequestPosterName}` | Author's username |
| `${PullRequestIndex}` | Pull request number |
| `${PullRequestReference}` | Prefixed number, such as `#1` or `!2` |
| `${ClosingIssues}` | Closing references, such as `close #1, close #2` |
| `${ReviewedOn}` | Pull request URL |
| `${ReviewedBy}` | Approvers |

## Rebase

For a rebase without a merge commit, `REBASE_TEMPLATE.md` sets the last commit's message. Use `${CommitTitle}` and `${CommitBody}` for its original title and body.
