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
  - Side panel for skills [enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/643580) in GitLab 19.7.
  - Empty card messages and  [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/637873) in GitLab 19.7.
  - [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274297) to beta in GitLab 19.7.
  - [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/642569) in GitLab 19.7.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/635619) to require AI Governance in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_session_gate`. Disabled by default.
- Summary tiles, dashboard sections, and new card titles:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274320) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_dashboard_ga_layout`. Disabled by default.
  - [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/643581) in GitLab 19.7.
- Side panels for card items:
  - [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269500) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_dashboard_side_panels`. Disabled by default.
  - [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/643580) in GitLab 19.7.
- Feature flag `ai_governance_sessions_api` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/630933) in GitLab 19.7.
- Review order,  column, and  on the  card [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280619) in GitLab 19.8 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_violations`. Disabled by default.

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

Users with the `read_agent_artifacts` permission can also read the full content of most sessions.
For more information, see [who can view a session](../duo_agent_platform/sessions/_index.md#who-can-view-a-session).

Prerequisites:

- You have one of the following:
  - The Owner or Security Manager role for the project or top-level group.
  - Auditor access or administrator access.
  - A custom role with the `read_agent_artifacts` permission.

  Without one of these, the  tab shows a message instead of the dashboard.
- On GitLab Self-Managed and GitLab Dedicated, [ClickHouse is configured and enabled for analytics](../../integration/clickhouse.md#enable-clickhouse-for-analytics).
  Without it, the  tile does not show, and the tool call cards
  and the  card show an empty state.
- [AI Governance turned on](settings.md#turn-on-ai-governance) for the group or project.
  It is off by default.
  This prerequisite applies only when the `ai_governance_session_gate` feature flag is enabled.
  Without AI Governance, the summary tiles and most cards show no data.
  The  card still shows data.
- [](ai-audit-events.md#enable-ai-audit-event-storage) turned on
  for the group or project.
  The setting is off by default.
  Without it, the  tile and the tool call cards show no data.

For a click-through demo, see [AI Governance Dashboard](https://click-through-demo-generator-v-2-d63870.gitlab.io/demos/ai-governance/).

## View the dashboard

1. In the top bar, select **Search or go to** and find your top-level group.
1. In the left sidebar, select **AI** > **Governance**.
1. Select the  tab.

## Filter the dashboard

Two controls at the top of the dashboard filter the tiles and most cards:

- : The agents to include:
  -  (default): GitLab Duo Agent Platform agents and connected agents.
  - : GitLab Duo Agent Platform agents.
  - : Connected agents.
- :  (default) or
  .

Cards that follow the date range show it below their title.

## Summary tiles

The top of the dashboard shows up to four summary tiles.
Each tile sums up a section of the dashboard. To go to that section, select the tile.

- : The number of distinct agent instances with at least
  one session in the selected date range. An agent instance is unique per user, project, namespace,
  agent type, and environment. A connected agent instance is unique per user, project, agent type,
  and agent identity. GitLab Duo Agentic Chat conversations are not counted.
- : The number of distinct developers who used AI agents
  in the selected date range.
- : The number of open Skill Analyzer findings.
  This tile shows only when the
  [](#most-vulnerable-skills) card is available.
- : The number of times agents invoked a tool in the
  selected date range. Every invocation counts, so a tool called 10 times adds 10.

The  and  tiles
also show the change from the previous period of the same length, as a percentage.

The bottom of a tile lists what to review:

- : The number of findings with critical severity,
  shown as malicious skills.
- : The number of destructive tool calls.

A tile with nothing to review shows .

## Data cards

Below the summary tiles, the dashboard groups its cards into sections, one for each tile:

- :
  [](#agents-by-type),
  [](#most-active-projects), and
  [](#agent-sessions-to-review).
- :
  [](#most-active-users).
- :
  [](#most-vulnerable-skills).
- :
  [](#mcp-servers),
  [](#tool-calls-by-risk), and
  [](#most-called-tools).

A section shows only when at least one of its cards is available.
When you select an item on a card, the item opens in a [side panel](#side-panels).

### Agents by type

The  card shows a ring chart of the
distinct developers who used AI agents in the selected date range. The total is
in the center of the chart. The slices depend on the  control:

- With , one slice per agent product, such as **GitLab Duo**, **Claude**,
  **Cursor**, or **OpenCode**.
- With , one slice per GitLab Duo Agent Platform flow type,
  such as chat, code review, or software development.
- With , one slice per connected agent type.

Sessions from an agent that GitLab doesn't recognize appear in an  slice.
With , sessions without a flow type appear in .

Hover over a slice to see its developer count and its share of all developers. A
developer who used two agents is counted in both slices, so the shares can add up
to more than 100%.

Select a slice to see the sessions of that agent in a side panel.
To open the sessions in the  tab, select
.

### Most active projects

The  card shows the five projects
with the most agent sessions in the selected date range. Use this to identify which
projects have the highest volume of AI agent activity.

Select a project to see its sessions in a side panel.

### Agent sessions to review

The  card lists the five latest agent sessions
in the selected date range. It follows the  control.

Each row shows the session ID, the agent that ran the session, the user who triggered it,
and the project. The agent is **GitLab Duo**, a connected agent such as **Claude** or **Cursor**,
or **GitLab MCP server**.

Select a session to see its details in a side panel.
To open the [AI audit event report](ai-audit-events.md), select
.

#### Sessions that need review

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

On GitLab Self-Managed and GitLab Dedicated, this feature requires
ClickHouse configured and enabled for analytics.

The card lists sessions that need review first, then reviewed sessions, then the latest other sessions.

The  column shows
when a session has a violation that is still detected or in review, and
 when every violation in the session is resolved or dismissed.

When a session needs review, select
to open the AI audit event report filtered to sessions with violations,
with the same date range and  setting.

### Most active users

The  card shows the five users with the most
agent sessions in the selected date range. Use this to understand which developers are most
actively using AI agents.

Select a user to see their sessions in a side panel.

### MCP servers

The  card lists Model Context Protocol (MCP) servers
registered for your group. Blocked servers are marked .
The card ignores the date range and the  control.

If you can view the  tab, select a server to see its details
in a side panel. From the panel, you can
[block or allow the server](tool-governance.md#block-model-context-protocol-mcp-servers).
To see all servers in the  tab, select .

The card lists registered servers only. It does not show how often each server
is used.

### Tool calls by risk

The  card shows a ring chart of the tool calls in the
selected date range, grouped by the action type of the tool:

-
-
-
- , for tools with no known action type.

For GitLab Duo agents, the action type comes from **Tool management**. For
connected agents such as Claude Code, Cursor, Codex, and OpenCode, the action type comes from
a reviewed list of each agent's known tools. Tools that are not on that list are
**Unclassified**.

The total number of calls is in the center of the chart. The legend shows each
action's share.

To open the  tab, select .

### Most called tools

The  card lists the 10 tools that agents invoked most
often in the selected date range, with the number of calls for each. A colored square shows the
action type of each tool. The card follows the  control and the
date range.

Select a tool to see the sessions that called it in a side panel.
To open the  tab, where you set what each tool is allowed
to do, select .

### Most vulnerable skills

- Tier: Ultimate
- Offering: GitLab.com
- Status: Beta

> [!flag]
> The availability of this card is controlled by a feature flag.
> For more information, see the history.

The  card shows the AI agent skill files that
[Skill Analyzer](../application_security/configuration/security_configuration_profiles.md#skill-analyzer-profile)
flagged in your group or project.
The card ignores the date range and the  control.

Skill Analyzer is in limited beta.
On GitLab.com, GitLab turns on Skill Analyzer for selected top-level groups.
To join, [request access](https://about.gitlab.com/early-access-preview/#form) or contact your GitLab account team.

The card:

- Counts the open Skill Analyzer findings, those detected or confirmed, by severity.
- Lists the five findings with the highest severity, and the project of each.
  To see the Skill Analyzer verdict for a skill, hover over the skill.
  The verdict is malicious, dangerous, suspicious, or risky.
  Skill Analyzer sets the verdict and the severity separately, so a high-severity skill can be malicious.
- Links each skill to its vulnerability.
  To open the vulnerability report filtered to Skill Analyzer findings, select
  .
  The link shows only when the card lists findings.

#### Empty card messages

When the card has no findings, a message explains why:

| Message | Meaning |
| ------- | ------- |
|  | The top-level group does not have a subscription that includes Skill Analyzer. |
|  | Skill Analyzer is not turned on for the top-level group yet. On GitLab.com, GitLab turns it on. |
|  | No project has the Skill Analyzer profile, or the Skill Analyzer flow is off. |
|  | Skill Analyzer is on, but no scan has produced a report yet. |
|  | No scan has produced a report, and a scan failed. |
|  | Skill Analyzer scanned, and no skill has a detected or confirmed finding. |

On a group dashboard, the card shows scan results from every project that has the Skill Analyzer profile.
If the top-level group turns off foundational flows, an empty card shows
 in place of the other messages.
Findings from earlier scans still show.

#### Turn on Skill Analyzer

When Skill Analyzer is off, the card shows  if you have
the role to turn on the missing setting.
Otherwise, the card names the role to ask.

The button opens the first setting that is off, in this order:

| Setting | Page that opens | Role required |
| ------- | --------------- | ------------- |
| Skill Analyzer profile | On a project dashboard, the security configuration for the project. On a group dashboard, the Skill Analyzer page of the security configuration for the group. | Maintainer, Security Manager, or Owner |
| Foundational flows and the Skill Analyzer flow for the top-level group | The GitLab Duo settings for the top-level group. | Owner of the top-level group |
| Foundational flows for the project, on a project dashboard | The GitLab Duo settings for the project. | Maintainer or Owner of the project, unless a group controls the setting |

Prerequisites:

- The Owner role for the top-level group.
-  turned on [for the top-level group](../duo_agent_platform/environment_sandbox.md#configure-top-level-group-network-access-controls-gitlabcom).

To turn on Skill Analyzer for a group:

1. On the AI Governance dashboard for your group, on the
   card, select .
1. Apply the Skill Analyzer profile to each project you want to scan.
   For more information, see [apply profiles in the UI](../application_security/configuration/security_configuration_profiles.md#apply-profiles-in-the-ui).
1. Return to the dashboard.
   If the card still shows , select
    again.
1. In the GitLab Duo settings, turn on  and select the
    flow under
   .
   For more information, see [turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

The card shows  until Skill Analyzer scans a project.
Skill Analyzer scans a project after a pipeline on the default branch of the project succeeds.
Scans do not consume [GitLab Credits](../../subscriptions/gitlab_credits.md) during the limited beta.

#### Review and remove a flagged skill

> [!flag]
> The availability of the side panel is controlled by a feature flag.
> For more information, see the history.

When the side panel is available, a skill you select on the card opens in a side panel.
The panel shows:

- The status of the finding, and when Skill Analyzer detected it.
- The confidence and risk score from Skill Analyzer.
- The skill file.
- What Skill Analyzer found, the risk flags, and the OWASP agentic categories the skill matches.

To open the full vulnerability, select .

Prerequisites:

- Access to the AI Governance dashboard.
- The Developer, Maintainer, or Owner role for the project of the skill.

To remove a flagged skill:

1. On the  card, select the skill.
1. In the side panel, select .
1. In the dialog, select .

GitLab creates a branch that deletes the skill files.
GitLab then opens a merge request titled `Remove the <skill> skill flagged by Skill Analyzer`
and links the merge request to the vulnerability.
The skill stays in the repository until the merge request merges.
After the merge request merges, the panel shows .

## Side panels

> [!flag]
> The availability of side panels is controlled by a feature flag.
> For more information, see the history.

When you select an item on a card, the item opens in a side panel:

- A slice on the  card, a project, a user, or a tool
  opens the sessions for that item. To see the details of a session, select it.
- A session opens its details and audit events.
- An MCP server opens its status, description, connection, transport protocol, and
  authentication method.
- A skill opens its Skill Analyzer finding.
  For more information, see [review and remove a flagged skill](#review-and-remove-a-flagged-skill).

## Related topics

- [AI Governance](_index.md)
- [Tool governance](tool-governance.md)
- [GitLab Duo Agent Platform](../duo_agent_platform/_index.md)
