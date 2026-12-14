# Integrate with the Anthropic Compliance API

Connect your Claude Enterprise organization to GitLab to record Claude Code sessions for AI governance and auditing.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261009) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `claude_code_compliance_api_ingestion`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273614) to [beta](../../policy/development_stages_support.md#beta) in GitLab 19.7.
- UI to set up and manage the integration [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273840) in GitLab 19.7.
- Automatic turn-off of failing integrations, and sync of missed periods, [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/266175) in GitLab 19.7.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280354) in GitLab 19.7.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

If your organization uses Claude Enterprise, GitLab can read the Claude Code sessions of your users
from the [Anthropic Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-sessions).
When the integration is configured, GitLab records each session as an AI Governance session
in your top-level group.
GitLab records each message in the session transcript as AI audit events.

GitLab receives only local sessions, which run in the terminal, in Claude Desktop, or in an IDE extension
on the computers of your users.
Anthropic does not return these sessions:

- Claude Code cloud sessions
- Sessions that use a Claude Console API key
- Sessions through a third-party cloud platform, such as Amazon Bedrock
- Sessions under zero data retention

The first sync reads only the sessions that were updated in the last 12 hours.
GitLab records an older session only if the session is updated again.
When GitLab first records a session, it reads the whole transcript that Anthropic returns,
including messages from before you set up the integration.

