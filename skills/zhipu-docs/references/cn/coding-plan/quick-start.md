---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 快速开始

本指南将帮助您快速上手 GLM Coding Plan，只需几分钟即可完成。

> [!NOTE]
>
> GLM Coding Plan 仅限在官方支持的[指定工具与产品环境](tool/others.md#%E4%B8%80%E3%80%81%E9%80%82%E7%94%A8%E5%B7%A5%E5%85%B7)中使用

## 开始使用

**1. 注册账号**

访问[智谱开放平台](https://open.bigmodel.cn)，点击右上角的「注册/登录」按钮，按照提示完成账号注册流程。

**2. 订阅 GLM Coding Plan**

登录后，前往 [套餐详情页](https://zhipuaishengchan.datasink.sensorsdata.cn/t/Gd) 选择适合您的订阅套餐。

**3. 获取 API Key**

订阅套餐后:

* 个人版套餐（或领取体验卡）的用户，通过 [个人编程套餐 > 套餐概览](https://bigmodel.cn/apikey/coding-plan-per)，新建 API Key
* 团队版套餐的成员，通过 [团队编程套餐 > 我的套餐](https://bigmodel.cn/apikey/coding-plan-team)，新建 API Key

> [!WARNING]
>
> 个人套餐、团队套餐、模型标准 API 的 API Key 已分开管理，新建的三种产品类型的 API Key 互不通用，请按需使用。[查看详情](notice/api-key-management.md)
>
> 请妥善保管您的 API Key，不要泄露给他人，也不要直接硬编码在代码中。

**4. 接入工具**

GLM Coding Plan 仅限在官方支持的[指定工具与产品环境](tool/others.md#%E4%B8%80%E3%80%81%E9%80%82%E7%94%A8%E5%B7%A5%E5%85%B7)中使用，您可以根据自己的偏好选择下方工具点击进入配置参考：

> [card] [ZCode](https://docs.bigmodel.cn/cn/coding-plan/tool/zcode.md)
>
> 面向 Long Horizon Task 的全功能 ADE

> [card] [Claude Code](https://docs.bigmodel.cn/cn/coding-plan/tool/claude.md)
>
> 智能终端编码助手，支持自然语言编程

> [card] [Codex](https://docs.bigmodel.cn/cn/coding-plan/tool/codex)
>
> AI 编程智能体，能帮你编写、审查和调试代码。

> [card] [AutoClaw](https://docs.bigmodel.cn/cn/coding-plan/tool/autoclaw)
>
> 专业领域工作助手

> [card] [WorkBuddy](https://docs.bigmodel.cn/cn/coding-plan/tool/workbuddy.md)
>
> 全场景工作助手，自主拆解任务并交付成果

> [card] [OpenCode](https://docs.bigmodel.cn/cn/coding-plan/tool/opencode.md)
>
> 开源编码工具，支持多种编程语言

> [card] [Kilo Code](https://docs.bigmodel.cn/cn/coding-plan/tool/kilo.md)
>
> 高效编码工具，专注性能优化

> [card] [Cursor](https://docs.bigmodel.cn/cn/coding-plan/tool/cursor.md)
>
> AI 原生 IDE，智能代码编辑器

> [card] [其他工具](tool/others.md)
>
> 其它 Coding 工具支持持续扩展中

**5. 接入端点说明**

GLM Coding Plan 支持 Anthropic 协议和 OpenAI 协议两种接入方式，接入时请注意配置正确的 `Base URL`:

| 协议类型 | Base URL |
| - | - |
| Anthropic Message 协议 | `https://open.bigmodel.cn/api/anthropic` |
| OpenAI Chat Completion 协议 | `https://open.bigmodel.cn/api/coding/paas/v4` |
| OpenAI Response 协议 | `https://open.bigmodel.cn/api/v1` |

**6. 开始编码**

配置完成后，您就可以开始使用 GLM 模型进行编码了！

> [tab] 对话编程
>
> ```
> # 在 Claude Code 中输入自然语言指令
> 请帮我创建一个 React 组件，包含用户登录表单
> ```

> [tab] 代码调试
>
> ```
> # 描述遇到的问题
> 我的 API 请求返回 404 错误，请帮我检查代码
> ```

> [tab] 代码优化
>
> ```
> # 请求代码优化
> 这个函数性能不好，请帮我优化一下
> ```

## 高级功能

> [accordion] 视觉理解 MCP Server
>
> 套餐用户可以使用视觉理解 MCP Server，可以通过旗舰视觉推理模型 GLM-4.6V 来理解和分析图像内容。
>
> * 分析 UI 设计图并生成对应代码
> * 理解流程图和架构图
> * 从截图中提取文本和信息
>
> 详细使用方法请参考 [视觉理解 MCP Server](mcp/vision-mcp-server.md) 文档。

> [accordion] 网络搜索 MCP Server
>
> 套餐用户可以使用网络搜索 MCP Server，获取最新的技术信息。
>
> * 搜索最新的技术文档和 API 变更
> * 获取开源项目的最新信息
> * 查找解决方案和最佳实践
>
> 详细使用方法请参考 [网络搜索 MCP Server](mcp/search-mcp-server.md) 文档。

> [accordion] 网页读取 MCP Server
>
> 套餐用户可以使用网页读取 MCP Server，获取并解析网页内容。
>
> * 抓取任意网页的完整文本与链接
> * 提取标题、正文、元数据等结构化信息
> * 解析页面内链接列表，辅助知识提取
>
> 详细使用方法请参考 [网页读取 MCP Server](mcp/reader-mcp-server.md) 文档。

> [accordion] 开源仓库 MCP Server
>
> 套餐用户可以使用开源仓库 MCP Server，访问开源仓库文档、目录结构和文件内容。
>
> * GitHub 代码仓库检索文档、代码与注释
> * 获取 GitHub 仓库的目录结构和文件列表，快速掌握项目布局
> * 读取 GitHub 仓库中指定文件的完整代码内容，深入分析实现细节
>
> 详细使用方法请参考 [开源仓库 MCP Server](mcp/zread-mcp-server.md) 文档。

## 其他相关

* 查看我们的 [最佳实践](learning-resources/best-practice.md)，了解如何使用 GLM Coding Plan 高效完成复杂项目开发。
* 如果您在使用过程中遇到任何问题，可以查阅开发者文档或联系我们的 [技术支持](https://bigmodel.cn/usercenter/worker-order-mgmt/create)。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
