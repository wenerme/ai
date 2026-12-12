# Agent Platform AI models

Configure large language models for GitLab Duo features.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Every GitLab Duo feature uses a default model. GitLab might update default models to optimize performance.
Model changes come from the GitLab AI Gateway and take effect regardless of your GitLab version,
unless otherwise noted.

For some features, you can select a different model, which persists until you change it
or GitLab [removes the model](#removed-models) from the feature.

## Default models

- [Separate model setting](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236876) for Code Review Flow introduced in GitLab 19.1.
- Default LLM for Code Review Flow [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/5555) to Claude Sonnet 4.6 Vertex on May 20, 2026.
- Default LLM for Code Review Flow [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/6422) to Claude Sonnet 5 Vertex on August 6, 2026.
- Default LLM for Business Logic Security Scan [set](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7077) to Claude Sonnet 5 Gemini Enterprise Agent Platform on October 2, 2026.
- Default LLM for Code Review Flow [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7238) to Claude Sonnet 5.5 Gemini Enterprise Agent Platform on October 5, 2026.
- [Separate model setting](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/258913) for Recommend Reviewers Flow introduced in GitLab 19.5.
- Default LLM for GitLab Duo Agentic Chat, GitLab Duo Developer, and all other agents [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7346) to Claude Sonnet 5.5 Gemini Enterprise Agent Platform on October 7, 2026.
- Default LLM for Recommend Reviewers Flow [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7370) to Claude Haiku 5.5 Gemini Enterprise Agent Platform on October 8, 2026.
- Default LLM for Business Logic Security Scan [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7534) to Claude Sonnet 5.5 Gemini Enterprise Agent Platform on October 19, 2026.
- Default LLM for Security Review Flow [updated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8324) from Claude Sonnet 4.6 Gemini Enterprise Agent Platform to Claude Sonnet 5.5 Gemini Enterprise Agent Platform on November 25, 2026.

This table lists the default model for each feature in the Agent Platform.

| Feature | Model |
|-------|--------------|
| GitLab Duo Agentic Chat | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |
| Code Review Flow[^earlier-code-review], [^review-levels] | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |
| Security Review Flow | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |
| Business Logic Security Scan | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |
| Recommend Reviewers Flow | Claude Haiku 5.5 Gemini Enterprise Agent Platform |
| Vulnerability Context Flow | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |
| GitLab Duo Developer | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |
| All other agents | Claude Sonnet 5.5 Gemini Enterprise Agent Platform |

[^earlier-code-review]: For GitLab 19.0 or earlier, Code Review Flow uses the [default LLM](../gitlab_duo/model_selection.md#default-models)
    set for GitLab Duo Code Review, the non-agentic version.
[^review-levels]: Lite and Standard reviews use the same default model.

## Supported models

Model availability can vary by subscription and trial status.
For information about model availability during trials, see
[GitLab Duo Agent Platform trials](../../subscriptions/free_trials.md#gitlab-duo-agent-platform-trials).

### Code Review Flow

- GPT-5.2 and GPT-5.3 Codex [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/5652) as supported models for Code Review Flow on May 26, 2026.
- Claude Sonnet 5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/6383) as a supported model for Code Review Flow on August 3, 2026.
- Claude Sonnet 4.5 as a supported model for Code Review Flow [deprecated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/6483) on August 10, 2026 and [removed](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/6621) on August 25, 2026.
- Claude Sonnet 5.5 and Claude Sonnet 5.5 Gemini Enterprise Agent Platform [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7238) as supported models for Code Review Flow on October 5, 2026.
- Separate model settings for Lite and Standard reviews [introduced](https://gitlab.com/groups/gitlab-org/-/work_items/23598)
  as a [beta](../../policy/development_stages_support.md#beta) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md)
  named `duo_code_review_standard_flow`. Enabled by default.
- Claude Opus 5.5 Gemini Enterprise Agent Platform [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8303) as a supported model for Standard reviews on November 24, 2026.

> [!flag]
> The availability of separate model settings for Lite and Standard reviews is controlled by a feature flag.
> For more information, see the history.

For Code Review Flow, different models are available for each [review level](flows/foundational_flows/code_review/_index.md#review-level).

> [!note]
> If you have [experiment and beta features](turn_on_off.md#turn-on-beta-and-experimental-features)
> turned off, only the models in the Lite column apply.

| Model                                              | Lite (default)[^supported-models-earlier-code-review] | Standard (beta) |
|----------------------------------------------------|-------------------------------------------------------|-----------------|
| Claude Opus 5.5 Gemini Enterprise Agent Platform   | No                                            | Yes     |
| Claude Sonnet 4.6                                  | Yes                                           | No      |
| Claude Sonnet 5                                    | Yes                                           | No      |
| Claude Sonnet 5.5                                  | Yes                                           | No      |
| Claude Sonnet 5.5 Gemini Enterprise Agent Platform | Yes                                           | Yes     |
| GPT-5.2                                            | Yes                                           | No      |
| GPT-5.3 Codex                                      | Yes                                           | No      |

[^supported-models-earlier-code-review]: In GitLab 19.0 and earlier, Code Review Flow can use only the [models available](../gitlab_duo/model_selection.md#gitlab-duo-for-merge-requests)
    for GitLab Duo Code Review, the non-agentic version.

### Agentic Chat and other features

- GLM 5.3, Kimi K3, and MiniMax M3 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/6930) as supported models for GitLab Duo Agentic Chat and all other agents on September 16, 2026.
- GPT-6 Sol and GPT-6 Luna [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7062) as supported models for GitLab Duo Agentic Chat and all other agents on September 22, 2026.
- Claude Sonnet 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7129) as a supported model for GitLab Duo Agentic Chat and all other agents on September 28, 2026.
- GPT-6.1 Sol [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7169) as a supported model for GitLab Duo Agentic Chat and all other agents on September 29, 2026.
- Claude Sonnet 4.6 and Claude Sonnet 5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7077) as supported models for Business Logic Security Scan on October 2, 2026.
- Claude Haiku 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7364) as a supported model for GitLab Duo Agentic Chat and all other agents on October 7, 2026.
- Claude Haiku 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7370) as a supported model for Recommend Reviewers Flow on October 8, 2026.
- Gemini 4 Argon [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7445) as a supported model for GitLab Duo Agentic Chat and all other agents on October 13, 2026.
- Claude Opus 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7475) as a supported model for Security Review Flow on October 15, 2026.
- Claude Opus 5.5 and Claude Sonnet 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7279) as supported models for Business Logic Security Scan on October 15, 2026.
- Claude Mythos 5.1 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7628) as a supported model for Business Logic Security Scan on October 23, 2026.
- GPT-6.1 Terra [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7672) as a supported model for GitLab Duo Agentic Chat and all other agents on October 26, 2026.
- Kimi K3.1 Pro [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7879) as a supported model for GitLab Duo Agentic Chat and all other agents on November 6, 2026.
- Claude Fable 5.2 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7916) as a supported model for GitLab Duo Agentic Chat and all other agents on November 9, 2026.
- Claude Mythos 5.2 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7949) as a supported model for Business Logic Security Scan on November 12, 2026.
- Gemini 4 Carbon and Gemini 4 Hydrogen [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8014) as supported models for GitLab Duo Agentic Chat and all other agents on November 12, 2026.
- GPT-6.2 Astra and GPT-6.2 Sol [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8107) as supported models for GitLab Duo Agentic Chat and all other agents on November 17, 2026.
- Gemini 4 Neon [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8174) as a supported model for GitLab Duo Agentic Chat and all other agents on November 19, 2026.
- Claude Sonnet 5 and Claude Sonnet 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8227) as supported models for Security Review Flow on November 24, 2026.
- GPT-5 Mini [deprecated](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/5888) as a supported model for GitLab Duo Agentic Chat and all other agents on June 16, 2026 and [removed](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8542) on December 2, 2026.
- Amazon Ergo 1.0 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8619) as a supported model for GitLab Duo Agentic Chat and all other agents on December 7, 2026.
- Gemini 4 Neon [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8686) as a supported model for Business Logic Security Scan on December 10, 2026.
- GPT-6.3 Astra [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8778) as a supported model for GitLab Duo Agentic Chat and all other agents on December 11, 2026.

