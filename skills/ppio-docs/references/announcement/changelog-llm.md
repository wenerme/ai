---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://ppio.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 模型 API 服务 发版记录📝 

> 查看 PPIO 模型 API 服务的模型更新、功能调整与版本发布记录，帮助开发者跟踪接口服务变化并安排应用兼容性验证。

## 2026年9月1日-9月4日

**模型调整** 🔧

* **部分多模态模型计划下线**

  Qwen-Image、Wan 2.5 Preview、Wan 2.6、Minimax Hailuo 2.3、万相 Wan 2.7、MiniMax Music 和 MiniMax Lyrics 的部分模型将于 2026 年 9 月 30 日下线。请在下线前完成业务迁移或调整。

  其中视频生成模型可迁移至 Kling 3.0。具体模型清单与替代方案请查看[官方公告](https://ppio.com/docs/announcement/announcement.md)。

  更新时间：2026-09-01

***

## 2025年9月22日-9月28日

**新增功能** ➕

* **qwen/qwen3-vl-235b-a22b-thinking 模型发布**

  Qwen3-VL——迄今为止Qwen系列中最强大的视觉-语言模型。PPIO国内首发支持！

  更新时间：2025-09-24
* **qwen/qwen3-vl-235b-a22b-instruct 模型发布**

  Qwen3-VL——迄今为止Qwen系列中最强大的视觉-语言模型。PPIO国内首发支持！

  更新时间：2025-09-24
* **minimax-hailuo-02支持首尾帧**

  首尾帧是海螺AI推出的视频生成技术，通过指定起始和结束画面（首帧和尾帧），自动生成中间动态过渡视频，支持复杂指令执行和电影级效果，适用于电商广告、一键换装等场景。

  更新时间：2025-09-26
* **Seedance V1 Lite/Pro上线与调整**

  seedance 1.0 是字节跳动豆包大模型团队最新推出的视频生成基础模型，包含lite和pro两个版本，支持的能力和价格与官网完全对齐。

  **Seedance V1 Lite 文生视频**

  **Seedance V1 Lite 图生视频**

  **Seedance V1 Pro 文生视频**

  **Seedance V1 Pro 图生视频**

  更新时间：2025-09-26

***

## 2025年9月15日-9月19日

**新增功能** ➕

* **上线 seedream-4.0模型**

  Seedream是基于领先架构的SOTA级多模态图像创作模型。其打破传统文生图模型的创作边界，原生支持文本、单图和多图输入，用户可自由融合文本与图像，在同一模型下实现基于主体一致性的多图融合创作、图像编辑、组图生成等多样玩法，让图像创作更加自由可控。

  按实际生成的图片张数计费，生成失败不收费。

  更新时间：2025-09-19

***

## 2025年8月18日-8月22日

**新增功能** ➕

* **上线音频生成模型 MiniMax Speech-2.5**

  派欧云平台上线现已上线 MiniMax 新一代语音合成（TTS）模型：**MiniMax Speech-2.5-hd-preview 和 MiniMax Speech-2.5-trubo-preview**。

  Speech 2.5 是 MiniMax 推出的新一代语音生成模型，在多语种表现力、音色复刻和语言覆盖范围上实现重大突破。

  * Speech-2.5-HD (高保真版)：最新的HD模型，韵律表现出色，复刻相似度极佳，专为高品质音频场景设计，提供录音棚级别的高保真音质。
  * Speech-2.5-Turbo (极速版)：最新的Turbo模型，追求极致的响应速度和超低延迟，满足高并发、实时性要求高的场景。支持40个语种。

  欢迎在本平台体验 **MiniMax Speech-2.5-hd-preview** 和 **MiniMax Speech-2.5-trubo-preview**，感受高质量语音生成新体验。

  更新时间：2025-08-21
* **上线图像编辑 Qwen-Image-Edit 模型**

  **Qwen-Image-Edit** 基于 Qwen-Image 模型进⼀步训练，将其独特的文本渲染能力延展至图像编辑领域，实现了对图片中文字的精准编辑。

  核心亮点：

  语义与外观双重编辑：不仅支持像素级的局部修改（如增删元素，背景丝毫不变），还支持涉及全局的创意编辑（如IP重绘、物体旋转、风格迁移）。

  精准文字编辑：可直接修改图片中的中英文文字，并完美保留原始字体、大小和风格。

  顶尖性能：在多项公开基准测试中达到业界顶尖（SOTA）水平。

  欢迎在本平台体验 **Qwen-Image 图像编辑** 模型。

  更新时间：2025-08-21
* **上线文生视频模型 Pixverse V4.5 Text to Video 和图生视频模型 Pixverse V4.5 Image to Video**

  Pixverse 4.5 是爱诗科技 Pixverse AI 最新发布的AI视频模型。

  核心亮点：

  20+电影级镜头控制: 新增动态平移、变焦、推拉镜头等多种镜头运动选项，支持通过提示词精确调整视角与运镜，打造专业级视频效果.

  多图参考与融合: 支持同时输入多张图像作为参考，通过Fusion模式无缝融合多个元素，生成风格一致、内容丰富的场景。

  复杂动作优化: 模型对高速运动、群体交互等复杂动作的处理能力显著提升，生成的视频动作更自然、破绽更少。

  欢迎在本平台体验 **Pixverse V4.5 文生视频** 和 **Pixverse V4.5 图生视频**，探索其卓越的视频生成能力。

***

## 2025年8月11日-8月15日

**新增功能** ➕

* **上线视频生成模型 Vidu Q1**

  Vidu Q1 是生数科技于2025年4月全球上线的多模态视频生成模型，具备1080P分辨率直出能力与AI音效同步生成功能。该模型在VBench-1.0的视频质量、语义一致性指标及VBench-2.0的常识推理、物理理解维度达到SOTA水平，同时在国内SuperCLUE图生视频榜单的动漫与写实风格类别中均位列第一。

  欢迎在本平台体验 Vidu Q1 模型的文生视频、图生视频、首尾帧和参考生视频能力，让创意变为现实。

  更新时间：2025-08-14
* **上线视频生成模型 Vidu 2.0**

  Vidu 2.0 是生数科技于2025年1月全球上线的多模态视频生成模型，能在10秒内生成长度为4秒、分辨率为512P的单片段视频，风格、主题更一致，首尾帧更自然，一次性生成四条素材，让效率在翻倍。

  欢迎在本平台体验 Vidu 2.0 的图生视频、首尾帧和参考生视频能力，感受高效的视频生成技术。

  更新时间：2025-08-14

***

## 2025年8月4日-8月8日

**新增功能** ➕

* **上线文生图模型 Qwen-Image**

  **Qwen-Image** 是一款基于 200 亿参数 MMDIT 架构的新一代文本到图像生成模型。该模型在原生文本渲染方面表现卓越，尤为擅长生成包含高集成度文字的复杂视觉内容。

  核心亮点：

  * SOTA 级文本渲染能力 — 英文效果媲美 GPT-4o，中文效果为同类最佳。
  * 像素级文本生成技术 — 无覆盖层，完全集成。
  * 精通通用图像生成  — 能够创作从写实、动漫、印象派、科幻、水墨等多种艺术风格的作品。
  * 支持多样化字体选择及复杂的图文布局设计。

  欢迎在本平台体验 Qwen-Image，让创意变为现实。

  更新时间：2025-08-06
* **上线文生视频模型 Wan 2.2 Text to Video 和图生视频模型 Wan 2.2 Image to Video**

  Wan2.2 是全球首个开源的、具有电影级控制能力的 MoE 架构视频生成模型，有效解决视频生成处理 Token 过长导致的计算资源消耗大问题。

  Wan2.2-T2V、Wan2.2-I2V 两款模型均由高噪声专家模型和低噪专家模型组成，分别负责视频的整体布局和细节完善，在同参数规模下，可节省约 50% 的计算资源消耗，在模型能力上，Wan2.2 在复杂运动生成、人物交互、美学表达、复杂运动等维度上也取得了显著提升。

  欢迎在本平台体验 Wan 2.2 Text to Video 和 Wan 2.2 Image to Video，探索其卓越的视频生成能力。

  更新时间：2025-08-08

***

## 2025年7月28日-8月1日

**新增功能** ➕

* **上线文生图模型 Seedream3.0**

  **Seedream3.0** 文生图模型是基于字节跳动视觉大模型打造的新一代文生图模型，提供精准理解文本输入，生成高图文匹配、高美感的图像的能力，支持 2048 以下分辨率直出，各类场景下的效果均大幅提升。

  更新时间：2025-08-01

***

## 2025年7月21日-7月25日

**新增功能** ➕

* **上线编程模型 Qwen3 Coder 480B A35B Instruct**

  由 Qwen 团队推出的尖端开源编程模型 Qwen3-Coder-480B-A35B-Instruct 已正式上线派欧云平台。该模型在智能体编程（Agentic Coding）、浏览器自动化以及核心开发任务中，展现出与 Claude Sonnet 同级的卓越性能，能够助力高效的代码生成与复杂任务处理。

  欢迎在本平台体验 [**Qwen3 Coder 480B A35B Instruct**](https://ppio.com/llm/qwen-qwen3-coder-480b-a35b-instruct) ，享受其顶尖性能表现。

  更新时间：2025-07-23
* **上线大语言模型 Qwen3-235B-A22B-Instruct-2507**

  派欧云平台上线基于 Qwen3-235B 架构的多语言指令微调混合专家语言模型 **Qwen3-235B-A22B-Instruct-2507**。该模型采用高效混合专家（MoE）架构，每次前向推理仅激活 220 亿参数，实现了性能与效率的完美平衡。通过动态调用最优专家子网络，能够灵活处理不同类型任务。

  Qwen3-235B-A22B-Instruct-2507 原生支持 26.2 万 token 的超长上下文窗口（约 200 万单词），特别适合长文档分析、完整代码库理解及跨段落推理等复杂场景。

  欢迎在本平台体验 [**Qwen3-235B-A22B-Instruct-2507**](https://ppio.com/llm/qwen-qwen3-235b-a22b-thinking-2507)，体验其高效智能的多语言理解能力。

  更新时间：2025-07-23

***

## 2025年7月14日-7月18日

**新增功能** 💡

* **Playground 支持 Function Call**

  为了更好地满足用户对智能查询功能的需求，我们在模型交互 Playground 中正式推出 **Function Call** 功能！

  **功能亮点：**

  * **自定义查询**：用户可通过 JSON 格式输入查询需求，并为其设置主题标签
  * **智能交互**：在对话页面输入与主题相关的问题，模型将自动调用相关资料进行精准回答
  * **三大优势**：
    * ⚡ **更强时效性** - 实时获取最新信息
    * 🎯 **更低幻觉率** - 基于真实数据源，减少错误信息
    * 📈 **更高准确率** - 正本清源，确保回答质量

  此外，我们特别为用户准备了**三个完整的 Function Call 示例**，即使是初次接触的用户也能快速上手。

  更新时间：2025-07-18

***

## 2025年7月7日-7月11日

**新增功能**➕

* **上线音频生成模型 MiniMax Speech-02 和音频克隆模型 MiniMax Voice Cloning**

  派欧云平台上线音频生成模型 **MiniMax Speech-02-HD**、**MiniMax Speech-02-Turbo** 以及音频克隆模型 **MiniMax Voice Cloning。**

  MiniMax Speech 02 具备强大的泛化能力，能够轻松驾驭32语种、不同口音、不同情绪的人声。该模型自5月发布以来，在Artificial Analysis榜单中持续位列全球第一名。

  MiniMax Voice Cloning 适用于IP复刻、音色克隆等需要快速复刻某一音色的相关场景，支持单、双声道复刻声音，支持指定音频文件快速复刻相同音色的语音。

  欢迎在本平台体验 **MiniMax Speech-02** 和 **MiniMax Voice Cloning**，感受高质量语音生成与自然拟真声音克隆带来的智能语音新体验。

  更新时间：2025-07-10
* **上线多模态大模型 GLM 4.1V 9B Thinking**

  派欧云平台上线多模态大模型 **GLM-4.1V-9B-Thinking**，该模型是由智谱 AI 与清华大学 KEG 实验室联合发布的开源视觉语言模型（VLM），专为处理复杂的多模态认知任务设计。其作为一个 9B 参数规模的轻量级模型，在 28 项权威评测基准中，有 18 项的表现持平甚至超越了 72B 参数规模的 Qwen-2.5-VL-72B。该模型不仅在图文理解、数学科学推理、视频理解等任务上表现卓越，还支持高达 4K 分辨率的图像和任意宽高比输入。

  欢迎在本平台体验 [GLM 4.1V 9B Thinking](https://ppio.com/llm/thudm-glm-4.1v-9b-thinking)，体验高效智能的多模态交互。

  更新时间：2025-07-10
* **上线MoE大模型 Kimi K2 Instruct**

  PPIO上线MoE大模型 **Kimi K2 Instruct**，Kimi K2 是一种最先进的专家混合 （MoE） 语言模型，具有 320 亿个激活参数和 1 万亿个总参数。使用 Muon 优化器进行训练，Kimi K2 在前沿知识、推理和编码任务方面实现了卓越的性能，同时针对代理功能进行了精心优化，专为工具使用、推理和自主解决问题而设计。

  欢迎在本平台体验 [**Kimi K2 Instruct**](https://ppio.com/llm/moonshotai-kimi-k2-instruct)，畅享其强大的推理解决能力。

  更新时间：2025-07-11

***

## 2025年6月16日-6月20日

**新增功能**➕

* **首发上线 MiniMax 最新发布的视频生成模型 Hailuo 02**

  派欧云平台首发上线 MiniMax 最新发布的视频生成模型 Hailuo 02。Hailuo 02 拥有顶尖的指令遵循能力，能够处理极端物理场景，比如做特技表演，可生成 6 秒的 768P 或 1080P 分辨率超清视频，以及 10秒的 768P 分辨率视频。

  欢迎在本平台体验 MiniMax-Hailuo-02，探索其卓越的视频生成能力！

  更新时间：2025-06-18
* **PPIO上线推理模型 MiniMax-M1-80k**

  派欧云平台上线 MiniMax-M1 模型，该模型是世界上第一个开放权重、大规模混合注意力推理模型。MiniMax-M1 采用混合专家 （MoE）架构 ，支持 100 万个令牌的上下文长度，是 DeepSeek R1 上下文大小的 8 倍，在长输入推理与真实软件工程场景中实现了业界领先的性能，欢迎体验。

  更新时间：2025-06-17

***

## 2025年5月26日-5月30日

**新增功能**➕

* **新增 DeepSeek-R1-0528 模型**

  派欧云平台现已提供的最新高性能DeepSeek R1 模型——DeepSeek-R1-0528 。DeepSeek-R1-0528 作为DeepSeek团队发布的最新开源模型，具备非常强悍的推理性能，尤其在编程、数学、推理任务上达到了开源模型最先进的水平。

  欢迎在本平台体验 [DeepSeek-R1-0528](https://ppio.com/llm/deepseek-deepseek-r1-0528)，探索其卓越的推理能力！

  更新时间：2025-05-28

**服务下线**🧩

* **部分大语言模型已正式下线**

  为持续提升模型性能与用户体验,部分大语言模型(LLM)现已正式停止服务,下架模型及相应替换模型列表如下：

  | **下架模型** | **下架时间** | **替换模型** |
  | :- | :- | :- |
  | qwen/qwen3-14b-fp8 | 2025-5-28 | qwen/qwen3-32b-fp8 |
  | qwen/qwen3-0.6b-fp8 | 2025-5-28 | qwen/qwen3-32b-fp8 |
  | qwen/qwen3-1.7b-fp8 | 2025-5-28 | qwen/qwen3-32b-fp8 |
  | qwen/qwq-32b | 2025-5-28 | qwen/qwen-2.5-72b-instruct |

  如您在使用过程中遇到任何问题，欢迎随时联系我们的技术支持团队。感谢您的理解与支持！

  更新时间：2025-05-28

***

## 2025年5月12日-5月16日

**新增功能**🌐

* **大语言模型API上线企业私有化部署服务**

  大语言模型 API 产品推出全新企业私有化部署方案，具备企业级性能与弹性扩展能力，零运维压力，按需计费、费用透明，满足高安全性与定制化需求。欢迎您提交需求，获取专属优化方案[https://ppio.com/consultation。](https://ppio.com/consultation。)

  更新时间：2025-05-16

***

## 2025年5月6日-5月9日

**新增功能**🤗

* **模型广场增加分类筛选器功能**

  大语言模型 API 产品中正式上线**分类筛选器功能**。用户可在模型广场中按**厂商、价格、上下文长度、模型规格等维度**快速筛选，精准定位所需模型，大幅提升选择效率与使用体验。

  更新时间：2025-05-09

***

## 2025年4月28日-4月30日

**新增功能**☁️

* **图像/视频 API 新增速率限制机制**

  图像、视频类 API 产品现已支持 **Rate Limit（速率限制）机制**，用于控制调用频率，提升接口稳定性与服务公平性：

  1. **IPM（Image Per Minute）**：限制每分钟可生成的图像数量；
  2. **RPM（Requests Per Minute）**：限制每分钟的 API 请求次数。

  当调用频率超过限制时，将返回速率限制提示。建议合理安排调用计划，避免请求被限制。如需更高调用频率，可提交申请。

  更新时间：2025-04-30
* **上线 Qwen3 系列模型**

  上线 Qwen3 系列模型： [Qwen3 0.6B ](https://ppio.com/llm/qwen-qwen3-0.6b-fp8)、[Qwen3 1.7B](https://ppio.com/model-api/console) 、 [Qwen3 4B](https://ppio.com/llm/qwen-qwen3-4b-fp8) 、 [Qwen3 8B](https://ppio.com/llm/qwen-qwen3-8b-fp8) 以及  [Qwen3 14B](https://ppio.com/llm/qwen-qwen3-14b-fp8)  ，其中 [Qwen3 0.6B](https://ppio.com/llm/qwen-qwen3-0.6b-fp8) 、 [Qwen3 1.7B](https://ppio.com/model-api/console) 与 [Qwen3 4B](https://ppio.com/llm/qwen-qwen3-4b-fp8) 为**限时免费**模型。

  更新时间：2025-04-30
* **大语言模型 API 速率限制（Rate Limits）规则更新**

  根据用户 **最近充值金额**，系统自动划分为 **L1-L5** 五个服务级别，不同级别对应不同的 **RPM（每分钟请求数）** 和 **TPM（每分钟 Token 数）** 限制。详情请查看文档：[调用频率控制（Rate Limits）](../model/llm-rate-limits.md)。

  更新时间：2025-04-30
* **上线 Deepseek 新模型**

  上线 Deepseek 新模型 [**Deepseek Prover V2 671B**](https://ppio.com/llm/deepseek-deepseek-prover-v2-671b) 。

  更新时间：2025-04-30
* **首批大参数 Qwen3 模型上线**

  上线大参数 Qwen3 模型 [Qwen3-235B-A22B](https://ppio.com/llm/qwen-qwen3-235b-a22b-fp8) 、[Qwen3-30B-A3B](https://ppio.com/llm/qwen-qwen3-30b-a3b-fp8) 以及 [Qwen3-32B ](https://ppio.com/llm/qwen-qwen3-32b-fp8)。

  更新时间：2025-04-29

***

## 2025年4月21日-4月25日

**新增功能** 👏

* **GLM-4-0414 系列及 Qwen2.5-7B-Instruct 模型上新**

  今年3月，智谱曾预告会在 4 月中旬开源新的GLM模型，现在，GLM-4-0414 系列准时登场。此次开源的新模型覆盖**基座、推理、沉思**三大类型，根据官方公布数据显示，部分模型可在性能上比肩 OpenAI 的 GPT-4o 和 DeepSeek 的 V3/R1 系列模型。

  作为一站式 AIGC 云服务平台，PPIO 派欧云随即上线了上述模型及 Qwen2.5-7B-Instruct 限时免费版，并对模型进行了全链路优化，在保持原始模型精度的前提下大幅降低推理延迟，开发者通过 API 接口即可高效调用模型。

  1. [thudm/glm-4-9b-0414](https://ppio.com/llm/thudm-glm-4-9b-0414)
  2. [thudm/glm-z1-9b-0414](https://ppio.com/llm/thudm-glm-z1-9b-0414)
  3. [thudm/glm-z1-32b-0414](https://ppio.com/llm/thudm-glm-z1-32b-0414)
  4. [thudm/glm-4-32b-0414](https://ppio.com/llm/thudm-glm-4-32b-0414)
  5. [thudm/glm-z1-rumination-32b-0414](https://ppio.com/llm/thudm-glm-z1-rumination-32b-0414)

  更新时间：2025-04-25

***

## 2025年4月14日-4月18日

**新增功能** 🤩

* **邀请活动更新**

  1. 在本次规则调整中，对邀请所得代金券的使用范围进行了扩大：代金券支持用于 PPIO 派欧云**所有大语言模型**
  2. 针对部分模型开放了**限时免费**。以下是开放免费使用的模型列表：

     baai/bge-m3

     thudm/glm-4-9b-chat

     qwen/qwen2.5-7b-instruct
  3. RPM 限制调整：对于账户有余额的付费用户，**RPM 限制进行了放宽**。详情见 [RPM 限制文档页](../model/llm-rate-limits.md)

  更新时间：2025-04-17
* **控制台支持大语言模型 rate limit 展示**

  控制台现已支持 **大语言模型的速率限制信息展示**，用户可直观查看各模型的默认请求速率，便于合理规划调用频率。

  同时，新增速率限制变更申请入口，支持根据业务需求提交速率提升申请。

  更新时间：2025-04-17

**已知问题修复**🚩

* **模型广场切换模型时，网页 URL 同步更新**

  使用模型广场切换模型，网页 URL 会根据模型名称同步更新。

  更新时间：2025-04-17

***

## 2025年3月31日-4月3日

**新增功能** 🤖

* **新增模型 Qwen2.5 VL 72B Instruct**

  Qwen2.5 VL 72B Instruct 是PPIO 派欧云平台推出的最新高性能多模态大语言模型，具备更强的视觉理解能力，在复杂推理和决策能力等方面也具有较好表现。

  更新时间：2025-03-31

***

## 2025年3月24日-3月28日

**新增功能** 💡

* **新增模型 deepseek-v3-0324**

  deepseek-v3-0324 是PPIO 派欧云平台推出的最新高性能大语言模型，是深度求索（DeepSeek）团队旗舰级对话模型系列的最新版本，采用混合专家（Mixture-of-Experts, MoE）架构，参数量达685B参数。

  更新时间：2025-03-26
* **大语言模型服务支持文本检索**

  大语言模型体验中心支持文件检索。

  更新时间：2025-03-24

***

## 2025年3月17日-3月21日

**新增功能** 🎉

* **大语言模型 Playground 支持联网搜索功能**

  大语言模型在线体验中心支持限时免费联网搜索功能。

  更新时间：2025-03-21

***

## 2025年3月3日-3月7日

**新增功能** ✨

* **PPIO 派欧云发布 Qwen 系列推理模型：Qwen: QwQ 32B**

  QwQ 是 Qwen 系列的推理模型。与传统的指令调优模型相比，QwQ 具备思考和推理能力，能够在下游任务中实现显著增强的性能，尤其是在解决困难问题方面。QwQ-32B 是中型推理模型，能够在与最先进的推理模型（如 DeepSeek-R1、o1-mini）的对比中取得有竞争力的性能，快速体验入口：[https://ppio.com/llm/qwen-qwq-32b。](https://ppio.com/llm/qwen-qwq-32b。)

  更新时间：2025-03-07
* **Deepseek-V3 支持 function calling 功能**

  Deepseek/deepseek-v3 模型支持 function call 功能。使用方法见[接口文档](https://ppio.com/docs/model/llm-function-calling.md)。

  更新时间：2025-03-06
* **PPIO 派欧云发布 Deepseek R1/V3 Turbo 性能加速版！**

  DeepSeek V3 (Turbo) 、DeepSeek R1 (Turbo) 模型是PPIO 派欧云平台提供的最新高性能 DeepSeek V3/R1 模型，全参数，满血版，与官方效果一致，性能更强更稳定。

  更新时间：2025-03-05
* **为保障平台资源与服务稳定，调整以下模型 RPM 为 10，详情请参考**[**调用频率控制**](../model/llm-rate-limits.md)**。**

  deepseek/deepseek-r1/community

  deepseek/deepseek-v3/community

  更新时间：2025-03-04


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
