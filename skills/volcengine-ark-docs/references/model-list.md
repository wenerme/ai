# 模型列表

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/model-list.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/model-list —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

方舟提供多种模型供您使用。您可浏览所有模型，比较它们的能力。

<span id="b4dabf9a"></span>
## 模型推荐

**[Doubao-Seedance-2.6](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-6)**
用文字、图片、视频或音频做参考，生成或编辑最长 30 秒视频

**模型 ID**
`doubao-seedance-2-6-261215`
**输入**
文本/图片/视频/音频
**输出**
视频
**能力**
多模态生视频
视频编辑
视频延长
**产物**
时长 4–30 秒
分辨率 720P/1080P/4K
帧率 24 fps
**限流**
最大 RPM 600
最大并发 10
**价格**
720P 70 元/M token
1080P 77 元/M token
4K 31 元/M token

**[Doubao-Seed-Evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving)**
Coding & Agent 模型，周级持续进化

**模型 ID**
`doubao-seed-evolving`
**输入**
文本/图片/视频/音频
**输出**
文本
**能力**
文本生成
图片内容理解
视频理解
音频理解
Coding·Agent
**长度**
上下文 1024K
最大输出 256K
最大思考 256K
**强度**
low/medium/high/minimal
**限流**
最大 RPM 500
最大 TPM 1,000,000
**价格**
非音频输入 3 元/M token
音频输入 45 元/M token
缓存命中（非音频）0.15 元/M token
缓存命中（音频）2.25 元/M token
输出 15 元/M token

**[Doubao-Seedream-5.5](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedream-5-5)**
最新图像创作模型，多轮精准编辑

**模型 ID**
`doubao-seedream-5-5-261028`
**输入**
文本/图片
**输出**
图片
**能力**
文本生图
多参考图生图
图层拆分
**产物**
尺寸 1K–2K
像素 ≤261 万
格式 原生 RGBA
**限流**
最大 IPM 50
**价格**
输入图 0.05 元/张
输出图 0.13 元/张
图层输出 按张计费

<span id="text-and-code"></span>
## 文本生成能力

