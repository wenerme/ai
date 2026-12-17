---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 使用 Kimi API 的流式输出功能

> 使用 Kimi API SSE 流式输出降低首 token 等待时间，解析增量响应并获取最终用量数据。

Kimi 大模型收到问题后会先进行推理，再逐个 Token 生成回答；流式输出（Streaming）让模型每生成一定数量的 Tokens（通常是 1 个 Token）就立即发送给客户端，而不是等全部生成完毕再一次性返回。等待完整回复通常要数秒，问题复杂、回复较长时可能拉长到 10 秒甚至 20 秒；开启流式输出后，用户能第一时间看到第一个 Token，显著减少等待时间。当你与 [Kimi 智能助手](https://kimi.com) 对话时，回复逐字“跳”出来，就是流式输出的效果。

本文分别介绍两种接口的流式输出，二者的字段、事件模型和结束条件不同，不能直接复用解析代码：

| 对比项 | [Chat Completions](#chat-completions) | [Messages API](#messages-api) |
| - | - | - |
| 接口端点 | `POST /v1/chat/completions` | `POST /anthropic/v1/messages` |
| 调用方式 | OpenAI SDK 或原始 HTTP/SSE | Anthropic SDK 或原始 HTTP/SSE |
| 思考与正文增量 | `delta.reasoning_content`、`delta.content` | `thinking_delta`（含 `signature_delta`）、`text_delta` |
| 工具参数增量 | `delta.tool_calls[].function.arguments`（按工具 `index` 拼接） | `input_json_delta.partial_json`（细粒度工具流式输出，按内容块 `index` 拼接） |
| 结束标志 | `finish_reason` 出现后，原始 SSE 以 `data: [DONE]` 结束 | `message_delta` 携带 `stop_reason`，最后以 `message_stop` 结束 |

## Chat Completions

### 快速开始

在请求中设置 `stream=True`（JSON 请求体中为 `"stream": true`）即可开启流式输出。此时 OpenAI SDK 返回一个可迭代对象，用循环逐个读取数据块（chunk）：每个 chunk 的结构与非流式响应相似，但 `message` 字段被替换为增量 `delta` 字段。以下示例读取 `delta.content`，逐块打印正文：

本页示例默认使用最新模型 `kimi-k3.1-pro`。K3.1 Pro 使用请求顶层 `reasoning_effort` 配置推理强度（支持 `"low"` / `"high"` / `"max"`，默认 `"max"`）。换用 `kimi-k3.1-pro-highspeed` 等其他模型时，需要替换 `model` 字段，并根据模型支持情况调整参数配置，详见[模型参数参考](../api/models-overview.md)。

> [tab] python
>
> ```python theme={null}
> import os
> from openai import OpenAI
>
> client = OpenAI(
>     api_key=os.environ["MOONSHOT_API_KEY"],  # 运行前请设置 MOONSHOT_API_KEY 环境变量
>     base_url="https://api.moonshot.cn/v1",
> )
>
> stream = client.chat.completions.create(
>     model="kimi-k3.1-pro",
>     messages=[
>         {"role": "user", "content": "你好，请介绍一下流式输出。"},
>     ],
>     stream=True,  # <-- 开启流式输出
> )
>
> for chunk in stream:
>     if not chunk.choices:
>         continue
>     content = chunk.choices[0].delta.content
>     if content:
>         print(content, end="")
> ```

> [tab] node.js
>
> ```js theme={null}
> const OpenAI = require("openai");
>
> const client = new OpenAI({
>     apiKey: process.env.MOONSHOT_API_KEY, // 运行前请设置 MOONSHOT_API_KEY 环境变量
>     baseURL: "https://api.moonshot.cn/v1",
> });
>
> async function main() {
>     const stream = await client.chat.completions.create({
>         model: "kimi-k3.1-pro",
>         messages: [
>             { role: "user", content: "你好，请介绍一下流式输出。" },
>         ],
>         stream: true, // <-- 开启流式输出
>     });
>
>     for await (const chunk of stream) {
>         if (chunk.choices.length === 0) continue;
>         const content = chunk.choices[0].delta.content;
>         if (content) process.stdout.write(content);
>     }
> }
>
> main();
> ```

### 读取思考内容

思考模型的 `reasoning_content` 先于 `content` 和 `tool_calls` 下发。OpenAI SDK 的类型定义中未声明该字段，Python 中需通过 `hasattr`/`getattr` 读取。思考内容同样以增量片段返回，需要追加拼接、不能覆盖：

> [tab] python
>
> ```python theme={null}
> reasoning_content = ""
>
> for chunk in stream:
>     if not chunk.choices:
>         continue
>     delta = chunk.choices[0].delta
>     if hasattr(delta, "reasoning_content"):
>         fragment = getattr(delta, "reasoning_content")
>         if fragment:
>             reasoning_content += fragment
>             print(fragment, end="")
> ```

> [tab] node.js
>
> ```js theme={null}
> let reasoningContent = "";
>
> for await (const chunk of stream) {
>     if (chunk.choices.length === 0) continue;
>     const delta = chunk.choices[0].delta;
>     if (delta.reasoning_content) {
>         reasoningContent += delta.reasoning_content;
>         process.stdout.write(delta.reasoning_content);
>     }
> }
> ```

### 处理工具调用

当模型请求执行工具时，`delta.tool_calls` 会携带工具调用片段：

* 同一个工具调用的片段共享相同的 `index`，多个工具调用必须按 `index` 分别保存；
* `id`、`type`、`function.name` 只在该工具调用的第一个片段中出现一次；
* `function.arguments` 是 JSON 字符串片段，必须追加拼接、不能覆盖，待流传输结束后再反序列化为 JSON。

以下示例演示如何使用 OpenAI SDK 按 `index` 重建工具调用：

> [tab] python
>
> ```python expandable theme={null}
> import json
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
>             "name": "get_weather",
>             "description": "查询指定城市的实时天气。",
>             "parameters": {
>                 "type": "object",
>                 "required": ["city"],
>                 "properties": {
>                     "city": {
>                         "type": "string",
>                         "description": "城市名称，例如北京",
>                     }
>                 },
>             },
>         },
>     }
> ]
>
> stream = client.chat.completions.create(
>     model="kimi-k3.1-pro",
>     messages=[
>         {"role": "system", "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。"},
>         {"role": "user", "content": "北京今天天气怎么样？"},
>     ],
>     tools=tools,
>     stream=True,
> )
>
> finish_reason = None
> reasoning_content = ""  # <-- 思考模型的推理内容，多轮回传时需原样保留
> tool_calls = []         # <-- 重建后的 tool calls，每个 index 对应一条
>
> for chunk in stream:
>     if not chunk.choices:
>         continue
>
>     choice = chunk.choices[0]
>     delta = choice.delta
>     if choice.finish_reason:
>         finish_reason = choice.finish_reason
>
>     if hasattr(delta, "reasoning_content"):
>         fragment = getattr(delta, "reasoning_content")
>         if fragment:
>             reasoning_content += fragment
>
>     for tool_call in delta.tool_calls or []:
>         index = tool_call.index  # <-- 同一个 tool call 的片段共享相同的 index
>         while len(tool_calls) <= index:
>             tool_calls.append({"id": "", "type": "", "name": "", "arguments": ""})
>         current = tool_calls[index]
>         if tool_call.id:  # <-- id、type、name 只在第一个片段出现
>             current["id"] = tool_call.id
>         if tool_call.type:
>             current["type"] = tool_call.type
>         if tool_call.function:
>             if tool_call.function.name:
>                 current["name"] = tool_call.function.name
>             if tool_call.function.arguments:
>                 current["arguments"] += tool_call.function.arguments  # <-- 追加，不要覆盖
>
> if finish_reason == "tool_calls":
>     for tool_call in tool_calls:
>         arguments = json.loads(tool_call["arguments"])  # <-- 拼接完成后再解析 JSON
>         print(f"tool_call: {tool_call['id']} {tool_call['name']}({arguments})")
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
>             name: "get_weather",
>             description: "查询指定城市的实时天气。",
>             parameters: {
>                 type: "object",
>                 required: ["city"],
>                 properties: {
>                     city: {
>                         type: "string",
>                         description: "城市名称，例如北京",
>                     },
>                 },
>             },
>         },
>     },
> ];
>
> async function main() {
>     const stream = await client.chat.completions.create({
>         model: "kimi-k3.1-pro",
>         messages: [
>             { role: "system", content: "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。" },
>             { role: "user", content: "北京今天天气怎么样？" },
>         ],
>         tools: tools,
>         stream: true,
>     });
>
>     let finishReason;
>     let reasoningContent = ""; // <-- 思考模型的推理内容，多轮回传时需原样保留
>     const toolCalls = [];      // <-- 重建后的 tool calls，每个 index 对应一条
>
>     for await (const chunk of stream) {
>         if (chunk.choices.length === 0) continue;
>
>         const choice = chunk.choices[0];
>         const delta = choice.delta;
>         if (choice.finish_reason) finishReason = choice.finish_reason;
>         if (delta.reasoning_content) reasoningContent += delta.reasoning_content;
>
>         for (const toolCall of delta.tool_calls ?? []) {
>             const index = toolCall.index; // <-- 同一个 tool call 的片段共享相同的 index
>             while (toolCalls.length <= index) {
>                 toolCalls.push({ id: "", type: "", name: "", arguments: "" });
>             }
>             const current = toolCalls[index];
>             if (toolCall.id) current.id = toolCall.id; // <-- id、type、name 只在第一个片段出现
>             if (toolCall.type) current.type = toolCall.type;
>             if (toolCall.function) {
>                 if (toolCall.function.name) current.name = toolCall.function.name;
>                 if (toolCall.function.arguments) {
>                     current.arguments += toolCall.function.arguments; // <-- 追加，不要覆盖
>                 }
>             }
>         }
>     }
>
>     if (finishReason === "tool_calls") {
>         for (const toolCall of toolCalls) {
>             const args = JSON.parse(toolCall.arguments); // <-- 拼接完成后再解析 JSON
>             console.log(`tool_call: ${toolCall.id} ${toolCall.name}(${JSON.stringify(args)})`);
>         }
>     }
> }
>
> main();
> ```

当 `finish_reason` 为 `tool_calls` 时，表示模型请求你执行工具。执行完成后，将 assistant 消息（包括其 `tool_calls`，以及思考模型按上一节拼接后的 `reasoning_content`，即[保留式思考（Preserved Thinking）](use-thinking-models.md)）与工具结果一起追加到 `messages` 中，再次调用 API；完整的工具定义、执行循环与结果回传流程见[使用 Kimi API 完成工具调用](use-kimi-api-to-complete-tool-calls.md)。`tool_call.type` 与声明时的工具类型一致（`function` 或 `builtin_function`）。

### SSE 响应格式与不用 SDK 直接读取

开启流式输出后，接口不再返回 `Content-Type: application/json`，而是返回 `Content-Type: text/event-stream`（[SSE](https://kimi.com/share/cr7boh3dqn37a5q9tds0)），由服务端持续推送数据帧。`POST /v1/chat/completions` 的原始 SSE 响应体如下所示：

```text theme={null}
data: {"id":"cmpl-1305b94c570f447fbde3180560736287","object":"chat.completion.chunk","created":1698999575,"model":"kimi-k3.1-pro","choices":[{"index":0,"delta":{"role":"assistant","content":""},"finish_reason":null}]}

data: {"id":"cmpl-1305b94c570f447fbde3180560736287","object":"chat.completion.chunk","created":1698999575,"model":"kimi-k3.1-pro","choices":[{"index":0,"delta":{"content":"你好"},"finish_reason":null}]}

...

data: {"id":"cmpl-1305b94c570f447fbde3180560736287","object":"chat.completion.chunk","created":1698999575,"model":"kimi-k3.1-pro","choices":[{"index":0,"delta":{"content":"。"},"finish_reason":null}]}

data: {"id":"cmpl-1305b94c570f447fbde3180560736287","object":"chat.completion.chunk","created":1698999575,"model":"kimi-k3.1-pro","choices":[{"index":0,"delta":{},"finish_reason":"stop","usage":{"prompt_tokens":19,"completion_tokens":13,"total_tokens":32}}]}

data: {"id":"cmpl-1305b94c570f447fbde3180560736287","object":"chat.completion.chunk","created":1698999575,"model":"kimi-k3.1-pro","choices":[],"usage":{"prompt_tokens":19,"completion_tokens":13,"total_tokens":32}}

data: [DONE]
```

每个数据块以 `data: ` 为前缀，紧跟一个合法的 JSON 对象，并以两个换行符 `\n\n` 结束。所有数据块传输完成后，服务端发送 `data: [DONE]` 标识传输结束，此时可断开网络连接。

*注意：请始终使用 `data: [DONE]` 判断数据是否传输完成，而不是仅凭 `finish_reason`。在收到 `data: [DONE]` 之前，即使已收到 `finish_reason=stop`，也应视作 **消息尚未传输完整**。*

各增量字段在数据块中的分布规律如下：

* `role` 仅出现在第一个数据块，后续数据块不再重复；
* 思考模型的 `reasoning_content` 先于 `content` 逐块下发；
* `content` 逐块下发正文片段；
* 模型发起工具调用时，`delta.tool_calls` 按 `index` 下发片段（首个片段含 `id`、`type`、`function.name`，后续片段追加 `function.arguments`）；
* 请求传入 `stream_options: {"include_usage": true}` 时，服务端会在 `data: [DONE]` 前额外发送一个 `choices` 为空的最终统计块，将总用量放在顶层 `usage` 字段。

在没有 SDK 的语言环境，或需要自定义底层网络控制时，可以直接对接 HTTP 接口读取 SSE。以下示例演示如何逐行解析响应流：

> [tab] python
>
> ```python expandable theme={null}
> import json
> import os
> import httpx
>
> request_data = {
>     "model": "kimi-k3.1-pro",
>     "messages": [
>         {"role": "user", "content": "你好，请介绍一下流式输出。"},
>     ],
>     "stream": True,
>     "stream_options": {"include_usage": True},
> }
>
> headers = {
>     "Authorization": f"Bearer {os.environ['MOONSHOT_API_KEY']}",
> }
>
> usage = None
>
> # 使用 httpx.stream 在数据到达时逐行读取 SSE 响应，避免等待整个响应缓冲完成
> with httpx.stream(
>     "POST",
>     "https://api.moonshot.cn/v1/chat/completions",
>     headers=headers,
>     json=request_data,
> ) as response:
>     response.raise_for_status()
>
>     for line in response.iter_lines():
>         if not line.startswith("data:"):
>             continue
>
>         payload = line[5:].lstrip()
>         if payload == "[DONE]":
>             break
>
>         chunk = json.loads(payload)
>         choices = chunk.get("choices", [])
>         chunk_usage = chunk.get("usage")
>         if chunk_usage is None and choices:
>             chunk_usage = choices[0].get("usage")
>         if chunk_usage:
>             usage = chunk_usage
>         if not choices:
>             continue
>
>         choice = choices[0]
>         delta = choice["delta"]
>         role = delta.get("role")
>         if role:
>             print("role:", role)
>         content = delta.get("content")
>         if content:
>             print(content, end="")
>
> if usage:
>     print("\ntotal_tokens:", usage["total_tokens"])
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> const axios = require("axios");
>
> const requestData = {
>     model: "kimi-k3.1-pro",
>     messages: [
>         { role: "user", content: "你好，请介绍一下流式输出。" },
>     ],
>     stream: true,
>     stream_options: { include_usage: true },
> };
>
> axios.post("https://api.moonshot.cn/v1/chat/completions", requestData, {
>     headers: {
>         "Authorization": `Bearer ${process.env.MOONSHOT_API_KEY}`,
>     },
>     responseType: "stream",
> }).then((response) => {
>     let buffer = "";
>     let usage;
>     response.data.on("data", (rawChunk) => {
>         buffer += rawChunk.toString();
>         const events = buffer.split(/\r?\n\r?\n/);
>         buffer = events.pop() ?? "";
>
>         for (const event of events) {
>             const dataLines = event
>                 .split(/\r?\n/)
>                 .filter((line) => line.startsWith("data:"))
>                 .map((line) => line.slice(5).trimStart());
>             if (dataLines.length === 0) continue;
>
>             const payload = dataLines.join("\n");
>             if (payload === "[DONE]") {
>                 if (usage) console.log("\ntotal_tokens:", usage.total_tokens);
>                 response.data.destroy();
>                 return;
>             }
>
>             const chunk = JSON.parse(payload);
>             const choices = chunk.choices || [];
>             const chunkUsage = chunk.usage ?? choices[0]?.usage;
>             if (chunkUsage) usage = chunkUsage;
>             if (choices.length === 0) {
>                 continue;
>             }
>             const delta = choices[0].delta;
>             if (delta.role) {
>                 console.log("role:", delta.role);
>             }
>             if (delta.content) {
>                 process.stdout.write(delta.content);
>             }
>         }
>     });
> }).catch((error) => {
>     console.error("Error in request:", error);
> });
> ```

无论使用哪种编程语言，直接处理 Chat Completions SSE 的步骤一致：

1. 发起 HTTP 请求，并在请求体中设置 `"stream": true`；
2. 检查响应头 `Content-Type` 是否为 `text/event-stream`；
3. 按 SSE 帧边界（`\n\n`）读取 `data:` 行并反序列化 JSON；
4. 收到 `data: [DONE]` 时结束读取。

### 统计 Tokens 用量

计算流式请求的 Tokens 用量有两种方式。推荐在请求中传入 `stream_options: {"include_usage": true}`（Python SDK 中写作 `{"include_usage": True}`），待所有内容块下发完毕后，从 `data: [DONE]` 前的最终统计块顶层 `usage` 字段读取本次请求的 `prompt_tokens`、`completion_tokens` 和 `total_tokens`：

```text theme={null}
...

data: {"id":"cmpl-1305b94c570f447fbde3180560736287","object":"chat.completion.chunk","created":1698999575,"model":"kimi-k3.1-pro","choices":[],"usage":{"prompt_tokens":19,"completion_tokens":13,"total_tokens":32}}
                                                                                                                                             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                                                                                                                             读取最后一个统计数据块顶层的 usage 字段
data: [DONE]
```

> [!NOTE]
>
> 最终统计数据块不包含模型输出，因此 `choices` 为空列表。解析流式响应时，不要假设每个 chunk 都存在 `choices[0]`；请先判空并从最终统计 chunk 的 `chunk.usage` 读取总用量。

如果流式输出因网络中断、客户端主动取消或程序异常而提前断开，最终统计块尚未到达，就无法直接拿到服务端返回的 `usage`。需要为此兜底时，可以保存已接收到的增量内容，在连接结束后调用 [计算 Token 接口](../api/estimate.md) 估算已生成内容的消耗量：

> [tab] python
>
> ```python expandable theme={null}
> import os
> import httpx
> from openai import OpenAI
>
> client = OpenAI(
>     api_key=os.environ["MOONSHOT_API_KEY"],  # 运行前请设置 MOONSHOT_API_KEY 环境变量
>     base_url="https://api.moonshot.cn/v1",
> )
>
> stream = client.chat.completions.create(
>     model="kimi-k3.1-pro",
>     messages=[
>         {"role": "system", "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。"},
>         {"role": "user", "content": "你好，我叫李雷，1+1等于多少？"},
>     ],
>     stream=True,
> )
>
>
> def estimate_token_count(text: str) -> int:
>     headers = {
>         "Authorization": f"Bearer {os.environ['MOONSHOT_API_KEY']}",
>     }
>     payload = {
>         "model": "kimi-k3.1-pro",
>         "messages": [
>             {"role": "user", "content": text},
>         ],
>     }
>     r = httpx.post(
>         "https://api.moonshot.cn/v1/tokenizers/estimate-token-count",
>         headers=headers,
>         json=payload,
>     )
>     r.raise_for_status()
>     return r.json()["data"]["total_tokens"]
>
>
> output_fragments = []
> for chunk in stream:
>     if not chunk.choices:
>         continue
>     delta = chunk.choices[0].delta
>     if hasattr(delta, "reasoning_content"):
>         reasoning_fragment = getattr(delta, "reasoning_content")
>         if reasoning_fragment:
>             output_fragments.append(reasoning_fragment)
>     if delta.content:
>         output_fragments.append(delta.content)
>
> print("completion_tokens:", estimate_token_count("".join(output_fragments)))
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> const axios = require("axios");
> const OpenAI = require("openai");
>
> const client = new OpenAI({
>     apiKey: process.env.MOONSHOT_API_KEY,
>     baseURL: "https://api.moonshot.cn/v1",
> });
>
> async function estimateTokenCount(inputMessages) {
>     const headers = {
>         "Authorization": `Bearer ${process.env.MOONSHOT_API_KEY}`,
>     };
>     const payload = {
>         model: "kimi-k3.1-pro",
>         messages: inputMessages,
>     };
>     const r = await axios.post(
>         "https://api.moonshot.cn/v1/tokenizers/estimate-token-count",
>         payload,
>         { headers }
>     );
>     return r.data.data.total_tokens;
> }
>
> async function main() {
>     const stream = await client.chat.completions.create({
>         model: "kimi-k3.1-pro",
>         messages: [
>             { role: "system", content: "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。" },
>             { role: "user", content: "你好，我叫李雷，1+1等于多少？" },
>         ],
>         stream: true,
>     });
>
>     const outputFragments = [];
>     for await (const chunk of stream) {
>         if (chunk.choices.length === 0) continue;
>         const delta = chunk.choices[0].delta;
>         if (delta.reasoning_content) {
>             outputFragments.push(delta.reasoning_content);
>         }
>         if (delta.content) {
>             outputFragments.push(delta.content);
>         }
>     }
>
>     console.log("completion_tokens:", await estimateTokenCount([
>         { role: "user", content: outputFragments.join("") },
>     ]));
> }
>
> main();
> ```

### 终止流式输出

需要提前终止输出时，直接关闭底层连接或在读取循环中跳出即可（例如 `break`）：

```python theme={null}
for chunk in stream:
    if condition:
        break
```

### 多个回复（`n` 参数）

> [!NOTE]
>
> `kimi-k3.1-pro` 和 `kimi-k3` 的 `n` 固定为 `1`，暂不支持一次请求返回多个回复；传入大于 1 的 `n` 会返回 400 错误（`invalid n: only 1 is allowed for this model`），流式与非流式请求均如此。各模型的参数约束详见[模型参数参考](../api/models-overview.md)。

## Messages API

`POST /anthropic/v1/messages` 采用兼容 Anthropic Messages 的事件流模型。设置 `stream=true` 后，服务端按 `message_start` → 内容块事件（`content_block_start` / `content_block_delta` / `content_block_stop`）→ `message_delta` → `message_stop` 的顺序推送 SSE 事件，结束时以 `message_stop` 收尾（不发送 `data: [DONE]`）。

一条流式响应可按顺序包含三类内容块（`content_block`），每类内容块通过各自的 `content_block_delta` 子类型增量返回数据：

* **思考块（`thinking`）**：通过 `thinking_delta` 下发推理内容片段，通过 `signature_delta` 下发签名；
* **正文块（`text`）**：通过 `text_delta` 下发面向用户的文本片段；
* **工具调用块（`tool_use`）**：通过 `input_json_delta.partial_json` 持续下发工具参数的 JSON 片段。

Token 用量分两阶段返回：`message_start` 提供初始输入统计，`message_delta` 提供最终累计 `usage` 统计（含输入、输出及缓存明细）与停止原因 `stop_reason`。完整参数与事件定义见 [Messages API](../api/messages.md)。

### 细粒度工具流式输出（Fine-grained tool streaming）

在 Messages API 中声明 `tools`（包含 `name`、`description` 和 `input_schema`）并设置 `stream=true` 后，模型会边生成工具参数、边通过 `input_json_delta.partial_json` 向客户端推送 JSON 字符串片段——即 Anthropic 生态所称的 **Fine-grained tool streaming（细粒度工具流式输出）**。该能力在流式模式下默认生效，无需配置 `eager_input_streaming`，也无需单独申请开通。

借助细粒度参数流，长代码、长文档和复杂配置可以边生成边在界面做只读展示，客户端也可以提前准备校验器或运行环境，但 **在参数完整接收并校验通过前不得提前执行工具**。不同模型的思考与输出节奏不同，客户端不应依赖固定的分片数量或到达间隔，本机制也不保证降低整次请求的端到端总时延；不需要增量展示的客户端仍可等流式结束后再统一处理参数。

一次包含工具调用的 Messages API SSE 事件流如下所示（每个 SSE 帧同时包含 `event:` 与 `data:` 行，`event` 名称与 `data.type` 一致）：

```text theme={null}
event: message_start
data: {"type":"message_start","message":{"id":"msg_01...","type":"message","role":"assistant","model":"kimi-k3.1-pro","content":[],"stop_reason":null,"stop_sequence":null,"usage":{"input_tokens":128,"output_tokens":0}}}

event: content_block_start
data: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"toolu_01...","name":"write_file","input":{}}}

event: content_block_delta
data: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"filename\":\"streaming.txt\","}}

event: content_block_delta
data: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"\"content\":\"AAAA...\"}"}}

event: content_block_stop
data: {"type":"content_block_stop","index":0}

event: message_delta
data: {"type":"message_delta","delta":{"stop_reason":"tool_use","stop_sequence":null},"usage":{"input_tokens":128,"output_tokens":64}}

event: message_stop
data: {"type":"message_stop"}
```

组装工具参数时，需要注意以下规则：

* **按 `index` 隔离缓冲区**：收到 `content_block.type == "tool_use"` 的 `content_block_start` 时，为该 `event.index` 创建独立缓冲区；初始 `input: {}` 仅作占位，不包含实际参数。
* **`index` 不是连续的工具序号**：`index` 标识整条消息中的内容块位置，排在前面的 `thinking` 块和 `text` 块同样会占用 `index`（例如工具块可能从 `index=1` 或 `index=2` 开始）。模型并行发起多个工具调用时，必须按各自的 `index` 分别缓存，避免参数混拼。
* **只追加、不逐片解析**：收到 `input_json_delta` 时，将 `partial_json` 追加到对应 `index` 的字符串缓冲区末尾，不要覆盖已有内容，也不要对半截字符串直接执行 JSON 反序列化。

### 使用 Anthropic SDK

使用官方 Anthropic SDK 时，将 `base_url`（Node.js 为 `baseURL`）指向 `https://api.moonshot.cn/anthropic`，在 `messages.create` 中设置 `stream=True`（Node.js 为 `stream: true`）即可逐事件接收并组装 `input_json_delta`（仅打印重建后的参数，不实际执行工具）：

> [tab] python
>
> ```python expandable theme={null}
> import json
> import os
> from anthropic import Anthropic
>
> client = Anthropic(
>     api_key=os.environ["MOONSHOT_API_KEY"],  # 运行前请设置 MOONSHOT_API_KEY 环境变量
>     base_url="https://api.moonshot.cn/anthropic",
> )
>
> stream = client.messages.create(
>     model="kimi-k3.1-pro",
>     max_tokens=4096,
>     messages=[{
>         "role": "user",
>         "content": "调用一次 write_file，filename 设为 streaming.txt，content 设为 160 个大写字母 A。不要输出普通文本。",
>     }],
>     tools=[{
>         "name": "write_file",
>         "description": "写入文本文件。此示例仅演示参数接收，不实际执行工具。",
>         "input_schema": {
>             "type": "object",
>             "properties": {
>                 "filename": {"type": "string"},
>                 "content": {"type": "string"},
>             },
>             "required": ["filename", "content"],
>             "additionalProperties": False,
>         },
>     }],
>     stream=True,
> )
>
> tool_inputs = {}
> stop_reason = None
> message_stopped = False
>
> for event in stream:
>     if event.type == "content_block_start":
>         block = event.content_block
>         if block.type == "tool_use":
>             tool_inputs[event.index] = {
>                 "id": block.id,
>                 "name": block.name,
>                 "partial_json": "",
>                 "closed": False,
>             }
>     elif event.type == "content_block_delta":
>         if event.delta.type == "input_json_delta":
>             tool_inputs[event.index]["partial_json"] += event.delta.partial_json
>             # 此处可以更新只读预览，不要执行工具。
>     elif event.type == "content_block_stop":
>         call = tool_inputs.get(event.index)
>         if call is not None:
>             call["closed"] = True
>     elif event.type == "message_delta":
>         stop_reason = event.delta.stop_reason
>     elif event.type == "message_stop":
>         message_stopped = True
>
> if not message_stopped or stop_reason != "tool_use":
>     raise RuntimeError("工具参数不完整，请勿执行工具。")
>
> for call in tool_inputs.values():
>     if not call["closed"]:
>         raise RuntimeError("工具参数块未结束，请勿执行工具。")
>     arguments = json.loads(call["partial_json"])
>     # 按 input_schema 校验 arguments 并检查业务权限后，再执行工具。
>     print(call["id"], call["name"], arguments)
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> const Anthropic = require("@anthropic-ai/sdk");
>
> const client = new Anthropic({
>     apiKey: process.env.MOONSHOT_API_KEY, // 运行前请设置 MOONSHOT_API_KEY 环境变量
>     baseURL: "https://api.moonshot.cn/anthropic",
> });
>
> async function main() {
>     const stream = await client.messages.create({
>         model: "kimi-k3.1-pro",
>         max_tokens: 4096,
>         messages: [{
>             role: "user",
>             content: "调用一次 write_file，filename 设为 streaming.txt，content 设为 160 个大写字母 A。不要输出普通文本。",
>         }],
>         tools: [{
>             name: "write_file",
>             description: "写入文本文件。此示例仅演示参数接收，不实际执行工具。",
>             input_schema: {
>                 type: "object",
>                 properties: {
>                     filename: { type: "string" },
>                     content: { type: "string" },
>                 },
>                 required: ["filename", "content"],
>                 additionalProperties: false,
>             },
>         }],
>         stream: true,
>     });
>
>     const toolInputs = new Map();
>     let stopReason = null;
>     let messageStopped = false;
>
>     for await (const event of stream) {
>         if (event.type === "content_block_start") {
>             const block = event.content_block;
>             if (block.type === "tool_use") {
>                 toolInputs.set(event.index, {
>                     id: block.id,
>                     name: block.name,
>                     partialJson: "",
>                     closed: false,
>                 });
>             }
>         } else if (event.type === "content_block_delta") {
>             if (event.delta.type === "input_json_delta") {
>                 const call = toolInputs.get(event.index);
>                 call.partialJson += event.delta.partial_json;
>                 // 此处可以更新只读预览，不要执行工具。
>             }
>         } else if (event.type === "content_block_stop") {
>             const call = toolInputs.get(event.index);
>             if (call) call.closed = true;
>         } else if (event.type === "message_delta") {
>             stopReason = event.delta.stop_reason;
>         } else if (event.type === "message_stop") {
>             messageStopped = true;
>         }
>     }
>
>     if (!messageStopped || stopReason !== "tool_use") {
>         throw new Error("工具参数不完整，请勿执行工具。");
>     }
>
>     for (const call of toolInputs.values()) {
>         if (!call.closed) throw new Error("工具参数块未结束，请勿执行工具。");
>         const args = JSON.parse(call.partialJson);
>         // 按 input_schema 校验 args 并检查业务权限后，再执行工具。
>         console.log(call.id, call.name, args);
>     }
> }
>
> main().catch((error) => {
>     console.error(error);
>     process.exitCode = 1;
> });
> ```

### 不用 SDK 直接读取 SSE

直接请求 `POST https://api.moonshot.cn/anthropic/v1/messages` 时，在请求头中携带 `Authorization: Bearer $MOONSHOT_API_KEY` 与 `anthropic-version: 2023-06-01`，即可按相同事件逻辑解析 SSE 响应流：

> [tab] python
>
> ```python expandable theme={null}
> import json
> import os
> import httpx
>
> request_data = {
>     "model": "kimi-k3.1-pro",
>     "max_tokens": 4096,
>     "messages": [{
>         "role": "user",
>         "content": "调用一次 write_file，filename 设为 streaming.txt，content 设为 160 个大写字母 A。不要输出普通文本。",
>     }],
>     "tools": [{
>         "name": "write_file",
>         "description": "写入文本文件。此示例仅演示参数接收，不实际执行工具。",
>         "input_schema": {
>             "type": "object",
>             "properties": {
>                 "filename": {"type": "string"},
>                 "content": {"type": "string"},
>             },
>             "required": ["filename", "content"],
>             "additionalProperties": False,
>         },
>     }],
>     "stream": True,
> }
> headers = {
>     "Authorization": f"Bearer {os.environ['MOONSHOT_API_KEY']}",
>     "anthropic-version": "2023-06-01",
> }
>
> tool_inputs = {}
> stop_reason = None
> message_stopped = False
>
> with httpx.stream(
>     "POST",
>     "https://api.moonshot.cn/anthropic/v1/messages",
>     headers=headers,
>     json=request_data,
>     timeout=120,
> ) as response:
>     response.raise_for_status()
>     for line in response.iter_lines():
>         if not line.startswith("data:"):
>             continue
>         event = json.loads(line[5:].lstrip())
>         event_type = event.get("type")
>
>         if event_type == "content_block_start":
>             block = event["content_block"]
>             if block["type"] == "tool_use":
>                 tool_inputs[event["index"]] = {
>                     "id": block["id"],
>                     "name": block["name"],
>                     "partial_json": "",
>                     "closed": False,
>                 }
>         elif event_type == "content_block_delta":
>             delta = event["delta"]
>             if delta["type"] == "input_json_delta":
>                 tool_inputs[event["index"]]["partial_json"] += delta["partial_json"]
>                 # 此处可以更新只读预览，不要执行工具。
>         elif event_type == "content_block_stop":
>             call = tool_inputs.get(event["index"])
>             if call is not None:
>                 call["closed"] = True
>         elif event_type == "message_delta":
>             stop_reason = event["delta"]["stop_reason"]
>         elif event_type == "message_stop":
>             message_stopped = True
>             break
>
> if not message_stopped or stop_reason != "tool_use":
>     raise RuntimeError("工具参数不完整，请勿执行工具。")
>
> for call in tool_inputs.values():
>     if not call["closed"]:
>         raise RuntimeError("工具参数块未结束，请勿执行工具。")
>     arguments = json.loads(call["partial_json"])
>     # 按 input_schema 校验 arguments 并检查业务权限后，再执行工具。
>     print(call["id"], call["name"], arguments)
> ```

> [tab] node.js
>
> ```js expandable theme={null}
> async function main() {
>     const requestData = {
>         model: "kimi-k3.1-pro",
>         max_tokens: 4096,
>         messages: [{
>             role: "user",
>             content: "调用一次 write_file，filename 设为 streaming.txt，content 设为 160 个大写字母 A。不要输出普通文本。",
>         }],
>         tools: [{
>             name: "write_file",
>             description: "写入文本文件。此示例仅演示参数接收，不实际执行工具。",
>             input_schema: {
>                 type: "object",
>                 properties: {
>                     filename: { type: "string" },
>                     content: { type: "string" },
>                 },
>                 required: ["filename", "content"],
>                 additionalProperties: false,
>             },
>         }],
>         stream: true,
>     };
>
>     const toolInputs = new Map();
>     let stopReason = null;
>     let messageStopped = false;
>
>     function handleEvent(event) {
>         if (event.type === "content_block_start") {
>             const block = event.content_block;
>             if (block.type === "tool_use") {
>                 toolInputs.set(event.index, {
>                     id: block.id,
>                     name: block.name,
>                     partialJson: "",
>                     closed: false,
>                 });
>             }
>         } else if (event.type === "content_block_delta") {
>             const delta = event.delta;
>             if (delta.type === "input_json_delta") {
>                 const call = toolInputs.get(event.index);
>                 call.partialJson += delta.partial_json;
>                 // 此处可以更新只读预览，不要执行工具。
>             }
>         } else if (event.type === "content_block_stop") {
>             const call = toolInputs.get(event.index);
>             if (call) call.closed = true;
>         } else if (event.type === "message_delta") {
>             stopReason = event.delta.stop_reason;
>         } else if (event.type === "message_stop") {
>             messageStopped = true;
>         }
>     }
>
>     function processFrame(frame) {
>         const data = frame
>             .split(/\r?\n/)
>             .filter((line) => line.startsWith("data:"))
>             .map((line) => line.slice(5).trimStart())
>             .join("\n");
>         if (data) handleEvent(JSON.parse(data));
>     }
>
>     const response = await fetch("https://api.moonshot.cn/anthropic/v1/messages", {
>         method: "POST",
>         headers: {
>             "Authorization": `Bearer ${process.env.MOONSHOT_API_KEY}`,
>             "Content-Type": "application/json",
>             "anthropic-version": "2023-06-01",
>         },
>         body: JSON.stringify(requestData),
>     });
>     if (!response.ok) throw new Error(await response.text());
>     if (!response.body) throw new Error("响应缺少 SSE 数据流。");
>
>     const decoder = new TextDecoder();
>     let buffer = "";
>     for await (const chunk of response.body) {
>         buffer += decoder.decode(chunk, { stream: true });
>         const frames = buffer.split(/\r?\n\r?\n/);
>         buffer = frames.pop() ?? "";
>         for (const frame of frames) processFrame(frame);
>     }
>     buffer += decoder.decode();
>     if (buffer.trim()) processFrame(buffer);
>
>     if (!messageStopped || stopReason !== "tool_use") {
>         throw new Error("工具参数不完整，请勿执行工具。");
>     }
>
>     for (const call of toolInputs.values()) {
>         if (!call.closed) throw new Error("工具参数块未结束，请勿执行工具。");
>         const args = JSON.parse(call.partialJson);
>         // 按 input_schema 校验 args 并检查业务权限后，再执行工具。
>         console.log(call.id, call.name, args);
>     }
> }
>
> main().catch((error) => {
>     console.error(error);
>     process.exitCode = 1;
> });
> ```

### 执行条件、异常处理与计费

工具仍由你的应用负责执行。在触发实际工具调用前，必须依次确认以下全部条件：

1. 已收到 `message_stop`，整条流式响应正常结束；
2. 最终 `stop_reason` 为 `tool_use`；
3. 对应的工具调用块已收到 `content_block_stop`；
4. 拼接后的字符串能解析为合法 JSON；
5. 参数已通过 `input_schema`、业务权限与安全校验。

即使选择在收到单个块的 `content_block_stop` 时先行做 JSON 解析，也必须等整条消息满足上述全部条件后再执行副作用操作——`content_block_stop` 仅代表当前内容块结束，不能单独作为工具执行依据。当出现 `stop_reason=max_tokens`、未收到 `message_stop` 或网络连接中断时，已收到的参数可能被截断，请停止执行工具，保留诊断信息后调大 `max_tokens` 或重试请求，切勿自动补全残缺 JSON。

> [!NOTE]
>
> 细粒度工具流式输出是 Messages API 的流式返回方式，不额外独立计费。模型输入、输出 Token 及上下文缓存按[所选模型的价格](../pricing/chat.md)计费，思考内容同样计入输出 Token。你的应用在本地或外部系统执行工具所产生的计算、存储、网络与第三方服务费用不属于 Kimi 模型推理费用。
