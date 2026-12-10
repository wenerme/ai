# Foundational agents

- Tier: [Free](../../../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated, GitLab Dedicated for Government

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/576618) as a beta in GitLab 18.6.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/585273) in GitLab 18.8.
- Available on the Free tier on GitLab.com with GitLab Credits in GitLab 18.10.

Foundational agents are specialized AI assistants that extend the capabilities of GitLab Duo Chat
with domain-specific expertise and context awareness.

Unlike the general-purpose GitLab Duo agent, foundational agents understand the unique workflows,
frameworks, and best practices of their specialized domains. Each agent combines deep knowledge of
GitLab features with role-specific reasoning to provide targeted help that aligns with how
practitioners actually work.

Foundational agents are built and maintained by GitLab and display a GitLab-maintained badge ().

## Prerequisites

- Meet the [prerequisites for the GitLab Duo Agent Platform](../../_index.md#prerequisites).
- Have [foundational agents turned on](#turn-foundational-agents-on-or-off).

## Available foundational agents

The following foundational agents are available in the GitLab UI, VS Code, and JetBrains IDEs.
Tier availability varies by agent. For details, see each agent's page.

| Agent | Description |
|-------|-------------|
| [CI Expert](../../../../topics/build_your_application/ci_expert_agent.md) | Create, debug, and optimize GitLab CI/CD pipelines. |
| [Data Analyst](../../../analytics/data_analyst.md) | Analyze and visualize platform data. |
| [Flow Creator](flow_creator.md) | Create custom flows for the AI Catalog from Chat. |
| [Onboarding Agent](onboarding_guide.md) | Adopt the GitLab DevSecOps platform, from first repository import through security and compliance maturity. |
| [Permissions Assistant](../../../../auth/tokens/permissions_assistant.md) | Select the correct permissions for a fine-grained personal access token. |
| [Planner](planner.md) | Get assistance with product management and planning workflows. |
| [Security Analyst](../../../application_security/security_analyst_agent.md) | Get assistance with security analysis and vulnerability management. |
| [Support Assistant](support_assistant.md) | Diagnose and resolve GitLab product problems. |

## Duplicate an agent

- Offering: GitLab.com

To make changes to a foundational agent, create a copy of it.

Prerequisites:

- You must have the Maintainer or Owner role for the project.

To duplicate an agent:

1. In the top bar, select **Search or go to** > **Explore**.
1. Select **AI Catalog**, then select the **Agents** tab.
1. Select the agent you want to duplicate.
1. In the upper-right corner, select **Actions** () > **Duplicate**.
1. Under **Visibility & access**:
   1. From the **Managed by** dropdown list, select a project for the agent.
   1. For **Visibility**, select **Private** or **Public**.
1. Optional. Edit any fields you want to change.
1. Select **Create agent**.

A custom agent is created. To use it, you must [turn it on](../custom.md#turn-on-an-agent).

## Turn foundational agents on or off

- Foundational agent settings for top-level groups [changed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) to remove the option for individual agents to follow the default, in GitLab 19.6 [with a feature flag](../../../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Disabled by default.
  - [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/630145) in GitLab 19.7.
- For top-level groups, the default status for newly released foundational agents [changed](https://gitlab.com/groups/gitlab-org/-/work_items/23651) to off in GitLab 19.7 [with a feature flag](../../../../administration/feature_flags/_index.md) named `duo_group_agent_readiness_settings`. Enabled by default.

> [!flag]
> The change to foundational agent settings for top-level groups is controlled by a feature flag.
> For more information, see the history.

By default, foundational agents are turned on.
You can turn them on or off for a top-level group (namespace) or for an instance.

If you turn foundational agents off:

- For a top-level group, all foundational agents are turned off, including individual agents
  you previously turned on.
- For an instance, foundational agents that follow the default setting are turned off. This includes
  newly released agents. Agents set to  stay on.
- You can still use the default GitLab Duo Agent.

### For GitLab.com

Prerequisites:

- You must have the Owner role for the group.

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Select **Change configuration**.
1. Under , turn the  toggle on or off.
1. Under , select the checkbox for each agent you want to turn on,
   or select .

   Agents that GitLab releases after you save these settings are not turned on automatically.
   These agents have a  badge until you next save.
1. Select **Save changes**.

These settings apply to:

- Users who have the top-level group as the [default GitLab Duo namespace](../../../profile/preferences.md#set-a-default-gitlab-duo-namespace).
- Users without a default namespace, and who visit a namespace that belongs to the top-level group.

If you turn off foundational agents for a top-level group, users with that group as their default GitLab Duo namespace can't access foundational agents in any namespace.

### For an instance

Prerequisites:

- You must be an administrator.

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Select **Change configuration**.
1. Under **Foundational agents**, for **Default availability**, select one of the following:
   - **On**
   - **Off**
1. Under **Availability settings**, for each agent, select one of the following:
   - **On**
   - **Off**
   - **Use default (On)** or **Use default (Off)**
1. Select **Save changes**.
