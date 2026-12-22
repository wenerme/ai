# Model selection

Configure large language models for GitLab Duo features.

- Tier: Premium, Ultimate
- Add-on: GitLab Duo Core, Pro, or Enterprise
- Offering: GitLab Self-Managed, GitLab Dedicated

Every GitLab Duo feature has a default large language model (LLM) chosen by GitLab.

GitLab can update this default model to optimize feature performance. Therefore, a feature's model might change without you taking any action.

Model changes come from the GitLab AI Gateway and take effect regardless of your GitLab version, unless otherwise noted.

If you do not want to use the default model for each feature, or have specific requirements, you can choose from an array of other available supported models.

If you select a model for a feature, the feature uses that model
until you select another or GitLab removes it from the feature.
In that case, the feature uses its default model.
For more information, see removed models for [GitLab Duo](../../user/gitlab_duo/model_selection.md#removed-models)
and [GitLab Duo Agent Platform](../../user/duo_agent_platform/model_selection.md#removed-models).

## Select a model for the instance

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/19144) in GitLab 18.4 with a [flag](../feature_flags/_index.md) named `instance_level_model_selection`. Enabled by default.
- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/208017) to GitLab Dedicated in GitLab 18.5.
- Feature flag `instance_level_model_selection` [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/209698) in GitLab 18.6.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/210969) to include GitLab Duo Core and Pro in GitLab 18.6.
- **Managed by** column [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261119) in GitLab 19.6.

You can select a default model for a feature and that default applies to the
entire instance. If you do not select a specific model, all GitLab Duo features
use the default GitLab model.

> [!note]
> For GitLab Self-Managed instances with an offline license, GitLab-managed models are not available.
> An offline license has no connection to the GitLab.com AI Gateway that serves them, so the
> model selection list does not include GitLab-managed models and no error is displayed.
> To change the model for features in the GitLab Duo Agent Platform, you must have the
> [GitLab Duo Agent Platform Self-Hosted](../../subscriptions/subscription-add-ons.md) add-on
> and [configure self-hosted models](../gitlab_duo_self_hosted/configure_duo_features.md).

Prerequisites:

- You must be an administrator.

> [!note]
> For GitLab 19.0 or earlier, Code Review Flow and GitLab Duo Code Review share the same model setting.
> Changes you make to the model impact both features.

To select a model for a feature:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Under **Model selection**, select **Manage models**. If **Model selection** is not displayed, verify that the GitLab Duo Enterprise add-on is configured for your instance.
1. For the feature you want to configure, select a model from the dropdown list
   to set as the default model.
1. Optional. To apply a model to multiple features in a section, from the **Bulk update** dropdown list, select a model.
   The model applies only to the features it is compatible with.
1. Optional. To switch all features in a section back to their default models, select **Reset to default**.

   > [!note]
   > When you reset to default, each feature uses its own GitLab
   > default model, which might vary between features.

If your GitLab instance has both GitLab-managed and self-hosted models,
the **Managed by** column shows the model each feature uses.

To use automatic model selection for GitLab Duo Developer,
see [select a model for GitLab Duo Developer](#select-a-model-for-gitlab-duo-developer).

Semantic code search uses an embedding model that you configure separately.
To select an embedding model, see [configure an embedding model](../semantic_code_search.md#configure-an-embedding-model).

### Select a model for Agentic Chat

- Restricting Agentic Chat to specific models [introduced](https://gitlab.com/groups/gitlab-org/-/work_items/22028) in GitLab 19.1 [with a feature flag](../feature_flags/_index.md) named `model_selection_allowlist`. Enabled by default.
- Restricting Agentic Chat to specific models [generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/600369) in GitLab 19.2. Feature flag `model_selection_allowlist` removed.

To select a model for Agentic Chat:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Under **Model selection**, select **Manage models**.
1. Go to the **GitLab Duo Agentic Chat** section.
1. From the **Default model** dropdown list, select a model.
   This model is pinned by default and cannot be changed
   by users unless you selected the GitLab default model.
   In that case, all GitLab-managed models are available to users.
1. Optional. To restrict Agentic Chat to specific models:

   1. Under the **Default model** dropdown list, select **Configure**.
   1. In the **Available models: Agentic Chat** dialog, select the
      **Restrict to specific models** checkbox.
   1. Select the models you want Agentic Chat to use.
      To select every model, select the **Select all models** checkbox.
      To clear all selected models, select **Clear all models**.

      > [!note]
      > The default model is always available to users and cannot be cleared.
      > To save your changes, you must select at least one model in addition to the default model.

   1. Select **Save**.

   > [!note]
   > To restrict Agentic Chat to specific models, you must select a GitLab-managed
   > model as the default model.

### Select a model for GitLab Duo Developer

- Offering: GitLab Self-Managed
- Status: Experiment

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/24613) as an [experiment](../../policy/development_stages_support.md#experiment) in GitLab 19.7 [with a feature flag](../feature_flags/_index.md) named `duo_developer_model_routing`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

With [auto model routing](../../user/duo_agent_platform/model_selection.md#auto-model-routing-for-gitlab-duo-developer),
GitLab selects a model for each GitLab Duo Developer session based on the complexity of the task.

Prerequisites:

- Administrator access.
- [Experiment and beta features](../../user/duo_agent_platform/turn_on_off.md#turn-on-beta-and-experimental-features) turned on.

To turn auto model routing on or off for an instance:

1. In the upper-right corner, select .
1. In the left sidebar, select .
1. Select .
1. Under , select or clear the
    checkbox.
1. Select .

For the models that auto model routing uses and how requests are billed,
see [used models](../../user/duo_agent_platform/model_selection.md#used-models).

### Select a model for Code Review Flow

- [Separate model setting](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236876) for Code Review Flow introduced in GitLab 19.1, using the **Agentic Code Review** setting.

For Code Review Flow, the setting for model selection differs based on your GitLab version.

### GitLab 19.1 or later

To select a model for Code Review Flow:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Under **Model selection**, select **Manage models**.
1. Under **GitLab Duo Agent Platform**, find **Agentic Code Review**.
1. Select a model from the dropdown list to set as the default model.

For a list of available models, see [supported models for Code Review Flow](../../user/duo_agent_platform/model_selection.md#code-review-flow).

### GitLab 19.0 or earlier

Code Review Flow shares a model setting with GitLab Duo Code Review, the non-agentic version of
the feature.
The model you select applies to both features, and you can only choose from the [models available](../../user/gitlab_duo/model_selection.md#gitlab-duo-for-merge-requests)
for the non-agentic feature.

To select a model for Code Review Flow:

1. In the upper-right corner, select **Admin**.
1. In the left sidebar, select **GitLab Duo**.
1. Under **Model selection**, select **Manage models**.
1. Under **GitLab Duo for merge requests**, find **Code Review**.
1. Select a model from the dropdown list to set as the default model.
