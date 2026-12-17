---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 流式消息

流式消息（Streaming）允许在模型生成响应时实时获取内容，而不需要等待完整响应生成完毕。这种方式可以显著改善用户体验，特别是在生成长文本内容时，用户可以立即看到输出开始出现。

## 功能特性

流式消息采用增量生成机制，在生成过程中将内容分块实时传输，而非等待完整响应生成后一次性返回。

### 核心参数说明

* **`stream=True`**: 启用流式输出，必须设置为 `True`
* **`model`**: 支持流式输出的模型
* **`stream_options.chunk_include_usage`**: 是否逐个数据块返回累计用量，默认 `false`，仅在 `stream: true` 时生效。设为 `true` 后返回截至当前数据块的累计 `usage`；设为 `false` 或不传时，仅在最后一个数据块中返回 `usage`。

### 响应格式说明

流式响应采用服务器发送事件（Server-Sent Events, SSE）格式，每个事件包含：

* `choices[0].delta.content`: 增量文本内容
* `choices[0].delta.reasoning_content`: 增量思考内容
* `choices[0].finish_reason`: 完成原因（仅在最后一个chunk中出现）
* `usage`: Token 用量统计。默认仅在最后一个数据块中返回；开启 `stream_options.chunk_include_usage` 后，支持该能力的调用会逐块返回累计用量。

## 请求中断与计费

