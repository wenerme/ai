---
date: "2021-02-02"
aliases:
  - /en-us/clone-filters
  - /clone-filters
---

# Clone filters (partial clone)

Use `git clone --filter` to download fewer objects.

Partial clones are on by default. To turn them off, set `DISABLE_PARTIAL_CLONE = true` under `[git]`.
For `sparse:oid`, set `ENABLE_PARTIAL_CLONE_SPARSE_OID = true` there.

See [blobless and treeless clones](https://github.blog/2020-12-21-get-up-to-speed-with-partial-clone-and-shallow-clone/) and [filtering by file size or removing filters](https://docs.gitlab.com/topics/git/clone/#reduce-clone-size).