This table lists the models you can select for Agentic Chat and other features in the Agent Platform.
For Code Review Flow, see the previous table.

| Model                       | GitLab Duo Agentic Chat | Security Review Flow | Business Logic Security Scan | Recommend Reviewers Flow | Vulnerability Context Flow | All other agents |
|-----------------------------|-------------------------|----------------------|------------------------------|--------------------------|----------------------------|------------------|
| Amazon Ergo 1.0             | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Fable 5[^model-subject-limited] | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Fable 5.1[^model-subject-limited] | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Fable 5.2[^model-subject-limited] | Yes             | No           | Yes                  | No               | No                 | Yes      |
| Claude Mythos 5.1[^model-subject-limited], [^mythos-availability] | No              | No           | Yes                  | No               | No                 | No       |
| Claude Mythos 5.2[^model-subject-limited], [^mythos-availability] | No              | No           | Yes                  | No               | No                 | No       |
| Claude Sonnet 4.6           | Yes             | Yes          | Yes                  | No               | Yes                | Yes      |
| Claude Sonnet 5             | Yes             | Yes          | Yes                  | Yes              | No                 | Yes      |
| Claude Sonnet 5.5           | Yes             | Yes          | Yes                  | Yes              | Yes                | Yes      |
| Claude Haiku 4.5            | Yes             | No           | No                   | Yes              | No                 | Yes      |
| Claude Haiku 5.5            | Yes             | No           | No                   | Yes              | Yes                | Yes      |
| Claude Opus 4.5             | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Opus 4.6             | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Opus 4.7             | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Opus 4.8             | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Opus 5               | Yes             | No           | No                   | No               | No                 | Yes      |
| Claude Opus 5.5             | Yes             | Yes          | Yes                  | No               | Yes                | Yes      |
| Gemini 3.5 Flash            | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 3.6 Flash            | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 3.7 Flash            | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 3.8 Flash            | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 4 Argon              | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 4 Carbon             | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 4 Hydrogen           | Yes             | No           | No                   | No               | No                 | Yes      |
| Gemini 4 Neon               | Yes             | No           | Yes                  | No               | No                 | Yes      |
| GLM 5.3                     | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5                       | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.1                     | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.2                     | Yes             | Yes          | No                   | No               | No                 | Yes      |
| GPT-5 Codex                 | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.2 Codex               | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.3 Codex               | Yes             | Yes          | No                   | No               | No                 | Yes      |
| GPT-5.4 Mini                | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.4 Nano                | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.5[^model-subject-limited]        | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.6 Sol[^model-subject-limited]    | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.6 Terra[^model-subject-limited]  | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-5.6 Luna[^model-subject-limited]   | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6 Astra[^model-subject-limited]    | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6 Sol[^model-subject-limited]      | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6 Luna[^model-subject-limited]     | Yes             | No           | No                   | Yes              | No                 | Yes      |
| GPT-6.1 Sol[^model-subject-limited]    | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6.1 Terra[^model-subject-limited]  | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6.2 Astra[^model-subject-limited]  | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6.2 Sol[^model-subject-limited]    | Yes             | No           | No                   | No               | No                 | Yes      |
| GPT-6.3 Astra[^model-subject-limited]  | Yes             | No           | No                   | No               | No                 | Yes      |
| Kimi K3                     | Yes             | No           | No                   | No               | No                 | Yes      |
| Kimi K3.1 Pro               | Yes             | No           | No                   | No               | No                 | Yes      |
| MiniMax M3                  | Yes             | No           | No                   | No               | No                 | Yes      |

