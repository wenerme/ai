---
date: "2020-07-06T16:00:00+02:00"
aliases:
  - /en-us/push-to-create
  - /en-us/push-options
  - /push
---

# Push

## Open a pull request after pushing

When you push a non-default branch, Gitea links to the open pull request against the default branch. If none exists, use the comparison link to open one.

[Gitea Push Hint]

## Push options

Repository admins can set these [push options](https://git-scm.com/docs/git-push#Documentation/git-push.txt--oltoptiongt) to `true` or `false` on the first push to an empty repository.

- `repo.private` controls visibility. Set it to `false` for a public repository.
- `repo.template` marks the repository as a template.

With `FORCE_PRIVATE = true` under `[repository]`, only site admins can make repositories public.

```shell
git push -o repo.private=false -u origin main
```

See [AGit](../issues-prs/agit.md) for pull request options.

## Create a repository by pushing

Push to create is off by default. `DEFAULT_PUSH_CREATE_PRIVATE` sets the initial visibility.

1. Enable one or both options under [`[repository]`](../../administration/config-cheat-sheet.md#repository-repository) in `app.ini`.
   - `ENABLE_PUSH_CREATE_USER = true` allows personal repositories.
   - `ENABLE_PUSH_CREATE_ORG = true` allows repositories in organizations where you can create them.
2. Restart Gitea.
3. Add an SSH or HTTPS remote for the new repository and push.

```shell
git remote add origin git@{domain}:{username}/{repo name that does not exist yet}.git
git push -u origin main
```