> [!warning]
> This feature is in [beta](../../policy/development_stages_support.md).
> It is subject to change without notice.
> For more information, see [GitLab Testing Agreement](https://handbook.gitlab.com/handbook/legal/testing-agreement/).

With this integration, you do not need to install anything on the computers of your users.
To record sessions from your users' computers with the GitLab CLI, see
[Connect external agents to the AI Governance dashboard](externally-connected-agents.md).
If you use both, GitLab can record the same session twice.
Nothing links a session recorded by the GitLab CLI to the same session read from Anthropic.

You can set up and manage the integration in the GitLab UI or with the GraphQL API.

## How GitLab syncs sessions

GitLab syncs sessions every six hours.
Each sync has these steps:

1. GitLab lists the sessions that were updated at Anthropic in the last 12 hours.
   If syncs did not run or failed, the list reaches back to the last completed sync, up to seven days.
   For example, syncs do not run while the integration is turned off.
   GitLab misses sessions that were last updated before that period.
1. GitLab skips sessions that are not Claude Code sessions.
1. GitLab matches each session to a GitLab user, and skips sessions that it cannot match.
1. GitLab records each new session once, with the start time from Anthropic.
1. GitLab reads the new messages in the transcript of each session,
   and records them as AI audit events.

GitLab reads quiet sessions less often than active ones, so new messages
in a quiet session can take more than one sync to appear.

### Recorded events

GitLab records an AI audit event for each part of a message:

| Event | Recorded for |
|-------|--------------|
| `ai_claude_user_input_received` | Text from the user. |
| `ai_claude_response_received` | Text from Claude Code. |
| `ai_claude_tool_invoked` | A tool call, with the tool name and its input. |
| `ai_claude_tool_response_received` | The result of a successful tool call. |
| `ai_claude_tool_execution_failed` | The result of a failed tool call. |
| `ai_claude_content_unavailable` | A message whose content Anthropic did not provide, with the reason. |

GitLab cuts long content to these sizes:

- Text: 500 bytes.
- Each value of a tool input: 2,000 bytes.
- A successful tool result: 1,000 bytes.
- A failed tool result: 2,000 bytes.

Each event shows whether its content was cut, and the original size.

### Match Anthropic users to GitLab users

The email address of the Claude account is the only value that GitLab and Anthropic share.
GitLab matches confirmed email addresses only, both primary and secondary.

GitLab skips a session in these cases:

- Anthropic does not return an email address for the user, for example because the
  Claude account was deleted or left the Claude organization.
- No GitLab user has a confirmed email address that matches.
- More than one GitLab user has a confirmed email address that matches.
- The matched user is blocked, banned, or deactivated.
- The matched user is not a direct member of the top-level group or one of its subgroups.
  Membership of a project, or of a group that the group is shared with, does not count.
- Every membership of the matched user in the top-level group and its subgroups is awaiting a seat
  or has the Minimal Access role.

GitLab does not store skipped sessions.
After you fix the match, the next sync records the session only if
the session was updated in the period that the sync reads.
This period is at least the last 12 hours.

If a matched user leaves the group, GitLab keeps the sessions it already recorded for that user.
While the user is not a member, GitLab does not record new messages in those sessions.

## Audit events for integration changes

GitLab records a group audit event when a user with the Owner role creates, updates, or deletes the integration.
GitLab also records an audit event when it
[turns off the integration itself](#when-gitlab-turns-off-the-integration).
That audit event has `(System)` as the author and includes the reason in the message.
For the event names, see [audit event types](../compliance/audit_event_types.md).

## Prerequisites

- The Owner role for a top-level group.
  You cannot set up the integration for a subgroup.
- The top-level group is not archived or pending deletion.
- A Claude Enterprise organization with the Compliance API turned on.
- A Compliance Access Key with the `read:compliance_user_data` scope.
- Local sessions are available for your Claude organization.
- [AI audit event storage](ai-audit-events.md#enable-ai-audit-event-storage) turned on
  for the top-level group.
  Without it, GitLab records only the sessions, not their messages.
- On GitLab Self-Managed and GitLab Dedicated, your instance can connect to `https://api.anthropic.com`.

## Create a Compliance Access Key

In claude.ai, create a Compliance Access Key with only the `read:compliance_user_data` scope.
For the steps and the roles that can create a key, see
[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)
in the Anthropic documentation.

> [!warning]
> A Compliance Access Key with the `read:compliance_user_data` scope can read every session transcript
> in your Claude organization.
> Store the key in a secrets manager.
> GitLab stores the key encrypted and never returns the key in the API.

## Set up the integration

To set up the integration, save the Compliance Access Key to your top-level group.
GitLab checks the key with Anthropic before it saves the key.
The check can take up to 10 seconds.

To set up the integration in the UI:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. On the  card, select .
1. In the  text box, enter your Compliance Access Key.
1. Select .

To set up the integration with the GraphQL API, use the
[`anthropicComplianceIntegrationCreate`](../../api/graphql/reference/mutations.md#anthropiccomplianceintegrationcreate)
mutation.
Replace `<group-path>` with the full path of your top-level group,
and `<compliance-access-key>` with your key.

```graphql
mutation {
  anthropicComplianceIntegrationCreate(input: {
    groupPath: "<group-path>",
    apiKey: "<compliance-access-key>"
  }) {
    anthropicComplianceIntegration {
      enabled
      disabledReason
    }
    errorReason
    errors
  }
}
```

If the request succeeds and local sessions are available, `enabled` is `true` and GitLab starts to ingest sessions at the next scheduled sync.

If the key works, but local sessions are not available for your Claude organization,
GitLab saves the key, sets `enabled` to `false`,
and sets `disabledReason` to `LOCAL_SESSIONS_UNAVAILABLE`.

After Anthropic makes local sessions available, [turn on the integration](#turn-the-integration-on-or-off).

If the request fails, `errorReason` contains one of these values:

| Value | Meaning |
|-------|---------|
| `BLANK_KEY` | The key is empty. |
| `INVALID_KEY` | Anthropic rejected the key. Check the key and its scopes. |
| `RATE_LIMITED` | GitLab or Anthropic rate limited the request. Try again later. |
| `VERIFICATION_FAILED` | GitLab could not reach Anthropic to check the key. Try again later. |
| `INVALID_INTEGRATION` | The integration is not valid. For example, the group already has an integration. |

GitLab allows 10 key checks each hour for each group and for each user.
Failed attempts count toward this limit.

## Check the integration status

Prerequisites:

- The Owner role for the top-level group.
  On GitLab Self-Managed and GitLab Dedicated, you can have the [auditor access level](../../administration/auditor_users.md) instead.

In the UI, the  card on the  >  page
of the top-level group shows this information:

- Whether the integration is active or not.
- When the audit log was last updated, which is when the last completed sync started.
- If GitLab turned off the integration, the reason and the action to take.

Only users with the Owner role can change the integration.

To check the status with the GraphQL API, use the `anthropicComplianceIntegration` field of the group.

```graphql
query {
  group(fullPath: "<group-path>") {
    anthropicComplianceIntegration {
      enabled
      disabledReason
      lastSuccessfulSyncAt
      updatedAt
    }
  }
}
```

- `lastSuccessfulSyncAt` is empty until the first sync completes.
  Use it to tell whether a sync has run recently.
- `disabledReason` is set when GitLab turned the integration off, and empty when a user with the Owner role turned it off.
- The field returns `null` when the group has no integration, when the group is a subgroup,
  or when you cannot read the integration.
  The field never returns the key.

## Replace the Compliance Access Key

GitLab checks the new key with Anthropic before it saves the new key.

To replace the key in the UI:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. On the  card, select the vertical ellipsis ().
1. Select .
1. In the  text box, enter the new key.
1. Select .

To replace the key with the GraphQL API, use the
[`anthropicComplianceIntegrationUpdate`](../../api/graphql/reference/mutations.md#anthropiccomplianceintegrationupdate)
mutation with `apiKey`.

```graphql
mutation {
  anthropicComplianceIntegrationUpdate(input: {
    groupPath: "<group-path>",
    apiKey: "<new-compliance-access-key>"
  }) {
    anthropicComplianceIntegration {
      enabled
      disabledReason
    }
    errorReason
    errors
  }
}
```

If a user with the Owner role turned off the integration, replacing the key does not turn it on again.

## Turn the integration on or off

To turn on the integration in the UI:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. On the  card, select .

If GitLab turned off the integration, the card shows the reason instead,
with one of these actions:

- : Replace the key.
- : Check whether local sessions are now available.
- : Turn on the integration after repeated failures.

To turn off the integration in the UI:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. On the  card, select the vertical ellipsis ().
1. Select .

GitLab keeps the saved key.

To turn the integration on or off with the GraphQL API, use the
`anthropicComplianceIntegrationUpdate` mutation with `enabled`.
You cannot set `enabled` and `apiKey` in the same request.

```graphql
mutation {
  anthropicComplianceIntegrationUpdate(input: {
    groupPath: "<group-path>",
    enabled: false
  }) {
    anthropicComplianceIntegration {
      enabled
      disabledReason
    }
    errorReason
    errors
  }
}
```

When you turn on the integration, GitLab checks the stored key with Anthropic again.
This check counts toward the same rate limit as a new key.

### When GitLab turns off the integration

GitLab turns off the integration, and sets `disabledReason`, in these cases:

- Anthropic rejects the key (`INVALID_KEY`).
- Local sessions are not available for your Claude organization (`LOCAL_SESSIONS_UNAVAILABLE`).
- Five syncs in a row fail (`REPEATED_FAILURES`).
  Timeouts, connection failures, most server errors, and rate limits at Anthropic do not count toward this limit.

GitLab keeps the saved key.
After you fix the cause, turn on the integration again.
If the reason is `INVALID_KEY`, replace the key instead.
Replacing the key also turns on the integration.

## Delete the integration

When you delete the integration, GitLab deletes the integration and its Compliance Access Key.
GitLab keeps the sessions and AI audit events that it already ingested.

To delete the integration in the UI:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. On the  card, select the vertical ellipsis ().
1. Select .
1. In the confirmation dialog, select .

To delete the integration with the GraphQL API, use the
[`anthropicComplianceIntegrationDelete`](../../api/graphql/reference/mutations.md#anthropiccomplianceintegrationdelete)
mutation.

```graphql
mutation {
  anthropicComplianceIntegrationDelete(input: { groupPath: "<group-path>" }) {
    errorReason
    errors
  }
}
```

If the group has no integration, `errorReason` is `NOT_FOUND`.

## View Claude Code sessions

Ingested sessions belong to the top-level group, not to a project.
They have the agent type `claude-code` and the source `CLAUDE_CODE_COMPLIANCE_API`
in the GraphQL API.

Prerequisites:

- The Owner or Security Manager role for the top-level group, or a custom role
  with the `read_agent_artifacts` permission.

To view the sessions and their events:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. Select the  tab.

If GitLab Duo is turned off for the group,  is not in the left sidebar.
Instead, on the  card on the
 >  page,
select .

## Stream events to an external destination

- Tier: Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

When [AI audit event streaming](../../administration/compliance/audit_event_streaming.md#ai-audit-event-streaming)
is turned on, GitLab streams these events too.
Streaming does not depend on storage.

Streamed events have these properties:

- Delivery is at least once, so you might receive an event more than once.
  To remove duplicates, use the event `id`, which is the `cloud_event_id` of the event.
  The `id` stays the same when GitLab reads the same message again.
- Events from the GitLab CLI, the GitLab MCP server, and this integration all have the `target_type` `Ai::Governance::Session`.
  Events from GitLab Duo Agent Platform sessions have the `target_type` `Ai::DuoWorkflows::Workflow`.
  To select only events from this integration, filter on event names that start with `ai_claude_`.

## Data and privacy

- GitLab stores the transcript content that Anthropic returns, cut to the sizes in
  [recorded events](#recorded-events).
  GitLab does not remove secrets or personal data from this content.
  Prompts, tool inputs, and tool results can contain secrets, credentials, or personal data.
- Users who can read AI audit events for the group can read this content.
- GitLab only reads data from Anthropic.
  GitLab does not change or delete any data at Anthropic.

## Troubleshooting

| Problem | Cause | Resolution |
|---------|-------|------------|
| No sessions appear after setup. | The first sync has not run yet. | Wait up to six hours. Check `lastSuccessfulSyncAt` in the [integration status](#check-the-integration-status). |
| Sessions from some users do not appear. | GitLab could not match the user to a GitLab user. | Check that none of the cases in [Match Anthropic users to GitLab users](#match-anthropic-users-to-gitlab-users) applies to the user. |
| Sessions appear, but have no events. |  is turned off for the top-level group. | Turn on the setting. GitLab does not record messages from earlier syncs again. |
| `enabled` is `false` and `disabledReason` is `LOCAL_SESSIONS_UNAVAILABLE`. | Local sessions are not available for your Claude organization. | Contact Anthropic to make local sessions available, then [turn on the integration](#turn-the-integration-on-or-off). |
| `enabled` is `false` and `disabledReason` is `INVALID_KEY`. | Anthropic rejected the Compliance Access Key. | [Replace the key](#replace-the-compliance-access-key). |
| `enabled` is `false` and `disabledReason` is `REPEATED_FAILURES`. | Five syncs in a row failed. For what counts, see [When GitLab turns off the integration](#when-gitlab-turns-off-the-integration). | [Turn on the integration](#turn-the-integration-on-or-off) again. In the UI, select . If the integration turns off again, contact GitLab Support. |
| A mutation returns `RATE_LIMITED`. | You or your group made more than 10 key checks in the last hour, or Anthropic rate limited the request. | Wait, then try again. |
| `lastSuccessfulSyncAt` stays old. | Syncs fail, or the integration is turned off. Syncs that fail because of an outage or rate limits at Anthropic do not turn off the integration, so `enabled` stays `true`. | Check `enabled` and `disabledReason`. On GitLab Self-Managed and GitLab Dedicated, check that your instance can connect to `https://api.anthropic.com`. |

## Related topics

- [AI Governance](_index.md)
- [Audit AI events](ai-audit-events.md)
