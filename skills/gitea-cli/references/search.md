# Finding issues, pull requests and your work

## Search or list?

- `gt issue list` and `gt pr list` read one repository and filter by state, labels, people and
  milestone. `-S` searches titles and bodies in that repository.
- `gt search issue`, `gt search pr` and `gt search repo` search the selected instance or one
  owner with `--owner`. Limit issue and pull request searches to one repository with `-R`.
- gt has no code search; to find code, clone or read files with `gt api` ([api.md](api.md)).

```sh
gt issue list --label bug --milestone v1.0 --state all -L 100 --no-input --json number,title,state
gt issue list -S "panic on start" --no-input --json number,title,url
gt pr list --author @me --state open --no-input --json number,title,head,review_decision
gt pr list --head feature/login --no-input --json number,url
gt search issue "login error" --label bug -R OWNER/REPO --include-prs --no-input --json type,number,title,url
gt search pr --author @me --merged --no-input --json repository,number,title,url
gt search pr --review-requested --no-input --json repository,number,title,url
gt search repos cli --sort stars --order desc --no-input --json full_name,description
```

- Use plain search text and filter with flags such as `--label`, `--author` and `--state`.
- `--include-prs` includes PRs in issue searches. `--merged=false` selects unmerged PRs.
- Sort repositories by `stars` or `forks` with `--order desc` for highest first.
- `@me` stands for the signed-in user in `--author`, `--assignee` and `--mentions`, as in
  `gt search issue --assignee @me --no-input`. Without `--repo`, `gt search` takes only `@me`
  for `--assignee` and `--mentions`.
- Results stop at `-L` (default 30). An empty result exits 0; check the count, not the exit
  code, before saying nothing exists.
- `--since` and `--until` take a date, an RFC3339 timestamp or a duration ago (`24h`).

## Your work

```sh
gt status --no-input --json pull_requests,assigned_issues,mentions,failing_runs
gt pr status --no-input --json current_branch,authored,review_requested
gt notification list --no-input --json id,repository,type,number,title,unread
gt notification list --type pull --this-repo --no-input --json id,number,title
```

- `gt status` shows assignments, review requests and mentions across repositories. Failing
  runs come from the selected or current repository. Use `-o ORG` to select an organization,
  `-e OWNER/REPO` to exclude a repository, or `-R OWNER/REPO` to select one.
- `gt pr status` lists pull requests across repositories and shows the current branch in a clone.
  `-R` selects one repository and skips the current branch.
- Notification IDs are thread IDs, not issue numbers; `number` and `repository` name the issue
  or pull request. `gt notification view` marks a notification as read, so prefer
  `gt notification list` for reading.
