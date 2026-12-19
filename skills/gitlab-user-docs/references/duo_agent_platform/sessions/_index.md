# Sessions

View and manage the status and execution data for agents and flows you have run.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Sessions show the status and execution data for the agents and flows you've run.

GitLab creates a session each time GitLab Duo Agentic Chat, a flow, or an external agent runs.
Examples include:

- Flows that run on a runner or that an automation starts, like the
  [Fix CI/CD Pipeline Flow](../../../ci/pipelines/fix_pipeline.md).
  These sessions are visible in the UI under  > .
- Flows that run in the IDE, like the [Software Development Flow](../../../editor_extensions/software_development.md).
  These sessions are visible in the IDE, on the **Flows** tab, under **Sessions**.
  In VS Code and JetBrains IDEs, the **Flows** tab is available only in the
  [classic layout](../../gitlab_duo_chat/agentic_chat.md#change-the-layout-in-your-ide).
- Flows that run in the GitLab Duo CLI. In GitLab 19.4 and later, the GitLab Duo CLI runs the Developer Flow.
- Sessions created by GitLab Duo Chat. These sessions are visible on the right sidebar
  by selecting **GitLab Duo Chat history**.

## View sessions for your project

The project session list shows pipeline sessions only.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.

To view sessions for your project:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select any session to view more details.

## View sessions you've triggered

To view sessions you've triggered:

1. In the right sidebar, select **GitLab Duo sessions**.
1. Select any session to view more details.
1. Optional. Filter the details to show all logs or a concise subset only.

### Triage sessions in the session inbox

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/616493) in GitLab 19.4 as an
  [experiment](../../../policy/development_stages_support.md#experiment)
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `duo_panel_session_inbox`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/issues/621748) in GitLab 19.5 to also
  require the GitLab Duo experiment and beta features setting.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/634559) in GitLab 19.6.
  Feature flag `duo_panel_session_inbox` removed. The GitLab Duo experiment and beta features
  setting is no longer required.

The session list in the right sidebar has two tabs: **Needs a decision** and **All**.
**Needs a decision** shows sessions that wait for you to approve or respond to an agent action.
**All** shows every session you've triggered.
Interactive GitLab Duo CLI sessions and sessions from your IDE appear only on **All**.