[^model-subject-limited]: This model is subject to [limited vendor-side data retention](../gitlab_duo/data_usage.md#data-retention).
[^mythos-availability]: Available only for top-level groups that GitLab has enabled.
    If this model is not listed for your group, it is not enabled.
    To request access, contact your GitLab account team.
    To set up the scan, see
    [business logic scanning](../application_security/business_logic_scanning/_index.md).

## Auto model routing for GitLab Duo Developer

- Offering: GitLab.com, GitLab Self-Managed
- Status: Experiment

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/24613) as an [experiment](../../policy/development_stages_support.md#experiment) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_developer_model_routing`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

With auto model routing, GitLab selects a model for each GitLab Duo Developer session
based on the complexity of the task.
Less complex tasks can run on smaller models, and more complex tasks can run on more capable models.
GitLab evaluates new models and updates the routing pool over time.

### Turn auto model routing on or off

Auto model routing turns on automatically when you
[turn on experiment and beta features](turn_on_off.md#turn-on-beta-and-experimental-features)
and no setting for auto model routing is selected.
Otherwise, GitLab keeps the current setting for auto model routing.

### On GitLab.com

Prerequisites:

- The Owner role for the top-level group.
- [Experiment and beta features](turn_on_off.md#turn-on-beta-and-experimental-features) turned on.

To turn auto model routing on or off for a top-level group:

1. In the top bar, select  and find your top-level group.
1. In the left sidebar, select  > .
1. Select .
1. Under , select or clear the
    checkbox.
1. Select .

### On GitLab Self-Managed

Prerequisites:

- Administrator access.
- [Experiment and beta features](turn_on_off.md#turn-on-beta-and-experimental-features) turned on.

To turn auto model routing on or off for an instance:

1. In the upper-right corner, select .
1. In the left sidebar, select .
1. Select .
1. Under , select or clear the
    checkbox.
1. Select .

When auto model routing is turned on,  replaces
the GitLab default model for GitLab Duo Developer.
If you select a specific model, GitLab uses only that model and does not route.
To use auto model routing again, select .

### Used models

When auto model routing is turned on, GitLab Duo Developer routes each session to one of the following models:

| Model             | Hosting provider                 | Available on trials |
|-------------------|----------------------------------|---------------------|
| Claude Haiku 5.5  | Gemini Enterprise Agent Platform | Yes         |
| Claude Opus 5.5   | Anthropic                        | No          |
| Claude Sonnet 5.5 | Gemini Enterprise Agent Platform | Yes         |
| Gemini 4 Neon     | Gemini Enterprise Agent Platform | No          |
| Kimi K3.1 Pro     | Fireworks AI                     | Yes         |

[Restricting GitLab Duo Agentic Chat to specific models](../../administration/gitlab_duo/model_selection.md#select-a-model-for-agentic-chat)
does not prevent auto model routing from using other models.

Each request is billed at the [credit multiplier](../../subscriptions/gitlab_credits.md#credit-multipliers)
of the model that handles it, so the cost of a session depends on which model is selected automatically.
During a [GitLab Duo Agent Platform trial](../../subscriptions/free_trials.md#gitlab-duo-agent-platform-trials),
auto model routing uses only the models available on trials.
To use the full routing pool, upgrade to a paid subscription or
[buy GitLab Credits](../../subscriptions/gitlab_credits.md#buy-gitlab-credits).

## Select a model for a feature

- Offering: GitLab.com

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/17570) for top-level groups in GitLab 18.1 with a [flag](../../administration/feature_flags/_index.md) named `ai_model_switching`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/issues/526307) to beta in GitLab 18.4.
- [Enabled](https://gitlab.com/gitlab-org/gitlab/-/issues/526307) in GitLab 18.4.
- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/568112) model selection for GitLab Duo Agent Platform in GitLab 18.4 with a [flag](../../administration/feature_flags/_index.md) called `duo_agent_platform_model_selection`. Disabled by default.
- [Generally available](https://gitlab.com/groups/gitlab-org/-/work_items/18818) in GitLab 18.5. Feature flag `ai_model_switching` enabled.
- Feature flag `duo_agent_platform_model_selection` [enabled](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/212051) in GitLab 18.6.
- Feature flag `ai_model_switching` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/526307) in GitLab 18.7.
- Feature flag `duo_agent_platform_model_selection` [removed](https://gitlab.com/gitlab-org/gitlab/-/issues/218591) in GitLab 18.9.
- [Separate model setting](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236876) for Code Review Flow introduced in GitLab 19.1, using the **Agentic Code Review** setting.
- Ability to restrict GitLab Duo Agentic Chat to specific models [added](https://gitlab.com/groups/gitlab-org/-/work_items/22028) in GitLab 19.1.
- Security Review Flow [added](https://gitlab.com/gitlab-org/gitlab/-/issues/603981) to model selection in GitLab 19.2.
- Business Logic Security Scan [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257092) to model selection in GitLab 19.5.
- Vulnerability Context Flow [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272977) to model selection in GitLab 19.7.

You can select a model to be the default model for a feature in a top-level group.
The model that you select applies to that feature for all child groups and projects.

To set a model for an instance on GitLab Self-Managed or GitLab Dedicated, see
[model selection](../../administration/gitlab_duo/model_selection.md).

Prerequisites:

- You have the Owner role for the group.
- The group that you select models for is a top-level group.
- In GitLab 18.3 or later, if you belong to multiple GitLab Duo namespaces, you must [assign a default namespace](../profile/preferences.md#set-a-default-gitlab-duo-namespace).

### Select a model for Agentic Chat

- Restricting Agentic Chat to specific models [introduced](https://gitlab.com/groups/gitlab-org/-/work_items/22028) in GitLab 19.1 [with a feature flag](../../administration/feature_flags/_index.md) named `model_selection_allowlist`. Enabled by default.
- Restricting Agentic Chat to specific models [generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/600369) in GitLab 19.2. Feature flag `model_selection_allowlist` removed.
- Restricting Agentic Chat to specific models [extended](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259163) to external agents and third-party tools in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `third_party_agent_token_model_allowlist`. Disabled by default.
- Restricting Agentic Chat to specific models for external agents and third-party tools [generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/632588) in GitLab 19.6. Feature flag `third_party_agent_token_model_allowlist` removed.

To select a model for Agentic Chat:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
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

The restriction also applies to [external agents](agents/external.md)
that use GitLab-managed credentials.
It also applies to third-party tools, such as OpenCode, that use a GitLab AI Gateway token.
If one of these agents or tools requests a model that is not in the list, the request fails with an HTTP 403 error.
Add the models that these agents use to the list.
Some agents use more than one model.
For example, Claude Code also uses a smaller model for background tasks.

> [!note]
> A change to the list applies to new tokens.
> Existing tokens can stay valid for up to one hour.

### Select a model for other agentic features

To select a model for other agentic features:

1. In the top bar, select **Search or go to** and find your group.
1. In the left sidebar, select **Settings** > **GitLab Duo**.
1. Under **Model selection**, select **Manage models**.
1. Find the feature you want to configure under **GitLab Duo Agent Platform**.
1. Select a model from the dropdown list to set as the default model.
1. Optional. To apply a model to multiple features in a section, from the **Bulk update** dropdown list, select a model.
   The model applies only to the features it is compatible with.
1. Optional. To switch all features in a section back to their default models, select **Reset to default**.

To specify a model for the GitLab Duo CLI, see [select a model](../gitlab_duo_cli/use.md#select-a-model).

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

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264445) in GitLab 19.6.

A deprecated model works until GitLab removes it from the feature.
To see when GitLab deprecated or removed a model, see the history of [supported models](#supported-models).

When GitLab removes a model from a feature, any group or instance
that selected the model uses the default model of the feature instead.
To use a different model, select it from the dropdown list.

## Troubleshooting

When selecting models other than the default, you might encounter the following issues.

### Model is not available

If you are using the default GitLab model for a GitLab Duo AI-native feature, GitLab might change the default model without notifying the user to maintain optimal performance and reliability.

If GitLab removes a model you selected for a feature, the feature uses its default model.
For more information, see [removed models](#removed-models).

### Frontier models are not available during a trial

If you are using a GitLab Duo Agent Platform trial, you cannot use some frontier models because they are not included in trials.

To resolve this, either:

- [Buy GitLab Credits](../../subscriptions/gitlab_credits.md#buy-gitlab-credits).
- [Select another available model](#select-a-model-for-a-feature).

For more information, see [GitLab Duo Agent Platform trials](../../subscriptions/free_trials.md#gitlab-duo-agent-platform-trials).

### No default GitLab Duo namespace

When using a GitLab Duo feature with a selected model, you might get an error that indicates that you need to set a default GitLab Duo namespace.

This issue occurs when you belong to multiple GitLab Duo namespaces or work on a project locally
that does not have a GitLab remote configured.

To resolve this, [set a default GitLab Duo namespace](../profile/preferences.md#set-a-default-gitlab-duo-namespace).

### Model selection for Agentic Chat in IDEs does not work

When selecting a model for Agentic Chat in your IDE, you might find that model
selection does not work.

To resolve this:

1. Check that the connection type for your IDE is set to WebSocket.
1. Ask your network administrator to make sure
   [WebSocket traffic to your GitLab instance is allowed](../../administration/gitlab_duo/configure/_index.md#allow-inbound-connections-from-clients-to-the-gitlab-instance).
