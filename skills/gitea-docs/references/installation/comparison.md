---
date: "2018-05-07T13:00:00+02:00"
aliases:
  - /en-us/comparison
---

# Git hosting comparison

[Report outdated entries](https://github.com/go-gitea/gitea/issues/new/choose).

✓ Supported · ⁄ Limited · ✘ Unsupported · ⚙️ Third-party integration · ? Unknown

## General Features

| Feature                                 | Gitea                                               | GitHub EE | GitLab CE | GitLab EE | Bitbucket | RhodeCode CE | RhodeCode EE |
| --------------------------------------- | --------------------------------------------------- | --------- | --------- | --------- | --------- | ------------ | ------------ |
| Open source and free                    | ✓                                                   | ✘         | ✓         | ✘         | ✘         | ✓            | ✓            |
| Low memory and CPU use                  | ✓                                                   | ✘         | ✘         | ✘         | ✘         | ✘            | ✘            |
| Multiple databases                      | ✓                                                   | ✘         | ✘         | ✘         | ✓         | ✓            | ✓            |
| Multiple operating systems              | ✓                                                   | ✘         | ✘         | ✘         | ✘         | ✓            | ✓            |
| Easy upgrades                           | ✓                                                   | ✘         | ✓         | ✓         | ✘         | ✓            | ✓            |
| Telemetry                               | **✘**                                               | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| External renderers                      | ✓                                                   | ✘         | ✘         | ✘         | ✓         | ✘            | ✘            |
| WebAuthn (2FA)                          | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✘            | ✓            |
| Audit log                               | ✓                                                   | ✓         | ⁄         | ✓         | ✓         | ?            | ?            |
| Extensive API                           | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Built-in package and container registry | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Push mirrors                            | ✓                                                   | ✘         | ✓         | ✓         | ✘         | ✓            | ✓            |
| Pull mirrors                            | ✓                                                   | ✘         | ✓         | ✓         | ✘         | ✓            | ✓            |
| Light and dark themes                   | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Custom themes                           | ✓                                                   | ✘         | ✘         | ✘         | ✓         | ✓            | ✓            |
| Markdown                                | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| CSV                                     | ✓                                                   | ✓         | ✘         | ✘         | ✓         | ✘            | ✘            |
| Static sites                            | [⚙️][gitea-pages-server], [⚙️][gitea-caddy-plugin]  | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Gists and snippets                      | [⚙️][opengist]                                      | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Separate wiki repository                | ✓                                                   | ✓         | ✓         | ✓         | ⁄         | ✘            | ✘            |
| Deploy tokens                           | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Repository tokens with write access     | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| RSS feeds                               | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✓            | ✓            |
| Built-in CI/CD                          | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Nested groups                           | [✘](https://github.com/go-gitea/gitea/issues/1872)  | ✘         | ✓         | ✓         | ✘         | ✓            | ✓            |
| Interaction with other instances        | [⁄](https://github.com/go-gitea/gitea/issues/18240) | ✘         | ✘         | ✘         | ✘         | ✘            | ✘            |
| Mermaid diagrams in Markdown            | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Math syntax in Markdown                 | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✓            | ✓            |

## Code management

| Feature                                | Gitea                                               | GitHub EE | GitLab CE | GitLab EE | Bitbucket | RhodeCode CE | RhodeCode EE |
| -------------------------------------- | --------------------------------------------------- | --------- | --------- | --------- | --------- | ------------ | ------------ |
| Repository topics                      | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Repository code search                 | [✓](../administration/repo-indexer.md)              | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Global code search                     | ✓                                                   | ✓         | ✘         | ✓         | ✓         | ✓            | ✓            |
| Git LFS 2.0                            | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Group milestones                       | [✘](https://github.com/go-gitea/gitea/issues/14622) | ✘         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Per-feature roles                      | ✓                                                   | ✘         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Verified committer                     | ⁄                                                   | ?         | ✓         | ✓         | ✓         | ✘            | ✘            |
| GPG-signed commits                     | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| SSH-signed commits                     | ✓                                                   | ✓         | ✓         | ✓         | ?         | ✘            | ✘            |
| X.509 (S/MIME)-signed commits          | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Reject unsigned commits                | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Import repositories from other hosts   | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Repository activity page               | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Branch manager                         | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Create branches                        | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Web code editor                        | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Commit graph                           | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Template repositories                  | ✓                                                   | ✓         | ✘         | ✓         | ✓         | ✘            | ✘            |
| Git blame                              | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Image diffs                            | ✓                                                   | ✓         | ?         | ?         | ?         | ✘            | ✘            |

## Issue Tracker

| Feature                       | Gitea                                               | GitHub EE | GitLab CE | GitLab EE | Bitbucket | RhodeCode CE | RhodeCode EE |
| ----------------------------- | --------------------------------------------------- | --------- | --------- | --------- | --------- | ------------ | ------------ |
| Issue tracker                 | ✓                                                   | ✓         | ✓         | ✓         | ⁄         | ✘            | ✘            |
| Issue templates               | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Labels                        | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Time tracking                 | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Multiple assignees            | ✓                                                   | ✓         | ✘         | ✓         | ✘         | ✘            | ✘            |
| Related issues                | ✘                                                   | ⁄         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Confidential issues           | [✘](https://github.com/go-gitea/gitea/issues/3217)  | ✘         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Comment reactions             | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Lock discussions              | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Bulk issue edits              | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Projects                      | [⁄](https://github.com/go-gitea/gitea/issues/14710) | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Create a branch from an issue | [✘](https://github.com/go-gitea/gitea/issues/20226) | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Convert a comment to an issue | ✓                                                   | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Issue search                  | ✓                                                   | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Global issue search           | [⁄](https://github.com/go-gitea/gitea/issues/2434)  | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Issue dependencies            | ✓                                                   | ✘         | ✘         | ✘         | ✘         | ✘            | ✘            |
| Create issues by email        | [✘](https://github.com/go-gitea/gitea/issues/6226)  | ✘         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Service desk                  | [✘](https://github.com/go-gitea/gitea/issues/6219)  | ✘         | ✓         | ✓         | ✘         | ✘            | ✘            |

## Pull/Merge requests

| Feature                              | Gitea                                              | GitHub EE | GitLab CE | GitLab EE | Bitbucket | RhodeCode CE | RhodeCode EE |
| ------------------------------------ | -------------------------------------------------- | --------- | --------- | --------- | --------- | ------------ | ------------ |
| Pull or merge requests               | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Squash merging                       | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Rebase merging                       | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Inline comments                      | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Approvals                            | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Required approvals                   | ✓                                                  | ✓         | ✘         | ✓         | ✓         | ✓            | ✓            |
| Multiple reviewers                   | ✓                                                  | ✓         | ✘         | ✓         | ✓         | ✓            | ✓            |
| Merge conflict resolution            | [✘](https://github.com/go-gitea/gitea/issues/9014) | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Per-user push and merge restrictions | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Revert commits                       | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Request templates                    | ✓                                                  | ✓         | ✓         | ✓         | ✘         | ✘            | ✘            |
| Cherry-picking                       | ✓                                                  | ✘         | ✓         | ✓         | ✘         | ✘            | ✓            |
| Download patches                     | ✓                                                  | ✓         | ✓         | ✓         | ⁄         | ✓            | ✓            |
| Merge queues                         | ✓                                                  | ✓         | ✘         | ✓         | ✘         | ✘            | ✘            |

## 3rd-party integrations

| Feature                           | Gitea                                              | GitHub EE | GitLab CE | GitLab EE | Bitbucket | RhodeCode CE | RhodeCode EE |
| --------------------------------- | -------------------------------------------------- | --------- | --------- | --------- | --------- | ------------ | ------------ |
| Webhooks                          | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Git hooks                         | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| AD and LDAP                       | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |
| Multiple LDAP or AD servers       | ✓                                                  | ✘         | ✘         | ✓         | ✓         | ✓            | ✓            |
| LDAP user synchronization         | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✘            | ✓            |
| SAML 2.0 service provider         | [✘](https://github.com/go-gitea/gitea/issues/5512) | ✓         | ✓         | ✓         | ✓         | ✘            | ✓            |
| OpenID Connect                    | ✓                                                  | ✓         | ✓         | ✓         | ?         | ✘            | ✓            |
| External OAuth 2.0 authorization  | ✓                                                  | ⁄         | ✓         | ✓         | ?         | ✘            | ✓            |
| OAuth 2.0 provider                | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✘            | ✘            |
| Two-factor authentication (2FA)   | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✘            | ✓            |
| Integrations with common services | ✓                                                  | ⁄         | ✓         | ✓         | ⁄         | ✓            | ✓            |
| External CI/CD                    | ✓                                                  | ✓         | ✓         | ✓         | ✓         | ✓            | ✓            |

[gitea-caddy-plugin]: https://github.com/42wim/caddy-gitea
[gitea-pages-server]: https://codeberg.org/Codeberg/pages-server
[opengist]: https://github.com/thomiceli/opengist
