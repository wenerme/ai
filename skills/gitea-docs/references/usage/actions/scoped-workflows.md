---
date: "2026-06-26T00:00:00+00:00"
---

# Scoped Workflows

Store shared workflows in a **source repository**. Matching events run them in each **consuming repository** with its runners, secrets, `GITEA_TOKEN` and ref.

## Levels

- **Owner** workflows run in all repositories a user or organization owns.
- **Instance** workflows run in every repository on the instance, including the source.

> **note**: Repositories cannot disable required workflows.

## Configuration

In `app.ini`, list directories separated by commas or keep the default.

```ini
[actions]
SCOPED_WORKFLOW_DIRS = .gitea/scoped_workflows
```

Keep `SCOPED_WORKFLOW_DIRS` separate from `WORKFLOW_DIRS`. An empty list disables scoped workflows.

## Register a source

1. Commit a workflow such as `.gitea/scoped_workflows/lint.yaml` to the source's **default branch**.

   ```yaml
   name: Lint
   on: [push, pull_request]
   jobs:
     lint:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - run: echo "lint the consuming repository here"
   ```

2. Open **Organization Settings**, **User Settings** or **Site Administration**.
3. Under **Actions → Scoped Workflows**, find and add the source repository.

Scoped workflows do not support `on: schedule` or `on: workflow_run`.
In the consuming repository, open **Actions** to view logs, rerun jobs or disable optional workflows.

## Required workflows and the merge gate

1. Mark the workflow as **required** under **Scoped Workflows**.
2. Enter one or more status check patterns, one glob per line. `my-org/ci-repo: Lint / *` matches every job and event for `Lint`.
3. Verify the matches under **Expected status checks**.

   ```
   <source repo full name>: <workflow display name> / <job> (<event>)
   ```

Protected branches require a status for each pattern. All matching checks must pass.

Use `push`, `pull_request`, `pull_request_target`, `pull_request_review`, `pull_request_review_comment` or `release` for required checks.

> **warning**: A required workflow without one of these triggers can block merges.

## Reusable workflows (`uses:`)

- Local references (`uses: ./...` or `uses: $/...`) use `SCOPED_WORKFLOW_DIRS` or `WORKFLOW_DIRS` in the source repository.
- For `uses: owner/repo/...@ref` or `uses: self:owner/repo/...@ref`, grant each consuming repository [read access](token-permissions.md#cross-repository-access).

## Security considerations

The consuming repository's Actions logs show step scripts and output, even for private sources.

The workflow content is read from the source's default branch and runs with the secrets and `GITEA_TOKEN` of every consuming repository. Anyone who can change that branch can therefore run code with them. Protect the default branch of a source repository and keep the group of users who can push to it or merge into it small.

An instance-level source stays registered when its repository is transferred to another owner. Remove the source before the transfer if the new owner should not control workflows for the whole instance.
