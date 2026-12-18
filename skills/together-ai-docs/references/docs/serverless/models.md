---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.together.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Available models

> Browse the catalog of available models for instant inference.

Serverless models are the fastest way to run inference on Together. You call any supported model through a shared per-token API, with no provisioning, no replicas to size, and no minimum cost. Pay only for the tokens you process.

## Models

If you're not sure which model to use, start with the [recommended models](https://docs.together.ai/docs/inference/recommended-models.md) for your use case.

> [card] [Chat](#chat-models)

> [card] [Vision](#vision-models)

> [card] [Audio](#audio-models)

> [!NOTE]
>
> Serverless inference and dedicated model inference support different sets of models. See the [dedicated model inference catalog](https://docs.together.ai/docs/dedicated-endpoints/models.md) for details.

For rate limits and pricing, see the [Serverless overview](https://docs.together.ai/docs/serverless/overview.md).

Some models are [passthrough models](#passthrough-models), which don't work while your organization has zero data retention enabled.

## Chat models

| Organization | Model name | API model string | Context length | Input pricing (per 1M tokens) | Cached input pricing (per 1M tokens) | Output pricing (per 1M tokens) | Quantization | Function calling | Structured outputs |
| :- | :- | :- | :- | :- | :- | :- | :- | :- | :- |
| DeepSeek | DeepSeek V4.1 Flash | deepseek-ai/DeepSeek-V4.1-Flash | 1000000 | \$0.30 | \$0.006 | \$1.20 | FP8 | Yes | Yes |
| DeepSeek | DeepSeek V4.1 Flash 1017 | deepseek-ai/DeepSeek-V4.1-Flash-1017 | 1000000 | \$0.30 | \$0.006 | \$1.20 | FP8 | Yes | Yes |
| DeepSeek | DeepSeek V4.1 Flash 1017 Fast | deepseek-ai/DeepSeek-V4.1-Flash-1017-fast | 1000000 | \$0.60 | \$0.012 | \$2.40 | FP8 | Yes | Yes |
| DeepSeek | DeepSeek V4.1 Flash 1017 Spot | deepseek-ai/DeepSeek-V4.1-Flash-1017-spot | 1000000 | \$0.20 | \$0.004 | \$0.80 | NVFP4 | Yes | Yes |
| DeepSeek | DeepSeek V4.1 Flash 1214 | deepseek-ai/DeepSeek-V4.1-Flash-1214 | 1000000 | \$0.24 | \$0.0048 | \$0.96 | FP4 | Yes | Yes |
| DeepSeek | DeepSeek V4.1 Flash 1214 Fast | deepseek-ai/DeepSeek-V4.1-Flash-1214-fast | 1000000 | \$0.48 | \$0.0096 | \$1.92 | NVFP4 | Yes | Yes |
| DeepSeek | DeepSeek V4.1 Flash 1214 Spot | deepseek-ai/DeepSeek-V4.1-Flash-1214-spot | 1048576 | \$0.06 | - | \$0.24 | - | - | - |
| Elorian Labs | Glimpse 1.0 | elorian-labs/glimpse-1.0 | 262144 | \$0.60 | \$0.06 | \$3.00 | FP8 | Yes | Yes |
| Meta | Muse Glimmer 30B | meta-models/Muse-Glimmer-30B | 131072 | \$0.35 | \$0.04 | \$1.50 | FP8 | Yes | Yes |
| Meta | Muse Spark Open 816B A42B | meta-models/Muse-Spark-Open-816B-A42B | 1048576 | \$1.25 | \$0.15 | \$4.25 | NVFP4 | Yes | Yes |
| MiniMax | MiniMax M3.1 Flash | MiniMaxAI/MiniMax-M3.1-Flash | 1048576 | \$0.15 | \$0.015 | \$0.60 | NVFP4 | Yes | Yes |
| Moonshot | Kimi K3 | moonshotai/Kimi-K3 | 1048576 | \$3.00 | \$0.30 | \$15.00 | - | Yes | Yes |
| Moonshot | Kimi K3.1 Pro | moonshotai/Kimi-K3.1-Pro | 1048576 | \$2.00 | \$0.20 | \$10.00 | NVFP4 | Yes | Yes |
| NVIDIA | NVIDIA Nemotron 3.5 Super VL | nvidia/NVIDIA-Nemotron-3.5-Super-VL | 262144 | \$0.15 | \$0.02 | \$0.50 | NVFP4 | Yes | Yes |
| Prism ML | Ternary Bonsai 27B | Prism-ML/Ternary-Bonsai-27B | 262144 | Free | - | Free | - | Yes | Yes |
| Qwen | Qwen3.5 9B | Qwen/Qwen3.5-9B | 262144 | \$0.17 | - | \$0.25 | FP8 | Yes | Yes |
| Ricursive | Ripple 65B Preview | ricursive-ai/Ripple-65B-Preview | 131072 | \$0.20 | \$0.02 | \$0.60 | NVFP4 | Yes | Yes |
| StepFun | StepFun Step 5 | stepfun-ai/Step-5 | 1048576 | \$1.00 | \$0.10 | \$2.70 | NVFP4 | Yes | - |
| Tencent | Hy4 | tencent/Hy4 | 1048576 | \$0.834 | \$0.042 | \$2.501 | NVFP4 | Yes | Yes |
| Thinking Machines | Inkling 2 Small | thinkingmachines/Inkling-2-Small | 1048576 | \$0.30 | \$0.03 | \$1.00 | NVFP4 | Yes | Yes |
| Z.ai | GLM-5.2 | zai-org/GLM-5.2 | 1048575 | \$1.40 | \$0.26 | \$4.40 | FP4 | Yes | Yes |
| Z.ai | GLM-5.3 | zai-org/GLM-5.3 | 1048575 | \$1.26 | \$0.234 | \$3.96 | FP4 | Yes | Yes |
| Z.ai | GLM-5.3 Flash | zai-org/GLM-5.3-Flash | 1048575 | \$0.15 | \$0.03 | \$0.50 | FP4 | Yes | Yes |

### Chat model examples

* [PDF to chat app](https://www.pdftochat.com/): Chat with your PDFs, such as textbooks, papers, and blog posts.
* [Open deep research notebook](https://github.com/togethercomputer/together-cookbook/blob/main/agents/Together_Open_Deep_Research_CookBook.ipynb): Generate long-form reports from a single prompt.
* [Fine-tuning chat models notebook](https://github.com/togethercomputer/together-cookbook/blob/main/fine-tuning/Finetuning_Guide.ipynb): Tune language models for conversation.
* [Agent notebooks](https://github.com/togethercomputer/together-cookbook/tree/main/agents): Build agent workflows with language models.

## US-only inference

[Geo-specific inference](https://docs.together.ai/docs/serverless/geo-specific-inference.md) keeps inference processing in the United States for requests sent to `us-api.together.ai`. These requests cost 25% more than the standard rates in the [chat models](#chat-models) table. All prices are in USD per 1M tokens.

| Model | Input | Cached input | Output |
| :- | -: | -: | -: |
| Kimi K3 (US-only) | \$3.75 | \$0.375 | \$18.75 |
| Kimi K3.1 Pro (US-only) | \$2.50 | \$0.25 | \$12.50 |
| GLM-5.3 (US-only) | \$1.575 | \$0.2925 | \$4.95 |
| GLM-5.3 Flash (US-only) | \$0.1875 | \$0.0375 | \$0.625 |
| DeepSeek V4.1 Flash (US-only) | \$0.375 | \$0.0075 | \$1.50 |
| DeepSeek V4.1 Flash 1017 (US-only) | \$0.375 | \$0.0075 | \$1.50 |
| DeepSeek V4.1 Flash 1214 (US-only) | \$0.30 | \$0.006 | \$1.20 |
| MiniMax M3.1 Flash (US-only) | \$0.1875 | \$0.01875 | \$0.75 |

## Vision models

If you're not sure which vision model to use, start with **Qwen3.5 9B** (`Qwen/Qwen3.5-9B`). For model-specific rate limits, see [Rate limits](rate-limits.md).

| Organization | Model name | API model string | Context length | Input pricing (per 1M tokens) | Output pricing (per 1M tokens) |
| :- | :- | :- | :- | :- | :- |
| Moonshot | Kimi K3 | moonshotai/Kimi-K3 | 1048576 | \$3.00 | \$15.00 |
| Moonshot | Kimi K3.1 Pro | moonshotai/Kimi-K3.1-Pro | 1048576 | \$2.00 | \$10.00 |
| NVIDIA | NVIDIA Nemotron 3.5 Super VL | nvidia/NVIDIA-Nemotron-3.5-Super-VL | 262144 | \$0.15 | \$0.50 |
| Qwen | Qwen3.5 9B | Qwen/Qwen3.5-9B | 262144 | \$0.17 | \$0.25 |
| StepFun | StepFun Step 5 | stepfun-ai/Step-5 | 1048576 | \$1.00 | \$2.70 |
| Tencent | Hy4 | tencent/Hy4 | 1048576 | \$0.834 | \$2.501 |
| Thinking Machines | Inkling 2 Small | thinkingmachines/Inkling-2-Small | 1048576 | \$0.30 | \$1.00 |

### **Vision model examples**

* [LlamaOCR](https://llamaocr.com/): A tool that takes documents (like receipts) and outputs markdown.
* [Wireframe to code](https://www.napkins.dev/): A wireframe to app tool that takes in a UI mockup of a site and gives you React code.
* [Extracting structured data from images](https://github.com/togethercomputer/together-cookbook/blob/main/inference/vision/Structured_Text_Extraction_from_Images.ipynb): Extract information from images as JSON.

## Audio models

Use the [speech endpoint](https://docs.together.ai/reference/audio-speech.md) for text-to-speech models, and the [transcriptions](https://docs.together.ai/reference/audio-transcriptions.md) and [translations](https://docs.together.ai/reference/audio-translations.md) endpoints for speech-to-text models.

| Organization | Modality | Model name | Model string for API | Pricing |
| :- | :- | :- | :- | :- |
| Cartesia | Text-to-Speech | Cartesia Sonic | cartesia/sonic | \$65.00 per 1M chars |
| Cartesia | Text-to-Speech | Cartesia Sonic 2 | cartesia/sonic-2 | \$65.00 per 1M chars |
| Kokoro | Text-to-Speech | Kokoro | hexgrad/Kokoro-82M | \$4.00 per 1M chars |
| NVIDIA | Speech-to-Text | NVIDIA Nemotron 3 ASR Streaming 0.6B | nvidia/nemotron-3-asr-streaming-0.6b | \$0.0045 per audio min (realtime only) |
| NVIDIA | Speech-to-Text | NVIDIA Nemotron 3.5 ASR Streaming 0.6B | nvidia/nemotron-3.5-asr-streaming-0.6b | \$0.0045 per audio min (realtime only) |
| NVIDIA | Speech-to-Text | Parakeet TDT 0.6B v3 | nvidia/parakeet-tdt-0.6b-v3 | \$0.0015 per audio min (standard), \$0.0035 per audio min (realtime) |
| OpenAI | Speech-to-Text | Whisper large-v3 | openai/whisper-large-v3 | \$0.0015 per audio min (standard), \$0.0035 per audio min (realtime) |
| Qwen | Text-to-Speech | Qwen3 TTS 12Hz 1.7B | Qwen/Qwen3-TTS-12Hz-1.7B | \$20.00 per 1M chars |

### Audio model examples

* [PDF to podcast notebook](https://github.com/togethercomputer/together-cookbook/blob/main/apps/PDF_to_Podcast.ipynb): Generate a NotebookLM-style podcast from a PDF.
* [Audio podcast agent workflow](https://github.com/togethercomputer/together-cookbook/blob/main/agents/Serial_Chain_Agent_Workflow.ipynb): Generate audio files from input content with an agent workflow.

## Image and video models

Serverless inference doesn't offer image or video generation models. The [Deprecations](https://docs.together.ai/docs/deprecations.md) page lists the models that were available.

To run an image or video generation model yourself, deploy it in your own container with [dedicated container inference](https://docs.together.ai/docs/dedicated-containers/overview.md).

## Passthrough models

A *passthrough model* runs on a third-party provider's infrastructure. When you call one, Together forwards your request to the provider, which handles your prompts and other inputs under its own data policy.

Passthrough models don't work while your organization has [zero data retention (ZDR)](https://docs.together.ai/docs/administration/zero-data-retention.md) enabled, which is the default for new organizations. Requests return a `403` error with the code `third_party_data_sharing_blocked`.

To use passthrough models, an organization admin must turn on **Prompt storage**, then **Passthrough models**, in the [organization privacy settings](https://docs.together.ai/docs/administration/privacy.md#privacy-settings). Turning on prompt storage turns off ZDR, so Together stores your organization's prompts and model responses.

Passthrough chat models only support streaming. Set `stream` to `true`, or the request returns a `400` error with the code `streaming_required`.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
