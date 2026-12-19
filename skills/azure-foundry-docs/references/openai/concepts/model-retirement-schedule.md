---
title: Model retirement schedule - Microsoft Foundry | Microsoft Learn
description: Retirement dates and replacement models for all models available through Microsoft Foundry.
canonicalUrl: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule
updated_at: 2026-12-16T01:08:00.0000000Z
platformId: 0db2680d-a86d-a1d2-c29d-86c72c1e9f2a
---

# Model retirement schedule - Microsoft Foundry

This article lists the retirement schedule for Foundry Models, including the current lifecycle stage, retirement date, and suggested replacement. Use it to plan migrations before a model is deprecated or retired. For details on what each lifecycle stage means and how notifications work, see [Microsoft Foundry Models lifecycle and support policy](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements).

The **Replacement** column identifies Microsoft's recommended replacement and, where supported, the target for automatic upgrades at retirement. You don't need to wait for a replacement to be listed before evaluating or manually migrating to another compatible model. Evaluate available models using your application and data, comparing quality, latency, and cost. For selection criteria and the full migration process, see [Model migration process](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/model-migration).

## Foundry Models sold by Azure

This section lists the retirement lifecycle for Foundry Models sold by Azure.

### Azure OpenAI

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| codex-mini | 2025-05-16 | Deprecated | 2026-11-17 | — |
| gpt-4.1 | 2025-04-14 | Deprecated | 2027-04-14 | — |
| gpt-4.1-mini | 2025-04-14 | Deprecated | 2027-04-14^3^ | Global and Data Zone: gpt-6-luna (2026-09-22)Regional: gpt-5-mini (2025-08-07) |
| gpt-4.1-nano | 2025-04-14 | Deprecated | 2027-04-14 | — |
| gpt-4o | 2024-05-13 | Deprecated | 2027-01-14^2^ | gpt-5.1 (2025-11-13) |
| gpt-4o | 2024-08-06 | Deprecated | 2027-04-14^3^ | Global and Data Zone: gpt-6-luna (2026-09-22)Regional: gpt-5.1 (2025-11-13) |
| gpt-4o | 2024-11-20 | Legacy | 2027-04-14^3^ | Global and Data Zone: gpt-6-luna (2026-09-22)Regional: gpt-5.1 (2025-11-13) |
| gpt-4o-mini | 2024-07-18 | Deprecated | 2027-04-14^3^ | Global and Data Zone: gpt-6-luna (2026-09-22)Regional: gpt-5-mini (2025-08-07) |
| gpt-4o-mini-transcribe | 2025-03-20 | GA | 2027-01-20 | gpt-live-transcribe, gpt-transcribe, Azure Transcribe^5^, Azure LLM Speech^5^, MAI-Transcribe-2.5^5^ |
| gpt-4o-mini-transcribe | 2025-12-15 | GA | 2027-06-15 | gpt-transcribe, gpt-live-transcribe, Azure Transcribe^5^, Azure LLM Speech^5^, MAI-Transcribe-2.5^5^ |
| gpt-4o-mini-tts | 2025-03-20 | Preview | 2027-01-20 | Azure Text to speech^6^, Azure Speech DragonHD^7^, Azure Speech DragonHDOmni^7^, MAI-Voice-2.1^8^, MAI-Voice-2.1-Flash^8^ |
| gpt-4o-mini-tts | 2025-12-15 | GA | 2027-06-15 | Azure Text to speech^6^, Azure Speech DragonHD^7^, Azure Speech DragonHDOmni^7^, MAI-Voice-2.1^8^, MAI-Voice-2.1-Flash^8^ |
| gpt-4o-transcribe | 2025-03-20 | GA | 2027-02-26 | gpt-transcribe, gpt-live-transcribe, Azure LLM Speech^5^, MAI-Transcribe-2.5^5^ |
| gpt-4o-transcribe-diarize | 2025-10-15 | GA | 2027-04-15 | Azure Transcribe^5^, Azure LLM Speech^5^, MAI-Transcribe-2.5^5^ (with diarization enabled) |
| gpt-5 | 2025-08-07 | GA | 2027-02-09 | — |
| gpt-5-codex | 2025-09-15 | GA | 2027-03-17 | — |
| gpt-5-mini | 2025-08-07 | GA | 2027-07-13 | — |
| gpt-5-nano | 2025-08-07 | GA | 2027-02-09 | — |
| gpt-5-pro | 2025-10-06 | GA | 2027-04-07 | — |
| gpt-5.1 | 2025-11-13 | GA | 2027-07-13 | — |
| gpt-5.1-codex | 2025-11-13 | GA | 2027-05-15 | — |
| gpt-5.1-codex-max | 2025-12-04 | GA | 2027-05-18 | — |
| gpt-5.1-codex-mini | 2025-11-13 | GA | 2027-05-15 | — |
| gpt-5.2 | 2025-12-11 | GA | 2027-06-08 | — |
| gpt-5.2-codex | 2026-01-14 | GA | 2027-07-13 | — |
| gpt-5.3-codex | 2026-02-24 | GA | 2027-08-24 | — |
| gpt-5.4 | 2026-03-05 | GA | 2027-09-02 | — |
| gpt-5.4-mini | 2026-03-17 | GA | 2027-09-21 | — |
| gpt-5.4-nano | 2026-03-17 | GA | 2027-09-21 | — |
| gpt-5.4-pro | 2026-03-05 | GA | 2027-09-07 | — |
| gpt-5.5 | 2026-04-24 | GA | 2027-10-26 | — |
| gpt-5.6-luna | 2026-07-09 | GA | 2028-01-11 | — |
| gpt-5.6-sol | 2026-07-09 | GA | 2028-01-11 | — |
| gpt-5.6-terra | 2026-07-09 | GA | 2028-01-11 | — |
| gpt-6-astra | 2026-09-03 | GA | 2028-01-11 | — |
| gpt-6-luna | 2026-09-22 | GA | 2028-03-11 | — |
| gpt-6-sol | 2026-09-22 | GA | 2028-03-11 | — |
| gpt-6.1-sol | 2026-09-29 | GA | 2028-03-11 | — |
| gpt-6.1-terra | 2026-10-26 | GA | 2027-10-26 | — |
| gpt-audio | 2025-08-28 | GA | 2027-03-02 | gpt-audio-1.5 |
| gpt-audio-1.5 | 2026-02-23 | GA | 2027-08-24 | — |
| gpt-audio-mini | 2025-10-06 | GA | 2027-04-06 | gpt-audio-1.5 |
| gpt-audio-mini | 2025-12-15 | GA | 2027-06-15 | gpt-audio-1.5 |
| gpt-chat-latest | 2026-05-05 | Preview | 2026-11-17 | — |
| gpt-chat-latest | 2026-05-28 | Preview | 2026-12-08 | — |
| gpt-chat-latest | 2026-06-24 | Preview | 2026-11-17 | — |
| gpt-chat-latest | 2026-08-06 | Preview | 2027-01-12 | — |
| gpt-chat-latest | 2026-10-07 | Preview | 2027-02-02 | — |
| gpt-image-1 | 2025-04-15 | Preview | 2026-10-28 | — |
| gpt-image-1-mini | 2025-10-06 | GA | 2027-03-01 | gpt-image-2.6-flare |
| gpt-image-1.5 | 2025-12-16 | GA | 2027-03-01 | gpt-image-2.6-flare |
| gpt-image-2 | 2026-04-21 | GA | 2027-03-01 | gpt-image-2.6-flare or gpt-image-2.6-sunburst |
| gpt-image-2.5-flare | 2026-09-09 | GA | 2027-09-09 | — |
| gpt-image-2.5-sunburst | 2026-09-09 | GA | 2027-09-09 | — |
| gpt-image-2.6-flare | 2026-11-04 | GA | 2027-11-04 | — |
| gpt-image-2.6-sunburst | 2026-11-04 | GA | 2027-11-04 | — |
| gpt-live-transcribe | 2026-07-28 | GA | 2028-02-01 | — |
| gpt-realtime | 2025-08-28 | GA | 2027-03-02 | gpt-realtime-2.1 |
| gpt-realtime-2 | 2026-05-06 | Preview | 2027-01-20 | gpt-realtime-2.1 |
| gpt-realtime-mini | 2025-10-06 | GA | 2027-04-06 | gpt-realtime-2.1-mini |
| gpt-realtime-mini | 2025-12-15 | GA | 2027-06-15 | gpt-realtime-2.1-mini |
| gpt-realtime-translate | 2026-05-06 | GA | 2027-11-09 | — |
| gpt-realtime-whisper | 2026-05-06 | GA | 2027-11-09 | — |
| gpt-transcribe | 2026-07-28 | GA | 2028-02-01 | — |
| o1 | 2024-12-17 | Deprecated | 2026-11-19 | gpt-5.6-sol^4^ |
| o1-pro | 2025-03-19 | Deprecated | 2026-11-19 | gpt-5.6-sol^4^ |
| o3 | 2025-04-16 | Deprecated | 2026-11-19 | gpt-5.6-sol^4^ |
| o3-deep-research | 2025-06-26 | Deprecated | 2026-11-19 | gpt-5.6-sol^4^ |
| o3-mini | 2025-01-31 | Deprecated | 2026-11-19 | gpt-5.6-terra^4^ |
| o3-pro | 2025-06-10 | Deprecated | 2026-11-19 | gpt-5.6-sol^4^ |
| o4-mini | 2025-04-16 | Deprecated | 2026-11-19 | gpt-5.6-terra^4^ |
| text-embedding-3-large | 1 | GA | 2028-02-09 | — |
| text-embedding-3-small | 1 | GA | 2028-02-09 | — |
| text-embedding-ada-002 | 1 | GA | 2028-02-09 | — |
| text-embedding-ada-002 | 2 | GA | 2028-02-09 | — |
| tts | 001 | Preview | 2027-01-20 | Azure Text to speech^6^, Azure Speech DragonHD^7^, Azure Speech DragonHDOmni^7^, MAI-Voice-2.1^8^, MAI-Voice-2.1-Flash^8^ |
| tts-hd | 001 | GA | 2027-01-20 | Azure Text to speech^6^, Azure Speech DragonHD^7^, Azure Speech DragonHDOmni^7^, MAI-Voice-2.1^8^, MAI-Voice-2.1-Flash^8^ |
| whisper | 001 | GA | 2027-02-26 | Transcription: gpt-transcribe, gpt-live-transcribe, Azure Transcribe^5^, Azure LLM Speech^5^, MAI-Transcribe-2.5^5^ Translation: gpt-realtime-translate or Azure LLM Speech^5^ |

