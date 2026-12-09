# Organization access

Manage roles for products that belong to your organization.

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259770) as a [beta](../../policy/development_stages_support.md#beta) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `organization_access_ui`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

The  page lists the products that belong
to your organization. For each product, you can see who has a role, invite members,
change their roles, and remove them.
Each product has its own roles, separate from group and project roles.

Use the  page to manage access to products that belong to the whole organization,
instead of to a group or project.

## Artifact Central

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

- Access for users with the Artifact Admin role [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268954) in GitLab 19.7.

[Artifact Central](https://docs.gitlab.com/artifact-registry/) has four roles: Artifact Admin, Artifact Manager,
Artifact Contributor, and Artifact Viewer.
Group and project roles don't grant access to Artifact Central.
For what each role can do, see [Artifact Central roles](https://docs.gitlab.com/artifact-registry/#roles).

A role that you assign from  applies to every
repository in Artifact Central, and is called inherited access.
A role on a single repository is called direct access.
A user can be assigned roles with both inherited and direct access.
To learn more about role behavior when a user has roles with different scopes,
see [role scope](https://docs.gitlab.com/artifact-registry/#role-scope).

### Organization administrators and Artifact Admins

Two kinds of users can manage Artifact Central roles:

- [Organization administrators](_index.md#user-types-and-permissions).
  They manage Artifact Central access without an Artifact Central role.
- Users with the Artifact Admin role for Artifact Central.
  The Artifact Admin role on a single repository doesn't give access to the
   page.

Users with the Artifact Admin role can change roles and remove members,
but only organization administrators can invite members.
The actions you can take on a member appear in the member's row.
If you can't take an action, the row doesn't show it.

On GitLab Self-Managed, instance administrators can view the Artifact Central members list,
but can't invite, change, or remove members unless they also have the Artifact Admin role.

If an organization administrator's access comes from their user type, the members list shows
 instead of an Artifact Central role.
You can't change or remove this role from the members list, because it comes from the user type.
To change it, [change the user type](_index.md#manage-organization-administrator-access).

Artifact Central must always have at least one user with the Artifact Admin role.
Organization administrators don't count toward this minimum.
The last user with the Artifact Admin role can't leave, and you can't remove them or change their role.

### View Artifact Central members

View the members of Artifact Central to check who has access and which role each member has.

Prerequisites:

- One of the following:
  - Organization administrator access.
  - On GitLab Self-Managed, [instance administrator](_index.md#instance-and-organization-administrators) access.
    If [Admin Mode](../../administration/settings/sign_in_restrictions.md#admin-mode) is enabled for the instance,
    turn on **Admin Mode** for your session.
  - The Artifact Admin role.
- Artifact Central [turned on](https://docs.gitlab.com/artifact-registry/#enable-artifact-central) for your organization.

To view Artifact Central members:

1. In the left sidebar, select .
1. From the dropdown list, select the organization you want to go to.
1. In the left sidebar, select  > .
1. Select .

The list shows each member's role and the date they got access.
To find a member, in the search box, enter their name or username, or filter the list by
.

### Invite members to Artifact Central

Invite members to give organization users a role in Artifact Central.
You can invite only users who are already in the organization.

Prerequisites:

- Organization administrator access.
  Otherwise,  doesn't appear.

To invite members:

1. Go to the [Artifact Central members list](#view-artifact-central-members).
1. Select .
1. In , search for and select one or more users.
1. From the  dropdown list, select a role.
   The default role is Artifact Viewer.
   The  lists what the role can and can't do.
1. Select .

### Change a member's role in Artifact Central

Change a member's role to give them more or less access to Artifact Central.

Prerequisites:

- Organization administrator access, or the Artifact Admin role.

To change a member's role:

1. Go to the Artifact Central members list.
1. Next to the member, select  () > .
   You can also select the member's role.
1. In the  drawer, from the
    dropdown list, select a role.
1. Select .

### Remove a member from Artifact Central

Remove a member to take away their inherited access to Artifact Central.
If the member also has direct access to some repositories, you choose whether to remove that access too.
To remove your own role, [leave Artifact Central](#leave-artifact-central) instead.

Prerequisites:

- Organization administrator access, or the Artifact Admin role.

To remove a member:

1. Go to the Artifact Central members list.
1. Next to the member, select  () > .
1. If the member has direct access to repositories, select one of the following:
   - : The member loses access to every repository.
   - : The member keeps their direct access to repositories.
1. Select .

Artifact Central can take up to 60 seconds to apply the change.

### Leave Artifact Central

Leave Artifact Central to remove your own role.

Prerequisites:

- The Artifact Admin role, or organization administrator access and an Artifact Central role.
- If you have the Artifact Admin role, at least one other user with the Artifact Admin role.

To leave Artifact Central:

1. Go to the Artifact Central members list.
1. Next to your name, select  () > .
1. In the confirmation dialog, select .

Artifact Central can take up to 60 seconds to apply the change.
