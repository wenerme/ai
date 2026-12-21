---
date: "2021-12-13:10:10+08:00"
aliases:
  - /en-us/permissions
  - /permissions
---

# Permissions

## Repository units

A unit is a repository feature with its own permissions. Only repository admins can access **Settings**.

| Unit | Read | Write | Admin |
| --- | --- | --- | --- |
| Code | View files, commits and branches | Push code | - |
| Issues | View issues and milestones, open issues | Label, assign and close issues | - |
| PullRequests | View, open and review pull requests | Label, assign and close pull requests | - |
| Releases | View releases and download files | Create and edit releases | - |
| Wiki | View pages and clone the wiki | Create, edit and push pages | - |
| ExternalWiki | Follow the wiki link | - | - |
| ExternalTracker | Follow the issue tracker link | - | - |
| Projects | View projects and columns | Create and edit projects, move issues between columns | - |
| [Packages](../packages/overview.md#access-restrictions) | View linked packages | Upload and delete packages | - |
| Actions | View workflow logs | Approve, cancel and restart runs | - |
| Settings | - | - | Manage the repository |

## Personal repositories

The owner can grant collaborators **Read**, **Write** or **Admin** access.
[Branch protection](protected-branches.md) can restrict pushes.
Only the owner can delete or transfer the repository.

## Organization repositories

Organization owners and site admins can create teams.

- **Owners** manage the organization and all its repositories.
- **Admin teams** manage assigned repositories.
- **General teams** grant permissions by unit for all or selected repositories. They can also let members create repositories.