^2^ All active customer-facing base-model inference offers for gpt-4o version 2024-05-13 in Azure public cloud retire on January 14, 2027, in all applicable regions. These offers include Global Standard, Data Zone Standard, Regional Provisioned, Global Provisioned, Data Zone Provisioned, and Global Batch. Regional Standard deployments retired on March 31, 2026; that date is unchanged.

Global Standard and Data Zone Standard deployments of gpt-4o version 2024-05-13 automatically upgrade to gpt-5.1 version 2025-11-13 at retirement. Provisioned deployments aren't automatically upgraded; create replacement deployments and move your traffic before retirement.

^3^ The April 14, 2027 retirement covers all active customer-facing base-model inference offers for these four versions in all applicable Azure public cloud regions. Already-retired Regional Standard deployments remain retired. For fine-tuning training and deployment retirement dates, see the separate schedules below.

If you selected **Auto-update to default**, Azure automatically upgrades your deployment when the listed replacement becomes the default for your deployment type. For provisioned deployments, migrate to the listed replacement manually before retirement.

^4^ The listed replacement applies where gpt-5.6-sol or gpt-5.6-terra is available for your deployment type and region. These models aren't offered for Batch or Regional Standard deployments, and gpt-5.6-sol has limited Global Provisioned coverage. If the listed replacement isn't available, consider these starting points. They aren't tested equivalents, so evaluate them with your workload before you migrate:

- **Global Batch and US Data Zone Batch**: gpt-5.4 (2026-03-05) or gpt-5.4-mini (2026-03-17).
- **EU Data Zone Batch**: gpt-4.1 or gpt-4.1-mini (2025-04-14).
- **Regional Standard**: gpt-5.1 (2025-11-13), where available.
- **Global Provisioned and Regional Provisioned**: Check availability for your region.

For current availability, see [Standard](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability?pivots=standard), [Provisioned](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability?pivots=provisioned), and [Batch](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability?pivots=batch) region availability.

^5^ See [Azure Speech to text](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-to-text).

^6^ See [Azure Text to speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech).

^7^ See [High-definition voices in Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/high-definition-voices).

^8^ See [MAI-Voice in Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/mai-voices).

#### Fine-tuned models

Fine-tuned models retire in two phases: *training* and *deployment*.

Unless explicitly stated, training retires no earlier than the base model retirement date.

| Model | Version | Training retirement date | Deployment retirement date |
| --- | --- | --- | --- |
| gpt-4.1 | 2025-04-14 | No earlier than 2027-04-14^1^ | 2027-10-14 |
| gpt-4.1-mini | 2025-04-14 | No earlier than 2027-04-14^1^ | 2027-10-14 |
| gpt-4.1-nano | 2025-04-14 | No earlier than 2027-04-14^1^ | 2028-04-13 |
| gpt-4o | 2024-08-06 | No earlier than 2027-04-01^1^ | 2027-10-01 |
| gpt-4o-mini | 2024-07-18 | No earlier than 2027-04-01^1^ | 2027-10-01 |
| o4-mini | 2025-04-16 | No earlier than 2027-05-19^1^ | 2027-11-19 |

