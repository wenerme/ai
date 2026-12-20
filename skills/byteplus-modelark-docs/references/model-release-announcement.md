# Model releases

> The complete documentation index is available at [llms.txt](https://ai.byteplus.com/ark/llms.txt). Append `.md` to any documentation page URL to get its Markdown version.

Keep track of newly released models on ModelArk.

> For more information about product feature updates, see [Product updates](https://ai.byteplus.com/docs/product-update-announcements).

> For previously released models, see [Previous releases](https://ai.byteplus.com/docs/model-release-announcement-2025).

<span id="202612"></span>
## 202612

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
|ByteDance | dreamina-seedance-2-6-261215 | Video generation | New release | Dreamina-Seedance-2.6 is the next-generation model in the Seedance series, with further improvements in handling fast motion, visual aesthetics, and instruction following. For instructions, see [Dreamina-Seedance-2.6 and 2.5 series tutorial](https://ai.byteplus.com/docs/seedance-2-5-and-2-6). |
| DeepSeek | deepseek-v4-1-flash-261214 | Deep reasoning | Version update | DeepSeek-V4.1-Flash-261214 is a high-efficiency cost-effective large model. It inherits the million-level context window and advanced architecture, delivering faster inference speed at lower costs For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |
| DeepSeek | deepseek-v4-1-flash-economy-261214 | Deep reasoning | Version update | DeepSeek-V4.1-Flash-Economy-261214 uses the same model weights as the Standard version, delivering identical capabilities and quality at a lower cost, with slightly slower generation speeds. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |
| Z.ai | glm-5-4-261123 | Deep reasoning | New release |Z.ai GLM-series flagship LLM with sparse Mixture-of-Experts architecture, optimized for long-horizon agents and complex multi-file coding, with ultra-long context and strong reasoning/code ability. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |

<span id="202611"></span>
## 202611

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
| ByteDance | dola-seed-audio-1-5-261128 | Audio generation model | New release | A professional-grade multimodal audio generation model for content creators. From natural-language prompts, reference audio, reference video, or images, it can generate complete audio containing dialogue, emotional expression, ambience, sound effects, and background music. It supports text-to-audio, reference-audio-to-audio, reference-video-to-audio, reference-audio-and-video-to-audio, audio track separation, and video translation and dubbing for scenarios such as audio dramas, audiobooks, podcasts, branded audio, short-form dramas, and comic dramas. For instructions, see [Seed-Audio-1.5 tutorial](https://ai.byteplus.com/docs/seed-audio-1-5). |
| ByteDance | dreamina-seedance-2-5-flash-261115 | Video generation | New release | Dreamina-Seedance-2.5-flash supports text-to-video, first-frame-to-video, first-and-last-frame-to-video, omni reference-to-video, video editing, and video extension. It does not support Draft mode. Supported resolutions are 480p and 720p. For instructions, see [Dreamina-Seedance-2.6 and 2.5 series tutorial](https://ai.byteplus.com/docs/seedance-2-5-and-2-6). |

<span id="202610"></span>
## 202610

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
| ByteDance | dola-seedream-5-5-261028 | Image generation | New release | Dola-Seedream-5.5 is ByteDance's latest image creation model. It provides more precise multi-turn editing and supports native RGBA image generation. Its layer decomposition is more detailed, with up to one base image and 99 layers, and includes rich-text OCR information. For instructions, see [Dola-Seedream-5.5 tutorial](https://ai.byteplus.com/docs/seedream-5-5). |
| DeepSeek | deepseek-v4-1-flash-economy-261017 | Deep reasoning | New release | `deepseek-v4-1-flash-economy-261017` uses the same model weights as `deepseek-v4-1-flash-261017`, delivering identical capabilities and quality at a lower cost, with slightly slower generation speeds. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |
| DeepSeek | deepseek-v4-1-flash-261017 | Deep reasoning | New release | `deepseek-v4-1-flash-261017` delivers stronger benchmark performance, completes tasks faster, produces shorter outputs, and offers significantly stronger agentic coding capabilities than the previous version, `deepseek-v4-1-flash-260910`. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |

<span id="202609"></span>
## 202609

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
| ByteDance | dola-seedream-5-0-flash-260915 | Image generation | New release | Designed for high-precision image generation, with the same capabilities as Seedream-5.0-pro, including interactive editing, layer decomposition, and native multilingual generation. Seedream-5.0-flash generates images faster and costs less, making it suitable for latency- and cost-sensitive applications. For instructions, see [Dola-Seedream-5.0-pro / flash tutorial](https://ai.byteplus.com/docs/seedream-5-0-pro). |
| DeepSeek | deepseek-v4-1-flash-260910 | Deep reasoning | New release | `deepseek-v4-1-flash-260910` is a lightweight flagship model in DeepSeek's new architecture series. With 552B total parameters and MoE, it delivers intelligence beyond its class, outperforming mainstream flagship models including DeepSeek-V4-Pro on multiple benchmarks, and natively supports multimodal visual understanding. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |
| Z.ai | glm-5-3-flash-260828 | Deep reasoning | New release |GLM-5.3-Flash is the first native multimodal model in the GLM-5 series, offering stronger intelligence than GLM-5.2 with an ultra cost-effective architecture. | \
| | | | | | \
| | | | |Efficient hybrid architecture: With 320B total parameters and 18B active parameters, it combines sparse and linear attention to maintain strong long-context performance while reducing compute and serving costs. Compared with GLM-5.3, it uses 3.01× less attention compute and 4.44× less KV cache. | \
| | | | | | \
| | | | |Native visual coding: Vision is built directly into the coding loop, allowing the model to inspect interfaces, rendered results, and user interactions, then test and improve its output. It supports frontend development, game creation, Blender 3D workflows, and BUA/CUA tasks across code, browsers, and graphical interfaces. | \
| | | | | | \
| | | | |Professional productivity: Beyond coding, it handles complex workflows in office, financial research, and professional documentation. It can plan tasks, use tools, review results, and deliver polished PPTX, PDF, DOCX, and XLSX files. | \
| | | | | | \
| | | | |For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |

<span id="202608"></span>
## 202608

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
| DeepSeek | deepseek-v4-pro-ga-260813 | Deep reasoning | New release | DeepSeek-V4-Pro is DeepSeek’s flagship reasoning model. Built on a 1.6-trillion-parameter MoE architecture with substantially enhanced agent capabilities and native support for an ultra-long 1 million-token context window, it is designed for complex, production-grade agent scenarios. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |
| DeepSeek | deepseek-v4-flash-ga-260731 | Deep reasoning | New release | DeepSeek-V4-Flash is DeepSeek's lightweight, high-value flagship model. Delivering the full core capability stack of V4-Pro at less than 1/10th the cost, it natively supports a 1M-token context window: purpose-built for high-concurrency, low-cost agent scenarios. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |

<span id="202607"></span>
## 202607

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
| ByteDance | dola-seed-2-1-turbo-260628 | Deep reasoning | New release | Dola-Seed-2.1 is a next-generation model tailored for the coding and agent era. Compared with its prior generation, it brings comprehensive upgrades across three core dimensions: engineering-grade code delivery, long-horizon agent execution, and multimodal understanding, paired with enhanced autonomous planning and dynamic self-repair capabilities. It has crossed the "production-grade" threshold, enabling it to handle real enterprise R&D workflows and high-value production tasks. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |
|Z.ai |glm-5-2-260617 |Deep reasoning |New release |A flagship open-source model for long-horizon autonomous coding scenarios. It comprehensively strengthens capabilities in large codebase engineering, long-horizon task planning, and tool collaboration, ranking first among open-source models on multiple leaderboards. Its overall performance is aligned with overseas closed-source SOTA models, and its success rate in development scenarios is further improved. It supports a truly usable 1M context window, which can handle project-level engineering in a single run. When executing complex agent tasks, it also provides more stable instruction following and tool calling, enabling the full development workflow from requirements to multi-platform deployable deliverables in one task. For instructions, see [Deep reasoning](https://ai.byteplus.com/docs/deep-thinking). |

<span id="202606"></span>
## 202606

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
|ByteDance |dreamina-seedance-2-5-260628 |Video generation |New release |Dreamina-Seedance-2.5 is a next-generation video creation model with major improvements in long-form storytelling, omni reference support, and editing. It can generate up to 30 seconds of video in one request, extend videos over multiple rounds, accept up to 50 omni reference assets per request, and perform precise timestamp-based editing. For instructions, see [Dreamina-Seedance-2.6 and 2.5 series tutorial](https://ai.byteplus.com/docs/seedance-2-5-and-2-6). |
|ByteDance |dola-seedream-5-0-pro-260628 |Image generation |New release |Dola-Seedream-5.0-pro is designed for high-precision image generation and provides precise control over positions and elements. It supports text-to-image generation, image-to-image generation with one or multiple reference images, precise coordinate positioning and free-form marking through interactive editing, and native text generation in 14 additional languages. For instructions, see [Dola-Seedream-5.0-pro / flash tutorial](https://ai.byteplus.com/docs/seedream-5-0-pro). |

<span id="202605"></span>
## 202605

| **Provider** | **Model ID** | **Model type** | **Change type** | **Instructions** |
| --- | --- | --- | --- | --- |
| DeepSeek | deepseek-v4-pro-260425 | Deep reasoning | New release | DeepSeek-V4-Pro is DeepSeek's flagship open-source model. Built on a Mixture-of-Experts (MoE) architecture with 1.6T total parameters and 49B activated parameters, it natively supports a context window of up to 1 million tokens. Designed for complex agentic scenarios, it can directly power production-grade Agentic Coding workflows in enterprise environments. For instructions, see [Deep thinking](https://ai.byteplus.com/docs/deep-thinking). |
| DeepSeek | deepseek-v4-flash-260425 | Deep reasoning | New release | DeepSeek-V4-Flash is DeepSeek's lightweight and cost-effective flagship model. At less than one-tenth of the cost of the Pro version, it fully provides the core capability stack of V4 Pro, natively supports a 1-million-token context window, and is built for high-concurrency, low-cost agent scenarios. For instructions, see [Deep thinking](https://ai.byteplus.com/docs/deep-thinking). |
| ByteDance | seed-2-0-lite-260428 | Deep reasoning | New release | The first omnimodal understanding model in the Dola large model family, supporting native unified understanding of video, images, audio, and text, with upgraded Agent, Coding, and GUI capabilities. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |
| ByteDance | seed-2-0-mini-260428 | Deep reasoning | New release | Omnimodal understanding model, shorter reasoning length, higher token efficiency. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |

<span id="9c497152"></span>
## 202604

|**Provider** |**Model ID** |**Model type** |**Change type** |**Instructions** |
| --- | --- | --- | --- | --- |
|ByteDance |dreamina-seedance-2-0-fast-260128 |Video generation |New release |A new-generation multimodal video creation model that inherits the core functions and advantages of the Seedance-2.0 model, with faster generation speed. For instructions, see [Dreamina-Seedance-2.0 series tutorial](https://ai.byteplus.com/docs/seedance-2-0). |
|ByteDance |dreamina-seedance-2-0-260128 |Video generation |New release |A new-generation professional multimodal video creation model that can generate videos using multimodal inputs such as images, videos, and audio as references. It also supports video editing and extension. It can restore various details with high precision and stabilize character features, delivering extremely realistic and stable audio and visuals, and is specifically optimized for core use cases such as commercial advertising, film and television production, and social media marketing. For instructions, see [Dreamina-Seedance-2.0 series tutorial](https://ai.byteplus.com/docs/seedance-2-0). |
|ByteDance |seed-2-0-code-preview-260328 |Code generation model |New release |A coding model optimized for real-world development environments, with reliable tool use in IDEs such as Claude Code. It delivers strong front-end performance and supports skills. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |

<span id="3b21ce4e"></span>
## 202602

|**Provider** |**Model ID** |**Model type** |**Change type** |**Instructions** |
| --- | --- | --- | --- | --- |
|ByteDance |seed-2-0-pro-260328 |Deep reasoning |New release |Built for the Agent era, it delivers stable performance in complex reasoning and long-horizon tasks, including multi-step planning, visual-text reasoning, video understanding, and advanced analysis. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |
|ByteDance |seed-2-0-lite-260228 |Deep reasoning |New release |A cost-efficient, high-throughput enterprise model that outperforms Seed-1.8, with strong long-context understanding and reliable structured outputs for core production workflows. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |
|ByteDance |seed-2-0-mini-260215 |Deep reasoning |New release |Designed for low-latency, high-concurrency, and cost-sensitive scenarios, with an emphasis on fast responses and flexible deployment for inference. For instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |

<span id="63a8cf78"></span>
## 202601

|**Provider** |**Model ID** |**Model type** |**Change type** |**Instructions** |
| --- | --- | --- | --- | --- |
|ByteDance |skylark-embedding-vision-251215 |Full-modality embedding model |Version update |Updated quality and modality coverage; supports video embedding for the first time to provide deeper representations for multimodal search and understanding. |
|Z.ai |glm-4-7-251222 |Deep reasoning |New release |Enhanced coding capabilities, long-horizon task planning, and tool orchestration for agentic coding scenarios. For usage instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |
|ByteDance |seed-1-8-251228 |Deep reasoning |New release |Stronger agent capabilities, upgraded multimodal understanding, and more flexible context management. For usage instructions, see [Text generation](https://ai.byteplus.com/docs/text-generation). |
