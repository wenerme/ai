# GitLab for Slack app

Configure the GitLab for Slack app to use slash commands, receive notifications, and interact with GitLab Duo from your Slack workspace.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

> [!note]
> For administrator documentation, see [GitLab for Slack app administration](../../../administration/settings/slack_app.md).

The GitLab for Slack app is a native Slack app that provides [slash commands](#slash-commands), [notifications](#slack-notifications),
and the [GitLab Duo integration](#gitlab-duo) in your Slack workspace. GitLab links your Slack user
with your GitLab user so that any command you run in Slack is run by your linked GitLab user.

On GitLab.com, you can install the app from the
[Slack Marketplace](https://slack.com/marketplace/A676ADMV5-gitlab).

## Install the GitLab for Slack app

You can install the GitLab for Slack app on a top-level group, a subgroup, or a project:

- To use slash commands and notifications, install the app on any group or project.
- To also use GitLab Duo in Slack, install the app on a top-level group.
  A subgroup or project install does not turn on GitLab Duo in Slack.

You can start from the settings of the group or project, or from the GitLab for Slack page.

Prerequisites:

- You must have the [appropriate permissions to add apps to your Slack workspace](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace).
- On GitLab Self-Managed, an administrator must [turn on the integration](../../../administration/settings/slack_app.md).

### Install from the group or project settings

- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/175803) in GitLab 17.8. Feature flag `gitlab_for_slack_app_instance_and_group_level` removed.

Prerequisites:

- To use GitLab Duo in Slack, you must have the Owner role for the top-level group.

To install the GitLab for Slack app from the project or group settings:

1. In the top bar, select  and find your project or group.
   To use GitLab Duo in Slack, find a top-level group.
1. In the left sidebar, select  > .
1. Select .
1. Select . You're redirected to the Slack confirmation page.
1. On the Slack confirmation page:
   1. Optional. If you're signed in to more than one Slack workspace, in the upper right,
      from the dropdown list, select the workspace you want to install the app in.
      On GitLab Self-Managed and GitLab Dedicated, an administrator must first
      [enable support for multiple workspaces](../../../administration/settings/slack_app.md#enable-support-for-multiple-workspaces) for the dropdown list to appear.
   1. Select .

When you install the app for a group, the integration is also turned on for all subgroups and
projects in the group that don't already have the integration configured.
Subgroups and projects that already have the integration configured are not affected,
but can use the inherited settings at any time.
For more information, see [manage group default settings for a project integration](_index.md#manage-group-default-settings-for-a-project-integration).
Each project gets a project-specific alias based on its project path, which you can use in
[slash commands](#slash-commands).

The first top-level group that installs the app
for a Slack workspace becomes the GitLab Duo group of that workspace.
All GitLab Duo sessions from the Slack workspace run in this group
and use its GitLab Duo settings and credits.
For more information, see [choose where GitLab Duo runs](#choose-where-gitlab-duo-runs).

### Install from the GitLab for Slack page

To install the GitLab for Slack app from the GitLab for Slack page:

1. Go to the GitLab for Slack page at `https://gitlab.example.com/-/profile/slack/edit`.
1. From the dropdown list, select the top-level group or project to install the app in.
   To use GitLab Duo in Slack, select a top-level group.
1. Select . You're redirected to the Slack confirmation page.
1. On the Slack confirmation page:
   1. Optional. If you're signed in to more than one Slack workspace, in the upper right,
      from the dropdown list, select the workspace you want to install the app in.
      On GitLab Self-Managed and GitLab Dedicated, an administrator must first
      [enable support for multiple workspaces](../../../administration/settings/slack_app.md#enable-support-for-multiple-workspaces) for the dropdown list to appear.
   1. Select .

A top-level group is available in the dropdown list when:

- You have the Owner role for the group.
- The group is not archived or scheduled for deletion.
- The group does not have the GitLab for Slack app yet, of its own or inherited.
  To change an existing installation, [install the app from the group settings](#install-from-the-group-or-project-settings).

The dropdown list shows up to 100 groups.
If your group is not listed, install the app from the group settings instead.

### Install from the Slack Marketplace

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com

To install the GitLab for Slack app from the Slack Marketplace:

1. Go to the [GitLab for Slack page](https://gitlab.com/-/profile/slack/edit).
1. Select where to install the app, and approve it in Slack, as described in
   [install from the GitLab for Slack page](#install-from-the-gitlab-for-slack-page).

### Effect on the Slack notifications integration

The deprecated [Slack notifications](slack.md) integration is hidden from the list of
integrations in a project's settings when all of the following are true:

- The GitLab for Slack app is available on the instance.
- The project has no Slack notifications integration, including one that is turned off
  or inherited from a group.
- No Slack notifications integration exists for the instance.

Hiding affects only the list. Projects that have Slack notifications configured still
see it in the list and keep receiving notifications.

## Reinstall the GitLab for Slack app

When GitLab releases new features for the GitLab for Slack app, you might have to reinstall the app to use these features.
The app uses
[granular permissions](https://medium.com/slack-developer-blog/more-precision-less-restrictions-a3550006f9c3).
Although functionality has not changed, you should reinstall the app.

To reinstall the GitLab for Slack app:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Select .
1. Select . You're redirected to the Slack confirmation page.
1. On the Slack confirmation page:
   1. Optional. If you're signed in to more than one Slack workspace, in the upper right,
      from the dropdown list, select the workspace you want to reinstall the app in.
      On GitLab Self-Managed and GitLab Dedicated, an administrator must first
      [enable support for multiple workspaces](../../../administration/settings/slack_app.md#enable-support-for-multiple-workspaces) for the dropdown list to appear.
   1. Select .

The GitLab for Slack app is updated for all projects that use the integration.

Alternatively, you can [configure the integration](https://about.gitlab.com/solutions/slack/) again.

## GitLab Duo

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/590434) in GitLab 19.1 [with a feature flag](../../../administration/feature_flags/_index.md) named `slack_duo_agent`. Disabled by default. This feature is an [experiment](../../../policy/development_stages_support.md).
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254087) in GitLab 19.4.
- Feature flag `slack_duo_agent` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/592185) in GitLab 19.6.
- Direct messages and the Slack top bar agent [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/606312) in GitLab 19.5 [with a feature flag](../../../administration/feature_flags/_index.md) named `slack_duo_agent_app`. Disabled by default.
- Feature flag `slack_duo_agent_app` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/632074) in GitLab 19.7.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/638482) from experiment to limited availability on GitLab.com in GitLab 19.6.
  On GitLab Self-Managed and GitLab Dedicated, this feature is still an experiment.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/638482) in GitLab 19.7.
  On GitLab Self-Managed and GitLab Dedicated, experiment and beta features are no longer required.
- Audio and video clips [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277962) in GitLab 19.8.

> [!note]
> If you use multiple Slack installations without Slack Enterprise Grid, Slack rate limits GitLab Duo to 15 conversation objects in each minute.
> This prevents the integration from functioning because a single invocation requests 50 messages from the channel history to use as context.
> To avoid rate limits for GitLab Duo in Slack, keep all of your Slack workspaces in a single Enterprise Grid organization.

You can interact with [GitLab Duo](../../gitlab_duo/_index.md) directly from Slack by mentioning the
GitLab bot in any channel or thread where the bot is present. GitLab Duo reads the full
conversation thread and recent channel history as context, runs a flow, and posts the
result back to the Slack thread.

For example, you can ask GitLab Duo to do the following:

- Turn a conversation into a GitLab issue.
- Search for existing issues or merge requests.
- Summarize a discussion thread.
- Answer questions about your projects.
- Search the web for public information, such as release notes or security advisories.
  For more information, see [search the web](#search-the-web).

Each interaction runs a GitLab Duo Agent session and consumes GitLab Credits.
All sessions from a Slack workspace run in one top-level group,
the [GitLab Duo group of the workspace](#choose-where-gitlab-duo-runs).
The sessions use the GitLab Duo settings of that group and, on GitLab.com, its GitLab Credits.
GitLab Duo acts with the permissions of the person who mentions it.

When mentioned in a channel, the agent reads recent messages from that channel as context for its response.
Messages posted after the one it is responding to are not included.

GitLab Duo also reads audio and video clips that are recorded in Slack, including clips in direct messages.
Audio and video files that you upload are not read.
GitLab Duo uses the transcript that Slack creates for each clip.
For longer clips, Slack provides only the start of the transcript, so GitLab Duo reads only that part.
If Slack cannot transcribe a clip, GitLab Duo receives a note that you sent a clip, but not the content of the clip.
If Slack takes longer than about two minutes to transcribe a clip, GitLab Duo receives a note that the transcript is not ready yet.

After users interact with GitLab Duo, it creates an agent session that is visible only to the person who invoked it.

> [!note]
> When you mention the GitLab bot in a thread, the full conversation content
> (including messages from all participants) is sent to a large language model (LLM)
> to generate a response. Do not share sensitive information in threads where you
> mention GitLab Duo.

### Set up GitLab Duo in Slack

An Owner of a top-level group sets up GitLab Duo in Slack once for each Slack workspace.
After that, members of the group who meet the [prerequisites](#use-gitlab-duo-in-slack) can mention GitLab Duo in Slack.
Each user [connects their own GitLab account](#use-gitlab-duo-in-slack)
the first time they mention GitLab Duo.
For existing installations, [reinstall the GitLab for Slack app](#reinstall-the-gitlab-for-slack-app)
to grant the additional permissions required for GitLab Duo.

> [!note]
> GitLab Duo in Slack does not work in groups that
> [restrict access by IP address](../../group/access_and_permissions.md#restrict-group-access-by-ip-address),
> or in their subgroups and projects.
> Requests start from Slack servers, so GitLab cannot check the IP address of the user
> against the allowlist, and refuses the session.
> For more information, see [issue 639778](https://gitlab.com/gitlab-org/gitlab/-/work_items/639778).

Prerequisites:

- You must have the Owner role for a top-level group.
- [Turn on GitLab Duo](../../gitlab_duo/turn_on_off.md) and the
  [GitLab Duo Agent Platform](../../duo_agent_platform/turn_on_off.md#turn-gitlab-duo-agent-platform-on-or-off)
  in the top-level group.

To set up GitLab Duo in Slack:

1. [Install the GitLab for Slack app](#install-the-gitlab-for-slack-app) on the top-level group.
1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. Select .
1. In the  section, if GitLab Duo is off for the Slack workspace, turn the toggle on.
   If GitLab Duo cannot answer in Slack, the section lists the settings to fix.

On GitLab Self-Managed, when an administrator installs the app for the instance,
only an administrator can
[choose the GitLab Duo group of that Slack workspace](#choose-the-gitlab-duo-group-of-the-instance-workspace).

### Choose where GitLab Duo runs

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/633566) in GitLab 19.6 [with a feature flag](../../../administration/feature_flags/_index.md) named `slack_duo_group`. Disabled by default.
  Also requires the `slack_duo_api_flow` feature flag. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/638482) in GitLab 19.6.
- [Enabled on GitLab Self-Managed and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/638482) in GitLab 19.7.
- Feature flags `slack_duo_group` and `slack_duo_api_flow` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/628672) in GitLab 19.8.

Each Slack workspace has one GitLab Duo group: the top-level group where its GitLab Duo sessions run.
Until a group is chosen, GitLab Duo is off for the workspace.
When someone mentions GitLab Duo, the reply says who can turn it on.

The first top-level group that installs the GitLab for Slack app becomes the GitLab Duo group.
This happens only if the Slack workspace does not have a GitLab Duo group yet.
Installing the app on a subgroup or project does not choose a GitLab Duo group.
Reinstalling the app never moves GitLab Duo to another group.

#### Turn GitLab Duo on or off for a Slack workspace

Prerequisites:

- You must have the Owner role for the top-level group.
- The Slack workspace must be connected to the group.
  To connect it, [install the GitLab for Slack app](#install-the-gitlab-for-slack-app) on the group.

To turn GitLab Duo on or off for a Slack workspace:

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **Settings** > **Integrations**.
1. Select **GitLab for Slack app**.
1. In the **GitLab Duo** section, turn the toggle for the Slack workspace on or off.
   To turn GitLab Duo off, select **Turn off GitLab Duo** to confirm.

If GitLab Duo cannot answer in Slack, the section lists the settings to fix in the group.

Turning off GitLab Duo affects only new mentions in Slack.
Sessions that already run continue, and GitLab Duo in GitLab is not affected.

A Slack workspace has only one GitLab Duo group.
If another group already runs GitLab Duo for the workspace, the **GitLab Duo** section says so.
The section names that group only if you can view it.
To move GitLab Duo to your group, an Owner of the other group must turn it off first.

GitLab Duo turns off for the Slack workspace when the GitLab Duo group:

- Is archived or scheduled for deletion.
- Is transferred and is no longer a top-level group.
- No longer has an installation of the GitLab for Slack app for the workspace, in the group or
  in any of its subgroups or projects.
  On GitLab Self-Managed and GitLab Dedicated, if an administrator installed the app for the instance,
  the group the administrator chose does not need an installation of its own.

The GitLab for Slack app settings of subgroups and projects show where GitLab Duo runs for their
Slack workspace, and who can change it.
Notification and slash command settings are not affected.

#### Choose the GitLab Duo group of the instance workspace

- Offering: GitLab Self-Managed

When an administrator installs the GitLab for Slack app for the instance, only an administrator
chooses the GitLab Duo group of that Slack workspace.
Installing the app on a group does not choose the GitLab Duo group of that Slack workspace.

Prerequisites:

- You must be an administrator.

To choose the GitLab Duo group of the Slack workspace installed for the instance:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **Settings** > **Integrations**.
1. Select **GitLab for Slack app**.
1. In the **GitLab Duo** section, from the **Choose a top-level group** dropdown list, select a group.
1. Select **Turn on GitLab Duo**.

To move GitLab Duo to another group, select the other group, then select **Move GitLab Duo**.
To turn GitLab Duo off, select **Turn off GitLab Duo**, then select **Turn off GitLab Duo** again to confirm.

### Use GitLab Duo in Slack

- Access to other conversations in public channels [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/627432) in GitLab 19.6 [with a feature flag](../../../administration/feature_flags/_index.md) named `slack_duo_mcp_server`. Disabled by default.
- Access to other conversations in public channels [enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/638482) in GitLab 19.7.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/641673) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `duo_interactive_flow_authorization` to require at least the Guest role, instead of the Developer role. Disabled by default.
- Mention of the requester in the reply with the result [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/627323) in GitLab 19.8 [with a feature flag](../../../administration/feature_flags/_index.md) named `slack_duo_mention_requester`. Disabled by default.

> [!flag]
> The availability of the Guest role requirement, of access to other conversations
> in public channels, and of the mention in the reply is controlled by feature flags.
> For more information, see the history.

Each user must connect their own GitLab account the first time they mention GitLab Duo.
Without a linked account, GitLab Duo does not run your request.

Prerequisites:

- GitLab Duo in Slack must be [set up](#set-up-gitlab-duo-in-slack).
- You must have at least the Guest role for the GitLab Duo group, or for a subgroup or project in it,
  and be able to use [GitLab Duo Agentic Chat](../../gitlab_duo_chat/agentic_chat.md) there.
  The Minimal Access role on its own is not enough.
  If the `duo_interactive_flow_authorization` feature flag is disabled,
  you must have at least the Developer role for the GitLab Duo group instead.
- If the subscription has a GitLab Duo add-on with seats,
  you must have an [assigned seat](../../../subscriptions/subscription-add-ons.md#assign-gitlab-duo-seats).
  On GitLab.com, the subscription of the GitLab Duo group applies.
  On GitLab Self-Managed, the subscription of the instance applies.

To use GitLab Duo in Slack:

1. Invite the app to a channel with `/invite @GitLab`.
1. In the Slack channel or in a thread in the channel, type `@GitLab` followed by your request.
   For example:

   > `@GitLab` create an issue to track this bug

1. The first time you type `@GitLab`, GitLab sends you a private reply with a link to connect your GitLab account.
   Select the link, and follow the prompts to connect your Slack and GitLab accounts.
1. In Slack, type `@GitLab` followed by your request again.
1. GitLab Duo acknowledges your request and starts working on the task.
1. When the task is complete, GitLab Duo posts a threaded reply with the result.
   The reply mentions you, so Slack notifies you even if you don't follow the thread.

When you connect your GitLab account:

- GitLab links your Slack identity to your own GitLab account.
- GitLab might ask you to let GitLab Duo read public Slack channels.
  If GitLab asks, your request runs only after you allow access.
- GitLab Duo acts on your behalf, using only your own GitLab and Slack permissions.
- GitLab does not share your data with other users in the channel.

If an error occurs, GitLab Duo reacts to your message with a locked padlock (🔒) or cross mark (❌) emoji and tells you about the issue.
If GitLab Duo had not started working on your request yet, the message is visible only to you.

To leave feedback on this feature's performance, use the thumbs up or thumbs down on any response.

GitLab Duo in Slack works in the following places:

- Public and private channels where the agent is a member of the channel. Mention `@GitLab` to start.
- Group direct messages that include the agent. Mention `@GitLab` to start.
- One-to-one direct messages with the agent, including when you open the agent from the Slack top bar.

GitLab Duo does not run in channels or direct messages shared with external organizations through Slack Connect.
An answer in these conversations could show people outside your organization content that only you can access.

As context, GitLab Duo uses the thread you make your request in and recent messages
from the same channel or direct message, including private channels.
GitLab Duo can also read other conversations, but only in public channels.
To ask about a conversation GitLab Duo cannot read, paste the messages into your request.

Direct messages require the `assistant:write`, `im:history`, and
`mpim:history` [permissions](#gitlab-for-slack-app-permissions). If the GitLab for Slack app
was installed before these permissions were added, you must
[reinstall the app](#reinstall-the-gitlab-for-slack-app) before GitLab Duo responds in these places.

On GitLab Self-Managed and GitLab Dedicated, direct messages and access to other conversations
also require an administrator to
[update the GitLab for Slack app](../../../administration/settings/slack_app.md#update-the-gitlab-for-slack-app).

### Search the web

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/644256) in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named `slack_duo_web_search`. Enabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

GitLab Duo searches the web only when web search is allowed for the
[GitLab Duo group of the workspace](#choose-where-gitlab-duo-runs) or for the instance.
For more information, see [allow web search for a group](../../gitlab_duo_chat/agentic_chat.md#allow-web-search-for-a-group)
and [allow web search for an instance](../../gitlab_duo_chat/agentic_chat.md#allow-web-search-for-an-instance).

> [!warning]
> GitLab Duo sends search queries to a third-party search service.
> A query might include content from the Slack conversation.
> Do not mention GitLab Duo in conversations with sensitive information when web search is allowed.
>
> Web search might not respect your data residency choices.
> For more information, see [search services](../../gitlab_duo_chat/agentic_chat.md#search-services).

### Ask GitLab Duo about an image

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/641855) in GitLab 19.8 [with feature flags](../../../administration/feature_flags/_index.md) named `slack_duo_mcp_file_read` and `forward_dap_mcp_images_in_workhorse`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by feature flags.
> For more information, see the history.

In Slack, ask GitLab Duo a question about an image.

> [!warning]
> GitLab Duo sends the image to the LLM.
> Do not ask about images that contain sensitive information.

Prerequisites:

- The image is a PNG, JPEG, or WebP file of 2 MiB or less.
- You have granted GitLab the `files:read` [user permission](#user-permissions-for-slack) for Slack.
- The Model Context Protocol (MCP) server that connects GitLab Duo to Slack is available, and is not
  [blocked for the group](../../ai-governance/tool-governance.md#block-an-mcp-server-for-a-group).
- File attachments are allowed for the [group](../../gitlab_duo_chat/agentic_chat.md#allow-file-attachments-for-a-group) of the workspace or for the [instance](../../gitlab_duo_chat/agentic_chat.md#allow-file-attachments-for-an-instance).
- The default model for GitLab Duo Agentic Chat supports reading images.
  On GitLab.com, an Owner of the GitLab Duo group
  [selects the default model](../../duo_agent_platform/model_selection.md#select-a-model-for-agentic-chat).
  On GitLab Self-Managed and GitLab Dedicated, an administrator
  [selects the default model for the instance](../../../administration/gitlab_duo/model_selection.md#select-a-model-for-agentic-chat).
- On GitLab Self-Managed and GitLab Dedicated, an administrator has
  [updated the GitLab for Slack app](../../../administration/settings/slack_app.md#update-the-gitlab-for-slack-app).

To ask GitLab Duo about an image:

1. In Slack, share the image in the message where you mention `@GitLab`, earlier in the same thread,
   or in a direct message to the agent.
1. Ask about the image. For example:

   > `@GitLab` what causes the error in this screenshot?

1. If GitLab Duo asks for approval to read the file, select .

GitLab Duo answers in the thread. If GitLab Duo tries to read the image but cannot,
for example because the image is too large, the reply explains why.

If the MCP server is not available or file attachments are not allowed, GitLab Duo does not get the files in the conversation.
In that case, GitLab Duo does not reply to a direct message that contains only a file.

### GitLab for Slack app permissions

GitLab Duo requires the following additional GitLab for Slack app permissions:

| Scope               | Purpose |
|---------------------|---------|
| `app_mentions:read` | Receives events when users mention the bot in a channel. |
| `assistant:write`   | Marks the app as an agent that appears in the Slack top bar and shows a status while it works. |
| `channels:history`  | Reads conversation history in public channels to provide thread and channel context to the agent. |
| `groups:history`    | Reads conversation history in private channels to provide thread and channel context to the agent. |
| `im:history`        | Reads conversation history in direct messages with the agent. |
| `mpim:history`      | Reads conversation history in group direct messages that include the agent. |
| `reactions:write`   | Adds emoji reactions to messages when GitLab Duo cannot run a request. |

New installations receive the permissions that are available for your GitLab instance automatically.
On GitLab Self-Managed and GitLab Dedicated, an administrator must first
update the GitLab for Slack app from the latest manifest file.
Existing installations receive new permissions only after you
[reinstall the GitLab for Slack app](#reinstall-the-gitlab-for-slack-app).

### User permissions for Slack

User permissions are separate from the [GitLab for Slack app permissions](#gitlab-for-slack-app-permissions).
The app receives its permissions when it is installed or reinstalled in the Slack workspace.
You grant user permissions yourself, for your own Slack account, when you connect your GitLab account.

When you let GitLab Duo read Slack with your account, GitLab requests the following permissions:

| Scope                | Purpose |
|:---------------------|:--------|
| `channels:history`   | Reads conversations in public channels with your Slack account. |
| `files:read`         | Reads files that your Slack account can access. Requested only when the `slack_duo_mcp_file_read` feature flag is enabled. |
| `search:read.public` | Searches messages in public channels with your Slack account. |

The table lists the Slack scope names.
For how Slack describes each permission, see the [Slack scope reference](https://docs.slack.dev/reference/scopes/).

### Update your user permissions for Slack

If you connected your account before GitLab requested a permission, GitLab Duo does not have that permission.
To grant the permission, connect your account again.

To update your user permissions for Slack:

1. In the upper-right corner, select your avatar.
1. Select .
1. In the left sidebar, select .
1. In the row for your Slack workspace, select , then confirm.
1. In Slack, type `@GitLab` followed by a request.
1. Select the link in the private reply from GitLab.
1. Follow the prompts to connect your Slack and GitLab accounts, and to let GitLab Duo read Slack with your account.

## Slash commands

You can use slash commands to run common GitLab operations.

For the GitLab for Slack app:

- You must authorize your Slack user when you run your first slash command.
- You can replace `<project>` with a project full path or
  [create a project alias](#create-a-project-alias) for slash commands.

If you use [Mattermost slash commands](mattermost_slash_commands.md) instead:

- Replace `/gitlab` with the trigger name you've configured for these integrations.
- Remove `<project>`.

The following slash commands are available for GitLab:

| Command | Description |
| ------- | ----------- |
| `/gitlab help` | Shows all available slash commands. |
| `/gitlab <project> issue show <id>` | Shows the issue with the ID `<id>`. |
| `/gitlab <project> issue new <title>` <kbd>Shift</kbd>+<kbd>Enter</kbd> `<description>` | Creates an issue with the title `<title>` and description `<description>`. |
| `/gitlab <project> issue search <query>` | Shows up to five issues that match `<query>`. |
| `/gitlab <project> issue move <id> to <project>` | Moves the issue with the ID `<id>` to `<project>`. |
| `/gitlab <project> issue close <id>` | Closes the issue with the ID `<id>`. |
| `/gitlab <project> issue comment <id>` <kbd>Shift</kbd>+<kbd>Enter</kbd> `<comment>` | Adds a comment with the comment body `<comment>` to the issue with the ID `<id>`. |
| `/gitlab <project> deploy <from> to <to>` | [Deploys](#deploy-command) from the `<from>` environment to the `<to>` environment. |
| `/gitlab <project> run <job name> <arguments>` | Executes the [ChatOps](../../../ci/chatops/_index.md) job `<job name>` on the default branch. |
| `/gitlab incident declare` | Opens a dialog to [create an incident from Slack](../../../operations/incident_management/slack.md). |
{.sortable}

### `deploy` command

To deploy to an environment, GitLab tries to find a manual deployment action in the pipeline.

If only one deployment action is defined for an environment, that action is triggered.
If more than one deployment action is defined, GitLab tries to find an action name
that matches the environment name.

The command returns an error if GitLab cannot find a matching deployment action.

### Create a project alias

In the GitLab for Slack app, slash commands use a project full path by default.
You can use a project alias instead.

To create a project alias for slash commands in the GitLab for Slack app:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Settings** > **Integrations**.
1. Select **GitLab for Slack app**.
1. Next to the project path or alias, select **Edit**.
1. Enter the new alias and select **Save changes**.

If an alias collision occurs in a Slack workspace (for example, multiple projects or groups attempt to use the same alias), GitLab automatically assigns a fallback alias
in the following format:

- For projects: `p-<project_id>` (for example, `p-12345`)
- For groups: `g-<group_id>` (for example, `g-67890`)

You can use these fallback aliases in slash commands when the preferred alias is unavailable.

## Slack notifications

You can receive notifications to Slack channels for certain GitLab [events](#notification-events).

### Configure notifications

To configure Slack notifications:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Settings** > **Integrations**.
1. Select **GitLab for Slack app**.
1. In the **Trigger** section:
   - Select the checkbox for each GitLab [event](#notification-events) you want to receive notifications for in Slack.
   - For each checkbox you select, enter the names of the Slack channels you want to receive notifications.
     You can enter up to 10 channel names separated by commas (for example, `#channel-one, #channel-two`).

     > [!note]
     > If the Slack channel is private, you must [add the GitLab for Slack app to the channel](#receive-notifications-to-a-private-channel).

1. Optional. In the **Notification settings** section:
   - Select the **Notify only broken pipelines** checkbox
     to receive notifications for failed pipelines only.
   - Select the **Notify only when pipeline status changes** checkbox
     to receive notifications only when the pipeline status for the ref changes.
   - From the **Branches for which notifications are to be sent** dropdown list,
     select the branches you want to receive notifications for.

     Notifications are also sent for pipelines triggered by tags created from these branches.

     Notifications for vulnerabilities are only triggered by the default branch,
     regardless of the selected branches.
     For more details, see [issue 469373](https://gitlab.com/gitlab-org/gitlab/-/issues/469373).
   - For **Labels to be notified**, enter any or all of the labels a GitLab
     issue, merge request, or comment must have to receive notifications for.
     Leave blank to receive notifications for all events.
1. Optional. Select **Test settings**.
1. Select **Save changes**.

### Receive notifications to a private channel

To receive notifications to a private Slack channel, you must add the GitLab for Slack app to the channel:

1. Mention the app in the channel by entering `@GitLab`.
1. Select **Add to Channel**.

### Notification events

The following GitLab events can trigger notifications in Slack:

| Event                                                                 | Description |
| --------------------------------------------------------------------- | ----------- |
| Push                                                                  | A push is made to the repository. |
| Issue                                                                 | A work item is created, closed, or reopened. |
| Confidential issue                                                    | A confidential work item is created, closed, or reopened. |
| Merge request                                                         | A merge request is created, merged, approved, closed, or reopened, or its [reviewers change](#trigger-notifications-for-reviewer-changes). |
| Note                                                                  | A comment is added. |
| Confidential note                                                     | An internal note or comment on a confidential work item is added. |
| Tag push                                                              | A tag is pushed to the repository or removed. |
| Pipeline                                                              | A pipeline status changes. |
| Wiki page                                                             | A wiki page is created or updated. |
| Deployment                                                            | A deployment is started or finished. |
| [Group mention](#trigger-notifications-for-group-mentions) in public  | A group is mentioned in a public channel. |
| [Group mention](#trigger-notifications-for-group-mentions) in private | A group is mentioned in a private channel. |
| [Incident](../../../operations/incident_management/slack.md)          | An incident is created, closed, or reopened. |
| [Vulnerability](../../application_security/vulnerabilities/_index.md) | A new, unique vulnerability is recorded on the default branch. |
| Alert                                                                 | A new, unique alert is recorded. |
{.sortable}

### Trigger notifications for group mentions

- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/175803) in GitLab 17.8. Feature flag `gitlab_for_slack_app_instance_and_group_level` removed.

To trigger a [notification event](#notification-events) for a group mention, use `@<group_name>` in:

- Issue and merge request descriptions
- Comments on issues, merge requests, and commits

### Trigger notifications for reviewer changes

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/517047) in GitLab 19.5 [with a feature flag](../../../administration/feature_flags/_index.md) named `chat_notify_reviewer_change`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/605434) in GitLab 19.7. Feature flag `chat_notify_reviewer_change` removed.

To receive these notifications, turn on the **Merge request** [notification event](#notification-events).
GitLab sends a notification when someone:

- Requests a review from a user, or requests a review again.
- Removes a reviewer.
- Removes all reviewers.

Except when someone removes all reviewers, the notification names the affected reviewers.
Adding yourself as a reviewer, including when you approve or submit a review, does not send a notification.
Other changes to a merge request, like a new title or description, do not send a notification.