^1^ For existing customers only. Otherwise, training retirement occurs at base model retirement.

### Black Forest Labs

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| FLUX-1.1-pro | 1 | GA | 2027-01-05 | — |
| FLUX.1-Kontext-pro | 1 | GA | 2027-01-05 | — |
| FLUX.2-flex | 1 | GA | 2027-01-20 | — |
| FLUX.2-pro | 1 | GA | 2027-01-20 | — |

### Cohere

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Cohere-Embed-V5-Fast | 1 | GA | 2027-08-10 | — |
| Cohere-Embed-V5-Pro | 1 | GA | 2027-08-10 | — |
| Cohere-parse-v5 | 1 | Preview | 2027-01-15 | — |
| Cohere-rerank-v4.0-fast | 1 | GA | 2027-09-14 | Cohere-rerank-v5-fast |
| Cohere-rerank-v4.0-pro | 1 | GA | 2027-09-14 | Cohere-rerank-v5-pro |
| Cohere-rerank-v5-fast | 1 | GA | 2027-08-10 | — |
| Cohere-rerank-v5-pro | 1 | GA | 2027-08-10 | — |
| cohere-command-a | 1 | GA | 2027-02-15 | coherelabs-command-a-plus-05-2026-fp8^1^, coherelabs-command-a-plus-05-2026-bf16^1^, coherelabs-command-a-plus-05-2026-w4a4^1^ |
| Cohere-command-a-plus-05-2026 | 1 | Preview | 2026-10-16 | coherelabs-command-a-plus-05-2026-fp8^1^, coherelabs-command-a-plus-05-2026-bf16^1^, coherelabs-command-a-plus-05-2026-w4a4^1^ |
| embed-v-4-0 | 1 | GA | 2027-06-01 | Coher-embed-v5-fast, Cohere-embed-v5-pro |

^1^ Available through the Hugging Face collection, for managed compute deployment.

### DeepSeek

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| DeepSeek-V3.2 | 1 | GA | 2027-11-02 | DeepSeek-V4.1-Flash |
| DeepSeek-V3.2-Speciale | 1 | GA | 2027-11-01 | DeepSeek-V4-Pro |
| DeepSeek-V4-Flash | 2026-04-23 | GA | 2028-02-22 | DeepSeek-V4-Flash-0731 |
| DeepSeek-V4-Flash-0731 | 2026-07-31 | Preview | 2027-03-06 | — |
| DeepSeek-V4-Pro | 2026-04-23 | GA | 2028-02-22 | — |
| DeepSeek-V4-Pro-0813 | 2026-08-13 | Preview | 2026-12-15 | — |
| DeepSeek-V4.1-Flash | 2026-09-10 | Preview | 2027-03-06 | — |
| DeepSeek-V4.1-Flash-1017 | 2026-10-17 | Preview | 2027-03-06 | — |

