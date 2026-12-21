---
date: "2023-05-24T16:00:00+00:00"
aliases:
  - /en-us/code-owners
  - /code-owners
---

# Code Owners

Gitea uses the first `CODEOWNERS` file in this list.

1. `./CODEOWNERS`
2. `./docs/CODEOWNERS`
3. `./.gitea/CODEOWNERS`

Gitea uses the base branch's rules to [request reviews](#review-request-annotations) from owners of changed files.
For drafts, it waits until you mark the pull request ready for review.

## Patterns and owners

List one pattern per line, followed by users (`@user`) or teams (`@org/team`).
Match paths relative to the repository root. Prefix a pattern with `!` to invert it.

- Patterns starting with `*` or containing `/*` are globs. `*` also matches `/`.
- Gitea treats other patterns as regular expressions anchored with `^` and `$`.

```text
*.js @alice @bob
doc/*.md @charles
src/*/db*.py @david
.*\\.go @user1 @user2
test\\..*\\.js @user3
frontend/src/.*\\.js @org1/team1 @org1/team2 @user3
!frontend/src/.* @org1/team3 @user5
docs/(aws|google|azure)/[^/]*\\.(md|txt) @user8 @org1/team4
!/assets/.*\\.(bin|exe|msi) @user9
```

## Sections

Owners on a rule override the section's default owners.

```text
[Documentation] @org1/team-doc
*.md
README.md @alice

[Frontend] @bob
*.js
```

Each section uses the last matching rule per file. Outside sections, all matching rules apply.

## Review request annotations

By default, Gitea requests reviews from matching teams and individual owners who watch pull requests.

Use `## review-request=true` to request reviews regardless of watch preferences or `## review-request=false` to disable requests.
A rule overrides its section, which overrides the global default.

```text
## review-request=false
*.js @alice ## review-request=true

[Documentation] @org1/team-doc ## review-request=true
*.md
private/* @bob ## review-request=false
```

## Escaping

Start comments with `#`. Prefix literal `#` and spaces with `\`.
In regular expressions, use `\\\\` for a literal backslash.

```text
dir/with\#hashtag @user1
path\ with\ space @user2
path/with\\\\backslash @user3
```

Use `\\` for other literal special characters in regular expressions.

```text
path/\\.with\\.dots
path/with\\+plus
```

## Branch protection

[Branch protection](../access-control/protected-branches.md) can require one code owner approval per applicable rule.

```text
.*\\.go @Bob
.*\\.md @Sally @Chris
migrations/.* @Alice
```

Changing Go and Markdown files requires approval from Bob and either Sally or Chris.
