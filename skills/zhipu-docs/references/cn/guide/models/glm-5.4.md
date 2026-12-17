---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# GLM-5.4

## 概览

**GLM-5.4** 是智谱首款采用 **Loop Transformer 架构**的旗舰模型，新增视觉理解能力，并将编程拓展到**视频制作、游戏开发、3D 建模和机械设计**。我们把这一方向称为“泛 Coding”。在支持工具调用的环境中，开发者可以给出分镜、参考图或设计要求，让模型编写代码、调用专业软件，并根据运行结果继续修改作品。

* **极致的 Scaling Loop 提升智能上限**

  Loop Transformer 可以让一组共享权重的层循环执行，模型因此可以在参数量不变的情况下进行更深度的推理，让 GLM-5.4 的智能水平达到 2-3T 级模型。

* **更强的泛 Coding 与长程任务能力**

  在覆盖 200 个真实编程场景的内部实战评测中，GLM-5.4 的整体编程体验在参评国产模型中位居前列，在视觉 Coding、视觉复刻和长程任务中表现突出。

> [card] 输入模态
>
> 视频、图像、文本、文件

> [card] 输出模态
>
> 文本

> [card] 上下文窗口
>
> 1M

> [card] 最大输出
>
> 128K

## 如何使用

#### **模型 API**

**Model Code**：`glm-5.4`
**接口文档**：[Chat Completion API](../../../api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md) \
**参数说明**：文本参数与 GLM-5.3 保持一致，支持 1M 上下文。\
**图片参数**：在 `messages[].content[]` 中添加 `type: image_url` 内容块，通过 `image_url.url` 传入图片 URL（推荐）或 Base64 Data URL；多图可添加多个 `image_url` 。\
**推荐设置**： `temperature: 1`、`top_p: 0.95`、`reasoning_effort: max`；`thinking.type` 仅支持 `enabled`，建议设置 `thinking.clear_thinking: false`。流式调用建议同时开启 `stream: true` 和 `tool_stream: true`。

#### **GLM Coding Plan**

