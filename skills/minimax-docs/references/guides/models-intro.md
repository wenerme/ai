---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.minimaxi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 概览

> MiniMax 提供语言、视频、图片与语音模型，助力开发者高效构建智能应用。

### 语言模型

跨模型能力与参数差异见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)。

官方模型

| **模型名称**             | **介绍**                                                         |
| :- | :- |
| [MiniMax-M4](../api-reference/text-anthropic-api.md) | 2.74T 总参数原生多模态开源旗舰模型，支持 1M 上下文，长程编码能力全面进阶 |
| [MiniMax-M4-Highspeed](../api-reference/text-anthropic-api.md) | MiniMax-M4 高速版，同等效果，输出速度约 2\~3 倍，仅对按量付费开放 |
| [MiniMax-Internal-Model](../api-reference/text-anthropic-api.md) | 保留了部分领域最前沿能力的内部模型 |
| [MiniMax-M3.1-Flash](../api-reference/text-anthropic-api.md) | 原生多模态、1M 上下文的 Frontier Coding 模型，思考深度可调 |

三方模型

| **模型名称**             | **介绍**                                                         |
| :- | :- |
| [DeepSeek-Flash](https://platform.minimaxi.com/docs/guides/text-models-matrix.md) | DeepSeek V4.1 Flash（1214）三方模型，支持 1M 上下文与图文输入、可开关思考 |

> [accordion] 历史模型
>
> | **模型名称**             | **介绍** |
> | :- | :- |
> | [MiniMax-M3](../api-reference/text-anthropic-api.md) | 原生多模态、1M 上下文的 Frontier Coding 模型 |

### 视频模型

| **模型名称**             | **介绍**                   | **分辨率与时长**         | **帧率**     |
| :- | :- | :- | :- |
| [MiniMax-H3](../api-reference/video-generation-v2-create.md) | 新一代开放通用多模态视频模型 • 支持文生视频 / 图生视频 / 首尾帧 / 多模态参考 | • 768P / 2K • 4–15s | 24 fps |
| [MiniMax-H3-Highspeed](../api-reference/video-generation-v2-create.md) | MiniMax-H3 兼顾质量与速度版本 • 支持文生视频 / 图生视频 / 首尾帧 / 多模态参考 | • 480P / 768P • 4–15s | 24 fps |
| [MiniMax-H3-Lite](../api-reference/video-generation-v2-create.md) | MiniMax-H3 轻量版本 • 支持文生视频 / 图生视频 / 首尾帧 / 多模态参考 | • 480P / 768P • 4–15s | 24 fps |
| [MiniMax-H3-Max](../api-reference/video-generation-v2-create.md) | MiniMax-H3 极速生成版本 • 支持文生视频 / 图生视频 / 首尾帧 / 多模态参考 | • 480P / 768P • 5–15s | 24 fps |

> [accordion] 历史模型
>
> | **模型名称**             | **介绍**                   | **分辨率与时长**         | **帧率**     |
> | :- | :- | :- | :- |
> | [MiniMax Hailuo 2.3](https://platform.minimaxi.com/docs/api-reference/video-generation-t2v.md) | • 文生视频与图生视频 • 肢体动作、面部表情、物理表现与指令遵循全面升级 | • 1080p 6s • 768p 6s, 10s | 24 fps |
> | [MiniMax Hailuo 2.3 Fast](https://platform.minimaxi.com/docs/api-reference/video-generation-i2v.md) | • 图生视频 • 物理表现与指令遵循俱佳，更快更优惠 | • 1080p 6s • 768p 6s, 10s | 24 fps |
> | [MiniMax Hailuo 02](https://platform.minimaxi.com/docs/api-reference/video-generation-t2v.md) | • 文生视频与图生视频 • 1080p 原生，SOTA 指令遵循，极致物理表现 | • 1080p 6s • 768p 6s, 10s • 512p 6s, 10s | 24 fps |

### 图片模型

| **模型名称**            | **介绍**           | **特性**                         |
| :- | :- | :- |
| [MiniMax-H3-Image](https://platform.minimaxi.com/docs/api-reference/image-generation-h3-generations.md) | • 文生图与图片编辑 • 支持 1 \~ 16 张参考图 | • 输出尺寸可按宽高指定，也可按面积档和长宽比指定 • 支持流式输出 |
| [MiniMax-H3-Image-Highspeed](https://platform.minimaxi.com/docs/api-reference/image-generation-h3-generations.md) | • MiniMax-H3-Image 的高速版本 • 文生图与图片编辑 | • 参数与限制与 MiniMax-H3-Image 相同 |

> [accordion] 历史模型
>
> | **模型名称**            | **介绍**           | **特性**                         |
> | :- | :- | :- |
> | [image-01](https://platform.minimaxi.com/docs/api-reference/image-generation-t2i.md) | • 支持文生图、图生图 | • 画面表现细腻 |
> | [image-01-live](https://platform.minimaxi.com/docs/api-reference/image-generation-t2i.md) | • 支持文生图、图生图 | • 手绘、卡通等画风增强，支持画风参数设置 |

### 语音模型

| **模型名称**             | **介绍**           | **特性**                         |
| :- | :- | :- |
| [Speech-2.8-HD](../api-reference/speech-t2a-http.md) | • 新一代语音 HD 模型，情绪渲染融合语气词，重塑自然听感 | • 支持 40 种语言 • 支持 8 种情绪 • 支持指定语种与方言增强 |
| [Speech-2.8-Turbo](../api-reference/speech-t2a-http.md) | • 新一代语音 Turbo 模型，极致生成速度，更自然逼真的音频效果 | • 支持 40 种语言 • 支持 8 种情绪 • 支持指定语种与方言增强 |

> [accordion] 历史模型
>
> | **模型名称**             | **介绍**           | **特性**                         |
> | :- | :- | :- |
> | [Speech-2.6-HD](../api-reference/speech-t2a-http.md) | • 极致音质与韵律表现，生成更快更自然 | • 支持 40 种语言 • 支持 9 种情绪 • 支持指定语种与方言增强 |
> | [Speech-2.6-Turbo](../api-reference/speech-t2a-http.md) | • 音质优异，超低时延，响应更灵敏 | • 支持 40 种语言 • 支持 9 种情绪 • 支持指定语种与方言增强 |
> | [Speech-02-HD](../api-reference/speech-t2a-http.md) | • 拥有出色的韵律和稳定性，复刻相似度和音质表现突出 | • 支持 24 种语言 • 支持 7 种情绪 • 支持指定语种与方言增强 |
> | [Speech-02-Turbo](../api-reference/speech-t2a-http.md) | • 小语种能力增强，性能表现出色 | • 支持 24 种语言 • 支持 7 种情绪 • 支持指定语种与方言增强 |
