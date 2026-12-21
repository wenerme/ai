---
date: "2016-11-08T16:00:00+02:00"

---

# What is Gitea?

Gitea is a self-hosted Git service for Linux, macOS and Windows. [Try the demo](https://demo.gitea.com).

> **warning**: Migrate your Gogs repositories to Gitea. In-place upgrades can fail.

## Features

- Host repositories and manage branches, tags and Git hooks.
- Review and merge changes with pull requests or AGit.
- Set permissions and review [audit logs](administration/audit-logging.md).
- Run GitHub Actions-compatible workflows.
- Organize issues on project boards and track milestones.
- Publish public or private packages in over 20 formats.

Gitea uses the MIT license and supports multiple interface languages.
[Compare Git hosts](installation/comparison.md#general-features) or browse [third-party integrations](https://gitea.com/gitea/awesome-gitea/).

## System Requirements

- [Git](https://git-scm.com/) 2.43.0 or later.
- For small teams, plan for 2 CPU cores and 1 GB of RAM.
- On Unix, use a dedicated non-root account to avoid SSH lockout.

## Browser Support

Gitea supports Firefox ESR and the latest two versions of Chrome, Firefox, Safari and Edge.
