# Step 5 Preview

**Step 5 Preview 是 StepFun 面向真实任务的新一代旗舰基模**，重点覆盖编程与专业知识工作。模型原生支持文本、图片和视频输入，提供 **1M tokens 上下文窗口**，适合需要处理大量信息、调用工具，并持续推进到交付结果的任务。

## 规格速览

| 规格 | Step 5 Preview |
| :- | :- |
| **模型 ID** | `step-5-preview` |
| **上下文窗口** | **1M tokens** |
| 输入类型 | 文本、图片、视频 |
| 输出类型 | 文本 |
| 最大输入 | **1M tokens** |
| 最大输出 | **64K tokens** |

## 核心能力

> [card] 长上下文理解与推理
>
> 在 1M tokens 上下文中，结合长文档、多份材料和对话历史进行分析。
>
> **典型任务**：跨文档问答、研究资料整理。

> [card] 编程与软件工程
>
> 覆盖多种编程语言和工程任务，配合工具推进开发、修改与验证。
>
> **典型任务**：问题排查、代码修改、测试编写。

> [card] 多步骤 Agent 任务
>
> 通过应用提供的工具检索信息、处理文档，持续推进多步骤工作。
>
> **典型任务**：深度研究、分析报告。

> [card] 多模态理解
>
> 结合图片、视频与文字，提取和分析多模态信息。
>
> **典型任务**：图表分析、截图问答、视频总结。

## 适用场景

* **软件开发**：结合代码、依赖信息和错误日志，完成问题定位、代码修改与测试建议。
* **长文档处理**：在较长上下文中整理多份材料，执行信息抽取、归纳和交叉核对。
* **研究与分析**：配合搜索、代码执行或文档工具，拆解任务并形成结构化结果。
* **多模态理解**：分析截图、图表和视频内容，并按照指定格式输出结论。

工具、搜索和代码执行能力由接入模型的应用提供，不代表模型会直接访问本地环境或外部服务。

## 输入与输出

### 图片与视频输入

| 项目 | 支持范围 |
| :- | :- |
| 图片传入方式 | URL 或 Base64 |
| 图片格式 | JPG/JPEG、PNG、WebP、静态 GIF |
| 单次数量 | 最多 60 张图片 |
| 图片细节级别 | `low`、`high` |
| 视频传入方式 | URL、Base64 或 Files API 的 `stepfile://` 引用 |
| 视频格式 | MP4、QuickTime、Matroska |
| URL 视频限制 | 单个 MP4 文件小于 128MB，时长建议小于 5 分钟 |

图片和视频请求示例见[快速开始](../../quickstart/overview.md)，完整限制见[图片理解](../developer/image-chat.md)和[视频理解](../developer/video-chat.md)。

## 功能与配置

| 功能／配置项 | 支持范围／参数 | 使用指南 |
| :- | :- | :- |
| 流式输出 | 支持 | [流式输出](../developer/stream.md) |
| 工具调用 | 支持 | [工具调用](../../api-reference/tool-call.md) |
| 结构化输出 | 支持 JSON Mode 与 JSON Schema | [JSON Mode](../developer/json-mode.md) |
| 推理强度 | 支持 `low`、`medium`、`high`；Chat Completions API 使用 `reasoning_effort`，Messages API 使用 `output_config.effort` | [推理模型](../developer/reasoning.md) |
| 提示缓存 | 支持 | [提示缓存](../developer/prompt-cache.md) |
| 输出长度 | `max_tokens` 上限为 64K | [Chat Completions API](../../api-reference/chat/chat-completion-create.md) |

## 接入方式

1. 在 StepFun 开放平台创建 API Key。
2. 打开[快速开始](../../quickstart/overview.md)，选择 Step 5 Preview，再切换文本对话、图片理解或视频理解示例。
3. 使用 cURL 或 Python 发送请求，并从 `choices[0].message.content` 读取结果。
4. 上线前根据 [API 参考](../../api-reference/chat/chat-completion-create.md)补齐超时、重试、错误处理和密钥管理。

> [card] [快速开始](../../quickstart/overview.md)
>
> 查看文本、图片与视频请求示例。

> [card] [Chat Completions API](../../api-reference/chat/chat-completion-create.md)
>
> 查看完整请求参数、响应字段和用量信息。

> [card] [Step Code](https://platform.stepfun.com/docs/zh/step-code/quickstart.md)
>
> 阶跃星辰的终端编程智能体，登录 Step Plan 账号后即可使用该模型。

## 定价与限速

Step 5 Preview 按实际输入和输出 token 用量计费。输入与输出单价见 [API 定价](../pricing/details.md#%E6%96%87%E6%9C%AC%E4%B8%8E%E5%A4%9A%E6%A8%A1%E6%80%81%E6%A8%A1%E5%9E%8B)，账号限速见 [API 速率限制](../pricing/rate-limits.md)。

## 更多信息

[快速开始](../../quickstart/overview.md) · [API 参考](../../api-reference/chat/chat-completion-create.md) · [Step Code](https://platform.stepfun.com/docs/zh/step-code/quickstart.md) · [API 定价](../pricing/details.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