对于按 Token 计费的对话补全请求，客户端主动取消或断开连接后，输入 Token 正常计费（缓存命中部分按对应规则计算），输出按本次请求已生成的 Token 用量计费。中断时可能无法收到最终响应或完整 `usage`，未收到 `usage` 不代表本次请求不计费。详见 [请求中断计费说明](../../faq/fee-issues.md#request-interruption-billing)。

## 在生成过程中获取累计用量

需要在流式输出过程中记录 Token 用量时，设置 `stream_options.chunk_include_usage: true`：

```bash theme={null}
curl --location 'https://open.bigmodel.cn/api/paas/v4/chat/completions' \
  --header "Authorization: Bearer ${ZHIPU_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data '{
    "model": "glm-5.4",
    "messages": [{"role": "user", "content": "你好"}],
    "stream": true,
    "stream_options": {
      "chunk_include_usage": true
    }
  }'
```

以下节选展示同一次请求的前两个数据块和最后一个数据块，中间的内容已省略：

```text theme={null}
data: {"id":"2026101511124951e1254d36324fc5","created":1792033969,"object":"chat.completion.chunk","model":"glm-5.4","choices":[{"index":0,"delta":{"role":"assistant","reasoning_content":"收到"}}],"usage":{"prompt_tokens":13,"completion_tokens":1,"total_tokens":14,"prompt_tokens_details":{"cached_tokens":0},"completion_tokens_details":{"reasoning_tokens":1}}}

data: {"id":"2026101511124951e1254d36324fc5","created":1792033969,"object":"chat.completion.chunk","model":"glm-5.4","choices":[{"index":0,"delta":{"role":"assistant","reasoning_content":"用户的"}}],"usage":{"prompt_tokens":13,"completion_tokens":2,"total_tokens":15,"prompt_tokens_details":{"cached_tokens":0},"completion_tokens_details":{"reasoning_tokens":2}}}

data: {"id":"2026101511124951e1254d36324fc5","created":1792033969,"object":"chat.completion.chunk","model":"glm-5.4","choices":[{"index":0,"finish_reason":"stop","delta":{"role":"assistant","content":""}}],"usage":{"prompt_tokens":13,"completion_tokens":248,"total_tokens":261,"prompt_tokens_details":{"cached_tokens":0},"completion_tokens_details":{"reasoning_tokens":198}}}

data: [DONE]
```

* **累计值不能相加。** 上例中，第二个数据块的输出用量为 2 个 Token，其中已包含第一个数据块的 1 个 Token。
* **分别处理内容与用量。** `usage` 可能与正文、思考内容或工具调用一起返回，也可能出现在没有新增内容的数据块中。请先读取 `usage`，不要因数据块没有正文而跳过用量统计。
* **正常结束时取最终值。** 本例的最终用量为输入 13、输出 248、合计 261 个 Token，不应将各数据块的累计值再次求和。
* **中断时保留最近值用于核对。** 中断前最后收到的 `usage` 是阶段性统计，不保证等于最终结算用量；如有差异，请结合平台账单核对。
* **参数不改变计费规则。** 该开关只控制是否向客户端返回逐块 `usage`。逐块用量依赖所调用模型的支持情况；未返回时不要将缺失值当作零用量，正常结束后读取最终 `usage`。

## 代码示例

> [tab] cURL
>
> ```bash theme={null}
> curl --location 'https://open.bigmodel.cn/api/paas/v4/chat/completions' \
> --header "Authorization: Bearer ${ZHIPU_API_KEY}" \
> --header 'Content-Type: application/json' \
> --data '{
>     "model": "glm-5.2",
>     "messages": [
>         {
>             "role": "user",
>             "content": "写一首关于春天的诗"
>         }
>     ],
>     "stream": true
> }'
> ```

> [tab] Python
>
> **安装 SDK**
>
> ```bash theme={null}
> # 安装最新版本
> pip install zai-sdk
>
> # 或指定版本
> pip install zai-sdk==0.2.3
> ```
>
> **验证安装**
>
> ```python theme={null}
> import zai
> print(zai.__version__)
> ```
>
> **完整示例**
>
> ```python theme={null}
> from zai import ZhipuAiClient
>
> # 初始化客户端
> client = ZhipuAiClient(api_key='YOUR_API_KEY')
>
> # 创建流式消息请求
> response = client.chat.completions.create(
>     model="glm-5.2",
>     messages=[
>         {"role": "user", "content": "写一首关于春天的诗"}
>     ],
>     stream=True  # 启用流式输出
> )
>
> # 处理流式响应
> full_content = ""
> latest_usage = None
> for chunk in response:
>     # usage 是累计值；先记录，再判断是否有内容
>     if getattr(chunk, "usage", None) is not None:
>         latest_usage = chunk.usage
>
>     if not chunk.choices:
>         continue
>
>     delta = chunk.choices[0].delta
>
>     # 处理增量内容
>     if hasattr(delta, 'content') and delta.content:
>         full_content += delta.content
>         print(delta.content, end="", flush=True)
>
>     # 检查是否完成
>     if chunk.choices[0].finish_reason:
>         print(f"\n\n完成原因: {chunk.choices[0].finish_reason}")
>
> if latest_usage is not None:
>     print(f"令牌使用: 输入 {latest_usage.prompt_tokens}, 输出 {latest_usage.completion_tokens}")
> print(f"\n\n完整内容:\n{full_content}")
> ```

### 响应示例

流式响应的格式如下：

```
data: {"id":"1","created":1677652288,"model":"glm-5.2","choices":[{"index":0,"delta":{"content":"春"},"finish_reason":null}]}

data: {"id":"1","created":1677652288,"model":"glm-5.2","choices":[{"index":0,"delta":{"content":"天"},"finish_reason":null}]}

data: {"id":"1","created":1677652288,"model":"glm-5.2","choices":[{"index":0,"delta":{"content":"来"},"finish_reason":null}]}

...

data: {"id":"1","created":1677652288,"model":"glm-5.2","choices":[{"index":0,"finish_reason":"stop","delta":{"role":"assistant","content":""}}],"usage":{"prompt_tokens":8,"completion_tokens":262,"total_tokens":270,"prompt_tokens_details":{"cached_tokens":0}}}

data: [DONE]
```

## 应用场景

> [card] 聊天应用
>
> * 实时对话体验
> * 逐字显示回复
> * 减少等待时间

> [card] 内容生成
>
> * 文章写作助手
> * 代码生成工具
> * 创意内容创作

> [card] 教育应用
>
> * 在线答疑系统
> * 学习辅导工具
> * 知识问答平台

> [card] 客服系统
>
> * 智能客服机器人
> * 实时问题解答
> * 用户支持系统


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
