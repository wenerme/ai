---
date: "2025-04-05T00:00:00+08:00"
aliases:
  - /markdown
---

# Markdown

Gitea follows [GitHub Flavored Markdown](https://github.github.com/gfm/).
See GitHub's [basic formatting](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) and [advanced formatting](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting) guides.

Configure rendering under [`[markdown]`](../../administration/config-cheat-sheet.md#markdown-markdown) in `app.ini`.

## Links and media

The base path for links, images and videos depends on the page.

- Issues, pull requests and commit messages use `/owner-name/repo-name`.
- Wiki pages use `/owner-name/repo-name/wiki`.
- In repository files, start paths with `/` for the repository root or omit it for the file's directory.

Use `/:root` for the instance's `ROOT_URL`. Append `?raw=1` for raw file contents.

These examples use a file in `/owner-name/repo-name/src/branch/main/dir`.

| Link | Destination |
| --- | --- |
| `https://example.org` | `https://example.org` |
| `sub/file` | `/owner-name/repo-name/src/branch/main/dir/sub/file` |
| `/sub/file` | `/owner-name/repo-name/src/branch/main/sub/file` |
| `sub/file?raw=1` | `/owner-name/repo-name/raw/branch/main/dir/sub/file` |
| `/:root/any-path` | `$ROOT_URL/any-path` |

## Issue and pull request references

Gitea links references like `#123` in comments and wikis.
For repository files, add `short-issue-pattern` to `RENDER_OPTIONS_REPO_FILE` under `[markdown]`.

```
* #123
* #456
```

Gitea adds titles when you list one reference per item.

```
* the issue title (#123)
* the other issue title (#456)
```

## Images for light and dark themes

Append `#gh-light-mode-only` or `#gh-dark-mode-only` to image URLs.

```
![My-Light](my-light.png#gh-light-mode-only)![My-Dark](my-dark.png#gh-dark-mode-only)
```

```
<img src="my-light.png#gh-light-mode-only" height="120" width="120"/>
<img src="my-dark.png#gh-dark-mode-only" height="120" width="120"/>
```

Use `<picture>` only with `auto` themes.

```
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="my-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="my-light.png">
  <img src="my-light.png">
</picture>
```

## Math expressions

For inline math, use `$\alpha$`, `$$\alpha$$` or `` $`\alpha`$ ``.

For a block, use `$$` on separate lines or a `math` code fence.

````
$$
\alpha
$$
````

````
```math
\alpha
```
````

## Frontmatter

By default, Gitea collapses frontmatter and shows a table of contents only in the wiki sidebar.

- `include_toc: true` shows the table of contents above the text. `include_toc: false` hides it on wiki pages.
- `gitea: none` hides frontmatter. `gitea: table` shows it as a table.

```yaml
---
include_toc: true
gitea: none
---
```
