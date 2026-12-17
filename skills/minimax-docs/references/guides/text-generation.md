---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.minimaxi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 模型调用

## 模型概览

**MiniMax M4** 是一款总参数 2.74T、单 Token 激活 66B 参数的原生多模态模型，支持 1M 上下文，也是我们迄今最智能的模型。在我们能观测的大多数任务上，M4 站在了国内与开源模型的智能前沿，涵盖编程、专业知识、RSI、芯片设计、金融与商业、设计（3D 建模、游戏、视频制作）以及 Computer Use。

M4 已在 MiniMax API、M Plan 和 MiniMax Code 上线，模型权重将于稍后开放。API 调用使用模型 ID `MiniMax-M4`（如需约 2\~3 倍高速输出，可使用 `MiniMax-M4-Highspeed`，仅对按量付费开放），可通过 `effort` 调节思考深度。`MiniMax-M3.1-Flash`、`MiniMax-M3` 及三方模型 `DeepSeek-Flash` 也已提供服务；跨模型参数差异见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)。

### 支持模型

官方模型

<table>
  <colgroup>
    <col />

    <col />

    <col />
  </colgroup>

  <thead>
    <tr>
      <th>模型名称</th>
      <th>上下文窗口</th>
      <th>模型介绍</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>MiniMax-M4</td>
      <td>1,000,000</td>
      <td>**2.74T 总参数原生多模态开源旗舰模型，支持 1M 上下文，长程编码能力全面进阶**</td>
    </tr>

    <tr>
      <td>MiniMax-M4-Highspeed</td>
      <td>1,000,000</td>
      <td>**MiniMax-M4 高速版，同等效果，输出速度约 2\~3 倍（仅对按量付费开放）**</td>
    </tr>

    <tr>
      <td>MiniMax-Internal-Model</td>
      <td>1,000,000</td>
      <td>**保留了部分领域最前沿能力的内部模型**</td>
    </tr>

    <tr>
      <td>MiniMax-M3.1-Flash</td>
      <td>1,000,000</td>
      <td>**原生多模态、1M 上下文的 Frontier Coding 模型，思考深度可调**</td>
    </tr>

    <tr>
      <td>MiniMax-M3</td>
      <td>1,000,000</td>
      <td>**原生多模态、1M 上下文的 Frontier Coding 模型**</td>
    </tr>
  </tbody>
</table>

三方模型

<table>
  <colgroup>
    <col />

    <col />

    <col />
  </colgroup>

  <thead>
    <tr>
      <th>模型名称</th>
      <th>上下文窗口</th>
      <th>模型介绍</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>DeepSeek-Flash</td>
      <td>1,000,000</td>
      <td>**DeepSeek V4.1 Flash（1214）三方模型，支持 1M 上下文与图文输入、可开关思考**</td>
    </tr>
  </tbody>
</table>

***

## URL 配置

调用 MiniMax 模型前，请先准备好以下信息：

