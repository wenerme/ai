# Phorge

Configure the Phorge integration to link a GitLab project to a Phorge instance and reference Phorge tasks in GitLab.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

You can use [Phorge](https://we.phorge.it/) as an
[external issue tracker](../../../integration/external-issue-tracker.md) in GitLab.

## Configure the integration

To configure Phorge in a GitLab project:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select **Phorge**.
1. Under , select the  checkbox.
1. In , enter the URL to the Phorge project.
1. In , enter the URL to the Phorge project issue.
   The URL must contain `:id`. GitLab replaces this token with the Maniphest task ID (for example, `T123`).
   Because the task ID already includes the `T` prefix, GitLab removes an uppercase `T` typed directly in front
   of `:id` (for example, `https://phorge.example.com/T:id` is saved as `https://phorge.example.com/:id`).
   A lowercase `t` is kept, because it is more often the last letter of a path than a mistyped prefix.
1. Optional. Select .
1. Select .

In that GitLab project, you can see a link to your Phorge project.
You can now reference your Phorge issues and tasks in GitLab with
`T<ID>`, where `<ID>` is a Maniphest task ID (for example, `T123`).
