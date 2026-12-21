---
date: "2021-05-14T00:00:00-00:00"
aliases:
  - /en-us/protected-tags
  - /protected-tags
---

# Protected tags

1. Open **Settings → Tags** and enter a tag name, glob or regular expression.
2. Select the users and teams who can create, update or delete matching tags. An empty allowlist grants no access.
3. Select **Protect Tag**.

## Tag patterns

Enclose regular expressions in slashes.

| Type  | Pattern                  | Matching tags                           |
| ----- | ------------------------ | --------------------------------------- |
| Glob  | `v*`                     | `v`, `v-1`, `version2`                  |
| Glob  | `v[0-9]`                 | `v0` through `v9`                       |
| Glob  | `*-release`              | `2.1-release`, `final-release`          |
| Glob  | `gitea`                  | Only `gitea`                            |
| Glob  | `*gitea*`                | `gitea`, `2.1-gitea`, `1_gitea-release` |
| Glob  | `{v,rel}-*`              | `v-`, `v-1`, `v-final`, `rel-`, `rel-x` |
| Glob  | `*`                      | All tags                                |
| Regex | `/\Av/`                  | `v`, `v-1`, `version2`                  |
| Regex | `/\Av[0-9]\z/`           | `v0` through `v9`                       |
| Regex | `/\Av\d+\.\d+\.\d+\z/`   | `v1.0.17`, `v2.1.0`                     |
| Regex | `/\Av\d+(\.\d+){0,2}\z/` | `v1`, `v2.1`, `v1.2.34`                 |
| Regex | `/-release\z/`           | `2.1-release`, `final-release`          |
| Regex | `/gitea/`                | `gitea`, `2.1-gitea`, `1_gitea-release` |
| Regex | `/\Agitea\z/`            | Only `gitea`                            |
| Regex | `/^gitea$/`              | Only `gitea`                            |
| Regex | `/\A(v\|rel)-/`          | `v-`, `v-1`, `v-final`, `rel-`, `rel-x` |
| Regex | `/.+/`                   | All tags                                |
