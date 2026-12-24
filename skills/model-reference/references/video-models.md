# Video Generation Models

> Last verified: 2026-07-16 (full page). Dated sections have been checked separately. Video APIs and weights have model-specific duration, resolution, audio, editing, safety, pricing, and license constraints.

## Hosted APIs

### OpenAI Sora 2 (Retired)

Checked 2026-12-18. OpenAI shut down the Videos API and Sora 2 models on **2026-09-24**. The retired IDs include `sora-2`, `sora-2-pro`, `sora-2-2025-12-08`, `sora-2-2025-10-06`, and `sora-2-pro-2025-10-06`. Remove these from active fallback routes. OpenAI lists no one-to-one replacement.

Official sources: [Sora 2 model page](https://developers.openai.com/api/docs/models/sora-2), [shutdown notice](https://developers.openai.com/api/docs/deprecations#2026-03-24-sora-2-video-generation-models-and-videos-api).

### Google Veo And Gemini Omni

| Lifecycle | Exact API ID | Capability | Standard price |
| --- | --- | --- | ---: |
| Preview | `veo-3.1-generate-preview` | Text/image input; video with audio; one video/request | 720p/1080p with audio $0.40/second |
| Preview | `veo-3.1-fast-generate-preview` | Faster Veo 3.1 generation | 720p with audio $0.10/s; 1080p $0.12/s |
| Preview | `gemini-omni-flash-preview` | Interactions API conversational video generation/editing; 3-10s 720p/24 FPS | About $0.10/second video output at documented token rate |
| Shut down 2026-06-30 | `veo-3.0-generate-001` | Historical stable Veo 3 | Not callable |

Check the Veo page for exact aspect ratio, resolution, reference-image, duration, audio, and safety constraints. Preview IDs can change.

Official sources: <https://ai.google.dev/gemini-api/docs/veo>, <https://ai.google.dev/gemini-api/docs/models/veo-3.1-generate-preview>, <https://ai.google.dev/gemini-api/docs/pricing>, <https://ai.google.dev/gemini-api/docs/deprecations>.

### Seedance (Direct APIs)

Checked 2026-12-23. The two regional API references now document both Seedance 2.6 and Seedance 2.6 Flash for API use after model activation. Verify account eligibility, then use the model ID, endpoint, and credentials for that region.

| Direct channel | Seedance 2.6 model ID | Seedance 2.6 Flash model ID | Official references |
| --- | --- | --- | --- |
| Volcengine Ark, Beijing (`cn-beijing`) | `doubao-seedance-2-6-261215` | `doubao-seedance-2-6-flash-261215` | [API and activation](https://ark.volcengine.com/region:cn-beijing/docs/create-video-generation-task-api) · [capabilities](https://ark.volcengine.com/region:cn-beijing/docs/seedance-2-5-and-2-6) · [pricing](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| BytePlus ModelArk, Singapore (`ap-southeast-1`) | `dreamina-seedance-2-6-261215` | `dreamina-seedance-2-6-flash-261215` | [API and activation](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) · [capabilities](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) · [pricing](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |

The standard 2.6 model supports 4–30 seconds of output at 720p, 1080p, or 4K, subject to task-specific input, editing, and resolution constraints. Flash supports 480p, 720p, and 1080p, not 4K. Check task-specific limits before using Flash as a fallback. BytePlus still lists `dreamina-seedance-2-5-260628` and `dreamina-seedance-2-5-flash-261115` as available; use their own reference and resolution limits when keeping them as fallbacks.

Both channels list a 20% discount on Flash token rates across supported resolutions from December 22, 2026 at 21:00 (UTC+8) through the end of January 14, 2027 for individuals and January 31, 2027 for businesses. Use the regional price table for actual billing; advertised per-second examples are estimates.

### Cloudflare AI Gateway (Seedance 2.6)

Checked 2026-12-24. Cloudflare lists standard Seedance 2.6 as the third-party route `bytedance/seedance-2.6`. Use the gateway's own access and billing, not the Beijing or Singapore direct model ID or Flash discount. The [Cloudflare model card](https://developers.cloudflare.com/ai/models/bytedance/seedance-2.6/) lists USD 0.2528 per second at 720p without video input, with separate rates for video input and higher resolutions. Check the live price and account access before routing jobs; this listing does not establish a Flash route.

### Alibaba Cloud Model Studio (Bailian)

Checked 2026-12-18. HappyWan and Wan 3.0 are separate product lines with distinct model IDs. The official API examples use the Beijing region. Verify the model, endpoint, and credentials for your region before switching.

| Exact model IDs | Routing and output constraints |
| --- | --- |
| `happywan`, `happywan-prime`, `happywan-prime-us` | HappyWan can generate up to 45 seconds and supports multimodal references. Use a workspace-specific endpoint, not the generic DashScope host. `happywan-prime` supports 4K and HDR; check availability and supported modes per ID. |
| `wan3.0-video`, `wan3.0-video-prime` | Wan 3.0 supports up to 30 seconds; when a reference video is supplied, input plus output video must fit within that limit. Prime may run at standard speed under load, in which case `usage.served_model` identifies the standard billing tier. |

Official sources: [HappyWan API](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference), [Wan 3.0 API](https://help.aliyun.com/zh/model-studio/wan3-video-generation-api-reference), [Model Studio pricing](https://help.aliyun.com/zh/model-studio/model-pricing).

PixVerse V7, checked 2026-12-22: the [Beijing release notes](https://help.aliyun.com/zh/model-studio/newly-released-models#region-0-2026-12-15) list `pixverse/pixverse-v7-t2v`, `pixverse/pixverse-v7-it2v`, and `pixverse/pixverse-v7-r2v` for 3–60 second clips with audio at 480p to 2K. Reference-to-video [billing](https://help.aliyun.com/zh/model-studio/model-pricing#pxr002a0h3001) includes both reference-video time and output time. The listing does not establish availability in other regions or access for a particular account.

### ComfyUI Partner Nodes

Standard Seedance 2.6 and HappyWan checked 2026-12-20; PixVerse and its pricing checked 2026-12-22; Seedance 2.6 Flash and Muse Video 2 checked 2026-12-24. Partner Nodes use a Comfy account and credits, not direct API credentials or locally downloaded weights.

| Comfy model or node | Output and routing notes |
| --- | --- |
| ByteDance Seedance 2.6 | Use the Seedance 2.6 templates for text, first/last-frame, or reference input. Generates 4–30 second clips in 720p, 1080p, or native 4K with synchronized audio. Editing preserves the input clip's length and aspect ratio. |
| ByteDance Seedance 2.6 Flash | Added in [ComfyUI v0.50.0](https://docs.comfy.org/changelog#v0-50-0) as a lower-cost option at 720p or 1080p. Do not assume it exposes the same resolutions or billing as either direct Flash API. |
| Meta Muse Video 2 | Added in v0.50.0. Supports generation from text, images, or reference media, and has separate edit and extend nodes. |
| HappyWan `happywan-prime` | Select `4K` or `4K HDR` in the HappyWan node. Use SDR for reference video even when selecting HDR output. The standard `happywan` option does not list 4K. |
| PixVerse V7 | Text, image, or reference input; 3–60 second clips with audio at up to 2K. On Reference to Video, connected reference clips add to the [billable duration](https://docs.comfy.org/tutorials/partner-nodes/pricing#pixverse-v7). |

Official sources: [ComfyUI changelog](https://docs.comfy.org/changelog), [Seedance 2.6 node guide](https://docs.comfy.org/tutorials/partner-nodes/bytedance/seedance-2-6), [HappyWan node update](https://github.com/Comfy-Org/ComfyUI/pull/18545), [PixVerse V7 node guide](https://docs.comfy.org/tutorials/partner-nodes/pixverse/pixverse-v7.md), [Partner Node requirements](https://docs.comfy.org/tutorials/partner-nodes/overview).

### Kling 4.5 Preview (Direct Overseas API)

Checked 2026-12-18. The overseas Kling API launched `kling-4.5-preview` in beta on December 15. Text-to-video and image-to-video support 3–45 seconds at 480p or 1080p. Draft mode makes a 480p draft first, then uses its unexpired `draft_id` for a 1080p finish; those steps are billed separately. Use the direct API's model path and pricing, not the Comfy Router model ID or Comfy credits.

Official sources: [Kling API updates](https://kling.ai/document-api/updates/api.md), [video pricing](https://kling.ai/document-api/pricing/base/video.md).

### Together AI Serverless (Scheduled Removals)

Checked 2026-12-22. Together now lists **January 4, 2027**, rather than December 18, 2026, for removal of Serverless video routes including `Wan-AI/wan2.7-t2v`, `Wan-AI/wan2.7-i2v`, `Wan-AI/wan2.7-r2v`, `Wan-AI/wan2.7-videoedit`, `ByteDance/Seedance-2.5`, `google/veo-3.1`, and `google/veo-3.1-lite`. The table also lists HappyHorse routes, which are not Bailian's HappyWan routes. Together does not give a cutoff time, recommend replacements, or list on-demand dedicated support for these video IDs. Check the [full removal list](https://docs.together.ai/docs/deprecations#scheduled-deprecations) for each active or fallback ID. A scheduled removal date does not confirm current callability or affect the corresponding direct provider APIs.

## Current Open Weights

| Family / date | Exact official weight ID | Params / capability | Weight license | Lifecycle |
| --- | --- | --- | --- | --- |
| Wan 2.2 | `Wan-AI/Wan2.2-T2V-A14B`, `...-I2V-A14B` | 27B MoE total / 14B active per step; T2V/I2V | Apache-2.0 | Current Wan open mainline |
| Wan 2.2 TI2V | `Wan-AI/Wan2.2-TI2V-5B` | 5B dense text+image-to-video | Apache-2.0 | Current |
| Wan 2.2 specialized | `Wan2.2-S2V-14B`, `Wan2.2-Animate-14B` | Audio-driven video; character animation/replacement | Apache-2.0 | Current specialized branches |
| HunyuanVideo 1.5 | `tencent/HunyuanVideo-1.5` | 8.3B DiT; T2V/I2V, 480p/720p, separate SR weights | Tencent Hunyuan Community License | Current HunyuanVideo mainline |
| LTX-2.3 | `Lightricks/LTX-2.3` | 22B synchronized audio/video; T2V/I2V/V2V/A2V/editing | LTX-2 Community License | Current, replaces original ~19B LTX-2 |
| LongCat-Video | `meituan-longcat/LongCat-Video` | 13.6B dense; T2V/I2V/video continuation | MIT including weights | Current base generation model |
| LongCat Avatar 1.5 | `meituan-longcat/LongCat-Video-Avatar-1.5` | Audio-driven portrait branch | Check exact card | Specialized, not base replacement |

### Historical / Compatibility Weights

| Model | Status |
| --- | --- |
| `zai-org/CogVideoX1.5-5B`, `...-I2V` | Latest official CogVideoX1.5 cards but 2024-era; retain for compatibility, not current overall recommendation |
| `hpcai-tech/Open-Sora-v2` | 11B T2V/I2V research release, Apache-2.0; no newer official checkpoint confirmed after 2025-03 |
| Wan 2.1, original HunyuanVideo, original LTX-Video/LTX-2 | Superseded within their own families by the current rows above |

## Abbreviations

| Abbreviation | Meaning |
| --- | --- |
| T2V | Text-to-video |
| I2V | Image-to-video |
| TI2V | Text-and-image-to-video |
| V2V | Video-to-video |
| A2V / S2V | Audio/speech-to-video |
| FLF2V | First/last-frame-to-video |

## Deployment And License Notes

- Video VRAM depends on frames, duration, resolution, temporal tiling, precision, text/audio encoders, VAE, and offload. Preserve the exact official pipeline when quoting a minimum.
- Wan A14B active parameters describe per-step compute; full MoE weights still affect storage/residency.
- HunyuanVideo 1.5 uses a custom community license with regional and large-service conditions; it is not Apache-2.0.
- LTX-2.3 uses a revenue-threshold community license; it is not MIT.
- Hunyuan3D and SongGeneration are not video-generation model rows and were removed.

## Official Open-Weight Sources

- Wan 2.2: <https://github.com/Wan-Video/Wan2.2>, <https://huggingface.co/Wan-AI>
- HunyuanVideo 1.5: <https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5>, <https://huggingface.co/tencent/HunyuanVideo-1.5>
- LTX-2.3: <https://github.com/Lightricks/LTX-2>, <https://huggingface.co/Lightricks/LTX-2.3>
- LongCat Video: <https://github.com/meituan-longcat/LongCat-Video>, <https://huggingface.co/meituan-longcat/LongCat-Video>
- CogVideoX: <https://github.com/zai-org/CogVideo>
- Open-Sora: <https://github.com/hpcaitech/Open-Sora>, <https://huggingface.co/hpcai-tech/Open-Sora-v2>
