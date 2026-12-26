# 迁移至 Responses API

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

Responses API 原生支持高效的上下文管理，提供更简洁的输入输出格式和更便捷的工具调用方式，适用于构建智能助手和自动化工具。本文介绍如何从 Chat API 迁移至 Responses API，包括调整请求参数、解析响应，以及使用上下文缓存和工具调用。

<span id="24944445"></span>
## Responses API 核心优势

与 Chat API 相比，Responses API 在能力上具备多方面优势。
* 简洁的输入输出格式：输入为字符串或数组格式，输出为包含自身 ID 的 Response 对象且默认会被存储。
* 高效的上下文管理：默认开启存储功能，在多轮对话模式下能够自动管理上下文，避免了手动维护上下文的繁琐过程，提升智能交互体验。
* 显式缓存：支持在多轮对话中续接上一轮缓存，也支持创建固定前缀缓存，供多个请求复用。

* 便捷的工具调用：支持多种工具调用方式，如内置工具联网搜索、图像处理、私域知识库搜索、云部署 MCP 等，提升开发和集成效率。
* 良好的扩展性：未来将陆续支持更多内置工具，为开发者提供更丰富、更灵活的智能应用开发能力。

| 能力 || Chat API | Responses API |
| --- | --- | --- | --- |
| 文本生成 || ◉ | ◉ |
| 视觉理解 || ◉ | ◉ |
| 音频理解 || ◉ | ◉ |
| 结构化输出 || ◐（Beta 阶段） | ◐（Beta 阶段） |
| 工具调用 | 函数调用（Function Calling） | ◉ | ◉ |
|^^ | 联网搜索（Web Search） | ◐（仅支持豆包搜索 Custom 版） | ◉（支持豆包搜索 Custom 版和联网内容插件） |
|^^ | 图像处理（Image Process） | ◯ | ◉ |
|^^ | 私域知识库搜索（Knowledge Search） | ◯ | ◉ |
| ^^ | 云部署 MCP | ◯ | ◉ |
|^^ | 代码补丁工具（Apply Patch） | ◯ | ◉ |
| 上下文缓存 | 隐式缓存 | ◉ | ◉ |
| ^^ | 显式缓存 | ◯ | ◉ |

> **说明**
>
> Responses API 不支持的场景如下：
> * 不支持精调后模型的在线推理。
>
> * 不支持智能模型路由。
> * 不支持在线推理服务的模型版本切换。

<span id="28dfc4e3"></span>
## 支持模型