### Meta

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Llama-3.3-70B-Instruct | — | GA | 2027-02-03 | — |
| Llama-4-Maverick-17B-128E-Instruct-FP8 | — | GA | 2027-02-03 | — |

### Microsoft

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| model-router | 2025-05-19 | Preview | 2027-01-27 | — |
| model-router | 2025-08-07 | Preview | 2027-01-27 | — |
| model-router | 2025-11-18 | GA | 2027-05-20 | — |
| MAI-Image-2.5-Pro | 2026-06-19 | Preview | 2026-11-24 | — |
| MAI-Image-2.5-Flash | 2026-06-02 | Preview | 2026-11-24 | — |
| MAI-Image-2.5 | 2026-06-02 | Preview | 2026-11-24 | — |
| MAI-Image-2.6 | 2026-07-31 | GA | 2027-05-01 | — |
| MAI-Image-2.6-Flash | 2026-07-31 | GA | 2027-05-01 | — |
| MAI-Image-2e | 2026-04-09 | Retired | 2026-08-28 | MAI-Image-2.5-Flash |
| MAI-Thinking-1 | 2026-06-01 | Preview | 2027-03-02 | — |
| MAI-Transcribe-1 | 2026-01-23 | Preview | 2026-09-15 | MAI-Transcribe-1.5 |
| MAI-Transcribe-2-Streaming | 2026-08-06 | Preview | 2026-12-04 | — |
| Microsoft-Decision-1 | 1 | Preview | 2027-02-04 | — |

### Mistral AI

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Mistral-Large-3 | 1 | Preview | — | — |
| mistral-large-4-latest | 1 | Preview | — | — |
| mistral-document-ai-2512 | 1 | GA | 2027-02-15 | mistral-ocr-4-0 |
| mistral-ocr-4-0 | 1 | GA | 2027-10-01 | — |

mistral-document-ai-2512 enters the Legacy stage on November 6, 2026, and the Deprecated stage on December 15, 2026.

### MoonshotAI

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Kimi-K2.5 | 1 | Preview | 2027-01-26 | — |
| Kimi-K2.6 | 2026-04-20 | Preview | 2027-04-16 | — |
| Kimi-K2.7-Code | 2026-06-12 | Preview | 2027-04-16 | — |
| Kimi-K3.1-Pro | 2026-11-04 | GA | 2027-11-04 | — |

### OpenAI-OSS

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| gpt-oss-120b | 1 | GA | 2027-09-15 | — |

### xAI

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| grok-4 | 1 | GA | 2027-02-03 | — |
| grok-4-1-fast-non-reasoning | 1 | GA | 2027-05-19 | — |
| grok-4-1-fast-reasoning | 1 | GA | 2027-05-19 | — |
| grok-4-20-non-reasoning | 1 | Preview | 2027-04-06 | — |
| grok-4-20-reasoning | 1 | Preview | 2027-04-06 | — |
| grok-4.3 | 1 | Preview | 2027-05-12 | — |
| grok-4.6 | 1 | Preview | 2027-08-24 | — |
| grok-4.7 | 1 | GA | 2027-10-05 | — |
| grok-code-fast-1 | 1 | GA | 2027-02-03 | — |

## Foundry Models from partners and community

This section lists the retirement lifecycle for Foundry Models sold by partners via Azure Marketplace.

### Anthropic

