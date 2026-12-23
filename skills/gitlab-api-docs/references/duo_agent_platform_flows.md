# Flows API

REST API to create, start, and manage GitLab Duo Agent Platform flows.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Use this API to create and manage [flows](../user/duo_agent_platform/flows/_index.md) in the
[GitLab Duo Agent Platform](../user/duo_agent_platform/_index.md).
Flows are combinations of AI agents that work together to complete developer tasks,
such as fixing bugs, writing code, or resolving vulnerabilities.

## Trigger a flow

- Requirement for a composite identity service account when `start_workflow` is `true` [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/601901) in GitLab 19.4 [with a feature flag](../administration/feature_flags/_index.md) named `enforce_composite_identity_for_api_started_workflows`. Disabled by default.
- Requirement for a composite identity service account when `start_workflow` is `true` [generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/640587) in GitLab 19.8. Feature flag `enforce_composite_identity_for_api_started_workflows` removed.
- `callback_hook_id` and `client_reference` attributes [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/249147) in GitLab 19.4 [with a feature flag](../administration/feature_flags/_index.md) named `duo_flow_callback_hooks`. Disabled by default.
- Endpoint [generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/607860) in GitLab 19.5.
- `409 Conflict` for a SAST vulnerability resolution that is already in progress [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/274422) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `prevent_duplicate_sast_vulnerability_resolutions`. Enabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/603689) to return `403 Forbidden` when `start_workflow` is `true` and `workflow_definition` names neither a GitLab flow nor a foundational agent that can run in a CI job in GitLab 19.7.
- `409 Conflict` for a SAST false positive detection that is already in progress [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276517) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `sast_fp_detection_one_session_per_vulnerability`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279811) to return `429 Too Many Requests` instead of `400 Bad Request` when the top-level group has the maximum number of business logic scans running in GitLab 19.8.
- `409 Conflict` for a SAST false positive detection that is already in progress [enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/648080) in GitLab 19.8.

> [!flag]
> The availability of the `callback_hook_id` and `client_reference` attributes is controlled by a
> feature flag. The refusal of a SAST vulnerability resolution that is already in progress
> is controlled by another feature flag. The refusal of a SAST false positive detection that is already
> in progress is controlled by another feature flag. For more information, see the history.

Triggers and starts a new flow.

By default, a flow started through the API can use all agent privileges, including write access
to Git and the GitLab API. Privileges in `pre_approved_agent_privileges` run without approval.

The request authenticates with an access token, such as a personal access token.
The flow acts as a service account on behalf of the token's user, with a
composite identity.
Anyone who has the token can start flows on behalf of that user.
To limit exposure:

