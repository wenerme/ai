# Troubleshooting GitLab for Slack app

Troubleshooting guide for the GitLab for Slack app. Covers common issues like missing projects and notification problems.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

When working with the GitLab for Slack app, you might encounter the following issues.

## App does not appear in the list of integrations

The GitLab for Slack app might not appear in the list of integrations. To have the GitLab for Slack app on your GitLab Self-Managed instance, an administrator must [turn on the integration](../../../administration/settings/slack_app.md). On GitLab.com, the GitLab for Slack app is available by default.

## Error: `Project or alias not found`

Some Slack commands must have a project full path or alias and fail with the following error
if the project cannot be found:

```plaintext
GitLab error: project or alias not found
```

To resolve this issue, ensure:

- The project full path is correct.
- If using a [project alias](gitlab_slack_application.md#create-a-project-alias), the alias is correct.
- The GitLab for Slack app is [turned on for the project](gitlab_slack_application.md#install-from-the-group-or-project-settings).

## Slash commands return `dispatch_failed` in Slack

Slash commands might return `/gitlab failed with the error "dispatch_failed"` in Slack.

To resolve this issue, ensure an administrator has properly configured the [GitLab for Slack app settings](../../../administration/settings/slack_app.md) on your GitLab Self-Managed instance.

## Notifications not received to a channel

If you're not receiving notifications to a Slack channel, ensure:

- The channel name you configured is correct.
- If the channel is private, you've [added the GitLab for Slack app to the channel](gitlab_slack_application.md#receive-notifications-to-a-private-channel).

## App Home does not display properly

If the [App Home](https://api.slack.com/start/overview#app_home) does not display properly, ensure your [app is up to date](gitlab_slack_application.md#reinstall-the-gitlab-for-slack-app).

## Error: `This alias has already been taken`

You might encounter error `422: The change you requested was rejected` when trying to set up on a new project. The returned Rails error might be:

```plaintext
"exception.message": "Validation failed: Alias This alias has already been taken"
```

To resolve this issue:

1. Search your namespace for projects with similar names that have the GitLab for Slack app turned on.
1. Check among these projects for those with the same alias name as the failed project.
1. Edit the alias, make it different, and try to turn on the GitLab for Slack app for the failed project again.

## Error: `Slack access was not saved because...`

When [GitLab Duo reads public Slack channels](gitlab_slack_application.md#use-gitlab-duo-in-slack),
you might get one of these errors in GitLab:

```plaintext
Slack access was not saved because you allowed it for a different Slack workspace. Try again and choose the workspace you started from.
```

```plaintext
Slack access was not saved because GitLab could not check which Slack workspace you allowed it for.
```

This issue occurs when:

- You allow access for a Slack workspace other than the one you started from.
  For example, you picked another workspace on the Slack page, or you're not signed in to the one you started from.
- GitLab cannot check with Slack which Slack workspace you allowed access for. For example, Slack does not respond.

GitLab does not save the new access. If you already connected Slack, GitLab keeps that connection.

To resolve this issue:

1. In the error message, select .
1. On the Slack page, check the Slack workspace.
   If it's not the one you started from, select it from the  dropdown list.
1. Select .

## GitLab Duo `@mention` failures

When you `@mention` the GitLab app in Slack to trigger GitLab Duo, the app posts a message
back to the thread if something goes wrong.
Use the message text to identify the cause and apply the fix.

When GitLab Duo runs in the [GitLab Duo group](gitlab_slack_application.md#choose-where-gitlab-duo-runs)
of the Slack workspace, the message names the setting that stopped your request and who can change it.
Some of the following messages appear only when the `slack_duo_group` feature flag is disabled.

| Slack message | Cause | Fix |
|---|---|---|
| Lock emoji (🔒) and an authorization prompt | Your Slack account is not linked to a GitLab account. | Complete the authorization flow to link your Slack and GitLab accounts. |
| `"This feature requires experiment and beta GitLab Duo features to be turned on"` | Experiment and beta GitLab Duo features are turned off, and the `slack_duo_group` feature flag is disabled. When the flag is enabled, GitLab Duo in Slack does not require these features. | Turn on [beta and experimental features](../../gitlab_duo/turn_on_off.md#turn-on-beta-and-experimental-features). On GitLab.com, this setting is for the top-level group. On GitLab Self-Managed and GitLab Dedicated, it is for the instance. Alternatively, an administrator can enable the `slack_duo_group` feature flag. |
| `"This feature requires GitLab Duo Agent Platform"` | Your account does not have a GitLab Duo Agent Platform license. Only when the `slack_duo_group` feature flag is disabled. | Check your GitLab Duo entitlement with your administrator. |
| `"Set your default Duo namespace in your preferences"` | Your GitLab account has no default GitLab Duo namespace configured. Only when the `slack_duo_group` feature flag is disabled. | Set a default GitLab Duo namespace in your GitLab preferences. On GitLab.com, you must have an active GitLab Duo add-on seat in the namespace. |
| `"The <flow_name> flow is turned off in <namespace>"` | The flow is turned off in the top-level group of your default GitLab Duo namespace. Turning on the flow for a project or subgroup has no effect on GitLab Duo in Slack. Only when the `slack_duo_group` feature flag is disabled. | Ask an Owner of the group named in the message to turn on the flow in the group GitLab Duo settings. If the message names the wrong group, change your default GitLab Duo namespace in your GitLab preferences. |
| `"Foundational flows are turned off in <namespace>"` |  are turned off in the top-level group of your default GitLab Duo namespace. Only when the `slack_duo_group` feature flag is disabled. | Ask an Owner of the group named in the message to turn on  and select the flow named in the message under  in the group GitLab Duo settings. If the message names the wrong group, change your default GitLab Duo namespace in your GitLab preferences. |
| `"Could not set up the service account…"` | The service account for your namespace could not be provisioned. Only when the `slack_duo_group` and `slack_duo_api_flow` feature flags are both disabled. | Check your namespace GitLab Duo configuration and service account provisioning. |
| `"Could not set up the workspace project…"` | GitLab could not find or create the `duo-workspace` project in your namespace. Only when the `slack_duo_group` and `slack_duo_api_flow` feature flags are both disabled. | Verify that you can create projects in the namespace. Your role and the namespace `project_creation_level` setting must allow project creation. |
| `"GitLab Duo in Slack can't run in a group that restricts access by IP address…"` | The top-level group [restricts access by IP address](../../group/access_and_permissions.md#restrict-group-access-by-ip-address). GitLab Duo in Slack runs your request from GitLab servers, not from your network, so the group refuses it. | Use GitLab Duo in GitLab instead. On GitLab Self-Managed and GitLab Dedicated, an administrator can add the addresses of the GitLab servers to the [globally-allowed IP address ranges](../../../administration/settings/visibility_and_access_controls.md#configure-globally-allowed-ip-address-ranges), which applies to every group on the instance. For more information, see [issue 639778](https://gitlab.com/gitlab-org/gitlab/-/work_items/639778). |
| `"Failed to start the GitLab Duo session"` or `"Something went wrong…"` | The GitLab Duo flow failed to start or run. | Check the GitLab Duo session and the GitLab integration logs for details. |

### Debugging tips for GitLab Duo `@mention`

- Integration logs are written to `integrations_json.log`. Each entry includes the
  `slack_workspace_id` field, and often `slack_user_id` and `channel_id`. Filter by
  `slack_workspace_id` to find entries relevant to your workspace.
- Sidekiq worker logs (`sidekiq.log`) also include `slack_workspace_id` and `slack_user_id`
  for `Integrations::SlackEventWorker` jobs. Use these to trace whether the event was
  received and processed.
- If the bot cannot react or reply at all, the issue is likely with the Slack integration
  configuration or bot token. Check `integrations_json.log` for entries with
  `"message": "SlackInstallation record has no bot token"`. If the bot posts an error,
  the issue is with the user-side authorization gates or namespace resolution.
- If the `slack_duo_group` and `slack_duo_api_flow` feature flags are both disabled,
  the `duo-workspace` project is created automatically the first time a flow runs and reused afterward.
  If project creation fails, use a namespace where you have at least the Maintainer
  role, or ask a group owner to adjust the `project_creation_level` setting.
