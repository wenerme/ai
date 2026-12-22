# GitLab Duo Agent Platform Impact dashboard

View the impact of your usage of GitLab Duo Agent Platform across your organization.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/632113) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `dap_impact_v1`. Disabled by default.
- [Enabled by default](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268734) and introduced as a [beta](../../policy/development_stages_support.md#beta) on GitLab Self-Managed and GitLab Dedicated in GitLab 19.6.

This feature is in [beta](../../policy/development_stages_support.md#beta).
Share your feedback in [issue 632127](https://gitlab.com/gitlab-org/gitlab/-/work_items/632127).

The GitLab Duo Agent Platform Impact dashboard shows how your organization uses Agent Platform and what that usage costs.
The dashboard displays aggregated data from your groups and projects into metrics for user adoption and engagement,
work activity, and credit consumption.

Use this dashboard to:

- Measure the volume of Agent Platform workflows across your organization.
- Track credit consumption by model, flow type, and group or project.
- Monitor user adoption trends, including retention, churn, and activity tiers.
- Identify which projects and groups are most actively using Agent Platform.

## Overview

The **Overview** tab displays a high-level summary of Agent Platform usage for the selected scope and time period.

- **Active projects**: Number of projects with at least one Agent Platform session.
- **Active users**: Number of users with at least one Agent Platform session.
- **Completed sessions**: Number of created Agent Platform sessions that completed.
- **Credits consumed**: Number of credits consumed by Agent Platform sessions.
- **Where credits went**: Number of credits consumed by each Agent Platform flow type.

## Adoption

The **Adoption** tab displays metrics on how users are adopting Agent Platform features for the selected scope and time period.

The **Users** section displays the following metrics:

- **Total users**: Number of users with at least one Agent Platform session.
- **New vs returning**: Number and percentage of new and returning users with at least one Agent Platform session. Returning users are users who had an Agent Platform session in the previous period of the same length.
- **Users by activity**: Number of users by Agent Platform flow type. A user of multiple flow types counts in each category.

The **Engagement** section displays the following metrics:

- **Multi-activity users**: Number of users with sessions for multiple Agent Platform flow types.
- **Abandonment**: Number of users who were active on only one day in the previous period and did not return in the selected period.
- **Sessions by tier and top capabilities**: Number of sessions by user tier for the five most used Agent Platform capabilities.

The **Adoption tiers** section displays the following metrics:

- **Users across tiers**: Number of users with at least one Agent Platform session.
- **Total sessions**: Number of Agent Platform sessions across flow types and agents.
- **Share of users vs share of sessions**: Number of users and sessions by user tier.
- **Session intensity by tier**: Number of users and sessions by user tier.
- **Group and project comparison**: Number of users and used credits by group and project.

## Work

The **Work** tab displays metrics on how Agent Platform features are being used for the selected scope and time period.

The **Activity summary** section displays the following metrics:

- **Sessions**: Total number of Agent Platform sessions.
- **Sessions by activity**: Number of Agent Platform sessions by activity.
- **Sessions over time**: Number of Agent Platform sessions created, stacked by flow type.

The **MR cycle time** section displays the following metrics:

- **Cycle time: Duo-created**: Median and 75th percentile time in days from open to merged for merge requests created by GitLab Duo. Includes the number of merged merge requests.
- **Cycle time: all other**: Median and 75th percentile time in days from open to merged for merge requests that were not created by GitLab Duo and have human authors. Includes the number of merged merge requests.

A merge request is created by GitLab Duo when an Agent Platform session records that it opened the merge request,
whoever the author is. A merge request that a session was started from, for example to review it, counts as not created by GitLab Duo.

The **all other** metrics exclude merge requests by bots, service accounts, and other non-human users,
so they compare GitLab Duo with work done by people.

The **Merge request volume** section displays the following metrics:

- **Opened by Duo**: Number of merge requests created by GitLab Duo.
- **Merged: Duo-created**: Number of merged merge requests created by GitLab Duo.
- **Merged: all other**: Number of merged merge requests that were not created by GitLab Duo and have human authors.
- **Duo created merge requests by status**: Number of merge requests created by GitLab Duo with current status over the selected period.

The **Capability outcomes** section displays the following metrics:

- **Agentic Code Review sessions**: Number of sessions of the Code Review flow.
- **Reviews requested**: Number of reviews requested to Code Review.
- **Reviews published**: Number of reviews published by Code Review.
- **With comments**: Number of reviews published by Code Review with at least one comment.
- **Without comments**: Number of reviews published by Code Review with no comment.
- **Agentic Code Review outcomes over time**: Number of reviews requested to and published by Code Review with and without comments over the selected period.
- **Agentic Developer sessions**: Number of sessions of the Developer flow.
- **Completed**: Number of completed sessions of the Developer flow.
- **Paused**: Number of paused sessions of the Developer flow.
- **Canceled**: Number of canceled sessions of the Developer flow.
- **Failed**: Number of failed sessions of the Developer flow.
- **Agentic Developer sessions over time**: Number of completed, paused, canceled, and failed sessions of the Developer flow over the selected period.
- **Failed by reason**: Number of failed sessions of the Developer flow, grouped by the reason recorded when the session failed:

  - **no_activity**: The session was stopped by the stuck-session cleanup.
  - **no_status_reported**: The CI workload ended without reporting a final status.
  - **job_failed**: A CI job did not succeed.
  - **workload_not_created**: The CI workload for the session could not be created.
  - **preconditions_not_met**: No eligible runner was available for the session.
    Before GitLab 19.6, this reason was also recorded when the namespace had no compute minutes left.
  - **compute_minutes_used_up**: No runner was available because the namespace has no compute minutes left.
  - **could_not_prepare_session**: GitLab could not prepare the session.
  - **start_failed**: The session could not start.
  - **api_reported**: The agent reported an error.
  - **token_rejected**: The GitLab Duo Workflow Service rejected the session's token and did not run the session.
  - **tool_rules_unavailable**: The GitLab Duo Workflow Service could not load the tool rules for the session and did not run the session.
  - **Unknown**: No reason was recorded. This mostly affects sessions that failed before reasons were recorded.

- **Agentic Fix Pipeline sessions**: Number of sessions of the Fix Pipeline flow.
- **Suggestions posted**: Number of fix suggestions posted by GitLab Duo on failed pipelines.
- **Suggestions applied**: Number of applied fix suggestions posted by GitLab Duo on failed pipelines.
- **Agentic Fix Pipeline suggestions over time**: Number of fix suggestions posted by GitLab Duo and applied on failed pipelines over the selected period.
- **Agentic SAST sessions**: Number of sessions of the Agentic SAST flow.
- **MRs created after finding vulnerability**: Number of merge requests created by Resolve SAST Vulnerability sessions.
- **Agentic SAST sessions over time**: Number of SAST flow sessions created and merge requests created in the sessions.

## Spend

The **Spend** tab displays metrics on how much Agent Platform features are being used for the selected scope and time period.

- **Credits by model, by capability**: Number of credits used by different models, stacked by Agent Platform capability.
- **Credits**: Total number of credits consumed.
- **Chat**: Number of credits consumed by Chat sessions.
- **Credits over time**: Number of credits used over time, stacked by capability.

## Credit consumption calculation

The dashboard calculates credit consumption from Agent Platform sessions.
GitLab gets the number of credits each session used from the GitLab billing system,
the same source as the [GitLab Credits dashboard](../../subscriptions/gitlab_credits_dashboard.md).

The credit metrics on the **Overview**, **Adoption**, and **Spend** tabs are calculated as follows:

- Each session counts all of its credits on the date the session was created,
  not on the dates the credits were used.
  For example, a session that starts on May 31 and runs until June 1 counts all of its credits on May 31.
- The **Date range** filter selects sessions by their creation date.
- The **Scope** filter selects sessions in the selected groups and projects.
- Sessions of every status count, including failed and canceled sessions.
- Each session counts toward one model. If a session uses more than one model,
  **Credits by model, by capability** shows all of its credits under the model
  that used the most credits in the session.
- The dashboard does not count usage outside Agent Platform sessions.

### Credit data refresh

Session credits appear on the dashboard later than the sessions themselves:

1. The GitLab billing system records the credits a session used, usually in a few hours.
1. Every six hours, GitLab gets the latest session credits from the GitLab billing system.
   On GitLab.com, GitLab spreads these updates for top-level groups across about five and a half hours.
1. Up to 15 minutes after an update, the dashboard shows the new credits.

As a result, on GitLab.com, credits might appear on the Impact dashboard up to about 12 hours later
than on the GitLab Credits dashboard in the Customers Portal.
On GitLab Self-Managed and GitLab Dedicated, credits might appear up to about six hours later.

Until the credits for a session arrive, the session shows zero credits.
When the GitLab billing system records more credits for a session, or corrects them,
the dashboard changes the total after the next update.
Credit totals for recent days might be incomplete.

On GitLab Self-Managed, credit data requires a paid license.
The first update imports up to 90 days of credit data. On larger instances, the first update
can take several runs to complete.

### Comparison with the GitLab Credits dashboard

The Impact dashboard and the GitLab Credits dashboard in the Customers Portal both show credit consumption,
but they have different purposes and calculate credits differently.

| Property | Impact dashboard | GitLab Credits dashboard in the Customers Portal |
|----------|------------------|--------------------------------------------------|
| Location | GitLab. | The Customers Portal. |
| Purpose | Understand how your organization uses Agent Platform, and compare credits by flow type, model, group, and project. | Review billed usage, commitments, and on-demand credits across all credit-based features. |
| Data source | Agent Platform sessions in GitLab, with credits from the GitLab billing system. | The GitLab billing system. |
| Credits included | Credits used by Agent Platform sessions. | Billed credits used by all credit-based features, including usage that is not part of an Agent Platform session. |
| Date credits count on | The date the session was created. | The date the credits were used. |
| Default period | The last 30 days. | The current month. |
| Delay | Up to about 12 hours after the GitLab Credits dashboard in the Customers Portal for GitLab.com, and up to about six hours for GitLab Self-Managed and GitLab Dedicated. | Usually a few hours after use. |

For the same period, the totals on the two dashboards can also differ because:

- A session that runs across the start or end of the period counts all of its credits
  on the Impact dashboard if it was created in the period, and none if it was created before.
- The **Scope** filter can include only some of the groups and projects in your subscription.

To review billed usage and reconcile it with your invoice, use the
[GitLab Credits dashboard in the Customers Portal](../../subscriptions/gitlab_credits_dashboard.md#in-customers-portal).

## View the dashboard

Prerequisites:

- The Owner role for the group to view credit usage data.
- For GitLab Self-Managed, [ClickHouse must be configured](../../integration/clickhouse.md)
  and Siphon replication must be enabled.

1. In the top bar, select **Search or go to** > **Explore**.
1. In the left sidebar, select **GitLab Intelligence**.
1. Select **DAP Impact**.
1. Select the tabs to view the different metrics.
1. Optional. By default the dashboard displays metrics for the top-level group in the last 30 days.
   If you have access to the organization scope, the dashboard displays metrics for the organization instead.
   You can filter the results:

   - To view metrics for specific groups or projects, in the respective tab, from the **Scope** dropdown list, select the groups or projects you want to view.
   - To view metrics for the whole organization, in the respective tab, from the **Scope** dropdown list, select the organization name at the top of the list.
   - To view metrics for a different time period, in the respective tab, from the **Date range** dropdown list, select the period you want to view.
   - To reset the selected scope and period, select **Reset**.

1. To analyze the displayed metrics with GitLab Duo, select **Analyze with Duo**.

   GitLab Duo Chat opens with the [Data Analyst Agent](data_analyst.md), which reads the dashboard data.
   The agent must be [turned on](../duo_agent_platform/agents/foundational_agents/_index.md#turn-foundational-agents-on-or-off)
   for your [default GitLab Duo namespace](../profile/preferences.md#set-a-default-gitlab-duo-namespace).
   If the agent is turned off, Chat can't analyze the dashboard and displays a warning.

### Organization scope

- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/628028) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `explore_dashboards_organization_scope`. Disabled by default.
- [Enabled on GitLab Self-Managed and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/283917) in GitLab 19.8.

> [!flag]
> The availability of the organization scope is controlled by a feature flag.
> For more information, see the history.

Use the organization scope to view metrics for every group and project in your organization at once.
On GitLab Self-Managed and GitLab Dedicated, the [default organization](../organization/_index.md#the-default-organization-on-gitlab-self-managed-and-gitlab-dedicated)
is the only organization.
The organization scope covers every group and project on the instance.

Administrators and organization administrators have access to the organization scope.
For these users:

- The  dropdown list shows the organization name at the top, with groups and projects nested under it.
- The dashboard displays metrics for the organization by default.
- If you select the organization, the dashboard clears any groups and projects you selected.
