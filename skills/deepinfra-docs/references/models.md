---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.deepinfra.com/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Models

> Browse 200+ open-source models available on DeepInfra.

DeepInfra hosts a large number of the most popular machine learning models. You can find [the full list here](https://deepinfra.com/models), conveniently split into categories based on their functionality.

We are constantly adding more. DeepInfra is usually amongst the first to add a new model once it is available, and offers the best prices for open-source model inference.

## Model categories

* **[Text generation / LLMs](https://deepinfra.com/models/text-generation)** — DeepSeek, Qwen, GLM, Kimi, Gemma, Nemotron, and more
* **[Embeddings](https://deepinfra.com/models/embeddings)** — Qwen3 Embedding, BAAI/bge, sentence-transformers, and more
* **[Rerankers](https://deepinfra.com/models/reranker)** — Qwen3 Reranker and more, for RAG pipelines
* **[Vision / multimodal](https://deepinfra.com/models/multimodal)** — Qwen3-VL, Gemma 4, Kimi K3, and more
* **[OCR](https://deepinfra.com/models/ocr)** — Specialized models for document text extraction
* **[Text to image](https://deepinfra.com/models/text-to-image)** — FLUX, Qwen-Image, Nano Banana, and more
* **[Text to video](https://deepinfra.com/models/text-to-video)** — Generate video clips from text prompts
* **[Text to speech](https://deepinfra.com/models/text-to-speech)** — Convert text to natural-sounding audio
* **[Speech recognition](https://deepinfra.com/models/automatic-speech-recognition)** — Whisper and other ASR models

## Model pages

Each model has a dedicated page where you can:

* Try it out interactively
* See its API documentation
* Grab ready-to-use code examples

## Private models

We also support deploying [custom models](https://docs.deepinfra.com/private-models/overview.md) on DeepInfra infrastructure. Run your own fine-tuned or trained-from-scratch LLM on dedicated A100/H100/H200/B200/B300 GPUs.

## Specifying model versions

Some models have more than one version available. You can infer against a particular version using `{"model": "MODEL_NAME:VERSION", ...}` format.

You can also infer against a `deploy_id` using `{"model": "deploy_id:DEPLOY_ID", ...}`. This is especially useful for [Custom LLMs](https://docs.deepinfra.com/private-models/custom-llms.md) — you can start inferring before the deployment finishes and before you have the model name + version pair.

## Model deprecation

Due to the fast-paced AI world, newer and better models are released every day. Occasionally we have to deprecate older models to maintain quality and affordability.

When a model is deprecated:

* **You'll receive at least 1 week's advance notice** before the deprecation date
* **Your applications won't break** — after deprecation, inference requests are automatically forwarded to a recommended replacement model
* **You'll get an email** notifying recent users of the model, including the deprecation date

You can browse the current list of available models at [deepinfra.com/models](https://deepinfra.com/models).

## Suggest a model

If you think there is a model that we should run, let us know at [info@deepinfra.com](mailto:info@deepinfra.com). We read every email.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
