# GitLab Duo AI models

Configure large language models for GitLab Duo features.

- Tier: Premium, Ultimate
- Add-on: GitLab Duo Core, Pro, or Enterprise
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Every GitLab Duo feature uses a default model. GitLab might update default models to optimize performance.
Model changes come from the GitLab AI Gateway and take effect regardless of your GitLab version.

You can select a different model for a feature, which persists until you change it
or GitLab [removes the model](#removed-models) from the feature.

## Default models

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/614057) model setting for GitLab Duo Code Review to **Non-Agentic Code Review** in GitLab 19.4.
- Default LLM for GitLab Duo Code Review [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7896) to Claude Sonnet 4.5 Bedrock on November 11, 2026.

The following table lists the default model for each GitLab Duo feature.

| Feature | Model |
|---------|---------------|
| **Code Suggestions** | |
| Code Generation | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Code Completion | Codestral 25.08 Fireworks |
| **GitLab Duo Chat** | |
| General Chat | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Code Explanation | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Test Generation | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Refactor Code | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Fix Code | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Root Cause Analysis | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| **GitLab Duo for merge requests** | |
| Merge Commit Message Generation | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Merge Request Summary | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Code Review Summary | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Non-Agentic Code Review | Claude Sonnet 4.5 Bedrock |
| **Other GitLab Duo features** | |
| Vulnerability Explanation | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Vulnerability Resolution | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| Discussion Summary | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |
| GitLab Duo for CLI | Claude Sonnet 4.6 Gemini Enterprise Agent Platform |

## Supported models

- Model setting for GitLab Duo Code Review [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/614057) to **Non-Agentic Code Review** in GitLab 19.4.
- Claude Sonnet 4.5 Bedrock [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7896) and Claude Sonnet 4.5 and Claude Sonnet 4.5 Gemini Enterprise Agent Platform [removed](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7896) as supported models for GitLab Duo Code Review on November 11, 2026.
- Claude Sonnet 4.5 for Code Suggestions [changed](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7483) to Claude Sonnet 4.5 Bedrock on November 13, 2026.
- Claude Sonnet 5.5, Claude Sonnet 5.5 Bedrock, and Claude Sonnet 5.5 Gemini Enterprise Agent Platform [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8741) as supported models for Code Generation, and Claude Sonnet 5.5 Bedrock added for Code Completion, on December 17, 2026.

The following tables list the models you can select for each feature.

### Code Suggestions

| Model | Code Generation | Code Completion |
|------------|-----------------|-----------------|
| Claude Sonnet 4.5 Bedrock | Yes | Yes |
| Claude Sonnet 4.6 | Yes | No |
| Claude Sonnet 4.6 Bedrock | Yes | No |
| Claude Sonnet 4.6 Gemini Enterprise Agent Platform | Yes | No |
| Claude Sonnet 5.5 | Yes | Yes |
| Claude Sonnet 5.5 Bedrock | Yes | Yes |
| Claude Sonnet 5.5 Gemini Enterprise Agent Platform | Yes | Yes |
| Codestral 25.01 Fireworks | No | Yes |
| Codestral 25.08 Fireworks | No | Yes |
| Codestral 25.08 Gemini Enterprise Agent Platform | No | Yes |

### GitLab Duo Non-Agentic Chat

| Model | General Chat | Code Explanation | Test Generation | Refactor Code | Fix Code | Root Cause Analysis |
|------------|--------------|------------------|-----------------|---------------|----------|---------------------|
| Claude Haiku 4.5 | Yes | No | | | No | |
| Claude Sonnet 3 | No | | | No | | Yes |
| Claude Sonnet 4.6 | Yes | Yes | Yes | Yes | Yes | Yes |
| Claude Sonnet 4.6 Gemini Enterprise Agent Platform | Yes | Yes | Yes | Yes | Yes |  |

### GitLab Duo for merge requests

