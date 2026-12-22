---
date: "2023-04-27T15:00:00+08:00"
---

# Compared to GitHub Actions

## Downloading actions

`uses: actions/checkout@v4` downloads from `https://github.com` by default.
Set [`[actions].DEFAULT_ACTIONS_URL`](../../administration/config-cheat-sheet.md#actions-actions) to `self` to use your instance.

### Absolute action URLs

Specify any Git host with `uses: https://gitea.com/actions/checkout@v4`.

### Action prefixes

Use `self:` for actions and workflows on your instance.

- `uses: self:owner/repo@v1`
- `uses: self:owner/repo/.gitea/workflows/build.yml@v1`

## Workflow syntax

- Gitea supports [Go actions](https://blog.gitea.com/creating-go-actions/).
- [`schedule`](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule) accepts `@yearly`, `@monthly`, `@weekly`, `@daily` and `@hourly`.
- [`merge_group`](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onmerge_groupbranchesbranches-ignore) accepts `paths` and `paths-ignore`.
- Gitea ignores [`jobs.<job_id>.environment`](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions#jobsjob_idenvironment).
- Gitea checks [context availability](https://docs.github.com/en/actions/learn-github-actions/contexts#context-availability) in `run-name`, `uses`, `jobs.<job_id>.if` and `jobs.<job_id>.with`.
- For reusable workflows, use `secrets: inherit` or map secrets directly to `${{ secrets.NAME }}`.

## Permissions

- See [job token permissions](token-permissions.md). Use `id-token: write` for [OpenID Connect](openid-connect.md).
- Use a personal access token to [publish packages](https://github.com/go-gitea/gitea/issues/23642#issuecomment-2119876692).

## Checks and logs

- If branch or path filters skip a required check, it counts as successful. Filtered `pull_request` workflows from forks [stay pending](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onpushpull_requestpull_request_targetpathspaths-ignore).
- Gitea ignores [problem matchers](https://github.com/actions/toolkit/blob/main/docs/problem-matchers.md).
- [Error annotations](https://docs.github.com/en/actions/using-workflows/workflow-commands-for-github-actions#example-creating-an-annotation-for-an-error) appear only in the job log.
- Service steps have no separate section in the job log.
