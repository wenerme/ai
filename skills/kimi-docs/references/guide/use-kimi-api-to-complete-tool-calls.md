---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 使用 Kimi API 完成工具调用（tool_calls）

> 定义、注册和执行 Kimi API `tool_calls`，回传工具执行结果，并了解流式工具调用与常见注意事项。

工具调用 `tool_calls` 让 Kimi 大模型从“说”进化到“做”：模型根据对话上下文决定是否调用工具、以 JSON 格式生成调用参数，由你的应用执行工具并回传结果，模型再基于结果生成最终回复。借助 `tool_calls`，Kimi 大模型能帮你搜索互联网内容、查询数据库，甚至操作智能家居。本页用一个联网搜索案例走通从定义、注册到执行的完整流程，并说明流式工具调用入口与消息配对等注意事项。

## 一次工具调用的完整流程

一次工具调用 `tool_calls` 包含以下步骤：

1. 使用 JSON Schema 格式定义工具；
2. 通过 `tools` 参数将定义好的工具提交给 Kimi 大模型，你可以一次性提交多个工具；
3. Kimi 大模型会根据当前聊天的上下文，决定使用哪个或哪几个工具，也可以选择不使用工具；
4. Kimi 大模型会将调用工具所需要的参数和信息通过 JSON 格式输出；
5. 使用 Kimi 大模型输出的参数，执行对应的工具，并将工具执行结果提交给 Kimi 大模型；
6. Kimi 大模型根据工具执行结果，生成面向用户的最终回复。

> [!TIP]
>
> 如果你的应用需要挂载大量工具（几十上百个），建议使用[动态加载工具](use-dynamic-tool-loading.md)按需注入工具定义，而不是一次性全部提交——可以显著降低 token 消耗并提升工具选择的准确率。

## 用工具调用让模型学会联网搜索

Kimi 大模型的知识来源于训练数据，无法仅凭已有知识回答时效性强的问题。下面用“搜索引擎”和“网页浏览器”两个工具，演示如何让模型搜索最新信息并据此作答。

### 用 JSON Schema 定义工具

人在网上查资料时，通常先打开搜索引擎（例如百度或必应）搜索内容、浏览搜索结果，再打开一个或多个结果网页获取需要的知识。把这两个动作抽象成工具，就是“搜索引擎”和“网页浏览器”——用 JSON Schema 描述后提交给 Kimi 大模型，它就能和人一样搜索并浏览网页。

工具定义使用 JSON Schema 格式编写：

