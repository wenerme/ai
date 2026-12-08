# AI Governance Dashboard

Monitor AI agent sessions, audit logs, and developer exposure across your organization from a central dashboard.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Limited availability

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/603776) in GitLab 19.4 in [beta](../../policy/development_stages_support.md) with a [feature flag](../../administration/feature_flags/_index.md) named `ai_governance_dashboard`. Enabled by default.
- The **Show** control's **All agents** and **Connected** options [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/618950) in GitLab 19.4 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_connected_agents_filter`. Disabled by default.
- Date range filter with 7-day and 30-day windows [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/610984) in GitLab 19.5.
- **Total number of tool calls** tile and **Top tools by calls** card [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/618956) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_tool_calls`. Enabled by default.
- **Tool calls by action** card [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259004) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_tool_calls`. Enabled by default.
- **Agents by provider** card [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/629071) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_dashboard_charts`. Enabled by default.
- Sessions from connected agents and the audit event count on the **Recent agent sessions** card [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/630095) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_sessions_api`. Enabled by default.
- The **Show** control's **All agents** and **Connected** options [enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260271) in GitLab 19.5.
- **Which AI agents developers are using** card [renamed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269916) to **Agents by provider** in GitLab 19.6.
- Per-tab permissions [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264808) in GitLab 19.6.
-  card:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/629070) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_skillguard_widget`. Disabled by default.
  - Side panel for skills, with , [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/637212) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_dashboard_side_panels`. Disabled by default.
  - Empty card messages and  [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/637873) in GitLab 19.7.
  - [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274297) to beta in GitLab 19.7.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/635619) to require AI Governance in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_session_gate`. Disabled by default.

> [!flag]
> The availability of some tiles and cards on this page is controlled by feature flags.
> For more information, see the history.

Security and compliance teams can use AI Governance Dashboard to monitor AI agent activity across a
group.

> [!warning]
> This feature is in [beta](../../policy/development_stages_support.md).
> It is subject to change without notice.
> For more information, see [GitLab Testing Agreement](https://handbook.gitlab.com/handbook/legal/testing-agreement/).

AI Governance Dashboard surfaces key performance indicators and data cards that give you
visibility on:

- How AI agents are being used.
- Which developers are most active.
- Which projects have the most exposure.

The dashboard shows data for GitLab Duo Agent Platform (DAP) agents and, when the **Show** control
offers it, for connected agents. Connected agents are external coding agents such as Claude Code,
Cursor, and OpenCode that report their sessions to GitLab. By default, the dashboard covers the last
7 days. You can change the date range to the last 30 days.

Prerequisites:

- You have the Owner or Security Manager role for the top-level group or project, or a custom role
  with the `read_agent_artifacts` permission.
  Without it, the **Dashboard** tab shows a message instead of the dashboard.
- On GitLab Self-Managed and GitLab Dedicated, [ClickHouse is configured and enabled for analytics](../../integration/clickhouse.md#enable-clickhouse-for-analytics).
  Without it, the **Total number of tool calls** tile, the tool call cards, and the
  **Agents by provider** card show an empty state.
- [AI Governance turned on](externally-connected-agents.md#turn-on-ai-governance) for the group or project.
  It is off by default.
  This prerequisite applies only when the `ai_governance_session_gate` feature flag is enabled.
  Without AI Governance, the key performance indicator (KPI) tiles and most cards show no data.
  The **MCP servers** card and the GitLab Duo agents in the **Most used agents** card still show data.
- [](ai-audit-events.md#enable-ai-audit-event-storage) turned on
  for the group or project.
  The setting is off by default.
  Without it, the **Total number of tool calls** tile, the tool call cards, and the audit event count
  on the **Recent agent sessions** card show no data.

For a click-through demo, see [AI Governance Dashboard](https://click-through-demo-generator-v-2-d63870.gitlab.io/demos/ai-governance/).

## View the dashboard

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **AI** > **Governance**.
1. Select the **Dashboard** tab.

## Filter the dashboard

Two controls at the top of the dashboard filter the tiles and most cards:

- **Show**: The agents to include:
  - **All agents** (default): GitLab Duo Agent Platform agents and connected agents.
  - **DAP**: GitLab Duo Agent Platform agents.
  - **Connected**: Connected agents.
- **Date range**: **Last 7 days** (default) or **Last 30 days**.

Most cards that ignore the date range say so below their list.

## Key performance indicator (KPI) tiles

The dashboard header shows up to three KPI tiles. Each tile displays a count for the
selected date range and a sparkline showing the daily trend. The tile also shows
the change compared to the previous period of the same length.

### Total number of agents

The **Total number of agents** tile shows the number of distinct active agent
instances in the selected date range. An agent instance is unique per user,
project, namespace, agent type, and environment. A connected agent instance is
unique per user, project, agent type, and agent identity. GitLab Duo Agentic Chat
conversations are excluded from this count.

### Total number of agent sessions

The **Total number of agent sessions** tile shows the total number of agent
workflow sessions in the selected date range. This includes all DAP workflow
types: IDE, web, chat, and ambient sessions. Agentic Chat is included. With **All agents**
or **Connected**, the tile also counts sessions of connected agents.

### Total number of tool calls

The **Total number of tool calls** tile shows the number of times agents invoked
a tool in the selected date range. Every invocation counts, so a tool called 10
times adds 10. The tile counts tool calls from GitLab Duo agents and from connected agents
that report them, such as Claude Code.

## Data cards

Below the KPI tiles, data cards provide breakdowns of agent activity.

### Agents by provider

The **Agents by provider** card shows a ring chart of the
distinct developers who used AI agents in the selected date range. The total is
in the center of the chart. The slices depend on the **Show** control:

- With **All agents**, one slice per agent product, such as **GitLab Duo**, **Claude**,
  **Cursor**, or **OpenCode**.
- With **DAP**, one slice per GitLab Duo Agent Platform flow type, such as chat, code review, or
  software development.
- With **Connected**, one slice per connected agent type.

Hover over a slice to see its developer count and its share of all developers. A
developer who used two agents is counted in both slices, so the shares can add up
to more than 100%.

Select **View all agents** to open the group's **Agents** page.

### Top tools by calls

The **Top tools by calls** card lists the 10 tools that agents invoked most
often in the selected date range, with the number of calls for each. The card
follows the **Show** control and the date range.

Select **View tool management** to open the **Tool management** tab, where you set
what each tool is allowed to do.

### Tool calls by action

The **Tool calls by action** card shows a ring chart of the tool calls in the
selected date range, grouped by the action type of the tool:

- **Read**
- **Write**
- **Destructive**
- **Unclassified**, for tools with no known action type.

For GitLab Duo agents, the action type comes from **Tool management**. For
connected agents such as Claude Code, Cursor, Codex, and OpenCode, the action type comes from
a reviewed list of each agent's known tools. Tools that are not on that list are
**Unclassified**.

The total number of calls is in the center of the chart. The legend shows each
action's share.

Select **View tool registry** to open the **Tool management** tab.

### Recent agent sessions

The **Recent agent sessions** card lists the latest agent sessions from the last 180 days, newest first.
It ignores the date range. It follows the **Show** control.

The card lists sessions from GitLab Duo and from connected agents. Each row
shows the agent that ran the session, such as **GitLab Duo**, **Claude (glab)**,
**Cursor (glab)**, or **Claude (Compliance API)**, and the number of audit
events the session produced.

Select a GitLab Duo session to open it in the
[AI audit event report](ai-audit-events.md). Select a connected agent session to
open the report without opening a session. Select **View all audit logs** to open
the full report.

### Most used agents

The **Most used agents** card lists the agents used most in your group over the
last 30 days, with the project each agent belongs to. The ranking always covers
30 days, whatever date range you select.

### Most active developers using agents

The **Most active developers using agents** card shows the top users by agent session count
over the selected date range. Use this to understand which developers are most
actively using AI agents.

### Top projects by agent sessions

The **Top projects by agent sessions** card shows the top projects
by agent session count over the selected date range. Use this to identify which
projects have the highest volume of AI agent activity.

### MCP servers

The **MCP servers** card lists the Model Context Protocol (MCP) servers
registered for your group, with their status. Use this to see which external
MCP servers your agents can reach.

To read a server's full description, hover over or focus the truncated
description text.

The card lists registered servers only. It does not show how often each server
is used.

### Most vulnerable skills

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

> [!flag]
> The availability of this card is controlled by a feature flag.
> For more information, see the history.

The  card shows the AI agent skill files that
[SkillGuard](../application_security/configuration/security_configuration_profiles.md#skillguard-profile)
flagged in your group or project.
The card ignores the date range and the  control.

On GitLab.com, SkillGuard is in limited beta, and GitLab turns it on for selected top-level groups.
To join, contact your GitLab account team.

The card:

- Counts the open SkillGuard findings, those detected or confirmed, by severity.
- Lists the five findings with the highest severity, and the project of each.
  To see the SkillGuard verdict for a skill, hover over the skill.
  The verdict is malicious, dangerous, suspicious, or risky.
  SkillGuard sets the verdict and the severity separately, so a high-severity skill can be malicious.
- Links each skill to its vulnerability.
  To open the vulnerability report filtered to SkillGuard findings, select
  .
  The link shows only when the card lists findings.

#### Empty card messages

When the card has no findings, a message explains why:

| Message | Meaning |
| ------- | ------- |
|  | The top-level group does not have a subscription that includes SkillGuard. |
|  | SkillGuard is not turned on for the top-level group yet. On GitLab.com, GitLab turns it on. On GitLab Self-Managed, an administrator turns on the `skillguard_scan_flow` and `skillguard_analyzer` feature flags. |
|  | No project has the SkillGuard profile, or the SkillGuard flow is off. |
|  | SkillGuard is on, but no scan has produced a report yet. |
|  | No scan has produced a report, and a scan failed. |
|  | SkillGuard scanned, and no skill has a detected or confirmed finding. |

On a group dashboard, the card shows scan results from every project that has the SkillGuard profile.
If the top-level group turns off foundational flows, an empty card shows
 in place of the other messages.
Findings from earlier scans still show.

#### Turn on SkillGuard

When SkillGuard is off, the card shows  if you have
the role to turn on the missing setting.
Otherwise, the card names the role to ask.

The button opens the first setting that is off, in this order:

| Setting | Page that opens | Role required |
| ------- | --------------- | ------------- |
| SkillGuard profile | On a project dashboard, the security configuration for the project. On a group dashboard, the SkillGuard page of the security configuration for the group. | Maintainer, Security Manager, or Owner |
| Foundational flows and the SkillGuard flow for the top-level group | The GitLab Duo settings for the top-level group. | Owner of the top-level group |
| Foundational flows for the project, on a project dashboard | The GitLab Duo settings for the project. | Maintainer or Owner of the project, unless a group controls the setting |

Prerequisites:

- The Owner role for the top-level group.
-  turned on [for the instance or top-level group](../duo_agent_platform/environment_sandbox.md#configure-network-access-controls-for-your-instance-or-group).

To turn on SkillGuard for a group:

1. On the AI Governance dashboard for your group, on the
   card, select .
1. Apply the SkillGuard profile to each project you want to scan.
   For more information, see [apply profiles in the UI](../application_security/configuration/security_configuration_profiles.md#apply-profiles-in-the-ui).
1. Return to the dashboard.
   If the card still shows , select
    again.
1. In the GitLab Duo settings, turn on ,
   , and the
    flow.
   For more information, see [turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

The card shows  until SkillGuard scans a project.
SkillGuard scans a project after a pipeline on the default branch of the project succeeds.
Each scan consumes [GitLab Credits](../../subscriptions/gitlab_credits.md).

#### Review and remove a flagged skill

> [!flag]
> The availability of the side panel is controlled by a feature flag.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

When the side panel is available, a skill you select on the card opens in a side panel.
The panel shows:

- The status of the finding, and when SkillGuard detected it.
- The confidence and risk score from SkillGuard.
- The skill file.
- What SkillGuard found, the risk flags, and the OWASP agentic categories the skill matches.

To open the full vulnerability, select .

Prerequisites:

- Access to the AI Governance dashboard.
- The Developer, Maintainer, or Owner role for the project of the skill.

To remove a flagged skill:

1. On the  card, select the skill.
1. In the side panel, select .
1. In the dialog, select .

GitLab creates a branch that deletes the skill files.
GitLab then opens a merge request titled `Remove the <skill> skill flagged by SkillGuard`
and links the merge request to the vulnerability.
The skill stays in the repository until the merge request merges.
After the merge request merges, the panel shows .

## Related topics

- [AI Governance](_index.md)
- [Tool governance](tool-governance.md)
- [GitLab Duo Agent Platform](../duo_agent_platform/_index.md)
