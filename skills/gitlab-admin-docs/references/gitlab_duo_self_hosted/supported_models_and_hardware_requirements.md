# Models and hardware requirements

Supported models and hardware requirements.

- Tier: Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated for Government

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/12972) in GitLab 17.1 [with a feature flag](../feature_flags/_index.md) named `ai_custom_model`. Disabled by default.
- [Enabled on GitLab Self-Managed](https://gitlab.com/groups/gitlab-org/-/work_items/15176) in GitLab 17.6.
- Changed to require GitLab Duo add-on in GitLab 17.6 and later.
- Feature flag `ai_custom_model` removed in GitLab 17.8.
- Generally available in GitLab 17.9.
- Changed to include Premium in GitLab 18.0.
- [Enabled on GitLab Dedicated for Government](https://gitlab.com/gitlab-org/gitlab/-/issues/569874) in GitLab 18.5.

You can integrate with industry-leading models from Mistral, Meta, Anthropic, and OpenAI through your preferred serving platform.

You can use:

- Supported models to match your specific performance needs and use cases.
- In GitLab 18.3 and later, your own compatible model to experiment with models beyond the officially supported options.
- GitLab-managed models to connect to AI models without the need to host your own infrastructure. These models are managed entirely by GitLab.

## Supported models

- Claude Sonnet 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7129) as a supported model on September 28, 2026.
- Claude Haiku 5.5 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/7364) as a supported model on October 7, 2026.
- Nemotron 3 Ultra [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260904) as a supported model on October 8, 2026.
- GPT-5.5, GPT-5.6 Luna, GPT-5.6 Terra, GPT-5.6 Sol, GPT-6 Luna, GPT-6.1 Terra, GPT-6.2 Sol, and GPT-6.2 Astra [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276721) as supported models on December 2, 2026.
- GPT-4 Turbo, GPT-4o, GPT-4o-mini, GPT-5, GPT-5 Codex, and GPT-5 Mini [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/276721) as supported models on December 2, 2026.

GitLab-supported models offer different levels of functionality for GitLab Duo features,
depending on the specific model and feature combination.

-  Full functionality: The model can likely handle the feature without any loss of quality.
-  Partial functionality: The model supports the feature, but there might be compromises or limitations.
-  Limited functionality: The model is unsuitable for the feature, likely resulting in significant quality loss or performance issues.
  Models that have limited functionality for a feature will not receive GitLab support for that specific feature.