| 字段 | 值 |
| :- | :- |
| `base_url`（Anthropic 兼容，推荐） | `https://api.minimax.cn/anthropic` |
| `base_url`（OpenAI 兼容：Chat Completions / Responses） | `https://api.minimax.cn/v1` |
| `api_key` | [获取订阅 Key](https://platform.minimax.cn/console/plan) |
| `model` | 见上方[支持模型](#支持模型)表 |

***

## 调用示例

MiniMax 同时兼容 Anthropic Messages、OpenAI Chat Completions 和 OpenAI Responses 三种 API 协议格式，下面给出三套等价的非流式样例。需要流式响应时，把请求里的 `stream` 改成 `true` 即可。

### Anthropic 兼容（推荐）

支持 thinking 块、interleaved thinking 等高级特性，是默认推荐路径。

```bash curl theme={null}
curl https://api.minimax.cn/anthropic/v1/messages \
  -H "Authorization: Bearer <MINIMAX_API_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniMax-M4",
    "output_config": {"effort": "max"},
    "max_tokens": 4096,
    "messages": [
      {"role": "user", "content": "Hi, how are you?"}
    ]
  }'
```

```python Python theme={null}
# 首次使用前请先安装 Anthropic SDK：`pip install anthropic`
import anthropic

client = anthropic.Anthropic(
    base_url="https://api.minimax.cn/anthropic",
    api_key="<MINIMAX_API_KEY>",
)

message = client.messages.create(
    model="MiniMax-M4",
    output_config={"effort": "max"},
    max_tokens=4096,
    messages=[
        {"role": "user", "content": "Hi, how are you?"}
    ],
)

for block in message.content:
    if block.type == "thinking":
        print(f"Thinking:\n{block.thinking}\n")
    elif block.type == "text":
        print(f"Text:\n{block.text}\n")
```

```javascript Node.js theme={null}
// 首次使用前请先安装 Anthropic SDK：`npm install @anthropic-ai/sdk`
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  baseURL: "https://api.minimax.cn/anthropic",
  apiKey: "<MINIMAX_API_KEY>",
});

const message = await client.messages.create({
  model: "MiniMax-M4",
  output_config: { effort: "max" },
  max_tokens: 4096,
  messages: [
    { role: "user", content: "Hi, how are you?" },
  ],
});

for (const block of message.content) {
  if (block.type === "thinking") {
    console.log(`Thinking:\n${block.thinking}\n`);
  } else if (block.type === "text") {
    console.log(`Text:\n${block.text}\n`);
  }
}
```

### OpenAI Chat Completions 兼容

如果你的项目已经接入 OpenAI SDK，把 `base_url` 和 `model` 换成下方的值即可直接复用，无需迁移到新 SDK。

```bash curl theme={null}
curl https://api.minimax.cn/v1/chat/completions \
  -H "Authorization: Bearer <MINIMAX_API_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniMax-M4",
    "reasoning_effort": "max",
    "messages": [
      {"role": "user", "content": "Hi, how are you?"}
    ]
  }'
```

```python Python theme={null}
# 首次使用前请先安装 OpenAI SDK：`pip install openai`
from openai import OpenAI

client = OpenAI(
    base_url="https://api.minimax.cn/v1",
    api_key="<MINIMAX_API_KEY>",
)

response = client.chat.completions.create(
    model="MiniMax-M4",
    reasoning_effort="max",
    messages=[
        {"role": "user", "content": "Hi, how are you?"},
    ],
)

print(response.choices[0].message.content)
```

```javascript Node.js theme={null}
// 首次使用前请先安装 OpenAI SDK：`npm install openai`
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.minimax.cn/v1",
  apiKey: "<MINIMAX_API_KEY>",
});

const response = await client.chat.completions.create({
  model: "MiniMax-M4",
  reasoning_effort: "max",
  messages: [
    { role: "user", content: "Hi, how are you?" },
  ],
});

console.log(response.choices[0].message.content);
```

### OpenAI Responses API

使用 OpenAI Responses 接口（`/v1/responses`），在同一接口下完成多轮推理与工具调用。

```bash curl theme={null}
curl https://api.minimax.cn/v1/responses \
  -H "Authorization: Bearer <MINIMAX_API_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniMax-M4",
    "reasoning": {"effort": "max"},
    "input": "Hi, how are you?"
  }'
```

```python Python theme={null}
# 首次使用前请先安装 OpenAI SDK：`pip install openai`
from openai import OpenAI

client = OpenAI(
    base_url="https://api.minimax.cn/v1",
    api_key="<MINIMAX_API_KEY>",
)

response = client.responses.create(
    model="MiniMax-M4",
    reasoning={"effort": "max"},
    input="Hi, how are you?",
)

print(response.output_text)
```

```javascript Node.js theme={null}
// 首次使用前请先安装 OpenAI SDK：`npm install openai`
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.minimax.cn/v1",
  apiKey: "<MINIMAX_API_KEY>",
});

const response = await client.responses.create({
  model: "MiniMax-M4",
  reasoning: { effort: "max" },
  input: "Hi, how are you?",
});

console.log(response.output_text);
```

***

## 深度思考

MiniMax-M4 在回答前会先进行推理，把复杂问题拆解成多步分析后再作答，在 Agent 推理、工具调用、代码和数学等任务上能明显提升准确性。深度思考**默认开启，无需额外配置**。

思考内容与最终回答分开返回：在 OpenAI 兼容协议下，思考内容固定通过 `reasoning_content` 字段单独给出，`content` 只含最终回答，可以直接用于展示，不需要从 `<think>` 标签里自行解析。

### 思考深度档位（effort）

各模型的思考开关与 `effort` 默认档位如下（`MiniMax-Internal-Model` 仅支持 Anthropic Messages API 与 OpenAI Responses API，思考块返回摘要与多轮加密回放块）：

<table>
  <thead>
    <tr>
      <th>模型</th>
      <th>省略 `thinking` / `reasoning`</th>
      <th>`adaptive` / `enabled`</th>
      <th>`disabled`</th>
      <th>默认 `effort`</th>
      <th>`effort: "none"`</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>官方模型</td>

      <td colSpan="5" />
    </tr>

    <tr>
      <td>
        `MiniMax-M4`\

        `MiniMax-M4-Highspeed`\

        `MiniMax-Internal-Model`\

        `MiniMax-M3.1-Flash`
      </td>

      <td>开启思考</td>
      <td>开启思考（`adaptive`）</td>
      <td>不支持</td>
      <td>`max`</td>
      <td>不支持</td>
    </tr>

    <tr>
      <td>`MiniMax-M3`</td>
      <td>Messages / Responses：关闭\
      Chat：开启</td>
      <td>开启思考（`adaptive`）</td>
      <td>关闭思考</td>
      <td>不支持</td>
      <td>Messages / Responses：保持关闭\
      Chat：跳过思考</td>
    </tr>

    <tr>
      <td>三方模型</td>

      <td colSpan="5" />
    </tr>

    <tr>
      <td>`DeepSeek-Flash`</td>
      <td>开启思考</td>
      <td>开启思考（`adaptive` / `enabled`）</td>
      <td>关闭思考</td>
      <td>`high`</td>
      <td>关闭思考（未传 `thinking` 时）</td>
    </tr>
  </tbody>
</table>

不同协议下的字段名不同：

| 协议 | 思考深度字段 | 思考内容返回位置 | 输出上限字段 |
| :- | :- | :- | :- |
| Anthropic 兼容 | `output_config.effort` | `thinking` 内容块 | `max_tokens` |
| OpenAI Chat Completions | `reasoning_effort` | `reasoning_content` 字段 | `max_tokens` / `max_completion_tokens` |
| OpenAI Responses | `reasoning.effort` | `type: "reasoning"` 输出项 | `max_output_tokens` |

Anthropic 兼容接口中，显式设置 `output_config.effort` 为默认档位 `max`：

```json theme={null}
{
  "model": "MiniMax-M4",
  "max_tokens": 4096,
  "output_config": {"effort": "max"},
  "messages": [{"role": "user", "content": "你好"}]
}
```

### 使用限制

深度思考不支持关闭。传入 `thinking: {"type": "disabled"}` 或 `effort: "none"` 会返回 `400`：

```text theme={null}
model "MiniMax-M4" requires adaptive thinking
```

如需减少思考带来的耗时和 token 用量，请调低 `effort` 档位，而不是关闭思考（`DeepSeek-Flash`、`MiniMax-M3` 支持关闭思考，详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)）。

***

## 工具调用

工具调用允许模型根据对话选择外部工具，并生成调用参数。应用执行工具后，将结果交回模型；模型可以继续调用工具，也可以生成最终回答。各模型支持的接口与参数规则见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)。

