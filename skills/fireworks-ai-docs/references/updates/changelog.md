---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.fireworks.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Changelog

> Fireworks documentation changelog: recent additions, updates, and clarifications across serverless, fine-tuning, deployments, integrations, and API reference.

All

**2026-12-24**

Platform

# Nexus Max and Ultra plans, and model choice on every plan

Nexus has two new [plans](https://docs.fireworks.ai/nexus/plans.md) for individuals: **Max** (\$24 per month) with 3× the usage of Pro, and **Ultra** (\$80 per month) with 10×.

You can now also choose a specific [open model](https://docs.fireworks.ai/nexus/open-models.md) on every plan. Nexus Auto is still the default.

**2026-12-22**

Inference

# GLM 5.3 Flash Ultra-fast (preview)

Ultra-fast is now available in Preview for **[GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash)**. Ultra-fast variants aim for 3-6x generation speed, and up to 8x for agentic coding tasks, with the same model and quality. To use it, set `model` to `accounts/fireworks/routers/glm-5p3-flash-ultrafast`.

It is priced at \$0.375 input / \$0.075 cached input / \$1.25 output per 1M tokens. While in Preview, it uses ceilings of 21.6M Total Prompt TPM, 5.4M Uncached Prompt TPM, and 216k Generated TPM. Preview modes are under active development and may change quickly. See [Serverless Modes](https://docs.fireworks.ai/serverless/serverless-modes.md), [Serverless pricing](../serverless/pricing.md), and [Serverless rate limits](../serverless/rate-limits.md#models-by-tier).

**2026-12-14**

Training

# Serverless Training deprecation: GLM 5.3

**[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** is removed from the shared Serverless Training pool effective December 14, 2026. We notified active users on November 30.

Migrate Serverless Training workloads to **[GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash)** or **[DeepSeek V4.1 Flash 1017](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash-1017)**. Models you've already promoted keep working.

This change applies only to Serverless Training. GLM 5.3 remains available for inference and on dedicated LoRA shapes through the Training API. Check the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-12-09**

Inference

# Spot now available on 8 more models and on US-only Serverless

Spot is now available on **GLM 5.3 Flash**, **Kimi K3.1 Pro**, **HY4 Flash**, **Inkling 2 Mini**, **Muse Spark Open**, **Nemotron 3 Ultra**, **Nemotron 3.5 Lightning 30B A3B**, and **Qwen 4 Max** at 50% of the Standard price. On [US-only Serverless](https://docs.fireworks.ai/serverless/us-only-serverless.md), Spot is available on **Kimi K3**, **DeepSeek V4.1 Flash**, **DeepSeek V4.1 Flash 1017**, **GLM 5.3**, and **GLM 5.3 Flash**. See [Spot Serverless](https://docs.fireworks.ai/guides/spot-serverless.md).

**2026-12-09**

Inference

# Specialized Model Inference is generally available

[Specialized Model Inference](https://docs.fireworks.ai/serverless/specialized-model-inference/overview.md) is now generally available to every account, with no access request. Load your LoRA adapters onto shared serverless GPUs, call them like any serverless model, and pay per token at the base model's price, with no charge for loading or idle time.

* **Base models:** GLM 5.3 Flash, Kimi K3, and Muse Glimmer 30B, with LoRA rank up to 64.
* **Limit:** each account can load up to 3 adapters per base model at a time.
* **Any compatible adapter:** load adapters trained on Fireworks or imported from elsewhere.

See [Supported models and limits](https://docs.fireworks.ai/serverless/specialized-model-inference/overview.md#supported-models-and-limits) and [Pricing](https://docs.fireworks.ai/serverless/specialized-model-inference/overview.md#pricing).

**2026-12-02**

Platform

# Custom model uploads: server-side validation and resumable uploads

Uploaded models now move to `VALIDATING` while Fireworks checks the files, then to `READY` or `FAILED`. A `FAILED` model keeps the reason in its `status` field. Validation runs on the server, so it finishes even if your connection drops.

In firectl 1.8.29 and later, you can resume an interrupted upload, and a failed validation exits with a nonzero code and prints the command to run next. Run `sudo firectl upgrade` to update. See [Uploading custom models](https://docs.fireworks.ai/models/uploading-custom-models.md) and [Upload via REST API](https://docs.fireworks.ai/models/uploading-custom-models-api.md).

**2026-12-01**

Inference

# Spot now available on Kimi K3, DeepSeek V4.1 Flash, and DeepSeek V4.1 Flash 1017

Spot is now available on **Kimi K3**, **DeepSeek V4.1 Flash**, and **DeepSeek V4.1 Flash 1017** at 50% of the Standard price. See [Spot Serverless](https://docs.fireworks.ai/guides/spot-serverless.md).

**2026-11-25**

Inference

# Kimi K3.1 Pro Ultra-fast (preview)

Ultra-fast is now available in Preview for **Kimi K3.1 Pro**. Ultra-fast variants aim for 3-6x generation speed, and up to 8x for agentic coding tasks, with the same model and quality. To use it, set `model` to `accounts/fireworks/routers/kimi-k3p1-pro-ultrafast`.

It is priced at \$5.00 input / \$0.50 cached input / \$25.00 output per 1M tokens. While in Preview, it uses ceilings of 21.6M Total Prompt TPM, 5.4M Uncached Prompt TPM, and 216k Generated TPM. Preview modes are under active development and may change quickly. See [Serverless Modes](https://docs.fireworks.ai/serverless/serverless-modes.md), [Serverless pricing](../serverless/pricing.md), and [Serverless rate limits](../serverless/rate-limits.md#models-by-tier).

**2026-11-25**

Inference

# Flex tier now available for GLM 5.3 and GLM 5.3 Flash at 50% off Standard

See [Serverless modes](https://docs.fireworks.ai/serverless/serverless-modes.md#flex) for the Flex model IDs and [Serverless pricing](../serverless/pricing.md) for rates.

**2026-11-25**

Inference

# Ultra-fast is now generally available

**Ultra-fast** is out of Preview and generally available for **DeepSeek V4.1 Flash 1017**. Ultra-fast variants aim for 3-6x generation speed, and up to 8x for agentic coding tasks. Like Fast, it is not a different model, so output quality is the same.

To use it, set `model` to `accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast`. Ultra-fast now shares the rate limits of the standard model, so DeepSeek V4.1 Flash 1017 Ultra-fast uses the Small tier ceilings. Ultra-fast is still priced at a premium.

See [Serverless Modes](https://docs.fireworks.ai/serverless/serverless-modes.md), [Serverless pricing](../serverless/pricing.md), and [Serverless rate limits](../serverless/rate-limits.md#models-by-tier).

**2026-11-25**

Inference

# Tripled serverless rate limits for medium and large models

We tripled the adaptive rate-limit ceilings and starting limits for **Medium** and **Large** serverless models.

The Medium tier now has these ceilings:

* **Total Prompt TPM:** 129.6M
* **Uncached Prompt TPM:** 32.4M
* **Generated TPM:** 1.296M

The Large tier now has these ceilings:

* **Total Prompt TPM:** 64.8M
* **Uncached Prompt TPM:** 16.2M
* **Generated TPM:** 648k

This applies to Large-tier models such as [Kimi K3](https://app.fireworks.ai/models/fireworks/kimi-k3) and [Qwen 4 Max](https://app.fireworks.ai/models/fireworks/qwen4-max), and to Medium-tier models such as [Muse Spark Open](https://app.fireworks.ai/models/fireworks/muse-spark-open). Small model ceilings are unchanged.

See [Serverless rate limits](../serverless/rate-limits.md#model-size-tiers) for the full tier table.

**2026-11-24**

Inference

# New Serverless mode: Spot

**Spot** runs the same models through the same API at **50% of the Standard price**. It's for work that doesn't need an immediate answer, such as evals, data generation, background and batch-style jobs, and routers.

Spot is available for **GLM 5.3**, with more serverless models to follow. To use it, set `service_tier: "spot"` with `accounts/fireworks/models/glm-5p3`, or set `model` to `accounts/fireworks/models/glm-5p3-spot`. GLM 5.3 on Spot is priced at \$0.70 input / \$0.13 cached input / \$2.20 output per 1M tokens.

Spot is available to Tier 3+ and Enterprise accounts. Availability is best-effort, with no availability guarantee: under high load, Spot is served after other traffic, and throughput can drop to zero. Fireworks doesn't fall back to Standard automatically. See [Spot Serverless](https://docs.fireworks.ai/guides/spot-serverless.md), [Serverless Modes](https://docs.fireworks.ai/serverless/serverless-modes.md), and [Serverless pricing](../serverless/pricing.md).

**2026-11-15**

Training

# Dataset creation, upload, and download APIs retired

Fireworks no longer stores new datasets. Creating, updating, uploading, validating, previewing, splitting, and downloading datasets now return `501 Not Implemented` across the REST/gRPC API, `firectl`, and the Python SDK.

* **What remains available:** [List Datasets](https://docs.fireworks.ai/api-reference/list-datasets.md), [Get Dataset](https://docs.fireworks.ai/api-reference/get-dataset.md), and [Delete Dataset](https://docs.fireworks.ai/api-reference/delete-dataset.md) (`firectl dataset list`, `firectl dataset get`, and `firectl dataset delete`) remain active so you can inspect metadata for and delete existing dataset records.
* **Training:** Load and tokenize training data directly from local files or your own cloud storage with the [Training API](https://docs.fireworks.ai/fine-tuning/training-api/introduction.md) — no dataset resource is created or stored on Fireworks. See [Migrate from Managed Training](https://docs.fireworks.ai/fine-tuning/migrate-from-managed-training.md).
* **Batch workloads:** Run bulk asynchronous workloads from local JSONL files on preemptible deployments. See [Migrate from Batch API](https://docs.fireworks.ai/guides/batch-migration.md).

**2026-11-04**

Training

# Cookbook migration and first PyPI release

The public cookbook now lives at [`fw-ai-external/cookbook`](https://github.com/fw-ai-external/cookbook). Use this repository for recipes, case studies, notebooks, and coding-agent skills.

[`fireworks-training-cookbook` 2026.11.5.1](https://pypi.org/project/fireworks-training-cookbook/2026.11.5.1/) is available on PyPI for Python 3.11 or newer. Install its released recipes and utilities with:

```bash theme={null}
python -m pip install --upgrade fireworks-training-cookbook
```

Python imports remain `training.*`. The [Fireworks Python SDK](https://github.com/fw-ai-external/python-sdk) is released separately as [`fireworks-ai` 1.2.31](https://pypi.org/project/fireworks-ai/1.2.31/).

See [Cookbook installation and migration](https://docs.fireworks.ai/fine-tuning/training-api/cookbook/overview.md#installation) for pinned releases, editable installs, and updating an existing checkout. [Agent skill install commands](https://docs.fireworks.ai/fine-tuning/agent/use-with-coding-agents.md) now point to the new repository.

**2026-11-03**

Inference

# New Serverless mode: Ultra-fast (preview)

**Ultra-fast** is a new high-speed Serverless mode, now in Preview, for highly latency-sensitive applications. Ultra-fast variants aim for 6-8x generation speed, and up to 10x for agentic coding tasks. Like Fast, it is not a different model, so output quality is the same.

Ultra-fast is available for **DeepSeek V4.1 Flash 1017**. To use it, set `model` to `accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast`. Priority tier is not available for Ultra-fast.

Ultra-fast is priced at a premium and has lower rate limits than the standard model. Preview modes are under active development and may change quickly. See [Serverless Modes](https://docs.fireworks.ai/serverless/serverless-modes.md), [Serverless pricing](../serverless/pricing.md), and [Serverless rate limits](../serverless/rate-limits.md#models-by-tier).

**2026-11-02**

Training

# Serverless Training deprecation: DeepSeek V4 Flash (0731)

**[DeepSeek V4 Flash (0731)](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-0731)** is removed from the shared Serverless Training pool effective November 2, 2026.

Migrate Serverless Training workloads to **[DeepSeek V4.1 Flash 1017](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash-1017)**.

This change applies only to Serverless Training. DeepSeek V4 Flash (0731) remains available on dedicated LoRA shapes through Managed Training and the Training API. Check the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-10-27**

Inference

# New model on Serverless: Rune 26B-A4B

**[Rune 26B-A4B](https://app.fireworks.ai/models/fireworks/rune)** is now available on Serverless. It's a System One decision model, so it doesn't reason and doesn't generate text. You send a document and up to 256 typed questions about it, and it returns a calibrated probability for each answer from a single read. Questions can be multiple choice, true/false, or a graded scale. Output tokens are always zero, so you're billed for input only.

Call `accounts/fireworks/models/rune` through the [System One decisions API](https://docs.fireworks.ai/api-reference/post-systemone.md) or the [OpenAI-compatible Decisions API](https://docs.fireworks.ai/api-reference/post-decisions.md). It accepts text only, up to 262K context. Rates are on [Serverless pricing](../serverless/pricing.md).

**2026-10-21**

Training

# Training SDK 1.2.30: clearer TITO errors and trajectory discard

**`fireworks-ai` 1.2.30** and the updated [Fireworks Cookbook](https://github.com/fw-ai-external/cookbook) complete the changes to how [TITO sidecars](https://docs.fireworks.ai/fine-tuning/training-api/cookbook/agentic-rl.md) handle failed agent turns, which began in 1.2.27. If you run agentic RL with TITO, upgrade both; the latest cookbook requires 1.2.30.

```bash theme={null}
pip install --upgrade "fireworks-ai[training]>=1.2.30"
```

## **Errors identify their source**

Before 1.2.27, the sidecar returned HTTP 502 for two failures that weren't server-side: `tito_model_malformed_output` (unparseable model output) and `tito_upstream_error` (any sampling exception, including client timeouts and dropped connections). They are replaced by:

* **`tito_sdk_parse_error`** (422): the output couldn't be parsed into an assistant or tool message. Includes a stable `parser_reason_code`, finish reason, and token counts.
* **`tito_server_http_error`:** the server returned an error, passed through with its real status, request ID, and retry details.
* **`tito_server_stream_error`:** the inference stream reported a failure, even after HTTP 200, so the turn is rejected before it can become training data.
* **`tito_transport_error`** (502, or 504 on timeout): the connection failed or timed out.

Responses also carry `x-fireworks-error-origin` and `x-fireworks-error-code` headers. Requests to a closing or closed trajectory return `tito_trajectory_closed` (410) with the reason it ended.

## **Unparseable trajectories are discarded**

A parse failure makes the whole trajectory untrainable, including earlier successful turns. The cookbook RL loop drops it without retrying or stopping the run, and other rollouts continue. Parse failures don't count toward the infrastructure circuit breaker, which now classifies transient failures more accurately and reports failure counts by reason. Watch `producer/discard_errors_total`: if most trajectories are discarded, a step can be left with no usable samples.

## **Failure traces are saved locally**

Each failed trajectory leaves a private JSONL trace (request, prepared token IDs, raw completion, exception chain) in `fireworks-tito-traces` under the system temp directory, capped at 256 MiB. Traces from clean trajectories are deleted, and failures rejected by cookbook adapters use the same location and limits. To move or disable capture, pass `failure_trace_config=TITOFailureTraceConfig(...)` to `TITOSidecar`. If a trace can't be written, the original rollout error is still reported. A trace shows whether the model, tokenizer, or renderer caused a parse failure; it contains raw prompts and completions, so review it before sharing.

## **Image inputs for `FiretitanSamplingClient.sample`**

Since 1.2.27, `sample` and `sample_async` take a keyword-only `images=` list of base64 data URLs for token prompts with one placeholder per image. Prompts with unprojected image chunks are rejected so sampler-owned delimiters aren't duplicated.

See the cookbook's [TITO failure debugging reference](https://github.com/fw-ai-external/cookbook/blob/main/skills/debug/references/tito-failures.md) for every error code and how to read a trace.

**2026-10-19**

Inference

# Upcoming Serverless deprecation: GPT OSS 120B, Inkling, Nemotron, and US endpoints for MiniMax M3 and GLM 5.3 Flash

> [!NOTE]
>
> **Updated December 7, 2026:** The decommission date moved to **November 20, 2026**. [GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash) (US endpoint), NVIDIA Nemotron 3 Ultra, and NVIDIA Nemotron 3.5 Lightning 30B A3B are no longer being deprecated and remain available on serverless.

Several Serverless models will be decommissioned on **November 7, 2026** to better serve newer, higher-performance replacements. This applies **only to serverless inference**. **Dedicated deployments and Reserved Throughput are unaffected.**

## **Action required**

If you use any of the models below on serverless, migrate to a recommended replacement **before November 7, 2026**. After that date, they will no longer be available via serverless endpoints.

## **Recommended migrations**

* **[GPT OSS 120B](https://app.fireworks.ai/models/fireworks/gpt-oss-120b)** — move to a dedicated deployment of **GPT OSS 120B**
* **Inkling** — migrate to **Muse Spark Open** (US endpoint, 50% US regional premium waived)
* **[NVIDIA Nemotron 3 Ultra](https://app.fireworks.ai/models/fireworks/nemotron-3-ultra-nvfp4)** — move to a dedicated deployment of **Nemotron Super VL** (**Update:** no longer being deprecated; remains available on serverless.)
* **[NVIDIA Nemotron 3.5 Lightning 30B A3B](https://app.fireworks.ai/models/fireworks/nemotron-lightning-3p5-30b-a3b)** — move to a dedicated deployment of **Nemotron Super VL** (**Update:** no longer being deprecated; remains available on serverless.)
* **[MiniMax M3](https://app.fireworks.ai/models/fireworks/minimax-m3) (US endpoint only)** — migrate to **DeepSeek V4.1 Flash 1017 (US endpoint)**. The global MiniMax M3 endpoint remains available.
* **[GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash) (US endpoint only)** — migrate to **DeepSeek V4.1 Flash 1017 (US endpoint)**. The global GLM 5.3 Flash endpoint remains available. (**Update:** no longer being deprecated; remains available on serverless.)

[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3) and [DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash) are not affected and remain available on serverless.

## **New models on Serverless**

* **DeepSeek V4.1 Flash 1017:** `accounts/fireworks/models/deepseek-v4p1-flash-1017`
* **DeepSeek V4.1 Flash 1017 (US endpoint):** `accounts/fireworks/routers/deepseek-v4p1-flash-1017-us` ([US-only Serverless](https://docs.fireworks.ai/serverless/us-only-serverless.md))
* **Muse Spark Open** (US endpoint, 50% US regional premium waived): `accounts/fireworks/models/muse-spark-open`
* **MiniMax M3.1:** coming to serverless after its open-source release, expected Friday, October 23

If you want to switch to a dedicated deployment, see the [Serverless model list](https://fireworks.ai/models?modelTypes=Serverless) and the [on-demand deployment quickstart](https://docs.fireworks.ai/getting-started/ondemand-quickstart.md).

**2026-10-18**

Training

# Upcoming Serverless Training deprecation: DeepSeek V4 Flash (0731)

On **November 2, 2026**, **[DeepSeek V4 Flash (0731)](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-0731)** will be removed from the shared Serverless Training pool. This change applies only to Serverless Training.

If you train DeepSeek V4 Flash (0731) on Serverless Training, migrate to **[DeepSeek V4.1 Flash 1017](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash-1017)** before November 2, 2026.

**2026-10-18**

Training

# New Serverless Training model: DeepSeek V4.1 Flash 1017

**[DeepSeek V4.1 Flash 1017](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash-1017)** is now available for LoRA workloads on the shared Serverless Training pool, with up to 262K context. It's available on Serverless Training only: Managed Training and the Dedicated Training API don't support it yet.

See the [Serverless Training guide](https://docs.fireworks.ai/fine-tuning/training-api/serverless.md) for setup and the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-10-18**

Training

# New training model: NVIDIA Nemotron 3.5 Super VL

**[NVIDIA Nemotron 3.5 Super VL 120B A12B](https://app.fireworks.ai/models/fireworks/nvidia-nemotron-3p5-super-vl-120b-a12b-bf16)** is now available for training on all three surfaces, with up to 262K context:

* **[Managed Training](https://docs.fireworks.ai/fine-tuning/managed-finetuning-intro):** LoRA SFT and DPO
* **[Dedicated Training API](https://docs.fireworks.ai/fine-tuning/training-api/dedicated.md):** LoRA and full-parameter training, including RL
* **[Serverless Training](https://docs.fireworks.ai/fine-tuning/training-api/serverless.md):** LoRA on the shared pool, billed per token

See the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability and training shapes.

**2026-10-18**

Inference

# Expanded small serverless rate-limit tier

The **Small** serverless model tier now includes models with fewer than **800B total parameters**, up from 600B. The **Medium** tier now covers models from **800B to less than 1.6T**.

This moves models such as [GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3) into the Small tier. The ceiling values for each tier are unchanged. See [Serverless rate limits](../serverless/rate-limits.md#model-size-tiers) for the current thresholds and ceilings.

**2026-10-15**

Training

# New Serverless Training model: Muse Spark Open

**[Muse Spark Open](https://app.fireworks.ai/models/fireworks/muse-spark-open-nvfp4)** is now available for LoRA workloads on the shared Serverless Training pool, with up to 262K context. Use `accounts/fireworks/models/muse-spark-open-nvfp4` as the base model.

See the [Serverless Training guide](https://docs.fireworks.ai/fine-tuning/training-api/serverless.md) for setup and the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-10-07**

Inference

# Doubled serverless rate limits for small models

We doubled the adaptive rate-limit ceilings for **Small** serverless models.

The Small tier now has these ceilings:

* **Total Prompt TPM:** 216M
* **Uncached Prompt TPM:** 54M
* **Generated TPM:** 2.16M

Medium and Large model ceilings are unchanged. [Serverless rate limits](../serverless/rate-limits.md) now also lists which tier each Serverless model falls in.

**2026-10-02**

Inference

# Higher serverless rate limits for small models

We increased the adaptive rate-limit ceilings for **Small** serverless models and expanded the Small tier.

The Small tier now has these ceilings:

* **Total Prompt TPM:** 108M
* **Uncached Prompt TPM:** 27M
* **Generated TPM:** 1.08M

This applies to Small-tier serverless models such as [GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash), [DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash), and [OpenAI GPT OSS 120B](https://app.fireworks.ai/models/fireworks/gpt-oss-120b). Medium and Large model ceilings are unchanged.

See [Serverless rate limits](../serverless/rate-limits.md) for the full tier table.

**2026-10-01**

Training

# Managed RFT is paused; try RL on the Training API

**Managed reinforcement fine-tuning (RFT) is paused.** Managed Training no longer accepts new RFT jobs from the Fireworks UI, `firectl`, or the REST API. Existing jobs stay visible in your dashboard, and models you already trained with managed RFT keep serving.

Try RL on the [Training API](https://docs.fireworks.ai/fine-tuning/training-api/introduction.md), where you write the rollout and training loop yourself and Fireworks runs the GPUs. Compared with managed RFT, you also get:

* **Full-parameter RL** on most current models, not just LoRA
* **The training shape's full context length**, up to 524K tokens, instead of managed RFT's fixed 32K limit
* **Other methods** such as on-policy distillation (OPD) and custom objectives

Your evaluator logic carries over. Start with [Cookbook: Reinforcement Learning](https://docs.fireworks.ai/fine-tuning/training-api/cookbook/rl.md).

**Managed SFT and DPO are unaffected.**

## Models no longer available for fine-tuning

The 70 models below were tunable only through managed RFT. With managed RFT paused, none of them can be fine-tuned on Fireworks anymore, and they no longer appear on the [Models](https://docs.fireworks.ai/fine-tuning/models.md) page. Inference on these models is not affected by this change.

> [accordion] Full list (70 models)
>
> * **DeepSeek:** `deepseek-r1`, `deepseek-r1-basic`, `deepseek-r1-0528`, `deepseek-r1-0528-distill-qwen3-8b`, `deepseek-r1-distill-llama-8b`, `deepseek-r1-distill-llama-70b`, `deepseek-r1-distill-qwen-14b`, `deepseek-r1-distill-qwen-32b`, `deepseek-v3`, `deepseek-v3-0324`, `deepseek-v3p1`, `deepseek-v3p1-terminus`, `deepseek-prover-v2`, `deepseek-coder-1b-base`
> * **Kimi:** `kimi-k2-instruct`, `kimi-k2-instruct-0905`, `kimi-k2-thinking`
> * **GLM:** `glm-4p5`, `glm-4p6`, `glm-4p7`
> * **Qwen 3:** `qwen3-1p7b`, `qwen3-30b-a3b`, `qwen3-30b-a3b-thinking-2507`, `qwen3-235b-a22b`, `qwen3-235b-a22b-thinking-2507`, `qwen3-coder-30b-a3b-instruct`, `qwen3-vl-30b-a3b-instruct`, `qwen3-vl-30b-a3b-thinking`, `qwen3-vl-235b-a22b-instruct`, `qwen3-vl-235b-a22b-thinking`
> * **Qwen 2.5 and QwQ:** `qwen2p5-14b`, `qwen2p5-14b-instruct`, `qwen-v2p5-14b-instruct`, `qwen2p5-32b`, `qwen2p5-coder-14b`, `qwen2p5-coder-14b-instruct`, `qwen2p5-coder-32b`, `qwen2p5-coder-32b-instruct`, `qwen2p5-coder-32b-instruct-32k-rope`, `qwen2p5-coder-32b-instruct-64k`, `qwen2p5-coder-32b-instruct-128k`, `qwen2p5-vl-7b-instruct`, `qwq-32b`, `qwen-qwq-32b-preview`
> * **Llama:** `llama-v3-8b`, `llama-v3-8b-instruct`, `llama-v3-8b-instruct-hf`, `llama-v3-70b-instruct`, `llama-v3-70b-instruct-hf`, `llama-v3p1-70b-instruct`, `llama-v3p1-nemotron-70b-instruct`, `llama-v3p2-1b`, `llama-v3p2-1b-instruct`, `llama-guard-2-8b`, `llama-guard-3-1b`, `llama-guard-3-8b`
> * **gpt-oss:** `gpt-oss-20b`, `gpt-oss-120b`, `gpt-oss-safeguard-20b`, `gpt-oss-safeguard-120b`
> * **Gemma:** `gemma-3-27b-it`
> * **Other:** `cogito-v1-preview-llama-8b`, `cogito-v1-preview-llama-70b`, `cogito-v1-preview-qwen-14b`, `cogito-v1-preview-qwen-32b`, `fare-20b`, `firefunction-v2`, `kat-dev-32b`, `mirothinker-1p7`, `rolm-ocr`

**2026-10-01**

Inference

# Serverless pricing update: DeepSeek V4.1 Flash

On **October 1, 2026 at 00:00 UTC**, serverless pricing for [DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash) changes (uncached input / cached input / output price per 1M tokens):

* **Standard:** \$0.22 / \$0.007 / \$0.66 → **\$0.30 / \$0.006 / \$1.20**
* **Priority:** \$0.275 / \$0.00875 / \$0.825 → **\$0.375 / \$0.0075 / \$1.50**

This adjustment brings our pricing in line with current market rates for this model. It applies only to serverless usage. If you run DeepSeek V4.1 Flash on a dedicated deployment or use Reserved Throughput, your pricing is unaffected.

We are also rolling out infrastructure improvements designed to improve cache hit rate, minimize cost per task, and deliver a faster, more reliable experience across the board.

See [Serverless pricing](../serverless/pricing.md) for the full rate card.

**2026-09-28**

Training

# New training model: DeepSeek V4.1 Flash

**[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)** is now available for LoRA training on the [Dedicated Training API](https://docs.fireworks.ai/fine-tuning/training-api/dedicated.md), with up to 262K context. It's a strong base for agentic coding, terminal automation, and tool use. SFT is supported at launch, and RL support is coming soon.

See the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-09-26**

Inference

# Serverless deprecation: DeepSeek V4 Pro (0813), DeepSeek V4 Flash (0731), and related models

The serverless deprecation announced for **September 25, 2026** is now in effect. The models below are no longer available on public serverless, including Fast and US-only serverless endpoints where those existed. Dedicated deployments are unaffected.

## **Recommended migrations**

* **[DeepSeek V4 Pro (0813)](https://app.fireworks.ai/models/fireworks/deepseek-v4-pro-0813)** — migrate to **[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)**
* **[DeepSeek V4 Flash (0731)](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-0731)** — migrate to **[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)**
* **[DeepSeek V4 Flash Vision Exp](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-vision-exp)** — migrate to **[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)**
* **[Muse Glimmer 30B](https://app.fireworks.ai/models/fireworks/muse-glimmer-30b)** — migrate to **[NVIDIA Nemotron 3.5 Lightning 30B A3B](https://app.fireworks.ai/models/fireworks/nemotron-lightning-3p5-30b-a3b)**
* **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)** — migrate to **[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** or **[Kimi K3](https://app.fireworks.ai/models/fireworks/kimi-k3)**
* **[Kimi K2.7 Code](https://app.fireworks.ai/models/fireworks/kimi-k2p7-code)** — migrate to **[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** or **[Kimi K3](https://app.fireworks.ai/models/fireworks/kimi-k3)**
* **[GLM 5.2](https://app.fireworks.ai/models/fireworks/glm-5p2)**, including **GLM 5.2 Fast**, **GLM 5.2 Fast US**, and **GLM 5.2 US** — migrate to **[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)**

See [Serverless pricing](../serverless/pricing.md) and [Which model should I use?](https://docs.fireworks.ai/guides/recommended-models.md).

**2026-09-22**

Training

# New Serverless Training model: GLM 5.3 Flash

**[GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash)** is now available for LoRA workloads on the shared Serverless Training pool, with up to 200K context and both text and vision inputs.

See the [Serverless Training guide](https://docs.fireworks.ai/fine-tuning/training-api/serverless.md) for setup and the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-09-16**

Training

# New Serverless Training model: GLM 5.3

**[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** is now available for LoRA workloads on the shared Serverless Training pool, with up to 262K context. There's no capacity to reserve and you pay per token. Move the same loop to [Dedicated Training](https://docs.fireworks.ai/fine-tuning/training-api/dedicated.md) for your most demanding workloads.

See the [Serverless Training guide](https://docs.fireworks.ai/fine-tuning/training-api/serverless.md) for setup and the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-09-16**

Platform

# New deployment creation flags: `deploymentShape: "default"` and `acceptShapelessRisk`

Two new options are available on the [Create Deployment](https://docs.fireworks.ai/api-reference/create-deployment.md) API, in firectl (`--deployment-shape default` / `--accept-shapeless-risk`), and in the Python SDK (`deployment_shape="default"` / `accept_shapeless_risk=True`):

* **`deploymentShape: "default"`** — Fireworks picks a validated deployment shape for the model and creates the deployment from it. If every compatible shape conflicts with fields in your request, the request fails with an error naming the conflicting fields and compatible shapes; the pick never silently overrides your settings or falls back to creating without a shape.
* **`acceptShapelessRisk=true`** — an explicit opt-out that creates the deployment without a shape, preserving current behavior. It cannot be combined with a shape.

Deployments created without a shape skip shape validation and are the most common cause of failed deployment creations. Enforcement is coming soon: shapeless creation will then require the explicit opt-in, so start passing a shape (or `default`) now. The opt-out is for advanced users only. If you have a workload no existing shape covers, [contact us](https://fireworks.ai/contact) and we'll help you find or add one.

**2026-09-13**

Training

# New training model: GLM 5.3 Flash

**[GLM 5.3 Flash](https://app.fireworks.ai/models/fireworks/glm-5p3-flash)** is now available for LoRA training on the [Dedicated Training API](https://docs.fireworks.ai/fine-tuning/training-api/dedicated.md), including vision training, with up to 262K context. It performs well on agentic coding, document analysis, and tool use, and is cost-efficient to serve.

See the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-09-12**

Inference

# Upcoming Serverless deprecation: older DeepSeek, GLM, Muse, and Kimi models

Several older Serverless models will be decommissioned on **September 25, 2026** to better serve newer, higher-performance replacements. This applies **only to serverless endpoints**, including Fast and US-only Serverless endpoints for models that have those variants. **Dedicated deployments are unaffected.**

## **Action required**

If you use any of the models below on serverless, migrate to a recommended replacement **before September 25, 2026**. After that date, they will no longer be available via serverless endpoints.

## **Recommended migrations**

* **[DeepSeek V4 Flash (0731)](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-0731)** — migrate to **[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)**
* **[DeepSeek V4 Pro (0813)](https://app.fireworks.ai/models/fireworks/deepseek-v4-pro-0813)** — migrate to **[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)**
* **[DeepSeek V4 Flash Vision Exp](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-vision-exp)** — migrate to **[DeepSeek V4.1 Flash](https://app.fireworks.ai/models/fireworks/deepseek-v4p1-flash)**
* **[GLM 5.2](https://app.fireworks.ai/models/fireworks/glm-5p2)** — migrate to **[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)**
* **[Muse Glimmer 30B](https://app.fireworks.ai/models/fireworks/muse-glimmer-30b)** — migrate to **[NVIDIA Nemotron 3.5 Lightning 30B A3B](https://app.fireworks.ai/models/fireworks/nemotron-lightning-3p5-30b-a3b)**
* **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)** — migrate to **[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** or **[Kimi K3](https://app.fireworks.ai/models/fireworks/kimi-k3)**
* **[Kimi K2.7 Code](https://app.fireworks.ai/models/fireworks/kimi-k2p7-code)** — migrate to **[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** or **[Kimi K3](https://app.fireworks.ai/models/fireworks/kimi-k3)**

On official benchmarks, DeepSeek V4.1 Flash outperforms DeepSeek V4 Pro (0813). DeepSeek V4.1 Flash is also multimodal, with the same vision capability as DeepSeek V4 Flash Vision Exp.

If you want to switch to a dedicated deployment, see the [Serverless model list](https://fireworks.ai/models?modelTypes=Serverless) and the [on-demand deployment quickstart](https://docs.fireworks.ai/getting-started/ondemand-quickstart.md).

**2026-09-09**

Training

# Training cost estimator

The new [training cost estimator](https://docs.fireworks.ai/fine-tuning/cost-estimator.md) helps you estimate what a training job will cost before you run it.

Managed and Serverless estimates use published per-token rates. Dedicated estimates use allocated GPU-hour rates. Planning estimates are not quotes.

**2026-09-09**

Training

# Training skill for coding agents

A new Fireworks training skill is available for Claude Code, Cursor, Codex, and other compatible coding agents. Describe a training goal in plain language to plan a run, estimate cost, and wait for approval before spend.

See [Agent Skills](https://docs.fireworks.ai/fine-tuning/agent/use-with-coding-agents.md) for install commands.

**2026-09-08**

Platform

# Deployment tags and annotation API changes

Deployment tags are customer-managed entries stored in a deployment's `annotations` map. firectl presents logical keys such as `environment`; the REST API represents the same key as `custom/environment`.

* **firectl:** Version 1.8.3 adds `deployment tag set`, `unset`, and `list`, including atomic batch operations.
* **REST writes:** Customer-managed annotation keys must begin with `custom/`. Bare keys now return HTTP `403` (`PERMISSION_DENIED`).
* **REST reads:** For regular account users, `GetDeployment` and `ListDeployments` return only `custom/*` annotation entries. Keys outside that namespace are omitted without an error.

Existing stored annotations were not rewritten. Clients using a bare key such as `environment` should set `custom/environment` and update reads to use that canonical key.

See [Deployment Tags](https://docs.fireworks.ai/deployments/deployment-tags.md) for commands, REST examples, validation rules, and migration guidance.

**2026-09-07**

Training

# New training model: GLM 5.3

**[GLM 5.3](https://app.fireworks.ai/models/fireworks/glm-5p3)** is now available for LoRA training on the [Dedicated Training API](https://docs.fireworks.ai/fine-tuning/training-api/dedicated.md), with up to 204K context. It's built for complex coding and long-horizon agents.

See the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-09-01**

Inference

# Serverless rate limit ceilings now scale by model size

Serverless adaptive rate limit ceilings now vary by model size tier. Smaller models get higher ceilings, medium models get intermediate ceilings, and large models use lower ceilings. See [Serverless rate limits](../serverless/rate-limits.md#model-size-tiers) for current tier thresholds and ceiling values.

**2026-08-30**

Training

# New Serverless Training models: DeepSeek V4 Flash 0731, Qwen 3.8 27B, and Muse Glimmer 30B

The following models are now available for LoRA workloads on the shared Serverless Training pool:

* **[DeepSeek V4 Flash 0731](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-0731)** with up to 262K context
* **[Qwen 3.8 27B](https://app.fireworks.ai/models/fireworks/qwen3p8-27b)** with up to 128K context
* **[Muse Glimmer 30B](https://app.fireworks.ai/models/fireworks/muse-glimmer-30b)** with up to 128K context

See the [Serverless Training guide](https://docs.fireworks.ai/fine-tuning/training-api/serverless.md) for setup and the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for current availability.

**2026-08-27**

Inference

# Serverless deprecation: MiniMax M2.7, GPT OSS 20B, Kimi K2.6 Turbo/Fast, Kimi K2.7 Code Fast, DeepSeek V4 Pro

The following models are deprecated from serverless effective August 27, 2026.

## **Recommended migrations**

* **[MiniMax M2.7](https://app.fireworks.ai/models/fireworks/minimax-m2p7)** — migrate to **[MiniMax M3](https://app.fireworks.ai/models/fireworks/minimax-m3)**
* **[GPT OSS 20B](https://app.fireworks.ai/models/fireworks/gpt-oss-20b)** — migrate to **[GPT OSS 120B](https://app.fireworks.ai/models/fireworks/gpt-oss-120b)** or **[Qwen3 8B](https://app.fireworks.ai/models/fireworks/qwen3-8b)** for lower-latency workloads
* **[Kimi K2.6 Turbo / Fast](https://app.fireworks.ai/models/fireworks/kimi-k2p6)** — migrate to **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)** (standard mode)
* **[Kimi K2.7 Code Fast](https://app.fireworks.ai/models/fireworks/kimi-k2p7-code)** — migrate to **[Kimi K2.7 Code](https://app.fireworks.ai/models/fireworks/kimi-k2p7-code)** (standard mode)
* **[DeepSeek V4 Pro](https://app.fireworks.ai/models/fireworks/deepseek-v4-pro)** — migrate to **[DeepSeek V4 Pro (0813)](https://app.fireworks.ai/models/fireworks/deepseek-v4-pro-0813)**

**2026-08-26**

Training

# Serverless Training deprecation: Qwen 3.5 9B and Qwen 3.6 27B

**Qwen 3.5 9B** and **Qwen 3.6 27B** are deprecated from Serverless Training effective August 26, 2026.

Migrate new and existing Serverless Training workloads to **[Qwen 3.8 27B](https://app.fireworks.ai/models/fireworks/qwen3p8-27b)**.

This change applies to the shared Serverless Training pool. Check the [training model catalog](https://docs.fireworks.ai/fine-tuning/models.md) for availability on other training surfaces.

**2026-08-25**

Platform

# SSO documentation: IdP-initiated SAML

Updated the [Custom SSO](https://docs.fireworks.ai/accounts/sso.md) guide. IdP-initiated SAML is supported as an opt-in (`--enable-idp-initiated-sso`); the previous troubleshooting copy that said Fireworks only supported SP-initiated login was incorrect.

**2026-08-14**

Inference

# Serverless deprecation: DeepSeek V4 Flash

**DeepSeek V4 Flash** is deprecated from serverless. Migrate to **[DeepSeek V4 Flash (0731)](https://app.fireworks.ai/models/fireworks/deepseek-v4-flash-0731)**.

**2026-07-16**

Training

# SFT learning rate scheduler documentation

Documented learning rate scheduler settings for supervised fine-tuning jobs, including `constant`, `linear`, and `cosine` schedules via `firectl` and the REST API `lrScheduler` object.

**2026-06-26**

Inference

# Serverless deprecation: Kimi K2.5 and Qwen 3.6 Plus

**Kimi K2.5** and **Qwen 3.6 Plus** are deprecated from serverless.

## **Recommended migrations**

* **[Kimi K2.5](https://app.fireworks.ai/models/fireworks/kimi-k2p5)** — migrate to **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)**
* **[Qwen 3.6 Plus](https://app.fireworks.ai/models/fireworks/qwen3p6-plus)** — migrate to **[Qwen 3.7 Plus](https://app.fireworks.ai/models/fireworks/qwen3p7-plus)**

**2026-06-17**

Inference

# Serverless deprecation: MiniMax M2.5

**MiniMax M2.5** is deprecated from serverless. Migrate to **[MiniMax M2.7](https://app.fireworks.ai/models/fireworks/minimax-m2p7)**.

**2026-06-15**

Inference

# New model: GLM 5.2

**[GLM 5.2](https://app.fireworks.ai/models/fireworks/glm-5p2)** is now available in the Model Library.

**2026-06-12**

Inference

# New models: Kimi K2.7 Code, MiniMax M3, and Qwen 3.7 Plus

The following models are now available in the Model Library:

* **[Kimi K2.7 Code](https://app.fireworks.ai/models/fireworks/kimi-k2p7-code)**
* **[MiniMax M3](https://app.fireworks.ai/models/fireworks/minimax-m3)**
* **[Qwen 3.7 Plus](https://app.fireworks.ai/models/fireworks/qwen3p7-plus)**

**2026-06-10**

Inference

# Audio inference and image generation deprecation

Audio inference and image generation are deprecated.

**2026-05-14**

Inference

# Serverless deprecation: legacy models removed May 14, 2026

Several legacy serverless models will be decommissioned on **May 14, 2026** to make room for newer, higher-performance releases. This applies **only to serverless** usage; **dedicated deployments are unaffected**.

## **Action required**

If you use any of the models below on serverless, migrate to a recommended replacement **before May 14, 2026**. After that date, they will no longer be available via serverless endpoints.

## **Serverless migration guide**

* **DeepSeek V3.1** — migrate to **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)** or **[GLM 5.1](https://app.fireworks.ai/models/fireworks/glm-5p1)**
* **DeepSeek V3.2** — migrate to **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)** or **[GLM 5.1](https://app.fireworks.ai/models/fireworks/glm-5p1)**
* **GLM 4.7** — migrate to **[GLM 5.1](https://app.fireworks.ai/models/fireworks/glm-5p1)**
* **GLM 5** — migrate to **[GLM 5.1](https://app.fireworks.ai/models/fireworks/glm-5p1)**
* **Qwen3 8B** — migrate to **[GPT-OSS 20B](https://app.fireworks.ai/models/fireworks/gpt-oss-20b)**
* **Qwen3 VL 30B A3B Thinking** — migrate to **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)**
* **Qwen3 VL 30B A3B Instruct** — migrate to **[Kimi K2.6](https://app.fireworks.ai/models/fireworks/kimi-k2p6)**
* **Llama 3.3 70B Instruct** — migrate to **[GPT-OSS 120B](https://app.fireworks.ai/models/fireworks/gpt-oss-120b)**

We are continuing to invest in faster, more capable models and appreciate your support during this transition.

**2026-02-05**

InferenceTrainingPlatform

# Video & audio models, AWS S3 training integration, and SSO improvements

## **Video & audio input models**

You can now query multimodal models with video and audio inputs for video captioning, scene analysis, and multimodal question answering. Deploy models like Qwen3 Omni and Molmo2 to process video and audio content directly using the Chat Completions API.

See the [Video & Audio Inputs guide](https://docs.fireworks.ai/guides/video-audio-inputs.md) for deployment instructions and code examples.

## **AWS S3 integration for training datasets**

Training datasets can now be stored in your own AWS S3 buckets using GCP-to-AWS OIDC federation. This Bring Your Own Bucket (BYOB) approach keeps your data private while enabling secure access during Supervised Fine-Tuning and Reinforcement Fine-Tuning jobs—no long-lived credentials required.

See the [Secure Training (BYOB) documentation](https://docs.fireworks.ai/guides/security_compliance/secure_training.md) for IAM role setup and usage examples.

## **Just-in-time (JIT) user provisioning for SSO** (enterprise)

JIT user provisioning automatically creates user accounts when users sign in through SSO for the first time. Enable this when configuring your identity provider to eliminate manual user creation.

See the [SSO documentation](https://docs.fireworks.ai/accounts/sso.md) for setup instructions.

## 📚 Documentation updates

* **Video & Audio Inputs:** New guide for processing video and audio with Qwen3 Omni and Molmo2 models ([Video & Audio Inputs](https://docs.fireworks.ai/guides/video-audio-inputs.md))
* **AWS S3 Bucket Integration:** BYOB dataset storage for training via OIDC federation ([Secure Training](https://docs.fireworks.ai/guides/security_compliance/secure_training.md))
* **Rate Limits Clarification:** Expanded documentation on adaptive serverless limits, upper bounds, and monitoring ([Serverless rate limits](../serverless/rate-limits.md))
* **Anthropic-Compatible Thinking Parameter:** Control reasoning with `thinking` parameter alongside `reasoning_effort` ([Reasoning](https://docs.fireworks.ai/guides/reasoning.md))
* **Scaling from Zero Behavior:** Deployments scaled to zero return `503` immediately with retry guidance ([Autoscaling](https://docs.fireworks.ai/deployments/autoscaling.md))
* **Custom Model Configuration:** Generation defaults via `fireworks.json` for LoRA adapters ([Uploading Custom Models](https://docs.fireworks.ai/models/uploading-custom-models.md))
* **Service Account Roles:** Role assignment and management for service accounts ([Service Accounts](https://docs.fireworks.ai/accounts/service-accounts.md))
* **Free RFT:** Documentation highlighting free Reinforcement Fine-Tuning for models under 16B parameters
* **Serverless Model Retrieval:** Python SDK and curl examples for programmatically listing serverless models ([FAQ](https://docs.fireworks.ai/faq-new/models-inference/how-to-check-if-a-model-is-available-on-serverless.md))
* **Function Tools in Responses API:** Client-executed function tools following OpenAI-compatible format ([Responses API](https://docs.fireworks.ai/guides/response-api.md))
* **Autoscaling Metric:** New `prompt_tokens_per_second` load target for prefill-heavy workloads ([Autoscaling](https://docs.fireworks.ai/deployments/autoscaling.md))
* **firectl CLI Syntax:** All documentation updated to `firectl <noun> <verb>` syntax

> [accordion] Bug Fixes & Minor Improvements
>
> * **Model Library Enhancements:** Skeleton loader for faster perceived loading, new filter categories for Embeddings, Reranks, and Agents (Web App)
> * **Service Account Roles:** Role column and role assignment in the Users management page (Web App)
> * **JIT User Provisioning Toggle:** Enable JIT provisioning when configuring SSO identity providers (Web App, Enterprise)
> * **Autoscaling Configuration:** Autoscaling metric and threshold settings in deployment creation form (Web App)
> * **RFT Chunk Size:** Configurable chunk size setting with tooltips for Reinforcement Fine-Tuning creation (Web App)
> * **Batch Inference Form:** Redesigned step-based form flow for batch inference job creation (Web App)
> * **Full Precision Shape:** "Full Precision" deployment shape option displayed in deployment configuration (Web App)
> * **Batch Inference Error Banner:** Error banners now display on batch inference job detail pages (Web App)
> * **Audit Log Resource Column:** Improved readability with tooltip for long resource names (Web App)
> * **API Key Error Messages:** Clearer permission error messages when users lack API key management access (Web App)
> * **Fine-Tuning Cost Display:** Fixed estimated cost display for fine-tuning jobs (Web App)
> * **Batch Inference Max Tokens:** Fallback max value increased to 128,000 tokens (Web App)
> * **Playground Model Select:** Improved performance for model selection dropdown (Web App)
> * **Embedding Model Shapes:** Deployment shapes correctly filtered by embedding model type (Web App)
> * **Audit Logs Command:** New `firectl audit-logs list` command for querying audit logs (CLI)

**2026-01-20**

TrainingPlatform

# Warm-start training and Azure model uploads

## **Warm-start training for reinforcement fine-tuning**

You can now warm-start Reinforcement Fine-Tuning jobs from previously supervised fine-tuned checkpoints using the `--warm-start-from` flag. This enables a streamlined SFT-to-RFT workflow where you first train a model with supervised fine-tuning, then continue training with reinforcement learning.

See the [Warm-Start Training guide](https://docs.fireworks.ai/fine-tuning/reinforcement-fine-tuning-models) for details.

## **Azure federated identity for model uploads**

Model uploads from Azure Blob Storage now support Azure AD federated identity authentication as an alternative to SAS tokens. This eliminates the need for credential rotation and enables secure, credential-less authentication.

See the [Uploading Custom Models documentation](https://docs.fireworks.ai/models/uploading-custom-models.md) for setup instructions.

## 📚 Documentation updates

* **Warm-Start Training:** New guide for SFT-to-RFT workflows ([Warm-Start Training](https://docs.fireworks.ai/fine-tuning/reinforcement-fine-tuning-models))
* **Azure Federated Identity:** Setup instructions for Azure AD authentication ([Uploading Custom Models](https://docs.fireworks.ai/models/uploading-custom-models.md))
* **Preserved Thinking:** Multi-turn reasoning with preserved thinking context ([Reasoning](https://docs.fireworks.ai/guides/reasoning.md))
* **GLM 4.7:** Added to models supporting `reasoning_effort` parameter

> [accordion] Bug Fixes & Minor Improvements
>
> * **RFT Cost Display:** Reinforcement Fine-Tuning job pages now show approximate final cost (Web App)
> * **GPU Information:** Deployments table displays GPU type and count (Web App)
> * **DPO Job Resume:** Preference Fine-Tuning jobs can now be resumed after stopping (Web App, API)
> * **Free Tuning Filter:** New filter in RFT model selector for free-to-fine-tune models (Web App)
> * **Playground Inputs:** Editable number inputs for temperature, top\_p, and other parameters (Web App)
> * **Clone Fine-Tuning Jobs:** Fixed field population when cloning jobs (Web App)
> * **Evaluation Job Errors:** Errors now display with alert banners (Web App)
> * **Invoice CSV Export:** Improved download experience (Web App)
> * **Playground Validation:** Prevents querying deployments with 0 replicas (Web App)
> * **List Models Filter:** `firectl model list` supports `--name` and `--public-only` flags (CLI)
> * **RFT Concurrency:** New `--max-concurrent-rollouts` and `--max-concurrent-evaluations` flags (CLI)

**2025-12-22**

InferenceTrainingPlatform

# Playground categories, new user roles, fine-tuning improvements, and new models

## **Playground categories**

The Playground now features category tabs (LLM, Image, TTS, STT) in the header for easier switching between model types. The playground automatically detects the appropriate category based on the selected model and provides smart defaults for each category.

## **User roles: Contributor and Inference**

New user roles provide more granular access control for team collaboration:

* **Contributor**: Read and write access to resources without administrative privileges
* **Inference**: Read-only access with the ability to run inference on deployments

Assign these roles when inviting team members to provide appropriate access levels.

## **Fine-tuning improvements**

Fine-tuning workflows have been enhanced with several new capabilities:

* **Stop and Resume Jobs**: Stop running fine-tuning jobs and resume them later from where they left off. Available for Supervised Fine-Tuning and Reinforcement Fine-Tuning jobs.
* **Clone Jobs**: Quickly create new fine-tuning jobs based on existing job configurations using the Clone action.
* **Download Output Datasets**: Download output datasets from Reinforcement Fine-Tuning jobs, including individual files or bulk download as a ZIP archive.
* **Download Rollout Logs**: Download rollout logs from Reinforcement Fine-Tuning jobs for offline analysis.

## ✨ New models

* **[Gemma 3 12B Instruct](https://app.fireworks.ai/models/fireworks/gemma-3-12b-it)** is now available in the Model Library
* **[Gemma 3 4B Instruct](https://app.fireworks.ai/models/fireworks/gemma-3-4b-it)** is now available in the Model Library
* **[Qwen3 Omni 30B A3B Instruct](https://app.fireworks.ai/models/fireworks/qwen3-omni-30b-a3b-instruct)** is now available in the Model Library

## 📚 Documentation updates

* **Deployment Shapes API:** Added [List Deployment Shape Versions](https://docs.fireworks.ai/api-reference/list-deployment-shape-versions.md) and [Get Deployment Shape](https://docs.fireworks.ai/api-reference/get-deployment-shape.md) endpoints for querying available deployment shapes
* **Evaluator APIs:** Added Create Evaluator, Update Evaluator, and helper endpoints for evaluator source code, build logs, and upload validation
* **Fine-Tuning APIs:** Added [Resume DPO Job](https://docs.fireworks.ai/api-reference/resume-dpo-job.md), [Resume Reinforcement Fine-Tuning Step](https://docs.fireworks.ai/api-reference/resume-reinforcement-fine-tuning-step.md), Execute Reinforcement Fine-Tuning Step, and Get Evaluation Job Log Endpoint
* **SDK Examples:** Added Python SDK example links for direct routing and [supervised fine-tuning](https://docs.fireworks.ai/fine-tuning/fine-tuning-models) workflows

> [accordion] Bug Fixes & Minor Improvements
>
> * **Deployment Progress Display:** Deployment details page now shows live deployment progress with replica status (pending, downloading, initializing, ready) and error banners (Web App)
> * **Multi-LoRA Display:** Deployment details page now shows all deployed models with expandable sections, not just the default model (Web App)
> * **Audio Usage Charts:** Audio usage metrics are now displayed in a dedicated Voice tab on the Usage page with filtering support (Web App)
> * **Deployment Shape Search:** Improved deployment shape discovery for models where exact base model matches aren't found, using parameter count bucketing (Web App)
> * **Vision Model Auto-Detection:** Vision-language models (Qwen VL, LLaVA, Phi-3 Vision, etc.) now automatically have image input support enabled when uploaded (API)
> * **Dataset Loading UX:** Output dataset tables now stream results with a progress indicator for faster perceived loading (Web App)
> * **File Size Limit:** Dataset uploads now enforce a clear file size limit with improved error messaging (Web App)
> * **Number Input Fields:** Improved number input validation across forms (Web App)
> * **Combobox Responsiveness:** Improved combobox dropdown height on smaller screens (Web App)
> * **Evaluator Editor Scroll:** Prevented accidental page navigation when scrolling inside the evaluator code editor (Web App)
> * **Evaluator Save Dialog:** Fixed overflow issues in the save evaluator dialog (Web App)
> * **Evaluator Selector Labels:** Fixed label rendering in async evaluator select components (Web App)
> * **Deploy Button Validation:** Deploy button is now disabled when the model is not ready (Web App)
> * **Model Metadata:** Fixed missing model metadata display on deployment pages (Web App)
> * **Invoice Display:** Invoice list now shows "paid" status for contract payments (Web App)
> * **Color Palette Update:** Updated UI color palette for improved visual consistency (Web App)

**2025-12-15**

InferenceTrainingPlatform

# Reasoning guide, prompt caching updates, new models and CLI updates

## **Reasoning guide**

A new [Reasoning guide](https://docs.fireworks.ai/guides/reasoning.md) is now available in the documentation. This comprehensive guide covers:

* Accessing `reasoning_content` from thinking/reasoning models
* Controlling reasoning effort with the `reasoning_effort` parameter
* Streaming with reasoning content
* Interleaved thinking for multi-step tool-calling workflows

The guide provides code examples using the Fireworks Python SDK and explains how to work with models that support extended reasoning capabilities.

## **Prompt caching updates**

Prompt caching documentation has been updated with expanded guidance:

* Cached prompt tokens on serverless now cost 50% less than uncached tokens
* Session affinity routing via the `user` field or `x-session-affinity` header for improved cache hit rates
* Prompt optimization techniques for maximizing cache efficiency

See the [Prompt Caching guide](https://docs.fireworks.ai/guides/prompt-caching.md) for details.

## ✨ New models

* **[Devstral Small 2 24B Instruct 2512](https://app.fireworks.ai/models/fireworks/devstral-small-2-24b-instruct-2512)** is now available in the Model Library
* **[NVIDIA Nemotron Nano 3 30B A3B](https://app.fireworks.ai/models/fireworks/nemotron-nano-3-30b-a3b)** is now available in the Model Library

## 📚 Documentation updates

* **Reasoning Guide:** New documentation for working with reasoning models, including `reasoning_content`, `reasoning_effort`, streaming, and interleaved thinking ([Reasoning](https://docs.fireworks.ai/guides/reasoning.md))
* **Recommended Models:** Updated recommendations to include DeepSeek V3.2 for code generation and Kimi K2 Thinking as a GPT-5 alternative ([Recommended Models](https://docs.fireworks.ai/guides/recommended-models.md))
* **OpenAI Compatibility:** Removed `stop` sequence documentation as Fireworks is now 1:1 compatible with OpenAI's behavior ([OpenAI Compatibility](https://docs.fireworks.ai/tools-sdks/openai-compatibility.md))
* **Evaluator APIs:** Added REST API documentation for Evaluator and Evaluation Job CRUD operations
* **firectl CLI Reference:** Updated with new commands including `cancel dpo-job`, `cancel supervised-fine-tuning-job`, `set-api-key`, `redeem-credit-code`, and evaluator revision management

> [accordion] Bug Fixes & Minor Improvements
>
> * **Audio Usage Charts:** Added a Voice modality tab to the Usage page for viewing audio-specific usage metrics and charts (Web App)
> * **Deployment Page Redesign:** Redesigned deployment details page with inline action buttons (Edit, Delete, Enable/Disable), reordered metadata sections, and collapsible API examples (Web App)
> * **Deployment API Examples:** API code examples now use the deployment route as the canonical model identifier for clearer usage patterns (Web App)
> * **LoRA Addons Tab:** Renamed "Serverless LoRA" tab to "LoRA Addons" on the deployments dashboard for clarity (Web App)
> * **Evaluator Selector:** Improved evaluator selector UI to display both display name and evaluator ID for easier identification (Web App)
> * **Evaluator Delete Confirmation:** Added confirmation modal with success/error feedback when deleting evaluators (Web App)
> * **Evaluator Code Viewer:** Evaluator source files now load asynchronously, preventing browser freezes with large files (Web App)
> * **Dataset Image Preview:** Dataset preview now properly renders image content in message bubbles and comparison views (Web App)
> * **Model Search:** Improved model search accuracy by restricting results to display name and model ID matches only (Web App)
> * **Fine-Tuning Progress Status:** Fine-tuning job detail pages now show the initial job status immediately on page load (Web App)
> * **Evaluator Test Controls:** Dataset selection and pagination are now disabled while an evaluator test is running to prevent conflicts (Web App)
> * **Repository Name Validation:** Evaluator repository names now validate against GitHub naming conventions (Web App)
> * **Billing Contracts Tab:** Added a Contracts tab to the billing page alongside Invoices for viewing contract details (Web App)
> * **Dataset Size Limit:** Enforced 1GB maximum file size for dataset uploads with clear error messaging (Web App)
> * **Evaluator Documentation Link:** Fixed evaluator documentation links to point to the correct location (Web App)
> * **Session Update Fix:** Fixed an issue with session state updates in the web app (Web App)
> * **Popover Fix:** Fixed popover components nested in dialogs not displaying correctly (Web App)
> * **Per-Replica Status:** Deployment status now shows per-replica counts (pending, downloading, initializing, ready) for better visibility into deployment progress (CLI, API)
> * **set-api-key Command:** The `set-api-key` command is now visible in firectl help output (CLI)
> * **DPO Resume:** Added support for resuming cancelled DPO fine-tuning jobs (API)
> * **Reasoning Effort Normalization:** `reasoning_effort` parameter now accepts boolean values in addition to strings and integers (API)

**2025-12-08**

InferenceTrainingPlatform

# DeepSeek V3.2 on Serverless, cached token pricing, and new models

## ☁️ Serverless

* **[DeepSeek V3.2](https://app.fireworks.ai/models/fireworks/deepseek-v3p2)** is now available on serverless

## **Cached token pricing display**

The Model Library and model detail pages now display cached and uncached input
token pricing for serverless models that support prompt caching. This gives you
better visibility into potential cost savings when using prompt caching with
supported models.

## **Evaluations dashboard improvements**

The Evaluations dashboard has been enhanced with new filtering and status tracking capabilities:

* Status column showing evaluator build state (Active, Building, Failed)
* Quick filters to filter evaluators and evaluation jobs by status
* Improved table layout with actions integrated into the status column

## ✨ New models

* **[DeepSeek V3.2](https://app.fireworks.ai/models/fireworks/deepseek-v3p2)** is now available in the Model Library
* **[Ministral 3 14B Instruct 2512](https://app.fireworks.ai/models/fireworks/ministral-3-14b-instruct-2512)** is now available in the Model Library
* **[Ministral 3 8B Instruct 2512](https://app.fireworks.ai/models/fireworks/ministral-3-8b-instruct-2512)** is now available in the Model Library
* **[Ministral 3 3B Instruct 2512](https://app.fireworks.ai/models/fireworks/ministral-3-3b-instruct-2512)** is now available in the Model Library
* **[Mistral Large 3 675B Instruct](https://app.fireworks.ai/models/fireworks/mistral-large-3-fp8)** is now available in the Model Library
* **[Qwen3-VL-32B-Instruct](https://app.fireworks.ai/models/fireworks/qwen3-vl-32b-instruct)** is now available in the Model Library
* **[Qwen3-VL-8B-Instruct](https://app.fireworks.ai/models/fireworks/qwen3-vl-8b-instruct)** is now available in the Model Library

## 📚 Documentation updates

* **Reranking Guide:** Added documentation for using the `/rerank` endpoint and `/embeddings` endpoint with `return_logits` for reranking, including parallel batching examples ([Querying Embeddings Models](https://docs.fireworks.ai/guides/querying-embeddings-models.md))

> [accordion] Bug Fixes & Minor Improvements
>
> * **Deployment Page Enhancements:** Redesigned deployment detail page with new model header, quick actions (Playground, Go to Model), tabbed API/Info interface, collapsible code examples, and improved GPU count display (Web App)
> * **Login Page Redesign:** New marketing panel with customer testimonials carousel, highlighted platform capabilities, and improved visual design (Web App)
> * **Playground CTA:** Added "Deploy on Demand" button next to "Try the API" for eligible models, making it easier to deploy models directly from the playground (Web App)
> * **Console Navigation Icons:** Updated sidebar icons with a refreshed icon set for improved visual consistency (Web App)
> * **Reinforcement Fine-Tuning Defaults:** Changed default epochs to 1 and increased maximum inference N from 8 to 32 for rollout configuration (Web App)
> * **Failed Job Visibility:** Training progress and loss curves now display for failed and cancelled fine-tuning jobs, helping with debugging (Web App)
> * **Large Dataset Uploads:** Improved upload handling for large JSONL files with progress tracking and direct-to-storage uploads (Web App)
> * **Dataset Preview:** Fixed page freeze issue when previewing datasets with very long text content (Web App)
> * **Loss Chart Y-Axis:** Fixed y-axis scaling on loss charts to properly display the full range of values (Web App)
> * **Model Deletion Dialog:** Improved custom model delete confirmation dialog with better validation and feedback (Web App)
> * **Billing Date Range:** Fixed date range calculation errors on the first day of the month in billing usage views (Web App)
> * **Login Session:** Fixed an issue where expired sessions required manual cookie clearing to log in again (Web App)
> * **Rollout Detail Panel:** Improved rollout log viewing with resizable split panels and better log formatting (Web App)
> * **Checkpoint Promotion:** Added validation and error messages when promoting checkpoints with missing target modules or base model (Web App)
> * **Model Validation:** Added validation before deploying fine-tuned models to ensure the model ID is valid (Web App)
> * **Quota Error Message:** Improved error message clarity when request quota is exceeded in the playground (Web App)
> * **Safari Layout:** Fixed extra spacing in login page marketing panel on Safari browsers (Web App)

**2025-12-01**

InferenceTrainingPlatform

# Audit logs, dataset download, weighted training for reinforcement fine-tuning, and new model

## **Audit logs in web app**

You can now view and search audit logs directly from the Fireworks web app. The new Audit Logs page provides:

* Search and filter logs by status and timeframe
* Detailed view panel for individual log entries
* Easy navigation from the console sidebar under Account settings

See the [Audit Logs documentation](https://docs.fireworks.ai/guides/security_compliance/audit_logs.md) for more information.

## **Dataset download**

You can now download datasets directly from the Fireworks web app. The new download functionality allows you to:

* Download individual files from a dataset
* Download all files at once with "Download All"
* Access downloads from the Datasets table in the dashboard

## **Weighted training for reinforcement fine-tuning**

Reinforcement Fine-Tuning now supports per-example weighting, giving you more control over which samples have greater influence during training. This feature mirrors the weighted training functionality already available in Supervised Fine-Tuning.

See the [Weighted Training documentation](https://docs.fireworks.ai/fine-tuning/reinforcement-fine-tuning-models) for details on the weight field format.

## ✨ New models

* **[KAT Coder](https://app.fireworks.ai/models/fireworks/kat-coder)** is now available in the Model Library

> [accordion] Bug Fixes & Minor Improvements
>
> * **Console Navigation:** Redesigned sidebar with organized groups (CREATE, EXPLORE, MANAGE) for easier navigation (Web App)
> * **Fine-Tuning Progress Display:** Training progress (progress/epoch) now displays inline in the job title while Supervised Fine-Tuning jobs are running (Web App)
> * **Reinforcement Fine-Tuning Evaluator Selection:** Evaluators that are still building are now disabled in the selector with a tooltip and status badge (Web App)
> * **Loss Chart Smoothing:** Large datasets (>1000 metrics) now show EMA smoothing by default for improved visibility (Web App)
> * **Checkpoint Restore:** Fixed base model resolution when promoting checkpoints from fine-tuning jobs (Web App)
> * **Deployment Usage Charts:** Fixed usage graph display on deployment details page (Web App)
> * **Evaluation Job Share Links:** Fixed incorrect output dataset share links and improved deep-link behavior for evaluation jobs (Web App)
> * **Embedding Model Deployments:** Embedding models can now be deployed directly from the UI (Web App)
> * **Dataset Download State:** Download option is now disabled for datasets that are still uploading (Web App)
> * **GPU Hints:** Removed invalid GPU hints from region selector in deployment form (Web App)
> * **PEFT Model Shapes:** Fixed deployment shape lookup for PEFT Addon and Live Merge models (Web App)
> * **LoRA Validation:** Improved error messages when LoRA checkpoints are missing the required `language_model.` prefix, with actionable conversion instructions (API)
> * **Reinforcement Fine-Tuning Timeout:** Extended maximum job timeout from 4 to 7 days for longer training runs (API)
> * **Training Job Cancellation:** Added ability to cancel Supervised Fine-Tuning, DPO, and Reinforcement Fine-Tuning jobs via API (API)
> * **Resource Errors:** Improved error messages for capacity-related issues during training and deployment (API)

**2025-11-24**

InferenceTrainingPlatform

# Evaluator improvements, Kimi K2 Thinking on Serverless, and new API endpoints

## **Improved evaluator creation experience**

The evaluator creation workflow has been significantly enhanced with GitHub template integration. You can now:

* Fork evaluator templates directly from GitHub repositories
* Browse and preview templates before using them
* Create evaluators with a streamlined save dialog
* View evaluators in a new sortable and paginated table

## **MLOps & observability integrations**

New documentation for integrating Fireworks with MLOps and observability tools:

* [Weights & Biases (W\&B)](https://docs.fireworks.ai/ecosystem/integrations/wandb) integration for experiment tracking during fine-tuning
* MLflow integration for model management and experiment logging

## ✨ New models

* **[Kimi K2 Thinking](https://app.fireworks.ai/models/fireworks/kimi-k2-thinking)** is now available in the Model Library
* **[KAT Dev 32B](https://app.fireworks.ai/models/fireworks/kat-dev-32b)** is now available in the Model Library
* **[KAT Dev 72B Exp](https://app.fireworks.ai/models/fireworks/kat-dev-72b-exp)** is now available in the Model Library

## ☁️ Serverless

* **[Kimi K2 Thinking](https://app.fireworks.ai/models/fireworks/kimi-k2-thinking)** is now available on serverless

## 📚 New REST API endpoints

New REST API endpoints are now available for managing Reinforcement Fine-Tuning Steps and deployments:

* [Create Reinforcement Fine-Tuning Step](https://docs.fireworks.ai/api-reference/create-reinforcement-fine-tuning-step.md)
* [List Reinforcement Fine-Tuning Steps](https://docs.fireworks.ai/api-reference/list-reinforcement-fine-tuning-steps.md)
* [Get Reinforcement Fine-Tuning Step](https://docs.fireworks.ai/api-reference/get-reinforcement-fine-tuning-step.md)
* [Delete Reinforcement Fine-Tuning Step](https://docs.fireworks.ai/api-reference/delete-reinforcement-fine-tuning-step.md)
* [Scale Deployment](https://docs.fireworks.ai/api-reference/scale-deployment.md)
* [List Deployment Shape Versions](https://docs.fireworks.ai/api-reference/list-deployment-shape-versions.md)
* [Get Deployment Shape Version](https://docs.fireworks.ai/api-reference/get-deployment-shape-version.md)
* Get Dataset Download Endpoint

> [accordion] Bug Fixes & Minor Improvements
>
> * **Deployment Region Selector:** Added GPU accelerator hints to the region selector, with Global set as default for optimal availability (Web App)
> * **Preference Fine-Tuning (DPO):** Added to the Fine-Tuning page for training models with human preference data (Web App)
> * **Redeem Credits:** Credit code redemption is now available to all users from the Billing page (Web App)
> * **Model Library Search:** Improved fuzzy search with hybrid matching for better model discovery (Web App)
> * **Cogito Models:** Added Cogito namespace to the Model Library for easier discovery (Web App)
> * **Custom Model Editing:** You can now edit display name and description inline on custom model detail pages (Web App)
> * **Loss Curve Charts:** Fixed an issue where loss curves were not updating in real-time during fine-tuning jobs (Web App)
> * **Deployment Shapes:** Fixed deployment shape selection for fine-tuned models (PEFT and live-merge) (Web App)
> * **Usage Charts:** Fixed replica calculation in multi-series usage charts (Web App)
> * **Session Management:** Removed auto-logout on inactivity for improved user experience (Web App)
> * **Onboarding:** Updated onboarding survey with improved profile and questionnaire flow (Web App)
> * **Fine-Tuning Form:** Max context length now defaults to and is capped by the selected base model's context length (Web App)
> * **Secrets for Evaluators:** Added documentation for using secrets in evaluators to securely call external services (Docs)
> * **Region Selection:** Deprecated regions are now filtered from deployment options (Web App)
> * **Playground:** Embedding and reranker models are now filtered from playground model selection (Web App)
> * **LoRA Rank:** Updated valid LoRA rank range to 4-32 in documentation (Docs)
> * **SFT Documentation:** Added documentation for batch size, learning rate warmup, and gradient accumulation settings (Docs)
> * **Direct Routing:** Added OpenAI SDK code examples for direct routing (Docs)
> * **Recommended Models:** Updated model recommendations with migration guidance from Claude, GPT, and Gemini (Docs)

**2025-11-12**

Training

## ☀️ Sunsetting Build SDK

The Build SDK is being deprecated in favor of a new Python SDK generated
directly from our REST API. The new SDK is more up-to-date, flexible, and
continuously synchronized with our REST API. Please note that the last version
of the Build SDK will be `0.19.20`, and the new SDK will start at `1.0.0`.
Python package managers will not automatically update to the new SDK, so you
will need to manually update your dependencies and refactor your code.

Existing codebases using the Build SDK will continue to function as before and
will not be affected unless you choose to upgrade to the new SDK version.

The new SDK replaces the Build SDK's `LLM` and `Dataset` classes with REST
API-aligned methods. If you upgrade to version `1.0.0` or later, you will need
to migrate your code.

## 🚀 Improved RFT Experience

We've drastically improved the RFT experience with better reliability,
developer-friendly SDK for hooking up your existing agents, support for
multi-turn training, better observability in our Web App, and better overall
developer experience.

See [Reinforcement Fine-Tuning](https://docs.fireworks.ai/fine-tuning/reinforcement-fine-tuning-models) for more details.

**2025-08-22**

Training

## Supervised Fine-Tuning

We now support supervised fine tuning with separate thinking traces for reasoning models (e.g. DeepSeek R1, GPT OSS, Qwen3 Thinking etc) that ensures training-inference consistency. An example including thinking traces would look like:

```json theme={null}
  {
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "What is the capital of France?"}, 
      {"role": "assistant", "content": "Paris.", "reasoning_content": "The user is asking about the capital city of France, it should be Paris."}
    ]
  }
  {
    "messages": [
      {"role": "user", "content": "What is 1+1?"},
      {"role": "assistant", "content": "2", "weight": 0, "reasoning_content": "The user is asking about the result of 1+1, the answer is 2."},
      {"role": "user", "content": "Now what is 2+2?"},
      {"role": "assistant", "content": "4", "reasoning_content": "The user is asking about the result of 2+2, the answer should be 4."}
    ]
  }
```

We are also properly supporting multi-turn fine tuning (with or without thinking traces) for GPT OSS model family that ensures training-inference consistency.

**2025-08-10**

Training

## Supervised Fine-Tuning

We now support Qwen3 MoE model (Qwen3 dense models are already supported) and GPT OSS models for supervised fine-tuning. GPT OSS model fine tunning support is single-turn without thinking traces at the moment.

**2025-07-29**

TrainingPlatform

## 🎨 Vision-language model fine-tuning

You can now fine-tune Vision-Language Models (VLMs) on Fireworks AI using the Qwen 2.5 VL model family.
This extends our Supervised Fine-tuning V2 platform to support multimodal training with both images and text data.

**Supported models:**

* Qwen 2.5 VL 3B Instruct
* Qwen 2.5 VL 7B Instruct
* Qwen 2.5 VL 32B Instruct
* Qwen 2.5 VL 72B Instruct

**Features:**

* Fine-tune on datasets containing both images and text in JSONL format with base64-encoded images
* Support for up to 64K context length during training
* Built on the same Supervised Fine-tuning V2 infrastructure as text models

See the [VLM fine-tuning documentation](https://docs.fireworks.ai/fine-tuning/fine-tuning-models#vision-training) for setup instructions and dataset formatting requirements.

## 🔧 Build SDK: Deployment Configuration Application Requirement

The Build SDK now requires you to call `.apply()` to apply any deployment configurations to Fireworks when using `deployment_type="on-demand"` or `deployment_type="on-demand-lora"`. This change ensures explicit control over when deployments are created and helps prevent accidental deployment creation.

**Key changes:**

* `.apply()` is now required for on-demand and on-demand-lora deployments
* Serverless deployments do not require `.apply()` calls
* If you do not call `.apply()`, you are expected to set up the deployment through the deployment page at [https://app.fireworks.ai/dashboard/deployments](https://app.fireworks.ai/dashboard/deployments)

**Migration guide:**

* Add `llm.apply()` after creating LLM instances with `deployment_type="on-demand"` or `deployment_type="on-demand-lora"`
* No changes needed for serverless deployments
* See updated documentation for examples and best practices

This change improves deployment management and provides better control over resource creation.

> [!NOTE]
>
> This applies to Python SDK version `>=0.19.14`.

**2025-07-23**

Training

## 🚀 Bring Your Own Rollout and Reward Development for Reinforcement Learning

You can now develop your own custom rollout and reward functionality while using
Fireworks to manage the training and deployment of your models. This gives you
full control over your reinforcement learning workflows while leveraging
Fireworks' infrastructure for model training and deployment.

See the new [LLM.reinforcement\_step()](https://docs.fireworks.ai/tools-sdks/python-client/sdk-reference#reinforcement_step) method and [ReinforcementStep](https://docs.fireworks.ai/tools-sdks/python-client/sdk-reference#reinforcementstep) class for usage examples and details.

**2025-07-16**

Training

## Supervised Fine-Tuning V2

We now support Llama 4 MoE model supervised fine-tuning (Llama 4 Scout, Llama 4 Maverick, Text only).

**2025-07-10**

Platform

## 🏗️ Build SDK `LLM` Deployment Logic Refactor

Based on early feedback from users and internal testing, we've refactored the
`LLM` class deployment logic in the Build SDK to make it easier to understand.

**Key changes:**

* The `id` parameter is now required when `deployment_type` is `"on-demand"`
* The `base_id` parameter is now required when `deployment_type` is `"on-demand-lora"`
* The `deployment_display_name` parameter is now optional and defaults to the filename where the LLM was instantiated

A new deployment will be created if a deployment with the same `id` does not
exist. Otherwise, the existing deployment will be reused.

**2025-07-02**

Inference

## 🚀 Support for Responses API in Python SDK

You can now use the Responses API in the Python SDK. This is useful if you want to use the Responses API in your own applications.

See the [Responses API guide](https://docs.fireworks.ai/guides/response-api.md) for usage examples and details.

**2025-07-01**

Platform

## Support for LinkedIn authentication

You can now log in to Fireworks using your LinkedIn account. This is useful if
you already have a LinkedIn account and want to use it to log in to Fireworks.

To log in with LinkedIn, go to the [Fireworks login
page](https://fireworks.ai/login) and click the "Continue with LinkedIn"
button.

You can also log in with LinkedIn from the CLI using the `firectl login`
command.

**How it works:**

* Fireworks uses your LinkedIn primary email address for account identification
* You can switch between different Fireworks accounts by changing your LinkedIn primary email
* See our [LinkedIn authentication FAQ](https://docs.fireworks.ai/faq-new/account-access/what-email-does-linkedin-authentication-use.md) for detailed instructions on managing email addresses

**2025-06-30**

InferencePlatform

## Support for GitHub authentication

You can now log in to Fireworks using your GitHub account. This is useful if
you already have a GitHub account and want to use it to log in to Fireworks.

To log in with GitHub, go to the [Fireworks login
page](https://fireworks.ai/login) and click the "Continue with GitHub"
button.

You can also log in with GitHub from the CLI using the `firectl login`
command.

## 🚨 Document Inlining Deprecation

Document Inlining has been deprecated and is no longer available on the Fireworks platform. This feature allowed LLMs to process images and PDFs through the chat completions API by appending `#transform=inline` to document URLs.

**Migration recommendations:**

* For image processing: Use Vision Language Models (VLMs) like [Qwen2.5-VL 32B Instruct](https://app.fireworks.ai/models/fireworks/qwen2p5-vl-32b-instruct)
* For PDF processing: Use dedicated PDF processing libraries combined with text-based LLMs
* For structured extraction: Leverage our [structured responses](https://docs.fireworks.ai/structured-responses/structured-response-formatting.md) capabilities

For assistance with migration, please contact our support team or visit our [Discord community](https://discord.gg/fireworks-ai).

**2025-06-24**

InferenceTraining

## 🎯 Build SDK: Reward-kit integration for evaluator development

The Build SDK now natively integrates with [reward-kit](https://github.com/fw-ai-external/reward-kit) to simplify evaluator development for [Reinforcement Fine-Tuning (RFT)](https://docs.fireworks.ai/fine-tuning/reinforcement-fine-tuning-models). You can now create custom evaluators in Python with automatic dependency management and seamless deployment to Fireworks infrastructure.

**Key features:**

* Native reward-kit integration for evaluator development
* Automatic packaging of dependencies from `pyproject.toml` or `requirements.txt`
* Local testing capabilities before deployment
* Direct integration with Fireworks datasets and evaluation jobs
* Support for third-party libraries and complex evaluation logic

See our Developing Evaluators guide to get started with your first evaluator in minutes.

## Added new Responses API for advanced conversational workflows and integrations

* Continue conversations across multiple turns using the `previous_response_id` parameter to maintain context without resending full history
* Stream responses in real time as they are generated for responsive applications
* Control response storage with the `store` parameter—choose whether responses are retrievable by ID or ephemeral

See the [Response API guide](https://docs.fireworks.ai/guides/response-api.md) for usage examples and details.

**2025-06-13**

Training

## Supervised Fine-Tuning V2

Supervised Fine-Tuning V2 released.

**Key features:**

* Supports Qwen 2/2.5/3 series, Phi 4, Gemma 3, the Llama 3 family, Deepseek V2, V3, R1
* Longer context window up to full context length of the supported models
* Multi-turn function calling fine-tuning
* Quantization aware training

More details in the [blogpost](https://fireworks.ai/blog/supervised-finetuning-v2).

## Reinforcement Fine-Tuning (RFT)

Reinforcement Fine-Tuning released. Train expert models to surpass closed source frontier models through verifiable reward. More details in [blospost](https://fireworks.ai/blog/reinforcement-fine-tuning-models).

**2025-05-20**

Inference

## Diarization and batch processing support added to audio inference

See our [blog post](https://fireworks.ai/blog/audio-summer-updates-and-new-features) for details.

**2025-05-19**

Training

## 🚀 Easier & faster LoRA fine-tune deployments on Fireworks

You can now deploy a LoRA fine-tune with a single command and get speeds that approximately match the base model:

```bash theme={null}
firectl deployment create "accounts/fireworks/models/<MODEL_ID of lora model>"
```

Previously, this involved two distinct steps, and the resulting deployment was slower than the base model:

1. Create a deployment using `firectl deployment create "accounts/fireworks/models/<MODEL_ID of base model>" --enable-addons`
2. Then deploy the addon to the deployment: `firectl load-lora <MODEL_ID> --deployment <DEPLOYMENT_ID>`

For more information, see our [deployment documentation](https://docs.fireworks.ai/fine-tuning/deploying-loras.md#live-merge-deployment).

> [!NOTE]
>
> This change is for dedicated deployments with a single LoRA. You can still deploy multiple LoRAs on a deployment as described in the documentation.
