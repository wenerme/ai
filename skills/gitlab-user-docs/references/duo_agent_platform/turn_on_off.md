# Control GitLab Duo Agent Platform availability

Control GitLab Duo Agent Platform availability for groups, projects, and instances.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- Group settings layout and options [changed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Disabled by default.
  - [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/630145) in GitLab 19.7.

GitLab Duo Agent Platform is on by default.
Agent Platform includes a [set of features](_index.md).

To use Agent Platform, [GitLab Credits](../../subscriptions/gitlab_credits.md) are required.

You can turn Agent Platform on or off:

- On GitLab.com: For top-level groups.
- On GitLab Self-Managed: For instances.

To configure tool governance for Agent Platform, see [agent tool governance](../ai-governance/tool-governance.md).

## Turn GitLab Duo Agent Platform on or off

### On GitLab.com

- Tier: [Free](../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate

- Available on the Free tier on GitLab.com with GitLab Credits in GitLab 18.10.
- For top-level groups, the  checkbox [renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) to  in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Disabled by default.
  - [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/630145) in GitLab 19.7.

Prerequisites:

- The Owner role for the top-level group.

To turn Agent Platform on or off for a top-level group:

1. In the top bar, select **Search or go to** and find your top-level group.
1. Select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , turn the  toggle on or off.
1. Select **Save changes**.

Agent Platform availability changes for all subgroups and projects.

When Agent Platform is turned off, agents and flows cannot run in the group, and the AI Catalog is hidden.

### On GitLab Self-Managed

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - For online licenses, an active GitLab Duo Pro or Enterprise add-on.
    For offline licenses, an active GitLab Duo Agent Platform Self-Hosted add-on.
  - Active GitLab Credits.

To turn Agent Platform on or off for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **GitLab Duo Agent Platform**, select or clear the **Turn on GitLab Duo Agentic Chat, agents, and flows** checkbox.
1. Select **Save changes**.

When Agent Platform is turned off, the following features are hidden:

- Related settings for flows,
  [foundational agents](agents/foundational_agents/_index.md#turn-foundational-agents-on-or-off),
  and the GitLab Duo CLI.
- The AI Catalog.

## Lock GitLab Duo on

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/21844) in GitLab 19.1.

Turn GitLab Duo on for all users, regardless of group or project settings.

When you set GitLab Duo availability to **Always on**,
experiment and beta features are not automatically turned on.
To use experiment and beta features, you must
[turn them on separately](#turn-on-beta-and-experimental-features).

### On GitLab.com

Prerequisites:

- The Owner role for the top-level group.

To lock GitLab Duo on for a top-level group:

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , from the  dropdown list, select .
1. Select **Save changes**.

GitLab Duo is locked on for all subgroups and projects.
Users with the Owner role for a subgroup or project cannot turn GitLab Duo off.

### On GitLab Self-Managed

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - For online licenses, an active GitLab Duo Pro or Enterprise add-on.
    For offline licenses, an active GitLab Duo Agent Platform Self-Hosted add-on.
  - Active GitLab Credits.

To lock GitLab Duo on for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **GitLab Duo availability**, select **Always on**.
1. Select **Save changes**.

GitLab Duo is locked on for all groups, subgroups, and projects.
Users with the Owner role for a group, subgroup, or project cannot turn GitLab Duo off.

## Turn GitLab Duo on or off

GitLab Duo is on by default.
You can turn GitLab Duo on or off:

- On GitLab.com: For top-level groups, other groups or subgroups, and projects.
- On GitLab Self-Managed: For instances, groups or subgroups, and projects.

### On GitLab.com

- Tier: [Free](../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate

- Available on the Free tier on GitLab.com with GitLab Credits in GitLab 18.10.

#### For a top-level group

Prerequisites:

- The Owner role for the top-level group.

To change GitLab Duo availability for a top-level group:

1. In the top bar, select **Search or go to** and find your top-level group.
1. Select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , from the  dropdown list, select an option.
1. Select **Save changes**.

GitLab Duo availability changes for all subgroups and projects.

#### For a group or subgroup

Prerequisites:

- The Owner role for the group or subgroup.

To change GitLab Duo availability for a group or subgroup:

1. In the top bar, select **Search or go to** and find your group or subgroup.
1. Select **Settings** > **General**.
1. Expand **GitLab Duo features**.
1. Under , from the  dropdown list, select an option.
1. Select **Save changes**.

GitLab Duo availability changes for all subgroups and projects.

#### For a project

Prerequisites:

- The Maintainer or Owner role for the project.

To change GitLab Duo availability for a project:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **GitLab Duo**.
1. Turn the **GitLab Duo** toggle on or off.
1. Select **Save changes**.

### On GitLab Self-Managed

#### For an instance

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - For online licenses, an active GitLab Duo Pro or Enterprise add-on.
    For offline licenses, an active GitLab Duo Agent Platform Self-Hosted add-on.
  - Active GitLab Credits.

To change GitLab Duo availability for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **GitLab Duo availability**, select an option.
1. Select **Save changes**.

#### For a group or subgroup

Prerequisites:

- The Owner role for the group or subgroup.

To change GitLab Duo availability for a group or subgroup:

1. In the top bar, select **Search or go to** and find your group or subgroup.
1. Select **Settings** > **General**.
1. Expand **GitLab Duo features**.
1. Under , from the  dropdown list, select an option.
1. Select **Save changes**.

GitLab Duo availability changes for all subgroups and projects.

#### For a project

Prerequisites:

- The Maintainer or Owner role for the project.

To change GitLab Duo availability for a project:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **GitLab Duo**.
1. Turn the **GitLab Duo** toggle on or off.
1. Select **Save changes**.

## Turn GitLab Duo Core on or off

GitLab Duo Core is included with Premium and Ultimate subscriptions.

- If you are an existing customer from GitLab 17.11 or earlier, you must turn on features for GitLab Duo Core.
- If you are a new customer in GitLab 18.0 or later, GitLab Duo Core is automatically turned on and no further action is needed.

If you were an existing customer with a Premium or Ultimate subscription before May 15, 2025,
when you upgrade to GitLab 18.0 or later, to use GitLab Duo Core, you must turn it on.

### On GitLab.com

- Tier: [Free](../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate

- Available on the Free tier on GitLab.com with GitLab Credits in GitLab 18.10.
- For top-level groups, the  checkbox [renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) to  in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Disabled by default.
  - [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/630145) in GitLab 19.7.

Prerequisites:

- The Owner role for the top-level group.

To change GitLab Duo Core availability for a top-level group:

1. In the top bar, select **Search or go to** and find your top-level group.
1. Select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , turn the  toggle on or off.
   If Agent Platform is off, you cannot change this setting.
1. Select **Save changes**.

It might take up to 10 minutes for the change to take effect.

### On GitLab Self-Managed

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - For online licenses, an active GitLab Duo Pro or Enterprise add-on.
    For offline licenses, an active GitLab Duo Agent Platform Self-Hosted add-on.
  - Active GitLab Credits.

To change GitLab Duo Core availability for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **GitLab Duo availability**, select an option.
1. Under **GitLab Duo Core**, select or clear the  checkbox.
   If you selected **Always off** for GitLab Duo availability, you cannot access
   this setting.
1. Select **Save changes**.

## Turn on beta and experimental features

GitLab Duo features that are experimental and beta are turned off by default.
These features are subject to the [Testing Agreement](https://handbook.gitlab.com/handbook/legal/testing-agreement/).

### On GitLab.com

- Tier: [Free](../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate

- Available on the Free tier on GitLab.com with GitLab Credits in GitLab 18.10.

Prerequisites:

- The Owner role for the top-level group.

To turn on GitLab Duo experiment and beta features for a top-level group:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , in the  section, select .
1. Select **Save changes**.

This setting [cascades to all projects](../project/merge_requests/approvals/settings.md#cascade-settings-from-the-instance-or-top-level-group)
that belong to the group.

### On GitLab Self-Managed

### In 17.4 and later

In GitLab 17.4 and later, follow these instructions to turn on GitLab Duo
experiment and beta features for your GitLab Self-Managed instance.

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - For online licenses, an active GitLab Duo Pro or Enterprise add-on.
    For offline licenses, an active GitLab Duo Agent Platform Self-Hosted add-on.
  - Active GitLab Credits.

To turn on GitLab Duo experiment and beta features for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Expand **Change configuration**.
1. Under **Feature preview**, select **Use experiment and beta GitLab Duo features**.
1. Select **Save changes**.

### In 17.3 and earlier

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - An active GitLab Duo Pro, Enterprise, or Self-Hosted add-on with a paid license.
  - Active GitLab Credits.
- [Network connectivity](../../administration/gitlab_duo/configure/_index.md) enabled.
- [Silent Mode](../../administration/silent_mode/_index.md) turned off.

To turn on GitLab Duo experiment and beta features for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Expand **Change configuration**.
1. Under **Feature preview**, select **Use experiment and beta GitLab Duo features**.
1. Select **Save changes**.
1. For GitLab Duo Chat to work immediately,
   [manually synchronize your subscription](../../subscriptions/manage_subscription.md#manually-synchronize-subscription-data).

   If you do not manually synchronize your subscription, it might take up to 24
   hours to activate GitLab Duo Chat on your instance.
