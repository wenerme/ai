# AI Governance settings

Turn on AI Governance and choose which AI audit events GitLab captures, stores, and streams.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- The  setting [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261994) in GitLab 19.6.
- The , , and  settings [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/642466) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_settings_page`. Disabled by default.
- The sub-settings take effect [with a feature flag](../../administration/feature_flags/_index.md) named `ai_governance_session_gate`. Disabled by default.

> [!flag]
> The availability of the settings pages and the effect of the sub-settings are controlled by feature flags.
> For more information, see the history.

Use the AI Governance settings to choose which AI agent activity GitLab captures, stores, and streams
as [AI audit events](ai-audit-events.md).
You can change the settings for an instance, a group, or a project.

The settings are:

- : The umbrella setting. It is off by default.
- Three sub-settings that apply to one source of events each:
  -  for GitLab Duo Agent Platform sessions.
  -  for external agent sessions.
  -  for tool calls to the GitLab MCP server.
- [](ai-audit-events.md#enable-ai-audit-event-storage):
  Controls storage of AI audit events.

## What the settings control

What the settings do depends on the `ai_governance_session_gate` feature flag.
GitLab evaluates the flag for each top-level group.

| Setting                                                                                 | Flag disabled (default) | Flag enabled |
|:----------------------------------------------------------------------------------------|:------------------------|:-------------|
|                                      | Required for GitLab MCP server audit events. No other effect. | Required for the dashboard, the audit log, connected agents, and for capturing, storing, and streaming AI audit events. |
|                | No effect. | GitLab Duo Agent Platform events are stored only when this setting is on. |
|                          | No effect. GitLab captures external agent sessions based on the  setting. | Required to capture external agent sessions. When off, GitLab does not capture, store, or stream them. |
|                                       | No effect. | GitLab MCP server events are stored only when this setting is on. |
|                                        | Controls storage for all sources. | Not used. Storage follows the settings above. |

When the flag is enabled:

- Streaming does not depend on the GitLab Duo Agent Platform or MCP sub-settings.
  GitLab streams these events when AI Governance and
  [AI audit event streaming](../../administration/compliance/audit_event_streaming.md#ai-audit-event-streaming)
  are on.
- The external agents sub-setting also applies to sessions that GitLab reads from the
  [Anthropic Compliance API](anthropic-compliance-api.md).

The sub-settings control which events GitLab stores or captures. They do not hide events on the dashboard.

## Turn on AI Governance

AI Governance is off by default. On GitLab.com, you cannot turn it on for projects in a personal namespace.

Prerequisites:

- For a group, the Owner role.
- For a project, the Maintainer or Owner role.
- For an instance, administrator access.

Turn on AI Governance for the instance, a group, or a project in the UI or with the API.
Changes to a group apply to its subgroups and projects in the background, which can take a few minutes.

### In the UI

The settings pages require the `ai_governance_settings_page` feature flag to be enabled.

For a group or project:

1. In the top bar, select **Search or go to** and find your group or project.
1. Select  > .
1. Expand .
1. Turn on the  toggle.
1. Optional. Turn on the sub-settings you need.

For the instance:

1. In the upper-right corner, select .
1. In the left sidebar, select  > .
1. Expand .
1. Turn on the  toggle.
1. Optional. Turn on the sub-settings you need.

Each toggle is saved immediately.

### With the API

Use these APIs:

- The [groups API](../../api/groups.md#update-group-attributes) with `PUT /groups/:id`.
  Set `ai_governance_enabled`, `lock_ai_governance_enabled`, the three sub-settings, and their locks.
  The API accepts the sub-settings only when the `ai_governance_settings_page` feature flag is enabled.
  The API returns them only to administrators and group Owners.
- The [application settings API](../../api/settings.md) with the same attributes.
  Changing a value updates all groups and projects.
- The [projects API](../../api/projects.md) returns `ai_governance_enabled` and
  `ai_governance_external_agents_enabled` for a project. You cannot set them on a project.

For example, to turn on AI Governance and the external agents sub-setting for a group:

```shell
curl --request PUT \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --data "ai_governance_enabled=true&ai_governance_external_agents_dashboard_enabled=true" \
  --url "https://gitlab.example.com/api/v4/groups/<group_id>"
```

## Cascade and locks

The settings cascade from instance to group to project.
A lock at a higher level prevents lower levels from changing the value:

- When a group turns a setting off and locks it, its subgroups and projects
  cannot turn it on.
- When a group turns a setting on and locks it, its subgroups and projects
  cannot turn it off.

Each `lock_` attribute in the API is `true` when the group, a parent group, or the instance enforces the setting.

The lock for  (`lock_ai_governance_enabled`)
is separate from the locks for the three sub-settings.
To stop subgroup Owners from changing all of them, lock each setting.

To change the three sub-settings or , you must have the Owner or Security Manager role.