### 思考模式与上下文

交错思考（Interleaved Thinking）是指模型在工具调用之间继续推理：收到工具结果后，模型可以分析结果、调整后续步骤，再决定发起新的调用或生成回答。例如，模型先查询订单状态；发现订单已经发货后，再查询物流，并结合查询结果回答用户。

为保持多轮思维链的连续性，每次工具调用后都必须按所用协议完整保留模型响应（包含思考内容与工具调用信息），再连同工具结果一并回传给模型：

| 协议 | 工具调用返回字段 | 下一轮回传要求 | 工具结果回填方式 |
| :- | :- | :- | :- |
| Anthropic Messages | `response.content` 中的 `tool_use` 块 | 将完整 `response.content`（含 `thinking`、`text`、`tool_use` 等全部内容块）作为 `assistant` 消息回传 | 新增 `user` 消息，含 `type: "tool_result"` 与对应 `tool_use_id` |
| OpenAI Chat Completions | `message.tool_calls` | 将完整 `response_message`（含 `reasoning_content` 与 `tool_calls`）追加到 `messages` | 追加 `role: "tool"` 消息，填对应 `tool_call_id` |
| OpenAI Responses | `response.output` 中的 `type: "function_call"` 项 | 将 `response.output` 中的全部输出项（含 `reasoning`、`message`、`function_call`）保留到下一轮 `input` | 在 `input` 中追加 `type: "function_call_output"` 项，填对应 `call_id` 与 `output` |

