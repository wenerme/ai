---
date: "2026-10-29T00:00:00+00:00"
---

# Code Search

Search a repository from its **Code** tab.
To search across repositories, open **Code** on **Explore** or a user or organization profile. This requires the [repository indexer](../administration/repo-indexer.md).

## Query syntax

Each term must match the file's contents or path. Text searches ignore case and match parts of words.

| Syntax | Example | Match |
| --- | --- | --- |
| `term` | `getUser` | Text in the file or path |
| `term term` | `user cache` | Both terms |
| `"phrase"` | `"func main()"` | Exact phrase |
| `/regexp/` | `/get\w+User/` | Single-line regular expression |
| `path:DIR` | `path:src/utils` | One case-sensitive directory, no wildcards |
| `language:NAME` | `language:go` | Language (requires the indexer) |
| `repo:OWNER/NAME` | `repo:gitea/tea` | Repository |
| `user:NAME`, `org:NAME` | `org:gitea` | Repository owner |

- `repo:`, `user:` and `org:` work only on **Explore** and in the cross-repository API. You can repeat them, as in `repo:gitea/tea repo:gitea/act`.
- Web searches support regular expressions only with the indexer off. Use `\s` for spaces.

## API

- `GET /api/v1/repos/{owner}/{repo}/code/search?q=...` searches the default branch. It supports regular expressions. Set `ref` for another branch, tag or commit.
- `GET /api/v1/search/code?q=...` searches default branches across repositories you can read. It requires authentication and the indexer.

Both endpoints return match positions in `text_matches`.