您可以在常用工具中使用 GLM-5.4。有周限额用户使用 GLM-5.4 时，该模型的可用额度提升至 GLM-5.3 的 1.5 倍。\
立即订阅：[个人版订阅](https://www.bigmodel.cn/glm-coding)、[团队版订阅](https://bigmodel.cn/glm-coding?plantype=team)。

## 能力支持

* [思考模式](../capabilities/thinking-mode.md)：提供多种思考模式，覆盖不同任务需求
* [流式输出](../capabilities/streaming.md)：支持实时流式响应，提升用户交互体验
* [Function Calling](../capabilities/function-calling.md)：强大的工具调用能力，支持多种外部工具集成
* [视觉理解](https://docs.bigmodel.cn/cn/guide/capabilities/vision)：原生支持图像、视频与文件输入的多模态理解
* [上下文缓存](../capabilities/cache.md)：智能缓存机制，优化长对话性能
* [结构化输出](../capabilities/struct-output.md)：支持 JSON 等结构化格式输出，便于系统集成

## 详细介绍

过去三个月，我们同时激进地 Scaling Loop 和模型大小。大家首先看到 Loop 架构带来的惊喜。Loop Transformer 可以让一组共享权重的层循环执行，模型因此可以在参数量不变的情况下进行更深度的推理，等效获得更大尺寸的模型效果。

* **GLM-5.4 是我们第一代采用 Loop Transformer 架构的旗舰模型。** 收获了效果，智能水平达到 2-3T 级模型。
* **GLM-5.4 是“泛 Coding”的开启。** 代码正在成为完成更广泛任务的基础，解锁了不少新能力。

我们也发现了一些问题，比如模型很容易进入“雷霆大思考”模式（但我们发现这种长时间思考可以持续提升效果——模型在思考中不断反思、自我修正，这正是我们在长程任务上一直想要的能力）。

#### 泛 Coding

代码（Coding）已经成为模型能力外推的基础能力。自 2025 年初我们 all-in-coding，在这场探索之路上，我们解锁了智能体工程（Agentic Engineering）、长程任务（Long Horizon Task）、甚至安全能力（Cyber Security）。这次我们率先瞄向“泛 Coding”，这条路的上界更高，带来的改变更深远。

为了测试模型在实际编程任务中的能力，我们进行了 200 个真实场景的编程实战评测。结果显示，GLM-5.4 依旧是 Coding 体感最强的国产模型，在视觉 Coding、视觉复刻和长程任务中表现突出。

![](https://cdn.bigmodel.cn/markdown/feishu-77ddd119d9-1.jpg)

得益于代码和视觉能力的双重提升，解锁了大量 Coding 以外的新场景。比如，GLM-5.4 可以用代码生成和处理视频、构建一款完整的游戏、完成 3D 建模和机械设计等。

**Scaling Coding to Video**

<video src="https://cdn.bigmodel.cn/static/platform/videos/glm-5.4/1.mp4" controls />

GLM-5.4 的自述 MV“Hello world”。创作者 Mike Luan 使用 GLM-5.4 从 0 到 1 完成了创意、编曲、动态、到画面渲染的全流程。其中画面部分全部使用前端代码实时绘制（0 图像素材），音乐则是 GLM-5.4 根据章节和镜头自行计划、调用第三方音乐生成模型制作，并自主完成多轮的音乐 Prompt 修改。

**Scaling Coding to 3D**

<video src="https://cdn.bigmodel.cn/static/platform/videos/glm-5.4/2.mp4" controls />

创作者夜神不说话在 0 外部 3D 模型、0 贴图文件，纯数学几何与自定义 GLSL 着色器从零生成 3D 微距互动观鸟体验，还原出绒毛根根分明、会呼吸歪头、眨眼瞬膜的北长尾山雀。

**Scaling Coding to Engineering**

<video src="https://cdn.bigmodel.cn/static/platform/videos/glm-5.4/3.mp4" controls />

GLM-5.4 通过 FreeCAD 进行工程化建模，构建六轴机械臂模型，然后调用 Blender 设计动作、完成可视化，并合成音频，生成了抓取 Logo 动作的模拟与可视化。

#### Loop 架构

![](https://cdn.bigmodel.cn/markdown/feishu-fbd39b457f-2.jpg)

我们在 GLM-5.3 的技术博客中讨论过：记忆型任务受益于更多参数，推理型任务受益于更多有效计算。大型软件工程、网络安全、3D 建模与物理控制，本质上都是极长链路的推理任务，模型必须沿多步因果链持续推演，并保持全局逻辑自洽。这类能力无法靠堆叠参数、死记硬背获得。

为此，GLM-5.4 引入 Loop Transformer。

标准 Transformer 的每一层在一次前向计算中只执行一次；Loop Transformer 则让一组共享权重的层循环执行多轮，每一轮都在上一轮隐状态的基础上继续推演、细化结果。这相当于在不增加参数量的前提下，得到一个更深的网络。

这个想法并不新。2018 年的 Universal Transformer 就提出了权重共享的深度结构，近年关于循环深度、循环语言模型的研究也在小规模上验证了收益。不过，权重共享虽然提高了参数效率，但在同等预训练计算量下，效果仍不如不共享权重的模型。因此我们没有从头预训练，而是将一个已完成预训练的基座模型通过进一步训练改造为 Loop Transformer，以较小的算力开销换取智能上限的提升。GLM-5.4 对 GLM-5 基座中的 28 层做两轮循环。为兼顾循环效果与部署成本，我们在一系列试验后，针对 750B 规模的模型做了三项改动：

1. **门控渐进更新**：按比例写回候选变化，适配后训练循环并形成跨轮分工。把已有模型的中间层改为多轮循环时，如果直接用每轮输出覆盖隐状态，激活范数会随循环轮数过度膨胀，后续层接收到的表示也会偏离原模型熟悉的尺度与分布。GLM-5.4 为每一轮设置独立的逐 token 门控，按比例将该轮的候选变化写回残差流。训练后的门控呈现出清晰的分工：第一轮侧重建立全局上下文状态，对多数位置只以较小的门值温和写回，以稳住尺度；第二轮复用该状态完成精炼，并放开门控、充分写回结果。此外，门控还会根据 token 的预测难度动态调节步长：在更难预测的位置，首轮写入会适度加大，使复杂预测更充分地受益于多轮迭代。

2. **KV Cache 全局共享+滑窗独立**：多想一轮，几乎不多占显存。朴素的做法是为每一轮循环保留一整份 KV cache，显存随循环轮数成倍增长。我们在跨轮共享 KV 的基础上，用滑窗补充新一轮的局部信息：第二轮复用第一轮选出的稀疏 KV，同时保留滑动窗口内由第二轮生成的 KV。两路 KV 可以覆盖同一位置，让模型既能读取第一轮的上下文表示，也能利用第二轮更新后的局部表示。这样多一轮循环的额外代价只是一个窗口的 KV，而不是一整份全上下文 cache。在 1M 长上下文下，这一设计使 GLM-5.4 相对 GLM-5.3 的部署成本增幅保持可控。

3. **复用稀疏注意力索引**：多想一轮，不多花检索成本。GLM-5.4 的基座采用稀疏注意力，第二轮循环直接复用第一轮索引器生成的索引，不增加任何索引器开销。实验表明，它与每轮重新计算索引的效果几乎相当。

Loop 也是对 Scaling Correctness 的一次严苛检验。任何的架构创新，必须在规模放大后依然成立。在把旗舰押注于 Loop 之前，我们在 1B、4B、30B 直到 750B 基座上逐级做了验证。

在与 750B 基座架构完全相同的 30B 模型上，我们做了同参数量对比：参数量完全相同、整体训练计算量仅增加约 10%，Loop 版本相对基线有明显提升。

![](https://cdn.bigmodel.cn/markdown/feishu-66636cb34d-3.jpg)

*30B 模型，经 200K 长文本 SFT 后，开启 thinking 评测*

两个发现尤其值得关注：

* 推理链越长，Loop 的帮助越大。提升最大的是数学推理、长上下文和代码，这些正是泛 Coding 最依赖的能力。
* Loop 用更少的 token 思考：在 GPQA、MMLU-Pro 等基准上，平均输出长度下降 10%–14%，缩减主要来自思维链。也就是说，一部分推理从 token 流转移到了循环带来的额外深度中。

GLM-5.4 是我们对 Loop 的初步探索，仍有问题有待回答：如何实现自适应计算，让不同难度的 token 获得不同的计算量；以及随着循环轮数和模型规模继续增加，Loop 的收益会如何变化。

#### 可用性

GLM-5.4 在非高峰时段速度最高可达 200 token/s，高峰时段依然能提供 70-80 token/s。对多轮循环计算的 Loop 架构而言，做到这一点尤其不容易。我们通过模型结构与推理 Infra 的深度协同设计，把循环带来的额外开销压到了最低。结构上，按距离拆分的 KV cache 让第二轮循环几乎不增加显存，稀疏注意力索引复用让循环不增加检索开销。算子上，核心算子充分融合，减少中间结果在显存里的来回读写，把循环放大的零碎开销在内核层面省了下来。

更强的性能、更快的速度、更充裕的额度，共同让 GLM-5.4 成为日常生产力的首选。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
