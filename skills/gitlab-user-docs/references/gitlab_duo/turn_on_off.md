# Control GitLab Duo availability

Turn off GitLab Duo features for instances, groups, and projects.

- Tier: Premium, Ultimate
- Add-on: GitLab Duo Core, Pro, or Enterprise
- Offering: GitLab.com, GitLab Self-Managed

- Group settings layout and options [changed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Disabled by default.
  - [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/630145) in GitLab 19.7.

GitLab Duo is on by default.
GitLab Duo includes a [set of features](feature_summary.md).

You can turn GitLab Duo on or off:

- On GitLab.com: For top-level groups, other groups or subgroups, and projects.
- On GitLab Self-Managed: For instances, groups or subgroups, and projects.
- On GitLab Self-Managed and GitLab Dedicated: Administrators can also
  lock specific subgroups to **Always off**
  so that users with the Owner role cannot enable GitLab Duo in those subgroups.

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
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
  - Active GitLab Credits.

To lock GitLab Duo on for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **GitLab Duo availability**, select **Always on**.
1. Select **Save changes**.

GitLab Duo is locked on for all groups, subgroups, and projects.
Users with the Owner role for a group, subgroup, or project cannot turn GitLab Duo off.

## Lock GitLab Duo off for selected subgroups

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated, GitLab Dedicated for Government

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/22389) in GitLab 19.2 [with a flag](../../administration/feature_flags/_index.md) named `admin_duo_availability_namespace_overrides`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/246193) in GitLab 19.3. Feature flag `admin_duo_availability_namespace_overrides` removed.

As an administrator, you can lock specific subgroups to
**Always off** for GitLab Duo and GitLab Duo Agent Platform.
Users with the Owner role in those subgroups cannot enable GitLab Duo,
while other subgroups remain under owner control.

The lock applies to the subgroup and all its descendant groups and projects.
Users with the Owner role for the subgroup or its descendants cannot change this setting.
Affected owners see a message that GitLab Duo is locked by a parent group.

Only one lock can exist in any chain of ancestor and descendant groups.
When you lock a subgroup:

- If an ancestor group already has a lock, the lock is not applied.
  You must [clear the lock](#clear-the-lock-for-a-subgroup) from the ancestor group first.
- If one or more descendant subgroups already have admin locks, you are prompted to confirm.
  When you confirm, the locks on those descendant subgroups are cleared,
  and the lock is applied to the subgroup you selected.

### Lock a subgroup

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
  - Active GitLab Credits.

To lock GitLab Duo off for a subgroup:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select .
1. In the **Group Duo availability** section, select **Show groups**, then find the subgroup.
1. In the row for the subgroup, under **GitLab Duo availability**, select **Always off**.

### Clear the lock for a subgroup

Prerequisites:

- Administrator access.
- An instance with one of the following:
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
  - Active GitLab Credits.

To clear the admin lock for a subgroup:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select .
1. In the **Group Duo availability** section, find the subgroup.
1. In the row for the subgroup, select **Reset override**.

The subgroup returns to the instance default.
Users with the Owner role for the subgroup can now control GitLab Duo availability.

## Turn GitLab Duo on or off

On GitLab.com, a GitLab Duo seat belongs to the user it is assigned to, not to the
group that assigned it. Turning GitLab Duo off for a group prevents members from
using GitLab Duo features with that group's projects, but it does not revoke their
seats. Members can still use GitLab Duo with projects in other groups where it is
turned on.

For Code Suggestions in the IDE, when the repository cannot be resolved to a GitLab
project, GitLab uses the user's default namespace for GitLab Duo instead. If GitLab
Duo is turned off for that namespace, Code Suggestions is unavailable.

### On GitLab.com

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
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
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

### For earlier GitLab versions

For information on how to turn GitLab Duo on or off in earlier GitLab versions, see
[control GitLab Duo availability for earlier GitLab versions](turn_on_off_earlier.md).

## Turn Code Suggestions on or off

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/638481) in GitLab 19.7.

You can turn off Code Suggestions while the rest of GitLab Duo stays on.
When you turn off Code Suggestions, code completion and code generation stop working in the IDE,
and subgroups and projects cannot turn the setting back on.
GitLab Duo Chat, agents, and flows keep working.
If GitLab Duo availability is **Always off**, you cannot change this setting.

### On GitLab.com

#### For a top-level group

Prerequisites:

- The Owner role for the top-level group.

To turn Code Suggestions on or off for a top-level group:

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , turn the  toggle on or off.
1. Select **Save changes**.

#### For a subgroup

Prerequisites:

- The Owner role for the subgroup.

To turn Code Suggestions on or off for a subgroup:

1. In the top bar, select **Search or go to** and find your subgroup.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **GitLab Duo features**.
1. Under , turn the  toggle on or off.
1. Select **Save changes**.

If a parent group turned off Code Suggestions, you cannot change this setting.

### On GitLab Self-Managed

#### For an instance

Prerequisites:

- Administrator access.

To turn Code Suggestions on or off for an instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **Code Suggestions**, select or clear the **Allow Code Suggestions** checkbox.
1. Select **Save changes**.

#### For a group or subgroup

Prerequisites:

- The Owner role for the group or subgroup.

To turn Code Suggestions on or off for a group or subgroup:

1. In the top bar, select **Search or go to** and find your group or subgroup.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **GitLab Duo features**.
1. Under , turn the  toggle on or off.
1. Select **Save changes**.

If the instance or a parent group turned off Code Suggestions, you cannot change this setting.

On GitLab Self-Managed, the API does not check the group setting.
Only IDE extensions that check the project setting apply it.
To block all Code Suggestions requests, turn off the setting for the instance.

## Turn GitLab Duo Core on or off

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/538857) in GitLab 18.0.
- GitLab Duo availability settings and group, subgroup, and project controls [added](https://gitlab.com/gitlab-org/gitlab/-/issues/551895) in GitLab 18.2.
- GitLab Duo Non-Agentic Chat [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/201721) to GitLab Duo Core in GitLab 18.3.
- For top-level groups, the  checkbox [renamed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) to  in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Disabled by default.
  - [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/630145) in GitLab 19.7.

GitLab Duo Core is included with Premium and Ultimate subscriptions.

- If you are an existing customer from GitLab 17.11 or earlier, you must turn on features for GitLab Duo Core.
- If you are a new customer in GitLab 18.0 or later, GitLab Duo Core is automatically turned on and no further action is needed.

If you were an existing customer with a Premium or Ultimate subscription before May 15, 2025,
when you upgrade to GitLab 18.0 or later, to use GitLab Duo Core, you must turn it on.

### On GitLab.com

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
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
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
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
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
  - An active GitLab Duo Pro, Enterprise, or GitLab Duo Agent Platform Self-Hosted add-on with a paid license.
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