请参见 [文本生成能力](https://ark.volcengine.com/docs/model-list#text-and-code)。

<span id="fd5fe98e"></span>
## 基础差异

Chat API (`/chat/completions`) 与 Responses API (`/responses`) 输入和输出格式略有不同。
* 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](https://ark.volcengine.com/docs/responses-api-text-generation#6855e23d)。
* 输出：Chat API 返回 message，而 Responses API 返回一个包含自身 ID 的 response 对象。

通过以下示例快速体验两个 API 使用上的差异。

|Chat API |Responses API |
|---|---|
|输入示例 |输入示例 | \
| | | \
|```Python |```Python | \
|import os |import os | \
|from arkruntime import Ark  |from arkruntime import Ark | \
| | | \
|client = Ark( |client = Ark( | \
|    base_url="https://ark.cn-beijing.volces.com/api/v3",  |    base_url='https://ark.cn-beijing.volces.com/api/v3', | \
|    api_key=os.getenv('ARK_API_KEY'),  |    api_key=os.getenv('ARK_API_KEY'), | \
|) |) | \
| | | \
|completion = client.chat.completions.create( |response = client.responses.create( | \
|    model = "doubao-seed-2-2-turbo-261215", |    model="doubao-seed-2-2-turbo-261215", | \
|    messages=[ |    input="Hello.", | \
|        {"role": "user", "content": "Hello."}, |) | \
|    ], | | \
|) |print(response) | \
|print(completion) |``` | \
|``` | |
|输出示例 |输出示例 | \
| | | \
|```JSON |```JSON | \
|{ |{ | \
|    "choices": [ |    "created_at": 1765193461, | \
|        { |    "id": "resp_0217651934613099e1bacc68b98f823c2af95ea68bff0aec36f83", | \
|            "finish_reason": "stop", |    "max_output_tokens": 32768, | \
|            "index": 0, |    "model": "doubao-seed-2-2-turbo-261215", | \
|            "logprobs": null, |    "object": "response", | \
|            "message": { |    "output": [ | \
|                "content": "Hello! How can I assist you today? Whether you have a question you'd like answered, want to chat about something that's on your mind, or need help with a specific task, feel free to share—I'm here to help. 😊", |        { | \
|                "reasoning_content": "\nGot it, let's see. The user just said \"Hello.\" I need to respond in a friendly way. Since the system prompt mentions I'm an AI assistant who can answer questions, chat, and provide information, I should keep it open-ended to encourage them to share what they need help with. Maybe something like \"Hello! How can I assist you today? Whether you have a question, want to chat about something, or need help with a task, feel free to let me know.\" That sounds natural and covers the points from the system prompt.", |            "id": "rs_02176519346192100000000000000000000ffffac15322033925d", | \
|                "role": "assistant" |            "type": "reasoning", | \
|            } |            "summary": [ | \
|        } |                { | \
|    ], |                    "type": "summary_text", | \
|    "created": 1765193367, |                    "text": "\nGot it, let's see. The user said \"hello.\" First, I need to respond in a friendly way. Since the system prompt mentions being a helpful assistant, I should greet back and maybe invite them to ask whatever they need help with. Let me make it natural. Like, \"Hello! How can I assist you today?\" That's simple and open-ended. Yeah, that works." | \
|    "id": "0217651933631536335e3dfd75940b9979797202ce7ea2a894823", |                } | \
|    "model": "doubao-seed-2-2-turbo-261215", |            ], | \
|    "service_tier": "default", |            "status": "completed" | \
|    "object": "chat.completion", |        }, | \
|    "usage": { |        { | \
|        "completion_tokens": 164, |            "type": "message", | \
|        "prompt_tokens": 35, |            "role": "assistant", | \
|        "total_tokens": 199, |            "content": [ | \
|        "prompt_tokens_details": { |                { | \
|            "cached_tokens": 0 |                    "type": "output_text", | \
|        }, |                    "text": "Hello! How can I assist you today? Whether you have a question, need help with a task, or just want to chat, feel free to let me know. 😊" | \
|        "completion_tokens_details": { |                } | \
|            "reasoning_tokens": 114 |            ], | \
|        } |            "status": "completed", | \
|    } |            "id": "msg_02176519346378200000000000000000000ffffac153220cfab51" | \
|} |        } | \
|``` |    ], | \
| |    "service_tier": "default", | \
| |    "status": "completed", | \
| |    "usage": { | \
| |        "input_tokens": 35, | \
| |        "output_tokens": 118, | \
| |        "total_tokens": 153, | \
| |        "input_tokens_details": { | \
| |            "cached_tokens": 0 | \
| |        }, | \
| |        "output_tokens_details": { | \
| |            "reasoning_tokens": 82 | \
| |        } | \
| |    }, | \
| |    "caching": { | \
| |        "type": "disabled" | \
| |    }, | \
| |    "store": true, | \
| |    "expire_at": 1765452661 | \
| |} | \
| |``` |

<span id="10e45e52"></span>
## 进阶能力适配

<span id="44b336d8"></span>
### 更新多轮对话

在多轮对话场景中，使用 Responses API 能够更高效的管理上下文，避免了手动维护上下文的繁琐过程。
* Chat API 是无状态的，每次请求时需要将历史信息放在 **messages** 中，并通过 **role** 字段设置，以便进行主题相关的延续性对话。具体使用参见 [多轮对话](https://ark.volcengine.com/docs/text-generation#f6222fec)。
* Responses API 默认开启存储功能，方便进行上下文管理，通过 **previous_response_id** 引入对应请求的输入和回复，实现智能交互体验。具体使用参见 [上下文管理](https://ark.volcengine.com/docs/responses-api-text-generation#6d3df616)。

|Chat API |Responses API |
|---|---|
|```Python |```Python | \
|import os |import os | \
|from arkruntime import Ark  |from arkruntime import Ark | \
| | | \
|client = Ark( |client = Ark( | \
|    base_url="https://ark.cn-beijing.volces.com/api/v3",  |    base_url='https://ark.cn-beijing.volces.com/api/v3', | \
|    api_key=os.getenv('ARK_API_KEY'),  |    api_key=os.getenv('ARK_API_KEY'), | \
|) |) | \
| | | \
|completion = client.chat.completions.create( |# Create the first-round conversation request | \
|    # Replace with Model ID |response = client.responses.create( | \
|    model = "doubao-seed-2-2-turbo-261215", |    model="doubao-seed-2-2-turbo-261215", | \
|    messages=[ |    input=[{"role": "user", "content": "Hi，帮我讲个笑话。"}], | \
|        {"role": "user","content": "Hi，帮我讲个笑话。"}, | | \
| |) | \
|        {"role": "assistant","content":"我把洗面奶当牙膏挤，刷完牙才发现味道不对。"}, |print(response) | \
| | | \
|        {"role": "user","content": "这个笑话的笑点在哪？"} |# Create the second-round conversation request | \
| |second_response = client.responses.create( | \
|    ] |    model="doubao-seed-2-2-turbo-261215", | \
|) |    previous_response_id=response.id, | \
|print(completion.choices[0].message.content) |    input=[{"role": "user", "content": "这个笑话的笑点在哪？"}], | \
|``` | | \
| |) | \
| |print(second_response) | \
| |``` |

<span id="7c3903e2"></span>
### 更新结构化输出定义

定义结构化输出的方式：
* Chat API：**response_format**，具体使用参见 [结构化输出(beta)](https://ark.volcengine.com/docs/structured-output-beta)。
* Responses API：**text.format**，具体使用参见 [结构化输出(beta)](https://ark.volcengine.com/docs/responses-api-structured-output)。

|Chat API |Responses API |
|---|---|
|```Python |```Python | \
|import os |import os | \
|from arkruntime import Ark  |from arkruntime import Ark | \
| | | \
|client = Ark( |client = Ark( | \
|    base_url="https://ark.cn-beijing.volces.com/api/v3",  |    base_url='https://ark.cn-beijing.volces.com/api/v3', | \
|    api_key=os.getenv('ARK_API_KEY'),  |    api_key=os.getenv('ARK_API_KEY'),  | \
|) |) | \
| | | \
|completion = client.chat.completions.create( |response = client.responses.create( | \
|    model = "doubao-seed-2-2-turbo-261215", |    model="doubao-seed-2-2-turbo-261215",  | \
|    messages=[ |    input=[ | \
|        {"role": "user", "content": "常见的十字花科植物有哪些？json 输出"}, |        {"role": "user", "content": "常见的十字花科植物有哪些？json 输出"}, | \
| | | \
|    ], |    ], | \
|    response_format={"type":"json_object"}, |    text={"format":{"type": "json_object"}}, | \
|    thinking={"type": "disabled"},# 不使用深度思考能力 |    thinking={"type": "disabled"},# 不使用深度思考能力 | \
|) |) | \
|print(completion.choices[0].message.content) |print(response) | \
|``` |``` |

<span id="a9c4810b"></span>
### 更新最大输出长度参数

* Chat API：通过参数 **max_completion_tokens** 控制模型最大输出长度，具体教程参见 [设置最大输出长度](https://ark.volcengine.com/docs/deep-thinking#cfc7c5a8)。
* Responses API：通过参数 **max_output_tokens** 控制模型最大输出长度，具体教程参见 [设置最大输出长度](https://ark.volcengine.com/docs/responses-api-deep-thinking#1460ba95)。

|Chat API |Responses API |
|---|---|
|```Python |```Python | \
|import os |import os | \
|from arkruntime import Ark  |from arkruntime import Ark | \
| | | \
|client = Ark( |client = Ark( | \
|    base_url="https://ark.cn-beijing.volces.com/api/v3",     |    base_url='https://ark.cn-beijing.volces.com/api/v3', | \
|    api_key=os.getenv('ARK_API_KEY'),  |    api_key=os.getenv('ARK_API_KEY'), | \
|) |) | \
| | | \
|completion = client.chat.completions.create( |response = client.responses.create( | \
|    model = "doubao-seed-2-2-turbo-261215", |    model="doubao-seed-2-2-turbo-261215",  | \
|    messages=[ |    input=[ | \
|        {"role": "system", "content": "你是 AI 人工智能助手"}, |        {"role": "system", "content": "你是 AI 人工智能助手"}, | \
|        {"role": "user", "content": "常见的十字花科植物有哪些？"}, |        {"role": "user", "content": "常见的十字花科植物有哪些？"}, | \
| | | \
| | | \
|    ], |    ], | \
|    max_completion_tokens = 1024, |    max_output_tokens = 1024, | \
|) |) | \
|print(completion.choices[0].message.content) |print(response) | \
|``` |``` |

<span id="f61fe601"></span>
### 使用上下文缓存能力

Chat API 和 Responses API 均支持隐式缓存，无需额外配置。迁移后，如需查看缓存命中的 Token 数，请将读取的响应字段从 `usage.prompt_tokens_details.cached_tokens` 改为 `usage.input_tokens_details.cached_tokens`。

如需在多轮对话中续接缓存，或在多个请求中复用固定前缀，可使用 Responses API 的显式缓存。配置方法和调用示例请参见 [上下文缓存](https://ark.volcengine.com/docs/context-cache)。

<span id="aa301c33"></span>
### 使用工具调用

<span id="b76ccb7e"></span>
#### 更新函数定义

Responses API 和 Chat API 在定义 function 函数方面有细微区别，具体使用教程参见 [Function Calling（函数调用）](https://ark.volcengine.com/docs/function-calling)。

|Chat API |Responses API |
|---|---|
|```JSON |```JSON | \
|[ |[ | \
|    { |    { | \
|        "type": "function", |        "type": "function", | \
|        "function": { |        "name": "get_weather", | \
|            "name": "get_weather", |        "description": "根据城市名称查询该城市当日天气（含温度、天气状况）", | \
|            "description": "根据城市名称查询该城市当日天气（含温度、天气状况）", | | \
| |        "parameters": { | \
|            "parameters": { |            "type": "object", | \
|                "type": "object", |            "properties": { | \
|                "properties": { |                "location": { | \
|                    "location": { |                    "type": "string", | \
|                        "type": "string", |                    "description": "城市名称，如北京、上海（仅支持国内地级市）" | \
|                        "description": "城市名称，如北京、上海（仅支持国内地级市）" | | \
| |                } | \
|                    } |            }, | \
|                }, |            "required": [ | \
|                "required": [ |                "location" | \
|                    "location" |            ] | \
|                ] |        } | \
|            } |    } | \
|        } |] | \
|    } |``` | \
|] | | \
|``` | |

<span id="dc188312"></span>
#### 使用内置工具

Chat API 的联网搜索当前仅支持豆包搜索 Custom 版，不支持联网内容插件、图像处理、私域知识库搜索、云部署 MCP 或代码补丁工具。
可通过 Responses API 使用上述工具，具体教程参见 [联网搜索工具](https://ark.volcengine.com/docs/web-search)、[图像处理 Image Process](https://ark.volcengine.com/docs/image-process)、[Knowledge Search（私域知识库搜索工具）](https://ark.volcengine.com/docs/knowledge-search)、[云部署 MCP / Remote MCP](https://ark.volcengine.com/docs/mcp-remote-mcp) 和 [代码补丁工具](https://ark.volcengine.com/docs/apply-patch)。

**选项：豆包搜索 Custom 版**

豆包搜索 Custom 版支持从多个信息来源实时检索公开网络信息，适用于新闻查询、热点追踪等需要最新信息的场景。

```Bash
curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "doubao-seed-2-2-turbo-261215",
    "stream": true,
    "tools": [
        {
            "type": "web_search",
            "sources": ["doubao"]
        }
    ],
    "input": [
        {
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "今天有什么 AI 领域的热点新闻？"
                }
            ]
        }
    ]
}'
```

**选项：联网内容插件**

通过 Web Search 工具可以获取实时公开网络信息（如新闻、商品、天气等），解决数据时效性、知识盲区、信息同步等核心问题，并且无需自行开发搜索引擎或维护数据资源。

```Python
import os
from arkruntime import Ark

client = Ark(
    base_url='https://ark.cn-beijing.volces.com/api/v3',
    api_key=os.getenv('ARK_API_KEY'),
)

tools = [{
    "type": "web_search",
    "max_keyword": 2,
}]

response = client.responses.create(
    model="doubao-seed-2-2-turbo-261215",
    input=[{"role": "user", "content": "北京的天气怎么样？"}],
    tools=tools,
)

print(response)
```

**选项：图像处理**

Image Process 图像处理工具支持通过 Responses API 调用对输入图片执行画点、画线、旋转、缩放、框选/裁剪关键区域等基础操作，适用于需模型通过视觉处理提升图片理解的场景（如图文内容分析、物体定位标注、多轮视觉推理等）。工具通过模型自动判断图像处理逻辑，支持与自定义 Function 混合使用，且可处理多轮视觉输入（上一轮输出图片作为下一轮输入）。

```Python
from openai import OpenAI
import os
# Initialize the client and configure the API address and tool call headers.
client = OpenAI(
    base_url='https://ark.cn-beijing.volces.com/api/v3',
    api_key=os.getenv('ARK_API_KEY'),
    default_headers={"ark-beta-image-process": "true"}
)

# Initiate an image processing request.
response = client.responses.create(
    model="doubao-seed-2-1-pro-260628",
    tools=[
        {
            "type": "image_process",
            "point": {
                "type": "disabled"
            },
            "grounding": {
                "type": "disabled"
            },
            "zoom": {
                "type": "enabled" # Enable the zoom tool.
            },
            "rotate": {
                "type": "disabled"
            }
        }
    ],
    input=[
        {
            "type": "message",
            "role": "user",
            "content": [
                {
                    "type": "input_image",
                    "image_url": "https://asset.ark-doc-resources.cn/images/advanced-usage/image_process_1.jpg"  # Enter the image URL.
                },
                {
                    "type": "input_text",
                    "text": "前方路牌写了什么？"
                }
            ]
        }
    ],
    stream=True  # Enable streaming response to obtain processing results in real time.
)

# Print the streaming response results.
for chunk in response:
    if hasattr(chunk, 'delta'):
        print(chunk.delta, end="", flush=True)
```

**选项：私域知识库搜索**

私域知识库搜索工具 Knowledge Search 支持通过 Responses API 调用直接获取企业私域知识库中的信息（如内部文档、产品手册、行业资料等），适用于需基于企业专属数据解答问题的场景（如内部培训问答、产品功能咨询、行业方案查询等）。工具通过模型自动判断是否需要调用私域知识库，支持与自定义 Function、MCP 等工具混合使用，目前仅支持旗舰版知识库。

```Python
import os
from openai import OpenAI

client = OpenAI(
    base_url='https://ark.cn-beijing.volces.com/api/v3',
    api_key=os.getenv('ARK_API_KEY'),
    default_headers={"ark-beta-knowledge-search": "true"}  # Enable private domain knowledge base search.
)

# Initiate a knowledge base search request.
response = client.responses.create(
    model="doubao-seed-2-2-turbo-261215",
    input=[
        {
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "应用实验室里有类似实时视频理解的agent demo么？"
                }
            ]
        }
    ],
    tools=[
        {
            "type": "knowledge_search",
            "knowledge_resource_id": "<knowledge_resource_id>",  # Replace with the actual knowledge base ID.
            "limit": 10,  # Return a maximum of 10 search results.
        }
    ],
    stream=True,  # Enable streaming response to obtain processing results in real time.
    extra_body={"thinking": {"type": "auto"}}  # The model automatically determines whether a search is necessary.
)

# Print the streaming response results.
for chunk in response:
    if hasattr(chunk, 'delta'):
        print(chunk.delta, end="", flush=True)
```

**选项：MCP**

对接“[MCP MarketPlace](https://www.volcengine.com/mcp-marketplace)”，支持调用市场内各类垂直领域 MCP 工具（如巨量千川、知识库），无需自行开发工具逻辑。适用于复杂任务（如多步数据查询 + 分析）场景，支持与自定义 Function、Web Search 工具混合使用。

```Python
from arkruntime import Ark
import os
# Initialize the client and enable MCP
client = Ark(
    base_url='https://ark.cn-beijing.volces.com/api/v3',
    api_key=os.getenv('ARK_API_KEY')
)
# Send a basic MCP call request
response = client.responses.create(
    model="doubao-seed-2-2-turbo-261215",
    tools=[
        {
            "type": "mcp",
            "server_label": "deepwiki",
            "server_url": "https://mcp.deepwiki.com/mcp",
            "require_approval": "never"
        }
    ],
    input=[
        {
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "看一下volcengine/ai-app-lab这个repo的文档"
                }
            ]
        }
    ],
    extra_headers={"ark-beta-mcp": "true"},
    stream=True  # Stream results
)

# Print the streaming response results.
for chunk in response:
    if hasattr(chunk, 'delta'):
        print(chunk.delta, end="", flush=True)
```

**选项：代码补丁工具**

代码补丁工具（Apply Patch）支持根据文件内容和修改要求生成结构化补丁，适用于代码重构、批量修改配置文件等场景。

```Python
import os

from arkruntime import Ark


client = Ark(
    # Get API Key: https://ark.volcengine.com/region:cn-beijing/apikey
    api_key=os.getenv("ARK_API_KEY"),
    base_url="https://ark.cn-beijing.volces.com/api/v3",
)

response = client.responses.create(
    model="doubao-seed-2-1-pro-260628",
    input=[
        {
            "type": "message",
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": (
                        "The user has the following files:\n"
                        "<BEGIN_FILES>\n"
                        "===== /Users/bytedance/Desktop/test/demo.py\n"
                        'print("world")\n'
                        'print("hello world")\n'
                        'print("hello")\n'
                        "<END_FILES>\n\n"
                        "You are a helpful coding assistant that should assist the user with whatever they ask.\n\n"
                        "User query:\n"
                        "Use the apply_patch tool to delete the output of the last print statement. "
                        "Leave the other two lines unchanged."
                    ),
                }
            ],
        }
    ],
    tools=[
        {
            "type": "apply_patch",
        }
    ],
    tool_choice="auto",
    stream=False,
)

print(response)
```

<span id="8c903ca1"></span>
## 渐进式迁移

当前新模型会在 Chat API 和 Responses API 上同步适配，无需担心后续的维护问题。建议根据需求逐步采用 Responses API，可以先在工具调用及缓存等部分业务场景中使用，待使用稳定后再全面替换 Chat API，以实现平滑过渡。
