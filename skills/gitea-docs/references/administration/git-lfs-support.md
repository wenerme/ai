---
date: "2019-10-06T08:00:00+05:00"
aliases:
  - /en-us/git-lfs-setup
---

# Git LFS setup

Enable Git LFS in `app.ini`. Set `PATH` to change the default directory (`data/lfs`).

```ini
[server]
LFS_START_SERVER = true

[lfs]
PATH = /home/gitea/data/lfs
```

## Pure SSH

Enable Pure SSH to transfer LFS objects without HTTP.

```ini
[server]
LFS_ALLOW_PURE_SSH = true
```

> **note**: If SSH transfers [hang](https://github.com/git-lfs/git-lfs/pull/5816), update `git-lfs` or run `git config --global lfs.ssh.automultiplex false` on the client.

## Update or delete files through the API

For paths matching `filter=lfs` in `.gitattributes`, the [contents API](https://docs.gitea.com/api/operations/repo-change-files/) stores file contents in LFS and commits a pointer.

1. Get the pointer's `sha` from [`GET /repos/{owner}/{repo}/contents/{filepath}`](https://docs.gitea.com/api/operations/repo-get-contents/).
2. Pass that `sha` to `PUT` or `DELETE` on the same path or to `POST /repos/{owner}/{repo}/contents`.