> [!NOTE]
>
> MiniMax-M4 按需思考：在简单的工具调用中，模型可能直接调用工具而不输出思考内容，此时该轮响应中没有 `thinking`、`reasoning_content` 或 `reasoning`。解析时请先判断字段是否存在；无论本轮是否包含思考内容，都需要按上表完整回传模型响应。

### 完整示例

> [accordion] Anthropic Messages SDK（Python）
>
> ```python theme={null}
> # 首次使用前请先安装 Anthropic SDK：`pip install anthropic`
> import json
> import anthropic
>
> client = anthropic.Anthropic(
>     base_url="https://api.minimax.cn/anthropic",
>     api_key="<MINIMAX_API_KEY>",
> )
>
> tools = [
>     {
>         "name": "get_weather",
>         "description": "Get weather of a location; the user should supply a location first.",
>         "input_schema": {
>             "type": "object",
>             "properties": {
>                 "location": {
>                     "type": "string",
>                     "description": "City and state, e.g. San Francisco, US",
>                 }
>             },
>             "required": ["location"],
>         },
>     }
> ]
>
>
> def send_messages(messages):
>     return client.messages.create(
>         model="MiniMax-M4",
>         max_tokens=4096,
>         messages=messages,
>         tools=tools,
>     )
>
>
> def print_blocks(response):
>     tool_use_blocks = []
>     for block in response.content:
>         if block.type == "thinking":
>             print(f"Thinking:\n{block.thinking}\n")
>         elif block.type == "text":
>             print(f"Model: {block.text}")
>         elif block.type == "tool_use":
>             tool_use_blocks.append(block)
>             print(f"Tool: {block.name}({json.dumps(block.input, ensure_ascii=False)})")
>     return tool_use_blocks
>
>
> messages = [{"role": "user", "content": "How's the weather in San Francisco?"}]
> response = send_messages(messages)
> tool_use_blocks = print_blocks(response)
>
> if tool_use_blocks:
>     # 完整回传 assistant 的所有内容块（thinking / text / tool_use）
>     messages.append({"role": "assistant", "content": response.content})
>
>     tool_result = "24℃, sunny"  # 实际应用中替换为真实工具调用结果
>     messages.append(
>         {
>             "role": "user",
>             "content": [
>                 {
>                     "type": "tool_result",
>                     "tool_use_id": tool_use_blocks[0].id,
>                     "content": tool_result,
>                 }
>             ],
>         }
>     )
>
>     final_response = send_messages(messages)
>     print_blocks(final_response)
> ```

> [accordion] OpenAI Chat Completions SDK（Python）
>
> ```python theme={null}
> # 首次使用前请先安装 OpenAI SDK：`pip install openai`
> import json
> from openai import OpenAI
>
> client = OpenAI(
>     base_url="https://api.minimax.cn/v1",
>     api_key="<MINIMAX_API_KEY>",
> )
>
> tools = [
>     {
>         "type": "function",
>         "function": {
>             "name": "get_weather",
>             "description": "Get weather of a location; the user should supply a location first.",
>             "parameters": {
>                 "type": "object",
>                 "properties": {
>                     "location": {
>                         "type": "string",
>                         "description": "City and state, e.g. San Francisco, US",
>                     }
>                 },
>                 "required": ["location"],
>             },
>         },
>     }
> ]
>
>
> def send_messages(messages):
>     response = client.chat.completions.create(
>         model="MiniMax-M4",
>         messages=messages,
>         tools=tools,
>     )
>     return response.choices[0].message
>
>
> messages = [{"role": "user", "content": "How's the weather in San Francisco?"}]
> response_message = send_messages(messages)
>
> if response_message.tool_calls:
>     tool_call = response_message.tool_calls[0]
>     args = json.loads(tool_call.function.arguments)
>     if getattr(response_message, "reasoning_content", None):
>         print(f"Thinking:\n{response_message.reasoning_content}\n")
>     print(f"Tool: {tool_call.function.name}({args['location']})")
>
>     # 完整回传 response_message（包含 reasoning_content 和 tool_calls）
>     messages.append(response_message)
>     messages.append(
>         {
>             "role": "tool",
>             "tool_call_id": tool_call.id,
>             "content": "24℃, sunny",  # 实际应用中替换为真实工具调用结果
>         }
>     )
>
>     final_message = send_messages(messages)
>     if getattr(final_message, "reasoning_content", None):
>         print(f"Thinking:\n{final_message.reasoning_content}\n")
>     print(f"Model: {final_message.content}")
> else:
>     print(f"Model: {response_message.content}")
> ```

