---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 联网搜索 MCP

联网搜索 MCP Server 是智谱为 GLM Coding Plan 用户开发的专属 Remote MCP Server，基于模型上下文协议（Model Context Protocol）接入搜索能力，可为 Claude Code、Cline 等兼容 MCP 的客户端提供网络搜索、实时信息获取等能力。

## 功能特性

> [card] 网络搜索
>
> 支持全网搜索，获取最新的网络信息和资源

> [card] 实时信息
>
> 获取实时更新的信息，包括新闻、股价、天气等

> [card] 远程服务
>
> 基于 HTTP 协议的远程 MCP 服务，无需本地安装

## 支持的工具

该服务器实现了模型上下文协议，可与任何兼容 MCP 的客户端一起使用。目前提供以下工具：

* **`webSearchPrime`** - 搜索网络信息，返回结果包括网页标题、网页URL、网页摘要、网站名称、网站图标等。

## 安装与使用

### 快速开始

**1. 获取访问令牌**

* 个人版套餐（或领取体验卡）的用户，通过 [个人编程套餐 > 套餐概览](https://bigmodel.cn/apikey/coding-plan-per)，新建 API Key
* 团队版套餐的成员，通过 [团队编程套餐 > 我的套餐](https://bigmodel.cn/apikey/coding-plan-team)，新建 API Key

**2. 配置 MCP 服务器**

根据您使用的客户端 **参考下方** 选择相应的配置方式

### 支持的客户端

> [tab] Claude Code
>
> > [!TIP]
> >
> > 在 Claude Code 中使用 GLM Coding Plan 时，模型服务端已内置联网搜索 MCP，无需安装。\
> > 如您希望在调用其他非智谱模型时仍应用此 MCP，再按以下方式安装。
>
> **一键安装命令**
>
> 注意替换里面的 `YOUR_API_KEY` 为您上一步获取到的 API Key
>
> ```bash theme={null}
> claude mcp add -s user -t http web-search-prime https://open.bigmodel.cn/api/mcp/web_search_prime/mcp --header "Authorization: Bearer ${ZHIPU_API_KEY}"
> ```
>
> **手动配置**
>
> 编辑 Claude Code 的配置文件, 位于用户目录下 `.claude.json` 的 MCP 部分：
>
> ```json theme={null}
> {
>   "mcpServers": {
>     "web-search-prime": {
>       "type": "http",
>       "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/mcp",
>       "headers": {
>         "Authorization": "Bearer YOUR_API_KEY"
>       }
>     }
>   }
> }
> ```

> [tab] Cline (VS Code)
>
> 在 Cline 扩展设置中添加 MCP 服务器配置：
>
> 注意替换里面的 `YOUR_API_KEY` 为您上一步获取到的 API Key
>
> ```json theme={null}
> {
>   "mcpServers": {
>     "web-search-prime": {
>       "type": "streamableHttp",
>       "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/mcp",
>       "headers": {
>         "Authorization": "Bearer YOUR_API_KEY"
>       }
>     }
>   }
> }
> ```
>
> 若老版本 Cline 不支持 StreamableHttp 类型的 MCP 服务器，可以使用 SSE 类型的配置：
>
> ```json theme={null}
> {
>   "mcpServers": {
>     "web-search-prime": {
>       "type": "sse",
>       "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/sse?Authorization=YOUR_API_KEY"
>     }
>   }
> }
> ```

> [tab] OpenCode
>
> 在 OpenCode 设置中添加 MCP 服务器配置：
>
> 参考 [OpenCode MCP 文档](https://opencode.ai/docs/mcp-servers)
>
> 注意替换里面的 `YOUR_API_KEY` 为您上一步获取到的 API Key
>
> ```json theme={null}
> {
>     "$schema": "https://opencode.ai/config.json",
>     "mcp": {
>         "web-search-prime": {
>             "type": "remote",
>             "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/mcp",
>             "headers": {
>                 "Authorization": "Bearer YOUR_API_KEY"
>             }
>         }
>     }
> }
> ```

> [tab] Crush
>
> 在 Crush 设置中添加 MCP 服务器配置：
>
> 注意替换里面的 `YOUR_API_KEY` 为您上一步获取到的 API Key
>
> ```json theme={null}
> {
>     "$schema": "https://charm.land/crush.json",
>     "mcp": {
>         "web-search-prime": {
>             "type": "http",
>             "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/mcp",
>             "headers": {
>                 "Authorization": "Bearer YOUR_API_KEY"
>             }
>         }
>     }
> }
> ```

> [tab] Goose
>
> 暂时 Goose 不支持，详见 [Issue](https://github.com/block/goose/issues/6576)
>
> 在 Goose 设置中添加 MCP 服务器配置：
>
> 点击 `Extensions` -> `Add custom extension`
>
> 配置 Extension Name 为 `web-search-prime`，Type 选择 `HTTP`，Endpoint 填写如下 URL：
>
> ```
> https://open.bigmodel.cn/api/mcp/web_search_prime/mcp
> ```
>
> 配置 Request Headers 添加 `Authorization` : `YOUR_API_KEY`
>
> 最后点击底部 `Add Extension` 即可，注意替换里面的 `YOUR_API_KEY` 为您上一步获取到的 API Key

> [tab] Roo Code, Kilo Code 其它
>
> 对于 Roo Code, Kilo Code 等其它支持 MCP 协议的客户端，参考以下通用配置：
>
> 注意替换里面的 `YOUR_API_KEY` 为您上一步获取到的 API Key
>
> ```json theme={null}
> {
>   "mcpServers": {
>     "web-search-prime": {
>       "type": "streamable-http",
>       "url": "https://open.bigmodel.cn/api/mcp/web_search_prime/mcp",
>       "headers": {
>         "Authorization": "Bearer YOUR_API_KEY"
>       }
>     }
>   }
> }
> ```

## 使用示例

通过上一步将搜索MCP服务器安装到客户端后，您就可以在自己的Coding客户端通过对话的方式直接使用MCP了。\
您可以在对话中直接使用搜索功能：

* "帮我搜索最新的 AI 技术发展"
* "查找关于 Python 异步编程的最佳实践"

## 故障排除

> [accordion] 访问令牌无效
>
> **问题：** 收到访问令牌无效的错误
>
> **解决方案：**
>
> 1. 确认访问令牌是否正确复制
> 2. 检查访问令牌是否已激活
> 3. 确认访问令牌是否有足够的余额
> 4. 检查 Authorization header 格式是否正确

> [accordion] 连接超时
>
> **问题：** MCP 服务器连接超时
>
> **解决方案：**
>
> 1. 检查网络连接
> 2. 确认防火墙设置
> 3. 验证服务器 URL 是否正确
> 4. 增加超时时间设置

> [accordion] 搜索结果为空
>
> **问题：** 搜索返回空结果
>
> **解决方案：**
>
> 1. 尝试使用不同的搜索关键词
> 2. 检查搜索查询是否过于具体
> 3. 确认网络连接正常
> 4. 联系技术支持获取帮助

## 相关资源

* [模型上下文协议 (MCP) 官方文档](https://modelcontextprotocol.io/)
* [Claude Code MCP 配置指南](https://docs.anthropic.com/en/docs/claude-code/mcp)
* [MCP 使用额度说明](../overview.md#%E4%B8%93%E5%B1%9E-mcp)
* [GLM Coding Plan 介绍](../overview.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
