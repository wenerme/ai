# Google Chat

Configure the Google Chat integration to receive notifications from GitLab in a Google Chat space.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

You can configure your project in GitLab to send notifications to a
space of your choice in [Google Chat](https://chat.google.com/).

Threaded notifications are turned on by default
in Google Chat for the same GitLab object (for example, an issue or merge request).
For more information, see [issue 438452](https://gitlab.com/gitlab-org/gitlab/-/issues/438452).

## Configure the integration

### In Google Chat

To configure the integration in Google Chat:

1. Go to the space where you want to receive notifications from GitLab.
1. In the upper left, next to the space name, select the down arrow () > .
1. In the  section, select .
1. On the  dialog:
   - In , enter a name for your webhook (for example, `GitLab integration`).
   - Optional. In , enter an avatar for your bot.
1. Select .
1. Next to the webhook URL, select the vertical ellipsis () > .

For more information about webhooks, see the
[Google Chat documentation](https://developers.google.com/workspace/chat/quickstart/webhooks).

### In GitLab

To configure the integration in GitLab:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select **Google Chat**.
1. Under , select the  checkbox.
1. In **Webhook**, [paste the URL you copied from Google Chat](#in-google-chat).
1. In the  section, select the checkbox for each GitLab event
   you want to receive notifications for in your Google Chat space.
1. Optional. In the  section:
   - Select the **Notify only broken pipelines** checkbox
     to receive notifications for failed pipelines only.
   - Select the **Notify only when pipeline status changes** checkbox
     to receive notifications only when the pipeline status for the ref changes.
   - From the  dropdown list,
     select the branches you want to receive notifications for.
1. Optional. Select .
1. Select .
