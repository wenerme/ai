---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.together.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Changelog

**December 22, 2026**

## Post-training: multi-LoRA deployment for DeepSeek V4.1 Flash 1214

Low-rank adapters (LoRAs) trained on `deepseek-ai/DeepSeek-V4.1-Flash-1214` or its single-node variant `deepseek-ai/DeepSeek-V4.1-Flash-1214-8xb200` in [post-training](https://docs.together.ai/docs/post-training/overview.md) now register against `deepseek-ai/DeepSeek-V4.1-Flash-1214-MXFP4`. You can [attach them to a multi-LoRA deployment](https://docs.together.ai/docs/post-training/multi-lora-deployment.md) of that model and choose an adapter per request. These adapters can't deploy with `--merge`. Inference checkpoints saved before this change aren't in the model registry, so they can't be deployed.

See [Checkpoints and deployment](https://docs.together.ai/docs/post-training/supported-models.md#checkpoints-and-deployment) for details.

## Post-training: longer context on the DeepSeek V4.1 Flash single-node variants

The [single-node variants](https://docs.together.ai/docs/post-training/supported-models.md#single-node-variants) of DeepSeek V4.1 Flash now train on up to 131,072 tokens per sample, up from 114,688, and their generators handle up to 135,168 tokens, up from 118,784:

* `deepseek-ai/DeepSeek-V4.1-Flash-8xb200`
* `deepseek-ai/DeepSeek-V4.1-Flash-1017-8xb200`
* `deepseek-ai/DeepSeek-V4.1-Flash-1214-8xb200`

Each generator replica of these variants holds up to 24 full-length samples at once, down from 27. Shorter samples still run up to 128 at a time.

**December 21, 2026**

## Project-scoped billing usage

[`GET /v1/billing/usage`](https://docs.together.ai/reference/billing-usage) now returns only the usage attributed to the project of the API key you call it with.

If you call this endpoint with a project key for organization-wide reporting, switch to [`GET /v1/org/billing/usage`](https://docs.together.ai/reference/org-billing-usage) with an [organization API key](https://docs.together.ai/docs/administration/api-keys.md#organization-api-keys) or an organization admin's CLI session. It returns usage across all projects, plus charges that aren't attributed to a project, such as reservations, provisioned throughput, and model storage. See [Track costs](https://docs.together.ai/docs/administration/cost-tracking.md#pull-usage-with-the-api) for details.

**December 18, 2026**

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `reflection/Beam-1.0-501B-A23B`. Use `thinkingmachines/Inkling-2-Small` instead.

`reflection/Beam-1.0-501B-A23B` remains available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**December 18, 2026**

## Fine-tuning: LoRA jobs on most base models no longer build a merged model

On most base models, new fine-tuning jobs that train a [low-rank adapter (LoRA)](https://docs.together.ai/docs/fine-tuning/lora-vs-full.md) now produce only the adapter, without a merged model. The platform merges the adapter into the base model when you deploy the job on a dedicated endpoint. LoRA jobs that continue from an earlier checkpoint or start from a Hugging Face model still build a merged model.

For a job without a merged model, a download that omits `checkpoint` returns the adapter, and `checkpoint=merged` returns a 404 error. Together CLI 3.6.0 and earlier request the merged model by default, so upgrade the CLI or pass `--checkpoint-type adapter`. To get merged weights, download the adapter and merge it into the base model yourself.

See [Choose a checkpoint type](https://docs.together.ai/docs/fine-tuning/deployment.md#choose-a-checkpoint-type) for details.

**December 17, 2026**

## Post-training: DeepSeek V4.1 Flash 1214

`deepseek-ai/DeepSeek-V4.1-Flash-1214` is now available for [post-training](https://docs.together.ai/docs/post-training/overview.md). It trains low-rank adapters (LoRAs) with the same limits as DeepSeek V4.1 Flash 1017, under two model IDs:

* `deepseek-ai/DeepSeek-V4.1-Flash-1214`: trains on two B200 nodes, with a maximum context of 163,840 tokens.
* `deepseek-ai/DeepSeek-V4.1-Flash-1214-8xb200`: the [single-node variant](https://docs.together.ai/docs/post-training/supported-models.md#single-node-variants), which trains on one B200 node, with a maximum context of 114,688 tokens.

You can't deploy adapters trained on DeepSeek V4.1 Flash 1214 on Together AI yet. To serve them elsewhere, [download the weights](https://docs.together.ai/docs/post-training/checkpoints.md#download-the-weights).

DeepSeek V4.1 Flash 1214 makes more parallel tool calls than DeepSeek V4.1 Flash 1017. If your environment expects one tool call per turn, check that it handles several.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1214-fast`: a faster serving tier of `deepseek-ai/DeepSeek-V4.1-Flash-1214`. 1,000,000 context length, NVFP4 quantization, function calling, and structured outputs. Pricing: \$0.48 input / \$1.92 output / \$0.0096 cached input (per 1M tokens).

**December 16, 2026**

## Post-training: Qwen4 35B A3B

`Qwen/Qwen4-35B-A3B` is available for [post-training](https://docs.together.ai/docs/post-training/overview.md): low-rank adapter (LoRA) training on `B200-SXM`, 262,144-token training and generator contexts, rank up to 64, and up to three adapter sessions per resource. It trains and samples on text only. The [cookbook](https://docs.together.ai/docs/post-training/cookbook.md) renders it with `Qwen4Codec`, which accepts `thinking_effort` values of `low`, `high` (the default), and `xhigh`.

See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md) for details.

**December 15, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1214`: 1,000,000 context length, FP4 quantization, function calling, and structured outputs. Pricing: \$0.24 input / \$0.96 output / \$0.0048 cached input (per 1M tokens).

**December 14, 2026**

## Post-training: prefixed model resource and session IDs

New [post-training](https://docs.together.ai/docs/post-training/overview.md) model resource IDs start with `mr_`, and new training session IDs start with `ts_`, so you can tell the two apart. Each prefix is followed by 32 hexadecimal digits, as in `mr_3f2b8c1e7a4d4e599b0a6c1d2e3f4a5b`. Existing model resources and sessions keep their current IDs, which are universally unique identifiers (UUIDs). The API and CLI accept both forms. If your code checks that these IDs are UUIDs, update it to accept the prefixed form too.

**December 11, 2026**

## Organization billing usage API now generally available

`GET /v1/org/billing/usage` returns your organization's usage and cost line items by day or hour. It's available to every organization and replaces the beta `GET /v1/billing/usage`.

**What's new:**

* **Usage and fixed line items:** Each line item has a `type`. `usage` is metered spend, such as tokens or GPU-hours. `fixed` is a commitment charge, such as a reservation.
* **Prorated fixed spend:** Set `prorate_fixed_spend=true` to spread each fixed charge evenly across its billing period instead of showing it in full in the window it was billed in.
* **SDK support:** Call `client.organization.billing.list_usage()` in Python SDK 3.7.0 or later, or `client.organization.billing.listUsage()` in TypeScript SDK 1.4.0 or later.

**What changes for existing callers:**

* **New path:** Send requests to `/v1/org/billing/usage`. In the SDKs, switch from `client.organization.usage.costs.list()` to the new method.
* **Organization keys only:** Authenticate with an [organization API key](https://docs.together.ai/docs/api-keys-authentication.md#organization-api-keys) or an organization admin's CLI session. Project API keys get a 403.
* **No `organization_id` parameter:** The key identifies the organization.

See [Get organization billing usage](https://docs.together.ai/reference/org-billing-usage.md) for details.

## Together Python SDK and CLI 3.7.0

**What's new:**

* **Fine-tuning downloads from the model registry:** [`tg fine-tuning download`](https://docs.together.ai/reference/cli/finetune#download-model-weights) now downloads a checkpoint from the model registry as a directory of files, instead of as one `.tar.zst` archive. Without `--output-dir`, it names the directory after the checkpoint's model object ID. For a checkpoint without a registry copy, the command fails with `This checkpoint is not in the model registry.`
* **Config release channels:** [`tg models configs`](https://docs.together.ai/reference/cli/models#configs-list) shows each config revision's release channels in a new **Channels** column. The new `--channel` flag takes `stable`, the default, which lists the revisions that published deployment profiles pin.
* **Billing usage in the SDK:** `client.organization.billing.list_usage()` returns your organization's line items from the [billing usage API](https://docs.together.ai/reference/org-billing-usage.md) (`GET /v1/org/billing/usage`).

**December 10, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1017-spot`: 1,000,000 context length, NVFP4 quantization, function calling, and structured outputs. Pricing: \$0.20 input / \$0.80 output / \$0.004 cached input (per 1M tokens).

**December 9, 2026**

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `deepseek-ai/DeepSeek-V4-Pro-0813`. Use `deepseek-ai/DeepSeek-V4.1-Flash-1017` instead.
* `thinkingmachines/Inkling`. Use `thinkingmachines/Inkling-2-Small` instead.
* `openai/gpt-oss-120b`. Use `zai-org/GLM-5.3-Flash` instead.
* `together/Tev1-4B-experimental`. There's no direct replacement.

`deepseek-ai/DeepSeek-V4-Pro-0813`, `thinkingmachines/Inkling`, and `openai/gpt-oss-120b` remain available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**December 7, 2026**

## Fine-tuning: multi-LoRA deployment

You can now attach low-rank adapters (LoRAs) from fine-tuning jobs to a [multi-LoRA deployment](https://docs.together.ai/docs/fine-tuning/deployment.md#serve-several-adapters-on-one-deployment) and choose an adapter per request. The [supported base models](https://docs.together.ai/docs/fine-tuning/deployment.md#supported-base-models) table lists the models that qualify and the requirements each job must meet. Jobs created before November 26, 2026, don't qualify.

## Post-training: LoRA rank 64 and fewer GPUs for DeepSeek V4.1 Flash

The following changes apply to `deepseek-ai/DeepSeek-V4.1-Flash`, `deepseek-ai/DeepSeek-V4.1-Flash-1017`, and their single-node variants in [post-training](https://docs.together.ai/docs/post-training/overview.md):

* **Higher maximum rank:** Low-rank adapters (LoRAs) can now use a rank of up to 64, up from 32.
* **Fewer GPUs per resource:** Each generator replica now runs on 4 GPUs instead of 8. A resource with one generator replica uses 20 B200 GPUs instead of 24, or 12 instead of 16 on a single-node variant. The resource is billed for the lower GPU count.
* **Faster decoding, fewer long samples at once:** Each generator replica decodes faster but holds fewer full-length samples in memory at once. The limit is now 32 instead of 64 on the two-node models, and 45 instead of 64 on the single-node variants. Shorter samples still run up to 64 at a time, so only rollouts with many long concurrent samples can take longer.

See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md) for details.

**December 4, 2026**

## Post-training: single-node DeepSeek V4.1 Flash variants

DeepSeek V4.1 Flash and DeepSeek V4.1 Flash 1017 each have a new single-node variant in [post-training](https://docs.together.ai/docs/post-training/overview.md). The variants train low-rank adapters (LoRAs) on one B200 node instead of two, with a maximum context of 114,688 tokens:

* `deepseek-ai/DeepSeek-V4.1-Flash-8xb200` (DeepSeek V4.1 Flash).
* `deepseek-ai/DeepSeek-V4.1-Flash-1017-8xb200` (DeepSeek V4.1 Flash 1017).

See [Single-node variants](https://docs.together.ai/docs/post-training/supported-models.md#single-node-variants) for details.

## Messages API and Responses API support Kimi K3.1 Pro

The [Messages API](https://docs.together.ai/docs/inference/messages-api.md) and [Responses API](https://docs.together.ai/docs/inference/responses-api.md) now support `moonshotai/Kimi-K3.1-Pro` on serverless inference.

**December 2, 2026**

## Spend alerts for organizations and projects

[Spend alerts](https://docs.together.ai/docs/administration/spend-alerts.md) notify your admins by email when monthly spend reaches 50%, 85%, or 100% of an amount you set. Alerts never stop or slow your usage.

**What's new:**

* **Thresholds:** The 100% threshold is always on, 85% is on by default, and 50% is off by default.
* **Organization and project scope:** An organization alert tracks all spend in your organization. A project alert tracks only that project's spend.
* **Role-based management:** Organization admins manage the organization alert and every project alert. Project admins manage their own project's alert.

Organization and project budgets that stop usage are coming soon. See [Spend controls](https://docs.together.ai/docs/administration/spend-controls.md) for details.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `stepfun-ai/Step-5`: 1,048,576 context length, NVFP4 quantization, text and image input, and function calling. Pricing: \$1.00 input / \$2.70 output / \$0.10 cached input (per 1M tokens).

## Post-training: multi-LoRA deployment for Nemotron 3.5 Super VL

Low-rank adapters (LoRAs) trained on `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B` in [post-training](https://docs.together.ai/docs/post-training/overview.md) now register against `nvidia/NVIDIA-Nemotron-3.5-Super-VL-NVFP4`. You can [attach them to a multi-LoRA deployment](https://docs.together.ai/docs/post-training/multi-lora-deployment.md) of that model and choose an adapter per request. These adapters can't deploy with `--merge`.

See [Checkpoints and deployment](https://docs.together.ai/docs/post-training/supported-models.md#checkpoints-and-deployment) for details.

## Vision fine-tuning for Nemotron 3.5 Super VL

You can now fine-tune `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B` on image and text data.

See [Vision fine-tuning](https://docs.together.ai/docs/fine-tuning/vision.md) for details.

**December 1, 2026**

## Together Python SDK and CLI 3.6.0

**What's new:**

* **Leave an A/B test or shadow experiment without a rollout:** [`tg endpoints update`](https://docs.together.ai/reference/cli/endpoints#update) takes `--detach`, which removes a deployment from its A/B test or shadow experiment without starting a rollout. A removed A/B variant's percent goes to the control. The CLI deletes the test when the deployment is its control or the test would have fewer than two members left, and deletes a shadow experiment when no targets are left. See [Remove a variant](https://docs.together.ai/docs/dedicated-endpoints/ab-tests.md#remove-a-variant) for details.

## Multiple shadow deployments per console shadow test

The console's **New shadow test** form takes one or more **Shadow deployments**, so one shadow test can mirror an endpoint's traffic to several deployments. Every target uses the same sample rate and gets the same requests. The create and edit forms now name every target in their summary. See [Run a shadow experiment](https://docs.together.ai/docs/dedicated-endpoints/shadow-experiments.md) for details.

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `canopylabs/orpheus-3b-0.1-ft`. Use `hexgrad/Kokoro-82M` or `Qwen/Qwen3-TTS-12Hz-1.7B` instead.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**November 25, 2026**

## Together Python SDK and CLI 3.5.0

**What's new:**

* **Placement flags for A/B tests and shadows:** [`tg endpoints ab` and `tg endpoints shadow`](https://docs.together.ai/reference/cli/endpoints) accept the same placement flags as `tg endpoints deploy`. Pass `--placement` with a placement profile ID, or set inline placement with `--placement.regions` and `--placement.constraint`. You can't combine `--placement` with the inline `--placement.*` flags.

**November 24, 2026**

## Preemptible compute is generally available

[Preemptible compute](https://docs.together.ai/docs/preemptible-compute.md) is generally available for Kubernetes and Slurm GPU clusters. You can add preemptible nodes to a cluster with standard nodes, or create a preemptible-only cluster, which keeps its shared volumes when Together reclaims every node.

## Together Python SDK and CLI 3.4.0

**What's new:**

* **Deployment model names and traffic weights:** `client.beta.jig.deploy()` and `client.beta.jig.update()` take `model_name` and `traffic_weight`, so any number of deployments in a project can share one model and split its traffic. `model_name` sets the model a deployment handles traffic for, and defaults to the deployment's name. `traffic_weight` sets the deployment's share of that model's traffic, relative to the model's other deployments. The returned `Deployment` reports them as `api_model_name` and `traffic_weight`.
* **Video completion estimates:** When you create a video, the returned job can include `estimated_done_at`, a Unix timestamp in seconds for when the job is expected to finish. It's only an estimate, so keep polling the job for its status.

**Bug fixes:**

* **Stable Jig image digests:** A new Git commit no longer changes the digest of the image that [Jig](https://docs.together.ai/docs/deployments-jig.md) builds from its managed Dockerfile, so a deploy that changes only configuration no longer rolls your replicas. Your first deploy after you upgrade still rolls them once. Jig now runs `git describe --tags --exact-match` on your machine instead of inside the image build. Projects without `git` in `system_packages` always got `0.0.0-dev` as the image's version, and now get the tag at `HEAD` when it has one. [Sprocket](https://docs.together.ai/docs/deployments-sprocket.md) sends this version in the `X-Worker-Version` header, which rollout monitoring reads.

**November 23, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1017-fast`: a faster serving tier of `deepseek-ai/DeepSeek-V4.1-Flash-1017` with the same weights. 1,000,000 context length, FP8 quantization, function calling, and structured outputs. Pricing: \$0.60 input / \$2.40 output / \$0.012 cached input (per 1M tokens).

## Post-training: Nemotron 3.5 Lightning

`nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B` is available for [post-training](https://docs.together.ai/docs/post-training/overview.md): low-rank adapter (LoRA) training on `B200-SXM`, 262,144-token training and generator contexts, rank up to 64, and up to three adapter sessions per resource. The [cookbook](https://docs.together.ai/docs/post-training/cookbook.md) renders it with `Nemotron35LightningCodec`. Its chat template has no reasoning budget, so it doesn't accept `thinking_effort`.

See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md) for more details.

## Post-training: Nemotron 3.5 Super VL model ID

Nemotron 3.5 Super VL's [post-training](https://docs.together.ai/docs/post-training/overview.md) ID is now `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B`, without the `-BF16` suffix. The API no longer accepts `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16`, so update the `base_model` you pass when you create a resource. The model still trains on the same BF16 weights.

**November 19, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `tencent/Hy4`: 1,048,576 context length, NVFP4 quantization, text and image input, reasoning, function calling, and structured outputs. Pricing: \$0.834 input / \$2.501 output / \$0.042 cached input (per 1M tokens).

**November 18, 2026**

## Together Python SDK and CLI 3.3.0

**What's new:**

* **Tinker 0.39.0 compatibility:** The [Tinker-compatible client](https://docs.together.ai/docs/post-training/migrate-from-tinker.md) now builds on `tinker` 0.39.0, which the `tinker` extra installs. It follows Tinker 0.39's call styles, so inside a running event loop you can `await` the same calls you make in synchronous code. `ServiceClient` now works as a context manager that closes every training client it created. `forward_backward` now returns per-datum log-probabilities by default, as Tinker does.
* **Deployment placement in Jig:** The `[tool.jig.deploy]` section of your [Jig config](https://docs.together.ai/reference/cli/jig.md) accepts two placement settings. `placement_group` puts every deployment that shares its value on one cluster, and `regions` limits a deployment to clusters in the regions you list. `tg beta jig status` shows both when they're set.

**November 17, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen4-Max`: 1,000,000 context length, text and image input, reasoning, function calling, and structured outputs. Pricing: \$1.425 input / \$4.275 output / \$0.07125 cached input (per 1M tokens).

## New models available for fine-tuning

You can now fine-tune the following models:

* `nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B`
* `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B`

Both models support [function-calling](https://docs.together.ai/docs/fine-tuning/function-calling.md) and [reasoning](https://docs.together.ai/docs/fine-tuning/reasoning.md) fine-tuning.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

## Together Python SDK and CLI 3.2.1

**What's new:**

* **Forced cleanup of model resources:** A `ModelResourcesClient` handle that created its resource now [stops it](https://docs.together.ai/docs/post-training/model-resources.md#create-a-resource) with `force=True` when its context manager exits, which also stops every session still attached. The cleanup after a failed `create` forces the stop too, and raises the stop's error if the stop fails.
* **`stop` returns sooner:** `ModelResourcesClient.stop` now returns as soon as the API accepts the [stop](https://docs.together.ai/docs/post-training/model-resources.md#stop-a-resource), which is when billing ends. It no longer waits for the resource to finish stopping.
* **Evaluations removed from the CLI:** Following the Evaluations shutdown, `tg evals` commands fail with `Service discontinued`, and [`tg files upload`](https://docs.together.ai/reference/cli/files#upload) no longer accepts `--purpose eval`. The `client.evals` methods are marked as deprecated.

**November 16, 2026**

## HIPAA-eligible deployments for dedicated model inference

[Dedicated model inference](https://docs.together.ai/docs/dedicated-endpoints/overview.md) now supports HIPAA-eligible deployments. These deployments run only on HIPAA-eligible clusters, and Together applies zero data retention to every request they serve.

HIPAA-eligible deployments are available only to organizations that have a signed Business Associate Agreement (BAA) with Together AI. To create a HIPAA-eligible deployment, pass `--placement.hipaa` to `tg endpoints deploy` or turn on **HIPAA enabled** in the console.

See [Create a HIPAA-eligible deployment](https://docs.together.ai/docs/dedicated-endpoints/manage.md#create-a-hipaa-eligible-deployment) for details.

## Together Python SDK and CLI 3.2.0

**What's new:**

* **Rollout capacity budgets:** [`tg endpoints rollout`](https://docs.together.ai/reference/cli/endpoints#rollout) takes two flags that set a rollout's [capacity budgets](https://docs.together.ai/docs/dedicated-endpoints/rollouts.md#set-capacity-budgets). `--max-surge` caps how many replicas each canary step adds to the target. `--max-unavailable` lets a rollout start from a `DEGRADED` source, or shut down source replicas to make room for the target.
* **Config revision lookup:** [`tg models configs get`](https://docs.together.ai/reference/cli/models#configs-get) returns a config revision by its ID (`cr_...`).
* **New shared volumes in scripted cluster creates:** [`tg clusters create`](https://docs.together.ai/reference/cli/clusters#create-a-cluster) takes `--shared-volume-name` and `--shared-volume-size-tib`, which create a shared volume with the cluster. Before this release, a `--non-interactive` create could only attach an existing volume.
* **Attached model resources keep running:** An [attached `ModelResourcesClient` handle](https://docs.together.ai/docs/post-training/model-resources#attach-to-an-existing-resource) used as a context manager now detaches on exit and leaves the resource running. Before this release, it stopped the resource.

## Default expiry for Jig secrets

New [Jig secrets](https://docs.together.ai/docs/deployments-jig.md#secrets) now expire after 14 days unless you set a shorter lifetime with `--ttl`. Before a secret expires, the project's admins and the secret's creator get a daily email reminder. An expired secret is deleted, so new replicas can't read it. Existing replicas keep the value until they terminate. To renew a secret, set a new value or set it again with `--ttl`.

**November 13, 2026**

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `Qwen/Qwen3-TTS-12Hz-1.7B` (text-to-speech). This model was previously listed as `Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice`.
* `thinkingmachines/Inkling-2-Small`.

## Post-training: Nemotron 3.5 Super VL

`nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16` is available for [post-training](https://docs.together.ai/docs/post-training/overview.md): low-rank adapter (LoRA) training on `B200-SXM`, 163,840-token training and generator contexts, rank up to 32, and up to three adapter sessions per resource.

> [!NOTE]
>
> The [cookbook](https://docs.together.ai/docs/post-training/cookbook.md) has no codec for it yet, so this model is currently SDK-only. Deployment support is coming soon.

See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md) for more details.

## Post-training: sampling-only model resources

A [post-training](https://docs.together.ai/docs/post-training/overview.md) model resource can now run generators with no trainer. To sample a saved inference checkpoint without training it further, set `num_trainer_replicas=0`. You're billed only for the generator GPUs.

See [Sampling-only resources](https://docs.together.ai/docs/post-training/model-resources.md#sampling-only-resources).

**November 12, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `thinkingmachines/Inkling-2-Small`: 1,048,576 context length, NVFP4 quantization, text and image input, function calling, and structured outputs. Pricing: \$0.30 input / \$1.00 output / \$0.03 cached input (per 1M tokens).
* `Qwen/Qwen3-TTS-12Hz-1.7B`: text-to-speech with nine preset voices in 10 languages. Pricing: \$20.00 per 1M characters.

## Evaluations retired

Evaluations have been shut down and are no longer available. This covers the evaluations API, the `client.evals` methods in the Python and TypeScript SDKs, the `tg evals` CLI commands, and the **Evaluations** page in the console. For questions, [contact support](https://portal.usepylon.com/together-ai/forms/support-request).

**November 11, 2026**

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `nvidia/nemotron-3-asr-streaming-0.6b` (speech-to-text).
* `nvidia/nemotron-3.5-asr-streaming-0.6b` (speech-to-text).

**November 10, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `elorian-labs/glimpse-1.0`: 262,144 context length, FP8 quantization, function calling, and structured outputs. Pricing: \$0.60 input / \$3.00 output / \$0.06 cached input (per 1M tokens).

## New provisioned throughput models

The following models are now available on [provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md):

* `moonshotai/Kimi-K3.1-Pro`.

## Rate metrics for dedicated endpoints

The [metrics endpoint](https://docs.together.ai/docs/dedicated-endpoints/monitoring.md#prometheus-compatible-metrics-endpoint) for dedicated endpoints now exports request, token, and latency metrics ending in `_rate5m`. They're precomputed per-second rates over the last five minutes, so you can chart them without `rate()`. They don't report false spikes when a replica restarts, scales down, or goes idle.

The counters and histograms they replace are deprecated, and Together AI plans to remove them. See [Deprecated metrics](https://docs.together.ai/docs/dedicated-endpoints/monitoring.md#deprecated-metrics) for replacements and query migration.

**November 7, 2026**

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `ricursive-ai/Ripple-65B-Preview`.

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `MiniMaxAI/MiniMax-M3`. Use `MiniMaxAI/MiniMax-M3.1-Flash` instead.

`MiniMaxAI/MiniMax-M3` remains available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**November 6, 2026**

## Source validation for remote model uploads

Remote uploads of [custom models](https://docs.together.ai/docs/dedicated-endpoints/custom-models.md#upload-from-hugging-face-or-cloud-storage) and [adapters](https://docs.together.ai/docs/dedicated-endpoints/adapter.md#upload-from-hugging-face-or-cloud-storage) now reject unsupported sources, such as `s3://` paths and `http://` URLs, before the upload starts. The source must be a Hugging Face repo ID or URL, or a presigned `https://` URL on Amazon S3, Google Cloud Storage, or Cloudflare R2. To import from an `s3://` path, pass a presigned URL for the object instead.

**November 5, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `moonshotai/Kimi-K3.1-Pro`: 1,048,576 context length, NVFP4 quantization, text and image input, function calling, and structured outputs. Pricing: \$2.00 input / \$10.00 output / \$0.20 cached input (per 1M tokens).
* `ricursive-ai/Ripple-65B-Preview`: 131,072 context length, NVFP4 quantization, function calling, and structured outputs. Pricing: \$0.20 input / \$0.60 output / \$0.02 cached input (per 1M tokens).

## Messages API and Responses API support more models

The [Messages API](https://docs.together.ai/docs/inference/messages-api.md) and [Responses API](https://docs.together.ai/docs/inference/responses-api.md) now support more models:

* **Serverless inference:** `zai-org/GLM-5.3-Flash` and `deepseek-ai/DeepSeek-V4.1-Flash-1017`.
* **Dedicated model inference:** `zai-org/GLM-5.3` and `deepseek-ai/DeepSeek-V4.1-Flash-1017`.

**November 4, 2026**

## Hosted Grafana dashboard for dedicated endpoints

Every project with an active dedicated endpoint deployment now gets a Grafana dashboard that Together AI hosts and maintains. Select **Open Grafana** on the **Endpoints** page or on an endpoint's page to see request rates, error ratios, latency by layer of the request path, token throughput, and KV cache utilization. Anyone who can view the project can open it, as a viewer.

To customize the dashboard or alert on it, [run your own Grafana](https://docs.together.ai/docs/dedicated-endpoints/grafana.md). See [Grafana dashboard](https://docs.together.ai/docs/dedicated-endpoints/monitoring.md#grafana-dashboard).

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `MiniMaxAI/speech-2-8-turbo` (MiniMax Speech 2.8 Turbo).

## Post-training: Kimi K3.1 Pro

`moonshotai/Kimi-K3.1-Pro` is available for [post-training](https://docs.together.ai/docs/post-training/overview.md): LoRA training on `B200-SXM`, a 163,840-token training context, a 167,936-token generator context, rank up to 32, and up to three adapter sessions per resource. You can't deploy its adapters on dedicated model inference yet. See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md).

**November 3, 2026**

## Messages API and Responses API

Together AI now supports the Anthropic [Messages API](https://docs.together.ai/docs/inference/messages-api.md) at `POST /v1/messages` and the OpenAI [Responses API](https://docs.together.ai/docs/inference/responses-api.md) at `POST /v1/responses`. To run an app built on either API on Together, change its API key, base URL, and model. Both APIs support `zai-org/GLM-5.3` and `zai-org/GLM-5.2` on serverless inference, and `zai-org/GLM-5.3-Flash` and `zai-org/GLM-5.2` on dedicated model inference.

## Together Python SDK and CLI 3.1.0

Together Python SDK 3.1.0 and Together CLI 3.1.0 are now available.

> [!WARNING]
>
> `tg beta jig deploy` no longer stores your API key as a `TOGETHER_API_KEY` secret on new deployments. Existing deployments keep the secret they already have.
>
> Sprocket 0.1.8 and later authenticate with the deployment's service token instead. Before you deploy with CLI 3.1.0, raise the `sprocket` pin in your image to 0.1.8 or later. If your own code reads `TOGETHER_API_KEY`, [set it as a secret](https://docs.together.ai/reference/cli/jig.md#jig-secrets-set).

**What's new:**

* **Deploy after `tg login`:** `tg beta jig deploy` now works with a `tg login` session, so you don't need an API key to [deploy a container](https://docs.together.ai/docs/containers-quickstart.md).
* **Expiring secrets:** `client.beta.jig.secrets.create` and `update` take `ttl_seconds`, which sets how long a secret lives before it's deleted, from one to 14 days. Secrets return their deletion time as `expires_at`. To set an expiry from the CLI, pass `--ttl` to [`tg beta jig secrets set`](https://docs.together.ai/reference/cli/jig#jig-secrets-set).
* **`--debug` replaces `TOGETHER_DEBUG`:** `tg beta jig` no longer reads the `TOGETHER_DEBUG` environment variable. For debug output, pass `--debug`.
* **Idle timeout in the SDK:** `ModelResourcesClient.create` takes `inactive_timeout`, the number of seconds a resource stays `READY` without activity before it stops. To keep a resource from [stopping for inactivity](https://docs.together.ai/docs/post-training/model-resources.md#idle-timeout) while you aren't running operations, call `extend_expiry`.
* **`ready_timeout` replaces `timeout`:** `ModelResourcesClient.create` now takes `ready_timeout`, which caps how long it [waits for the resource](https://docs.together.ai/docs/post-training/model-resources.md#create-a-resource) to become `READY`. `timeout` still works but shows a `FutureWarning`.
* **GB200 GPU clusters:** `client.clusters.create` and [`tg clusters create`](https://docs.together.ai/reference/cli/clusters#create-a-cluster) accept `GB200_SXM` as a GPU type.
* **Applied credit in the SDK:** Line items from `client.organization.usage.costs.list()` now include a typed `applied_credit` object.

## New provisioned throughput models

The following models are now available on [provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1017`.
* `MiniMaxAI/MiniMax-M3.1-Flash`.

## Post-training: FP4 preparation for MiniMax M3.1 Flash

You can now deploy a MiniMax M3.1 Flash adapter on dedicated model inference by first [preparing it for FP4 inference](https://docs.together.ai/docs/post-training/prepare-for-fp4-inference.md). The base model already ships in its serving format, so the job only merges the adapter, which takes about 1 hour.

## Post-training: MiniMax M3 retired

`MiniMaxAI/MiniMax-M3` is no longer available for new [post-training](https://docs.together.ai/docs/post-training/overview.md) model resources. Use `MiniMaxAI/MiniMax-M3.1-Flash` instead. Existing MiniMax M3 model resources keep running, and their checkpoints stay available for download. See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md).

**November 2, 2026**

## Post-training: GLM-5.3 Flash

`zai-org/GLM-5.3-Flash` is available for [post-training](https://docs.together.ai/docs/post-training/overview.md): LoRA training on `B200-SXM`, a 159,744-token training context, a 163,840-token generator context, rank up to 32, and up to five adapter sessions per resource. The [cookbook](https://docs.together.ai/docs/post-training/cookbook.md) renders its prompts with the GLM codec.

To deploy a GLM-5.3 Flash adapter on dedicated model inference, first [prepare it for FP4 inference](https://docs.together.ai/docs/post-training/prepare-for-fp4-inference.md).

## Post-training: full-weight sessions start fresh

Each new session on a full-weight [post-training](https://docs.together.ai/docs/post-training/overview.md) model resource now starts from the base weights or the checkpoint it resumes, not from an earlier session's weights.

See [Training mode](https://docs.together.ai/docs/post-training/model-resources.md#training-mode).

**October 30, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `openai/whisper-large-v3` (speech-to-text). Pricing: \$0.0015 per audio minute.
* `Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice` (text-to-speech).

## Rollout eligibility in the console

When an endpoint has no eligible source and target pair, the console disables **New rollout** and explains why each deployment can't fill the role. While a rollout waits for replicas before its next traffic shift, the progress card shows whether it's waiting on the source, the target, or both.

See [Rollouts](https://docs.together.ai/docs/dedicated-endpoints/rollouts.md).

## Model deprecations

The following models are deprecated and will be removed from serverless on November 4, 2026:

* `Qwen/Qwen3.8-2.4T-A95B`. Recommended replacement: `Qwen/Qwen3.7-Max`.

This model isn't available through on-demand dedicated endpoints. See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**October 28, 2026**

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `MiniMaxAI/MiniMax-M3.1-Flash`.

**October 26, 2026**

## Region patterns for deployment placement

Inline placement on dedicated model inference deployments now accepts region prefix patterns, such as `us-*` or `us-east-*`, alongside exact region names. A pattern covers every matching region, including regions added later.

See [Choose where a deployment runs](https://docs.together.ai/docs/dedicated-endpoints/manage.md#choose-where-a-deployment-runs).

## Model deprecations

The following models are deprecated and will be removed from serverless on November 6, 2026:

* `MiniMaxAI/MiniMax-M3`. Recommended replacement: `MiniMaxAI/MiniMax-M3.1-Flash`.
* `thinkingmachines/Inkling`. Recommended replacement: `meta-models/Muse-Spark-Open-816B-A42B`.

Both models remain available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**October 23, 2026**

## New post-training models

The following models are now available for [post-training](https://docs.together.ai/docs/post-training/supported-models.md):

* `MiniMaxAI/MiniMax-M3.1-Flash`: 262,144 context length, low-rank adapter (LoRA) training on `B200-SXM` GPUs.

**October 22, 2026**

## Together SDK and CLI 3.0

Together Python SDK 3.0, TypeScript SDK 1.0, and Together CLI 3.0 are now available.

> [!WARNING]
>
> 3.0 is a major release with breaking changes. The `beta` paths for dedicated model inference and GPU clusters no longer work, the SDK base URL drops `/v1`, and `whoami` returns a new response shape. Read [SDK v3 migration](https://docs.together.ai/docs/sdk-v3-migration-guide.md) before you upgrade.

**What's new:**

* **Dedicated model inference and GPU clusters out of `beta`:** Manage [dedicated model inference](https://docs.together.ai/docs/dedicated-endpoints/overview.md) and [GPU clusters](https://docs.together.ai/docs/gpu-clusters-overview.md) with `client.endpoints`, `client.models`, and `client.clusters`, or with `tg endpoints`, `tg models`, and `tg clusters` in the CLI.
* **Faster chat completions:** The SDKs send chat completions directly to the inference host, `https://api-inference.together.ai`, by default.
* **Identity for any credential:** [`client.whoami()`](https://docs.together.ai/reference/whoami) returns a typed identity for project API keys and user sessions, including sessions that aren't scoped to a project.
* **Billing usage in the SDK:** `client.organization.usage.costs.list()` returns your organization's cost line items by day or hour from the [billing usage API](https://docs.together.ai/reference/billing-usage.md), which is in beta and enabled per organization.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `MiniMaxAI/MiniMax-M3.1-Flash`: 1,048,576 context length, NVFP4 quantization, function calling, and structured outputs. Pricing: \$0.15 input / \$0.60 output / \$0.015 cached input (per 1M tokens).

## Applied credit types in billing usage

Billing usage line items now include an `applied_credit` object. Its `type` identifies the kind of credit that covers the usage: `CREDIT` (free credit), `PREPAID` (credit purchased in advance), or `POSTPAID` (credit under a paid commitment). Line items for usage that no credit covers omit the object.

Usage covered by different credits now appears as separate line items.

See [Get billing usage](https://docs.together.ai/reference/billing-usage.md).

## Rollouts from scaling deployments

A [rollout](https://docs.together.ai/docs/dedicated-endpoints/rollouts.md#requirements) can now use a source or target deployment that's still `SCALING`. The source needs at least one ready replica. If either deployment doesn't have enough ready replicas for the first traffic shift within 30 minutes, the rollout pauses with `UNDER_SERVED`.

After a rollout completes, the target's autoscaling policy now takes over from the cutover replica count, so a rollout started at peak load no longer keeps its peak replica count. Preview warns with `LANDING_MIN_ABOVE_CUTOVER`, which replaces `FINAL_BELOW_SOURCE_MIN`, when the target will scale back up to the source's min replicas.

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `meta-llama/Llama-3.3-70B-Instruct-Turbo`. Use `meta-models/Muse-Glimmer-30B` instead.
* `deepseek-ai/DeepSeek-V4-Flash-0731`. Use `deepseek-ai/DeepSeek-V4.1-Flash-1017` instead.

Both models remain available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). For Llama 3.3 70B, deploy `meta-llama/Llama-3.3-70B-Instruct`. See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**October 19, 2026**

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `moonshotai/Kimi-K3`.

## Longer post-training context for Kimi K3

`moonshotai/Kimi-K3` on [post-training](https://docs.together.ai/docs/post-training/overview.md) now supports a 163,840-token training context (up from 65,536) and a 167,936-token generator context (up from 69,632). See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md).

**October 18, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1017`: 1,000,000 context length, FP8 quantization, function calling, and structured outputs. Pricing: \$0.30 input / \$1.20 output / \$0.006 cached input (per 1M tokens).

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash-1017`.

**October 17, 2026**

## Post-training: Muse Spark Open

`meta-models/Muse-Spark-Open-816B-A42B` is available for [post-training](https://docs.together.ai/docs/post-training/overview.md): LoRA training on `B200-SXM`, a 159,744-token training context, a 163,840-token generator context, rank up to 32, and one adapter session per resource. See [Supported models](https://docs.together.ai/docs/post-training/supported-models.md).

**October 16, 2026**

## Geo-specific inference

You can now keep inference processing in the United States for a subset of serverless models, without provisioning your own GPUs. Set your client's base URL to `https://us-api.together.ai/v1` and use the same API key and model IDs.

US-only inference costs 1.25× standard serverless rates (a 25% premium) for input, cached input, and output tokens.

See [Geo-specific inference](https://docs.together.ai/docs/serverless/geo-specific-inference.md) for the current model list.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `reflection/Beam-1.0-501B-A23B`: 1,048,576 context length, NVFP4 quantization, function calling, and structured outputs. Pricing: \$0.40 input / \$1.20 output / \$0.04 cached input (per 1M tokens).

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `reflection/Beam-1.0-501B-A23B`.

## New field names for FP4 preparation

FP4 preparation requests now identify the adapter with `model_object_id` and `model_revision_id`. The job still accepts only LoRA adapters, not full-weight models.

The `adapter_object_id` and `adapter_revision_id` names are deprecated but still accepted. A request can use either pair, but not both. A job's `params` list the adapter under both pairs of names, with the same values.

See [Prepare for FP4 inference](https://docs.together.ai/docs/post-training/prepare-for-fp4-inference.md#find-the-adapter-id) for details.

## Batch jobs are single-model

Each batch job now runs against one model. Every line in the input file must name the same model in `body.model`, and a file that mixes models fails during `VALIDATING` instead of running. To run the same prompts through several models, submit one input file and one batch job per model.

See [Batch processing overview](https://docs.together.ai/docs/inference/batch/overview.md) for details.

**October 15, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `meta-models/Muse-Spark-Open-816B-A42B`: 1,048,576 context length, NVFP4 quantization, function calling, and structured outputs. Pricing: \$1.25 input / \$4.25 output / \$0.15 cached input (per 1M tokens).
* `nvidia/NVIDIA-Nemotron-3.5-Super-VL`: 262,144 context length, NVFP4 quantization, image input, function calling, and structured outputs. Pricing: \$0.15 input / \$0.50 output / \$0.02 cached input (per 1M tokens).

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `nvidia/NVIDIA-Nemotron-3.5-Super-VL`.

**October 14, 2026**

## Pricing update

The following models have updated pricing. All usage is now billed at the new rates (per 1M tokens):

* `moonshotai/Kimi-K3`: \$2.70 → \$3.00 (input), \$13.50 → \$15.00 (output).

See [Serverless models](serverless/models.md) for the full pricing catalog.

**October 13, 2026**

## Post-training

Post-training lets you write your own training loop and run it against Together AI GPUs. Your code builds each batch and chooses the loss function and learning rate, while the GPUs you provision run the forward and backward passes, optimizer steps, and sampling. It bills per GPU-minute.

Write a loop with the Python SDK (`together.post_training`, version 2.41.0 or later), or start from a recipe in the [post-training cookbook](https://docs.together.ai/docs/post-training/cookbook.md).

**What's included:**

* **Three training methods:** [Supervised fine-tuning (SFT)](https://docs.together.ai/docs/post-training/sft.md), [direct preference optimization (DPO)](https://docs.together.ai/docs/post-training/dpo.md), and [reinforcement learning with group relative policy optimization (GRPO)](https://docs.together.ai/docs/post-training/grpo.md). Each method trains a low-rank adapter (LoRA) or the full model weights.
* **[Custom loss functions](https://docs.together.ai/docs/post-training/custom-loss-functions.md):** Train with any objective you compute in PyTorch from the model's log-probabilities.
* **[Multi-turn environments](https://docs.together.ai/docs/post-training/multi-turn-environments.md):** Train tool-use agents with GRPO over whole episodes.
* **[Several adapters on one base model](https://docs.together.ai/docs/post-training/multi-lora.md):** Attach several LoRA sessions to one model resource, so a hyperparameter sweep costs one base model's GPU time.
* **[Multi-LoRA deployment](https://docs.together.ai/docs/post-training/multi-lora-deployment.md):** Attach trained adapters to one dedicated deployment of their base model, then name an adapter in each request to compare them.
* **[Prepare for FP4 inference](https://docs.together.ai/docs/post-training/prepare-for-fp4-inference.md):** Merge a LoRA adapter into GLM-5.3 or Kimi-K3 and quantize the result to FP4 for dedicated model inference.
* **[Tinker compatibility](https://docs.together.ai/docs/post-training/migrate-from-tinker.md):** Run a Tinker training script on post-training by changing its import line and, if needed, its base model.
* **[CLI commands](https://docs.together.ai/reference/cli/training.md):** Together CLI 2.41.0 adds `tg training` to list model resources, sessions, and checkpoints and to run FP4 preparation jobs. `tg beta endpoints deploy` adds `--attach-adapter` and `--merge` for deploying a trained adapter.

See [Post-training](https://docs.together.ai/docs/post-training/overview.md) for details.

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `nvidia/parakeet-tdt-0.6b-v3` (speech-to-text).
* `openai/whisper-large-v3` (speech-to-text).

## Unified `together-ai` agent skill

A single `together-ai` skill now replaces the per-product Together AI [agent skills](https://docs.together.ai/docs/agent-skills.md). It covers every product area, plus Together Link setup. The skill loads the guide for a product area only when a task needs it, so installing it doesn't fill your agent's context.

If you installed any of the earlier skills (`together-chat-completions`, `together-images`, and so on), delete them after you install `together-ai`, so your agent doesn't load outdated guidance alongside the new skill.

## Lower maximum batch size for Qwen 27B full fine-tuning

The maximum batch size for full fine-tuning of `Qwen/Qwen3.8-27B`, `Qwen/Qwen3.6-27B`, and `Qwen/Qwen3.5-27B` is now 4, down from 16 for SFT and 8 for DPO.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md#full-fine-tuning) for each model's limits.

**October 12, 2026**

## Browser login for the Together CLI

Together CLI 2.41.0 adds `tg login`, which logs you in through your browser instead of with an API key. If you don't have a Together AI account yet, you can create one during login.

The release also adds:

* `tg switch`, which changes the project the CLI works in.
* `tg projects ls`, which lists the projects your current credentials can access.
* `tg logout`, which removes your stored credentials.

For CI/CD and scripts, the CLI still accepts an API key.

See [Login](https://docs.together.ai/reference/cli/auth.md).

**October 7, 2026**

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `thinkingmachines/Inkling`.

**October 6, 2026**

## Pricing update

The following models have updated pricing. All usage is now billed at the new rates (per 1M tokens):

* `Qwen/Qwen3.7-Max`: \$1.50 → \$2.50 (input), \$4.50 → \$7.50 (output).
* `Qwen/Qwen3.8-Flash`: \$0.09 → \$0.15 (input), \$0.282 → \$0.47 (output).

See [Serverless models](serverless/models.md) for the full pricing catalog.

**October 5, 2026**

## Preemptible compute for Slurm clusters

[Preemptible compute](https://docs.together.ai/docs/preemptible-compute.md) is now in public preview for Slurm GPU clusters as well as Kubernetes. Add `--requeue` to a job so Slurm resubmits it if its node is reclaimed. Reclaimed nodes drain for up to five minutes before removal, and jobs can check `SLURM_RESTART_COUNT` to resume from their latest checkpoint.

## Together Link model lineup

[Together Link](https://docs.together.ai/docs/togetherlink.md) now offers `Qwen/Qwen3.8-2.4T-A95B` and no longer offers `zai-org/GLM-5.3-Flash`. In Claude Code, the Sonnet tier now runs `deepseek-ai/DeepSeek-V4.1-Flash`. Run `togetherlink models` to see the live model list with per-token pricing.

## Higher minimum for the first credit purchase

An organization's first credit purchase now has a \$15 minimum, up from \$5. Later purchases keep the \$5 minimum.

See [Buy credits](https://docs.together.ai/docs/administration/credits.md#buy-credits).

**October 2, 2026**

## New provisioned throughput models

The following models are now available on [provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md):

* `zai-org/GLM-5.3`.
* `zai-org/GLM-5.3-Flash`.
* `deepseek-ai/DeepSeek-V4.1-Flash`.

## Dynamic rate limits for serverless retired

Serverless no longer applies dynamic rate limits that scale with your recent traffic. Most users will no longer encounter rate limits, though requests can still be limited during periods of high demand. If you get a `429 Too Many Requests` response, reduce your request rate and spread out bursts. If you get a `503 Service Unavailable` response, wait briefly before retrying. Retry both with exponential backoff.

See [Rate limits](serverless/rate-limits.md).

**October 1, 2026**

## Together Link beta

Together Link runs six coding agents on models hosted by Together AI: Claude Code, Codex, OpenCode, and Pi Code in the terminal, plus Claude Desktop (including Cowork) and ChatGPT Desktop. Install it with one command, launch your agent through it, and your normal agent configuration stays untouched. It's now in beta on macOS and Linux.

```bash theme={null}
# Install Together Link
curl -fsSL https://link.together.ai/install | bash

# Open the interactive launcher
togetherlink

# Or launch an agent directly, pinned to one model
togetherlink --main moonshotai/Kimi-K3 claude
```

**What's included:**

* **Six agents:** Launch Claude Code (`tclaude`), Codex (`tcodex`), OpenCode (`topencode`), or Pi Code (`tpi`) in your terminal, or switch Claude Desktop and ChatGPT Desktop to a reversible Together Link profile. OpenCode requires OpenCode 2, and Pi Code requires version 0.80.8 or newer.
* **Auto router:** Sessions default to the `auto` model, which picks a Together AI model for each request. In Claude Code and Claude Desktop sessions with an Anthropic API key, it sends the most difficult requests to Claude Opus.
* **Models:** `moonshotai/Kimi-K3`, `zai-org/GLM-5.3`, `zai-org/GLM-5.3-Flash`, and `deepseek-ai/DeepSeek-V4.1-Flash`, all with 1M context, billed at standard serverless rates. Pin one with `--main`, or switch with your agent's `/model` command.
* **Cost tracking:** A session receipt on exit, an estimated spend in Claude Code's status line, and `togetherlink usage` for spend across sessions.
* **Image generation:** Claude Code, Claude Desktop, and ChatGPT Desktop sessions include a skill that generates and edits images with Together AI image models.
* **Headless mode:** Each agent's own non-interactive flags pass through, so scripts can drive `tclaude -p`, `tcodex exec`, `topencode run`, and `tpi -p`.

See [Together Link](https://docs.together.ai/docs/togetherlink.md) for details.

## Code sandbox SDK and CLI

The new `together-sandbox` SDK runs commands and code in isolated runtime environments built from Docker-image snapshots. It ships as a Python SDK, a TypeScript SDK, and a standalone CLI, and is available to organizations on an allowlist ([contact us](https://www.together.ai/contact) to request access).

**What's changed from the [legacy SDK](https://docs.together.ai/docs/together-code-sandbox-legacy.md) (`@codesandbox/sdk`):**

* **Together-native authentication:** Clients authenticate with your Together API key (`TOGETHER_API_KEY`) instead of a CodeSandbox API token.
* **Python support:** The legacy SDK was TypeScript-only. The new SDK is published on both PyPI and npm, and the CLI installs as a self-contained binary.
* **Docker-defined environments:** Sandboxes boot from snapshots built from a Docker image or Dockerfile by Together's remote image builder, replacing templates built with the CodeSandbox CLI. No local Docker is required.
* **Snapshot-based persistence:** Sandboxes are ephemeral by default and termination is permanent. To maintain state, snapshot the filesystem on termination and start a new sandbox from it. This replaces the legacy hibernate and resume model.

See [Code sandbox](https://docs.together.ai/docs/together-code-sandbox.md) for the new workflow.

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `hexgrad/Kokoro-82M` (text-to-speech).
* `Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice` (text-to-speech).

## Pricing update

The following prices have changed. All usage is now billed at the new rates.

Serverless models (per 1M tokens):

* `moonshotai/Kimi-K3`: \$3.00 → \$2.70 (input), \$15.00 → \$13.50 (output).

Dedicated endpoint hardware (per hour):

* H100 80GB (`1xnvidia-h100-80gb`): \$3.99 → \$5.49.

See [Serverless models](serverless/models.md) and [Dedicated endpoint pricing](dedicated-endpoints/pricing.md) for the full catalogs.

**September 29, 2026**

## Higher LoRA rank limit for fine-tuning

You can now train low-rank adapters (LoRA) with a rank of up to 128 for the majority of models, up from 64. The default rank for these models stays at 64, so set `lora_r` to use a higher one.

The [model limits](https://docs.together.ai/reference/get-fine-tunes-models-limits.md) response has a new `lora_training.default_rank` field next to `lora_training.max_rank`. Run [`tg fine-tuning model-limits <model>`](https://docs.together.ai/reference/cli/finetune#model-limits) to see both values for a model.

Version 2.36.0 of the Together CLI and Python SDK uses the default rank when you don't set `lora_r`. Earlier versions, including the 1.x SDK, use the model's maximum rank instead, which is now 128 on these models. Upgrade to 2.36.0 or set `lora_r` yourself, especially if you [continue training](https://docs.together.ai/docs/fine-tuning/lora-vs-full.md#continue-training-from-a-checkpoint) from a rank-64 adapter, where the rank has to match.

In the console, the rank field now starts at the model's default rank (64 on most models) instead of 8.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for each model's default and maximum rank.

## Longer fine-tuning context for Qwen 27B models

`Qwen/Qwen3.8-27B`, `Qwen/Qwen3.6-27B`, and `Qwen/Qwen3.5-27B` now support a 131,072-token context for SFT (up from 32,768) and 65,536 for DPO (up from 16,384), for both LoRA and full fine-tuning. Batch size limits have also changed: LoRA jobs on these models run at a batch size of 2, down from 16, and the maximum DPO batch size for full fine-tuning drops from 16 to 8.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for each model's limits.

## Batch API files are now retained for 7 days

The input file you upload for a batch job, along with the output and error files the job produces, are now retained for 7 days. After that the files are no longer accessible, so download your results before the window closes. Reusing an uploaded input file across batch jobs also works only within that window.

See [Batch inference](https://docs.together.ai/docs/inference/batch/overview.md#data-retention).

**September 24, 2026**

## Deploy a fine-tuned model by its registry name

Since Together CLI version `2.24.0`, `tg beta endpoints deploy` accepts a completed fine-tuning job's `model_object_name`, the qualified `<project_slug>/<model_name>` registry name, in place of its `model_object_id`. The CLI resolves the name to the same model, so you can deploy straight from the name shown in the [fine-tuning jobs dashboard](https://api.together.ai/jobs). The SDK and API take `model_object_id`.

See [Deploy a fine-tuned model](https://docs.together.ai/docs/fine-tuning/deployment.md).

**September 23, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `together/Tev1-4B-experimental`: 32,768 context length. Pricing: \$0.042 input / free output (per 1M tokens).

## Bulk API key revocation

You can now revoke up to 100 project API keys at once from the project's API keys settings. A **Last used** column shows how recently each key was used, and the confirmation dialog warns you if a key was used in the past 24 hours.

See [Revoke keys](https://docs.together.ai/docs/administration/api-keys.md#revoke-keys).

**September 22, 2026**

## Pricing update

The following models have lower pricing, effective September 22, 2026. All usage from that date forward is billed at the new rates (per 1M tokens):

* `Qwen/Qwen3.7-Max`: \$2.50 → \$1.50 (input), \$7.50 → \$4.50 (output).
* `Qwen/Qwen3.8-Flash`: \$0.15 → \$0.09 (input), \$0.47 → \$0.282 (output).

See [Serverless models](serverless/models.md) for the full pricing catalog.

**September 16, 2026**

## Automatic idle shutdown for dedicated deployments

Deployments can now stop themselves when they go unused. Set an inactivity timeout with `--inactive-timeout` (the `inactiveTimeout` field in the management API), and if the deployment serves no inference requests for that many minutes, it scales to zero replicas, releasing its hardware and stopping billing.

See [Automatic idle shutdown](https://docs.together.ai/docs/dedicated-endpoints/scaling.md#automatic-idle-shutdown).

**September 15, 2026**

## Rollouts for dedicated model inference

[Rollouts](https://docs.together.ai/docs/dedicated-endpoints/rollouts.md) shift live traffic from one deployment to another under the same endpoint, without changing the endpoint URL. Pick a canary, blue-green, or rolling strategy to determine how traffic moves, and optionally gate a canary rollout on [live metrics](https://docs.together.ai/docs/dedicated-endpoints/rollout-metric-gates.md) so it pauses automatically if the new deployment regresses.

Start a rollout with the `tg beta endpoints rollout` CLI command or from the endpoint's **Rollouts** tab in the console, then pause, resume, promote, or cancel it at any point while it runs.

## Together CLI v2.34.0

Version 2.34.0 of the Together CLI and Python SDK carries the rollouts release above (the SDK surface is `client.beta.endpoints.rollouts`) and also adds:

* `tg files check` now rejects Parquet files larger than the maximum supported file size instead of passing them through format validation.

See the [CLI reference](https://docs.together.ai/reference/cli/getting-started.md).

## Legacy API keys can no longer be regenerated

To replace a legacy API key, create a project-scoped key, move your applications to it, then revoke the legacy key.

See [Replace a legacy key](https://docs.together.ai/docs/administration/api-keys.md#replace-a-legacy-key).

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `openai/gpt-oss-20b`. Recommended replacement: `Qwen/Qwen3.5-9B`. Supported by on-demand dedicated endpoints.
* `google/gemma-4-31B-it`. Recommended replacement: `zai-org/GLM-5.3-Flash`. Supported by on-demand dedicated endpoints.
* `thinkingmachines/Inkling-Small`. Recommended replacement: `zai-org/GLM-5.3-Flash`. Supported by on-demand dedicated endpoints.
* `intfloat/multilingual-e5-large-instruct`. Not available as an on-demand dedicated endpoint.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration guidance.

**September 14, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `MiniMaxAI/MiniMax-H3`: Pricing: \$0.1391/sec at 2k.

**September 11, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4.1-Flash`: 1,000,000 context length, FP8 quantization, function calling, and structured outputs. Pricing: \$0.30 input / \$1.20 output / \$0.006 cached input (per 1M tokens).

## Pricing update

Fine-tuning is now priced per model instead of by parameter-count tier, and many models cost less. Each model has its own per-token rates for supervised (SFT) and preference (DPO) training, with separate rates for LoRA and full fine-tuning.

See [Fine-tuning pricing](https://docs.together.ai/docs/fine-tuning/pricing.md).

## Expert LoRA removed from FP4-served MoE models

LoRA fine-tuning jobs can no longer target the expert layers (`w_up`, `w_gate`, `w_down`) of mixture-of-experts models served in FP4, MXFP4, or NVFP4, including `deepseek-ai/DeepSeek-V3.1`. These models support attention-only LoRA, and creating a job that lists an expert module returns a validation error.

See [Target MoE expert layers](https://docs.together.ai/docs/fine-tuning/lora-vs-full.md#target-moe-expert-layers).

## Model deprecations

The following models have been deprecated and are no longer available for [fine-tuning](https://docs.together.ai/docs/fine-tuning/supported-models.md):

* `nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16`.
* `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16`.
* `Qwen/Qwen3.5-35B-A3B-Base`. Recommended replacement: `Qwen/Qwen3.5-35B-A3B`.

**September 10, 2026**

## Preemptible compute for GPU clusters

Preemptible compute is now in public preview for Kubernetes GPU clusters. Alongside standard nodes, you can set a preemptible GPU target, and Together provisions toward it as spare capacity becomes available, at a flat discounted rate relative to on-demand.

**What's new:**

* **Preemptible GPU targets:** Set `num_preemptible_gpus` at cluster create or update from the console, CLI, or API. Together automatically provisions replacements toward the target after nodes are reclaimed.
* **Five-minute drain window:** Reclaimed nodes are cordoned and emit a `TogetherPreemptionNotified` Kubernetes event, and pods receive SIGTERM with up to 300 seconds of grace to checkpoint and exit.
* **Sub-hourly billing:** Usage is metered every one to two minutes, so you pay only for the time a node is live.

See [Preemptible compute](https://docs.together.ai/docs/preemptible-compute.md) for the preemption contract, scheduling guidance, and checkpoint examples.

## Together CLI v2.33.2

Version 2.33.2 of the Together CLI improves error reporting and upload feedback:

* Endpoint, fine-tuning, and model commands now print the API's error message when a request fails, rather than a generic failure notice. The same goes for a missing API key or command argument.
* `tg evals create` and `tg batches submit` now show a progress bar while uploading files, matching `tg files upload`.
* `tg fine-tuning list-events` no longer fails on jobs with more than 20 events.
* The `--scale-to-zero-window` flag has been removed from `tg beta endpoints deploy` and `tg beta endpoints update`.

See the [CLI reference](https://docs.together.ai/reference/cli/getting-started.md).

**September 8, 2026**

## New models available for fine-tuning

You can now fine-tune the following models:

* `zai-org/GLM-5.3`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

**September 1, 2026**

## Model deprecations

The following models are deprecated and will be removed from serverless on September 14, 2026:

* `openai/gpt-oss-20b`. Recommended replacement: `Qwen/Qwen3.5-9B`.
* `google/gemma-4-31B-it`. Recommended replacement: `zai-org/GLM-5.3-Flash`.
* `thinkingmachines/Inkling-Small`. Recommended replacement: `zai-org/GLM-5.3-Flash`.
* `intfloat/multilingual-e5-large-instruct`.

All except `intfloat/multilingual-e5-large-instruct` remain available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**August 31, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen3.8-Flash`: 1,000,000 context length. Pricing: \$0.15 input / \$0.47 output (per 1M tokens).

**August 29, 2026**

## `active_sessions` autoscaling metric for TTS

Dedicated endpoint autoscaling now accepts `active_sessions`, which targets concurrent open client WebSocket sessions per replica on a TTS deployment (`AVERAGE_VALUE` only). The default `inflight_requests` metric also covers TTS handlers, so HTTP TTS traffic can keep scaling without a policy change.

See [Configure autoscaling](https://docs.together.ai/docs/dedicated-endpoints/scaling.md#scaling-metrics).

**August 28, 2026**

## Start now option for scheduled capacity clusters

When you create a scheduled capacity cluster in the [console](https://api.together.ai/clusters), you can check **Start now** to provision it immediately instead of picking a future start date. **Start now** is available only when the selected capacity pool window includes today's date. You still choose an end date within the pool window.

See [Schedule a cluster](https://docs.together.ai/docs/gpu-clusters-management.md#schedule-a-cluster).

## GPU capacity request dialog

In the [console](https://api.together.ai/clusters) create-cluster form, select **Need a different configuration?** to open the **Notify when available** dialog. The dialog now asks for the GPU type, number of GPUs, region, optional storage size, and start date, plus an end date for reserved or scheduled capacity. It also shows an estimated cost.

See [Request capacity](https://docs.together.ai/docs/gpu-clusters-management.md#request-capacity).

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `zai-org/GLM-5.3`: 1,000,000 context length, FP4 quantization, function calling and structured outputs. Pricing: \$1.40 input / \$4.40 output / \$0.26 cached input (per 1M tokens).

**August 27, 2026**

## Together Storage Accelerator for GPU clusters

Together Storage Accelerator (TSA) is now available as a free add-on for GPU clusters. TSA is a distributed read-through cache on your cluster's GPU nodes: each object is fetched from the origin once per cluster and served from local NVMe after that, with no application changes required.

**What's new:**

* **S3-compatible read-through cache:** Point `AWS_ENDPOINT_URL` at the in-cluster endpoint `http://tsa.tsa.svc.cluster.local:18080` and prefix object paths with the backend name to cache reads from AWS S3, Cloudflare R2, and any S3-compatible store. Configure up to three backends per cluster. TSA signs origin requests with the credentials you configure.
* **Hugging Face Hub mirror:** Add a Hugging Face token to the add-on and set `HF_ENDPOINT` to the same endpoint. `huggingface_hub` and `transformers` work unmodified, with cache keys pinned to the resolved commit so moved branches and tags never serve stale files.
* **Prefetch:** Warm the cache for an object across every node before a job starts with `POST /prefetch/<backend>/<bucket>/<key>`.
* **Monitoring:** `/health` and Prometheus `/metrics` on the same endpoint.

In preview deployments, warm reads measured up to 12x faster than the origin, at up to 3.4 GB/s per node.

See [Together Storage Accelerator](https://docs.together.ai/docs/storage-accelerator.md) for setup and usage.

**August 27, 2026**

## Billing usage API (beta)

`GET /billing/usage` returns organization-wide usage and cost line items, filterable by month. The endpoint is in beta and enabled per organization.

See [Get billing usage](https://docs.together.ai/reference/billing-usage.md).

## File upload progress in the CLI and Python SDK

`tg files upload` and `tg files check` now show a progress bar in interactive terminals. The Python SDK accepts an optional `progress_callback` on `client.files.upload()` that receives upload progress events.

See the [files CLI reference](https://docs.together.ai/reference/cli/files.md) and [Data preparation](https://docs.together.ai/docs/fine-tuning/data-preparation.md).

## Slurm cluster kubeconfig for project members

Project members can now download the cluster kubeconfig for Slurm clusters from the cluster details page, matching Kubernetes cluster behavior.

See [Download cluster kubeconfig](https://docs.together.ai/docs/gpu-clusters-management.md#download-cluster-kubeconfig).

## Legacy API key regeneration

Legacy API keys can now be regenerated by any admin or editor of the default project. Legacy keys appear in the project's API keys table with a **Deprecated** badge.

See [Replace a legacy key](https://docs.together.ai/docs/administration/api-keys.md#replace-a-legacy-key).

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `nvidia/Nemotron-3-ultra-550b-a55b`.
* `pearl-ai/gemma-4-31b-it`.
* `deepseek-ai/DeepSeek-V4-Pro`. Use `deepseek-ai/DeepSeek-V4-Pro-0813` instead.
* `moonshotai/Kimi-K2.7-Code`.

`deepseek-ai/DeepSeek-V4-Pro` and `moonshotai/Kimi-K2.7-Code` remain available through on-demand [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints.md). See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**August 26, 2026**

## Batch jobs in the CLI

The Together CLI now includes a `tg batches` command group for [batch inference](https://docs.together.ai/docs/inference/batch/overview.md):

* `tg batches submit` uploads a local JSONL file (or takes an existing file ID) and creates a job against `chat.completions`, `audio.transcriptions`, or `audio.translations`.
* `tg batches list`, `retrieve`, and `cancel` manage the job lifecycle, with `ls` and `get` as aliases.
* `tg batches download` streams results to stdout, or writes the output and error files to disk with `--output`.

See the [batches CLI reference](https://docs.together.ai/reference/cli/batches.md).

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `zai-org/GLM-5.3-Flash`: 1,000,000 context length, FP8 quantization, function calling and structured outputs. Pricing: \$0.15 input / \$0.50 output / \$0.03 cached input (per 1M tokens).

**August 25, 2026**

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `google/gemma-3n-E4B-it`.
* `meta-llama/Llama-Guard-4-12B`.

These models are not supported by on-demand dedicated endpoints. See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

## New models available for fine-tuning

You can now fine-tune the following models:

* `Qwen/Qwen3.8-27B`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

## Longer context for GLM-5.2

`zai-org/GLM-5.2` on [serverless](serverless/models.md) now accepts a 1,000,000-token context length, up from 512,000. Pricing is unchanged.

See the [GLM-5.2 quickstart](https://docs.together.ai/docs/glm-5.2-quickstart.md).

**August 24, 2026**

## Quick reprovision for pending GPU cluster nodes

You can now run **Quick reprovision** as a [manual node repair](https://docs.together.ai/docs/node-repair.md#manual-node-repair) on nodes that are still in the **Pending** or **Scheduling** phase. The other repair actions stay disabled for nodes in those phases. Nodes with an unset or **Unknown** phase still don't offer a **Repair** action.

See [Start a manual repair](https://docs.together.ai/docs/node-repair.md#start-a-manual-repair).

## Fine-tuning quality improvements

Training quality has improved for fine-tuning on the following models:

* `Qwen/Qwen3.5-0.8B`.
* `Qwen/Qwen3.5-2B`.
* `Qwen/Qwen3.5-4B`.
* `Qwen/Qwen3.5-9B`.
* `Qwen/Qwen3.5-27B`.
* `Qwen/Qwen3.5-35B-A3B`.
* `Qwen/Qwen3.5-35B-A3B-Base`.
* `Qwen/Qwen3.5-122B-A10B`.
* `Qwen/Qwen3.5-397B-A17B`.
* `Qwen/Qwen3.6-27B`.
* `Qwen/Qwen3.6-35B-A3B`.
* `nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16`.
* `nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16`.

Other models are unchanged. No actions or setting changes are required to get the improvement. To pick it up on a model you've already tuned, start a new job with the same data and settings. A job you run after this release will not reproduce the loss curve of an earlier run on the same data and settings.

**August 21, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `deepcogito/cogito-v2-1-671b`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**August 20, 2026**

## Fully automatic confirmation policy for node auto repair

[Auto node repair](https://docs.together.ai/docs/node-repair.md#auto-node-repair) can now close the loop end to end. Under the new **Fully automatic** confirmation policy, health checks detect the fault, the system generates a repair recommendation, and auto repair executes it without waiting for approval. Clusters continue to use **Approve before repair** by default.

**What's new:**

* **Confirmation policy toggle:** Choose between **Approve before repair** and **Fully automatic** under **Auto-remediation policy** on the **Repairs** tab.
* **Per-fault scoping:** Under **Fully automatic**, use **Repair actions** to check which fault groups (**Migrate to new host**, **Reprovision**, **VM reboot**) run unattended. Destructive repairs can stay gated on approval while transient ones clear on their own.
* **Job interruption controls:** **Wait for idle**, **Grace period**, **Maximum wait**, and **Do not interrupt running jobs** let the wait policy protect in-flight training and inference work in place of a review step.
* **Audit trail:** Automatically approved repairs record **Auto-Approved** in the repair's **Reviewed by** field, alongside the alert evidence that triggered them.

See [Confirmation policy](https://docs.together.ai/docs/node-repair.md#confirmation-policy) for details.

## Dedicated endpoint create form uses deployment profiles

The console create-endpoint and new-deployment forms always show **Deployment profiles** choice cards. Separate **Quantization**, **Hardware**, LoRA, and speculative-decoding controls are removed. Each card pins hardware, quantization, and decoding options from the profile's certified config. Project and organization models list every certified config with known hardware. Supported catalog models still require a profile-certified or org-runtime-certified config.

See [Manage endpoints and deployments](https://docs.together.ai/docs/dedicated-endpoints/manage.md#create-an-endpoint) and the [quickstart](https://docs.together.ai/docs/dedicated-endpoints/quickstart.md).

**August 19, 2026**

## ACH bank transfers generally available

ACH bank transfers are now available to all customers, not just those with an enterprise contract. Link a U.S. bank account with instant verification from your [billing settings](https://api.together.ai/settings/organization/~current/billing), set it as your default payment method, and purchase credits directly from your bank account. Credits are deposited after the ACH payment clears (usually 1–3 business days). Auto-recharge still requires a card as the default payment method.

See [Add a US bank account (ACH)](https://docs.together.ai/docs/administration/payment-methods.md#add-a-us-bank-account-ach).

## GPU cluster size picker follows live capacity

When you create or edit a GPU cluster in the [console](https://api.together.ai/clusters), the GPU size picker lists every full-node multiple of 8 GPUs, up to the capacity currently available for that GPU type and region. It no longer stops at a fixed ceiling of 1,024 GPUs.

See [Scale a cluster](https://docs.together.ai/docs/gpu-clusters-management.md#scale-a-cluster).

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `black-forest-labs/FLUX.1-schnell`.
* `Qwen/Qwen2.5-7B`.
* `moonshotai/Kimi-K2.6`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**August 18, 2026**

## Hybrid scheduled capacity clusters

When you create a scheduled capacity cluster that starts now, you can mix capacity pool GPUs with prepaid reserved GPUs from outside the pool. The cluster details page shows how the cluster's GPUs split between the two.

* **Console:** Set the pool GPU count under **Select Capacity Pool GPU Count**. To add reserved GPUs, turn on **Add compute outside your capacity pool** and set **Reserved GPUs**.
* **API and CLI:** Pass `num_capacity_pool_gpus` and `num_reserved_gpus` so they sum to `num_gpus`.

See [Capacity types](https://docs.together.ai/docs/gpu-clusters-overview.md#capacity-types), the [quickstart](https://docs.together.ai/docs/gpu-clusters-quickstart.md), and [Create a hybrid scheduled capacity cluster](https://docs.together.ai/docs/gpu-clusters-management.md#create-a-hybrid-scheduled-capacity-cluster).

## Unknown fields rejected on dedicated endpoints API

The [dedicated model inference](https://docs.together.ai/docs/dedicated-endpoints/overview.md) management API now rejects unknown JSON request-body fields and unknown query parameters with HTTP `400`. The response names the field (for example `unknown field "inactive_timeout"`) instead of silently ignoring it. Remove retired or misspelled keys from clients that still send them.

See [Troubleshooting](https://docs.together.ai/docs/dedicated-endpoints/manage.md#troubleshooting) and [Error codes](https://docs.together.ai/docs/error-codes.md).

**August 17, 2026**

## Project visibility

Projects now support three visibility levels. An **open** project lets any organization member discover and join it. A **closed** project is discoverable, but joining requires an admin to grant access. A **private** project is visible only to existing collaborators and organization admins. Choose a level when you create a project, or change it at any time from [**Project Settings**](https://api.together.ai/settings/projects/~current).

See [Projects](https://docs.together.ai/docs/administration/concepts.md#projects).

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4-Pro-0813`: 1,048,576 context length, NVFP4 quantization. Pricing: \$1.32 input / \$3.96 output / \$0.13 cached input (per 1M tokens).

## Multi-project resource scoping

Multi-project is now enabled for every organization. Clusters, fine-tuned models, endpoints, evaluations, files, and API keys are fully scoped to projects. The early-access limitations on project isolation no longer apply.

See [Manage projects](https://docs.together.ai/docs/administration/projects.md).

**August 13, 2026**

## New models available for fine-tuning

You can now fine-tune the following models:

* `zai-org/GLM-5.2`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

## Fine-tuning model limits in the CLI

`tg fine-tuning model-limits` (alias `tg ft model-limits`) queries [`GET /fine-tunes/models/limits`](https://docs.together.ai/reference/get-fine-tunes-models-limits) for a base model's capability flags and hyperparameter bounds. Use `--json` for the full response body.

See [Model limits](https://docs.together.ai/reference/cli/finetune.md#model-limits).

## Tokenized dataset download in fine-tune events

When a fine-tuning job finishes uploading its tokenized dataset archive, the `tokenized_dataset_upload_complete` event message includes the CLI command to download it (`tg ft download-tokenized-dataset <JOB_ID>`). The message appears in the console **Events** tab and in [`GET /fine-tunes/{id}/events`](https://docs.together.ai/reference/get-fine-tunes-id-events).

See [Download the tokenized dataset](https://docs.together.ai/docs/fine-tuning/monitoring.md#download-the-tokenized-dataset).

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `deepseek-ai/DeepSeek-V4-Flash-0731`.

## Endpoint events in the CLI

`tg beta endpoints events` lists a [dedicated endpoint's](https://docs.together.ai/docs/dedicated-endpoints/overview.md) audit and lifecycle events from the terminal: replica scaling, traffic shifts, status changes, and pauses across every deployment under the endpoint.

See [Monitoring endpoint events](https://docs.together.ai/docs/dedicated-endpoints/monitoring.md#events) and the [`tg beta endpoints events` CLI command](https://docs.together.ai/reference/cli/endpoints#events).

## Fine-tuning limits and tokenized datasets in the CLI

Two new fine-tuning commands are available:

* `tg ft model-limits <model>` prints a model's fine-tuning constraints, including sequence-length, batch-size, and LoRA rank limits.
* `tg ft download-tokenized-dataset <ft_id>` downloads the tokenized dataset a job trained on, so you can audit exactly what the model saw.

See the [fine-tuning CLI reference](https://docs.together.ai/reference/cli/finetune.md).

**August 12, 2026**

## Leave a project from the console

Project collaborators can now leave a project themselves, from their own row in [**Settings > Project > Collaborators**](https://api.together.ai/settings/projects/~current/collaborators) or from the Projects list in [**Organization Settings**](https://api.together.ai/settings/organization/~current). Organization members cannot leave the organization's default project, and the last project admin must promote another collaborator before leaving.

See [Leave a project](https://docs.together.ai/docs/administration/projects.md#leave-a-project).

## Dedicated API keys for Vercel projects

Connecting a Vercel project from [Integrations settings](https://api.together.ai/settings/integrations) now creates a dedicated API key for each linked Vercel project, set as the `TOGETHER_API_KEY` environment variable in that Vercel project.

See [Connect Vercel](https://docs.together.ai/docs/administration/integrations.md#connect-vercel).

## Non-interactive cluster deletes in the Together CLI

`tg beta clusters delete` and `tg beta clusters storage delete` no longer hang waiting for confirmation when run in scripts or CI. Both commands now honor the global `--non-interactive` and `--json` flags. In interactive sessions, pass the new `--force` flag to skip the confirmation prompt.

See [Delete a cluster](https://docs.together.ai/reference/cli/clusters.md#delete-a-cluster) in the CLI reference.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen3.8-2.4T-A95B`: FP4 quantization. Pricing: \$2.50 input / \$6.25 output / \$0.50 cached input (per 1M tokens).

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-FP8`.

**August 11, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `meta-models/Muse-Glimmer-30B`: 131,072 context length, FP8 quantization. Pricing: \$0.35 input / \$1.50 output / \$0.04 cached input (per 1M tokens).
* `ByteDance/Seedance-2.5`: Pricing: \$0.115/sec at 480p.

## New models available for fine-tuning

You can now fine-tune the following models:

* `deepseek-ai/DeepSeek-V4-Flash-0731`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

**August 10, 2026**

## Tokenized dataset download in the fine-tuning console

Open a job on the [fine-tuning jobs dashboard](https://api.together.ai/fine-tuning). When the job has a tokenized dataset archive, the job details show a **Tokenized dataset** row with **Download**. Selecting **Download** opens a presigned archive URL in a new tab.

The same archive is available from the API and CLI. See [Download tokenized dataset](https://docs.together.ai/reference/cli/finetune.md#download-tokenized-dataset).

## Non-interactive fine-tune deletion in the CLI

`tg fine-tuning delete` now honors global non-interactive mode. `--non-interactive`, `--json`, and non-TTY sessions skip the confirmation prompt, so scripts and CI no longer need `--force` for unattended deletes.

See [Delete](https://docs.together.ai/reference/cli/finetune.md#delete).

**August 8, 2026**

## Longer context for GLM-5.2

`zai-org/GLM-5.2` on [serverless](serverless/models.md) now accepts a 512,000-token context length, up from 262,144. Pricing is unchanged.

See the [GLM-5.2 quickstart](https://docs.together.ai/docs/glm-5.2-quickstart.md).

**August 7, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Prism-ML/Ternary-Bonsai-27B`: 262,144 context length. Pricing: Free.
* `prunaai/p-image-ideogram`: Pricing: from \$0.00225 per image.
* `black-forest-labs/FLUX-3`: Pricing: \$0.17/sec at 720p.

## Expert LoRA for DeepSeek-V3.1

LoRA fine-tuning jobs on `deepseek-ai/DeepSeek-V3.1` can now target the MoE expert layers.

See [Target MoE expert layers](https://docs.together.ai/docs/fine-tuning/lora-vs-full.md#target-moe-expert-layers) for how to enable it.

## API key expiration at creation

When you create a project API key in the console, you can optionally set an expiration date. Select **Set an expiration date**, then choose **1 hour**, **1 day**, **7 days**, **30 days**, or a custom date.

See [Create a key](https://docs.together.ai/docs/administration/api-keys.md#create-a-key).

**August 6, 2026**

## Fine-tune tokenized dataset download

You can download the tokenized dataset archive generated for a fine-tuning job. Call [`GET /fine-tunes/{id}/download-tokenized-dataset`](https://docs.together.ai/reference/get-fine-tunes-id-download-tokenized-dataset) for a presigned URL, or use the CLI:

```bash theme={null}
tg fine-tuning download-tokenized-dataset [FT_ID] --output-dir ./tokenized
```

See [Download tokenized dataset](https://docs.together.ai/reference/cli/finetune.md#download-tokenized-dataset) for flags and output formats.

**August 3, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepseek-ai/DeepSeek-V4-Flash-0731`: 1,000,000 context length, FP4 quantization. Pricing: \$0.14 input / \$0.28 output / \$0.03 cached input (per 1M tokens).

## New models available for fine-tuning

You can now fine-tune the following models:

* `deepseek-ai/DeepSeek-V4-Flash`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

**July 31, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `thinkingmachines/Inkling-Small`: 524,288 context length. Pricing: \$0.50 input / \$1.20 output (per 1M tokens).

## Model upload progress in the console

While a remote model upload is pending or running, the [Models](https://api.together.ai/models) page shows an **Uploading** badge on the model under **My models** and floats it to the top of the list. Opening the model shows a live **Upload progress** event log until the job finishes.

See [Check upload status](https://docs.together.ai/docs/dedicated-endpoints/custom-models.md#check-upload-status).

**July 30, 2026**

## OIDC kubeconfig verify access updates

In the GPU clusters console, the **OIDC Kubeconfig** dialog **Verify access** step now includes a copyable cache-clear command. After a role or permissions change (new RBAC bindings or an IdP group change), clear the cached OIDC token so the next `kubectl` login picks up the new access.

On Together-managed OIDC clusters, the step also now suggests `kubectl get pods` instead of `kubectl get nodes`. Members on those clusters typically have namespace-scoped RBAC, so listing nodes returns `403 Forbidden` even when authentication works.

See [Set up OIDC authentication](https://docs.together.ai/docs/cluster-oidc.md#token-lifetime-and-refresh).

**July 29, 2026**

## Models page visibility filter

The [Models](https://api.together.ai/models) page now lists Internal-visibility models from every project in your organization under **My models**, not only from the selected project. A **Visibility** filter lets you show **Internal** models, **Private** models, or both.

See [Upload a fine-tuned model](https://docs.together.ai/docs/dedicated-endpoints/custom-models.md#create-the-model).

## Project scoping in the console

Fine-tuning, Files, and Evaluations are now available in the Projects UI. Create and manage fine-tuning jobs, uploaded files, and evaluations within a project from the console, not just with project-scoped API keys.

See [Manage projects](https://docs.together.ai/docs/administration/projects.md).

## Model deprecations

The following models have been deprecated and are no longer available for [fine-tuning](https://docs.together.ai/docs/fine-tuning/supported-models.md):

* `nvidia/NVIDIA-Nemotron-Nano-9B-v2`.
* `Qwen/Qwen3-Next-80B-A3B-Instruct`.
* `Qwen/Qwen3-Next-80B-A3B-Thinking`.
* `Qwen/Qwen3-0.6B`.
* `Qwen/Qwen3-0.6B-Base`.
* `Qwen/Qwen3-1.7B`.
* `Qwen/Qwen3-1.7B-Base`.
* `Qwen/Qwen3-4B`.
* `Qwen/Qwen3-4B-Base`.
* `Qwen/Qwen3-8B`.
* `Qwen/Qwen3-8B-Base`.
* `Qwen/Qwen3-14B`.
* `Qwen/Qwen3-14B-Base`.
* `Qwen/Qwen3-32B`.
* `Qwen/Qwen3-30B-A3B-Base`.
* `Qwen/Qwen3-30B-A3B`.
* `Qwen/Qwen3-30B-A3B-Instruct-2507`.
* `Qwen/Qwen3-235B-A22B`.
* `Qwen/Qwen3-235B-A22B-Instruct-2507`.
* `Qwen/Qwen3-Coder-30B-A3B-Instruct`.
* `Qwen/Qwen3-Coder-480B-A35B-Instruct`.
* `Qwen/Qwen3-VL-8B-Instruct`.
* `Qwen/Qwen3-VL-32B-Instruct`.
* `Qwen/Qwen3-VL-30B-A3B-Instruct`.
* `Qwen/Qwen3-VL-235B-A22B-Instruct`.
* `Qwen/Qwen2.5-72B-Instruct`.
* `Qwen/Qwen2.5-72B`.
* `Qwen/Qwen2.5-32B-Instruct`.
* `Qwen/Qwen2.5-32B`.
* `Qwen/Qwen2.5-14B-Instruct`.
* `Qwen/Qwen2.5-14B`.
* `Qwen/Qwen2.5-7B-Instruct`.
* `Qwen/Qwen2.5-7B`.
* `Qwen/Qwen2.5-3B-Instruct`.
* `Qwen/Qwen2.5-3B`.
* `Qwen/Qwen2.5-1.5B-Instruct`.
* `Qwen/Qwen2.5-1.5B`.
* `Qwen/Qwen2-72B-Instruct`.
* `Qwen/Qwen2-72B`.
* `Qwen/Qwen2-7B-Instruct`.
* `Qwen/Qwen2-7B`.
* `Qwen/Qwen2-1.5B-Instruct`.
* `Qwen/Qwen2-1.5B`.
* `moonshotai/Kimi-K2.5`.
* `moonshotai/Kimi-K2-Thinking`.
* `moonshotai/Kimi-K2-Instruct-0905`.
* `moonshotai/Kimi-K2-Instruct`.
* `moonshotai/Kimi-K2-Base`.
* `zai-org/GLM-5`.
* `zai-org/GLM-4.7`.
* `zai-org/GLM-4.6`.
* `deepseek-ai/DeepSeek-R1-0528`.
* `deepseek-ai/DeepSeek-R1`.
* `deepseek-ai/DeepSeek-V3-0324`.
* `deepseek-ai/DeepSeek-V3`.
* `deepseek-ai/DeepSeek-V3.1-Base`.
* `deepseek-ai/DeepSeek-V3-Base`.
* `deepseek-ai/DeepSeek-R1-Distill-Llama-70B`.
* `deepseek-ai/DeepSeek-R1-Distill-Llama-70B-32k`.
* `deepseek-ai/DeepSeek-R1-Distill-Llama-70B-131k`.
* `deepseek-ai/DeepSeek-R1-Distill-Qwen-14B`.
* `deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B`.
* `meta-llama/Llama-4-Scout-17B-16E`.
* `meta-llama/Llama-4-Maverick-17B-128E`.
* `meta-llama/Llama-3.3-70B-32k-Instruct-Reference`.
* `meta-llama/Llama-3.3-70B-131k-Instruct-Reference`.
* `meta-llama/Llama-3.2-3B-Instruct`.
* `meta-llama/Llama-3.2-3B`.
* `meta-llama/Llama-3.2-1B-Instruct`.
* `meta-llama/Llama-3.2-1B`.
* `meta-llama/Meta-Llama-3.1-8B-131k-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-8B-Reference`.
* `meta-llama/Meta-Llama-3.1-8B-131k-Reference`.
* `meta-llama/Meta-Llama-3.1-70B-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-70B-32k-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-70B-131k-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-70B-Reference`.
* `meta-llama/Meta-Llama-3.1-70B-32k-Reference`.
* `meta-llama/Meta-Llama-3.1-70B-131k-Reference`.
* `meta-llama/Meta-Llama-3.1-405B-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-405B-Reference`.
* `meta-llama/Meta-Llama-3.1-405B-10k-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-405B-10k-Reference`.
* `meta-llama/Meta-Llama-3.1-405B-8k-Instruct-Reference`.
* `meta-llama/Meta-Llama-3.1-405B-8k-Reference`.
* `meta-llama/Meta-Llama-3-8B-Instruct`.
* `meta-llama/Meta-Llama-3-8B`.
* `meta-llama/Meta-Llama-3-70B-Instruct`.
* `google/gemma-3-270m`.
* `google/gemma-3-270m-it`.
* `google/gemma-3-1b-it`.
* `google/gemma-3-1b-pt`.
* `google/gemma-3-4b-it`.
* `google/gemma-3-4b-it-VLM`.
* `google/gemma-3-4b-pt`.
* `google/gemma-3-12b-it`.
* `google/gemma-3-12b-it-VLM`.
* `google/gemma-3-12b-pt`.
* `google/gemma-3-27b-it`.
* `google/gemma-3-27b-it-VLM`.
* `google/gemma-3-27b-pt`.
* `mistralai/Mixtral-8x7B-v0.1`.
* `mistralai/Mistral-7B-Instruct-v0.2`.
* `mistralai/Mistral-7B-v0.1`.
* `togethercomputer/llama-2-7b-chat`.

The following models have been deprecated and are no longer available on serverless:

* `Wan-AI/Wan2.2-I2V-A14B`.
* `Wan-AI/Wan2.2-T2V-A14B`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**July 28, 2026**

## A/B variant percent updates in the CLI

`tg beta endpoints update` now accepts `--ab-percent` to change a variant's traffic percentage in an existing A/B experiment. The flag takes percentage from or returns it to the control only. Other variants stay unchanged. The control must remain at least 1%, and `--percent` on `tg beta endpoints ab` is limited to 1–99.

See [Ramp the variant](https://docs.together.ai/docs/dedicated-endpoints/ab-tests.md#ramp-the-variant) and the [endpoints CLI reference](https://docs.together.ai/reference/cli/endpoints.md#update).

## Deploy replica bound inference

`tg beta endpoints deploy` now infers a missing replica bound: `--min-replicas` alone mirrors into the max (including `0` to create a deployment stopped), and `--max-replicas 0` alone lowers the min to `0`. On `tg beta endpoints update`, stopping a deployment still requires both `--min-replicas 0` and `--max-replicas 0`. Passing a single zero bound is an error.

See the [endpoints CLI reference](https://docs.together.ai/reference/cli/endpoints.md#deploy).

## CLI upgrade notices

The Together CLI now detects when a newer release is available and prints an upgrade notice at most once per day. Interactive sessions offer to run the upgrade in place, using the command that matches your install (`uv`, `pipx`, or `pip`). Set `TOGETHER_DISABLE_VERSION_CHECK=1` to turn the check off.

See [Get started](https://docs.together.ai/reference/cli/getting-started.md#upgrade-notices).

## Select dedicated endpoints in evaluations

In the [evaluations console](https://api.together.ai/evaluations), live [dedicated model inference](https://docs.together.ai/docs/dedicated-endpoints/overview.md) endpoints now appear under **My Endpoints** in the model picker. Legacy dedicated endpoints appear under **My Legacy Endpoints**. Only endpoints with at least one live deployment are listed.

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `MiniMaxAI/MiniMax-M2.7`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**July 27, 2026**

## GPU quota rejections return HTTP 429

Creating or updating a [dedicated endpoint](https://docs.together.ai/docs/dedicated-endpoints/manage.md) deployment that would exceed your project or organization GPU quota now returns HTTP `429` with a message that names the GPU type and the would-be usage against the limit. Platform-wide capacity checks return the same status and ask you to retry later.

See [Error codes](https://docs.together.ai/docs/error-codes.md) and [Troubleshooting](https://docs.together.ai/docs/dedicated-endpoints/manage.md#troubleshooting).

## CLI get by endpoint or deployment name

`tg beta endpoints get` now accepts endpoint and deployment names in addition to IDs (`ep_...`, `dep_...`). You can also pass the name or ID directly as `tg beta endpoints <name_or_id>`. If a bare deployment name matches more than one deployment, the CLI asks for a deployment ID or a fully qualified name.

See [Get](https://docs.together.ai/reference/cli/endpoints.md#get).

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `moonshotai/Kimi-K3`: 1,000,000 context length. Pricing: \$3.00 input / \$15.00 output / \$0.30 cached input (per 1M tokens). Supports function calling, structured outputs, and vision inputs.

See [Kimi K3 quickstart](https://docs.together.ai/docs/kimi-k3-quickstart.md) for details.

## New models available for fine-tuning

You can now fine-tune the following models:

* `Qwen/Qwen3.6-27B`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

**July 24, 2026**

## Python SDK realtime transcription

The Together Python SDK now includes `client.beta.realtime.transcription()` for streaming speech-to-text over WebSocket. Install with `pip install "together[realtime]"`. The session reconnects with audio replay on transient drops, exposes normalized events such as `TranscriptDelta` and `TranscriptCompleted`, and supports application-level failover across endpoints with `RealtimeConnectionError` (`code="no_healthy_workers"`) and `session.pending_audio()`.

See [Streaming transcription](https://docs.together.ai/docs/inference/transcription/streaming.md).

## Fine-tuning comparison metrics filtering

The [fine-tuning comparison view](https://api.together.ai/fine-tuning?view=comparison) now includes the same **Metrics filtering** control as the single-job Metrics tab. Adjust **Sampling rate** and **Step range**, then select **Apply** to re-fetch metrics for every selected job with matching filters.

See [View metrics in the dashboard](https://docs.together.ai/docs/fine-tuning/monitoring.md#view-metrics-in-the-dashboard).

## Cancel API key expiration

You can remove a scheduled expiration from a project API key in the console. Open the three-dot menu next to a key that has a future expiration date, select **Cancel expiration**, and confirm. The key stays active and no longer expires automatically.

See [Best practices](https://docs.together.ai/docs/administration/api-keys.md#best-practices).

**July 23, 2026**

## Dedicated containers OpenAI-compatible endpoints

[Dedicated container inference](https://docs.together.ai/docs/dedicated-container-inference.md) now supports HTTP server mode for synchronous, OpenAI-compatible endpoints. Run your worker without the `--queue` flag, wire an OpenAI route with Sprocket, and call it with the OpenAI SDK or plain HTTP, with no Together-specific request shapes.

See [Serve an OpenAI-compatible endpoint](https://docs.together.ai/docs/dedicated-containers-openai.md).

## Fine-tuning output object names

Fine-tune retrieve and list-checkpoints responses now include qualified Together model registry names alongside object IDs. On [`GET /fine-tunes/{id}`](https://docs.together.ai/reference/get-fine-tunes-id), use `model_object_name` and `adapter_object_name` (LoRA jobs) for the final artifacts in `<project_slug>/<model_name>` form. On [`GET /fine-tunes/{id}/checkpoints`](https://docs.together.ai/reference/get-fine-tunes-id-checkpoint), each entry adds `object_name` with the same naming pattern (including `-<step>` or `-adapter` suffixes). Names are resolved on retrieve only, not on list jobs. If the project slug cannot be resolved, the name field falls back to the object ID.

On a completed job in the [fine-tuning jobs dashboard](https://api.together.ai/jobs), **Output model** shows the same qualified `model_object_name` and links to the registry model page.

See [Model registry object IDs](https://docs.together.ai/docs/fine-tuning/deployment.md#model-registry-object-ids).

## Fine-tuning checkpoint CLI output

`tg fine-tuning list-checkpoints` now displays registry artifact IDs in the table output. The **Registry Artifact** column shows `object_id@object_revision_id`, and a copyable **Registry artifacts** block prints below the table.

See [List checkpoints](https://docs.together.ai/reference/cli/finetune.md#list-checkpoints).

## Fine-tuning preview CLI command

`tg fine-tuning preview` samples rows from an uploaded JSONL training file and shows how a base model tokenizes them before you start a job. The table output highlights masked tokens, trained spans, and truncation. Pass `--json` for the full response.

See [Preview](https://docs.together.ai/reference/cli/finetune.md#preview).

## Worker engine cache metrics

Dedicated endpoint Prometheus metrics now expose `worker_engine_kv_cache_utilization` and `worker_engine_cache_hit_rate` gauges. Use them to track KV-cache pressure and prefix-reuse efficiency on deployment workers.

See [Monitor endpoints and deployments](https://docs.together.ai/docs/dedicated-endpoints/monitoring.md).

**July 22, 2026**

## GPU cluster host power-cycle repairs

Node repair now includes a **Cycle** action, which cordons the bare-metal host and power-cycles it through its baseboard management controller (BMC). The repair preserves local scratch data, and the node keeps its host and node identity. Cycle is available only on supported hardware and for accounts where Together has enabled it.

* **Console:** Select **Cycle** in the repair dialog, or choose it as the override action when you approve a recommendation from the **Repairs** tab.
* **CLI:** Pass `--mode HOST_POWER_CYCLE` to `tg beta clusters remediations create`.
* **API and SDK:** Set `mode` to `REMEDIATION_MODE_HOST_POWER_CYCLE` when you create a remediation.

See [Node repair](https://docs.together.ai/docs/node-repair.md) and the [clusters CLI reference](https://docs.together.ai/reference/cli/clusters.md#create-a-node-remediation).

## Cluster remediation mode override

`tg beta clusters remediations approve` now accepts a `--mode` flag to override the recommended repair action when you approve a node remediation. Choose reboot, quick reprovision, migrate to new host, or remove without changing the recommendation in the console first.

See [Node repair](https://docs.together.ai/docs/node-repair.md#override-the-recommended-action) and the [clusters CLI reference](https://docs.together.ai/reference/cli/clusters.md).

**July 21, 2026**

## GPU cluster add-on CLI flags

`tg beta clusters create` and `tg beta clusters update` now expose flags for Headlamp and Slurm Web cluster add-ons.

* **Create:** Pass `--headlamp-addon` or `--slurm-web-addon` to enable an add-on at cluster creation.
* **Update:** Pass `--headlamp` / `--no-headlamp` or `--slurm-web` / `--no-slurm-web` to toggle add-ons on an existing cluster.

See the [clusters CLI reference](https://docs.together.ai/reference/cli/clusters.md).

## MoE expert-LoRA target modules

Fine-tuning jobs on supported mixture-of-experts models can now target expert feed-forward layers instead of attention projections. Set `lora_trainable_modules` to `w_up,w_gate,w_down` to train a compact shared-factor adapter across experts, useful when adapting domain knowledge rather than attention patterns.

See [Target MoE expert layers](https://docs.together.ai/docs/fine-tuning/lora-vs-full.md#target-moe-expert-layers).

## Jig environment variable collision validation

`jig deploy` now rejects configs where the same name appears in both `[tool.jig.deploy.environment_variables]` and secrets. The error lists each colliding name so you can remove the duplicate or unset the secret before redeploying.

See [Secrets](https://docs.together.ai/docs/deployments-jig.md#secrets).

## New models available for fine-tuning

You can now fine-tune the following models:

* `zai-org/GLM-5.1`.
* `zai-org/GLM-5`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

## Pairwise InfiniBand write bandwidth health check

You can now run a Pairwise InfiniBand Write Bandwidth active health check on GPU clusters. It measures `ib_write_bw` throughput between exactly two nodes across InfiniBand rails, with configurable RDMA memory and traffic direction.

See [Health checks](https://docs.together.ai/docs/health-checks.md) for the available tests, thresholds, and results.

**July 20, 2026**

## Fine-tuning metrics dashboard

Fine-tuning jobs now have a **Metrics** tab in the [web dashboard](https://api.together.ai/fine-tuning) that charts training progress. Metrics stream in live while a job runs and stay available after it completes.

**What's new:**

* **Live training curves:** Watch training loss, learning rate, and gradient norm update as the job trains, without leaving the dashboard.
* **Preference-tuning metrics:** DPO and other preference jobs add reward accuracy, reward margin, chosen and rejected rewards and log-probabilities, and approximate KL.
* **Interactive charts:** Zoom and pan across all charts on a shared step axis, switch the x-axis between step and time, toggle linear or logarithmic scales, and sync a hover crosshair across every metric.
* **Compare runs:** Overlay metrics from multiple jobs to [compare fine-tuning runs](https://api.together.ai/fine-tuning?view=comparison) side by side.

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `deepseek-ai/DeepSeek-V4-Flash`.

## Model revision validation status

Model and adapter revision APIs now return `validationStatus`, `lastValidatedAt`, and `validationErrors` on each revision. Poll validation before you pin a revision in a deployment. A revision must reach `REVISION_VALIDATION_STATUS_SUCCESS` before it can deploy when referenced explicitly.

See [Check revision validation](https://docs.together.ai/docs/dedicated-endpoints/custom-models.md#check-revision-validation).

## GPU cluster reserved GPU increases

You can now increase the prepaid reserved GPU count on a reserved cluster through the API and CLI, without changing its total `num_gpus`. Set `num_reserved_gpus` when you update the cluster.

See [Manage GPU clusters](https://docs.together.ai/docs/gpu-clusters-management.md#update-cluster-gpu-counts).

**July 17, 2026**

## Privacy and training opt-in settings

Training opt-in and other privacy toggles now live under **Privacy** in [Organization Settings](https://api.together.ai/settings/organization/~current). Organization admins control data-sharing settings for all traffic sent under the organization's API keys.

See [Data privacy](https://docs.together.ai/docs/administration/privacy.md).

## Dedicated endpoint deployment listing

Endpoint get and list responses now include at most the 10 newest deployment summaries per endpoint. Use the deployments list API to retrieve every deployment on an endpoint.

See [Manage endpoints and deployments](https://docs.together.ai/docs/dedicated-endpoints/manage.md).

**July 16, 2026**

## Dedicated model inference

[Dedicated model inference](https://docs.together.ai/docs/dedicated-endpoints/overview.md) (DMI) serves a model on reserved GPUs, giving you higher throughput, lower latency, and predictable performance with no hard rate limits. It uses the same [inference APIs](https://docs.together.ai/docs/inference/overview.md#shared-inference-api) as serverless, so you can prototype on serverless and deploy on dedicated hardware without changing your application code.

**What's new:**

* **Deploy in one command:** `tg beta endpoints deploy` creates an endpoint, attaches a deployment, and routes all traffic to it.
* **New resource model:** Compose models, configs, endpoints, deployments, and traffic splits to control how your model is served. See [Concepts](https://docs.together.ai/docs/dedicated-endpoints/concepts.md).
* **A/B tests and shadow experiments:** [Split live traffic across variants](https://docs.together.ai/docs/dedicated-endpoints/ab-tests.md), or [mirror traffic to a new deployment](https://docs.together.ai/docs/dedicated-endpoints/shadow-experiments.md) without serving its responses.
* **Autoscaling and serving controls:** Scale on request or GPU metrics, scale to zero on idle, and tune serving behavior per deployment. See [Configure autoscaling](https://docs.together.ai/docs/dedicated-endpoints/scaling.md).

> [!NOTE]
>
> If you're already using dedicated endpoints, you can migrate to the v2 API by following the [migration guide](https://docs.together.ai/docs/dedicated-endpoints/migrate-from-v1.md).

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `thinkingmachines/Inkling`: 552.8B parameters, 524,288 context length, NVFP4 quantization. Pricing: \$1.00 input / \$4.05 output / \$0.17 cached input (per 1M tokens).

## Image inputs for evaluations

You can now evaluate vision-capable models on image datasets. Add an `image_data_urls` column to your evaluation dataset (a base64 image data URL, or a list of them) and the images are attached to the model and judge requests alongside the text prompt.

## GPU cluster GPU count breakdown

Cluster retrieve and list responses now include `num_reserved_gpus` and `num_capacity_pool_gpus` alongside `num_gpus`, so you can see how total capacity splits between prepaid reserved GPUs and GPUs drawn from a capacity pool.

See [Manage GPU clusters](https://docs.together.ai/docs/gpu-clusters-management.md#inspect-cluster-gpu-counts) for details.

## Remediation linked alerts

Remediation retrieve and list responses now include `linked_alerts`, an array of passive health check alerts tied to the repair (including resolved alerts).

See [Node repair](https://docs.together.ai/docs/node-repair.md#linked-alerts-in-api-responses) for details.

## Clear a deployment queue

The Queue API adds `POST /queue/clear` (`client.beta.jig.queue.clear`) to cancel all pending jobs for a model in one call. Running jobs are left untouched, and the response reports how many pending jobs were canceled.

See [Queue API](https://docs.together.ai/docs/deployments-queue.md#clearing-pending-jobs) for details.

## Fine-tuning artifact registry IDs

Fine-tune job and checkpoint responses now include Together model registry IDs for completed artifacts. Use `model_object_id` and `model_object_revision_id` on completed jobs, `adapter_object_id` and `adapter_object_revision_id` on LoRA jobs, and `object_id` and `object_revision_id` on [list checkpoints](https://docs.together.ai/reference/cli/finetune.md#list-checkpoints) entries to reference weights in the model registry. The [Together Python SDK](https://github.com/togethercomputer/together-py) (2.24+) and [Together TypeScript SDK](https://github.com/togethercomputer/together-typescript) expose these fields on retrieve and list-checkpoints responses.

## Together Python SDK 2.24

[Together Python SDK](https://github.com/togethercomputer/together-py) 2.24 is available. OIDC cluster SSH (`tg beta clusters ssh`) no longer requires a Together API key, and the bastion-to-target SSH hop skips host key prompts for ephemeral cluster nodes. See [SSH into a cluster](https://docs.together.ai/reference/cli/clusters.md#ssh-into-a-cluster).

**July 15, 2026**

## TogetherLink

TogetherLink is an open-source launcher that connects Claude Code, Codex, ChatGPT Desktop, Pi Code, and OpenCode to models hosted by Together AI. Install with one command and run your existing tools without hand-editing provider settings.

See [TogetherLink](https://docs.together.ai/docs/togetherlink.md).

## Slurm cluster OIDC SSH

Slurm GPU clusters with OIDC enabled now support browser-based SSH through the Together CLI. To sign in without uploading an SSH key, select **OIDC** on the cluster details page. Key-based SSH remains available.

See [Connect over SSH](https://docs.together.ai/docs/gpu-clusters-ssh.md).

## Fine-tuning model limits API

The model limits endpoint now returns `supports_full_training` so you can check whether a model supports full fine-tuning before submitting a job. When the field is `false`, the model is LoRA-only.

See [LoRA vs. full fine-tuning](https://docs.together.ai/docs/fine-tuning/lora-vs-full.md#what-to-expect-from-full-fine-tuning).

**July 14, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `google/gemma-4-12B-it`: 262,144 context length.

## GPU cluster health monitoring

Passive health checks now document the full set of monitored failure signals and their recommended repair actions. Slurm node unavailability surfaces as a warning-only alert without an automated repair action.

See [Health checks](https://docs.together.ai/docs/health-checks.md#passive-health-checks) and [Node repair](https://docs.together.ai/docs/node-repair.md#recommended-repair-actions).

**July 10, 2026**

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `Qwen/Qwen3-235B-A22B-Instruct-2507-tput`. Available as an on-demand dedicated endpoint.
* `meta-llama/Meta-Llama-3-8B-Instruct-Lite`. Available as an on-demand dedicated endpoint.
* `zai-org/GLM-5.1`. Available as an on-demand dedicated endpoint.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**July 9, 2026**

## TorchTitan training health check

You can now run a TorchTitan training health check on your GPU clusters. It runs a short training benchmark on one or more nodes and measures steady-state model FLOPs utilization (MFU) to validate end-to-end training throughput. This feature is in preview and runs on demand on NVIDIA B200 (Blackwell) nodes.

See [Health checks](https://docs.together.ai/docs/health-checks.md) for the available tests, thresholds, and results.

## Storage performance health check

You can now run a storage performance health check on your GPU clusters. It uses `fio` to validate data integrity and measure sequential read and write bandwidth on the cluster's storage volumes, and it also runs automatically during cluster acceptance testing.

See [Health checks](https://docs.together.ai/docs/health-checks.md) for the available tests, thresholds, and results.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `LiquidAI/LFM2.5-8B-A1B`: 32,768 context length. Pricing: \$0.03 input / \$0.12 output (per 1M tokens).

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `LiquidAI/LFM2-24B-A2B`. Recommended replacement: `LiquidAI/LFM2.5-8B-A1B`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**July 8, 2026**

## Provisioned throughput

[Provisioned throughput](https://docs.together.ai/docs/inference/provisioned-throughput.md) is now available, allowing you to reserve inference capacity for frontier open models. Commit to a one-month-or-longer term, and Together commits to throughput and reliability targets for traffic within your purchased capacity.

At launch, provisioned throughput is available for `MiniMaxAI/MiniMax-M3` and `zai-org/GLM-5.2`.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `HappyHorse/HappyHorse-1.0-T2V` (text-to-video).

## Reasoning API field

The `reasoning` field is now symmetric for input and output on reasoning models. Pass prior assistant reasoning back under `reasoning` for preserved thinking and multi-turn tool calling. The older `reasoning_content` key is still accepted on input for backward compatibility.

See [Reasoning](https://docs.together.ai/docs/inference/chat/reasoning.md#handle-reasoning-tokens) for details.

## Usage object shape

The `usage` object varies by model. Reasoning models nest cached and reasoning token counts under `prompt_tokens_details` and `completion_tokens_details`, while some non-reasoning models return `cached_tokens` at the top level. Read both shapes defensively so clients do not silently report zero.

See [OpenAI compatibility](https://docs.together.ai/docs/inference/openai-compatibility.md#response-shape-differences) for examples.

**July 7, 2026**

## Project slug editing

Project admins can now change a project's slug from Project Settings. The new slug takes effect immediately. You can also copy any project's slug from the projects list in Organization Settings.

Changing a slug can break API requests, scripts, and integrations that reference resources by their slug-qualified path. Update any references that rely on the old slug.

See [Change the project slug](https://docs.together.ai/docs/administration/projects.md#change-the-project-slug) for details.

## GPU cluster creation region selection

The create cluster flow now defaults the **Region** field to **Any region**. Together picks the region with the most available capacity for your GPU type at create time. Changing the GPU type resets the region to **Any region** and clears any selected shared volume.

See the [GPU Clusters quickstart](https://docs.together.ai/docs/gpu-clusters-quickstart.md) for the full create flow.

**July 6, 2026**

## New models available for fine-tuning

You can now fine-tune the following vision-language model:

* `google/gemma-4-31B-it-VLM`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

## Cost analytics units view

Organization and project cost analytics now include a **Measure** control to switch between **Cost (\$)** and **Units**. Choose **Units** to chart daily billable quantities (for example, tokens) by product, line item, project, or API key instead of dollar spend.

See [Track costs](https://docs.together.ai/docs/administration/cost-tracking.md) for details.

**July 2, 2026**

## Bring your own model: Transformers v5

[BYOM fine-tuning](https://docs.together.ai/docs/fine-tuning/byom.md) now supports Hugging Face models built with Transformers v5 or earlier.

**July 1, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `google/flash-image-3.1-lite` (Gemini 3.1 Flash-Lite Image).
* `Qwen/Qwen3.6-35B-A3B-Lora`: 262,144 context length.
* `alibaba/happyhorse-1.1-i2v` (image-to-video).
* `alibaba/happyhorse-1.1-r2v` (reference-to-video).
* `alibaba/happyhorse-1.1-t2v` (text-to-video).

**June 29, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `Qwen/Qwen3.5-397B-A17B`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**June 26, 2026**

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `zai-org/GLM-5.1`. Available as an on-demand dedicated endpoint.
* `meta-llama/Meta-Llama-3-8B-Instruct-Lite`. Available as an on-demand dedicated endpoint.
* `google/gemma-3n-E4B-it`. Available as an on-demand dedicated endpoint.
* `Qwen/Qwen3-235B-A22B-Instruct-2507-tput`. Available as an on-demand dedicated endpoint.
* `meta-llama/Llama-Guard-4-12B`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**June 25, 2026**

## Seedance 2.0 adds 4K video

`ByteDance/Seedance-2.0` now supports a `4k` resolution tier (up to 3840x2160), alongside the existing 480p, 720p, and 1080p tiers. Pass `resolution: "4k"` to generate at the new tier.

Pricing for the higher tiers (per second of output):

* 1080p: \$0.40 (text/image-to-video), from \$0.48 (video-to-video).
* 4K: \$0.836 (text/image-to-video), from \$1.050 (video-to-video).

**June 24, 2026**

## Automatic node repair for GPU clusters

GPU clusters now support passive health checks and automatic node repair. Passive checks monitor your nodes continuously in the background, and when they (or active checks) detect a node-level issue, the system generates a repair recommendation for you to review and accept from the new **Repairs** tab. Together then handles the cordon, drain, remediation, and node rejoin.

See [Health checks](https://docs.together.ai/docs/health-checks.md) and [Node repair](https://docs.together.ai/docs/node-repair.md) for details.

## Estimate fine-tuning job cost via API

A new endpoint, `POST /fine-tunes/estimate-price`, returns the estimated total price of a fine-tuning job before you launch it, along with estimated training and evaluation token counts and your remaining credit limit. Call it from the Python SDK or TypeScript SDK with the same parameters you plan to submit to the create-job endpoint.

See [Fine-tuning pricing](https://docs.together.ai/docs/fine-tuning/pricing.md#estimate-job-cost) for details.

## New models available for fine-tuning

You can now fine-tune the following models:

* `moonshotai/Kimi-K2.7-Code`.
* `moonshotai/Kimi-K2.6`.

See [Supported models](https://docs.together.ai/docs/fine-tuning/supported-models.md) for the full list.

**June 23, 2026**

## Whoami API endpoint

Use `GET /whoami` to confirm which API key, project, and organization are authenticating a request. The response includes the project slug used in dedicated endpoint model names.

See [Whoami](https://docs.together.ai/reference/whoami.md) for details.

## Early stopping for fine-tuning

Fine-tuning jobs now support early stopping, which halts training when validation loss stops improving. This reduces cost and helps avoid overfitting on long runs.

Enable it by setting `early_stopping_enabled=true` on job creation along with a `validation_file` and `n_evals >= early_stopping_patience + early_stopping_warmup_evals + 1`. Tune behavior with `early_stopping_patience`, `early_stopping_min_delta`, and `early_stopping_warmup_evals`.

When training halts early, the job still finishes with status `completed`. The response sets `early_stopped=true` and exposes the winning checkpoint via `early_stopping_best_step` and `early_stopping_best_metric`.

See [Early stopping](https://docs.together.ai/docs/fine-tuning/early-stopping.md) for details.

## Audio transcription upload limit

Direct (binary) audio uploads for transcription and translation are now capped at 80 MB per request. For larger files, host the audio at a public HTTPS URL and pass that URL as the `file` field, which supports up to 1 GB. When sending a binary upload, place the `model` form field before the `file` field in the multipart body.

See [Transcribe audio](https://docs.together.ai/docs/inference/transcription/overview.md#limits) for details.

**June 22, 2026**

## Attach LoRA adapters to a dedicated endpoint

You can now attach multiple LoRA adapters to a single LoRA-enabled dedicated endpoint so they share the same hardware, instead of deploying one endpoint per adapter. Manage bindings from the [Python SDK](https://docs.together.ai/python-library.md), the TypeScript SDK, the CLI, or the API:

* `together endpoints adapters add <endpoint_id> <endpoint_name>:<adapter_model_name>`
* `together endpoints adapters list <endpoint_id>`
* `together endpoints adapters remove <endpoint_id> <endpoint_name>:<adapter_model_name>`

This feature is in preview. See [Attach a LoRA adapter to an endpoint](https://docs.together.ai/docs/dedicated-endpoints/v1/lora-adapter.md).

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `zai-org/GLM-5`. Recommended replacement: `zai-org/GLM-5.2`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**June 17, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `zai-org/GLM-5.2`: 262K context length, FP4 quantization. Pricing: \$1.40 input / \$4.40 output / \$0.26 cached input (per 1M tokens). Supports function calling and structured outputs.

## Organization and project role labels

Organization members now use the Admin and Developer labels, and project collaborators now use the Admin and Editor labels. Permissions are unchanged, but the labels make organization-wide access and project-scoped editing clearer.

See [Roles and permissions](https://docs.together.ai/docs/administration/roles-permissions.md) for details.

**June 15, 2026**

## Model deprecations

The following models are scheduled for deprecation and will no longer be available on serverless after June 29, 2026:

* `Qwen/Qwen3.5-397B-A17B`. Recommended replacement: `MiniMaxAI/MiniMax-M3`, available as an on-demand dedicated endpoint.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**June 13, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `moonshotai/Kimi-K2.7-Code`: 262,144 context length, FP4 quantization. Pricing: \$0.95 input / \$4.00 output / \$0.19 cached input (per 1M tokens). Supports function calling and structured outputs.

**June 12, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `MiniMaxAI/MiniMax-M3`: 524,288 context length, FP4 quantization. Pricing: \$0.30 input / \$1.20 output / \$0.06 cached input (per 1M tokens).

**June 11, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `mistralai/Voxtral-Mini-3B-2507`. Available as an on-demand dedicated endpoint.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**June 9, 2026**

## Pricing update

The following changes are effective June 9, 2026:

**New cached input pricing** (per 1M tokens):

* `zai-org/GLM-5.1`: \$0.26 cached input (81% discount from \$1.40 standard input).
* `Qwen/Qwen3.5-397B-A17B`: \$0.35 cached input (42% discount from \$0.60 standard input).

**Price decrease** for `deepseek-ai/DeepSeek-V4-Pro` (per 1M tokens):

* Input: \$2.10 → \$1.74.
* Output: \$4.40 → \$3.48.
* Cached input: \$0.20 (unchanged).

See [Serverless models](serverless/models.md) for the full pricing catalog.

**June 8, 2026**

## Server-side validation for fine-tuning datasets

Files uploaded for fine-tuning now go through full server-side schema validation during ingestion, with the result exposed on the file object. Poll the Files API and read `processing_status` (`COMPLETED`, `INVALID_FORMAT`, or `FAILED`) plus `validation_report` to detect dataset issues programmatically before launching a job, like missing `role` fields or malformed conversation turns.

Errors include a user-facing reason, so you can fix the dataset and re-upload without trial-and-error training runs. For example:

```
Line 7: messages[1] must contain a role field
```

**June 4, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8`. Recommended replacement: `MiniMaxAI/MiniMax-M2.7`, available as an on-demand dedicated endpoint.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**June 1, 2026**

## Fine-tuning job metrics API

A new API endpoint, `GET /fine-tunes/{id}/metrics`, returns training metrics for a fine-tuning job (e.g. loss curves and other per-step values) so you can monitor progress programmatically without opening the dashboard. See the [API reference](https://docs.together.ai/reference/get-fine-tunes-id-metrics.md) and [Fine-tuning training metrics](https://docs.together.ai/docs/fine-tuning-training-metrics.md) for details.

## Slurm startup scripts for GPU Clusters

GPU clusters now support Slurm startup scripts (lifecycle hook scripts that run at node startup, job allocation, and job completion). Use them to install packages at boot, configure SSH sessions, or run per-job prolog and epilog actions across worker, login, and controller nodes. See [Slurm startup scripts](https://docs.together.ai/docs/slurm-startup-scripts.md) for details.

## Evaluations: single-pass compare mode

The `compare` evaluator now accepts a `disable_position_bias_correction` parameter. By default, the judge runs each comparison twice (A→B then B→A) and reconciles verdicts to cancel position bias. Setting `disable_position_bias_correction` to `true` runs a single pass, cutting judge cost and latency in half.

## Billing documentation updates

Updated billing docs for multiple payment methods, separate invoice addresses, ACH payment behavior, auto-recharge limits with bank transfers, and prepaid-only access (no negative balance limits). See [Manage payment methods](https://docs.together.ai/docs/administration/payment-methods.md), [Add credits](https://docs.together.ai/docs/administration/credits.md), and [How billing works](https://docs.together.ai/docs/administration/billing.md).

**May 29, 2026**

## Pricing update

The following models have updated pricing, effective May 29, 2026. All usage from that date forward will be billed at the new rates (per 1M tokens):

* `Qwen/Qwen3.5-9B`: \$0.10 → \$0.17 (input), \$0.15 → \$0.25 (output).
* `meta-llama/Meta-Llama-3-8B-Instruct-Lite`: \$0.10 → \$0.14 (input), \$0.10 → \$0.14 (output).
* `meta-llama/Llama-3.3-70B-Instruct-Turbo`: \$0.88 → \$1.04 (input), \$0.88 → \$1.04 (output).

See [Serverless models](serverless/models.md) for the full pricing catalog.

**May 27, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `black-forest-labs/FLUX.1-krea-dev`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**May 25, 2026**

## New serverless models

The following image and video models are now available on [serverless](serverless/models.md):

**Image**

* `ByteDance/Seedream-5.0-lite`.

**Video**

* `alibaba/happyhorse-1.0-i2v` (image-to-video).
* `alibaba/happyhorse-1.0-r2v` (reference-to-video).
* `google/veo-3.1`.
* `google/veo-3.1-lite`.

## New dedicated endpoint models

The following models are now available for deployment on [dedicated endpoints](https://docs.together.ai/docs/dedicated-endpoints/models.md):

* `google/gemma-3-1b-it`.
* `google/gemma-3-27b-it`.
* `google/gemma-3-27b-it-lora`.
* `google/gemma-4-31B-it-lora`.
* `google/medgemma-27b-text-it`.
* `allenai/Molmo-7B-D-0924`.
* `meta-llama/Llama-3.2-3B-Instruct`.
* `meta-llama/Llama-4-Scout-17B-16E-Instruct-FP8-Lora`.
* `Qwen/Qwen2.5-14B`.
* `Qwen/Qwen2.5-32B`.
* `Qwen/Qwen3-235B-A22B-Instruct-2507-FP8`.
* `Qwen/Qwen2-72B`.
* `arcee-ai/trinity-mini`.
* `BAAI/bge-base-en-v1.5`.
* `minimax/speech-2.8-turbo`.
* `rime-labs/rime-mist-v3`.
* `rime-labs/rime-mist-v3-omni`.

## Seedance 2.0 quickstart

A quickstart is now available for Seedance 2.0, ByteDance's unified multimodal audio-video generation model. The guide covers text-to-video, image-to-video, video extension, and instruction-based editing.

**May 22, 2026**

## GPU clusters: external OIDC authentication and RBAC

GPU clusters now support external OpenID Connect (OIDC) authentication, allowing each team member to access the cluster's Kubernetes API using their organization's identity provider: Google, Okta, Auth0, Microsoft Entra ID, and others.

With OIDC enabled, access is managed through standard Kubernetes RBAC: admins bind permissions to individual user identities, and each user authenticates via their browser using SSO. This replaces shared kubeconfig credentials with per-user tokens, per-user audit trails, and clean revocation. Currently this feature is only supported for Kubernetes clusters.

OIDC must be configured at cluster creation time. See [Set up OIDC authentication](https://docs.together.ai/docs/cluster-oidc.md) for the full setup guide.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen3.7-Max`. Pricing: \$2.50 input / \$7.50 output (per 1M tokens).

**May 21, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `moonshotai/Kimi-K2.5`.

See [Deprecations](https://docs.together.ai/docs/deprecations.md) for migration options.

**May 15, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `pearl-ai/gemma-4-31b-it`: 32,000 context length, INT8 quantization. Pricing: \$0.28 input / \$0.86 output (per 1M tokens).

**May 14, 2026**

## Model deprecations

The following models have been deprecated and are no longer available on serverless:

* `deepseek-ai/DeepSeek-R1`.
* `deepseek-ai/DeepSeek-V3.1`.
* `Qwen/Qwen3-Coder-Next-FP8`.

## Upcoming pricing update

The following model will have updated pricing, effective May 21, 2026:

* `google/gemma-4-31b-it`: \$0.20 → \$0.39 (input), \$0.50 → \$0.97 (output) per 1M tokens.

All usage from that date forward will be billed at the new rate.

**May 8, 2026**

## External collaborators for projects

You can now invite users from outside your organization to collaborate on a project. Enable **Allow external collaborators** on the project's settings page, then add them like any other collaborator. The feature is currently in beta. See [Roles and permissions](https://docs.together.ai/docs/administration/roles-permissions.md#external-collaborators) for more details.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `alibaba/happyhorse-1.0-t2v`: \$0.24/sec at 1080p.
* `ByteDance/Seedance-2.0`: \$0.16/sec at 720p.

**May 7, 2026**

## Together CLI v2.10

The Together CLI has been updated with `tg` as the canonical command name and a refreshed command tree. Subcommands are now clearer and more consistent across fine-tuning, endpoints, evals, files, clusters, and jig.

See [CLI reference](https://docs.together.ai/reference/cli/getting-started.md) for details.

## Speech-to-text and translation: new audio formats

The `/v1/audio/transcriptions` and `/v1/audio/translations` endpoints now accept `.ogg`, `.opus`, and `.aac` files in addition to `.wav`, `.mp3`, `.m4a`, `.webm`, and `.flac`.

## Speech-to-text: task field is now optional in verbose JSON responses

The `task` field has been removed from the required fields of `AudioTranscriptionVerboseJsonResponse` and `AudioTranslationVerboseJsonResponse`. Clients that previously asserted on its presence should treat it as optional.

**May 6, 2026**

## Slurm-on-Kubernetes v1.0 for all new Slurm clusters

All newly provisioned Slurm GPU clusters now run on a new Slurm-on-Kubernetes stack with significant reliability improvements. Existing clusters can be migrated in place.

**What's new:**

* **Self-healing worker daemons:** The Slurm worker daemon is now supervised and auto-restarts on crash, so transient failures recover without operator intervention or impact on healthy nodes.
* **Durable job accounting:** Job history (`sacct`) is now persisted on durable, PVC-backed storage. Restarts and pod reschedules no longer wipe accounting data.
* **Correct process tracking and cleanup:** Job processes (including daemonized children) are tracked at the kernel cgroup level and reliably cleaned up at job completion. No more orphaned processes holding GPU memory or `/dev/shm`.
* **Zombie reaping:** A dedicated init process reaps orphaned children, preventing PID-table exhaustion from blocking new jobs.
* **GPU state correctness:** The Slurm GPU view is rebuilt fresh on every node start, eliminating "GPU not found" failures after pod reschedules.
* **Per-cluster GPU utilization metrics:** DCGM metrics are now exposed in your cluster's Grafana dashboards for fine-grained utilization visibility.

See [Slurm configuration](https://docs.together.ai/docs/slurm-configuration.md) for more details.

**May 1, 2026**

## Model deprecations

The following model has been deprecated and is no longer available on serverless:

* `MiniMaxAI/MiniMax-M2.5`.

**April 30, 2026**

## Text-to-speech: pronunciation\_dict parameter

A new `pronunciation_dict` parameter is available for TTS requests. Pass a list of `"<source>/<replacement>"` rules (e.g., `["omg/oh my god"]`) to override how the model pronounces specific tokens.

## Together Deployments: custom metric autoscaling

Deployments can now autoscale on any Prometheus metric exposed by your worker's `/metrics` endpoint. Set `metric = "CustomMetric"` and provide a `custom_metric_name` (e.g., `vllm:num_requests_running`) along with a `target` to scale on application-specific signals.

**April 28, 2026**

## Fine-tuning: new supported models

The following models are now available for fine-tuning:

* `Qwen/Qwen3.6-35B-A3B`.
* `google/gemma-4-31B-it`.
* `google/gemma-4-26B-A4B-it`.

**April 24, 2026**

## DeepSeek-V4-Pro on serverless

`deepseek-ai/DeepSeek-V4-Pro` has been added to serverless.

* Context length: 512,000.
* Pricing: \$2.10 input / \$4.40 output / \$0.20 cached input (per 1M tokens).
* Quantization: FP4.
* Function calling and structured outputs supported.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `deepcogito/cogito-v2-1-671b`.
* `google/veo-3.1-test-debug`.
* `vidu/vidu-q3`.
* `vidu/vidu-q3-turbo`.
* `Wan-AI/wan2.7-i2v`.
* `Wan-AI/wan2.7-r2v`.

## Pricing update: no-packing fine-tuning jobs

Rolled out a pricing update for no-packing fine-tuning jobs. When the no-packing option is chosen, the number of training dataset tokens is now calculated as `len(dataset) * max_seq_length` to account for the compute used by packing-free jobs.

* `max_seq_length` is configurable in both the SDK and UI.
* Price prediction reflects these changes, so if no-packing is chosen you can control the cost of the job by adjusting the sequence length.

**April 22, 2026**

## Dynamic rate limits and prepaid billing

* Build Tiers 1–5, Scale, and Enterprise tier labels have been retired. Dynamic rate limits are now live for all users.
* Billing has moved to a fully prepaid model.
* Model-specific tier gates have been removed, so the platform-wide \$5 credit purchase is the only gate. Since October 2026, an organization's [first credit purchase](https://docs.together.ai/docs/administration/credits.md#buy-credits) must be at least \$15.

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `moonshotai/Kimi-K2.6`.

**April 15, 2026**

## Pricing update

The following model has updated pricing, effective April 15, 2026:

* **`google/gemma-3n-E4B-it`:** \$0.02 → \$0.06 (input), \$0.04 → \$0.12 (output) per 1M tokens.

**April 14, 2026**

## Model deprecations

The following models have been deprecated and are no longer available:

* `Qwen/Qwen3-VL-8B-Instruct`.
* `Qwen/Qwen3-235B-A22B-Thinking-2507`.
* `mistralai/Mixtral-8x7B-Instruct-v0.1`.

**April 11, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `MiniMaxAI/MiniMax-M2.7`.

**April 8, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `google/gemma-4-31B-it`.
* `zai-org/GLM-5.1`.

**April 2, 2026**

## Model deprecations

The following models have been deprecated and are no longer available:

* `zai-org/GLM-4.5-Air-FP8`.
* `zai-org/GLM-4.7`.
* `Qwen/Qwen3-Next-80B-A3B-Instruct`.

**March 31, 2026**

## Model deprecations

The following model has been deprecated and is no longer available:

* `meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8`.

**March 10, 2026**

## Cached input token pricing

Cached input token pricing is now available:

* `MiniMaxAI/MiniMax-M2.5`: \$0.06 per 1M cached input tokens (80% off standard input price).

**March 7, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen3.5-9B`.

**March 6, 2026**

## Model deprecations

The following models have been deprecated and are no longer available:

* `mixedbread-ai/Mxbai-Rerank-Large-V2`.
* `moonshotai/Kimi-K2-Thinking`.
* `meta-llama/Llama-3.2-3B-Instruct-Turbo`.
* `moonshotai/Kimi-K2-Instruct-0905`.

**February 25, 2026**

## Model deprecations

The following models have been deprecated and are no longer available:

* `black-forest-labs/FLUX.1-dev`.
* `black-forest-labs/FLUX.1-dev-lora`.
* `black-forest-labs/FLUX.1-kontext-dev`.
* `Qwen/Qwen3-VL-32B-Instruct`.
* `mistralai/Ministral-3-14B-Instruct-2512`.
* `Qwen/Qwen3-Next-80B-A3B-Thinking`.
* `Alibaba-NLP/gte-modernbert-base`.
* `BAAI/bge-base-en-v1.5`.
* `meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo`.
* `meta-llama/Llama-Guard-3-11B-Vision-Turbo`.
* `meta-llama/LlamaGuard-2-8b`.
* `marin-community/marin-8b-instruct`.
* `nvidia/NVIDIA-Nemotron-Nano-9B-v2`.

**February 16, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen3.5-397B-A17B`.

**February 15, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `MiniMaxAI/MiniMax-M2.5`.

**February 13, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `zai-org/GLM-5`.

**February 12, 2026**

## Dedicated container inference launch

Together AI has officially launched [Dedicated Container Inference](https://www.together.ai/dedicated-container-inference) (DCI), formerly known as BYOC. DCI lets you containerize, deploy, and scale custom models on Together AI.

* [Blog post](https://www.together.ai/blog/dedicated-container-inference).
* [Documentation](https://docs.together.ai/docs/dedicated-container-inference.md).
* [Getting started](https://docs.together.ai/docs/containers-quickstart.md#tutorials).

**February 6, 2026**

## Model deprecations

The following models have been deprecated and are no longer available:

* `togethercomputer/m2-bert-80M-32k-retrieval`.
* `Salesforce/Llama-Rank-V1`.
* `togethercomputer/Refuel-Llm-V2`.
* `togethercomputer/Refuel-Llm-V2-Small`.
* `Qwen/Qwen3-235B-A22B-fp8-tput`.
* `qwen-qwen2-5-14b-instruct-lora`.
* `meta-llama/Llama-4-Scout-17B-16E-Instruct`.
* `Qwen/Qwen2.5-72B-Instruct-Turbo`.
* `meta-llama/Meta-Llama-3.1-405B-Instruct-Turbo`.
* `BAAI/bge-large-en-v1.5`.

**February 4, 2026**

## Python SDK v2.0 general availability

Together AI is releasing the **Python SDK v2.0**, a new, type-safe, OpenAPI-driven client designed to be faster, easier to maintain, and ready for everything Together AI is building next.

* **Install:** `pip install together` or `uv add together`.
* **Code and docs:** Access the [Together Python v2 repo](https://github.com/togethercomputer/together-py) and [reference docs](https://docs.together.ai/reference/chat-completions-1.md) with code examples.
* **Main goal:** Replace the legacy v1 Python SDK with a modern, strongly-typed, OpenAPI-generated client that matches the API surface more closely and stays in lock-step with new features.
* **Net new:** All new features will be built in version 2 moving forward. This first version already includes beta APIs for instant clusters.

**February 3, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `Qwen/Qwen3-Coder-Next-FP8`.

## Model deprecations

The following models have been deprecated and are no longer available:

* `deepseek-ai/DeepSeek-R1-0528-tput`.

**January 29, 2026**

## Model redirects

The following models are now being automatically redirected to their upgraded versions. See the [Model Lifecycle Policy](https://docs.together.ai/docs/deprecations.md#model-lifecycle-policy) for details.

| Original model | Redirects to |
| :- | :- |
| `mistralai/Mistral-7B-Instruct-v0.3` | `mistralai/Ministral-3-14B-Instruct-2512` |
| `zai-org/GLM-4.6` | `zai-org/GLM-4.7` |

These are same-lineage upgrades with compatible behavior. If you need the original version, deploy it as a [dedicated endpoint](https://docs.together.ai/docs/dedicated-endpoints.md).

**January 27, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `moonshotai/Kimi-K2.5`.

**January 23, 2026**

## Model redirects

The following models are now being automatically redirected to their upgraded versions. See the [Model Lifecycle Policy](https://docs.together.ai/docs/deprecations.md#model-lifecycle-policy) for details.

| Original model | Redirects to |
| :- | :- |
| `DeepSeek-V3-0324` | `DeepSeek-V3.1` |

These are same-lineage upgrades with compatible behavior. If you need the original version, deploy it as a [dedicated endpoint](https://docs.together.ai/docs/dedicated-endpoints.md).

**January 21, 2026**

## Prompt caching now enabled by default for dedicated model inference

Prompt caching is now **automatically enabled** for all newly created dedicated endpoints. This change improves performance and reduces costs by default.

**What's changing:**

* The `disable_prompt_cache` field (API), `--no-prompt-cache` flag (CLI), and related SDK parameters are now **deprecated**.
* Prompt caching will always be enabled. The field is accepted but ignored after deprecation.

**Timeline:**

* **Now:** Field is deprecated. Setting it has no effect (prompt caching is always on).
* **February 2026:** Field will be removed.

**Action required:**

* `--no-prompt-cache` in CLI commands has no effect. You can remove it.
* `disable_prompt_cache` from API requests has no effect. You can remove it.
* SDK calls that set this parameter have no effect. You can remove it.

No changes are required for existing endpoints. This only affects endpoint creation.

**January 9, 2026**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `zai-org/GLM-4.7`.

**January 5, 2026**

## Model deprecations

The following models have been deprecated and are no longer available:

* `Qwen/Qwen2.5-VL-72B-Instruct`.

**December 23, 2025**

## Model deprecations

The following models have been deprecated and are no longer available:

* `deepseek-ai/DeepSeek-R1-Distill-Llama-70B`.
* `meta-llama/Meta-Llama-3-70B-Instruct-Turbo`.
* `black-forest-labs/FLUX.1-schnell-free`.
* `meta-llama/Meta-Llama-Guard-3-8B`.

**December 17, 2025**

## Model redirects

The following models are now being automatically redirected to their upgraded versions. See the [Model Lifecycle Policy](https://docs.together.ai/docs/deprecations.md#model-lifecycle-policy) for details.

| Original model | Redirects to |
| :- | :- |
| `Kimi-K2` | `Kimi-K2-0905` |
| `DeepSeek-V3` | `DeepSeek-V3-0324` |
| `DeepSeek-R1` | `DeepSeek-R1-0528` |

These are same-lineage upgrades with compatible behavior. If you need the original version, deploy it as a [dedicated endpoint](https://docs.together.ai/docs/dedicated-endpoints.md).

**December 12, 2025**

## Python SDK v2.0 release candidate

Together AI is releasing the **Python SDK v2.0 Release Candidate**, a new, OpenAPI-generated, strongly-typed client that replaces the legacy v1.0 package and brings the SDK into lock-step with the latest platform features.

* **Install:** `pip install together==2.0.0a9`.
* **RC period:** The v2.0 RC window starts today and will run for approximately one month. During this time Together will iterate quickly based on developer feedback and may make a few small, well-documented breaking changes before GA.
* **Type-safe, modern client:** Stronger typing across parameters and responses, keyword-only arguments, explicit `NOT_GIVEN` handling for optional fields, and rich `together.types.*` definitions for chat messages, eval parameters, and more.
* **Redesigned error model:** Replaces `TogetherException` with a new `TogetherError` hierarchy, including `APIStatusError` and specific HTTP status code errors such as `BadRequestError (400)`, `AuthenticationError (401)`, `RateLimitError (429)`, and `InternalServerError (5xx)`, plus transport (`APIConnectionError`, `APITimeoutError`) and validation (`APIResponseValidationError`) errors.
* **New Jobs API:** Adds first-class support for the Jobs API (`client.jobs.*`) so you can create, list, and inspect asynchronous jobs directly from the SDK without custom HTTP wrappers.
* **New Hardware API:** Adds the Hardware API (`client.hardware.*`) to discover available hardware, filter by model compatibility, and compute effective hourly pricing from `cents_per_minute`.
* **Raw response and streaming helpers:** New `.with_raw_response` and `.with_streaming_response` helpers make it easier to debug, inspect headers and status codes, and stream completions via context managers with automatic cleanup.
* **Code interpreter sessions:** Adds session management for the code interpreter (`client.code_interpreter.sessions.*`), enabling multi-step, stateful code-execution workflows that were not possible in the legacy SDK.
* **High compatibility for core APIs:** Most core usage patterns, including `chat.completions`, `completions`, `embeddings`, `images.generate`, audio transcription/translation/speech, `rerank`, `fine_tuning.create/list/retrieve/cancel`, and `models.list`, are designed to be drop-in compatible between v1 and v2.
* **Targeted breaking changes:** Some APIs (Files, Batches, Endpoints, Evals, code interpreter, select fine-tuning helpers) have updated method names, parameters, or response shapes. These are fully documented in the Python SDK Migration Guide and Breaking Changes notes.
* **Migration resources:** A dedicated Python SDK Migration Guide is available with API-by-API before/after examples, a feature parity matrix, and troubleshooting tips to help teams smoothly transition from v1 to v2 during the RC period.

**December 8, 2025**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `mistralai/Ministral-3-14B-Instruct-2512`.

**November 10, 2025**

## New serverless models

The following models are now available on [serverless](serverless/models.md):

* `zai-org/GLM-4.6`.
* `moonshotai/Kimi-K2-Thinking`.

**November 3, 2025**

## Real-time text-to-speech and speech-to-text

Together AI expands audio capabilities with real-time streaming for both TTS and STT, new models, and speaker diarization.

* **Real-time text-to-speech:** WebSocket API for lowest-latency interactive applications.
* **New TTS models:** Orpheus 3B (`canopylabs/orpheus-3b-0.1-ft`) and Kokoro 82M (`hexgrad/Kokoro-82M`), supporting REST, streaming, and WebSocket endpoints.
* **Real-time speech-to-text:** WebSocket streaming transcription with Whisper for live audio applications.
* **Voxtral model:** New Mistral AI speech recognition model (`mistralai/Voxtral-Mini-3B-2507`) for audio transcriptions.
* **Speaker diarization:** Identify and label different speakers in audio transcriptions with a free `diarize` flag.
* **TTS WebSocket endpoint:** `/v1/audio/speech/websocket`.
* **STT WebSocket endpoint:** `/v1/realtime`.

See the [Text-to-speech guide](https://docs.together.ai/docs/inference/text-to-speech/overview.md) and [Speech-to-text guide](https://docs.together.ai/docs/inference/transcription/overview.md).

**October 31, 2025**

## Image model deprecations

The following image models have been deprecated and are no longer available:

* `black-forest-labs/FLUX.1-pro` (calls to FLUX.1-pro will now redirect to FLUX.1.1-pro).
* `black-forest-labs/FLUX.1-Canny-pro`.

**October 21, 2025**

## Video generation API and 40+ new image and video models

Together AI expands into multimedia generation with comprehensive video and image capabilities. [Read more](https://www.together.ai/blog/40-new-image-and-video-models).

* **New video generation API:** Create high-quality videos with models like OpenAI Sora 2, Google Veo 3.0, and Minimax Hailuo.
* **40+ image and video models:** Including Google Imagen 4.0 Ultra, Gemini Flash Image 2.5 (Nano Banana), ByteDance SeeDream, and specialized editing tools.
* **Unified platform:** Combine text, image, and video generation through the same APIs, authentication, and billing.
* **Production-ready:** Serverless endpoints with transparent per-model pricing and enterprise-grade infrastructure.
* **Video endpoints:** `/videos/create` and `/videos/retrieve`.
* **Image endpoint:** `/images/generations`.

**September 15, 2025**

## Improved batch inference API

* **Streamlined UI:** Create and track batch jobs in an intuitive interface. No complex API calls required.
* **Universal model access:** The batch inference API now supports all serverless models and private deployments, so you can run batch workloads on exactly the models you need.
* **Massive scale jump:** Rate limits are up from 10M to 30B enqueued tokens per model per user, a 3,000x increase. Need more? Together will work with you to customize.
* **Lower cost:** For most serverless models, the batch inference API runs at 50% the cost of the real-time API, making it the most economical way to process high-throughput workloads.

**September 13, 2025**

## Qwen3-Next-80B models

New Qwen3-Next-80B models are now available for both thinking and instruction tasks.

* Model ID: `Qwen/Qwen3-Next-80B-A3B-Thinking`.
* Model ID: `Qwen/Qwen3-Next-80B-A3B-Instruct`.

**September 10, 2025**

## Fine-tuning: new large models supported

Enhanced fine-tuning capabilities with expanded model support. [Read more](https://www.together.ai/blog/fine-tuning-updates-sept-2025).

* `openai/gpt-oss-120b`.
* `deepseek-ai/DeepSeek-V3.1`.
* `deepseek-ai/DeepSeek-V3.1-Base`.
* `deepseek-ai/DeepSeek-R1-0528`.
* `deepseek-ai/DeepSeek-R1`.
* `deepseek-ai/DeepSeek-V3-0324`.
* `deepseek-ai/DeepSeek-V3`.
* `deepseek-ai/DeepSeek-V3-Base`.
* `Qwen/Qwen3-Coder-480B-A35B-Instruct`.
* `Qwen/Qwen3-235B-A22B` (context length 32,768 for SFT and 16,384 for DPO).
* `Qwen/Qwen3-235B-A22B-Instruct-2507` (context length 32,768 for SFT and 16,384 for DPO).
* `meta-llama/Llama-4-Maverick-17B-128E`.
* `meta-llama/Llama-4-Maverick-17B-128E-Instruct`.
* `meta-llama/Llama-4-Scout-17B-16E`.
* `meta-llama/Llama-4-Scout-17B-16E-Instruct`.

## Fine-tuning: increased maximum context lengths

### DeepSeek models

* DeepSeek-R1-Distill-Llama-70B: SFT 8,192 → 24,576. DPO 8,192 → 8,192.
* DeepSeek-R1-Distill-Qwen-14B: SFT 8,192 → 65,536. DPO 8,192 → 12,288.
* DeepSeek-R1-Distill-Qwen-1.5B: SFT 8,192 → 131,072. DPO 8,192 → 16,384.

### Google Gemma models

* gemma-3-1b-it: SFT 16,384 → 32,768. DPO 16,384 → 12,288.
* gemma-3-1b-pt: SFT 16,384 → 32,768. DPO 16,384 → 12,288.
* gemma-3-4b-it: SFT 16,384 → 131,072. DPO 16,384 → 12,288.
* gemma-3-4b-pt: SFT 16,384 → 131,072. DPO 16,384 → 12,288.
* gemma-3-12b-pt: SFT 16,384 → 65,536. DPO 16,384 → 8,192.
* gemma-3-27b-it: SFT 12,288 → 49,152. DPO 12,288 → 8,192.
* gemma-3-27b-pt: SFT 12,288 → 49,152. DPO 12,288 → 8,192.

### Qwen models

* Qwen3-0.6B / Qwen3-0.6B-Base: SFT 8,192 → 32,768. DPO 8,192 → 24,576.
* Qwen3-1.7B / Qwen3-1.7B-Base: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen3-4B / Qwen3-4B-Base: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen3-8B / Qwen3-8B-Base: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen3-14B / Qwen3-14B-Base: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen3-32B: SFT 8,192 → 24,576. DPO 8,192 → 4,096.
* Qwen2.5-72B-Instruct: SFT 8,192 → 24,576. DPO 8,192 → 8,192.
* Qwen2.5-32B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 12,288.
* Qwen2.5-32B: SFT 8,192 → 49,152. DPO 8,192 → 12,288.
* Qwen2.5-14B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2.5-14B: SFT 8,192 → 65,536. DPO 8,192 → 16,384.
* Qwen2.5-7B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2.5-7B: SFT 8,192 → 131,072. DPO 8,192 → 16,384.
* Qwen2.5-3B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2.5-3B: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2.5-1.5B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2.5-1.5B: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2-72B-Instruct / Qwen2-72B: SFT 8,192 → 32,768. DPO 8,192 → 8,192.
* Qwen2-7B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2-7B: SFT 8,192 → 131,072. DPO 8,192 → 16,384.
* Qwen2-1.5B-Instruct: SFT 8,192 → 32,768. DPO 8,192 → 16,384.
* Qwen2-1.5B: SFT 8,192 → 131,072. DPO 8,192 → 16,384.

### Meta Llama models

* Llama-3.3-70B-Instruct-Reference: SFT 8,192 → 24,576. DPO 8,192 → 8,192.
* Llama-3.2-3B-Instruct: SFT 8,192 → 131,072. DPO 8,192 → 24,576.
* Llama-3.2-1B-Instruct: SFT 8,192 → 131,072. DPO 8,192 → 24,576.
* Meta-Llama-3.1-8B-Instruct-Reference: SFT 8,192 → 131,072. DPO 8,192 → 16,384.
* Meta-Llama-3.1-8B-Reference: SFT 8,192 → 131,072. DPO 8,192 → 16,384.
* Meta-Llama-3.1-70B-Instruct-Reference: SFT 8,192 → 24,576. DPO 8,192 → 8,192.
* Meta-Llama-3.1-70B-Reference: SFT 8,192 → 24,576. DPO 8,192 → 8,192.

### Mistral models

* mistralai/Mistral-7B-v0.1: SFT 8,192 → 32,768. DPO 8,192 → 32,768.
* teknium/OpenHermes-2p5-Mistral-7B: SFT 8,192 → 32,768. DPO 8,192 → 32,768.

## Fine-tuning: Hugging Face integrations

* Fine-tune any \< 100B parameter CausalLM from Hugging Face Hub.
* Support for DPO variants such as LN-DPO, DPO+NLL, and SimPO.
* Support fine-tuning with maximum batch size.
* Public `fine-tunes/models/limits` and `fine-tunes/models/supported` endpoints.
* Automatic filtering of sequences with no trainable tokens (e.g., if a sequence prompt is longer than the model's context length, the completion is pushed outside the window).

**September 9, 2025**

## Together instant clusters general availability

Self-service NVIDIA GPU clusters with API-first provisioning. [Read more](https://www.together.ai/blog/together-instant-clusters-ga).

* New API endpoints for cluster management:
  * `/v1/gpu_cluster`: Create and manage GPU clusters.
  * `/v1/shared_volume`: High-performance shared storage.
  * `/v1/regions`: Available data center locations.
* Support for NVIDIA Blackwell (HGX B200) and Hopper (H100, H200) GPUs.
* Scale from single-node (8 GPUs) to hundreds of interconnected GPUs.
* Pre-configured with Kubernetes, Slurm, and networking components.

**September 8, 2025**

## Serverless LoRA and dedicated model inference support for evaluations

You can now run evaluations:

* Using serverless LoRA models, including supported LoRA fine-tuned models. (Serverless LoRA inference has since been discontinued. Fine-tuned adapters are served through [dedicated endpoints](https://docs.together.ai/docs/fine-tuning/deployment.md).)
* Using [dedicated model inference](https://docs.together.ai/docs/dedicated-endpoints.md), including fine-tuned models deployed via dedicated endpoints.

**September 5, 2025**

## Kimi-K2-Instruct-0905

Upgraded version of Moonshot's 1 trillion parameter MoE model with enhanced performance. [Read more](https://www.together.ai/models/kimi-k2-0905).

* Model ID: `moonshot-ai/Kimi-K2-Instruct-0905`.

**August 27, 2025**

## DeepSeek-V3.1

Upgraded version of DeepSeek-R1-0528 and DeepSeek-V3-0324. [Read more](https://www.together.ai/blog/deepseek-v3-1-hybrid-thinking-model-now-available-on-together-ai).

* **Dual modes:** Fast mode for quick responses, and thinking mode for complex reasoning.
* **671B total parameters**, with 37B active parameters.
* Model ID: `deepseek-ai/DeepSeek-V3.1`.

## Model deprecations

The following models have been deprecated and are no longer available:

* `meta-llama/Llama-3.2-90B-Vision-Instruct-Turbo`.
* `black-forest-labs/FLUX.1-canny`.
* `meta-llama/Llama-3-8b-chat-hf`.
* `black-forest-labs/FLUX.1-redux`.
* `black-forest-labs/FLUX.1-depth`.
* `deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B`.
* `NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO`.
* `meta-llama/Llama-3.2-11B-Vision-Instruct-Turbo`.
* `meta-llama-llama-3-3-70b-instruct-lora`.
* `Qwen/Qwen2.5-14B`.
* `meta-llama/Llama-Vision-Free`.
* `Qwen/Qwen2-72B-Instruct`.
* `google/gemma-2-27b-it`.
* `meta-llama/Meta-Llama-3-8B-Instruct`.
* `perplexity-ai/r1-1776`.
* `nvidia/Llama-3.1-Nemotron-70B-Instruct-HF`.
* `Qwen/Qwen2-VL-72B-Instruct`.

**August 19, 2025**

## GPT-OSS fine-tuning support

Fine-tune OpenAI's open-source models to create domain-specific variants. [Read more](https://www.together.ai/blog/fine-tune-gpt-oss-models-into-domain-experts-together-ai).

* Supported models: `gpt-oss-20B` and `gpt-oss-120B`.
* Supports 16K context SFT and 8K context DPO.

**August 5, 2025**

## OpenAI GPT-OSS models

OpenAI's first open-weight models are now accessible through Together AI. [Read more](https://www.together.ai/blog/announcing-the-availability-of-openais-open-models-on-together-ai).

* Model IDs: `openai/gpt-oss-20b`, `openai/gpt-oss-120b`.

**July 29, 2025**

## VirtueGuard

Enterprise-grade guard model for safety monitoring with **8ms response time**. [Read more](https://www.together.ai/blog/virtueguard).

* Real-time content filtering and bias detection.
* Prompt injection protection.
* Model ID: `VirtueAI/VirtueGuard-Text-Lite`.

**July 28, 2025**

## Together Evaluations framework

Benchmarking platform using LLM-as-a-judge methodology for model performance assessment. [Read more](https://www.together.ai/blog/introducing-together-evaluations).

* Create custom LLM-as-a-judge evaluation suites for your domain.
* Supports `compare`, `classify`, and `score` functionality.
* Compare models, prompts, and LLM configs. Score and classify LLM outputs.

**July 25, 2025**

## Qwen3-Coder-480B

Agentic coding model with top SWE-Bench Verified performance. [Read more](https://www.together.ai/blog/qwen-3-coder).

* **480B total parameters**, with 35B active (MoE architecture).
* **256K context length** for entire codebase handling.
* **Leading SWE-Bench scores** on software engineering benchmarks.
* Model ID: `Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8`.

**July 17, 2025**

## NVIDIA HGX B200 hardware support

Record-breaking serverless inference speed for DeepSeek-R1-0528 using NVIDIA's Blackwell architecture. [Read more](https://www.together.ai/blog/fastest-inference-for-deepseek-r1-0528-with-nvidia-hgx-b200).

* Dramatically improved throughput and lower latency.
* Same API endpoints and pricing.
* Model ID: `deepseek-ai/DeepSeek-R1`.

**July 14, 2025**

## Kimi-K2-Instruct

Moonshot AI's 1 trillion parameter MoE model with frontier-level performance. [Read more](https://www.together.ai/blog/kimi-k2-leading-open-source-model-now-available-on-together-ai).

* Excels at tool use and multi-step tasks, with strong multilingual support.
* Strong agentic and function calling capabilities.
* Model ID: `moonshotai/Kimi-K2-Instruct`.

**July 10, 2025**

## Whisper speech-to-text APIs

High-performance audio transcription that's 15x faster than OpenAI, with support for files over 1 GB. [Read more](https://www.together.ai/blog/speech-to-text-whisper-apis).

* Multiple audio formats with timestamp generation.
* Speaker diarization and language detection.
* Use the `/audio/transcriptions` and `/audio/translations` endpoints.
* Model ID: `openai/whisper-large-v3`.

**July 8, 2025**

## SOC 2 Type II compliance certification

Achieved enterprise-grade security compliance through an independent audit of security controls. [Read more](https://www.together.ai/blog/soc-2-compliance).

* Simplified vendor approval and procurement.
* Reduced due diligence requirements.
* Support for regulated industries.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
