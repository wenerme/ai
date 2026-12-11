# Discord notifications

Configure the Discord notifications integration to receive notifications from GitLab in Discord channels.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

The Discord Notifications integration sends event notifications from GitLab to the channel for which the webhook was created.

To send GitLab event notifications to a Discord channel, [create a webhook in Discord](https://support.discord.com/hc/en-us/articles/228383668-Intro-to-Webhooks)
and configure it in GitLab.

## Create webhook

1. Open the Discord channel you want to receive GitLab event notifications.
1. From the channel menu, select .
1. Select .
1. If there are no existing webhooks, select . Otherwise, select  then .
1. Enter the name of the bot to post the message.
1. Optional. Edit the avatar.
1. Copy the URL from the  text box.
1. Select .

## Configure created webhook in GitLab

- Webhook URL validation introduced in GitLab 18.0.

Prerequisites:

- You must use a Discord URL (`https://discord.com/api/webhooks/webhook-snowflake/webhook-token`).

With the webhook URL created in the Discord channel, you can set up the Discord Notifications integration in GitLab.

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
1. Under , select the  checkbox.
1. In the **Webhook** text box, paste the webhook URL you [created earlier](#create-webhook).
1. Select the checkboxes corresponding to the GitLab events for which you want to send notifications to Discord.
1. Optional. For each checkbox you select, enter another Discord webhook URL you have
   [configured](#create-webhook) to override the URL in the **Webhook** text box.
1. Configure the remaining options and select .

The Discord channel you created the webhook for now receives notification of the GitLab events that were configured.
