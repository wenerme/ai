# 模型发布公告

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

本文介绍了火山方舟大模型服务平台的新模型发布记录与特性，欢迎体验。

> 产品功能更新公告请见：
> * [产品更新公告](https://ark.volcengine.com/docs/product-update-announcements)

> 历史模型发布公告 ：
> * [模型发布公告 2025](https://ark.volcengine.com/docs/model-release-announcement-2025)
> * [模型发布公告 2024](https://ark.volcengine.com/docs/model-release-announcement-2024)

<span id="202612"></span>
## 202612

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seedance-2-6-261215 |视频生成模型 |新发布 |Seedance 系列的新一代模型，在高动态表现、画面美感和指令遵循方面进一步提升。调用指南请参考 [Doubao-Seedance-2.6 与 2.5 系列教程](https://ark.volcengine.com/docs/seedance-2-5-and-2-6)。 |
|字节跳动 |doubao-seedance-2-6-flash-261215 |视频生成模型 |新发布 |面向高频、批量视频生产的轻量级模型，延续 Seedance-2.6 的核心创作能力，兼顾生成效果与成本。调用指南请参考 [Doubao-Seedance-2.6 与 2.5 系列教程](https://ark.volcengine.com/docs/seedance-2-5-and-2-6)。 |
|字节跳动 |doubao-seed-evolving |深度思考模型 |更新 |本次升级围绕多模态理解与 Agent 能力展开：新增音频输入，模型可统一理解文本、图像、视频与音频；面向专业办公与创作类任务，任务规划、工具编排与成果交付进一步成熟。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-2-2-turbo-261215 |深度思考模型 |新发布 |Seed 系列的新一代模型，在通用 Agent、办公与知识工作、多模态理解等方向均有升级。模型具备稳定的任务规划与工具调用能力，可端到端完成信息调研、数据分析与长文档交付，同时在推理效率与单位任务成本上进行了优化，更适配企业高频、规模化的业务场景。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |coze-2-2-turbo-261215 |深度思考模型 |新发布 |Coze 系列首款模型，专门面向企业生产场景进行增强。模型在 Coding 与 Agent 两条主线上同步提升，并且在能力增强的同时 Token 效率进一步增强。在全栈开发、游戏开发、芯片开发等工程场景客户已充分验证，在通用办公与营销类 Agent 场景保持稳定表现。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-world-1-0-preview-261215 |世界模型 |新发布（邀测） |Doubao-Seed-World-1.0 是新一代实时交互世界模型，基于对时空关系与物理规律的理解，实时生成高真实感、音画同步的动态世界，支持键鼠操作、自然语言指令及拖拽轨迹控制，实现沉浸式世界探索与可控制的世界状态更改。如需调用 API，请联系您的客户经理申请邀测权限。接入流程请参见 [Doubao-Seed-World-1.0 接入教程](https://ark.volcengine.com/docs/seed-world-1-0)。 |
|深度求索 |deepseek-v4-1-flash-261214 |深度思考模型 |新发布 |DeepSeek V4.1 Flash 的 1214 迭代版本，重点增强 Agent 能力，原生支持自主操作电脑（Computer Use），在获得授权后可后台读屏、点击、输入，连续执行长程复杂任务；通过并行工具调用，在输出长度与上一版相近的情况下显著缩短端到端耗时。模型信息参见 [DeepSeek-V4.1-Flash](https://ark.volcengine.com/docs/deepseek-v4-1-flash)。 |
|深度求索 |deepseek-v4-1-flash-economy-261214 |深度思考模型 |新发布 |DeepSeek-V4.1 经济版与标准版采用完全相同的模型权重，能力与效果完全一致。经济版价格更低，回答生成速度略慢，适合注重成本、对生成速度要求不高的场景。模型信息参见 [DeepSeek-V4.1-Flash](https://ark.volcengine.com/docs/deepseek-v4-1-flash)。 |
|智谱 |glm-5-4-261123 |深度思考模型 |新发布 |智谱 AI 推出的 GLM 系列旗舰大语言模型，采用 MoE 混合专家稀疏架构，面向长程 Agent 与多文件复杂开发任务深度优化，支持超长上下文与持续推理，具备强大代码生成及调试能力。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |

<span id="202611"></span>
## 202611

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-audio-1-5-261128 |音频生成模型 |新发布 |面向内容创作者的专业级多模态音频生成模型。可基于自然语言 Prompt、参考音频、参考视频或图片输入，端到端生成包含角色对白、情绪表达、环境音、音效与配乐的完整音频内容；支持文生音频、参考音频生音频、参考视频生音频、参考音视频生音频能力，并支持独立的分轨生成和视频翻配能力；覆盖广播剧、有声书、播客、品牌音频、影视短剧、漫剧等多类创作场景。调用指南请参考[Seed-Audio-1.5 教程](https://ark.volcengine.com/docs/seed-audio-1-5)。 |
|字节跳动 |doubao-seed-evolving |深度思考模型 |更新 |Seed-Evolving 版本更新：本次升级集中在 Agent 复杂任务执行与抗幻觉能力：多步骤任务的任务规划与结果验收更完整，工具调用与事实一致性明显改善；多数场景的响应时延与单次成本同步下降。版本升级自动生效，通过统一 Model ID `doubao-seed-evolving` 调用即可获取最新版本的模型服务。模型详情请参考 [Seed-Evolving](https://ark.volcengine.com/docs/latest-model)。 |
|字节跳动 |doubao-seedance-2-5-flash-261115 |视频生成模型 |新发布 |Doubao-Seedance-2.5 系列视频生成模型，支持文生视频、首帧/首尾帧生视频、全模态参考生视频、视频编辑和视频延长，不支持样片模式，支持 480p、720p 分辨率。调用指南请参考 [Doubao-Seedance-2.6 与 2.5 系列教程](https://ark.volcengine.com/docs/seedance-2-5-and-2-6)。 |

<span id="202610"></span>
## 202610

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seedream-5-5-261028 |图片生成模型 |新发布 |Doubao-Seedream-5.5 是豆包最新图像创作模型，增强多轮精准编辑能力，支持原生 RGBA 图片生成。图层拆分更精细，最多输出 1 张底图和 99 个图层，并提供富文本 OCR 信息。使用请参见 [Doubao-Seedream-5.5 教程](https://ark.volcengine.com/docs/seedream-5-5)。 |
|月之暗面 |kimi-k3-1-pro-261024 |深度思考模型 |新发布 |Kimi-K3.1-Pro 是月之暗面旗舰模型，面向企业级长程任务与 Agentic 编程，支持深度思考、函数调用与上下文缓存，适配复杂工程与智能体应用。 |
|深度求索 |deepseek-v4-1-flash-261017 |深度思考模型 |新发布 |DeepSeek-V4.1-Flash 新版本，通过基于自反馈的强化学习训练，进一步提升复杂编程及完整项目开发能力，在游戏开发、3D 建模等“许愿式编程”场景表现更优；同时缩短任务运行时间与输出长度，实现效果、速度和成本的综合提升。模型信息参见 [DeepSeek-V4.1-Flash](https://ark.volcengine.com/docs/deepseek-v4-1-flash)。 |
|深度求索 |deepseek-v4-1-flash-economy-261017 |深度思考模型 |新发布 |DeepSeek-V4.1-Flash经济版与标准版采用完全相同的模型权重，能力与效果完全一致。经济版价格更低，回答生成速度略慢，适合注重成本、对生成速度要求不高的场景。模型信息参见 [DeepSeek-V4.1-Flash](https://ark.volcengine.com/docs/deepseek-v4-1-flash)。 |

<span id="e71f21ae"></span>
## 202609

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-2-1-lite-260915 |深度思考模型 |新发布 |新一代全模态大模型，原生支持文本、视觉、音频统一理解，具备 1M 超长上下文窗口，多模态综合能力优秀、在 Coding 与 Agent 场景下任务完成能力提升显著。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-2-1-pro-260915 |深度思考模型 |新发布 |迈向生产级智能的新一代大模型，全面升级 Coding、Agent 与多模态能力，以更强的自主规划、长链路执行和动态修复能力，胜任企业真实复杂任务。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|深度求索 |deepseek-v4-1-flash-260910 |深度思考模型 |新发布 |DeepSeek-V4.1-Flash 是 DeepSeek 全新 CED 架构的首发模型。552B 总参数，每 token 仅激活 8-16B（输入 8B / 输出 16B），并具备原生多模态视觉理解能力。KV Cache 压缩至上一代 HBM 的 1/4、SSD 的 1/8，显著降低长上下文与 Agent 任务成本。模型信息参见 [DeepSeek-V4.1-Flash](https://ark.volcengine.com/docs/deepseek-v4-1-flash)。 |
|智谱 |glm-5-3-flash-260828 |深度思考模型 |新发布 |GLM-5.3-Flash 是 GLM-5 系列首个原生多模态模型，以极致低成本架构实现超越 GLM-5.2 的更强智能。GLM-5.3-Flash 是首个采用稀疏注意力与线性注意力混合架构的开源前沿模型。在保持精准长上下文能力的同时，显著降低计算与服务成本。Coding 视觉能力被原生融入 Coding 循环，使模型能够主动观察界面、渲染结果与交互反馈，并据此持续测试和改进。并且进一步拓展至 Office、金融研究和专业文档等工作场景。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-evolving |深度思考模型 |更新 |Seed-Evolving 版本更新：Agent 长程任务执行与异步子任务验收更可靠，多模态理解与处理效率提升，深度调研和工具执行的可信度增强，Office 办公跨应用协同及 Coding 工程实践能力进一步提升。版本升级自动生效，通过统一 Model ID `doubao-seed-evolving` 调用即可获取最新版本的模型服务。模型详情请参考 [Seed-Evolving](https://ark.volcengine.com/docs/latest-model)。 |
|字节跳动 |doubao-seedream-5-0-flash-260915 |图片生成模型 |新发布 |面向高精度图片生成场景，能力与 Seedream-5.0-pro 完全一致，支持交互编辑、图层拆分、原生多语种生成等特色能力；Seedream-5.0-flash 生图速度更快、价格更低，适合对时延和成本敏感的业务场景。调用指南请参考 [Doubao-Seedream-5.0 系列教程](https://ark.volcengine.com/docs/seedream-5-0-pro)。 |

<span id="f3a2c9b1"></span>
## 202608

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-evolving |深度思考模型 |更新 |Seed-Evolving 版本更新：进一步强化从需求理解、信息检索到工具执行和结果输出的完整 Agent 任务链路；通用 Agent 与 Coding、深度搜索与真实性、工具调用与复杂任务、视觉理解与长程规划能力持续增强，在真实开发、深度调研、流程自动化与多模态任务中表现更稳定，输出内容更真实可靠。版本升级自动生效，通过统一 Model ID `doubao-seed-evolving` 调用即可获取最新版本的模型服务。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|深度求索 |deepseek-v4-pro-ga-260813 |深度思考模型 |新发布 |高效通用模型，Agent 能力大幅增强，在代码修改、工具调用、多步骤任务执行等场景表现更优，支持思考与非思考双模式及 1M token 上下文。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|深度求索 |deepseek-v4-flash-ga-260731 |深度思考模型 |新发布 |旗舰混合推理模型，支持自适应深度思考与通用对话双模式，较前代模型推理精度与响应速度显著提升。经多维度后训练优化，代码生成、数学推理及智能体工具调用任务表现进一步提升。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-evolving |深度思考模型 |更新 |Seed-Evolving 版本更新：通用综合能力全面提升，复杂代码任务、长程 Agent 执行表现优化，搜索与工具调用可靠性增强；显著改善搜索幻觉、工具调用幻觉、状态幻觉等问题，更好支撑真实开发、深度调研与自动化工作流等复杂场景。版本升级自动生效，通过统一 Model ID `doubao-seed-evolving` 调用即可获取最新版本的模型服务。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |

<span id="c7f1a0d3"></span>
## 202607

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-evolving |深度思考模型 |更新 |Seed-Evolving 版本更新：支持 1M 超长上下文，长程任务稳定性增强；tokens 消耗更少，工具调用更简洁，整体效率提升。版本升级自动生效，通过统一 Model ID `doubao-seed-evolving` 调用即可获取最新版本的模型服务。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|智谱 |glm-5-2-260617 |深度思考模型 |新发布 |面向长程自主编码场景的旗舰开源模型，全面强化了大型代码库工程、长程任务规划与工具协同能力，在多个榜单上斩获开源第一，整体表现对齐海外闭源 SOTA 模型，开发场景的成功率进一步提升。它支持真正可用的 1M 上下文，可一次性承载项目级工程，且在执行复杂智能体任务时，指令遵循与工具调用更加稳定，一次任务即可贯通需求到多端可部署产物的完整开发链路。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |

<span id="a12b6c4d"></span>
## 202606

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-evolving |深度思考模型 |新发布 |面向 Agent 与 Coding 场景设计的 Seed 系列模型，具备复杂任务编排、长程规划、代码生成与工具调用等核心能力。模型采用动态迭代机制，每周至少发布一个版本更新，模型能力持续演进。可通过统一 Model ID `doubao-seed-evolving` 调用，始终获取最新版本的模型服务。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-2-1-pro-260628 |深度思考模型 |新发布 |面向 Coding 与 Agent 时代打造的新一代旗舰模型，在 Coding 工程交付、Agent 长链路任务执行与多模态理解三大方向全面升级，具备更强的需求理解、长期规划与持续修复能力。适用于复杂 Coding、长链路 Agent、多步骤工程交付等高复杂度任务探索及高价值生产场景。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-2-1-turbo-260628 |深度思考模型 |新发布 |面向规模化生产场景的低成本、低时延版本，功能齐备，效果比肩 `Doubao-Seed-2.1-pro`。适用于需要稳定承接大量线上调用的 Coding、Agent 与多模态理解任务，以及成本、吞吐与批量调用优先的企业级部署场景。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|字节跳动 |doubao-seed-character-260628 |角色模型 |新发布 |面向泛娱乐场景全面升级，角色扮演的剧情推理、对话节奏与情感递进能力显著增强，并新增 Human-like 自然聊天、thinking 与 VLM 多模态理解（视频/图片/表情包）能力，可主动激活对话并贴合语境回复。同时增强格式遵循与 function call/tool use 调用，覆盖更多泛娱乐场景，并支持透明缓存，进一步降本增效。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seedance-2-5-260628 |视频生成模型 |新发布 |新一代视频创作模型，在长叙事能力、全模态参考能力和编辑能力上全面提升。单次生成时长提升至 30 秒并支持多轮延长，单次参考多模态素材上限提升至 50 个，提供基于时间戳的精准编辑控制。调用指南请参考 [Doubao-Seedance-2.6 与 2.5 系列教程](https://ark.volcengine.com/docs/seedance-2-5-and-2-6)。 |
|字节跳动 |doubao-seedream-5-0-pro-260628 |图片生成模型 |新发布 |面向高精度图片生成场景，提供更精准的位置与元素控制能力。支持文生图、单张/多张参考图生图，以及通过交互编辑实现精准坐标定位和任意标记编辑，并新增支持 14 种语言的原生文字生成能力。调用指南请参考 [Doubao-Seedream-5.0 系列教程](https://ark.volcengine.com/docs/seedream-5-0-pro)。 |

<span id="b6d74f2a"></span>
## 202605

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|深度求索 |deepseek-v4-pro-260425 |深度思考模型 |新发布 |面向复杂 Agent 场景与企业级 Agentic Coding 工作流，原生支持 1M 超长上下文，具备突出的 Agentic Coding、数学推理、科学推理和代码推理能力，并完成多款主流开源 Agent 的适配优化，可支持从代码理解到复杂工程交付的全链路任务。同时，模型具备领先的世界知识与长文理解能力，适用于高阶科研、复杂办公和深度研究分析等高知识密度场景。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |
|深度求索 |deepseek-v4-flash-260425 |深度思考模型 |新发布 |面向高并发、低成本 Agent 场景，原生支持 1M 超长上下文，以更低成本提供接近旗舰模型的核心能力。在简单 Agent 任务上，模型与 DeepSeek-V4-Pro 表现接近，可覆盖大多数日常智能体与生产力场景；同时具备更快的响应速度和稳定的长文处理能力，适用于对成本和吞吐要求较高的企业级部署场景。调用指南请参考 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。 |

<span id="bbe71ee0"></span>
## 202604

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-2-0-lite-260428 |深度思考模型 |新发布 |面向企业规模化部署的轻量级全模态模型，支持文本、图片、语音、视频四模态跨模态联合理解。集成音画协同分析、长视频时序检索、全维度音频解析、代码开发、智能 Agent 与 GUI 闭环操作能力，适配大批量全模态推理业务场景。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seed-2-0-mini-260428 |深度思考模型 |新发布 |轻量均衡型全模态模型，支持文本、图片、语音、视频四模态理解与跨模态推理。精简推理链路以提升响应效率和运行稳定性，强化多语种及小语种处理能力，适用于通用轻量化多模态解析场景。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seedance-2-0-fast-260128 |视频生成模型 |更新 |全量发布，个人/企业购买资源包或者账户余额大于200元，均可使用。调用指南请参考 [Doubao-Seedance-2.0 系列教程](https://ark.volcengine.com/docs/seedance-2-0)。 |
|字节跳动 |doubao-seedance-2-0-260128 |视频生成模型 |更新 |全量发布，个人/企业购买资源包或者账户余额大于200元，均可使用。调用指南请参考 [Doubao-Seedance-2.0 系列教程](https://ark.volcengine.com/docs/seedance-2-0)。 |
|字节跳动 |doubao-seed-character-251128 |角色模型 |新发布 |面向角色扮演与故事叙事场景定向优化，新增长旁白故事能力，优化多人剧情互动，加强安全尺度，提升虚拟陪伴对话体验与输出可控性。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seed3d-2-0-260328 |3D 生成 |新发布 |相比 1.0 版本提升了产物生成质量，达到易雕刻、可仿真、可商用的水准。调用指南请参见 [3D 生成](https://ark.volcengine.com/docs/3d-generation)。 |
|影眸 |hyper3d-gen2-260112 |3D 生成 |新发布 |具备高精度的 3D 资产生成能力，自带完整 PBR 材质与 4K 纹理，几何锐利、材质真实，支持复杂模型自动拆件为可编辑零部件。调用指南请参见 [影眸 API](https://ark.volcengine.com/docs/shadoweye-create-3d-generation-task-api) |
|数美万物 |hitem3d-2-0-251223 |3D 生成 |新发布 |支持最高 1536³ 超高分辨率建模，精确还原浮雕纹理、微小结构和复杂曲面；完整 PBR 材质一步直出，颜色、法线、金属度、粗糙度随模型同步生成。调用指南请参见 [数美 API](https://ark.volcengine.com/docs/shumei-create-3d-generation-task-api) |

<span id="b18f1c7e"></span>
## 202602

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|字节跳动 |doubao-seed-2-0-pro-260215 |深度思考模型 |新发布 |旗舰级全能通用模型，面向 Agent 时代 的复杂推理与长链路任务执行场景。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seed-2-0-lite-260215 |深度思考模型 |新发布 |面向高频企业场景兼顾性能与成本的均衡型模型，综合能力超越上一代 Doubao-Seed-1.8。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seed-2-0-mini-260215 |深度思考模型 |新发布 |面向低时延、高并发与成本敏感场景，强调快速响应与灵活推理部署。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
|字节跳动 |doubao-seed-2-0-code-preview-260215 |编程模型 |新发布 |面向企业级编程需求优化，在 Doubao-Seed-2.0 优秀的 Agent、视觉理解能力基础上，特别增强了代码能力，不仅前端能力表现出众，也对企业常见的多语言编码需求做了特别优化，适合接入各种 AI 编程工具使用。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |

<span id="e5ba35d4"></span>
## 202601

|**提供方** |**模型 ID** |**模型类型** |**版本说明** |**其它说明** |
|---|---|---|---|---|
|智谱 |glm-4-7-251222 |深度思考模型 |新发布 |面向 Agentic Coding 场景强化了编码能力、长程任务规划与工具协同。调用指南请参考 [文本生成](https://ark.volcengine.com/docs/text-generation)。 |