Microsoft Foundry offers Claude models in [two versions](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/claude-models#how-claude-models-are-hosted-and-billed):

- Version 1: Hosted on Anthropic infrastructure
- Version 2: Hosted on Azure

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| claude-sonnet-5 | 2 | GA | 2027-06-30 | — |
| claude-sonnet-5 | 1 | GA | 2027-06-30 | — |
| claude-sonnet-4-6 | 1 | GA | 2027-02-10 | — |
| claude-sonnet-4-5 | 1 | GA | 2026-11-30 | claude-sonnet-5-5 |
| claude-opus-5-5-fast | 2 | GA | 2027-01-15 | — |
| claude-opus-5 | 2 | GA | 2027-07-08 | — |
| claude-opus-5 | 1 | GA | 2027-07-08 | — |
| claude-opus-4-8 | 2 | GA | 2027-09-01 | — |
| claude-opus-4-8 | 1 | GA | 2027-09-01 | — |
| claude-opus-4-7 | 1 | GA | 2027-04-06 | — |
| claude-opus-4-6 | 1 | GA | 2027-02-02 | — |
| claude-opus-4-5 | 1 | GA | 2027-02-22 | claude-opus-5-5 |
| claude-haiku-4-5 | 1 | GA | 2027-02-22 | claude-haiku-5-5 |
| claude-haiku-4-5 | 2 | GA | 2027-02-22 | claude-haiku-5-5 |
| claude-fable-5-1 | 1 | Preview | 2027-12-07 | — |
| claude-fable-5 | 1 | Preview | 2027-12-07 | — |
| claude-mythos-5-1 | 1 | Preview | 2027-12-07 | — |
| claude-mythos-preview (gated research preview) | — | Preview | 2027-04-02 | — |

### Cohere

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Cohere-embed-v3-english | 1 | GA | 2027-02-15 | Cohere-embed-v5-fast, Cohere-embed-v5-pro |
| Cohere-embed-v3-multilingual | 1 | GA | 2027-02-15 | Cohere-embed-v5-fast, Cohere-embed-v5-pro |

Cohere-embed-v3-english and Cohere-embed-v3-multilingual are deprecated on November 15, 2026.

### Fireworks

Important

Fireworks models on Standard (Per-Token) inference offerings are subject to a **15-day notice period** prior to model retirement. Plan your deployments accordingly and monitor notifications for upcoming retirement dates.

For Fireworks pay-per-token lifecycle status, supported Standard deployment types, retirement dates, and replacements, see [Fireworks model catalog: Pay-per-token](https://learn.microsoft.com/en-us/azure/foundry/how-to/fireworks/fireworks-model-catalog#pay-per-token). For the separate PTU retirement notice policy, see [Fireworks provisioned throughput offerings](https://learn.microsoft.com/en-us/azure/foundry/how-to/fireworks/fireworks-model-catalog#provisioned-throughput-units-ptu).

### Meta

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Llama-3.3-70B-Instruct | — | GA | 2027-02-03 | — |
| Llama-4-Maverick-17B-128E-Instruct-FP8 | — | GA | 2027-02-03 | — |
| Llama-4-Scout-17B-16E-Instruct | — | GA | 2027-02-03 | — |

### Microsoft

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Phi-4 | — | GA | 2027-01-17 | microsoft--phi-4 (Foundry Managed Compute) |
| Phi-4-mini-instruct | — | GA | 2027-01-17 | microsoft--phi-4 (Foundry Managed Compute) |
| Phi-4-mini-reasoning | — | GA | 2027-01-17 | microsoft--phi-4 (Foundry Managed Compute) |
| Phi-4-multimodal-instruct | — | GA | 2027-01-17 | microsoft--phi-4 (Foundry Managed Compute) |
| Phi-4-reasoning | — | GA | 2027-01-17 | microsoft--phi-4 (Foundry Managed Compute) |

### Mistral AI

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| Codestral-2501 | 2 | GA | 2027-02-15 | mistral-large-4-latest |
| Ministral-3B | 1 | GA | 2026-12-09 | ministral-ministral-4b-instruct |
| mistral-medium-2505 | 1 | GA | 2026-12-09 | mistral-medium-3-5 |
| mistral-medium-3-5 | 1 | Preview | 2027-10-01 | — |
| mistral-small-2503 | 1 | Deprecated | 2027-02-15 | mistralai-mistral-small-4-119b-2603 |

Microsoft deprecated mistral-small-2503 on October 9, 2026.

### Nixtla

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| TimeGEN-1 | 1 | Deprecated | 2026-08-31 | TimeGPT-1, TimegGPT-2.1 |

### NTT Data

| Model | Version | Lifecycle | Retirement date | Replacement |
| --- | --- | --- | --- | --- |
| tsuzumi-7b | 2 | Legacy | 2026-08-31 | tsuzumi2 |