- Limit `agent_privileges` in the request.
  For more information, see [List all agent privileges](#list-all-agent-privileges).
- Set the shortest token expiration that works.
- Store the token securely.

Prerequisites:

- If `start_workflow` is `true`, the flow must have a [composite identity](../user/duo_agent_platform/composite_identity.md) service account.
  The service account is either configured for the flow in the AI Catalog, or is the service account behind the request's composite identity.
  Otherwise, GitLab returns `403 Forbidden` and does not start the flow.
  For example, a request authenticated with a personal access token for a human user cannot start
  a foundational chat agent, such as `analytics_agent/v1` in `workflow_definition`,
  because no service account is configured for the agent.
- If `start_workflow` is `true`, either `ai_catalog_item_consumer_id` or a `workflow_definition`
  that names a GitLab flow, such as `developer/v1`, or a foundational agent that can run in a
  CI job, such as `analytics_agent/v1`, must be set.
  Otherwise, including when `workflow_definition` is not set, GitLab returns
  `403 Forbidden` with the message `This flow is not available`.

```plaintext
POST /ai/duo_workflows/workflows
```

Supported attributes:

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `additional_context` | array of objects | No | Additional context for the flow. Each element must be an object with at minimum a `Category` (string) and `Content` (string, serialized JSON) key. |
| `agent_privileges` | integer array | No | Privilege IDs the agent is allowed to use. Defaults to all privileges. See [List all agent privileges](#list-all-agent-privileges). |
| `ai_catalog_item_consumer_id` | integer | No | ID of the AI Catalog item consumer that configures which catalog item to execute. Requires `project_id`. Cannot be used with `workflow_definition`; if both are provided, `ai_catalog_item_consumer_id` takes precedence. See [Look up the consumer ID](#look-up-the-consumer-id). |
| `ai_catalog_item_version_id` | integer | No | ID of the AI Catalog item version that sourced the flow configuration. |
| `allow_agent_to_request_user` | boolean | No | When `true` (default), the agent may pause to ask the user questions before proceeding. When `false`, the agent runs to completion without user input. |
| `callback_hook_id` | integer | No | ID of a webhook with [GitLab Duo flow webhook callbacks](../user/duo_agent_platform/flows/webhook_callbacks.md) turned on. GitLab sends flow lifecycle events to that webhook, so you do not have to poll for the flow status. The webhook must belong to the project or namespace the flow runs in, or to one of its ancestor groups. This attribute is an [experiment](../policy/development_stages_support.md). |
| `client_reference` | string | No | Opaque string echoed back in every callback payload, to correlate callbacks with the request that triggered the flow. Maximum 255 characters. Has no effect without `callback_hook_id`. This attribute is an [experiment](../policy/development_stages_support.md). |
| `environment` | string | No | Execution environment. One of: `ide`, `web`, `chat_partial`, `chat`, `ambient`. |
| `goal` | string | No | Description of the task for the agent to complete. Example: `Fix the failing pipeline`. |
| `image` | string | No | Container image to use for the flow. Applies only when the flow runs in a CI pipeline. Must meet the [custom image requirements](../user/duo_agent_platform/flows/execution/images.md#use-a-custom-image). Example: `registry.gitlab.com/gitlab-org/duo-workflow/custom-image:latest`. |
| `issue_id` | integer | No | IID of the issue to associate the flow with. Requires `project_id`, or `namespace_id` of a group for a work item of that group, such as an epic. |
| `merge_request_id` | integer | No | IID of the merge request to associate the flow with. Requires `project_id`. |
| `namespace_id` | string | No | ID or path of the namespace to associate the flow with. |
| `pre_approved_agent_privileges` | integer array | No | Privilege IDs the agent can use without asking for user approval. Must be a subset of `agent_privileges`. |
| `project_id` | string | No | ID or path of the project to associate the flow with. |
| `source` | string | No | Where the session was triggered from. One of the GitLab feature entry points (for example, `merge_request_code_conflict`) or the client surface that created the session (`duo_cli_interactive`, `duo_cli_run`, `duo_cli_acp`, `ide_extension`). Persisted as the session's `source_type`. |
| `source_branch` | string | No | Source branch for the flow. Applies only when the flow runs in a CI pipeline. When not specified, a flow whose goal is a pipeline or merge request, such as `fix_pipeline/v1` or `code_review/v1`, runs on that pipeline's or merge request's branch. For `fix_pipeline/v1`, the `merge_request` and `pipeline` entries in `additional_context` are also filled in from the pipeline. Other flows run on the project's default branch. |
| `start_workflow` | boolean | No | When `true`, starts the flow immediately after creation. |
| `workflow_definition` | string | No | Flow type identifier. Example: `developer/v1`. Cannot be used with `ai_catalog_item_consumer_id`; if both are provided, `ai_catalog_item_consumer_id` takes precedence. |

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes) and the following response
attributes:

| Attribute | Type | Description |
|-----------|------|-------------|
| `agent_privileges` | integer array | Privilege IDs assigned to the agent. |
| `agent_privileges_names` | string array | Names corresponding to `agent_privileges`. |
| `ai_catalog_item_version_id` | integer | ID of the AI Catalog item version. `null` if not set. |
| `allow_agent_to_request_user` | boolean | When `true`, the agent may pause for user input. |
| `environment` | string | Execution environment. `null` if not set. |
| `gitlab_url` | string | Base URL of the GitLab instance. |
| `id` | integer | ID of the flow. |
| `image` | string | Container image for CI pipeline execution. `null` if not set. |
| `mcp_enabled` | boolean | Whether `MCP` (Model Context Protocol) tools are enabled for this flow. |
| `namespace_id` | integer | ID of the associated namespace. `null` if not set. |
| `pre_approved_agent_privileges` | integer array | Privilege IDs the agent can use without asking for approval. |
| `pre_approved_agent_privileges_names` | string array | Names corresponding to `pre_approved_agent_privileges`. |
| `project_id` | integer | ID of the associated project. `null` if not set. |
| `service_account_id` | integer | ID of the service account the flow runs as. `null` if not set. |
| `status` | string | Current flow status, in lowercase. For the possible values, see [`DuoWorkflowStatus`](graphql/reference/enums.md#duoworkflowstatus). GitLab might add new values. |
| `summary` | string | Short text summary of the workflow. |
| `title` | string | Title of the session. |
| `web_url` | string | URL of the session in the GitLab UI. `null` if the session is not for a project. |
| `workflow_definition` | string | Flow type identifier. |
| `workload` | object | Information about the workload. |
| `workload.id` | integer | ID of the workload. `null` if no workload was created, for example when `start_workflow` is not `true`. |
| `workload.message` | string | Status message for the workload. `null` if no workload was created. |

If the user must complete [identity verification](../security/identity_verification.md) before they can use
GitLab Duo Agent Platform, GitLab returns [`403 Forbidden`](rest/troubleshooting.md#status-codes) with a
`message`:

```json
{
  "message": "403 Forbidden - Identity verification is required to use GitLab Duo Agent Platform"
}
```

If the flow requires a composite identity service account and has none, GitLab returns
`403 Forbidden` with a `message`:

```json
{
  "message": "403 Forbidden - A composite identity service account is required to start this workflow."
}
```

GitLab returns [`400 Bad request`](rest/troubleshooting.md#status-codes) when `callback_hook_id`
is set and either of the following is true:

- The `duo_flow_callback_hooks` feature flag is not enabled for the top-level group of the
  project or namespace the flow runs in.
- The ID does not reference a webhook that has GitLab Duo flow callbacks turned on in the project
  or namespace the flow runs in, or in one of its ancestor groups.

If `start_workflow` is `true` and the target project has an empty repository, GitLab returns
[`422 Unprocessable entity`](rest/troubleshooting.md#status-codes) with a `reason` of
`repository_empty`:

```json
{
  "message": "Repository is empty",
  "reason": "repository_empty"
}
```

If `start_workflow` is `true`, the flow resolves a SAST vulnerability (`resolve_sast_vulnerability/v1`),
and the branch the vulnerability was detected on was deleted, GitLab returns
[`422 Unprocessable entity`](rest/troubleshooting.md#status-codes) with a `reason` of
`branch_deleted` and does not start the flow:

```json
{
  "message": "The branch this vulnerability was detected on no longer exists. A resolution cannot be started.",
  "reason": "branch_deleted"
}
```

`POST /ai/duo_workflows/agent_workflows` returns the same response.

If the `prevent_duplicate_sast_vulnerability_resolutions` feature flag is enabled, the flow resolves
a SAST vulnerability (`resolve_sast_vulnerability/v1`), and a resolution of that vulnerability is
already in progress, GitLab returns [`409 Conflict`](rest/troubleshooting.md#status-codes) and
does not start the flow. A resolution is in progress when a session for it is `created` or
`running`, or when the vulnerability has an open merge request from a resolution. The `reason` is
one of:

- `resolution_in_progress`: A session is resolving the vulnerability, or another request is
  starting one.
- `resolution_merge_request_open`: The vulnerability has an open merge request from a resolution.

When you can view the session or merge request, the `message` includes its URL:

```json
{
  "message": "A session that resolves this vulnerability is already running. Wait for it to finish before you start another resolution. Session: https://gitlab.example.com/my-group/my-project/-/automate/agent-sessions/42",
  "reason": "resolution_in_progress"
}
```

If the `sast_fp_detection_one_session_per_vulnerability` feature flag is enabled, the flow detects
SAST false positives (`sast_fp_detection/v1`), and a session of that flow is `created` or `running`
for the vulnerability, GitLab returns [`409 Conflict`](rest/troubleshooting.md#status-codes) with a
`reason` of `session_in_flight` and does not start the flow:

```json
{
  "message": "A session of this flow is already running for this resource.",
  "reason": "session_in_flight"
}
```

If the flow is a [business logic scan](../user/application_security/business_logic_scanning/_index.md)
and the top-level group already has the maximum number of business logic scans running, GitLab
returns [`429 Too Many Requests`](rest/troubleshooting.md#status-codes) and does not start the flow:

```json
{
  "message": "This group already has 20 business logic security scans running. Try again when one of them finishes."
}
```

### Look up the consumer ID

Before you can use `ai_catalog_item_consumer_id`, you must use the GraphQL API to retrieve the ID from the [AI Catalog](../user/duo_agent_platform/ai_catalog.md).
The item must already be enabled for the project.

```graphql
query {
  aiCatalogConfiguredItems(projectId: "gid://gitlab/Project/<project_id>") {
    nodes {
      id
      item { name }
    }
  }
}
```

The `id` field is a Global ID in the format `gid://gitlab/Ai::Catalog::ItemConsumer/<numeric_id>`.
Use the numeric suffix as the `ai_catalog_item_consumer_id` value.

Example request using a built-in flow type:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "project_id": "5",
    "goal": "Fix the failing pipeline by correcting the syntax error in .gitlab-ci.yml",
    "workflow_definition": "developer/v1",
    "start_workflow": true
  }' \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows"
```

Example request using a catalog-configured flow:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --header "Content-Type: application/json" \
  --data '{
    "project_id": "5",
    "goal": "Fix the failing pipeline by correcting the syntax error in .gitlab-ci.yml",
    "ai_catalog_item_consumer_id": 12,
    "start_workflow": true
  }' \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows"
```

Example response:

```json
{
  "id": 1,
  "web_url": "https://gitlab.example.com/group/project/-/automate/agent-sessions/1",
  "project_id": 5,
  "namespace_id": null,
  "service_account_id": 42,
  "agent_privileges": [1, 2, 3, 4, 5, 6],
  "agent_privileges_names": [
    "read_write_files",
    "read_only_gitlab",
    "read_write_gitlab",
    "run_commands",
    "use_git",
    "run_mcp_tools"
  ],
  "pre_approved_agent_privileges": [],
  "pre_approved_agent_privileges_names": [],
  "workflow_definition": "developer/v1",
  "status": "running",
  "allow_agent_to_request_user": true,
  "image": null,
  "environment": null,
  "ai_catalog_item_version_id": null,
  "workload": {
    "id": "abc-123",
    "message": "Workflow started"
  },
  "mcp_enabled": false,
  "gitlab_url": "https://gitlab.example.com"
}
```

### Set flow variables

- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/602887) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.7 [with a flag](../administration/feature_flags/_index.md) named `ai_catalog_flow_variables`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

To pass a credential, such as an API token for an external service, to a catalog-configured flow,
set a flow variable on the flow with the GraphQL API.
The variable is available as an environment variable in the jobs of that flow in that project.

Prerequisites:

- The Maintainer or Owner role for the project.
- The ID of the flow configuration. To get it, see [look up the consumer ID](#look-up-the-consumer-id).

To set flow variables, use the `aiCatalogItemConsumerUpdate` mutation with the `variables` argument.
For the variable attributes, see
[`AiCatalogItemConsumerVariableInput`](graphql/reference/input_objects.md#aicatalogitemconsumervariableinput).

```graphql
mutation {
  aiCatalogItemConsumerUpdate(input: {
    id: "gid://gitlab/Ai::Catalog::ItemConsumer/<consumer_id>",
    variables: [{ key: "SENTRY_TOKEN", value: "<token>", masked: true }]
  }) {
    errors
    itemConsumer { variables { id key masked } }
  }
}
```

To update or delete a variable, pass its `id`, and `destroy: true` to delete it.
To unmask an existing variable, include its `value` in the same request that sets `masked` to `false`.
The API never returns the value of a masked variable.

The following rules apply to flow variables:

- Values are stored encrypted.
- A flow can have at most 20 variables in a project.
- Values are masked in the job log by default.
  A masked value must have at least eight characters and no spaces.
- Adding, changing, or deleting a variable records an audit event.
  Audit events require GitLab Premium or Ultimate.
  The audit event never includes the value.
- Variables apply to one flow in one project.
  Other flows, and the same flow enabled in another project, do not receive them.
- You cannot set variables on a flow enabled for a top-level group.
  Set the variables on the flow in each project that needs them.
- Names that GitLab, the runner, or the job shell relies on are reserved, such as
  names that start with `CI_`, `GITLAB_`, `GIT_`, `DUO_`, `FF_`, or `LD_`, or `PATH`,
  `HOME`, `HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, and `NO_PROXY`.
  Names are not case-sensitive.
- When a flow variable has the same name as a CI/CD variable or ID token that GitLab
  sets for the job, the GitLab value is used.
  Variables from project integrations, such as Harbor, are the exception:
  a flow variable with the same name replaces the integration variable.
- Flows that run only on GitLab-hosted runners do not support flow variables.

Masking hides a value in the job log only. The agent can read every flow variable, so a value
can reach the session output or the model's context, for example through prompt injection.
Anyone who can run the flow can also ask the agent to write a value to a comment or a commit.
Give a flow only the credentials it needs, with the narrowest scope the external service allows.

To let the flow call an external service, add the service's domain to the
[network policy](../user/duo_agent_platform/environment_sandbox.md#configure-a-network-policy).

### Check the status of a flow

- `IDLE` status [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262822) in GitLab 19.6.

To check the status of a flow after you trigger it, use the
[`duoWorkflowWorkflows`](graphql/reference/queries.md#duoworkflowworkflows) GraphQL query:

```graphql
query {
  duoWorkflowWorkflows(workflowId: "gid://gitlab/Ai::DuoWorkflows::Workflow/<flow_id>") {
    nodes {
      status
      statusGroup
      webUrl
    }
  }
}
```

Replace `<flow_id>` with the `id` from the response.

For what each status means, see the `DuoWorkflowStatus` enum in the table of response attributes.
GitLab might add new statuses.

To wait for the agent, poll while `statusGroup` is `ACTIVE`.
Any other status group means that the agent is not working on the flow.
For the statuses in each group, see [`DuoWorkflowStatusGroup`](graphql/reference/enums.md#duoworkflowstatusgroup).

To receive lifecycle events instead of polling, use
[webhook callbacks](../user/duo_agent_platform/flows/webhook_callbacks.md).

## Restart a flow

- Status: Experiment

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279811) to return `429 Too Many Requests` instead of `400 Bad Request` when the top-level group has the maximum number of business logic scans running in GitLab 19.8.

Restarts a failed or stopped flow by starting a new flow with the same flow parameters. The new flow runs
from the beginning. The original flow is not modified and keeps its `failed` or `stopped` status.

Only project-level flows with a `failed` or `stopped` status can be restarted. Restarting a
flow with any other status, or a group-level flow, returns `403 Forbidden`. Restarting the same flow again while a restart is still
in progress returns `409 Conflict`. If the `prevent_duplicate_sast_vulnerability_resolutions` feature flag
is enabled, restarting a SAST vulnerability resolution while another resolution of the vulnerability is
in progress also returns `409 Conflict`, as described in [Trigger a flow](#trigger-a-flow). If the
`sast_fp_detection_one_session_per_vulnerability` feature flag is enabled, restarting a SAST false positive
detection while another session of the flow is running for the vulnerability also returns `409 Conflict`.
Restarting a SAST vulnerability resolution whose vulnerability was detected on a deleted branch returns
`422 Unprocessable entity` with a `reason` of `branch_deleted`, as described in [Trigger a flow](#trigger-a-flow).
Restarting a business logic scan while the top-level group has the maximum number of business logic
scans running returns `429 Too Many Requests`.

```plaintext
POST /ai/duo_workflows/workflows/:workflow_id/restart
```

Supported attributes:

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `workflow_id` | integer | Yes | ID of the flow to restart. |

If successful, returns [`201 Created`](rest/troubleshooting.md#status-codes) and the same response
attributes as [Trigger a flow](#trigger-a-flow). The response describes the new flow, so `id` is
the ID of the new flow rather than the one you restarted.

Example request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows/42/restart"
```

## Get workflow trace as JSONL

- Status: Experiment

Returns the `ui_chat_log` entries of a workflow session
as [JSON Lines](https://jsonlines.org/) (JSONL).
Each line is a valid JSON object representing one entry from the `ui_chat_log` array.
Use this endpoint to parse or pipe the trace into tools like `jq`.

By default, the endpoint returns the complete conversation across all threads of the session,
including messages from before any context compaction.
Use the `thread` attribute to return a single thread instead.

```plaintext
GET /ai/duo_workflows/workflows/:workflow_id/trace.jsonl
```

Supported attributes:

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `workflow_id` | integer | Yes | ID of the workflow. |
| `thread` | string | No | Which thread to return. Omit for the full trace across all threads. Use `latest` for the most recent thread only, or a thread ID for a specific thread. |

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) with:

- **Content-Type**: `application/x-ndjson`
- **Body**: One JSON object per line, each representing a `ui_chat_log` entry.
  Returns an empty body if the workflow has no checkpoints or no `ui_chat_log` entries.

If the user must complete [identity verification](../security/identity_verification.md) before they can use
GitLab Duo Agent Platform, GitLab returns [`403 Forbidden`](rest/troubleshooting.md#status-codes) with a
`message`:

```json
{
  "message": "403 Forbidden - Identity verification is required to use GitLab Duo Agent Platform"
}
```

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows/1/trace.jsonl"
```

Example response (each line is a separate JSON object):

```jsonl
{"status":"success","content":"Analyze the issue","message_type":"human"}
{"status":"success","content":"I'll start by reading the codebase.","message_type":"ai"}
```

You can pipe the output into `jq` to filter entries by type:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows/1/trace.jsonl" \
  | jq 'select(.message_type == "ai")'
```

## List all agent privileges

Lists all available agent privileges with their IDs, names, descriptions, and whether each is enabled
by default.

```plaintext
GET /ai/duo_workflows/workflows/agent_privileges
```

This endpoint has no supported attributes.

If successful, returns [`200 OK`](rest/troubleshooting.md#status-codes) and the following response
attributes:

| Attribute | Type | Description |
|-----------|------|-------------|
| `all_privileges` | array of objects | All available agent privileges. |
| `all_privileges[].default_enabled` | boolean | Whether the privilege is enabled by default. |
| `all_privileges[].description` | string | Human-readable description of what the privilege permits. |
| `all_privileges[].id` | integer | Privilege ID. |
| `all_privileges[].name` | string | Machine-readable privilege name. |

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows/agent_privileges"
```

Example response:

```json
{
  "all_privileges": [
    {
      "id": 1,
      "name": "read_write_files",
      "description": "Allow local filesystem read/write access",
      "default_enabled": true
    },
    {
      "id": 2,
      "name": "read_only_gitlab",
      "description": "Allow read only access to GitLab APIs",
      "default_enabled": true
    },
    {
      "id": 3,
      "name": "read_write_gitlab",
      "description": "Allow write access to GitLab APIs",
      "default_enabled": true
    },
    {
      "id": 4,
      "name": "run_commands",
      "description": "Allow running any commands",
      "default_enabled": true
    },
    {
      "id": 5,
      "name": "use_git",
      "description": "Allow git commits, push and other git commands",
      "default_enabled": true
    },
    {
      "id": 6,
      "name": "run_mcp_tools",
      "description": "Allow running MCP tools",
      "default_enabled": true
    }
  ]
}
```

## Troubleshooting

When working with the Flows API, you might encounter the following issues.

### Error: `A composite identity service account is required ...`

When you trigger a flow with `start_workflow` set to `true`, you might get a
`403 Forbidden` error that states:

```plaintext
A composite identity service account is required to start this workflow.
```

This error occurs if GitLab cannot resolve a service account or if the account does not enforce
[composite identity](../user/duo_agent_platform/composite_identity.md#composite-identity-workflow).
A service account without composite identity does not meet the requirement.
In GitLab 19.8 and later, the requirement always applies when `start_workflow` is `true`.

To resolve this issue, use one of these options:

- To start a flow configured in the AI Catalog, verify that its service account enforces composite identity.
  Set `project_id` and the flow's `ai_catalog_item_consumer_id` in the request.
- If `workflow_definition` names a foundational flow, make sure the flow is turned on for the
  project or group and has a composite identity service account. See
  [service account and automation setup](../user/duo_agent_platform/flows/foundational_flows/_index.md#service-account-and-automation-setup).
  You do not need to switch to `ai_catalog_item_consumer_id`.
- If GitLab does not resolve a service account from the AI Catalog, authenticate the request with
  a composite identity token.
