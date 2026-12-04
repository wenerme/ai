# Customize GitLab Duo Agent Platform

Customize GitLab Duo Agent Platform behavior to match your workflow, coding standards, and project requirements.

You can customize the Agent Platform to match your workflow, coding standards, or project requirements.

## Customization options

| Method | AI features[^support-varies-where] | Use cases | Supported in |
|--------|--------------------------|-----------|--------------|
| [Use custom rules](custom_rules.md) to provide instructions. | - GitLab Duo Chat- Agents- Flows, excluding Code Review Flow | - Apply personal preferences.- Enforce team standards. | - GitLab UI- Editor extensions- GitLab Duo CLI |
| [Create an AGENTS.md file](agents_md.md) to provide instructions. | - GitLab Duo Chat- Flows, excluding Code Review Flow | - Account for project-specific context.- Organize a monorepo.- Enforce directory-specific conventions. | - GitLab UI- Editor extensions- GitLab Duo CLI- Non-GitLab AI coding tools |
| [Create MR review instructions](review_instructions.md) to ensure consistent and specific code review standards in your project. | - Code Review Flow | Apply:- Language-specific review rules.- Security standards.- Code quality requirements.- File-specific guidelines. | - GitLab UI |
| [Create Agent Skills](agent_skills.md) to provide skills. | - GitLab Duo Chat- Flows, excluding Code Review Flow | - Provide shareable skills- Add custom slash commands | - GitLab UI- Editor extensions- GitLab Duo CLI- Non-GitLab AI coding tools |
| [Create workspace subagents](workspace_subagents.md) to define specialized agents. | - Developer Flow | - Delegate focused tasks, like reviews or research, to specialized agents. | - GitLab UI- GitLab Duo CLI |

[^support-varies-where]: Support varies by where you use these features.
    For more information, see the documentation for each customization method.

## Customize code review for multiple projects

- Tier: [Free](../../../subscriptions/gitlab_credits.md#for-the-free-tier), Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/231941) in GitLab 19.0.
- Setting a source project for an instance [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/237573) in GitLab 19.1.
- Setting a source project for a subgroup [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277055) in GitLab 19.7.

You can customize code review for all projects in a group or instance.
Select one project as the source project, then add any of the following files to the default
branch of that project:

| File | Feature |
|------|---------|
| `.gitlab/duo/mr-review-instructions.yaml` | [Custom review instructions](review_instructions.md#configure-custom-review-instructions-for-a-group) |
| `.gitlab/duo/mr-review-automated-rules.yaml` | [Automatic review exclusion rules](../flows/foundational_flows/code_review/_index.md#exclude-merge-requests-for-a-group) |

GitLab Duo applies these files to all projects in the group or instance, including projects in
subgroups.
A subgroup can have a separate source project.
To learn how GitLab Duo combines files from different levels, see the documentation for each
feature.

> [!warning]
> Do not store sensitive or confidential information in custom review instructions.
> Anyone who can view a merge request in the group or instance can access the instructions,
> regardless of their permissions in the source project.

For other code review settings, like automatic reviews and review levels, see
[Code Review Flow](../flows/foundational_flows/code_review/_index.md).

### Set a source project for a group

Prerequisites:

- The Owner role for the group.
- A project in the group or one of its subgroups to use as the source project.

To set a source project for a group:

### GitLab.com

For a top-level group:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. Select .
1. Under  > ,
   from the  dropdown list, select a project.
1. Select .

For a subgroup:

1. In the top bar, select  and find your subgroup.
1. In the left sidebar, select  > .
1. Expand .
1. Under , from the
   dropdown list, select a project.
1. Select .

### GitLab Self-Managed and GitLab Dedicated

1. In the top bar, select  and find your group or subgroup.
1. In the left sidebar, select  > .
1. Expand .
1. Under , from the
   dropdown list, select a project.
1. Select .

### Set a source project for an instance

- Offering: GitLab Self-Managed, GitLab Dedicated

Prerequisites:

- Administrator access.
- A project on the instance to use as the source project.

To set a source project for an instance:

1. In the upper-right corner, select .
1. In the left sidebar, select .
1. Select .
1. Under , from the
   dropdown list, select a project.
1. Select .

## Best practices

When you customize the Agent Platform, apply the following best practices:

- Start with minimal, clear, and simple instructions, and add more as needed.
  Keep the instruction file as short as possible.
- Make sure the instructions are specific and actionable. Provide examples as
  needed.
- Choose the method that matches your use case.
- Combine multiple methods to tailor and control how GitLab Duo behaves.
- If you use multiple methods, consider the following file structure for your project:

  ```plaintext
  Project root directory
  |─ AGENTS.md                         # Applies to multiple Duo features
  |- skills/<skill-name>/
     |─ SKILL.md                       # Applies to multiple Duo features
  |─ .agents/agents/
     |─ <subagent-name>.md             # Workspace subagents for the Developer Flow
  |─ .gitlab/duo/
     |─ chat-rules.md                  # Custom Chat-specific rules
     |─ mr-review-instructions.yaml    # Custom code review standards
     |─ ...                            # Other configuration as needed
  ```

  You can include other configuration files in the `.gitlab/duo/` folder, such as
  [custom flow definitions](../flows/custom.md), or an
  [MCP server configuration](../../model_context_protocol/mcp_server.md) file.
- Document your choices in comments to explain why certain instructions exist.
- Protect customization files with [Code Owners](../../project/codeowners/_index.md) to manage changes.

## Related topics

- [Hooks for GitLab Duo CLI](../../gitlab_duo_cli/customize.md#hooks)