| Model | Merge Commit Message Generation | Merge Request Summary | Code Review Summary | Non-Agentic Code Review |
|------------|--------------------------------|------------------------|---------------------|-------------|
| Claude Sonnet 4.5 Bedrock | No | No | No | Yes |
| Claude Sonnet 4.6 | No | No | No | Yes |
| Claude Sonnet 4.6 Gemini Enterprise Agent Platform | No | No | No | Yes |

### Other GitLab Duo features

| Model | Vulnerability Explanation | Vulnerability Resolution | GitLab Duo for CLI | Discussion Summary |
|------------|----------------------------|--------------------------|-------------------|---------------------|
| Claude Haiku 4.5 | No | | Yes | No |
| Claude Sonnet 4.6 | Yes | Yes | Yes | Yes |
| Claude Sonnet 4.6 Gemini Enterprise Agent Platform | Yes |  |  | Yes |

## Select a model for a feature

- Offering: GitLab.com

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/17570) for top-level groups in GitLab 18.1 with a [flag](../../administration/feature_flags/_index.md) named `ai_model_switching`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/issues/526307) to beta in GitLab 18.4.
- [Enabled](https://gitlab.com/gitlab-org/gitlab/-/issues/526307) in GitLab 18.4.
- [Generally available](https://gitlab.com/groups/gitlab-org/-/work_items/18818) in GitLab 18.5. Feature flag `ai_model_switching` enabled.
- Feature flag `ai_model_switching` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/526307) in GitLab 18.7.

You can select a model for a feature in a top-level group. The model that you select
applies to that feature for all child groups and projects.

To set a model for an instance on GitLab Self-Managed or GitLab Dedicated, see
[model selection](../../administration/gitlab_duo/model_selection.md).

Prerequisites:

- You have the Owner role for the group.
- The group that you select models for is a top-level group.
- In GitLab 18.3 or later, if you belong to multiple GitLab Duo namespaces, you must [assign a default namespace](../profile/preferences.md#set-a-default-gitlab-duo-namespace).

To select a model for a feature:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Under **Model selection**, select **Manage models**.
1. Find the feature you want to configure and select a model from the dropdown list.
1. Optional. To apply a model to multiple features in a section, from the **Bulk update** dropdown list, select a model.
   The model applies only to the features it is compatible with.
1. Optional. To switch all features in a section back to their default models, select **Reset to default**.

### Selecting the right model

For many use cases, starting with a faster, more cost-effective model like
Claude Haiku 4.5 or GPT-5.4 Mini can be the optimal approach.
For this approach:

1. Select Claude Haiku 4.5 or GPT-5.4 Mini.
1. Test your use case thoroughly.
1. Evaluate if performance meets your requirements.
1. Upgrade only if necessary for specific capability gaps.

You can use this approach for the following:

- Exploratory or high-volume tasks
- Applications with strict latency requirements
- Cost-sensitive implementations

## Removed models

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271376) in GitLab 19.7.

A deprecated model works until GitLab removes it from the feature.
To see when GitLab deprecated or removed a model, see the history of [supported models](#supported-models).

When GitLab removes a model from a feature, any group or instance
that selected the model uses the default model of the feature instead.
To use a different model, select it from the dropdown list.

For Code Suggestions, GitLab might use a replacement model instead of the default model.

## Troubleshooting

When selecting models other than the default, you might encounter the following issues.

### Model is not available

If you are using the default GitLab model for a GitLab Duo AI-native feature, GitLab might change the default model to maintain optimal performance and reliability, without notifying you.

If GitLab removes a model you selected for a feature, the feature uses its default model.
For more information, see [removed models](#removed-models).

### No default GitLab Duo namespace

When using a GitLab Duo feature with a selected model, you might get an error that indicates that you need to set a default GitLab Duo namespace.

This issue occurs when you belong to multiple GitLab Duo namespaces or work on a project locally
that does not have a GitLab remote configured.

To resolve this, [set a default GitLab Duo namespace](../profile/preferences.md#set-a-default-gitlab-duo-namespace).
