# Organizations

Namespace hierarchy.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/409913) in GitLab 16.1 [with a feature flag](../../administration/feature_flags/_index.md) named `ui_for_organizations`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/issues/414592) in GitLab 19.5.
- [Enabled on GitLab Self-Managed and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278757) in GitLab 19.7.

> [!flag]
> The availability of this feature is controlled by a feature flag. For more information, see the history.

An organization is the top-level entity in the GitLab hierarchy. Each organization
contains one or more [top-level groups](../namespace/_index.md),
and all of their subgroups and projects.

An organization acts as an administration layer above those groups,
with a dedicated **Organization Admin** area where you can administer organization
settings and manage users.

For more information about the state of organization development,
see [epic 9265](https://gitlab.com/groups/gitlab-org/-/epics/9265).

How you get an organization depends on your offering:

- On GitLab Self-Managed and GitLab Dedicated, your instance already has an organization,
  the [default organization](#the-default-organization-on-gitlab-self-managed-and-gitlab-dedicated).
  It contains every user, group, and project on the instance.
  You do not need to create an organization or transfer groups.
- On GitLab.com, you must [create an organization](#create-an-organization)
  and transfer your top-level groups into it.
  Creating an organization is in closed beta, and available by invitation only
  to a limited set of beta participants.

## Create an organization

- Offering: GitLab.com
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/247436) in GitLab 19.3 [with a feature flag](../../administration/feature_flags/_index.md) named `org_stage_beta`. Disabled by default.

Create an organization from an existing top-level group.

Prerequisites:

- The Owner role for the top-level group you start from,
  and for any other top-level group you want to include.

To create an organization from an existing top-level group:

1. In the top bar, select **Search or go to** and find your group. This group must be at the top level.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Advanced**.
1. In the **Create an organization** section, select **Create organization**.
1. Optional. To change the default name of your organization, select **Edit organization name** () and enter a name. You can change the name as needed in the next step.
1. Optional. If you have the Owner role for multiple top-level groups, in the
   **Assign top-level groups** confirmation dialog, drag those groups into the organization container.
   Groups you do not assign are not included.
1. Select **Continue**.
1. In the **Confirm your organization** confirmation dialog, review the proposed structure.
1. Select **Confirm**.

After you confirm your organization structure:

- Your groups and projects transfer into the organization asynchronously.
- Users who are members of a transferred group or project become organization members.
- You receive an email when the transfer is ready. Larger groups take longer to transfer.
- Any user with the Owner role in all of the transferred top-level groups becomes an organization administrator.
  Users who get the Owner role after the transfer do not become organization administrators.
  To make them organization administrators, see [manage organization administrator access](#manage-organization-administrator-access).
- Links to [security policy projects](../application_security/policies/enforcement/security_policy_projects.md#link-to-a-security-policy-project)
  that cross the boundary of a transferred top-level group are removed.

You can change the organization name, URL, description, visibility, and avatar later from the **Organization Admin** area.

> [!note]
> After you confirm your organization structure, you cannot add or remove top-level groups yourself. If you want to add additional top-level groups to your organization after confirmation, contact support for help.
> You also cannot delete the organization while it holds groups or projects.
> If you must make changes, [contact support](https://support.gitlab.com/).

## Go to your organization

If you are a member of one or more organizations, you can go to any of them from the
**Organizations** page. To access an organization:

1. In the left sidebar, select **Organizations**.
1. From the list, select the organization you want to go to.

## Organization URLs

Organization pages, such as the overview and dashboards, are addressed under `/o/<organization-path>/`.
For example, `https://gitlab.example.com/o/my-org/-/overview`.

Groups and projects keep their own URLs, also after you transfer them into an organization.
Links to a group, project or user profile in the form `/o/<organization-path>/<path>` redirect to that URL.

Because `o` is a reserved path, no top-level group can use `o` as its path.

The default organization is an exception for groups, projects, and user profiles.
Their URLs are not scoped to the organization, for example `https://gitlab.example.com/my-group/my-project`.
The default organization's own pages are still under `/o/<organization-path>/`,
for example `https://gitlab.example.com/o/default/-/overview`.

## The default organization

Every GitLab instance has one default organization.
Every account starts in the default organization.
The default organization cannot be deleted.

On GitLab.com, you leave the default organization when your top-level group moves into an organization of your own.

### The default organization on GitLab Self-Managed and GitLab Dedicated

On GitLab Self-Managed and GitLab Dedicated, the default organization is the only organization on the instance.
On a new instance, the administrator account created during installation is an organization administrator.

In the default organization, organization administrators can:

- Change the organization name, URL, description, visibility, and avatar.
- View organization users.
- Change whether a user is an organization regular user or an organization administrator.
- Manage integration defaults.

You cannot:

- Create another organization.
- Transfer a top-level group into or out of the default organization.
- Remove a user from the default organization, or leave the default organization.

## User types and permissions

An organization has two user types, organization administrator and organization regular user.

A user type describes a person's relationship to the organization.
For an organization regular user, group and project roles govern access to groups and projects.
Organization administrators have full access to all groups and projects inside the organization.

The following table lists the actions available to each user type:

| Action | Organization administrator | Organization regular user |
|--------|----------------------------|-------------------|
| View the organization | Yes | Yes |
| Create a group | Yes | Yes |
| Update the organization | Yes | No |
| Access the **Organization Admin** area | Yes | No |
| View organization users | Yes | No |
| Manage organization membership[^remove-default-org] | Yes | No |
| Manage integration defaults | Yes | No |
| Transfer a top-level group into the organization[^transfer-default-org] | Yes | No |
| Leave the organization[^leave-default-org] | Yes | Yes |
| Purchase organization-scoped products | Yes | No |
| [Assign organization product roles](organization_access.md) | Yes | No[^product-roles] |
| Manage all groups and projects[^owner-role] | Yes | No |

[^product-roles]: An organization regular user with the Artifact Admin role can change and remove
    Artifact Central roles, but cannot invite members.
[^remove-default-org]: On GitLab Self-Managed and GitLab Dedicated, you cannot remove users from the default organization.
[^transfer-default-org]: Not available on GitLab Self-Managed and GitLab Dedicated.
[^leave-default-org]: On GitLab Self-Managed and GitLab Dedicated, you cannot leave the default organization.
[^owner-role]: Organization administrators implicitly have the Owner role in all groups and projects
    in the organization. They don't appear in the group or project members list.

### Group and project roles

Inside an organization, [default roles and permissions](../permissions.md#default-roles)
still control access to groups and projects.

When a top-level group transfers into an organization, its group and project members
become organization users.
They keep their pre-existing roles and permissions.

## Instance and organization administrators

Instance administrators can manage every organization on the instance.
When an instance administrator and an organization administrator take conflicting actions,
the instance administrator's action takes precedence.

Organization administrators manage their own organization without an instance administrator.
Each organization must have at least one organization administrator.
You cannot remove the last organization administrator or change their user type.

| Administrator              | Scope                      | On GitLab.com               | On GitLab Self-Managed and GitLab Dedicated             |
|----------------------------|----------------------------|-----------------------------|---------------------------------------------------------|
| Instance administrator     | The entire GitLab instance | An internal GitLab team member        | Often the same person as the organization administrator |
| Organization administrator | One organization           | A user in your organization | Often the same person as the instance administrator     |

### Administrator access on GitLab Self-Managed and GitLab Dedicated

On GitLab Self-Managed and GitLab Dedicated, instance administrators can do everything organization administrators can.
Both can manage any group or project on the instance.
Only instance administrators can manage user accounts and instance settings.
If [Admin Mode](../../administration/settings/sign_in_restrictions.md#admin-mode) is enabled for the instance,
instance administrators must turn on Admin Mode for their session to have organization administrator access.

| Action                                                                  | Instance administrator | Organization administrator |
|-------------------------------------------------------------------------|------------------------|----------------------------|
| Owner-level access to all groups and projects, regardless of membership | Yes            | Yes                |
| Access the  area                    | Yes            | Yes                |
| View the list of users                                                  | Yes            | Yes                |
| Change a user's organization user type                                  | Yes            | Yes                |
| Access the  area                     | Yes            | No                 |
| Search users by private email                                           | Yes            | No                 |
| Create, edit, or delete user accounts                                   | Yes            | No                 |
| Block, deactivate, ban, or approve users                                | Yes            | No                 |
| Impersonate users                                                       | Yes            | No                 |
| Grant administrator or auditor access[^auditor-tier]                    | Yes            | No                 |
| Change instance settings                                                | Yes            | No                 |

[^auditor-tier]: [Auditor access](../../administration/auditor_users.md) is available only in GitLab Premium and Ultimate.

Give the organization administrator user type to users who must manage any group or project
without membership, but must not manage user accounts or the instance.
For example, engineering managers, or platform teams that standardize CI/CD settings across projects, often need this access.

Owner-level access includes deleting groups and projects, reading private repositories,
and changing CI/CD variables.
For the full list, see [roles and permissions](../permissions.md).
Give the organization administrator user type only to users you trust with that access.

### View organizations

View organizations in your GitLab instance.

Prerequisites:

- Instance administrator access.

To view all organizations:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Instance overview** > **Organizations**.

## Manage organization membership

Use the **Organization Admin** area to add organization users, change their user type, and remove them.

Prerequisites:

- Organization administrator access.

### View organization users

To view the users in your organization:

1. In the left sidebar, select **Organizations**.
1. From the list, select the organization you want to go to.
1. In the left sidebar, select **Manage organization**. The **Organization Admin** area opens.
1. Select **Organization overview** > **Users**.

### Add a user to an organization

To add a user to an organization:

1. In the left sidebar, select **Organizations**.
1. From the list, select the organization you want to go to.
1. In the left sidebar, select **Manage organization**. The **Organization Admin** area opens.
1. Select **Organization overview** > **Users**.
1. Select **Invite organization user**.
1. In **GitLab usernames**, search for and select one or more users by username.
1. Under **Organization user type**, select one of the following:
   - **Organization regular user**: Grants a user access to groups and projects they are a member of.
   - **Organization administrator**: Grants access to all groups, projects, users, features, and the **Organization Admin** area.
1. Select **Invite**.

You can also add a user to an organization by adding them to a group or project in the organization.

### Manage organization administrator access

To change whether a user is an organization regular user or an organization administrator:

1. In the left sidebar, select **Organizations**.
1. From the list, select the organization you want to go to.
1. In the left sidebar, select **Manage organization**. The **Organization Admin** area opens.
1. Select **Organization overview** > **Users**.
1. Next to the user, select **Edit**.
1. Under **Organization user type**, select one of the following:
   - **Organization regular user**: Grants a user access to groups and projects they are a member of.
   - **Organization administrator**: Grants access to all groups, projects, users, features, and the **Organization Admin** area.
1. Select **Save changes**.

### Remove a user from an organization

When you remove a user from an organization, they are also removed from all groups
and projects in the organization.

On GitLab Self-Managed and GitLab Dedicated, you cannot remove a user from the default organization.
To remove a user's access to the instance, an instance administrator must
[block](../../administration/moderate_users.md#block-a-user) or [delete](../../administration/admin_area.md#delete-a-user) the user.

To remove a user from an organization:

1. In the left sidebar, select **Organizations**.
1. From the list, select the organization you want to go to.
1. In the left sidebar, select **Manage organization**. The **Organization Admin** area opens.
1. Select **Organization overview** > **Users**.
1. Next to the user, select the vertical ellipsis () > **Remove from organization**.
1. In the confirmation dialog, select **Remove**.

## Manage integration defaults

To manage integration defaults for your organization, see [configure default settings for an integration](../../administration/settings/project_integration_management.md#in-the-organization-admin-area).

## Change organization settings

Change the name, description, avatar, URL, or visibility of an organization.

Prerequisites:

- Organization administrator access.

### Change the organization name, description, or avatar

To change the organization name, description, or avatar:

1. In the left sidebar, select .
1. From the list, select the organization you want to go to.
1. In the left sidebar, select . The  area opens.
1. In the left sidebar, select  > .
1. Change the organization name, description, or avatar.
1. Select .

### Change the organization URL

When you change the organization URL, the URL of organization pages, such as the overview, changes.
Group and project URLs do not change.

To change the organization URL:

1. In the left sidebar, select .
1. From the list, select the organization you want to go to.
1. In the left sidebar, select . The  area opens.
1. In the left sidebar, select  > .
1. Expand .
1. Under , enter the new path.
1. Select .

### Change the organization visibility

To change the organization visibility:

1. In the left sidebar, select .
1. From the list, select the organization you want to go to.
1. In the left sidebar, select . The  area opens.
1. In the left sidebar, select  > .
1. Expand .
1. Under , select  or .
   Visibility levels that are more restrictive than a group in the organization are not available.
1. Select .

## Organization visibility

An organization is either public or private.
Internal visibility is not available for organizations.

| Visibility | Who can view the organization | Group and project visibility allowed |
|------------|-------------------------------|--------------------------------------|
| Public | Everyone | Public and private |
| Private | Organization users only | Private |

An organization cannot be more restrictive than the groups it contains.
For example, you cannot make an organization private while it holds a public group.

On GitLab Self-Managed and GitLab Dedicated, every user is an organization user of the default organization.
If you make the default organization private, users who are not signed in cannot view it.
Signed-in users can still view it.

## Supported Markdown for organization description

The organization description field supports a limited subset of [GitLab Flavored Markdown](../markdown.md), including:

- [Emphasis](../markdown.md#emphasis)
- [Links](../markdown.md#links)
- [Superscripts / Subscripts](../markdown.md#superscripts-and-subscripts)