GitLab.com adds new [GitLab-managed models](../../user/duo_agent_platform/model_selection.md#supported-models)
as soon as they're validated on the GitLab-hosted AI Gateway.
Self-hosted support for a new model might arrive in a later release
after validation with each supported platform (such as AWS Bedrock,
Gemini Enterprise Agent Platform, and Azure OpenAI).
Any models supported on GitLab.com should also work on GitLab Duo Self-Hosted.

| Model series | Model name | Model family | Code completion | Code generation | GitLab Duo Non-Agentic Chat | GitLab Duo Agent Platform |
|--------------|-------|------------------|-----------------|-----------------|---------------------------|---------------------------|
| Claude 4 | [Claude 4 Sonnet](https://www.anthropic.com/news/claude-4) | Claude |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| Claude 4 | [Claude Haiku 4.5](https://www.anthropic.com/news/claude-haiku-4-5) | Claude |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| Claude 4 | [Claude Sonnet 4.6](https://www.anthropic.com/news/claude-sonnet-4-6) | Claude |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| Claude 4 | [Claude Opus 4.8](https://www.anthropic.com/news/claude-opus-4-8) | Claude |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| Claude 5 | [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5) | Claude |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| Claude 5 | [Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5) | Claude |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GLM | [GLM-5.1-FP8](https://huggingface.co/zai-org/GLM-5.1-FP8) | General |  Limited functionality |  Limited functionality |  Full functionality |  Full functionality |
| GLM | [GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) | General |  Limited functionality |  Limited functionality |  Full functionality |  Full functionality |
| GPT | [GPT-5.1](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure?view=foundry-classic&pivots=azure-openai&tabs=global-standard-aoai%2Cglobal-standard#gpt-51) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-5.2](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure?view=foundry-classic&pivots=azure-openai&tabs=global-standard-aoai%2Cglobal-standard#gpt-52) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-5.5](https://developers.openai.com/api/docs/models/gpt-5.5) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-5.6 Luna](https://developers.openai.com/api/docs/models/gpt-5.6-luna) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-5.6 Terra](https://developers.openai.com/api/docs/models/gpt-5.6-terra) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-5.6 Sol](https://developers.openai.com/api/docs/models/gpt-5.6-sol) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) | GPT |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| GPT | [GPT-oss-120B](https://huggingface.co/openai/gpt-oss-120b) | GPT |  Full functionality |  Full functionality |  Full functionality |  Limited functionality |
| Kimi | [Kimi-K2.5](https://huggingface.co/moonshotai/Kimi-K2.5) | General |  Limited functionality |  Limited functionality |  Partial functionality |  Partial functionality |
| Kimi | [Kimi-K2.6](https://huggingface.co/moonshotai/Kimi-K2.6) | General |  Limited functionality |  Limited functionality |  Partial functionality |  Full functionality |
| Kimi | [Kimi-K3](https://huggingface.co/moonshotai/Kimi-K3) | General |  Limited functionality |  Limited functionality |  Partial functionality |  Full functionality |
| Llama | [Llama 3 8B](https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct) | Llama 3 |  Partial functionality |  Full functionality |  Limited functionality |  Limited functionality |
| Llama | [Llama 3 70B](https://huggingface.co/meta-llama/Meta-Llama-3-70B-Instruct) | Llama 3 |  Partial functionality |  Full functionality |  Limited functionality |  Limited functionality |
| Llama | [Llama 3.1 8B](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct) | Llama 3 |  Partial functionality |  Full functionality |  Partial functionality |  Limited functionality |
| Llama | [Llama 3.1 70B](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) | Llama 3 |  Full functionality |  Full functionality |  Full functionality |  Limited functionality |
| Llama | [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) | Llama 3 |  Full functionality |  Full functionality |  Full functionality |  Limited functionality |
| MiniMax | [MiniMax-M2.7](https://huggingface.co/MiniMaxAI/MiniMax-M2.7) | General |  Limited functionality |  Limited functionality |  Partial functionality |  Full functionality |
| MiniMax | [MiniMax-M3](https://huggingface.co/MiniMaxAI/MiniMax-M3) | General |  Limited functionality |  Limited functionality |  Partial functionality |  Full functionality |
| Mistral | [Codestral 22B v0.1](https://huggingface.co/mistralai/Codestral-22B-v0.1) | Mistral Codestral |  Full functionality |  Full functionality |  Partial functionality |  Limited functionality |
| Mistral | [Mistral Medium 3.5 128B](https://huggingface.co/mistralai/Mistral-Medium-3.5-128B) | Mistral |  Full functionality |  Full functionality |  Full functionality |  Full functionality |
| Mistral | [Mistral Small 24B Instruct 2506](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) | Mistral |  Full functionality |  Full functionality |  Full functionality |  Limited functionality |
| Nemotron | [Nemotron 3 Ultra 550B-A55B](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16) | General |  Limited functionality |  Limited functionality |  Partial functionality |  Partial functionality |
| Qwen | [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | Qwen |  Limited functionality |  Limited functionality |  Partial functionality |  Full functionality |

### Compatible models

- Status: Beta

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/18556) in GitLab 18.3 as a [beta](../../policy/development_stages_support.md#beta).

You can use your own compatible models and platform with GitLab Duo Agent Platform and GitLab Duo features.
These models include ones you host yourself (for example, served through vLLM or LiteLLM),
provided that they're exposed through an OpenAI API-compatible `/v1` endpoint.
For compatible models and for supported models without their own family
(for example, GLM, Kimi, MiniMax, and Nemotron), select the **General** model family.

Compatible models are excluded from the definition of Customer Integrated Models in the [AI Functionality Terms](https://handbook.gitlab.com/handbook/legal/ai-functionality-terms/). Compatible models and platforms must adhere to the OpenAI API specification. Models and platforms that have
previously been marked as experimental or beta are now considered compatible models.

This feature is in beta and is therefore subject to change as we gather feedback and improve the integration:

- GitLab does not provide technical support for issues specific to your chosen model or platform.
- Not all Agent Platform or GitLab Duo features are guaranteed to work optimally with every compatible model.
- Response quality, speed, and performance overall might vary significantly based on your model choice.

#### GitLab Duo

| Model family   | Model name |
|----------------|-------|
| General        | Any model compatible with the [OpenAI API specification](https://platform.openai.com/docs/api-reference) |
| CodeGemma      | [CodeGemma 2b](https://huggingface.co/google/codegemma-2b) |
| CodeGemma      | [CodeGemma 7b-it](https://huggingface.co/google/codegemma-7b-it) |
| CodeGemma      | [CodeGemma 7b-code](https://huggingface.co/google/codegemma-7b) |
| Code Llama     | [Code-Llama 13b](https://huggingface.co/meta-llama/CodeLlama-13b-Instruct-hf) |
| DeepSeek Coder | [DeepSeek Coder 33b Instruct](https://huggingface.co/deepseek-ai/deepseek-coder-33b-instruct) |
| DeepSeek Coder | [DeepSeek Coder 33b Base](https://huggingface.co/deepseek-ai/deepseek-coder-33b-base) |

#### GitLab Duo Agent Platform

| Model family   | Model name |
|----------------|-------|
| General        | Any model compatible with the [OpenAI API specification](https://platform.openai.com/docs/api-reference) |
| Gemini         | [Gemini 3.1 Pro](https://aistudio.google.com/docs/models/gemini-3.1-pro-preview) |
| Gemini         | [Gemini 3 Flash](https://aistudio.google.com/models/gemini-3) |
| General        | [Gemma-4-31B-IT](https://huggingface.co/google/gemma-4-31B-it) |
| Qwen           | [Qwen3.6-35B-A3B](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) |

#### Code Review Flow

Code Review Flow accepts some model families that other GitLab Duo Agent Platform features do not,
such as Llama 3, Mixtral, and Codestral.
GitLab does not test Code Review Flow with every model family, so reviews might fail or return low-quality findings.
Models with limited functionality for GitLab Duo Agent Platform in the [supported models table](#supported-models)
do not receive GitLab support for Code Review Flow.

Code Review Flow uses the **Agentic Code Review** model setting.
After you [turn on self-hosted beta models and features](configure_duo_features.md#turn-on-self-hosted-beta-models-and-features),
you can select separate models for Lite and Standard reviews.
GitLab has not tested Standard reviews with self-hosted models.

To use a self-hosted model for [Standard reviews](../../user/duo_agent_platform/flows/foundational_flows/code_review/_index.md#review-level), select one for them.
They do not default to the model you select for Lite reviews.
Without a self-hosted model, Standard reviews use a GitLab-managed model with an online license, and fail with an offline license.
If you select , Standard reviews fail with any license.

Code Review Flow requires a model endpoint that supports [tool calling](#tool-calling-requirements).

#### Context window requirements

With the general model family, GitLab Duo Agent Platform trims conversation history to fit a 200,000-token context window.
Other model families set their own context window.
[Code Review Flow](../../user/duo_agent_platform/flows/foundational_flows/code_review/_index.md) does not trim merge request context to fit that window.
It sends up to 1 MiB of merge request context plus its instructions in one prompt.
To review large merge requests, serve the model with a larger context window, if the model supports one.

When you serve a model with vLLM, set `--max-model-len` to match the context window you want to support.
vLLM returns an error, and the session fails, if the prompt or the requested output tokens are more than `--max-model-len`.
For sizing guidance, see [Example model deployment with vLLM](vllm_gpt_oss_120b.md).

#### Tool calling requirements

GitLab Duo Agent Platform flows and GitLab Duo Agentic Chat send tool definitions to the model.
Your model endpoint must support OpenAI-compatible tool calling.
GitLab Duo Non-Agentic Chat does not send tools and works without tool calling.

When you serve a model with vLLM, start the server with `--enable-auto-tool-choice`.
Set `--tool-call-parser` to the [parser that matches your model](https://docs.vllm.ai/en/latest/features/tool_calling/).
If you start vLLM without these flags, it rejects each GitLab Duo request that carries tools with an HTTP 400 error:

```plaintext
"auto" tool choice requires --enable-auto-tool-choice and --tool-call-parser to be set
```

GitLab Duo then shows a generic error, such as `Error: ModelError` in a flow.
To find the cause, check the [AI Gateway logs](logging.md#logs-in-your-ai-gateway-container), which include the vLLM error.

A parser that does not match the model can fail without an error.
The model returns its tool call as plain text, and the flow finishes without running a tool.

## GitLab-managed models

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/17192) in GitLab 18.3 as a [beta](../../policy/development_stages_support.md#beta) feature, with a [feature flag](../feature_flags/_index.md) named `ai_self_hosted_vendored_features`. Disabled by default.
- [Enabled by default](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/214030) in GitLab 18.7
- Feature flag `ai_self_hosted_vendored_features` [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/218595) in GitLab 18.9.

GitLab-managed models integrate with GitLab-hosted AI Gateway infrastructure to provide access to AI models curated and made available by GitLab. Instead of using your own self-hosted models, you can choose to use GitLab-managed models for specific GitLab Duo features.

To choose which features use GitLab-managed models, see [select a GitLab-managed model for a feature](configure_duo_features.md#select-a-gitlab-managed-model-for-a-feature).

When enabled for a specific feature:

- All calls to those features configured with a GitLab-managed model use the GitLab-hosted AI Gateway, not the self-hosted AI Gateway.
- No detailed logs are generated in the GitLab-hosted AI Gateway, even when [AI logs are enabled](logging.md#turn-on-data-collection-for-gitlab-duo). This prevents unintended leaks of sensitive information.

## Hardware requirements

The following hardware specifications are the minimum requirements for running GitLab Duo Self-Hosted.
Requirements vary significantly based on the model size and intended usage.

For the hardware requirements for the AI Gateway, see [scaling recommendations](../../install/install_ai_gateway.md#scaling-recommendations).

### Base system requirements

- **CPU**:
  - Minimum: 8 cores (16 threads)
  - Recommended: 16+ cores for production environments
- **RAM**:
  - Minimum: 32 GB
  - Recommended: 64 GB for most models
- **Storage**:
  - SSD with sufficient space for model weights and data.

### GPU requirements by model size

The following requirements are based on NVIDIA A100 GPUs.
Newer NVIDIA data center GPUs, such as the H100 and H200,
are expected to work but have not been tested.

| GPU model | Architecture | VRAM     |
|-----------|--------------|----------|
| A100      | Ampere       | 40/80 GB |
| H100      | Hopper       | 80/94 GB |
| H200      | Hopper       | 141 GB   |

The following table shows minimum configurations with A100 GPUs.
An H100 (80 GB) needs the same number of GPUs as an A100 (80 GB).
Based on the minimum VRAM required, an H200 (141 GB) reduces
the GPU count for larger models:

- 1x H200 for 22B models
- 4x H200 for Mixtral 8x22B

| Model size                                 | Minimum GPU configuration | Minimum VRAM required |
|--------------------------------------------|---------------------------|-----------------------|
| 7B models(for example, Mistral 7B)     | 1x NVIDIA A100 (40 GB)    | 35 GB                 |
| Mistral Small 24B Instruct 2506[^mistral]  | 2x NVIDIA A100 (40 GB)    | 80 GB                 |
| Qwen3.8-27B[^qwen](BF16 weights)       | 2x NVIDIA A100 (40 GB)    | 80 GB                 |
| 22B models(for example, Codestral 22B) | 2x NVIDIA A100 (80 GB)    | 110 GB                |
| Mixtral 8x7B                               | 2x NVIDIA A100 (80 GB)    | 220 GB                |
| Mixtral 8x22B                              | 8x NVIDIA A100 (80 GB)    | 526 GB                |

[^mistral]: GitLab tested Mistral Small 24B Instruct 2506 with vLLM 0.34.0
    and BF16 weights on two A100 (40 GB) GPUs.
    The context length was 32,768 tokens.
    This model does not load on one GPU.

[^qwen]: GitLab tested Qwen3.8-27B with vLLM 0.18.1 and 0.34.0.
    The context length was 32,768 tokens.
    This model requires an extra flag to start with BF16 weights on two A100 (40 GB) GPUs.
    The flag depends on the vLLM version.

    With vLLM 0.18.1, startup runs out of memory when vLLM profiles memory for graph capture.
    Limit the capture sizes with `--compilation-config '{"cudagraph_capture_sizes":[1,2,4,8,16]}'`.

    With vLLM 0.34.0, startup fails with the error `max_num_seqs (256) exceeds available Mamba cache blocks`.
    Start vLLM with `--max-num-seqs 16`.
    Limiting the capture sizes does not fix this failure.
    The `--max-num-seqs 16` flag limits vLLM to 16 concurrent requests.
    With 32,768-token requests, memory on two GPUs holds fewer than 16 at a time.

    With either version, `--enforce-eager` also starts the model on two GPUs.
    This flag slows token generation.

    A100 GPUs have no native FP8 support, so vLLM serves FP8 weights with weight-only kernels.
    With vLLM 0.18.1 and FP8 weights on a single GPU, start vLLM with `--enforce-eager`.
    With vLLM 0.34.0, FP8 weights on a single GPU leave too little memory
    for a 32,768-token context.

Use [Hugging Face's memory utility](https://huggingface.co/spaces/hf-accelerate/model-memory-usage) to verify memory requirements.

### Response time by model size and GPU

The following benchmarks cover A100 GPUs only.

#### Small machine

With a `a2-highgpu-2g` (2x NVIDIA A100 40 GB - 150 GB vRAM) or equivalent:

| Model name               | Number of requests | Average time per request (sec) | Average tokens in response | Average tokens per second per request | Total time for requests | Total TPS |
|--------------------------|--------------------|------------------------------|----------------------------|---------------------------------------|-------------------------|-----------|
| Mistral-7B-Instruct-v0.3 | 1                  | 7.09                         | 717.0                      | 101.19                                | 7.09                    | 101.17    |
| Mistral-7B-Instruct-v0.3 | 10                 | 8.41                         | 764.2                      | 90.35                                 | 13.70                   | 557.80    |
| Mistral-7B-Instruct-v0.3 | 100                | 13.97                        | 693.23                     | 49.17                                 | 20.81                   | 3331.59   |

#### Medium machine

With a `a2-ultragpu-4g` (4x NVIDIA A100 40 GB - 340 GB vRAM) machine on GCP or equivalent:

| Model name                 | Number of requests | Average time per request (sec) | Average tokens in response | Average tokens per second per request | Total time for requests | Total TPS |
|----------------------------|--------------------|------------------------------|----------------------------|---------------------------------------|-------------------------|-----------|
| Mistral-7B-Instruct-v0.3   | 1                  | 3.80                         | 499.0                      | 131.25                                | 3.80                    | 131.23    |
| Mistral-7B-Instruct-v0.3   | 10                 | 6.00                         | 740.6                      | 122.85                                | 8.19                    | 904.22    |
| Mistral-7B-Instruct-v0.3   | 100                | 11.71                        | 695.71                     | 59.06                                 | 15.54                   | 4477.34   |
| Mixtral-8x7B-Instruct-v0.1 | 1                  | 6.50                         | 400.0                      | 61.55                                 | 6.50                    | 61.53     |
| Mixtral-8x7B-Instruct-v0.1 | 10                 | 16.58                        | 768.9                      | 40.33                                 | 32.56                   | 236.13    |
| Mixtral-8x7B-Instruct-v0.1 | 100                | 25.90                        | 767.38                     | 26.87                                 | 55.57                   | 1380.68   |

#### Large machine

With a `a2-ultragpu-8g` (8 x NVIDIA A100 80 GB - 1360 GB vRAM) machine on GCP or equivalent:

| Model name                  | Number of requests | Average time per request (sec) | Average tokens in response | Average tokens per second per request | Total time for requests (sec) | Total TPS |
|-----------------------------|--------------------|------------------------------|----------------------------|---------------------------------------|-----------------------------|-----------|
| Mistral-7B-Instruct-v0.3    | 1                  | 3.23                         | 479.0                      | 148.41                                | 3.22                        | 148.36    |
| Mistral-7B-Instruct-v0.3    | 10                 | 4.95                         | 678.3                      | 135.98                                | 6.85                        | 989.11    |
| Mistral-7B-Instruct-v0.3    | 100                | 10.14                        | 713.27                     | 69.63                                 | 13.96                       | 5108.75   |
| Mixtral-8x7B-Instruct-v0.1  | 1                  | 6.08                         | 709.0                      | 116.69                                | 6.07                        | 116.64    |
| Mixtral-8x7B-Instruct-v0.1  | 10                 | 9.95                         | 645.0                      | 63.68                                 | 13.40                       | 481.06    |
| Mixtral-8x7B-Instruct-v0.1  | 100                | 13.83                        | 585.01                     | 41.80                                 | 20.38                       | 2869.12   |
| Mixtral-8x22B-Instruct-v0.1 | 1                  | 14.39                        | 828.0                      | 57.56                                 | 14.38                       | 57.55     |
| Mixtral-8x22B-Instruct-v0.1 | 10                 | 20.57                        | 629.7                      | 30.24                                 | 28.02                       | 224.71    |
| Mixtral-8x22B-Instruct-v0.1 | 100                | 27.58                        | 592.49                     | 21.34                                 | 36.80                       | 1609.85   |
