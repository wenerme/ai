---
date: "2022-09-01T20:50:42+0000"
aliases:
  - /en-us/agit-setup
  - /agit-setup
  - /agit
---

# AGit

Use [AGit](https://github.com/alibaba/git-repo-go) to open a pull request without a fork or write access.

Push to `refs/for/<branch>` in the target repository.

```shell
git push origin HEAD:refs/for/main -o topic="topic_of_my_PR"
```

## Syntax

```shell
git push <remote> <local-rev>:refs/for/<branch>[/<topic>] [-o <option>[=<value>] ...]
```

- `<remote>` points to the target repository.
- `<local-rev>` is the proposed branch or commit.
- `<branch>` is the target branch.
- Supply `<topic>` in the ref or with `-o topic=<topic>`.

Reuse the topic and target branch to update the pull request.

| Push option | Effect |
| --- | --- |
| `-o topic=<topic>` | Set the topic branch |
| `-o title=<value>` | New pull request title (defaults to the commit's first line) |
| `-o description=<value>` | New pull request description (defaults to the rest of the commit message) |
| `-o force-push=true` or `-o force-push` | Allow non-fast-forward updates to the pull request only |

For multiline text, prefix the Base64-encoded value with `{base64}`.

```shell
git push origin HEAD:refs/for/main -o topic="topic_of_my_PR" -o title="Title of the PR" -o description="{base64}$(printf '# The PR Description\nThis can be **any** markdown content.\n- [x] Ok' | base64 | tr -d '\n')"
```