## View linked items for a session

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/22662) in GitLab 19.4.
- Links for items that GitLab Duo CLI and IDE sessions create [introduced](https://gitlab.com/gitlab-org/editor-extensions/gitlab-lsp/-/releases/v10.5.0)
  in GitLab Language Server 10.5.0 and GitLab Duo CLI 10.5.0, during the GitLab 19.7 release.

The details of a session list the items linked to it, in the
 section:

- : What started the session. For example, an issue, merge request,
  comment, pipeline, schedule, or another session.
- : The issues, merge requests, and comments that the session created.

Sessions that run in GitLab Duo CLI or your IDE have no source.
They link the issues, merge requests, and comments that GitLab Duo creates with its API tools
or with a direct call to `glab` 1.102.0 or later.
The session doesn't link items that a script or other program creates when it calls `glab`.

The  list on a merge request or work item doesn't include
the GitLab Duo CLI or IDE sessions that created the item.

To view the linked items of a GitLab Duo CLI session in the terminal,
use the [`/linked-items` slash command](../../gitlab_duo_cli/use.md#slash-commands).

## Who can view a session

Who can read a session depends on the kind of session.

| Session | Who can read it |
|---------|-----------------|
| Conversations in Chat with the default GitLab Duo agent or a custom agent | Only you can read the conversation. Users with the `read_agent_artifacts` permission can still see its AI audit events. |
| Conversations with other foundational agents, like the Planner or Security Analyst, and flows you run in your IDE or the GitLab Duo CLI, like the Developer Flow and the Software Development Flow | You, and users with the `read_agent_artifacts` permission. |
| Flows that run in a pipeline, including flows started from the AI Catalog, by a trigger, or by another session | Project members with the Developer, Maintainer, or Owner role, and users with the `read_agent_artifacts` permission. |
| Sessions you start from [Slack](../../project/integrations/gitlab_slack_application.md#gitlab-duo), including in channels | Only you. Flows that a Slack session starts are not private and follow the other rows. |

By default, these users have the `read_agent_artifacts` permission:

- Owners of the project or group, including users who inherit the role from a parent group
- Security Managers of the project or group
- Auditors and administrators
- Users with a custom role that includes the permission

The permission applies to sessions in a project only with GitLab Ultimate, and to sessions in a group with GitLab Premium or Ultimate.
It does not apply to projects that are not in a group or that have Security and compliance turned off.
These limits also apply to auditors and administrators.

A user who can read a session can see its full content, including shell output,
local file contents, and anything you pasted into the session.

The  list on a merge request, work item, or pipeline shows only sessions that started from that item, and only to users who can read them.

## GitLab Duo Agentic Chat sessions

Because chats are interactive, they require a clearer separation in the UI.
You can think of the Chat history as a filtered view of sessions that exists
exclusively for Chats.

To browse and switch Chat sessions in the GitLab Duo CLI, see [switch sessions](../../gitlab_duo_cli/use.md#switch-sessions).

## Cancel a running session

You can cancel a session that is running or waiting for input. To cancel a session:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **AI** > **Sessions**.
1. Select the session.
1. In the upper-right corner, select .
1. In the confirmation dialog, select  to confirm.

After cancellation:

- The session status changes to **Canceled**.
- The session cannot be resumed. To run it again, retry the session.

## Retry a failed or canceled session

- Status: Beta

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/22549) in GitLab 19.6
  [with a feature flag](../../../administration/feature_flags/_index.md) named `dap_session_restarts`.
  Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/275587)
  in GitLab 19.7 as a [beta](../../../policy/development_stages_support.md#beta) feature.
- Feature flag `dap_session_restarts` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/630993) in GitLab 19.8.

Retry a failed or canceled session to run the flow again with the same prompt.

Prerequisites:

- You must have the Developer, Maintainer, or Owner role for the project.
- You must be the user who started the session.
- The session must belong to a project.

To retry a session:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **AI** > **Sessions**.
1. Select a session with the **Failed** or **Canceled** status.
1. In the upper-right corner, select .

You can also retry a session from the  list
on a work item, merge request, or pipeline.

After you retry a session:

- A new session starts with the same flow and prompt.
- If you retried from the session page, the new session opens.
- The original session keeps its status.
- In the  list on a work item, merge request, or pipeline,
  the original session shows , which links to the new session.

## Agent attribution on comments and work items

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/22957) in GitLab 19.7 as a
  [beta](../../../policy/development_stages_support.md#beta) feature
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `agent_presence_consolidation`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/629188) in GitLab 19.8.
  Feature flag `agent_presence_consolidation` removed.

When a session creates a work item or posts a comment, GitLab shows which agent ran the session
and who it ran for.

- On a work item, a line next to the creation details names the agent and the user.
  For example, `Session by <agent_name> on behalf of @<username>`.
- On a comment, the agent is the comment author.
  The comment header shows `Session on behalf of @<username>`.
  Comment headers show this text on issues, epics, other work items, and merge requests.

When a schedule, another session, a verification check, or GitLab triggered the session,
the text names the trigger instead of a user.
For example, `Session by <agent_name> triggered by a schedule`.

Anyone who can view the work item or comment can see this text.

A work item that a session creates on behalf of a user lists that user as its author.

## Review and control agent actions

- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Prerequisites:

- Your custom flow must include a [`HumanInputComponent`](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/blob/main/docs/flow_registry/v1.md#humaninputcomponent) in its flow definition YAML.

When a flow reaches a human interaction checkpoint, execution pauses and the session waits for your input.

### Approval notifications

When a flow pauses at a checkpoint, GitLab notifies you in two ways:

- **To-Do item**: A to-do item labeled **Duo Workflow approval required** is added to
  **Your work** > **To-Do List**. The item links directly to the session where you can take action.
  GitLab marks the to-do item as done automatically when you approve, reject, or modify the
  request, or when the workflow is canceled or stopped.
- **Email**: An email notification is sent with the workflow name, the project it belongs to,
  a summary of completed actions and the pending request, and a direct link to the approval UI.

### Respond to an agent checkpoint

To review and respond to an agent checkpoint:

1. On the GitLab Duo sidebar, select **Sessions**.
1. Select the session that is waiting for your review.
1. Review the agent's completed actions and its proposed next steps.
1. Select one of the following:
   - **Approve**: Allow the agent to continue with its planned actions.
   - **Reject**: Stop the flow execution immediately.
   - **Modify**: Send feedback or a suggestion to the agent. The agent returns to the checkpoint for another review.

## Session capsules

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268367) in GitLab 19.7 as an
  [experiment](../../../policy/development_stages_support.md#experiment)
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `duo_workflow_session_capsules`. Disabled by default.
  - [Introduced](https://gitlab.com/gitlab-org/editor-extensions/gitlab-lsp/-/releases/v10.5.0) in GitLab Duo CLI 10.5.0.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

When you resume a session that runs on a runner, the flow continues in a new pipeline.
That pipeline starts from a fresh clone of the repository, so any work the previous job
did not push is lost.

To keep that work, the job saves it as a session capsule when it ends.
When the session resumes, the new job restores the latest capsule and continues from there.

Session capsules:

- Can be up to 100 MB.
- Are deleted 30 days after they are created, regardless of session activity.
- Are not saved for sessions that are finished, failed, or stopped, because those sessions
  cannot be resumed.
- Are not saved by flows that keep only session metadata.
- Are not saved by flows that set
  [`coding_environment`](../flows/custom_flows_schema.md#coding_environment) to `none`,
  because those flows do not clone the repository.

Session capsules require GitLab Duo CLI 10.5.0 or later.
If you use a [custom image](../flows/execution/images.md#use-a-custom-image) that includes the GitLab Duo CLI,
make sure it includes version 10.5.0 or later.

On GitLab Self-Managed, session capsules are stored on disk unless you configure object storage
for them.
If your instance uses the
[consolidated form](../../../administration/object_storage.md#configure-a-single-storage-connection-for-all-object-types-consolidated-form)
of object storage, session capsules are stored there and require a bucket for the `duo_session_capsules` object type.

## Session retention

Sessions are automatically deleted 30 days after the last activity.
The retention period resets each time you interact with the session.
For example, if you interact with a session every 20 days, it will never be automatically deleted.

In the IDE, you can also manually delete sessions before the 30-day retention period expires.
