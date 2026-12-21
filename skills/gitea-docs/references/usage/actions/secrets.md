---
date: "2024-07-10T09:23:00+02:00"
---

# Secrets

Enable Actions to manage secrets in user, organization or repository settings.

## Naming your secrets

- Use only `a-z`, `A-Z`, `0-9` and `_`.
- Names cannot start with a digit, `GITHUB_` or `GITEA_`. Gitea reserves `CI`.
- Use unique names at each level. Gitea ignores case.

## Using secrets

Use `${{ secrets.SECRET_NAME }}` in a workflow.
Fork pull requests get only the [job token](token-permissions.md) (`GITEA_TOKEN` and `GITHUB_TOKEN`) unless the event is `pull_request_target`.

## Precedence

Repository secrets override matching user or organization secrets.
