# Get started with flows

Set up a project to run GitLab Duo Agent Platform flows in the GitLab UI.

- Tier: [Free](../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

A flow is a combination of one or more agents working together to complete a task.
For example, a flow can review a merge request or fix a failed pipeline.

To run flows in the GitLab UI, set up a runner, describe your project's environment,
and turn on the flows you want to use.
You can then set up automations to run flows for you, or start a flow yourself.

## Before you begin

Check that the following settings are turned on:

- For the instance: GitLab Duo, GitLab Duo Agent Platform, flow execution, and foundational flows.
- For the top-level group: GitLab Duo, the Agent Platform, and flow execution.
- For the project: GitLab Duo, flow execution, and foundational flows.

Subgroups and projects can inherit these settings from the top-level group.

These settings and some of the following steps require the Owner role for the top-level group or administrator access.

For more information, see:

- [Prerequisites for the Agent Platform](../duo_agent_platform/_index.md#prerequisites).
- [Turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

## Step 1: Set up a runner

Flows that run in the GitLab UI run as CI/CD jobs and require a runner.
Flows that you run in an IDE or the GitLab Duo CLI run locally and don't require runners.

On GitLab.com, flows use GitLab-hosted runners, which don't require additional setup.
If your top-level group restricts access by IP address, flows cannot use GitLab-hosted runners.
You must set up your own runner instead.

On GitLab Self-Managed and GitLab Dedicated, you must set up a runner.

When you set up a runner, use an instance runner or a group runner for the top-level group.
The runner must have the `gitlab--duo` tag and use an executor that supports Docker images.

You can check the runner status from the project's GitLab Duo settings.

For more information, see:

- [Configure runners to execute flows](../duo_agent_platform/flows/execution/_index.md#configure-runners-to-execute-flows).
- [Verify the runner configuration](../duo_agent_platform/flows/execution/_index.md#verify-the-runner-configuration).

## Step 2: Describe your project's environment

Every flow run starts in a new CI/CD job with the default GitLab image.
To run the flow with your project's toolchain and dependencies, add an agent configuration file
(`agent-config.yml`).

GitLab uses the configuration file to set up each job before the flow starts.
The file can include setup scripts that install dependencies, caching that speeds up later runs,
and ID tokens that authenticate with third-party services.

You can generate the file with GitLab Duo or create it yourself.
GitLab reads the file only from the default branch.

For more information, see:

- [Create the agent configuration file](../duo_agent_platform/flows/execution/_index.md#create-the-agent-configuration-file).
- [`agent-config.yml` reference](../duo_agent_platform/flows/execution/agent-config-yaml.md).

## Step 3: Turn on a flow

To use a foundational flow, turn on the individual flow in the GitLab Duo settings of the top-level group.
Some flows have more prerequisites, so check the documentation for each flow you turn on.

To use a custom flow, turn it on from the AI Catalog or from the project that manages it.
The flow then appears in the top-level group, and other projects in the group can turn it on.

When you turn on a flow, GitLab creates a service account for it.
If your project uses push rules, they can block the commits and branches that this account creates.
Update the rules to allow the service account.

For more information, see:

- [Foundational flows](../duo_agent_platform/flows/foundational_flows/_index.md).
- [Turn on a custom flow](../duo_agent_platform/flows/custom.md#turn-on-a-flow).
- [AI Catalog](../duo_agent_platform/ai_catalog.md).
- [Composite identity](../duo_agent_platform/composite_identity.md).
- [Configure push rules to allow a service account](../duo_agent_platform/troubleshooting.md#configure-push-rules-to-allow-a-service-account).

## Step 4: Decide whether to use automations

Use event-based or scheduled automations to start flows for you.

An event-based automation runs a flow when something happens in the project.
For example, an automation can run a flow when someone mentions the flow's service account or a
pipeline fails.

A scheduled automation runs a flow at a recurring time.
Scheduled automations require experiment and beta features to be turned on.

When you turn on a flow, GitLab automatically adds any default automations that the flow has.
You can change them or add more at any time.

For more information, see [automations](../duo_agent_platform/automations/_index.md).

## Step 5: Run a flow

Start a flow yourself, or let an automation start it for you.

Some foundational flows have a button in the GitLab UI that starts them, like
 on an issue or
on a failed pipeline.
You can also start a flow from GitLab Duo Agentic Chat with a slash command.

Each run creates a session that you can follow while the flow works.

For more information, see:

- [Trigger a flow with a slash command](../gitlab_duo_chat/agentic_chat.md#trigger-a-flow-with-a-slash-command).
- [Sessions](../duo_agent_platform/sessions/_index.md).

## Next steps

To do more with flows, try the following:

- [Customize the Agent Platform](../duo_agent_platform/customize/_index.md).
- [Connect external MCP tools](../gitlab_duo/model_context_protocol/mcp_clients.md).
- [Use GitLab Orbit](https://docs.gitlab.com/orbit/).
- Run flows locally in [your IDE](../../editor_extensions/_index.md) or the [GitLab Duo CLI](../gitlab_duo_cli/_index.md).
