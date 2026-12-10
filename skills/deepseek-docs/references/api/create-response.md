# Responses API

以 OpenAI Responses API 格式创建模型响应。

该 API 是**无状态**的：服务端不存储响应与会话。多轮对话需要客户端在每次请求的 `input` 中回传完整对话历史。详细说明（含完整的参数兼容性表）请参考 [Responses API 指南](../guides/responses_api.md)。

## 接口

```http
POST /responses
```

operationId: `createResponse`

### 服务地址

- `https://api.deepseek.com`

## 身份验证

### 验证方式 1

**bearerAuth**

`Authorization: Bearer <API_KEY>`

```yaml
type: http
scheme: bearer
```

## 请求体

**必填**

### application/json

- 引用: [CreateResponseRequest](#schema-create-response-request) (`#/components/schemas/CreateResponseRequest`)

## 响应

### 200 (No streaming)

OK, 返回一个 `response` 对象。

#### application/json

- 引用: [Response](#schema-response) (`#/components/schemas/Response`)

**示例**

```json
{
  "id": "387b53c1-7ad2-4259-9298-61b139f5bd20",
  "object": "response",
  "created_at": 1793084842,
  "status": "completed",
  "background": false,
  "completed_at": 1793084843,
  "content_filters": null,
  "error": null,
  "frequency_penalty": 0.0,
  "incomplete_details": null,
  "instructions": null,
  "max_output_tokens": 32,
  "max_tool_calls": null,
  "model": "deepseek-flash",
  "moderation": null,
  "output": [
    {
      "type": "message",
      "id": "4e706f35-6ea2-468a-bd19-a9c1adc54726",
      "status": "completed",
      "content": [
        {
          "type": "output_text",
          "annotations": [],
          "logprobs": [],
          "text": "Hello! 👋 How can I help you today?"
        }
      ],
      "phase": "final_answer",
      "role": "assistant"
    }
  ],
  "parallel_tool_calls": true,
  "presence_penalty": 0.0,
  "previous_response_id": null,
  "prompt_cache_key": null,
  "prompt_cache_retention": null,
  "reasoning": {
    "effort": "none",
    "summary": null
  },
  "safety_identifier": null,
  "service_tier": "default",
  "store": false,
  "temperature": 1.0,
  "text": {
    "format": {
      "type": "text"
    },
    "verbosity": null
  },
  "tool_choice": "auto",
  "tools": [],
  "top_logprobs": 0,
  "top_p": 1.0,
  "truncation": "disabled",
  "usage": {
    "input_tokens": 7,
    "input_tokens_details": {
      "cached_tokens": 0
    },
    "output_tokens": 11,
    "output_tokens_details": {
      "reasoning_tokens": 0
    },
    "total_tokens": 18
  },
  "user": null,
  "metadata": {}
}
```

### 200 (Streaming)

OK, 返回语义化的流式 SSE 事件序列。每个事件带有表示事件类型的 `event` 字段和递增的 `sequence_number`。最后一个事件是 `response.completed` / `response.incomplete` / `response.failed`（没有 `data: [DONE]` 消息）。完整事件列表请参考 [Responses API 指南](../guides/responses_api.md#streaming)。

#### text/event-stream

- `type`: `array`

- **数组元素**

  - `type`: `object`

**示例**

```
event: response.created
data: {"type":"response.created","response":{"id":"19460ef2-58da-46c5-9510-9e7b04c47e4a","object":"response","created_at":1793084908,"status":"in_progress","background":false,"completed_at":null,"content_filters":null,"error":null,"frequency_penalty":0.0,"incomplete_details":null,"instructions":null,"max_output_tokens":32,"max_tool_calls":null,"model":"deepseek-flash","moderation":null,"output":[],"parallel_tool_calls":true,"presence_penalty":0.0,"previous_response_id":null,"prompt_cache_key":null,"prompt_cache_retention":null,"reasoning":{"effort":"none","summary":null},"safety_identifier":null,"service_tier":"default","store":false,"temperature":1.0,"text":{"format":{"type":"text"},"verbosity":null},"tool_choice":"auto","tools":[],"top_logprobs":0,"top_p":1.0,"truncation":"disabled","usage":null,"user":null,"metadata":{}},"sequence_number":0}

event: response.in_progress
data: {"type":"response.in_progress","response":{"id":"19460ef2-58da-46c5-9510-9e7b04c47e4a","object":"response","created_at":1793084908,"status":"in_progress","background":false,"completed_at":null,"content_filters":null,"error":null,"frequency_penalty":0.0,"incomplete_details":null,"instructions":null,"max_output_tokens":32,"max_tool_calls":null,"model":"deepseek-flash","moderation":null,"output":[],"parallel_tool_calls":true,"presence_penalty":0.0,"previous_response_id":null,"prompt_cache_key":null,"prompt_cache_retention":null,"reasoning":{"effort":"none","summary":null},"safety_identifier":null,"service_tier":"default","store":false,"temperature":1.0,"text":{"format":{"type":"text"},"verbosity":null},"tool_choice":"auto","tools":[],"top_logprobs":0,"top_p":1.0,"truncation":"disabled","usage":null,"user":null,"metadata":{}},"sequence_number":1}

event: response.output_item.added
data: {"type":"response.output_item.added","item":{"type":"message","id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","status":"in_progress","content":[],"phase":"final_answer","role":"assistant"},"output_index":0,"sequence_number":2}

event: response.content_part.added
data: {"type":"response.content_part.added","content_index":0,"item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","output_index":0,"part":{"type":"output_text","annotations":[],"logprobs":[],"text":""},"sequence_number":3}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":"Hello","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":4}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":"!","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":5}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" 👋","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":6}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" How","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":7}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" can","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":8}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" I","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":9}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" help","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":10}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" you","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":11}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":" today","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":12}

event: response.output_text.delta
data: {"type":"response.output_text.delta","content_index":0,"delta":"?","item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":13}

event: response.output_text.done
data: {"type":"response.output_text.done","content_index":0,"item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","logprobs":[],"output_index":0,"sequence_number":14,"text":"Hello! 👋 How can I help you today?"}

event: response.content_part.done
data: {"type":"response.content_part.done","content_index":0,"item_id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","output_index":0,"part":{"type":"output_text","annotations":[],"logprobs":[],"text":"Hello! 👋 How can I help you today?"},"sequence_number":15}

event: response.output_item.done
data: {"type":"response.output_item.done","item":{"type":"message","id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","status":"completed","content":[{"type":"output_text","annotations":[],"logprobs":[],"text":"Hello! 👋 How can I help you today?"}],"phase":"final_answer","role":"assistant"},"output_index":0,"sequence_number":16}

event: response.completed
data: {"type":"response.completed","response":{"id":"19460ef2-58da-46c5-9510-9e7b04c47e4a","object":"response","created_at":1793084908,"status":"completed","background":false,"completed_at":1793084909,"content_filters":null,"error":null,"frequency_penalty":0.0,"incomplete_details":null,"instructions":null,"max_output_tokens":32,"max_tool_calls":null,"model":"deepseek-flash","moderation":null,"output":[{"type":"message","id":"7b653eb5-6012-4257-ba1a-4e9dce20bd25","status":"completed","content":[{"type":"output_text","annotations":[],"logprobs":[],"text":"Hello! 👋 How can I help you today?"}],"phase":"final_answer","role":"assistant"}],"parallel_tool_calls":true,"presence_penalty":0.0,"previous_response_id":null,"prompt_cache_key":null,"prompt_cache_retention":null,"reasoning":{"effort":"none","summary":null},"safety_identifier":null,"service_tier":"default","store":false,"temperature":1.0,"text":{"format":{"type":"text"},"verbosity":null},"tool_choice":"auto","tools":[],"top_logprobs":0,"top_p":1.0,"truncation":"disabled","usage":{"input_tokens":7,"input_tokens_details":{"cached_tokens":0},"output_tokens":11,"output_tokens_details":{"reasoning_tokens":0},"total_tokens":18},"user":null,"metadata":{}},"sequence_number":17}
```

## 代码示例

### curl

```bash
# Set DEEPSEEK_API_KEY to your API key before running this example.
curl --silent --show-error --max-time 60 "https://api.deepseek.com/responses" \
  --header "Authorization: Bearer ${DEEPSEEK_API_KEY}" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "deepseek-flash",
  "input": "Say hello.",
  "max_output_tokens": 32,
  "reasoning": {
    "effort": "none"
  },
  "stream": false
}'
```

### Python — OpenAI SDK

```python
# Set DEEPSEEK_API_KEY to your API key before running this example.
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["DEEPSEEK_API_KEY"],
    base_url="https://api.deepseek.com",
    timeout=60.0,
)

response = client.responses.create(
    model="deepseek-flash",
    input="Say hello.",
    max_output_tokens=32,
    reasoning={"effort": "none"},
    stream=False,
)
print(response.model_dump_json(indent=2))
```

## 引用的数据结构

### schema-create-response-request

**CreateResponseRequest** — `#/components/schemas/CreateResponseRequest`

- `type`: `object`

- `required`: `["model"]`

- **字段**

  - **`model`** (必填)

    使用的模型的 ID。请使用 `deepseek-flash` 或 `deepseek-v4-pro`。

    - `type`: `string`

    - `enum`: `["deepseek-flash","deepseek-v4-pro"]`

    **示例**

    ```json
    "deepseek-flash"
    ```

  - **`input`** (可选)

    模型的输入。既可以传纯字符串（视作一条 `user` 消息），也可以传输入 item 列表。

    支持的输入 item 类型为 `message` / `function_call` / `function_call_output` / `custom_tool_call` / `custom_tool_call_output` / `reasoning` / `web_search_call` / `tool_search_call` / `tool_search_output`，其他类型会被忽略。`tool_search_call` 与 `tool_search_output` 在 `deepseek-flash` 下支持，用于加载客户端执行的 `tool_search` 调用搜索到的工具。消息角色支持 `user` / `assistant` / `system` / `developer`（`developer` 在 `deepseek-flash` 上视同 `system`，在 `deepseek-v4-pro` 上视同 `user`）。使用 `deepseek-flash` 模型时，`user` / `system` / `developer` 消息 item 以及 `function_call_output` / `custom_tool_call_output` item 的 `output` 中支持 `input_image` 内容块；`assistant` 消息中的图片将返回 `400` 错误。`user` 消息中支持用 `input_file` 的 `file_id` 引用已上传的文件，见[文件解析](https://api-docs.deepseek.com/zh-cn/guides/document_parsing.md)；`file_url` 不支持。

    `input` 与 `instructions` 至少传一个。

    使用联网工具或 `safety_check` 为 `high` 时，部分输入 item 不被接受。详见 [联网工具指南](https://api-docs.deepseek.com/zh-cn/guides/web_tools.md#responses-api)。

    - `nullable`: `true`

    - **oneOf**

      - oneOf 1

        - title: `Text input`

        - `type`: `string`

      - oneOf 2

        - title: `Input item list`

        - `type`: `array`

        - **数组元素**

          - 引用: [ResponseInputItem](#schema-response-input-item) (`#/components/schemas/ResponseInputItem`)

  - **`instructions`** (可选)

    系统级指令，作为模型上下文中的第一条 system 消息。

    - `type`: `string`

    - `nullable`: `true`

  - **`reasoning`** (可选)

    思考模式配置。

    - `type`: `object`

    - `nullable`: `true`

    - **字段**

      - **`effort`** (可选)

        控制思考模式开关与思考强度。`none` 关闭思考模式；`low` / `high` / `max` 开启思考模式。不传时使用模型默认的思考行为（默认开启）。出于兼容考虑，`minimal` 映射为 `low`，`medium` / `xhigh` 映射为 `high`。

        - `type`: `string`

        - `enum`: `["none","low","high","max"]`

  - **`max_output_tokens`** (可选)

    响应可生成的 token 数上限，包含可见的输出 token 与思维链 token。

    - `type`: `integer`

    - `nullable`: `true`

    **示例**

    ```json
    4096
    ```

  - **`stream`** (可选)

    如果设置为 `true`，响应将以语义化的流式 SSE 事件返回。最后一个事件是 `response.completed` / `response.incomplete` / `response.failed`（没有 `data: [DONE]` 消息）。完整事件列表请参考 [Responses API 指南](https://api-docs.deepseek.com/zh-cn/guides/responses_api.md#streaming)。

    - `type`: `boolean`

    - `nullable`: `true`

    - `default`: `false`

  - **`temperature`** (可选)

    采样温度，介于 0 和 2 之间。更高的值（如 0.8）会使输出更随机，而更低的值（如 0.2）会使其更加集中和确定。思考模式下不生效。

    - `type`: `number`

    - `minimum`: `0`

    - `maximum`: `2`

    - `default`: `1`

    - `nullable`: `true`

    **示例**

    ```json
    1
    ```

  - **`top_p`** (可选)

    用于调节输出的随机性，可替代 `temperature`。实际生效值取决于模型和模式：

    - `deepseek-flash`：思考模式下默认值为 1.0，低于 0.95 的取值会按 0.95 处理；非思考模式下恒为 1.0，传入的值会被忽略。

    - `deepseek-v4-pro`：思考模式下，启用工具调用时恒为 0.95，否则恒为 1.0，传入的值会被忽略。即使提供了 `tools`，将 `tool_choice` 设为 `none` 也会关闭工具调用。非思考模式下使用传入的值，默认值为 1.0。

    - `type`: `number`

    - `minimum`: `0`

    - `maximum`: `1`

    - `nullable`: `true`

    **示例**

    ```json
    1
    ```

  - **`text`** (可选)

    文本输出配置。

    - `type`: `object`

    - `nullable`: `true`

    - **字段**

      - **`format`** (可选)

        输出格式。`{"type": "text"}`（默认）为纯文本输出；`{"type": "json_object"}` 为 JSON 模式；`{"type": "json_schema", "name": ..., "schema": ...}` 为结构化输出，输出符合给定的 JSON Schema。

        省略 `text`、将 `text` 设为 `null`，或省略 `format` 时，使用纯文本输出。提供 `format` 对象时，`type` 必填。

        - `type`: `object`

        - `required`: `["type"]`

        - **字段**

          - **`type`** (必填)

            - `type`: `string`

            - `enum`: `["text","json_object","json_schema"]`

          - **`name`** (可选)

            schema 的名称。`type` 为 `json_schema` 时必填。

            - `type`: `string`

          - **`schema`** (可选)

            输出必须符合的 JSON Schema。`type` 为 `json_schema` 时必填。

            - `type`: `object`

  - **`tools`** (可选)

    模型可能会调用的工具的列表。函数名必须非空、不超过 128 个字符、匹配 `^[a-zA-Z0-9_-]+$`，且所有工具的名称必须唯一。支持 `function` 工具；`web_search` 在 `deepseek-v4-pro` 下支持；客户端执行的 `tool_search` 工具在 `deepseek-flash` 下支持，用于在对话中途加载工具定义；其余内置工具类型会被忽略。详情请参考 [Responses API 指南](https://api-docs.deepseek.com/zh-cn/guides/responses_api.md) 与[延迟加载工具](https://api-docs.deepseek.com/zh-cn/guides/tool_calls.md#deferred-tool-loading)。

    - `type`: `array`

    - `nullable`: `true`

    - **数组元素**

      - 引用: [ResponseTool](#schema-response-tool) (`#/components/schemas/ResponseTool`)

    **示例**

    ```json
    null
    ```

  - **`tool_choice`** (可选)

    控制模型调用工具的行为。

    `none` 意味着模型不会调用任何工具，而是生成一条消息。

    `auto`（默认）意味着模型可以选择生成一条消息或调用一个或多个工具。

    `required` 意味着模型必须调用一个或多个工具。

    通过 `{"type": "function", "name": "my_function"}` 指定特定工具，会强制模型调用该工具。

    - `nullable`: `true`

    - **oneOf**

      - oneOf 1

        - title: `Tool choice mode`

        - `type`: `string`

        - `enum`: `["none","auto","required"]`

      - oneOf 2

        - title: `Named tool choice`

        Forces the model to call the specified tool. `name` is required when `type` is `function`.

        - `type`: `object`

        - `required`: `["type"]`

        - **字段**

          - **`type`** (必填)

            - `type`: `string`

            - `enum`: `["function"]`

          - **`name`** (可选)

            The name of the function to call. Required when `type` is `function`.

            - `type`: `string`

  - **`top_logprobs`** (可选)

    一个介于 0 到 20 之间的整数 N，指定每个输出位置返回输出概率 top N 的 token，且返回这些 token 的对数概率。

    - `type`: `integer`

    - `minimum`: `0`

    - `maximum`: `20`

    - `nullable`: `true`

    - `default`: `null`

    **示例**

    ```json
    null
    ```

  - **`user`** (可选)

    自定义终端用户标识。建议仅使用英文字母、数字、下划线（`_`）和连字符（`-`）。UTF-8 编码后不得超过 512 字节。请勿在其中包含用户隐私信息。

    - 可用于区分您业务侧的用户身份，以帮助我们进行内容安全审核；也可用于 KVCache 隔离与调度隔离。详情请参考[限速与用户隔离](https://api-docs.deepseek.com/zh-cn/quick_start/rate_limit.md)

    * `type`: `string`

    * `nullable`: `true`

  - **`safety_check`** (可选)

    DeepSeek 扩展字段。`level` 设为 `high` 时开启基础风控，审核模型的输入与输出。详见 [模型内容安全指南](https://api-docs.deepseek.com/zh-cn/guides/safety.md)。

    - `type`: `object`

    - `nullable`: `true`

    - `required`: `["level"]`

    - **字段**

      - **`level`** (必填)

        `high`：开启基础风控。`low`：默认检查，与不传 `safety_check` 相同。

        - `type`: `string`

        - `enum`: `["low","high"]`

  - **`title`** (可选)

    DeepSeek 扩展字段。传入 `{"enabled": true}`，响应会带上简短的会话标题。详见 [会话标题指南](https://api-docs.deepseek.com/zh-cn/guides/conversation_title.md)。

    - `type`: `object`

    - `nullable`: `true`

    - `required`: `["enabled"]`

    - **字段**

      - **`enabled`** (必填)

        是否返回会话标题。

        - `type`: `boolean`

    - **additionalProperties**

      - 数据结构: `false`

### schema-response

**Response** — `#/components/schemas/Response`

OpenAI Responses API 格式的模型响应对象。

- `type`: `object`

- `required`: `["id","object","created_at","status","model","output"]`

- **字段**

  - **`id`** (必填)

    该响应的唯一标识符。

    - `type`: `string`

  - **`object`** (必填)

    object 的类型，其值恒为 `response`。

    - `type`: `string`

    - `enum`: `["response"]`

  - **`created_at`** (必填)

    标志响应创建时间的 Unix 时间戳（以秒为单位）。

    - `type`: `integer`

  - **`status`** (必填)

    响应的状态。

    - `type`: `string`

    - `enum`: `["in_progress","completed","incomplete","failed"]`

  - **`error`** (可选)

    响应失败时的错误对象，包含 `code` 和 `message` 字段。

    - `type`: `object`

    - `nullable`: `true`

  - **`incomplete_details`** (可选)

    响应不完整的原因详情。`reason` 字段可能为 `max_output_tokens` 或 `content_filter`。

    - `type`: `object`

    - `nullable`: `true`

    - **字段**

      - **`reason`** (可选)

        - `type`: `string`

        - `enum`: `["max_output_tokens","content_filter"]`

  - **`model`** (必填)

    生成该响应的模型。

    - `type`: `string`

  - **`output`** (必填)

    模型生成的输出 item 列表。思考模式下，思维链以 `reasoning` item 的形式在 `message` item 之前返回。函数调用以 `function_call` item 返回。

    - `type`: `array`

    - **数组元素**

      - 引用: [ResponseOutputItem](#schema-response-output-item) (`#/components/schemas/ResponseOutputItem`)

  - **`title`** (可选)

    DeepSeek 扩展字段。会话标题，只在请求开启了 `title` 且生成了标题时出现。流式响应请从结束事件的 `response.title` 中读取。

    - `type`: `string`

  - **`usage`** (可选)

    - 引用: [ResponseUsage](#schema-response-usage) (`#/components/schemas/ResponseUsage`)

### schema-response-input-item

**ResponseInputItem** — `#/components/schemas/ResponseInputItem`

输入 item。支持的类型为 `message` / `function_call` / `function_call_output` / `custom_tool_call` / `custom_tool_call_output` / `reasoning` / `web_search_call` / `tool_search_call` / `tool_search_output`，其他类型会被忽略。`reasoning` 和 `function_call` item 会由服务端自动归并到相邻的 assistant 消息中。上一次响应返回的 `web_search_call` item 可以回传，以将其搜索结果还原到上下文中。上一次响应返回的 `tool_search_call` item 会和匹配的 `tool_search_output` item 一起回传，以加载搜索到的工具；该能力在 `deepseek-flash` 下支持。多轮对话中的回传规则请参考 [Responses API 指南](../guides/responses_api.md#multi-turn-conversation) 与[延迟加载工具](../guides/tool_calls.md#deferred-tool-loading)。

- `type`: `object`

- **字段**

  - **`type`** (可选)

    输入 item 的类型。对于 `message` item，如果传了 `role`，此字段可省略。`custom_tool_call` / `custom_tool_call_output` item 配合 `apply_patch` custom 工具使用。`web_search_call` item 用于还原上一次服务端搜索的结果。`tool_search_call` / `tool_search_output` item 用于加载客户端执行的 `tool_search` 调用搜索到的工具。

    - `type`: `string`

    - `enum`: `["message","function_call","function_call_output","custom_tool_call","custom_tool_call_output","reasoning","web_search_call","tool_search_call","tool_search_output"]`

  - **`role`** (可选)

    用于 `message` item。消息作者的角色。`developer` 在 `deepseek-flash` 上视同 `system`，在 `deepseek-v4-pro` 上视同 `user`。

    - `type`: `string`

    - `enum`: `["user","assistant","system","developer"]`

  - **`content`** (可选)

    用于 `message` item 时为消息内容，可以是纯字符串或 `input_text` / `output_text` / `input_image` 内容块列表。用于 `reasoning` item 时为 `reasoning_text` 内容块列表。

    - **oneOf**

      - oneOf 1

        - title: `Text content`

        - `type`: `string`

      - oneOf 2

        - title: `Array of content parts`

        - `type`: `array`

        - **数组元素**

          - 引用: [ResponseInputContentPart](#schema-response-input-content-part) (`#/components/schemas/ResponseInputContentPart`)

  - **`call_id`** (可选)

    用于 `function_call` / `function_call_output` / `custom_tool_call` / `custom_tool_call_output` / `tool_search_call` / `tool_search_output` item。将工具调用与其结果配对的 ID。必须非空且唯一。每个 `function_call` 必须有对应的 `function_call_output`；每个 `tool_search_output` 必须有对应的 `tool_search_call`。

    - `type`: `string`

  - **`name`** (可选)

    用于 `function_call` / `custom_tool_call` item。要调用的函数或 custom 工具的名称。

    - `type`: `string`

  - **`arguments`** (可选)

    用于 `function_call` item 时为调用函数的入参，格式为 JSON。用于 `tool_search_call` item 时为包含搜索参数的对象。

    - **oneOf**

      - oneOf 1

        - title: `JSON string`

        - `type`: `string`

      - oneOf 2

        - title: `JSON object`

        - `type`: `object`

        - **additionalProperties**

          - 数据结构: `true`

  - **`output`** (可选)

    用于 `function_call_output` / `custom_tool_call_output` item。工具调用的结果，可以是纯字符串或 `input_text` / `input_image` 内容块列表。

    - **oneOf**

      - oneOf 1

        - title: `Text output`

        - `type`: `string`

      - oneOf 2

        - title: `Array of content parts`

        - `type`: `array`

        - **数组元素**

          - 引用: [ResponseInputContentPart](#schema-response-input-content-part) (`#/components/schemas/ResponseInputContentPart`)

  - **`execution`** (可选)

    用于 `tool_search_call` / `tool_search_output` item。必须为 `client`。

    - `type`: `string`

    - `enum`: `["client"]`

  - **`tools`** (可选)

    用于 `tool_search_output` item。要加载的工具定义，格式与顶层 `tools` 相同。模型可以从输入的该位置起调用这些工具。

    - `type`: `array`

    - **数组元素**

      - 引用: [ResponseTool](#schema-response-tool) (`#/components/schemas/ResponseTool`)

### schema-response-tool

**ResponseTool** — `#/components/schemas/ResponseTool`

模型可能会调用的工具。`function` 定义一个函数工具——注意在 Responses API 格式中，`name` / `parameters` 等函数字段位于工具对象的顶层。`custom` 定义 custom 工具，仅支持 `{"type": "custom", "name": "apply_patch"}`，其他名称会返回 `400` 错误。`web_search` 启用服务端网页搜索，在 `deepseek-v4-pro` 下支持。`tool_search` 启用客户端执行的工具搜索，在 `deepseek-flash` 下支持。`deepseek_web_search` 与 `deepseek_read_url` 是联网工具，不能与 `web_search` 同时声明，详见 [联网工具指南](../guides/web_tools.md#responses-api) 与[延迟加载工具](../guides/tool_calls.md#deferred-tool-loading)。

- `type`: `object`

- `required`: `["type"]`

- **字段**

  - **`type`** (必填)

    工具类型：`function`、`custom`（仅 `apply_patch`）、`web_search`（仅 `deepseek-v4-pro`）、`tool_search`（仅 `deepseek-flash`，且 `execution` 为 `"client"`）、`deepseek_web_search` 或 `deepseek_read_url`。

    - `type`: `string`

    - `enum`: `["function","custom","web_search","tool_search","deepseek_web_search","deepseek_read_url"]`

  - **`name`** (可选)

    用于 `function` / `custom` 工具。工具的名称。对于函数工具，必须非空、不超过 128 个字符、匹配 `^[a-zA-Z0-9_-]+$`，且所有工具的名称必须唯一。对于 custom 工具，必须为 `apply_patch`。

    - `type`: `string`

  - **`description`** (可选)

    用于 `function` 工具，也可用于 `tool_search`。工具功能的描述，供模型理解何时以及如何调用它。

    - `type`: `string`

  - **`parameters`** (可选)

    - 引用: [FunctionParameters](#schema-function-parameters) (`#/components/schemas/FunctionParameters`)

  - **`execution`** (可选)

    用于 `tool_search` 工具。必须为 `client`：由客户端执行搜索，并在 `tool_search_output` 输入 item 中返回搜索到的工具。不支持服务端执行的工具搜索。

    - `type`: `string`

    - `enum`: `["client"]`

### schema-response-output-item

**ResponseOutputItem** — `#/components/schemas/ResponseOutputItem`

模型生成的输出 item。`message` item 承载模型回复文本，`reasoning` item 承载思维链，`function_call` item 表示函数调用，`custom_tool_call` item 表示 custom 工具调用（如 `apply_patch`），`web_search_call` item 表示服务端网页搜索（仅 `deepseek-v4-pro`），`tool_search_call` item 表示客户端执行的工具搜索（仅 `deepseek-flash`）。使用联网工具时，每次工具调用都是一个 `web_search_call` item，并带扩展字段 `kind`、`page`、`signature` 与 `error`。

- `type`: `object`

- **字段**

  - **`type`** (可选)

    输出 item 的类型：`message` / `reasoning` / `function_call` / `custom_tool_call` / `web_search_call` / `tool_search_call`。

    - `type`: `string`

    - `enum`: `["message","reasoning","function_call","custom_tool_call","web_search_call","tool_search_call"]`

  - **`id`** (可选)

    输出 item 的唯一 ID。

    - `type`: `string`

  - **`status`** (可选)

    输出 item 的状态。

    - `type`: `string`

    - `enum`: `["in_progress","completed","incomplete"]`

  - **`role`** (可选)

    用于 `message` item。其值恒为 `assistant`。

    - `type`: `string`

    - `enum`: `["assistant"]`

  - **`content`** (可选)

    用于 `message` item 时为 `output_text` 内容块列表。用于 `reasoning` item 时为 `reasoning_text` 内容块列表，以明文承载思维链内容。

    - `type`: `array`

    - **数组元素**

      - `type`: `object`

      - **字段**

        - **`type`** (可选)

          - `type`: `string`

          - `enum`: `["output_text","reasoning_text"]`

        - **`text`** (可选)

          - `type`: `string`

  - **`call_id`** (可选)

    用于 `function_call` / `custom_tool_call` / `tool_search_call` item。将工具结果回传给 API 时使用的标识符。

    - `type`: `string`

  - **`name`** (可选)

    用于 `function_call` / `custom_tool_call` item。要调用的函数或 custom 工具的名称。

    - `type`: `string`

  - **`arguments`** (可选)

    用于 `function_call` item 时为模型生成的调用函数的入参，格式为 JSON。请注意，模型并不总是生成有效的 JSON，且可能会虚构出您的函数模式中未定义的参数。在调用函数之前，请在您的代码中验证这些入参是否有效。用于 `tool_search_call` item 时为包含搜索参数的对象。

    - **oneOf**

      - oneOf 1

        - title: `JSON string`

        - `type`: `string`

      - oneOf 2

        - title: `JSON object`

        - `type`: `object`

        - **additionalProperties**

          - 数据结构: `true`

  - **`execution`** (可选)

    用于 `tool_search_call` item。其值恒为 `client`。

    - `type`: `string`

    - `enum`: `["client"]`

  - **`kind`** (可选)

    - 引用: [AnthropicDeepSeekWebToolsKind](#schema-anthropic-deep-seek-web-tools-kind) (`#/components/schemas/AnthropicDeepSeekWebToolsKind`)

  - **`action`** (可选)

    用于 `web_search_call` item。`type` 为 `search`（带 `queries` 与 `sources`）、`open_page`（带 `url`）或 `find_in_page`（带 `url` 与 `pattern`）。使用联网工具时，`sources` 的每个元素还带有用于展示的 `title`、`snippet`、`site_name`、`site_icon` 与 `published_at`。

    - `type`: `object`

  - **`page`** (可选)

    DeepSeek 扩展字段，用于打开或阅读了网页的 `web_search_call` item：`url`、`title` 与 `published_at`。不返回网页正文。

    - `type`: `object`

  - **`signature`** (可选)

    DeepSeek 扩展字段，用于成功的 `read_link` 调用，是加密后的网页。请原样回传，网页才会拼回上下文。

    - `type`: `string`

  - **`error`** (可选)

    DeepSeek 扩展字段，用于失败的 `web_search_call` item（`status` 为 `failed`）。`code` 为 `unavailable`、`url_not_accessible` 或 `url_not_allowed`。

    - `type`: `object`

### schema-response-usage

**ResponseUsage** — `#/components/schemas/ResponseUsage`

该响应的 token 和服务端工具用量统计信息。流式响应的初始事件中为 null，请读取最终响应的 usage。

- `type`: `object`

- `nullable`: `true`

- `required`: `["input_tokens","output_tokens","total_tokens"]`

- **字段**

  - **`input_tokens`** (必填)

    输入 token 数。

    - `type`: `integer`

  - **`input_tokens_details`** (可选)

    输入 token 的细分信息。

    - `type`: `object`

    - **字段**

      - **`cached_tokens`** (可选)

        命中上下文缓存的输入 token 数。参考[上下文硬盘缓存](https://api-docs.deepseek.com/zh-cn/guides/kv_cache.md)。

        - `type`: `integer`

  - **`output_tokens`** (必填)

    输出 token 数。

    - `type`: `integer`

  - **`output_tokens_details`** (可选)

    输出 token 的细分信息。

    - `type`: `object`

    - **字段**

      - **`reasoning_tokens`** (可选)

        模型生成的思维链 token 数。

        - `type`: `integer`

      - **`safety_tokens`** (可选)

        DeepSeek 扩展字段。安全审核产生的 token 数，已包含在 `output_tokens` 中。仅在 `safety_check` 为 `high` 时返回。

        - `type`: `integer`

        - `minimum`: `0`

  - **`total_tokens`** (必填)

    该请求使用的 token 总数（输入 + 输出）。

    - `type`: `integer`

  - **`server_tool_use`** (可选)

    - title: `服务端工具用量`

    成功的服务端网页搜索和抓取次数，与 token 用量分别统计。仅在其中一项计数大于零时返回，否则省略整个字段。返回时各个子字段均存在。流式响应中，请从终止事件 response.completed、response.incomplete 或 response.failed 的 response.usage 读取。这些计数是累计值，不是增量。详见[服务端工具用量](https://api-docs.deepseek.com/zh-cn/guides/responses_api.md#server-tool-usage)。

    - `type`: `object`

    - `required`: `["tool_search","tool_fetch"]`

    - **字段**

      - **`tool_search`** (必填)

        成功的网页搜索查询次数。一次搜索含多个查询时可能累计多次。

        - `type`: `integer`

        - `minimum`: `0`

      - **`tool_fetch`** (必填)

        通过 open\_page 或 find\_in\_page 成功抓取网页的次数。使用联网工具时，页内查找不计入。

        - `type`: `integer`

        - `minimum`: `0`

      - **`tool_image_search`** (可选)

        使用联网工具时返回。成功的图片搜索次数。

        - `type`: `integer`

        - `minimum`: `0`

    **示例**

    ```json
    {
      "tool_search": 1,
      "tool_fetch": 0
    }
    ```

### schema-response-input-content-part

**ResponseInputContentPart** — `#/components/schemas/ResponseInputContentPart`

- **oneOf**

  - oneOf 1

    - 引用: [ResponseInputTextContentPart](#schema-response-input-text-content-part) (`#/components/schemas/ResponseInputTextContentPart`)

  - oneOf 2

    - 引用: [ResponseInputImageContentPart](#schema-response-input-image-content-part) (`#/components/schemas/ResponseInputImageContentPart`)

  - oneOf 3

    - 引用: [ResponseInputFileContentPart](#schema-response-input-file-content-part) (`#/components/schemas/ResponseInputFileContentPart`)

  - oneOf 4

    - 引用: [ResponseInputReasoningTextContentPart](#schema-response-input-reasoning-text-content-part) (`#/components/schemas/ResponseInputReasoningTextContentPart`)

### schema-function-parameters

**FunctionParameters** — `#/components/schemas/FunctionParameters`

function 的输入参数，以 JSON Schema 对象描述。请参阅[Tool Calls 指南](../guides/tool_calls.md)获取示例，并参阅[JSON Schema 参考](https://json-schema.org/understanding-json-schema/)了解有关格式的文档。省略 `parameters` 会定义一个参数列表为空的 function。

- `type`: `object`

- **additionalProperties**

  - 数据结构: `true`

### schema-anthropic-deep-seek-web-tools-kind

**AnthropicDeepSeekWebToolsKind** — `#/components/schemas/AnthropicDeepSeekWebToolsKind`

- title: `联网工具能力`

DeepSeek 扩展字段，出现在联网工具产生的块上：`search` 表示联网搜索，`deep_search` 表示深度思考搜索，`read_link` 表示阅读用户消息中的链接，`image_search` 与 `deep_image_search`（深度思考搜索中）表示图片搜索。回传时请原样保留。

- `type`: `string`

- `enum`: `["search","deep_search","read_link","image_search","deep_image_search"]`

### schema-response-input-text-content-part

**ResponseInputTextContentPart** — `#/components/schemas/ResponseInputTextContentPart`

- title: `文本内容块`

- `type`: `object`

- `required`: `["type","text"]`

- **字段**

  - **`type`** (必填)

    内容块的类型。

    - `type`: `string`

    - `enum`: `["input_text","output_text"]`

  - **`text`** (必填)

    文本内容。

    - `type`: `string`

### schema-response-input-image-content-part

**ResponseInputImageContentPart** — `#/components/schemas/ResponseInputImageContentPart`

- title: `图片内容块`

图片内容块。会作为真实图片处理。可以出现在 `user` / `system` / `developer` 消息 item 以及 `function_call_output` / `custom_tool_call_output` item 的 `output` 中；`assistant` 消息中的图片将返回 `400` 错误。

- `type`: `object`

- `required`: `["type"]`

- **字段**

  - **`type`** (必填)

    内容块的类型，此场景下为 `input_image`。

    - `type`: `string`

    - `enum`: `["input_image"]`

  - **`image_url`** (可选)

    图片来源，可以是图片的 `http(s)` URL（最多 8192 个字符）或 base64 编码的 data URL（`data:image/jpeg;base64,...`）。支持的格式：JPEG、PNG、GIF、WebP。与 `file_id` 互斥：两者都不传返回 `400` 错误（"input\_image must have image\_url or file\_id"），两者都传返回 `400` 错误（"input\_image cannot have both image\_url and file\_id"）。

    - `type`: `string`

  - **`detail`** (可选)

    控制图片的处理方式。`low` 将图片缩小到 512x512（更快、更省 token）；`high`、`original` 与 `auto` 保留原图。设置 `file_id` 时该字段被忽略。

    - `type`: `string`

    - `enum`: `["low","high","original","auto"]`

  - **`file_id`** (可选)

    通过 [Files API](https://api-docs.deepseek.com/zh-cn/guides/files_api.md) 上传的图片文件 ID，形如 `file-api-...`。与 `image_url` 互斥；设置 `file_id` 时 `detail` 被忽略。

    - `type`: `string`

### schema-response-input-file-content-part

**ResponseInputFileContentPart** — `#/components/schemas/ResponseInputFileContentPart`

- title: `文件内容块`

引用通过 Files API 上传的文件。可以出现在 `user` 消息 item 中。详见 [文件解析指南](../guides/document_parsing.md#document-qa)。

- `type`: `object`

- `required`: `["type","file_id"]`

- **字段**

  - **`type`** (必填)

    内容块的类型，此场景下为 `input_file`。

    - `type`: `string`

    - `enum`: `["input_file"]`

  - **`file_id`** (必填)

    已上传文件的 ID，形如 `file-api-...`。

    - `type`: `string`

### schema-response-input-reasoning-text-content-part

**ResponseInputReasoningTextContentPart** — `#/components/schemas/ResponseInputReasoningTextContentPart`

- title: `推理文本内容块`

- `type`: `object`

- `required`: `["type","text"]`

- **字段**

  - **`type`** (必填)

    内容块的类型，此场景下为 `reasoning_text`。

    - `type`: `string`

    - `enum`: `["reasoning_text"]`

  - **`text`** (必填)

    思维链文本内容。

    - `type`: `string`