> [JSON Schema](https://json-schema.org/) is a vocabulary that you can use to annotate and validate JSON documents.
>
> [JSON Schema](https://json-schema.org/) 是一种用于描述 JSON 数据格式的 JSON 文档。

我们定义以下 JSON Schema：

```json theme={null}
{
    "type": "object",
    "properties": {
        "name": {
            "type": "string"
        }
    }
}
```

这个 JSON Schema 定义了一个 JSON Object，其中包含一个名为 `name`、类型为 `string` 的字段，例如：

```json theme={null}
{
    "name": "Hei"
}
```

通过 JSON Schema 描述工具定义，能让 Kimi 大模型更清晰直观地知道工具需要哪些参数，以及每个参数的类型和作用。接下来定义前文提到的“搜索引擎”和“网页浏览器”两个工具：

> [tab] python
>
> ```python expandable theme={null}
> tools = [
>     {
>         "type": "function",  # 约定的字段 type，自定义函数工具固定为 "function"
>         "function": {  # 当 type 为 "function" 时，使用 function 字段定义具体的函数内容
>             "name": "search",  # 函数名称，请使用英文大小写字母、数字、减号和下划线
>             "description": (
>                 "通过搜索引擎搜索互联网上的内容。\n\n"
>                 "当你的知识无法回答用户提出的问题，或用户请求你进行联网搜索时，调用此工具。"
>                 "请从与用户的对话中提取用户想要搜索的内容作为 query 参数的值。\n"
>                 "搜索结果包含网站的标题、网站的地址（URL）以及网站简介。"
>             ),  # 函数介绍，说明具体作用及使用场景，以便模型正确选择工具
>             "parameters": {  # 使用 parameters 字段定义函数接收的参数
>                 "type": "object",  # 固定使用 type: "object" 让模型生成一个 JSON Object 参数
>                 "required": ["query"],  # 使用 required 字段告知模型哪些参数是必填项
>                 "properties": {  # properties 中是具体的参数定义，可定义多个参数
>                     "query": {  # key 是参数名称，value 是参数的具体定义
>                         "type": "string",  # 使用 type 定义参数类型
>                         "description": "用户搜索的内容，请从用户的提问或聊天上下文中提取。",
>                     }
>                 },
>             },
>         },
>     },
>     {
>         "type": "function",
>         "function": {
>             "name": "crawl",
>             "description": "根据网站地址（URL）获取网页内容。",
>             "parameters": {
>                 "type": "object",
>                 "required": ["url"],
>                 "properties": {
>                     "url": {
>                         "type": "string",
>                         "description": "需要获取内容的网站地址（URL），通常可从搜索结果中获取。",
>                     }
>                 },
>             },
>         },
>     },
> ]
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> const tools = [
>     {
>         type: "function", // 约定的字段 type，自定义函数工具固定为 "function"
>         function: { // 当 type 为 "function" 时，使用 function 字段定义具体的函数内容
>             name: "search", // 函数名称，请使用英文大小写字母、数字、减号和下划线
>             description: [
>                 "通过搜索引擎搜索互联网上的内容。",
>                 "",
>                 "当你的知识无法回答用户提出的问题，或用户请求你进行联网搜索时，调用此工具。请从与用户的对话中提取用户想要搜索的内容作为 query 参数的值。",
>                 "搜索结果包含网站的标题、网站的地址（URL）以及网站简介。",
>             ].join("\n"), // 函数介绍，说明具体作用及使用场景，以便模型正确选择工具
>             parameters: { // 使用 parameters 字段定义函数接收的参数
>                 type: "object", // 固定使用 type: "object" 让模型生成一个 JSON Object 参数
>                 required: ["query"], // 使用 required 字段告知模型哪些参数是必填项
>                 properties: { // properties 中是具体的参数定义，可定义多个参数
>                     query: { // key 是参数名称，value 是参数的具体定义
>                         type: "string", // 使用 type 定义参数类型
>                         description: "用户搜索的内容，请从用户的提问或聊天上下文中提取。",
>                     },
>                 },
>             },
>         },
>     },
>     {
>         type: "function",
>         function: {
>             name: "crawl",
>             description: "根据网站地址（URL）获取网页内容。",
>             parameters: {
>                 type: "object",
>                 required: ["url"],
>                 properties: {
>                     url: {
>                         type: "string",
>                         description: "需要获取内容的网站地址（URL），通常可从搜索结果中获取。",
>                     },
>                 },
>             },
>         },
>     },
> ];
> ```

使用 JSON Schema 定义自定义函数工具时，固定采用以下结构：

```json theme={null}
{
    "type": "function",
    "function": {
        "name": "NAME",
        "description": "DESCRIPTION",
        "parameters": {
            "type": "object",
            "properties": {}
        }
    }
}
```

其中 `name`、`description`、`parameters.properties` 由工具提供方定义：`description` 描述工具的具体作用及适用场合，`parameters` 描述调用工具所需的参数类型与说明。**最终，Kimi 大模型会根据 JSON Schema 的定义，生成一个满足约束的 JSON Object 作为工具调用参数（`arguments`）。**

### 把工具注册给模型

先把 `search` 工具提交给 Kimi 大模型，验证模型能否正确发起工具调用：

本页示例默认使用最新模型 `kimi-k3.1-pro`。K3.1 Pro 使用请求顶层 `reasoning_effort` 配置推理强度（支持 `"low"` / `"high"` / `"max"`，默认 `"max"`）。换用 `kimi-k3.1-pro-highspeed` 等其他模型时，需要替换 `model` 字段，并根据模型支持情况调整参数配置，详见[模型参数参考](../api/models-overview.md)。

> [tab] python
>
> ```python expandable theme={null}
> import os
> from openai import OpenAI
>
> client = OpenAI(
>     api_key=os.environ["MOONSHOT_API_KEY"],  # 运行前请设置 MOONSHOT_API_KEY 环境变量
>     base_url="https://api.moonshot.cn/v1",
> )
>
> tools = [
>     {
>         "type": "function",
>         "function": {
>             "name": "search",
>             "description": (
>                 "通过搜索引擎搜索互联网上的内容。\n\n"
>                 "当你的知识无法回答用户提出的问题，或用户请求你进行联网搜索时，调用此工具。"
>                 "请从与用户的对话中提取用户想要搜索的内容作为 query 参数的值。\n"
>                 "搜索结果包含网站的标题、网站的地址（URL）以及网站简介。"
>             ),
>             "parameters": {
>                 "type": "object",
>                 "required": ["query"],
>                 "properties": {
>                     "query": {
>                         "type": "string",
>                         "description": "用户搜索的内容，请从用户的提问或聊天上下文中提取。",
>                     }
>                 },
>             },
>         },
>     },
>     # 完整流程中可继续注册 crawl 工具：
>     # {
>     #     "type": "function",
>     #     "function": {
>     #         "name": "crawl",
>     #         "description": "根据网站地址（URL）获取网页内容。",
>     #         "parameters": {
>     #             "type": "object",
>     #             "required": ["url"],
>     #             "properties": {
>     #                 "url": {
>     #                     "type": "string",
>     #                     "description": "需要获取内容的网站地址（URL），通常可从搜索结果中获取。",
>     #                 }
>     #             },
>     #         },
>     #     },
>     # },
> ]
>
> completion = client.chat.completions.create(
>     model="kimi-k3.1-pro",
>     messages=[
>         {"role": "system", "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。"},
>         {"role": "user", "content": "请联网搜索 Context Caching，并告诉我它是什么。"},  # 在提问中要求模型联网搜索
>     ],
>     tools=tools,  # <-- 通过 tools 参数将定义好的工具提交给模型
> )
>
> print(completion.choices[0].model_dump_json(indent=4))
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> const OpenAI = require("openai");
>
> const client = new OpenAI({
>     apiKey: process.env.MOONSHOT_API_KEY, // 运行前请设置 MOONSHOT_API_KEY 环境变量
>     baseURL: "https://api.moonshot.cn/v1",
> });
>
> const tools = [
>     {
>         type: "function",
>         function: {
>             name: "search",
>             description: [
>                 "通过搜索引擎搜索互联网上的内容。",
>                 "",
>                 "当你的知识无法回答用户提出的问题，或用户请求你进行联网搜索时，调用此工具。请从与用户的对话中提取用户想要搜索的内容作为 query 参数的值。",
>                 "搜索结果包含网站的标题、网站的地址（URL）以及网站简介。",
>             ].join("\n"),
>             parameters: {
>                 type: "object",
>                 required: ["query"],
>                 properties: {
>                     query: {
>                         type: "string",
>                         description: "用户搜索的内容，请从用户的提问或聊天上下文中提取。",
>                     },
>                 },
>             },
>         },
>     },
>     // 完整流程中可继续注册 crawl 工具：
>     // {
>     //     type: "function",
>     //     function: {
>     //         name: "crawl",
>     //         description: "根据网站地址（URL）获取网页内容。",
>     //         parameters: {
>     //             type: "object",
>     //             required: ["url"],
>     //             properties: {
>     //                 url: {
>     //                     type: "string",
>     //                     description: "需要获取内容的网站地址（URL），通常可从搜索结果中获取。",
>     //                 },
>     //             },
>     //         },
>     //     },
>     // },
> ];
>
> async function main() {
>     const completion = await client.chat.completions.create({
>         model: "kimi-k3.1-pro",
>         messages: [
>             { role: "system", content: "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。" },
>             { role: "user", content: "请联网搜索 Context Caching，并告诉我它是什么。" }, // 在提问中要求模型联网搜索
>         ],
>         tools: tools, // <-- 通过 tools 参数将定义好的工具提交给模型
>     });
>
>     console.log(JSON.stringify(completion.choices[0], null, 4));
> }
>
> main();
> ```

代码运行成功后，模型返回如下结构（使用思考模型时，`message` 中还会包含推理内容 `reasoning_content`）：

```json theme={null}
{
    "finish_reason": "tool_calls",
    "message": {
        "content": "",
        "role": "assistant",
        "tool_calls": [
            {
                "id": "search:0",
                "function": {
                    "arguments": "{\n    \"query\": \"Context Caching\"\n}",
                    "name": "search"
                },
                "type": "function"
            }
        ]
    }
}
```

`finish_reason` 为 `tool_calls` 表示本次返回的不是最终回复，而是模型请求执行工具——可以通过 `finish_reason` 的值判断当前响应是否为工具调用。

此时 `message` 中的 `content` 为空，因为模型正在等待工具执行结果，尚未生成面向用户的回复；新增的 `tool_calls` 字段是一个列表，包含本轮需要调用的全部工具信息——这说明 **模型可以一次性选择多个工具进行调用，既可以是多个不同的工具，也可以用不同参数并行调用同一个工具**。`tool_calls` 中每个元素代表一次调用：模型为每次调用生成唯一的 `id`，用 `function.name` 指明工具名称，将序列化后的 JSON Object 参数放在 `function.arguments` 中（自定义函数工具的 `type` 为 `function`）。

接下来，使用模型生成的参数执行具体的工具。

### 执行工具并回传结果

Kimi 大模型不会替你执行工具——收到模型生成的参数后，需要由你的应用自行执行。为什么模型不直接执行工具？设想一个典型场景：**你向用户提供一个基于 Kimi 大模型的智能机器人，场景中有三个角色：用户、机器人、Kimi 大模型。用户向机器人提问，机器人带着 `tools` 调用 Kimi API；Kimi 大模型返回 `tool_calls` 参数；机器人执行对应的本地或外部函数，将执行结果再次提交给 Kimi API；Kimi 大模型基于结果生成面向用户的最终回复（`finish_reason=stop`），最后由机器人把回复展示给用户。** 整个 `tool_calls` 过程对终端用户而言是透明的：用户并不直接看到中间的工具调用，只看到最终答案。

下面的完整示例以“机器人”的视角执行模型返回的 `tool_calls`，演示多步工具调用循环：

> [tab] python
>
> ```python expandable theme={null}
> import json
> import os
> from typing import Any
>
> import httpx
> from openai import OpenAI
>
> client = OpenAI(
>     api_key=os.environ["MOONSHOT_API_KEY"],  # 运行前请设置 MOONSHOT_API_KEY 环境变量
>     base_url="https://api.moonshot.cn/v1",
> )
>
> tools = [
>     {
>         "type": "function",
>         "function": {
>             "name": "search",
>             "description": (
>                 "通过搜索引擎搜索互联网上的内容。\n\n"
>                 "当你的知识无法回答用户提出的问题，或用户请求你进行联网搜索时，调用此工具。"
>                 "请从与用户的对话中提取用户想要搜索的内容作为 query 参数的值。\n"
>                 "搜索结果包含网站的标题、网站的地址（URL）以及网站简介。"
>             ),
>             "parameters": {
>                 "type": "object",
>                 "required": ["query"],
>                 "properties": {
>                     "query": {
>                         "type": "string",
>                         "description": "用户搜索的内容，请从用户的提问或聊天上下文中提取。",
>                     }
>                 },
>             },
>         },
>     },
>     {
>         "type": "function",
>         "function": {
>             "name": "crawl",
>             "description": "根据网站地址（URL）获取网页内容。",
>             "parameters": {
>                 "type": "object",
>                 "required": ["url"],
>                 "properties": {
>                     "url": {
>                         "type": "string",
>                         "description": "需要获取内容的网站地址（URL），通常可从搜索结果中获取。",
>                     }
>                 },
>             },
>         },
>     },
> ]
>
>
> def search_impl(query: str) -> list[dict[str, Any]]:
>     """
>     调用你选择的搜索引擎 API（例如 Bing）检索 query，返回包含标题、链接与摘要的字典列表。
>     此处仅为示例占位，实际接入时请补充鉴权、校验与异常处理。
>     """
>     r = httpx.get("https://your.search.api", params={"query": query})
>     return r.json()
>
>
> def search(arguments: dict[str, Any]) -> dict[str, Any]:
>     query = arguments["query"]
>     result = search_impl(query)
>     return {"result": result}
>
>
> def crawl_impl(url: str) -> str:
>     """
>     根据 url 抓取网页文本内容。实际接入时可按需清洗 HTML、剔除无关广告信息。
>     """
>     r = httpx.get(url)
>     return r.text
>
>
> def crawl(arguments: dict[str, Any]) -> dict[str, Any]:
>     url = arguments["url"]
>     content = crawl_impl(url)
>     return {"content": content}
>
>
> # 将工具名称映射到对应的本地函数，便于收到 tool_calls 时快速分发执行
> tool_map = {
>     "search": search,
>     "crawl": crawl,
> }
>
> messages: list[Any] = [
>     {
>         "role": "system",
>         "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。",
>     },
>     {"role": "user", "content": "请联网搜索 Context Caching，并告诉我它是什么。"},
> ]
>
> finish_reason = None
>
> # 循环调用直到模型不再请求工具（finish_reason == "stop"）：
> # 1. 若返回 finish_reason == "tool_calls"，先将原样的 choice.message（含 tool_calls 与思考模型的 reasoning_content）加入上下文；
> # 2. 逐个执行工具并以 role="tool" 消息回传结果，继续下一轮请求；
> # 3. 若返回 finish_reason == "stop"，跳出循环并打印最终回复。
> while finish_reason is None or finish_reason == "tool_calls":
>     completion = client.chat.completions.create(
>         model="kimi-k3.1-pro",
>         messages=messages,
>         tools=tools,
>     )
>     choice = completion.choices[0]
>     finish_reason = choice.finish_reason
>     if finish_reason == "tool_calls":
>         messages.append(choice.message)  # <-- 原样保留 assistant 消息（含 tool_calls 和 reasoning_content）
>         for tool_call in choice.message.tool_calls:
>             tool_call_name = tool_call.function.name
>             tool_call_arguments = json.loads(tool_call.function.arguments)
>             tool_function = tool_map[tool_call_name]
>             tool_result = tool_function(tool_call_arguments)
>
>             messages.append({
>                 "role": "tool",
>                 "tool_call_id": tool_call.id,
>                 "name": tool_call_name,
>                 "content": json.dumps(tool_result),  # <-- 工具结果需序列化为字符串提交给模型
>             })
>
> print(choice.message.content)
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> const axios = require("axios");
> const OpenAI = require("openai");
>
> const client = new OpenAI({
>     apiKey: process.env.MOONSHOT_API_KEY, // 运行前请设置 MOONSHOT_API_KEY 环境变量
>     baseURL: "https://api.moonshot.cn/v1",
> });
>
> const tools = [
>     {
>         type: "function",
>         function: {
>             name: "search",
>             description:
>                 "通过搜索引擎搜索互联网上的内容。\n\n当你的知识无法回答用户提出的问题，或用户请求你进行联网搜索时，调用此工具。请从与用户的对话中提取用户想要搜索的内容作为 query 参数的值。\n搜索结果包含网站的标题、网站的地址（URL）以及网站简介。",
>             parameters: {
>                 type: "object",
>                 required: ["query"],
>                 properties: {
>                     query: {
>                         type: "string",
>                         description: "用户搜索的内容，请从用户的提问或聊天上下文中提取。",
>                     },
>                 },
>             },
>         },
>     },
>     {
>         type: "function",
>         function: {
>             name: "crawl",
>             description: "根据网站地址（URL）获取网页内容。",
>             parameters: {
>                 type: "object",
>                 required: ["url"],
>                 properties: {
>                     url: {
>                         type: "string",
>                         description: "需要获取内容的网站地址（URL），通常可从搜索结果中获取。",
>                     },
>                 },
>             },
>         },
>     },
> ];
>
> async function searchImpl(query) {
>     const response = await axios.get("https://your.search.api", { params: { query } });
>     return response.data;
> }
>
> async function search(args) {
>     const result = await searchImpl(args.query);
>     return { result };
> }
>
> async function crawlImpl(url) {
>     const response = await axios.get(url);
>     return response.data;
> }
>
> async function crawl(args) {
>     const content = await crawlImpl(args.url);
>     return { content };
> }
>
> const toolMap = {
>     search: search,
>     crawl: crawl,
> };
>
> const messages = [
>     { role: "system", content: "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。" },
>     { role: "user", content: "请联网搜索 Context Caching，并告诉我它是什么。" },
> ];
>
> async function main() {
>     let finishReason = null;
>     let choice;
>
>     while (finishReason === null || finishReason === "tool_calls") {
>         const completion = await client.chat.completions.create({
>             model: "kimi-k3.1-pro",
>             messages: messages,
>             tools: tools,
>         });
>         choice = completion.choices[0];
>         finishReason = choice.finish_reason;
>         if (finishReason === "tool_calls") {
>             messages.push(choice.message); // <-- 原样保留 assistant 消息（含 tool_calls 和 reasoning_content）
>             for (const toolCall of choice.message.tool_calls) {
>                 const toolCallName = toolCall.function.name;
>                 const toolCallArguments = JSON.parse(toolCall.function.arguments);
>                 const toolFunction = toolMap[toolCallName];
>                 const toolResult = await toolFunction(toolCallArguments);
>
>                 messages.push({
>                     role: "tool",
>                     tool_call_id: toolCall.id,
>                     name: toolCallName,
>                     content: JSON.stringify(toolResult), // <-- 工具结果需序列化为字符串提交给模型
>                 });
>             }
>         }
>     }
>     console.log(choice.message.content);
> }
>
> main();
> ```

我们使用 `while` 循环串联工具调用，是因为模型完成一个任务往往需要多轮工具交互。以联网搜索为例，模型通常会先调用 `search` 获取候选链接，再并行调用多次 `crawl` 读取网页正文，完整的 `messages` 演进结构如下：

```text theme={null}
system: prompt                                                                                               # 系统提示词
user: prompt                                                                                                 # 用户提问
assistant: tool_call(name=search, arguments={query: query})                                                  # 模型发起单个工具调用
tool: search_result(tool_call_id=tool_call.id, name=search)                                                  # 提交 search 执行结果
assistant: tool_call_1(name=crawl, arguments={url: url_1}), tool_call_2(name=crawl, arguments={url: url_2})  # 模型继续并行发起多个工具调用
tool: crawl_content(tool_call_id=tool_call_1.id, name=crawl)                                                 # 提交 tool_call_1 执行结果
tool: crawl_content(tool_call_id=tool_call_2.id, name=crawl)                                                 # 提交 tool_call_2 执行结果
assistant: message_content(finish_reason=stop)                                                               # 模型生成最终回复，本轮对话结束
```

至此，我们走通了联网查询工具调用的完整闭环。接入你自己的 `search` 和 `crawl` 实现后，Kimi 大模型即可自主检索网页并给出准确回答。

## 在流式输出中调用工具

以上示例均采用非流式请求。开启流式输出（`stream=true`）时，工具调用同样适用：模型会将工具参数拆分为多个片段逐步下发，客户端需按索引将参数片段拼接完整、确认整条流正常结束并通过校验后再执行工具。不同接口的流式事件结构与完整代码示例见《流式输出》指南的对应章节：

* **Chat Completions（`POST /v1/chat/completions`）**：通过 `delta.tool_calls` 按工具 `index` 增量返回 `function.arguments`，详见[流式输出 — 处理工具调用](utilize-the-streaming-output-feature-of-kimi-api.md#%E5%A4%84%E7%90%86%E5%B7%A5%E5%85%B7%E8%B0%83%E7%94%A8)。
* **Messages API（`POST /anthropic/v1/messages`）**：默认启用细粒度工具流式输出（Fine-grained tool streaming），通过 `content_block_delta` 的 `input_json_delta.partial_json` 按内容块 `index` 增量返回参数片段，详见[流式输出 — Messages API](utilize-the-streaming-output-feature-of-kimi-api.md#messages-api)。

## 用 tool\_calls 代替 function\_call

`tool_calls` 由早期的函数调用（`function_call`）演进而来，`function_call` 可视为 `tool_calls` 的子集。由于 OpenAI 已将 `function_call` 及 `functions` 参数标记为废弃，Kimi API 不再支持 `function_call`，请统一使用 `tool_calls`。相比 `function_call`，`tool_calls` 具备以下优势：

* 支持并行调用：模型可以一次返回多个 `tool_calls`，应用层能够并发执行这些调用以缩短整体等待时间；
* 对无依赖关系的多个工具调用，模型会倾向于在同一轮并行发起，相比串行调用的 `function_call` 可减少多轮往返的 Tokens 消耗。

## 注意事项

* `finish_reason=tool_calls` 时，`message.content` 偶尔不为空：通常是模型在说明需要调用哪些工具及原因。当工具执行耗时较长或需要多轮串行调用时，这段说明有助于缓解用户等待焦虑，也便于用户理解调用意图并及时干预（例如中止不符合预期的调用，或在下一轮提示词中纠正工具选择）；
* `tools` 参数中的工具定义同样计入输入 Tokens，请确保 `tools` 与 `messages` 的 Tokens 总和不超过所选模型的上下文窗口上限。

### 保证每个 tool\_call 都有对应的 tool 消息

工具调用场景下，消息列表不再只是 `system` / `user` / `assistant` 的简单交替：

```text theme={null}
system: ...
user: ...
assistant: ...
user: ...
assistant: ...
```

而是会包含一条或多条 `tool` 消息：

```text theme={null}
system: ...
user: ...
assistant: ...
tool: ...
tool: ...
assistant: ...
```

当模型返回 `tool_calls` 时，请确保每一个 `tool_call` 都紧跟一条对应的 `role=tool` 消息，并填入匹配的 `tool_call_id`：`role=tool` 消息的数量与 `tool_calls` 数量不一致，或 `tool_call_id` 与 `tool_call.id` 无法对应，都会触发请求错误。

### 排查 tool\_call\_id not found 错误

如果遇到 `tool_call_id not found` 错误，通常是因为未将 API 返回的 `role=assistant` 消息先追加到 `messages` 列表中。正确的消息序列应当如下：

```text theme={null}
system: ...
user: ...
assistant: ...  # <-- 请勿遗漏这一条包含 tool_calls 的 assistant 消息
tool: ...
tool: ...
assistant: ...
```

每次收到模型的工具调用响应后，先执行 `messages.append(choice.message)` 将这条 assistant 消息加入上下文，再追加 `role=tool` 消息即可避免该错误。

*注意：位于 `role=tool` 消息之前的 assistant 消息必须完整保留 API 返回的 `tool_calls` 字段（对于思考模型，还须完整保留 `reasoning_content` 字段，详见[保留式思考](use-thinking-models.md)）。推荐直接将 `choice.message` 原样追加到 `messages` 列表中，避免手动拼装遗漏字段。*