教程: [文本生成](https://ark.volcengine.com/docs/text-generation)、[深度思考](https://ark.volcengine.com/docs/deep-thinking) |   API: [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)、[Chat API](https://ark.volcengine.com/docs/chat-api)、[Messages API](https://ark.volcengine.com/docs/messages-api)

> **说明**
>
> 本章节列出方舟平台所有支持文本生成能力的大语言模型。其中带"深度思考"能力标签的模型，默认调用即启用深度思考；如需仅执行文本生成任务，可对支持关闭思考的模型通过调用参数关闭深度思考（Chat API 传入 `thinking.type=disabled`，Responses API 传入 `reasoning.effort=minimal`）后使用；参数详情参见 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。未带"深度思考"能力标签的模型（如 doubao-seed-character-251128）本身不支持深度思考，直接调用即可。

<span id="5fd8d8b1"></span>

推荐模型

|模型 ID (Model ID) |**能力支持** |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
|> 快速迭代模型 |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-pro-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-turbo-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-turbo) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 384K |最大并发（每 1M TPM）: 5 | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-economy-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 384K |最大并发（每 1M TPM）: 15 | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
| [deepseek-v4-pro-ga-260813](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-pro-ga) | 深度思考 | 上下文窗口: 1024K | 最大 RPM: 500 | \
|  | 文本生成 | 最大输入: 1024K | 最大 TPM: 1000000 | \
|  | 工具调用 | 最大输出: 384K |  | \
|  | 结构化输出 | 最大思维链: 128K |  |
|[glm-5-4-261123](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-4) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 3000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[kimi-k3-1-pro-261024](https://ark.volcengine.com/region:cn-beijing/model/detail?name=kimi-k3-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 3000000 | \
| | | |最大并发（每 1M TPM）: 10 | \
| |多模态理解 |最大输出: 1024K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |

<span id="af1b9bf4"></span>

更多模型

|模型 ID (Model ID) |**能力支持** |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-2-1-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-0-pro-260215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-pro) `即将下线` |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-character-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character&_vtm_=a106466.b106468.0_0.0_0.0.1961_7630866813484467762&projectName=default) |深度思考 |上下文窗口: 128K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 128K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 32K | | \
| |工具调用 |最大思维链: 32K | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-character-251128](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character) |文本生成 |上下文窗口: 128K |最大 RPM: 30000 | \
| |工具调用 |最大输入: 96K |最大 TPM: 5000000 | \
| | |最大输出: 32K | |
|[doubao-seed-translation-250915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-translation) |文本生成 |上下文窗口: 4K |最大 RPM: 5000 | \
| |> 翻译增强 |最大输入: 1K |最大 TPM: 500000 | \
| | |最大输出: 3K | | \
| | |最大思维链: - | |
|[deepseek-v4-1-flash-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 5 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-260910](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 5 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-economy-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 10 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
| [deepseek-v4-flash-ga-260731](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-flash-ga) | 深度思考 | 上下文窗口: 1024K | 最大 RPM: 500 | \
|  | 文本生成 | 最大输入: 1024K | 最大 TPM: 1000000 | \
|  | 工具调用 | 最大输出: 384K |  | \
|  | 结构化输出 | 最大思维链: 128K |  |
|[glm-5-3-flash-260828](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-3-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | | \
| |`json_object` | | | \
| |`json_schema`（仅 Responses API 支持） | | |
|[glm-5-2-260617](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=glm-5-2) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |工具调用 |最大输出: 128K | | \
| | |最大思维链: 128K | |

<span id="visual-understanding"></span>
## 视觉理解能力

教程: [图片理解](https://ark.volcengine.com/docs/image-understanding)、 [视频理解](https://ark.volcengine.com/docs/video-understanding)、[文档理解](https://ark.volcengine.com/docs/document-understanding) |   API: [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)、[Chat API](https://ark.volcengine.com/docs/chat-api)
<span id="a33eb670"></span>

推荐模型

|模型 ID (Model ID) |**能力支持** |**长度限制（token）** |限流 |
|---|---|---|---|
|[doubao-seed-evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
|> 快速迭代模型 |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-pro-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-turbo-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-turbo) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 384K |最大并发（每 1M TPM）: 5 | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-economy-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 384K |最大并发（每 1M TPM）: 15 | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[glm-5-4-261123](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-4) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 3000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |

<span id="d6041866"></span>

更多模型

|模型 ID (Model ID) |**能力支持** |长度限制（token） |  限流 |
|---|---|---|---|
|[doubao-seed-2-1-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-0-pro-260215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-pro) `即将下线` |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |视觉定位 |最大思维链: 128K | | \
| |GUI 任务处理 | | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-character-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character&_vtm_=a106466.b106468.0_0.0_0.0.1961_7630866813484467762&projectName=default) |深度思考 |上下文窗口: 128K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 128K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 32K | | \
| |工具调用 |最大思维链: 32K | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[glm-5-3-flash-260828](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-3-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | | \
| |`json_object` | | | \
| |`json_schema`（仅 Responses API 支持） | | |
|[kimi-k3-1-pro-261024](https://ark.volcengine.com/region:cn-beijing/model/detail?name=kimi-k3-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 3000000 | \
| | | |最大并发（每 1M TPM）: 10 | \
| |多模态理解 |最大输出: 1024K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 5 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-260910](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 5 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-economy-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 10 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |

<span id="audio-understanding"></span>
## 音频理解能力

教程: [音频理解](https://ark.volcengine.com/docs/audio-understanding) |   API: [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)、[Chat API](https://ark.volcengine.com/docs/chat-api)
<span id="7f07256a"></span>

|模型 ID (Model ID) |**能力支持** |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |

<span id="decision-evaluation"></span>
## 决策评估能力（beta）

教程: [决策评估（beta）](https://ark.volcengine.com/docs/decision-model) |   API: [System One API（beta）](https://ark.volcengine.com/docs/system-one-api)

<span id="c7a36e91"></span>

|模型 ID (Model ID) |**能力支持** |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |决策评估 |上下文窗口: 128K |最大 RPM: 30000 | \
| |多模态理解 | |最大 TPM: 5000000 |

<span id="gui-task-handling"></span>
## GUI 任务处理能力

教程: [GUI Agent 能力](https://ark.volcengine.com/docs/gui-task-processing) |   API: [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)、[Chat API](https://ark.volcengine.com/docs/chat-api)

<span id="99f6f6b8"></span>

推荐模型

|模型 ID (Model ID) |**能力支持** |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
|> 快速迭代模型 |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-pro-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-1-turbo-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-turbo) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出 | | |

<span id="4e7f2a3b"></span>

更多模型

|模型 ID (Model ID) |**能力支持** |长度限制（token） |  限流 |
|---|---|---|---|
|[doubao-seed-2-1-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |GUI 任务处理 |最大思维链: 256K | | \
| |工具调用 | | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出 | | |
|[doubao-seed-2-0-pro-260215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-pro) `即将下线` |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |GUI 任务处理 |最大思维链: 128K | | \
| |工具调用 | | | \
| |结构化输出 | | |

<span id="text-code-tool-use"></span>
## 工具调用能力

|**模型 ID（Model ID）** |**函数调用** |**知识库** |**MCP** |**联网内容插件** |**豆包搜索** |**图像处理** |**豆包助手** |**Apply Patch** |
|---|---|---|---|---|---|---|---|---|
| [doubao-seed-evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ | \
| <span style="display: block; margin-top: 8px; padding-left: 8px; border-left: 3px solid #d0d7de; color: #6a737d;">快速迭代模型</span> |  |  |  |  |  |  |  |  |
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-1-pro-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-1-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-1-turbo-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-turbo) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-2-0-pro-260215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-pro) `即将下线` |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-character-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character&_vtm_=a106466.b106468.0_0.0_0.0.1961_7630866813484467762&projectName=default) |◉ |◉ |◉ |◉ |◉ |◉ |◉ |◉ |
|[doubao-seed-character-251128](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character) |◉ |◯ |◯ |◯ |◉ |◯ |◯ |◉ |
|[glm-5-4-261123](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-4) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[glm-5-3-flash-260828](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-3-flash) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[glm-5-2-260617](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=glm-5-2) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[kimi-k3-1-pro-261024](https://ark.volcengine.com/region:cn-beijing/model/detail?name=kimi-k3-1-pro) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-1-flash-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-1-flash-economy-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-1-flash-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-1-flash-260910](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-1-flash-economy-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-pro-ga-260813](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-pro-ga) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |
|[deepseek-v4-flash-ga-260731](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-flash-ga) |◉ |◉ |◉ |◉ |◉ |◯ |◯ |◉ |

支持的 API 类型：

* [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)：函数调用、知识库、MCP、联网搜索（联网内容插件、豆包搜索 Custom 版）、图像处理、豆包助手、Apply Patch。
* [Chat API](https://ark.volcengine.com/docs/chat-api)：函数调用、联网搜索（豆包搜索 Custom 版）。
* [Messages API](https://ark.volcengine.com/docs/messages-api)：函数调用、联网搜索（豆包搜索 Custom 版）。

相关教程：
* [Function Calling（函数调用）](https://ark.volcengine.com/docs/function-calling)
* [Knowledge Search（私域知识库搜索工具）](https://ark.volcengine.com/docs/knowledge-search)
* [云部署 MCP / Remote MCP](https://ark.volcengine.com/docs/mcp-remote-mcp)
* [联网搜索工具](https://ark.volcengine.com/docs/web-search)
* [Image Process（图像处理工具）](https://ark.volcengine.com/docs/image-process)
* [豆包助手 API](https://ark.volcengine.com/docs/doubao-assistant)（Beta）
* [Apply Patch（代码补丁工具）](https://ark.volcengine.com/docs/apply-patch)

<span id="text-code-context-caching"></span>
## 上下文缓存能力

介绍: [上下文缓存](https://ark.volcengine.com/docs/context-cache) | API: [Responses API](https://ark.volcengine.com/docs/create-model-responses-api) 、[Chat API](https://ark.volcengine.com/docs/chat-api)、[Messages API](https://ark.volcengine.com/docs/messages-api)、[Batch API](https://ark.volcengine.com/docs/create-batch-inference-job-api)
<span id="8a26d5c8"></span>

推荐模型

|模型 ID（Model ID） |隐式缓存 |显式缓存 | |
|---|---|---|---|
|[doubao-seed-evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
|> 快速迭代模型 |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[doubao-seed-2-1-pro-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[doubao-seed-2-1-turbo-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-turbo) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | | \
| |[Batch API](https://ark.volcengine.com/docs/create-batch-inference-job-api) | | |
|[deepseek-v4-1-flash-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[deepseek-v4-1-flash-economy-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[glm-5-4-261123](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-4) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |\- | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) | | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) | | |

<span id="45477f0f"></span>

更多模型

|模型 ID（Model ID） |隐式缓存 |显式缓存 | |
|---|---|---|---|
|[doubao-seed-2-1-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| | |Session 缓存 | |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| | |Session 缓存 | |
|[doubao-seed-2-0-pro-260215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-pro) `即将下线` |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | | \
| |[Batch API](https://ark.volcengine.com/docs/create-batch-inference-job-api) | | |
|[doubao-seed-character-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character&_vtm_=a106466.b106468.0_0.0_0.0.1961_7630866813484467762&projectName=default) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Batch API](https://ark.volcengine.com/docs/create-batch-inference-job-api) |Session 缓存 | |
|[doubao-seed-character-251128](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Batch API](https://ark.volcengine.com/docs/create-batch-inference-job-api) |Session 缓存 | |
|[glm-5-3-flash-260828](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-3-flash) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |– | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) | | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) | | |
|[glm-5-2-260617](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=glm-5-2) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[kimi-k3-1-pro-261024](https://ark.volcengine.com/region:cn-beijing/model/detail?name=kimi-k3-1-pro) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |– | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) | | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) | | |
|[deepseek-v4-1-flash-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[deepseek-v4-1-flash-260910](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[deepseek-v4-1-flash-economy-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |
|[deepseek-v4-pro-ga-260813](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-pro-ga) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | | \
| |[Batch API](https://ark.volcengine.com/docs/create-batch-inference-job-api) | | |
|[deepseek-v4-flash-ga-260731](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-flash-ga) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api) | | \
| |[Chat API](https://ark.volcengine.com/docs/chat-api) |前缀缓存 | | \
| |[Messages API](https://ark.volcengine.com/docs/messages-api) |Session 缓存 | |

<span id="structured-output"></span>
## 结构化输出能力（beta）

介绍: [结构化输出(beta)](https://ark.volcengine.com/docs/structured-output-beta)  | API: [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)、[Chat API](https://ark.volcengine.com/docs/chat-api)、[Messages API](https://ark.volcengine.com/docs/messages-api)
<span id="79e2b6f0"></span>

推荐模型

|模型 ID (Model ID) |能力支持 |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-evolving) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
|> 快速迭代模型 |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[doubao-seed-2-2-turbo-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[coze-2-2-turbo-261215](https://console.volcengine.com/ark/region:cn-beijing/model/detail?name=coze-2-2-turbo) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[doubao-seed-2-1-pro-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[doubao-seed-2-1-lite-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-lite) |深度思考 |上下文窗口: 1024K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[doubao-seed-2-1-turbo-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-turbo) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 384K |最大并发（每 1M TPM）: 5 | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-economy-261214](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 384K |最大并发（每 1M TPM）: 15 | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[glm-5-4-261123](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-4) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 3000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |

<span id="b0d6f164"></span>

更多模型

|模型 ID (Model ID) |能力支持 |**长度限制（token）** |  限流 |
|---|---|---|---|
|[doubao-seed-2-1-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-1-pro) |深度思考 |上下文窗口: 256K |最大 RPM: 500 | \
| |文本生成 |最大输入: 256K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 256K | | \
| |工具调用 |最大思维链: 256K | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-lite-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[doubao-seed-2-0-mini-260428](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ark.volcengine.com/docs/lts-mechanism#lts-model-list) |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[doubao-seed-2-0-pro-260215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-2-0-pro) `即将下线` |深度思考 |上下文窗口: 256K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 224K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[doubao-seed-character-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed-character&_vtm_=a106466.b106468.0_0.0_0.0.1961_7630866813484467762&projectName=default) |深度思考 |上下文窗口: 128K |最大 RPM: 30000 | \
| |文本生成 |最大输入: 128K |最大 TPM: 5000000 | \
| |多模态理解 |最大输出: 32K | | \
| |工具调用 |最大思维链: 32K | | \
| |结构化输出（推荐使用 `json_schema` 模式） | | |
|[glm-5-3-flash-260828](https://ark.volcengine.com/region:cn-beijing/model/detail?name=glm-5-3-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 500 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 1000000 | \
| |多模态理解 |最大输出: 128K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | | \
| |`json_object` | | | \
| |`json_schema`（仅 Responses API 支持） | | |
|[kimi-k3-1-pro-261024](https://ark.volcengine.com/region:cn-beijing/model/detail?name=kimi-k3-1-pro) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 3000000 | \
| | | |最大并发（每 1M TPM）: 10 | \
| |多模态理解 |最大输出: 1024K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 5 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-260910](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 5 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
|[deepseek-v4-1-flash-economy-261017](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-1-flash-economy) |深度思考 |上下文窗口: 1024K |最大 RPM: 3000 | \
| |文本生成 |最大输入: 1024K |最大 TPM: 5000000 | \
| | | |最大并发（每 1M TPM）: 10 | \
| |多模态理解 |最大输出: 384K | | \
| |工具调用 |最大思维链: 128K | | \
| |结构化输出 | | |
| [deepseek-v4-pro-ga-260813](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-pro-ga) | 深度思考 | 上下文窗口: 1024K | 最大 RPM: 500 | \
|  | 文本生成 | 最大输入: 1024K | 最大 TPM: 1000000 | \
|  | 工具调用 | 最大输出: 384K |  | \
|  | 结构化输出 | 最大思维链: 128K |  |
| [deepseek-v4-flash-ga-260731](https://ark.volcengine.com/region:cn-beijing/model/detail?name=deepseek-v4-flash-ga) | 深度思考 | 上下文窗口: 1024K | 最大 RPM: 500 | \
|  | 文本生成 | 最大输入: 1024K | 最大 TPM: 1000000 | \
|  | 工具调用 | 最大输出: 384K |  | \
|  | 结构化输出 | 最大思维链: 128K |  |

<span id="video-generation"></span>
## 视频生成能力
教程: [Doubao-Seedance-2.0 系列教程](https://ark.volcengine.com/docs/seedance-2-0) | API: [Video Generation API](https://ark.volcengine.com/docs/create-video-generation-task-api)
|**模型 ID（Model ID）** |**模型能力** |**输出视频格式** |  在线推理限流 |
|---|---|---|---|
|[doubao-seedance-2-6-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-6) |全模态参考生视频 |分辨率： |非 4K 分辨率： | \
| |   - 参考生视频 |   - 720p（8bit 位深） |最大 RPM: | \
| |   - 编辑视频 |   - 1080p（10bit 位深） |   - 企业用户: 600 | \
| |   - 延长视频 |   - 4K（10bit 位深） |   - 个人用户: 180 | \
| |首尾帧生视频 |帧率：24 fps |最大并发: | \
| |首帧生视频 |时长：4–30 秒 |   - 企业用户: 10 | \
| |文生视频 |视频格式：mp4, mov |   - 个人用户: 3 | \
| | | | | \
| | | |4K 分辨率： | \
| | | |最大 RPM | \
| | | |   - 企业用户：15 | \
| | | |   - 个人用户：15 | \
| | | |最大并发 | \
| | | |   - 企业用户：1 | \
| | | |   - 个人用户：1 |
|[doubao-seedance-2-6-flash-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-6-flash) |全模态参考生视频 |分辨率： |最大 RPM: | \
| | |   - 480p（8bit 位深） | | \
| |   - 参考生视频 |   - 720p（8bit 位深） |   - 企业用户: 600 | \
| |   - 编辑视频 |   - 1080p（10bit 位深） |   - 个人用户: 180 | \
| |   - 延长视频 |帧率：24 fps |最大并发: | \
| |首尾帧生视频 |时长：4–30 秒 |   - 企业用户: 10 | \
| |首帧生视频 |视频格式：mp4, mov |   - 个人用户: 3 | \
| |文生视频 | | |
|[doubao-seedance-2-5-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-5) |全模态参考生视频 |分辨率: |非 4K 分辨率： | \
| |   - 参考生视频 |   - 480p（8bit 位深） |最大 RPM: | \
| | |   - 720p（8bit 位深） | | \
| | |   - 1080p（10bit 位深） | | \
| | |   - 4K（10bit 位深） | | \
| |   - 编辑视频 |帧率: 24 fps |   - 企业用户: 600 | \
| |   - 延长视频 |时长: 4~30 秒 |   - 个人用户: 180 | \
| |首尾帧生视频 |视频格式: mp4, mov |最大并发: | \
| |首帧生视频 | |   - 企业用户: 10 | \
| |文生视频 | |   - 个人用户: 3 | \
| | | | | \
| | | |4K 分辨率： | \
| | | |最大 RPM | \
| | | |   - 企业用户：15 | \
| | | |   - 个人用户：15 | \
| | | |最大并发 | \
| | | |   - 企业用户：1 | \
| | | |   - 个人用户：1 |
|[doubao-seedance-2-5-flash-261115](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-5-flash) |全模态参考生视频 |分辨率: |最大 RPM: | \
| |   - 参考生视频 |   - 480p（8bit 位深） |   - 企业用户: 600 | \
| |   - 编辑视频 |   - 720p（8bit 位深） | | \
| |   - 延长视频 |帧率: 24 fps |   - 个人用户: 180 | \
| |首尾帧生视频 |时长: 4~30 秒 |最大并发: | \
| |首帧生视频 |视频格式: mp4, mov |   - 企业用户: 10 | \
| | | |   - 个人用户: 3 | \
| |文生视频 | | |
|[doubao-seedance-2-0-260128](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-0&projectName=default) |全模态参考生视频 |分辨率: |非 4K 分辨率： | \
| |   - 参考生视频 |   - 480p（8bit 位深） |最大 RPM: | \
| | |   - 720p（8bit 位深） | | \
| | |   - 1080p（8bit 位深） | | \
| | |   - 4K（10bit 位深） | | \
| |   - 编辑视频 |帧率: 24 fps |   - 企业用户: 600 | \
| |   - 延长视频 |时长: 4~15 秒 |   - 个人用户: 180 | \
| |首尾帧生视频 |视频格式: mp4 |最大并发: | \
| |首帧生视频 | |   - 企业用户: 10 | \
| |文生视频 | |   - 个人用户: 3 | \
| | | | | \
| | | |4K 分辨率： | \
| | | |最大 RPM | \
| | | |   - 企业用户：15 | \
| | | |   - 个人用户：15 | \
| | | |最大并发 | \
| | | |   - 企业用户：1 | \
| | | |   - 个人用户：1 |
|[doubao-seedance-2-0-fast-260128](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-0-fast) |全模态参考生视频 |分辨率: |最大 RPM: | \
| |   - 参考生视频 |   - 480p（8bit 位深） |   - 企业用户: 600 | \
| | |   - 720p（8bit 位深） | | \
| |   - 编辑视频 |帧率: 24 fps |   - 个人用户: 180 | \
| |   - 延长视频 |时长: 4~15 秒 |最大并发: | \
| |首尾帧生视频 |视频格式: mp4 |   - 企业用户: 10 | \
| |首帧生视频 | |   - 个人用户: 3 | \
| |文生视频 | | |
|[doubao-seedance-2-0-mini-260615](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-0-mini) |全模态参考生视频 |分辨率: |最大 RPM: | \
| |   - 参考生视频 |   - 480p（8bit 位深） |   - 企业用户: 600 | \
| | |   - 720p（8bit 位深） | | \
| |   - 编辑视频 |帧率: 24 fps |   - 个人用户: 180 | \
| |   - 延长视频 |时长: 4~15 秒 |最大并发: | \
| |首尾帧生视频 |视频格式: mp4 |   - 企业用户: 10 | \
| |首帧生视频 | |   - 个人用户: 3 | \
| |文生视频 | | |

<span id="image-generation"></span>
## 图片生成能力

教程: [图片生成教程](https://ark.volcengine.com/docs/image-generation-tutorial)、[Doubao-Seedream-5.5 教程](https://ark.volcengine.com/docs/seedream-5-5) | API: [Image generation API](https://ark.volcengine.com/docs/image-generation-api)

<span id="b8c9fd67"></span>

|模型 ID (Model ID) |**能力支持** |  限流 |
|---|---|---|
|[doubao-seedream-5-5-261028](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedream-5-5) |**交互编辑** |最大 IPM：50 | \
| | |<Tip title="限流调整说明"> | \
| | |（以下时间采用 UTC+8 时区） | \
| | |**2026 年 11 月 30 日 21:00 起开通该模型的账户**，默认限流为 50 IPM。 | \
| | |**此前已开通该模型的账户**，2026 年 12 月 4 日（含）前维持原有限流；2026 年 12 月 5 日起限流统一调整为 50 IPM。 | \
| | |</Tip> | \
| |支持多轮连续编辑，保持未编辑区域的像素一致性 | | \
| |支持通过坐标、框选、箭头等方式定位并精准编辑局部区域 | | \
| | | | \
| |**原生 RGBA 图片生成** | | \
| |直接生成透明或半透明图片，精细呈现轮廓边缘 | | \
| | | | \
| |**图层拆分** | | \
| |1 张底图 + 最多 99 个图层（支持富文本 OCR） | | \
| | | | \
| |**单图生成** | | \
| |文生图、单图生图、多参考图生图 | | \
| | | |
|[doubao-seedream-5-0-pro-260628](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedream-5-0-pro) |**交互编辑** |最大 IPM：500 | \
| |支持通过坐标、框选、箭头等方式定位并精准编辑局部区域 | | \
| | | | \
| |**图层拆分** | | \
| |1 张底图 + 最多 16 个图层 | | \
| | | | \
| |**单图生成** | | \
| |文生图、单图生图、多参考图生图 | | \
| | | |
|[doubao-seedream-5-0-flash-260915](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedream-5-0-flash) |**交互编辑** |最大 IPM：500 | \
| |支持通过坐标、框选、箭头等方式定位并精准编辑局部区域 | | \
| | | | \
| |**图层拆分** | | \
| |1 张底图 + 最多 16 个图层 | | \
| | | | \
| |**单图生成** | | \
| |文生图、单图生图、多参考图生图 | | \
| | | |
|[doubao-seedream-4-0-260415](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedream-4-0) |**组图生成** |最大 IPM：500 | \
|（同时支持：doubao-seedream-4-0-20260415） |文生组图、单图生组图、多参考图生组图 | | \
| | | | \
| |**单图生成** | | \
| |文生图、单图生图、多参考图生图 | | \
| | | |

<span id="world-models"></span>
## 世界生成能力（beta）

教程：[Doubao-Seed-World-1.0 接入教程](https://ark.volcengine.com/docs/seed-world-1-0) | API：[创建世界](https://ark.volcengine.com/docs/create-world-api)

> **说明**
>
> Doubao-Seed-World-1.0 目前处于邀测阶段，如需调用 API，请联系您的客户经理申请邀测权限。

|模型 ID (Model ID) |能力支持 |输出规格 |限流 |
|---|---|---|---|
|[doubao-seed-world-1-0-preview-261215](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-world-1-0-preview) |**创建世界**：输入文本、一张首帧图，或同时提供两者。 |**交互时**：输出实时视频流，单次交互最长 60 秒。 |**创建世界** | \
| |**实时交互** |**交互结束后** |最大 RPM：3 | \
| |键鼠操作：用键盘移动，用鼠标调整视角。 |录制视频：mp4 格式，720p，16:9，24 fps。 |最大并发数：1 | \
| |文本指令：描述想要的场景变化。 |交互事件记录：jsonl 格式。 |**创建会话** | \
| |拖拽控制：绘制角色或物体的运动轨迹。 | |最大 RPM：2 | \
| |系统建议：选择一项建议继续互动。 | |最大并发数：1 | \
| | | |**实时交互** | \
| | | |最大并发数：1（按活跃会话数计） |

<span id="audio-generation"></span>
## 音频生成能力

教程: [Seed-Audio-1.5 教程](https://ark.volcengine.com/docs/seed-audio-1-5) | API: [音频生成](https://ark.volcengine.com/docs/generate-audio-api)

|模型 ID (Model ID) |**能力支持** |**输出规格** | 限流 |
|---|---|---|---|
|[doubao-seed-audio-1-5-261128](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-audio-1-5) |文生音频 |音频时长：≤ 6 min |最大 RPM：120 | \
| |多模态参考生音频 |（可选）视频时长：≤ 6 min |最大并发：5 | \
| |音频分轨 |音频文件格式：wav，mp3 | | \
| |视频翻配 |字幕文件格式：srt，jsonl | |

<span id="3d-generation"></span>
## 3D 生成能力

教程: [3D 生成](https://ark.volcengine.com/docs/3d-generation)  | API: [3D 生成 API](https://ark.volcengine.com/docs/create-3d-generation-task-api)

|**模型 ID (Model ID)** |**能力支持** |**产物规格** |  限流 |
|---|---|---|---|
|[doubao-seed3d-2-0-260328](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seed3d-2-0) |图生3D |产物面数 |最大 RPM: 300 | \
| | | |最大并发: 5 | \
| |生成带纹理和 PBR 材质的3D 文件 |100000 | | \
| | |500000 | | \
| | |1000000 | | \
| | | | | \
| | |产物格式 | | \
| | |glb, obj, usd, usdz | | \
| | | | |
|[hyper3d-gen2-260112](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=hyper3d-gen2) |文生3D、图生3D |产物面数 |最大 RPM: 60 | \
| | | |最大并发: 3 | \
| |白模 |三角面模型：[500, 1,000,000] | | \
| |带纹理模型 |四边面模型：[1,000, 200,000] | | \
| |PBR 材质模型 | | | \
| |带纹理 + PBR 材质模型 |产物格式 | | \
| | |glb, obj, stl, fbx, usdz | | \
| | | | |
|[hitem3d-2-0-251223](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=hitem3d-2-0) |图生3D |产物面数 |最大 RPM: 600 | \
| | | |最大并发: 30 | \
| |标准白模 |[100000, 2000000] | | \
| |标准纹理模型 | | | \
| |高精白模 |产物格式 | | \
| |高精纹理模型 |glb, obj, stl, fbx, usdz | | \
| | | | | \
| | |产物分辨率 | | \
| | |1536、1536 pro | | \
| | | | |

<span id="embedding"></span>
## 向量化能力

教程: [向量化](https://ark.volcengine.com/docs/vectorization) | API: [Embeddings Multimodal API](https://ark.volcengine.com/docs/multimodal-vectorization-api)

|模型 ID (Model ID) |**能力支持** |**上下文窗口** |**最高向量维度** |  限流 |
|---|---|---|---|---|
|[doubao-embedding-vision-251215](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-embedding-vision) |多模态向量化 |128K |2048 |最大 RPM: 15000 | \
| |> 支持 视频、文本、图片输入 | |> 支持1024降维使用 |最大 TPM: 1200000 |
|[doubao-embedding-vision-250615](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-embedding-vision) `已停止新购，存量服务可用` |多模态向量化 |128K |2048 |最大 RPM: 15000 | \
| |> 支持 视频、文本、图片输入 | |> 支持1024降维使用 |最大 TPM: 1200000 |
