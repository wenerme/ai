# GitLab Duo context

Understand what context GitLab Duo features can use, and how to exclude content from Code Review context.

GitLab Duo uses context to make decisions and offer suggestions.
Context can be available always, based on your location, or when you refer to it explicitly,
for example by URL, ID, or file path.
Context that depends on your location changes when you navigate.

## Context available to GitLab Duo

| Context | Availability | Notes |
|---------|--------------|-------|
| GitLab documentation | Always | None |
| General programming knowledge, best practices, and language specifics | Always | None |
| Content in the file you're viewing or editing, including code before and after your cursor | Always | None |
| Current page title and URL | Always | Chat in the GitLab UI only. |
| Latest Repository X-Ray report from Code Suggestions | Always | Available to the `/refactor`, `/fix`, `/tests`, and `/explain` slash commands. |
| Code selected in a file | Based on location | None |
| Files you tell Chat about | When referenced | Provide a direct file path. In your IDE, you can also use the `/include` command. |
| Issues, epics, and [other work item types](../work_items/_index.md#work-item-types) | Based on location, or when referenced | GitLab Duo Enterprise only. |
| Merge requests, merge request commits, and merge request pipeline CI/CD jobs | Based on location, or when referenced | GitLab Duo Enterprise only. Location-based context is available in the GitLab UI only. |

In the IDEs, secrets and sensitive values that match known formats are redacted before
they are sent to GitLab Duo Chat.

## Exclude context from Code Review

- Tier: Premium, Ultimate
- Add-on: GitLab Duo Pro or Enterprise

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/17124) in GitLab 18.2 [with a feature flag](../../administration/feature_flags/_index.md) named `use_duo_context_exclusion`. Disabled by default.
- Changed to beta in GitLab 18.4.
- Enabled by default in GitLab 18.5.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/589801) in GitLab 18.10. Feature flag `use_duo_context_exclusion` removed.

You can exclude project content from the context that Code Review uses.
Exclude context to protect sensitive information, like password and configuration files.

Prerequisites:

- The Maintainer or Owner role for the project.

To specify content that Code Review excludes:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Under , in the  section, select .
1. Specify which project files and directories are excluded from GitLab Duo context, and select .
1. Optional. To delete an existing exclusion, select  () for the appropriate exclusion.
1. Select .
