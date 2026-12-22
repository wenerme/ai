# AI Governance

Monitor, audit, and control AI agent activity across your organization.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

The AI Governance features help security and compliance teams
monitor, audit, and control AI agent activity across an organization.

These features apply to both GitLab Duo Agent Platform agents and external agents
such as Claude Code and Cursor that connect through the GitLab MCP server.

## Features

| Feature | Description |
|:--------|:------------|
| [AI Governance Dashboard](governance-dashboard.md) | Monitor AI agent sessions, audit logs, and developer exposure across a group. |
| [AI audit events](ai-audit-events.md) | Browse and filter a unified record of agent activity for compliance and governance purposes, including tool calls to the GitLab MCP server. |
| [Tool governance](tool-governance.md) | Configure Allow, Ask, and Deny policies for agent tools, enforced at execution time for all connecting clients. |
| [Ingest Claude Code sessions from the Anthropic Compliance API](anthropic-compliance-api.md) | Record the Claude Code sessions of your Claude Enterprise organization from the Anthropic Compliance API, without changes to the computers of your users. |
| [AI Governance settings](settings.md) | Turn on AI Governance and choose which AI audit events GitLab captures, stores, and streams. |
| [Connect external agents](externally-connected-agents.md) | Record Claude Code, Cursor, and Codex sessions with the GitLab CLI so they appear on the dashboard as external agents. |

Each feature has different tier and availability requirements. Check the individual feature page for details.

## Related topics

- [GitLab Duo Agent Platform](../duo_agent_platform/_index.md)
- [Compliance features](../compliance/_index.md)
- [Audit events](../compliance/audit_events.md)
