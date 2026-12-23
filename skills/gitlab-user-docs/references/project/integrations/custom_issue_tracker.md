# Custom issue tracker

Configure a custom issue tracker integration to link a GitLab project to an issue tracker that has no built-in integration.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

You can integrate an [external issue tracker](../../../integration/external-issue-tracker.md)
with GitLab. If your preferred issue tracker is not listed in the
[integrations list](../../../integration/external-issue-tracker.md#configure-an-external-issue-tracker),
you can turn on a custom issue tracker.

After you turn on the custom issue tracker, a link to the issue tracker appears
in the left sidebar in your project.

[Custom issue tracker link in the left sidebar of a project.]

## Enable a custom issue tracker

To turn on a custom issue tracker in a project:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
1. Under , select the  checkbox.
1. Fill in the required fields:
   - : The URL to view all the issues in the custom issue tracker.
   - : The URL to view an issue in the custom issue tracker. The URL must contain `:id`.
     GitLab replaces `:id` with the issue number (for example,
     `https://customissuetracker.test/project-name/:id`, which becomes
     `https://customissuetracker.test/project-name/123`).
   - : Enter any URL.
     This URL is not used and an [issue exists](https://gitlab.com/gitlab-org/gitlab/-/issues/327503)
     to remove it.
1. Optional. Select .
1. Select .

## Reference issues in a custom issue tracker

In merge requests, commits, and comments, use `<PROJECT>-<ID>` to link to an issue
in a custom issue tracker.
This format works whether the GitLab issue tracker is on or off.

For example, in `API_32-143`:

- `API_32` is `<PROJECT>`, a prefix you choose. It must start with an uppercase letter and can
  contain uppercase letters, numbers, and underscores. You don't configure the prefix in GitLab.
- `143` is `<ID>`, the issue number.

GitLab ignores the prefix and replaces `:id` in the
with the issue number. For example, `API_32-143` and `WEB-143` both link to
`https://customissuetracker.test/project-name/143`.

The short form `#143` can link to an issue in a custom issue tracker only if the
[GitLab issue tracker is turned off](../../../integration/external-issue-tracker.md#disable-the-gitlab-issue-tracker).
With the GitLab issue tracker off, `#143` stays plain text if GitLab issue 143 already exists.
If both trackers are turned on, GitLab reserves `#143` for GitLab issues,
even if no GitLab issue has that number.
