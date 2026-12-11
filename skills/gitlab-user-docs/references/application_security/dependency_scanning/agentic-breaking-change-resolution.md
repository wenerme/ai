# Agentic breaking change resolution

AI-native resolution of problems with merge requests that bump dependencies.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/17884) in GitLab 19.2 as a [beta](../../../policy/development_stages_support.md#beta) feature with [feature flags](../../../administration/feature_flags/_index.md) named `enable_dependency_bump_breaking_changes` and `dependency_bump_web_search`.
- Feature flag `enable_dependency_bump_breaking_changes` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/604558) in GitLab 19.4.
- [Generally available](../../../policy/development_stages_support.md#generally-available) in GitLab 19.7.

Agentic breaking change resolution is a foundational flow that:

- Analyzes failed pipelines on merge requests that bump dependencies.
- Generates fixes to resolve breaking changes introduced by the dependency update.

> [!warning]
> When this feature is turned on, pipeline logs and code context from the affected merge request
> are sent to large language models (LLMs) for analysis. Review your organization's data policies
> before you turn on this feature.

In this foundational flow, GitLab Duo:

- Examines pipeline error logs to identify the root cause of the failure.
- Analyzes dependency changelogs and release notes to identify breaking changes.
- Reviews code usage patterns of the updated dependency.
- Generates and commits code fixes directly to the dependency bump MR branch.
- Re-runs the pipeline after applying fixes.

Results are based on AI analysis and should be reviewed by a developer before merging.

## Prerequisites

- Meet the [prerequisites for the GitLab Duo Agent Platform](../../duo_agent_platform/_index.md#prerequisites).
- Turn on  and select  under
  [for the top-level group](../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
- Turn on the  and  toggles for the project.
- [Configure push rules to allow a service account](../../duo_agent_platform/troubleshooting.md#configure-push-rules-to-allow-a-service-account).
- [Configure your own runners](../../duo_agent_platform/flows/execution/_index.md#configure-runners-to-execute-flows) or turn on
  [GitLab-hosted runners](../../../ci/runners/hosted_runners/_index.md) for your project.
- [A default GitLab Duo namespace set](../../profile/preferences.md#set-a-default-gitlab-duo-namespace)
  in your user preferences.
- [Dependency scanning auto-remediation](../remediate/dependency_scanning_auto_remediation.md) is turned on for the project.
  Agentic breaking change resolution acts on the dependency bump merge requests
  that auto-remediation creates.

## Trigger the flow

You can trigger the flow automatically or manually.

### Automatic trigger

The flow runs automatically when:

- A pipeline fails on a dependency bump merge request created by the auto-remediation agent.
- The feature is enabled for the project.
- GitLab Duo features are enabled for the project or group.

The analysis runs in the background. When complete, any generated fixes are committed to the
merge request branch and the pipeline is re-run.

### Manual trigger

To manually trigger agentic breaking change resolution on a merge request (that bumps dependencies)
with a failed pipeline:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Code** > **Merge requests**.
1. Select the dependency bump merge request with a failed pipeline.
1. In the pipeline widget, select **Resolve breaking changes with Duo**.

The flow runs in the background. When complete, it commits any generated fixes to the MR branch
and re-runs the pipeline.

## Known issues

### Flow reports success when a push rule rejects its changes

When a project has [push rules](../../project/repository/push_rules.md) for commit author emails,
branch names, or commit messages, a push rule can reject the flow's push. The flow still reports
that it finished, but it does not commit any fixes to the merge request.

To prevent this rejection:

- In , allow the email address of the flow's
  service account, as described in the push rule prerequisite.
- In , allow branches that start with `dependency-management/`.

No workaround exists for commit message rules.
A commit message rule rejects the flow's push if the flow's commit message does not follow the rule.

GitLab team members can view more information in this confidential issue:
`https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/work_items/2891`

## Provide feedback

Share your feedback in the [feedback issue](https://gitlab.com/gitlab-org/gitlab/-/work_items/605189).

## Related topics

- [Dependency scanning auto-remediation](../remediate/dependency_scanning_auto_remediation.md)
- [Dependency scanning](_index.md)
