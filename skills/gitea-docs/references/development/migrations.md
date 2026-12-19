---
date: "2019-04-15T17:29:00+08:00"
aliases:
  - /en-us/migrations-interfaces
---

# Migration Interfaces

Migrations copy repository data through two interfaces in [modules/migration](https://github.com/go-gitea/gitea/tree/main/modules/migration): a `Downloader` reads from the source and an `Uploader` writes to the target. They exchange the standard objects defined there: `Repository`, `Milestone`, `Release`, `ReleaseAsset`, `Label`, `Issue`, `Comment`, `PullRequest`, `Reaction`, `Review` and `ReviewComment`.

Downloaders exist for GitHub, GitLab, Gitea, Forgejo, Gogs, OneDev, GitBucket, Codebase, AWS CodeCommit, Bitbucket Cloud, Bitbucket Server and plain Git.

## Downloader Interfaces

To add a source:

- Implement a `Downloader` that reads the repository data.
- Implement a `DownloaderFactory` that creates the `Downloader` and returns its `GitServiceType`, and register it with `RegisterDownloaderFactory` in an `init()` in `services/migrations`.
- Add the `GitServiceType` to [modules/structs/repo.go](https://github.com/go-gitea/gitea/blob/main/modules/structs/repo.go) and `ToGitServiceType` in `services/convert/utils.go`, and add its form to `templates/repo/migrate`.

You can find these interfaces in [downloader.go](https://github.com/go-gitea/gitea/blob/main/modules/migration/downloader.go).

## Uploader Interface

`GiteaLocalUploader` writes the data into the local Gitea instance. `RepositoryDumper` writes it to files for `gitea dump-repo`, which the `RepositoryRestorer` downloader reads back for `gitea restore-repo`.

You can find this interface in [uploader.go](https://github.com/go-gitea/gitea/blob/main/modules/migration/uploader.go).