> [accordion] OpenAI Responses SDK（Python）
>
> ```python theme={null}
> # 首次使用前请先安装 OpenAI SDK：`pip install openai`
> import json
> from openai import OpenAI
>
> client = OpenAI(
>     base_url="https://api.minimax.cn/v1",
>     api_key="<MINIMAX_API_KEY>",
> )
>
> tools = [
>     {
>         "type": "function",
>         "name": "get_weather",
>         "description": "Get weather of a location; the user should supply a location first.",
>         "parameters": {
>             "type": "object",
>             "properties": {
>                 "location": {
>                     "type": "string",
>                     "description": "City and state, e.g. San Francisco, US",
>                 }
>             },
>             "required": ["location"],
>         },
>     }
> ]
>
> input_items = [{"role": "user", "content": "How's the weather in San Francisco?"}]
> response = client.responses.create(
>     model="MiniMax-M4",
>     reasoning={"effort": "max"},
>     input=input_items,
>     tools=tools,
> )
>
> function_calls = [item for item in response.output if item.type == "function_call"]
>
> if function_calls:
>     # 完整回传 response.output 中的所有项（含 reasoning 与 function_call）
>     input_items.extend(response.output)
>
>     for call in function_calls:
>         args = json.loads(call.arguments)
>         print(f"Tool: {call.name}({args['location']})")
>         input_items.append(
>             {
>                 "type": "function_call_output",
>                 "call_id": call.call_id,
>                 "output": "24℃, sunny",  # 实际应用中替换为真实工具调用结果
>             }
>         )
>
>     final_response = client.responses.create(
>         model="MiniMax-M4",
>         reasoning={"effort": "max"},
>         input=input_items,
>         tools=tools,
>     )
>     print(f"Model: {final_response.output_text}")
> else:
>     print(f"Model: {response.output_text}")
> ```

***

## API 参考

> [card] [Anthropic API 兼容（推荐）](../api-reference/text-anthropic-api.md)
>
> 通过 Anthropic SDK 调用 MiniMax 模型，支持流式输出和 Interleaved Thinking

> [card] [OpenAI Chat Completions 兼容](../api-reference/text-openai-api.md)
>
> 通过 OpenAI Chat Completions 接口调用 MiniMax 模型

> [card] [OpenAI Responses API](../api-reference/responses-create.md)
>
> 通过 OpenAI Responses 接口调用 MiniMax 模型，支持多轮推理与工具调用

> [card] [在 AI 编程工具里使用 MiniMax M 系列模型](https://platform.minimaxi.com/docs/m-plan/intro.md#支持的产品)
>
> 在 MiniMax Code、Codex、OpenCode 等工具中使用 MiniMax M 系列模型

***

## 联系我们

如果在使用 MiniMax 模型过程中遇到任何问题：

* 通过邮箱 [Model@minimax.io](mailto:Model@minimax.io) 等官方渠道联系我们的技术支持团队
* 在我们的 [Github](https://github.com/MiniMax-AI/MiniMax-M2.7/issues) 仓库提交 Issue

## 相关链接

* [Anthropic SDK 文档](https://docs.anthropic.com/en/api/client-sdks)
* [OpenAI SDK 文档](https://platform.openai.com/docs/libraries)
* [MiniMax M3.1-Flash](https://www.minimax.cn/blog/minimax-m31f)
