---
date: "2019-11-28:00:00+02:00"
aliases:
  - /en-us/template-repositories
  - /template-repositories
---

# Template Repository

Mark a repository as a template in its settings.
Gitea copies all files except `.gitea/template` and files matching `[exclude]`.

## Example `.gitea/template` file

List [glob patterns](https://github.com/gobwas/glob) relative to the repository root to select files for variable expansion.

```gitignore
**.go
text/*.txt
a/b/c/d.json
**.[bB][aA][tT]
```

Use `[expand]` to select files and `[exclude]` to omit them.

```
[expand]
*.md

[exclude]
*.log
```

## Variable expansion

Use `$VAR` or `${VAR}` in matching files and paths. Write `$$VAR` or `$${VAR}` to prevent expansion.

| Variable | Expands to | Transformable |
| --- | --- | --- |
| YEAR | Creation year (`2024`) | ✘ |
| MONTH | Month (`03`) | ✘ |
| MONTH_ENGLISH | English month name (`March`) | ✓ |
| DAY | Day (`02`) | ✘ |
| REPO_NAME | New repository name | ✓ |
| TEMPLATE_NAME | Template name | ✓ |
| REPO_DESCRIPTION | New repository description | ✘ |
| TEMPLATE_DESCRIPTION | Template description | ✘ |
| REPO_OWNER | New repository owner | ✓ |
| TEMPLATE_OWNER | Template owner | ✓ |
| REPO_LINK | New repository path (`/owner/repo`) | ✘ |
| TEMPLATE_LINK | Template path (`/owner/repo`) | ✘ |
| REPO_HTTPS_URL | New repository HTTP(S) clone URL | ✘ |
| TEMPLATE_HTTPS_URL | Template HTTP(S) clone URL | ✘ |
| REPO_SSH_URL | New repository SSH clone URL | ✘ |
| TEMPLATE_SSH_URL | Template SSH clone URL | ✘ |

## Transformers

Append a transformer to a variable marked ✓, as in `${REPO_NAME_PASCAL}`.

| Transformer | Result for `go-sdk` |
| --- | --- |
| SNAKE | go_sdk |
| KEBAB | go-sdk |
| CAMEL | goSdk |
| PASCAL | GoSdk |
| LOWER | go-sdk |
| UPPER | GO-SDK |
| TITLE | Go-Sdk |
