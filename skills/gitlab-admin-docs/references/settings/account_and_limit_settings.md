# Account and limit settings

Configure the maximum number of projects users can create on GitLab Self-Managed. Configure size limits for attachments, pushes, and repository size.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

GitLab administrators can configure project and account limits on their instance, like:

- The number of projects a user can create.
- Size limits on attachments, pushes, and repositories.
- Session duration and expiration.
- Access token settings, such as expiration and prefixes.
- User privacy and deletion settings.
- Creation rules for organizations and top-level groups.

## Default projects limit

You can configure the default maximum number of projects new users can create in their
personal namespace. This limit affects only new user accounts created after you change
the setting. This setting is not retroactive for existing users, but you can separately edit
the [project limits for existing users](#projects-limit-for-a-user).

To configure the maximum number of projects in personal namespaces for new users:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Increase or decrease that **Default projects limit** value.

If you set **Default projects limit** to 0, users are not allowed to create projects
in their personal namespace. However, projects can still be created in a group.

### Projects limit for a user

You can edit a specific user, and change the maximum number of projects this user
can create in their personal namespace:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Instance overview** > **Users**.
1. From the list of users, select a user.
1. Select **Edit**.
1. Increase or decrease the **Projects limit** value.

## Max attachment size

The maximum file size for attachments in GitLab comments and replies is 100 MB.
This limit also applies to files you upload to a repository through the GitLab UI.
To change the maximum attachment size:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Increase or decrease by changing the value in **Maximum attachment size (MiB)**.

If you choose a size larger than the configured value for the web server,
you may receive errors. For more information, see the [troubleshooting section](#troubleshooting).

For GitLab.com repository size limits, see [accounts and limit settings](../../user/gitlab_com/_index.md#account-and-limit-settings).

## Max push size

You can change the maximum push size for your instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Increase or decrease by changing the value in **Maximum push size (MiB)**.

For GitLab.com push size limits, see [accounts and limit settings](../../user/gitlab_com/_index.md#account-and-limit-settings).

> [!note]
> When you [add files to a repository](../../user/project/repository/web_editor.md#create-a-file)
> through the web UI, the maximum attachment size is the limiting factor. This happens
> because the web server
> must receive the file before GitLab can generate the commit.
> Use [Git LFS](../../topics/git/lfs/_index.md) to add large files to a repository.
> This setting does not apply when pushing Git LFS objects.

## Repository size limit

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Repositories in your GitLab instance can grow quickly, especially if you are
using LFS. Their size can grow exponentially, rapidly consuming available storage.
To prevent this from happening, you can set a hard limit for your repositories' size.
This limit can be set globally, per group, or per project, with per project limits
taking the highest priority.

The repository size limit applies to both private and public projects. It includes repository files and Git LFS objects (even when stored in external object storage), but does not include:

- Artifacts
- Containers
- Packages
- Snippets
- Uploads
- Wikis

Numerous use cases exist where you might set up a limit for repository size.
For instance, consider the following workflow:

1. Your team develops apps which require large files to be stored in
   the application repository.
1. Although you have enabled [Git LFS](../../topics/git/lfs/_index.md)
   for your project, your storage has grown significantly.
1. Before you exceed available storage, you set up a limit of 10 GB
   per repository.

On GitLab Self-Managed and GitLab Dedicated, only a GitLab administrator can set those limits. Setting the limit to `0` means
there are no restrictions. For GitLab.com repository size limits, see
[accounts and limit settings](../../user/gitlab_com/_index.md#account-and-limit-settings).

These settings can be found in:

- Each project's settings:
  1. From the Project's homepage, go to **Settings** > **General**.
  1. Fill in the **Repository size limit (MiB)** field in the **Naming, topics, avatar** section.
  1. Select **Save changes**.
- Each group's settings:
  1. From the Group's homepage, go to **Settings** > **General**.
  1. Fill in the **Repository size limit (MiB)** field in the **Naming, visibility** section.
  1. Select **Save changes**.
- GitLab global settings:
  1. In the upper-right corner, select **Admin**.
  1. Select **Settings** > **General**.
  1. Expand the **Account and limit** section.
  1. Fill in the **Size limit per repository (MiB)** field.
  1. Select **Save changes**.

The first push of a new project, including LFS objects, is checked for size.
If the sum of their sizes exceeds the maximum allowed repository size, the push
is rejected.

### Check repository size

To determine if a project is nearing its configured repository size limit:

1. [View your storage usage](../../user/storage_usage_quotas.md#view-storage).
   The **Repository** size includes both Git repository files and
   [Git LFS](../../topics/git/lfs/_index.md) objects.
1. Compare the current usage to your configured repository size limit to estimate
   remaining capacity.

You can also use the [Projects API](../../api/projects.md) to retrieve repository
statistics.

To reduce repository size, see
[methods to reduce repository size](../../user/project/repository/repository_size.md#methods-to-reduce-repository-size).

## Session duration

### Customize the default session duration

You can change how long users can remain signed in without activity.

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Fill in the **Session duration (minutes)** field.
   > [!warning]
   > Setting **Session duration (minutes)** to `0` breaks your GitLab instance.
   > For more information, see [issue 19469](https://gitlab.com/gitlab-org/gitlab/-/issues/19469).
1. Select **Save changes**.
1. Restart GitLab to apply the changes.
   > [!note]
   > For GitLab Dedicated, submit a [support ticket](https://support.gitlab.com/hc/en-us/requests/new?ticket_form_id=4414917877650) to request a restart of your instance.

If the [**Remember me** option](#configure-the-remember-me-option) is enabled, users can select the **Remember me** checkbox on sign-in.
When their session ends, GitLab signs them in again on that browser if they return
within two weeks of their last sign-in.

For details, see [cookies used for sign-in](../../user/profile/_index.md#cookies-used-for-sign-in).

### Set sessions to expire from creation date

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/395038) in GitLab 18.0 with a [flag](../feature_flags/_index.md) named `session_expire_from_init`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/198734) in GitLab 18.3. Feature flag `session_expire_from_init` removed.

By default, sessions expire a set amount of time after the session becomes inactive. Instead, you can configure sessions to expire a set amount of time after the session is created.

When the session duration is met, the session ends and the user is signed out even if:

- The user is still actively using the session.
- The user selected [**Remember me**](#configure-the-remember-me-option) during sign in.

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Select the **Expire session from creation date** checkbox.

After a session ends, a window prompts the user to sign in again.

### Sign-in prompt on SAML instances

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257368) in GitLab 19.6 [with a flag](../feature_flags/_index.md) named `session_expire_modal_on_saml_instances`. Enabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

On instances with SAML configured, users are prompted to sign in again after their session
expires from inactivity. Without the prompt, pages can show stale data or stop responding,
with no error.

If a user selects [**Remember me**](#configure-the-remember-me-option) when signing in, they can
keep their session alive without a prompt by keeping GitLab open in their browser.

Users are prompted again after their remember me session expires, or after you turn off
**Allow users to extend their session**. Users must reload open pages to pick up changes to this
setting.

### Configure the Remember me option

Users can select the **Remember me** checkbox on sign-in.
When their session ends, GitLab signs them in again on that browser if they return
within two weeks of their last sign-in.
Each automatic sign-in starts a new two-week period.
While a session is active, the period does not restart.
The **Remember me** checkbox on the sign-in page is not available when sessions
[expire from the creation date](#set-sessions-to-expire-from-creation-date).
Turn off the **Remember me** setting to expire sessions for security or compliance purposes.
Turning off this setting ensures users' sessions expire after the
number of minutes of inactivity set when you [customize your session duration](#customize-the-default-session-duration).

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Select or clear the **Remember me** checkbox to turn this setting on or off.

### Customize session duration for Git Operations when 2FA is enabled

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/296669) in GitLab 13.9 with a [flag](../feature_flags/_index.md) named `two_factor_for_cli`. Disabled by default. This feature flag also affects [2FA for Git over SSH operations](../../security/two_factor_authentication.md#2fa-for-git-over-ssh-operations).

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history. This feature is not ready for production use.

GitLab administrators can choose to customize the session duration (in minutes) for Git operations
when 2FA is enabled. The default is 15 and this can be set to a value between 1 and 10080.

To set a limit on how long these sessions are valid:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. Fill in the **Session duration for Git operations when 2FA is enabled (minutes)** field.
1. Select **Save changes**.

## Allow top-level group Owners to create service accounts

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/163726) in GitLab 17.5 [with a feature flag](../feature_flags/_index.md) named `allow_top_level_group_owners_to_create_service_accounts` for GitLab Self-Managed. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/172502) in GitLab 17.6. Feature flag `allow_top_level_group_owners_to_create_service_accounts` removed.

By default, only administrators can create service accounts. You can configure GitLab to also
allow top-level group Owners to create service accounts.

Prerequisites:

- You must have administrator access.

To allow top-level group Owners to create service accounts:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Under **Service account creation**, select the **Allow top-level group owners to create Service accounts** checkbox.
1. Select **Save changes**.

## Require expiration dates for new access tokens

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/470192) in GitLab 17.3.

Prerequisites:

- You must be an administrator.

You can require all new access tokens to have an expiration date.
This setting is turned on by default and applies to:

- Personal access tokens for non-service account users.
- Group access tokens.
- Project access tokens.
- Impersonation tokens.

For personal access tokens for service accounts, use the `service_access_tokens_expiration_enforced`
setting in the [Application settings API](../../api/settings.md).

To require expiration dates for new access tokens:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Select the **Require expiration date** checkbox.
1. Select **Save changes**.

When you require expiration dates for new access tokens:

- Users must set an expiration date that does not exceed the allowed lifetime for new access tokens.
- To control the maximum access token lifetime, use the [**Limit the lifetime of access tokens** setting](#limit-the-lifetime-of-access-tokens).

## Inactive project and group access token retention period

- Offering: GitLab Self-Managed, GitLab Dedicated

By default, GitLab deletes group and project access tokens and their [token family](../../api/personal_access_tokens.md#automatic-reuse-detection)
30 days after the last active token in the token family becomes inactive. This deletion removes all
tokens in the token family and the associated bot user, and moves any bot contributions to a
[ghost user](../../user/profile/account/delete_account.md#associated-records).

Prerequisites:

- Administrator access.

To modify the retention period for inactive tokens:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. In the **Inactive project and group access token retention period** text box, modify the retention period.
   - If a number is defined, GitLab deletes a token family after all of its tokens are
     inactive for the specified number of days.
   - If the field is blank, inactive tokens are never deleted.
1. Select **Save changes**.

You can also use the [application settings API](../../api/settings.md) to modify the `inactive_resource_access_tokens_delete_after_days` attribute.

## Personal access token prefix

You can specify a prefix for personal access tokens. Benefits of using a custom prefix include:

- Tokens are distinct and identifiable.
- Leaked tokens are more easily identifiable during security scans.
- Reduced risk of token confusion between different instances.

The default prefix for personal access tokens is `glpat-` but administrators can change it.
[Project access tokens](../../user/project/settings/project_access_tokens.md) and
[group access tokens](../../user/group/settings/group_access_tokens.md) also inherit this prefix.

> [!warning]
> By default, client-side secret detection, secret push protection, and pipeline secret detection do
> not detect tokens that have a custom prefix. This might result in an increase in false negatives.
> However, you can
> [customize pipeline secret detection](../../user/application_security/secret_detection/pipeline/configure.md#customize-analyzer-rulesets)
> to detect these tokens.

### Set a prefix

To change the default global prefix:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. Fill in the **Personal access token prefix** field.
1. Select **Save changes**.

You can also configure the prefix by using the
[settings API](../../api/settings.md).

## Instance token prefix

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/179852) in GitLab 17.10 [with a feature flag](../feature_flags/_index.md) named `custom_prefix_for_all_token_types`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

You can set a custom prefix that is prepended to all tokens generated on your instance. Benefits of
using a custom prefix include:

- Tokens are distinct and identifiable.
- Leaked tokens are more easily identifiable during security scans.
- Reduced risk of token confusion between different instances.

GitLab adds the instance token prefix and a hyphen in front of the standard token prefix.
For example, with the instance token prefix `example`, personal access tokens start with `example-glpat-`.
Client-side secret detection, secret push protection, and pipeline secret detection detect these tokens.

If you set an instance token prefix, new personal, project, and group access tokens ignore the
[personal access token prefix](#personal-access-token-prefix).

Custom token prefixes apply only to the following tokens:

- [CI/CD Job Tokens](../../security/tokens/_index.md#cicd-job-tokens) in the JWT format
- [Cluster agent tokens](../../security/tokens/_index.md#gitlab-cluster-agent-tokens)
- [Deploy tokens](../../user/project/deploy_tokens/_index.md)
- [Feature flags client tokens](../../operations/feature_flags.md#get-access-credentials)
- [Feed tokens](../../security/tokens/_index.md#feed-token)
- [Health check access tokens](../../security/tokens/_index.md#token-prefixes)
- [Incoming email tokens](../../security/tokens/_index.md#incoming-email-token)
- [Job-scoped runner tokens](../../security/tokens/_index.md#token-prefixes)
- [OAuth application secrets](../../integration/oauth_provider.md)
- [Personal access tokens](../../user/profile/personal_access_tokens.md)
- [Pipeline trigger tokens](../../ci/triggers/_index.md#create-a-pipeline-trigger-token)
- [Runner authentication tokens](../../security/tokens/_index.md#runner-authentication-tokens),
  except tokens of runners registered with a registration token, which start with `glrtr-`
- [Runner controller tokens](../../api/runner_controller_tokens.md)
- [SCIM tokens](../../security/tokens/_index.md#token-prefixes)
- [Workspace tokens](../../security/tokens/_index.md#workspace-token)

GitLab Runner 19.5 and later recognize runner authentication tokens and CI/CD job tokens that have an instance token prefix.
With earlier versions, running `gitlab-runner unregister` on one host deletes the runner for every host that shares it.
Different runners can also share caches and build directories.

Prerequisites:

- Administrator access.
- GitLab Runner 19.5 or later.

To set a custom token prefix:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. In the **Instance token prefix** field, enter your custom prefix.
1. Select **Save changes**.

`gl` is a reserved prefix.
Instances that saved their application settings before GitLab changed the default instance token prefix from `gl` to no prefix still have `gl` stored as the value.
GitLab now treats a stored `gl` value the same as no prefix, so you cannot set the instance token prefix to `gl`.

## Limit the lifetime of access tokens

- Tier: Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/issues/461901) the maximum allowable lifetime limit to an increased value of 400 days in GitLab 17.6 [with a feature flag](../feature_flags/_index.md) named `buffered_token_expiration_limit`. Disabled by default.

> [!flag]
> The availability of the extended maximum allowable lifetime limit is controlled by a feature flag.
> For more information, see the history.
> The feature flag is not available on GitLab Dedicated.

Users can optionally specify a maximum lifetime in days for
access tokens. This includes [personal](../../user/profile/personal_access_tokens.md),
[group](../../user/group/settings/group_access_tokens.md), and [project](../../user/project/settings/project_access_tokens.md) access tokens.
This lifetime is not a requirement, and can be set to any value greater than 0 and less than or equal to:

- 365 days by default.
- 400 days, if you enable the `buffered_token_expiration_limit` feature flag.
  This extended limit is not available on GitLab Dedicated.

If you leave this setting blank and **Require expiration date** is selected,
the default allowable lifetime of new access tokens is:

- 365 days by default.
- 400 days, if you enable the `buffered_token_expiration_limit` feature flag.
  This extended limit is not available on GitLab Dedicated.

If you leave this setting blank and **Require expiration date** is cleared,
new access tokens have no maximum lifetime.

Access tokens are the only tokens needed for programmatic access to GitLab.
However, organizations with security requirements may want to enforce more protection by
requiring the regular rotation of these tokens.

### Set a lifetime

Only a GitLab administrator can set a lifetime.

To set a lifetime on how long access tokens are valid:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. Fill in the **Maximum allowable lifetime for access tokens (days)** field.
1. Select **Save changes**.

After you set or change a lifetime for access tokens, GitLab:

- Applies the lifetime for new personal access tokens, and requires users to set an expiration date
  and a date no later than the allowed lifetime.
- After three hours, revokes old tokens with no expiration date or with a lifetime longer than the
  allowed lifetime. Three hours is given to allow administrators to change the allowed lifetime,
  or remove it, before revocation takes place.

Revocation applies to existing personal, group, and project access tokens, even when you set a
lifetime for the first time. For example, if you set a lifetime of 90 days, GitLab revokes tokens
that expire more than 90 days after the revocation runs. Tokens that expire in 90 days or less
keep working until their expiration date.

Affected users receive an email that lists their revoked personal access tokens.
No email is sent for revoked group or project access tokens.

To check which tokens would be revoked before you set a lifetime, use the
[personal access tokens API](../../api/personal_access_tokens.md#list-all-personal-access-tokens)
with `state=active` and `expires_after` set to the lifetime plus one day.
For example, for a lifetime of 90 days, set `expires_after` to the date 91 days from today.

## Limit the lifetime of SSH keys

- Tier: Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Users can optionally specify a lifetime for
[SSH keys](../../user/ssh.md).
This lifetime is not a requirement, and can be set to any arbitrary number of days.

SSH keys are user credentials to access GitLab.
However, organizations with security requirements may want to enforce more protection by
requiring the regular rotation of these keys.

### Set a lifetime

Only a GitLab administrator can set a lifetime. Leaving it empty means
there are no restrictions.

To set a lifetime on how long SSH keys are valid:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. Fill in the **Maximum allowable lifetime for SSH keys (days)** field.
1. Select **Save changes**.

After a lifetime for SSH keys is set, GitLab:

- Requires users to set an expiration date that is no later than the allowed lifetime on new SSH keys. The maximum allowed lifetime is:
  - 365 days by default.
  - 400 days, if you enable the `buffered_token_expiration_limit` feature flag.
    This extended limit is not available on GitLab Dedicated.
- Applies the lifetime restriction to existing SSH keys. Keys with no expiry or a lifetime
  greater than the maximum immediately become invalid.

> [!note]
> When a user's SSH key becomes invalid they can delete and re-add the same key again.

## User OAuth applications setting

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

Prerequisites:

- You must be an administrator.

The **User OAuth applications** setting controls whether users can register applications to use GitLab
as an OAuth provider. This setting affects OAuth applications owned by users, but does not affect OAuth
applications owned by groups.

To turn the **User OAuth applications** setting on or off:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. Select or clear the **User OAuth applications** checkbox.
1. Select **Save changes**.

### Limit the lifetime of OAuth access tokens

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/237354) in GitLab 19.1.

By default, OAuth access tokens expire after two hours (7200 seconds). Instance administrators
can configure a custom lifetime for OAuth access tokens.

The minimum value is 300 seconds (5 minutes). When unset, the default of 7200 seconds (2 hours)
applies. This setting applies to all new OAuth access tokens issued by the instance.

Prerequisites:

- You must be an administrator.

To set a lifetime for OAuth access tokens:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand the **Account and limit** section.
1. Fill in the **OAuth access token lifetime (seconds)** field.
1. Select **Save changes**.

You can also configure this setting by using the
[application settings API](../../api/settings.md) with the `oauth_access_token_expires_in` attribute.

### Turn off OAuth dynamic client registration

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/248615) in GitLab 19.3.

OAuth clients, such as MCP clients and AI tools, use OAuth dynamic client registration (DCR)
to automatically register applications by sending a request to `POST /oauth/register`.
By default, DCR is enabled.

When you turn off DCR, the following outcomes apply to OAuth clients:

- OAuth clients cannot register applications automatically.
  Clients must use a pre-registered OAuth application instead.
- GitLab deletes dynamically registered OAuth applications and revokes their access tokens and grants.

Prerequisites:

- You must be an administrator.

To turn off OAuth dynamic client registration, use the
[application settings API](../../api/settings.md) to set the
`dynamic_client_registration_enabled` attribute to `false`.

## Disable user profile name changes

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

To maintain integrity of user details in [audit events](../compliance/audit_event_reports.md),
GitLab administrators can prevent users from changing their profile name.

To do this:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Select **Prevent users from changing their profile name**.

When selected, GitLab administrators can still update usernames in the
[**Admin** area](../admin_area.md#administering-users) or the
[API](../../api/users.md#modify-a-user).

## Prevent users from creating organizations

- Status: Experiment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/423302) in GitLab 16.7 [with a feature flag](../feature_flags/_index.md) named `ui_for_organizations`. Disabled by default.

> [!flag]
> On GitLab Self-Managed, by default this feature is not available. To make it available, an administrator
> can [enable the feature flag](../feature_flags/_index.md) named `ui_for_organizations`. On GitLab.com and GitLab Dedicated,
> this feature is not available. This feature is not ready for production use.

By default, users can create organizations. GitLab administrators can prevent users from creating organizations.

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Clear the **Allow users to create organizations** checkbox.

## Prevent new users from creating top-level groups

By default, new users can create top-level groups. GitLab administrators can prevent new users from creating top-level groups:

- In the GitLab UI, with the steps in this section.
- With the [Application settings API](../../api/settings.md#update-application-settings).

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Clear the **Allow new users to create top-level groups** checkbox.

> [!note]
> This setting applies only to users added after you turn off the setting. Existing users
> can still create top-level groups.

## Prevent non-members from creating projects and groups

By default, users with the Guest role can create projects and groups.
GitLab administrators can prevent this behavior:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Clear the **Allow users with up to Guest role to create groups and personal projects** checkbox.
1. Select **Save changes**.

## Prevent users from making their profiles private

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/421310) in GitLab 17.1 [with a feature flag](../feature_flags/_index.md) named `disallow_private_profiles`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/427400) in GitLab 17.9. Feature flag `disallow_private_profiles` removed.

By default, users can make their profiles private.
GitLab administrators can disable this setting to require all user profiles to be public.
This setting does not affect [internal users](../internal_users.md) (sometimes referred to as "bots").

To prevent users from making their profiles private:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Clear the **Allow users to make their profiles private** checkbox.
1. Select **Save changes**.

When you turn off this setting:

- All private user profiles become public.
- The option to [set profiles of new users to private by default](#set-profiles-of-new-users-to-private-by-default)
  is also turned off.

When you re-enable this setting, the user's
[previously set profile visibility](../../user/profile/_index.md#make-your-user-profile-page-private) is selected.

## Set profiles of new users to private by default

By default, newly created users have a public profile. GitLab administrators can set new users to have a private profile by default:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Select the **Make new users' profiles private by default** checkbox.
1. Select **Save changes**.

> [!note]
> If [**Allow users to make their profiles private**](#prevent-users-from-making-their-profiles-private) is disabled, this setting is also disabled.

## Prevent users from deleting their accounts

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

By default, users can delete their own accounts. GitLab administrators can prevent
users from deleting their own accounts:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Clear the **Allows users to delete their own accounts** checkbox.

## Automatically accept achievements for all users

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/607750) in GitLab 19.4.

By default, users must explicitly accept an [achievement](../../user/profile/achievements.md) before it appears on
their user profile. Instead, you can configure a setting to automatically accept newly awarded achievements for all
users on the instance.

When turned on, new achievements are accepted immediately and displayed on the recipient's user profile. GitLab
still sends an email notification for the achievement, but the email no longer contains an acceptance link.
This setting does not apply to achievements awarded before the setting was turned on.

Recipients can still [hide the achievement from their profile](../../user/profile/achievements.md#change-visibility-of-specific-achievements).

To automatically accept achievements for all users:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **General**.
1. Expand **Account and limit**.
1. Select the **Automatically accept achievements for all users** checkbox.
1. Select **Save changes**.

## Troubleshooting

- Offering: GitLab Self-Managed

### 413 Request Entity Too Large

When attaching a file to a comment or reply in GitLab, the [max attachment size](#max-attachment-size)
is probably larger than the web server's allowed value.

To increase the max attachment size to 200 MB in a Linux package install:

1. Add this line to `/etc/gitlab/gitlab.rb`:

   ```ruby
   nginx['client_max_body_size'] = "200m"
   ```

1. Increase the max attachment size.

### This repository has exceeded its size limit

If you receive intermittent push errors in your [Rails exceptions log](../logs/_index.md#exceptions_jsonlog), like this:

```plaintext
Your push to this repository cannot be completed because this repository has exceeded the allocated storage for your project.
```

[Housekeeping](../housekeeping.md) tasks may be causing your repository size to grow.
To resolve this problem, either of these options helps in the short- to middle-term:

- Increase the [repository size limit](#repository-size-limit).
- [Reduce the repository size](../../user/project/repository/repository_size.md#methods-to-reduce-repository-size).
