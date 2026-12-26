# 结构化输出(beta)

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/structured-output-beta.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/structured-output-beta —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

当需要模型像程序一样输出标准格式（主要指 JSON 格式）而不是自然语言时，可开启结构化输出能力，以支持标准化处理或展示。
通过配置 **response_format** 对象，指定模型输出 JSON 格式，还可以通过定义 JSON 结构，限定模型输出字段信息。
相较于通过提示词控制模型输出 JSON 格式，使用结构化输出能力有以下优势：
* 输出可靠：输出结构始终符合预期数据类型，包括字段层级、名称、类型、顺序等，避免必要字段缺失或枚举值幻觉等。
* 使用简单：通过 API 字段定义输出格式，提示词更加简单，无需在提示词中反复强调或使用强烈措辞。

> **说明**
>
> 该能力尚在 beta 阶段，受资源与平台负载影响，服务可用性可能随访问情况产生波动，请谨慎在生产环境使用。

<span id="3aae5325"></span>
# 支持的模型

请参见 [结构化输出能力(beta)](https://ark.volcengine.com/docs/model-list#structured-output)。

<span id="bbefb0e1"></span>
# API 文档

* [Chat API](https://ark.volcengine.com/docs/chat-api)：结构化输出 API 参数说明。本文示例基于 Chat API 展开介绍。
* [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)：新版模型调用 API，使用示例请参见 [结构化输出(beta)](https://ark.volcengine.com/docs/responses-api-structured-output)。
* [Messages API](https://ark.volcengine.com/docs/messages-api)：结构化输出 API 参数说明，使用示例请参见 [创建 Message](https://ark.volcengine.com/docs/messages-api)。

<span id="87d19412"></span>
# 快速开始

<span id="7b9d4fd7"></span>
## json_schema 模式

这段代码展示了如何利用 Chat API 实现遵循 schema 字段定义的 JSON 结构化输出。

> 利用 Responses API 实现遵循 schema 字段定义的 JSON 结构化输出的示例，请参见 [json_schema 模式](https://ark.volcengine.com/docs/responses-api-structured-output#f4619f55)。

**选项：Curl**

```Bash
curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "model": "doubao-seed-2-2-turbo-261215",
  "messages": [
    {
      "role": "system",
      "content": "你是一位数学辅导老师。"
    },
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "使用中文解题: 8x + 9 = 32 and x + y = 1"
        }
      ]
    }
  ],
  "response_format": {
    "type": "json_schema",
    "json_schema": {
      "name": "math_reasoning",
      "schema": {
        "type": "object",
        "properties": {
          "steps": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "explanation": {
                  "type": "string"
                },
                "output": {
                  "type": "string"
                }
              },
              "required": [
                "explanation",
                "output"
              ],
              "additionalProperties": false
            }
          },
          "final_answer": {
            "type": "string"
          }
        },
        "required": [
          "steps",
          "final_answer"
        ],
        "additionalProperties": false
      },
      "strict": true
    }
  },
  "thinking": {
    "type": "disabled"
  }
  }'
```

  可以通过 **thinking** 字段控制模型是否启用深度思考能力。

  * `"disabled"`：不使用深度思考能力。

  * `"enabled"`：强制使用深度思考能力。

**选项：Python**

```Python
import os

from arkruntime import Ark
from pydantic import BaseModel  # 用于定义响应解析模型

# 初始化方舟SDK客户端
client = Ark(
    # 从环境变量获取方舟API Key（需提前设置环境变量）
    api_key=os.environ.get("ARK_API_KEY"),
    base_url="https://ark.cn-beijing.volces.com/api/v3"
)

# 定义分步解析模型（对应业务场景的结构化响应）
class Step(BaseModel):
    explanation: str  # 步骤说明
    output: str       # 步骤计算结果

# 定义最终响应模型（包含分步过程和最终答案）
class MathResponse(BaseModel):
    steps: list[Step]       # 解题步骤列表
    final_answer: str       # 最终答案

# 调用方舟模型生成响应（自动解析为指定模型）
completion = client.beta.chat.completions.parse(
    model="doubao-seed-2-2-turbo-261215",  # 具体模型需替换为实际可用模型
    messages=[
        {"role": "system", "content": "你是一位数学辅导老师，需详细展示解题步骤"},
        {"role": "user", "content": "用中文解方程组：8x + 9 = 32 和 x + y = 1"}
    ],
    response_format=MathResponse,  # 指定响应解析模型
    extra_body={
         "thinking": {
             "type": "disabled" # 不使用深度思考能力
             # "type": "enabled" # 使用深度思考能力
         }
     }
)

# 提取解析后的结构化响应
resp = completion.choices[0].message.parsed

# 打印格式化的JSON结果
print(resp.model_dump_json(indent=2))
```

**选项：Go**

```Go
package main

import (
    "context"
    "encoding/json"
    "fmt"
    "os"

    "github.com/volcengine/ark-runtime-go/arkruntime"
    "github.com/volcengine/ark-runtime-go/arkruntime/model/chat"
)

type Step struct {
    Explanation string `json:"explanation" jsonschema_description:"Step description"`
    Output      string `json:"output" jsonschema_description:"Step result"`
}

type MathResponse struct {
    Steps       []Step `json:"steps" jsonschema_description:"Solution steps"`
    FinalAnswer string `json:"final_answer" jsonschema_description:"Final answer"`
}

func mathResponseSchema() []byte {
    return []byte(`{
        "type": "object",
        "properties": {
            "steps": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "explanation": {"type": "string"},
                        "output": {"type": "string"}
                    },
                    "required": ["explanation", "output"],
                    "additionalProperties": false
                }
            },
            "final_answer": {"type": "string"}
        },
        "required": ["steps", "final_answer"],
        "additionalProperties": false
    }`)
}

func main() {
    client := arkruntime.NewClientWithApiKey(
        os.Getenv("ARK_API_KEY"),
        arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"),
    )
    response, err := client.CreateChatCompletion(
        context.Background(),
        &chat.ChatCompletionRequest{
            Model: "doubao-seed-2-2-turbo-261215",
            Messages: []chat.ChatCompletionRequestMessage{
                systemMessage("你是一位数学辅导老师，需详细展示解题步骤"),
                userMessage("用中文解方程组：8x + 9 = 32 和 x + y = 1"),
            },
            ResponseFormat: chat.NewOptChatCompletionResponseFormat(
                chat.ChatCompletionResponseFormat{
                    Type: chat.NewOptResponseFormatType(chat.ResponseFormatTypeJSONSchema),
                    JSONSchema: chat.NewOptChatCompletionResponseFormatJsonSchema(
                        chat.ChatCompletionResponseFormatJsonSchema{
                            Name:        "math_response",
                            Description: chat.NewOptString("数学题解答的结构化响应"),
                            Schema: mathResponseSchema(),
                            Strict: chat.NewOptBool(true),
                        },
                    ),
                },
            ),
            Thinking: chat.NewOptThinking(chat.Thinking{
                Type: chat.NewOptThinkingMode(chat.ThinkingModeEnabled),
            }),
        },
    )
    if err != nil {
        fmt.Printf("structured output chat error: %v\n", err)
        return
    }

    var result MathResponse
    if err := json.Unmarshal([]byte(response.Choices[0].Message.Content), &result); err != nil {
        panic(err)
    }
    pretty, _ := json.MarshalIndent(result, "", "  ")
    fmt.Println(string(pretty))
}

func systemMessage(content string) chat.ChatCompletionRequestMessage {
    return chat.ChatCompletionRequestMessage{
        OneOf: chat.NewChatCompletionRequestSystemMessageChatCompletionRequestMessageSum(
            chat.ChatCompletionRequestSystemMessage{
                Role:    chat.ChatCompletionRequestSystemMessageRoleSystem,
                Content: chat.NewStringChatCompletionMessageContent(content),
            },
        ),
    }
}

func userMessage(content string) chat.ChatCompletionRequestMessage {
    return chat.ChatCompletionRequestMessage{
        OneOf: chat.NewChatCompletionRequestUserMessageChatCompletionRequestMessageSum(
            chat.ChatCompletionRequestUserMessage{
                Role:    chat.ChatCompletionRequestUserMessageRoleUser,
                Content: chat.NewOptNilChatCompletionMessageContent(chat.NewStringChatCompletionMessageContent(content)),
            },
        ),
    }
}
```

**选项：Java**

```Java
package com.example;

import com.volcengine.ark.runtime.models.chat.*;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class ChatCompletionsStructuredOutputsExamplev4 {
    static String apiKey = System.getenv("ARK_API_KEY");
    static ArkService service = ArkService.builder()
            .connectionPool(new ConnectionPool(5, 1, TimeUnit.SECONDS))
            .baseUrl("https://ark.cn-beijing.volces.com/api/v3")
            .dispatcher(new Dispatcher())
            .apiKey(apiKey)
            .build();

    public static void main(String[] args) throws JsonProcessingException {
        ObjectMapper mapper = new ObjectMapper();

        // 构造消息列表（包含 system 和 user 角色）
        List<ChatCompletionRequestMessage> messages = new ArrayList<>();
        messages.add(ChatCompletionRequestSystemMessage.builder()
                .role(ChatCompletionRequestMessageType.SYSTEM)
                .content(ChatCompletionMessageContent.ofString("你是一位数学辅导老师，需详细展示解题步骤"))
                .build());
        messages.add(ChatCompletionRequestUserMessage.builder()
                .role(ChatCompletionRequestMessageType.USER)
                .content(ChatCompletionMessageContent.ofString("用中文解方程组：8x + 9 = 32 和 x + y = 1"))
                .build());

        // Build the JSON Schema with Java collections.
        java.util.Map<String, Object> stepProperties = new java.util.HashMap<>();
        stepProperties.put("explanation", java.util.Collections.singletonMap("type", "string"));
        stepProperties.put("output", java.util.Collections.singletonMap("type", "string"));
        java.util.Map<String, Object> stepSchema = new java.util.HashMap<>();
        stepSchema.put("type", "object");
        stepSchema.put("properties", stepProperties);
        java.util.Map<String, Object> properties = new java.util.HashMap<>();
        java.util.Map<String, Object> stepsSchema = new java.util.HashMap<>();
        stepsSchema.put("type", "array");
        stepsSchema.put("items", stepSchema);
        properties.put("steps", stepsSchema);
        properties.put("finalAnswer", java.util.Collections.singletonMap("type", "string"));
        java.util.Map<String, Object> schema = new java.util.HashMap<>();
        schema.put("type", "object");
        schema.put("properties", properties);

        ChatCompletionResponseFormat responseFormat = ChatCompletionResponseFormat.builder()
                .type(ResponseFormatType.JSON_SCHEMA)
                .jsonSchema(ChatCompletionResponseFormatJsonSchema.builder()
                        .name("math_response")
                        .description("Structured response for math problem solutions")
                        .schema(schema)
                        .strict(true)
                        .build())
                .build();

        // 构造请求（包含 thinking 配置）
        ChatCompletionRequest request = ChatCompletionRequest.builder()
                .model("doubao-seed-2-2-turbo-261215") // 替换为实际使用模型
                .messages(messages)
                .responseFormat(responseFormat)
                .thinking(Thinking.builder().type(ThinkingMode.DISABLED).build()) // 关闭模型深度思考能力
                .build();

        // 调用 API 并解析响应
        ChatCompletionResponse response = service.createChatCompletion(request);
        if (!response.getChoices().isEmpty()) {
            String content = String.valueOf(response.getChoices().get(0).getMessage().getContent());
            JsonNode jsonNode = mapper.readTree(content);
            // 打印格式化结果
            System.out.println(mapper.writerWithDefaultPrettyPrinter().writeValueAsString(jsonNode));
        }

        service.shutdownExecutor();
    }
}
```

**选项：OpenAI SDK**

```Python
from openai import OpenAI
import os
from pydantic import BaseModel

client = OpenAI(
    # 从环境变量中获取方舟 API Key
    api_key=os.environ.get("ARK_API_KEY"),
    base_url = "https://ark.cn-beijing.volces.com/api/v3"
)

class Step(BaseModel):
    explanation: str
    output: str
class MathResponse(BaseModel):
    steps: list[Step]
    final_answer: str

completion = client.beta.chat.completions.parse(
    model = "doubao-seed-2-2-turbo-261215",  # 替换为您需要使用的模型
    messages = [
        {"role": "system", "content": "你是一位数学辅导老师。"},
        {"role": "user", "content": "使用中文解题: 8x + 9 = 32 and x + y = 1"},
    ],
    response_format=MathResponse,
    extra_body={
         "thinking": {
             "type": "disabled" # 不使用深度思考能力
             # "type": "enabled" # 使用深度思考能力
         }
     }
)
resp = completion.choices[0].message.parsed
# 打印 JSON 格式结果
print(resp.model_dump_json(indent=2))
```

返回预览

```JSON
{
  "steps": [
    {
      "explanation": "解第一个方程8x + 9 = 32，先将等式两边同时减去9，得到8x = 32 - 9",
      "output": "8x = 23"
    },
    {
      "explanation": "然后等式两边同时除以8，求出x的值",
      "output": "x = 23/8"
    },
    {
      "explanation": "将x = 23/8代入第二个方程x + y = 1，求解y，即y = 1 - x",
      "output": "y = 1 - 23/8"
    },
    {
      "explanation": "计算1 - 23/8，通分后得到(8 - 23)/8",
      "output": "y = -15/8"
    }
  ],
  "final_answer": "x = 23/8，y = -15/8"
}
```

<span id="47db26a6"></span>
## json_object 模式

使用 Chat API 时，需要在输入信息中包含字符串 JSON，并配置`"response_format":{"type": "json_object"}`。

> 利用 Responses API 实现 JSON Object 结构化输出的示例，请参见 [json_object 模式](https://ark.volcengine.com/docs/responses-api-structured-output#607e37db)。

**选项：Curl**

```Bash
curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "model": "doubao-seed-2-2-turbo-261215",
  "messages": [
    {"role": "user", "content": "常见的十字花科植物有哪些？json输出"}
  ],
  "thinking": {
    "type": "disabled"
  },
  "response_format":{
    "type": "json_object"
  }
  }'
```

  可以通过 **thinking** 字段控制模型是否启用深度思考能力。

  * `"disabled"`：不使用深度思考能力。

  * `"enabled"`：强制使用深度思考能力。

**选项：Python**

```Python
import os
# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    # Get API Key: https://ark.volcengine.com/region:cn-beijing/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

completion = client.chat.completions.create(
    # Replace with Model ID
    model = "doubao-seed-2-2-turbo-261215",
    messages=[
        {"role": "user", "content": "常见的十字花科植物有哪些？json输出"}
    ],
    response_format={"type":"json_object"},
    thinking={"type": "disabled"},# 不使用深度思考能力
)

# 打印原始响应内容
print(completion.choices[0].message.content)
```

**选项：Go**

```Go
package main

import (
    "context"
    "fmt"
    "os"
    "github.com/volcengine/ark-runtime-go/arkruntime"
    "github.com/volcengine/ark-runtime-go/arkruntime/model/chat"
)

func main() {
    client := arkruntime.NewClientWithApiKey(
        os.Getenv("ARK_API_KEY"),
        arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"),
        )
    ctx := context.Background()

    // 构造请求消息
    messages := []chat.ChatCompletionRequestMessage{
userMessage("常见的十字花科植物有哪些？json输出"),
    }

    // 构造请求（包含 thinking 配置）
    req := &chat.ChatCompletionRequest{
        Model:    "doubao-seed-2-2-turbo-261215", //Replace with Model ID
        Messages: messages,
        ResponseFormat: chat.NewOptChatCompletionResponseFormat(chat.ChatCompletionResponseFormat{Type: chat.NewOptResponseFormatType(chat.ResponseFormatTypeJSONObject)}),
        Thinking: chat.NewOptThinking(chat.Thinking{Type: chat.NewOptThinkingMode(chat.ThinkingModeDisabled)}),
    }

    // 调用 API
    resp, err := client.CreateChatCompletion(ctx, req)
    if err != nil {
        fmt.Printf("chat error: %v\n", err)
        return
    }

    fmt.Println(resp.Choices[0].Message.Content)
}

func userMessage(content string) chat.ChatCompletionRequestMessage {
    return chat.ChatCompletionRequestMessage{
        OneOf: chat.NewChatCompletionRequestUserMessageChatCompletionRequestMessageSum(
            chat.ChatCompletionRequestUserMessage{
                Role: chat.ChatCompletionRequestUserMessageRoleUser,
                Content: chat.NewOptNilChatCompletionMessageContent(chat.NewStringChatCompletionMessageContent(content)),
            },
        ),
    }
}
```

**选项：Java**

```Java
package com.example;

import com.volcengine.ark.runtime.models.chat.*;
import com.volcengine.ark.runtime.service.ArkService;

import java.util.ArrayList;
import java.util.List;

/**
 * 这是一个示例类，展示了如何使用ArkService来完成聊天功能。
 */
public class ChatCompletionsExample {
  public static void main(String[] args) {
    // 从环境变量中获取API密钥
    String apiKey = System.getenv("ARK_API_KEY");

    // 创建ArkService实例
    ArkService arkService = ArkService.builder().apiKey(apiKey)
            .baseUrl("https://ark.cn-beijing.volces.com/api/v3")
            .build();

    // 初始化消息列表
    List<ChatCompletionRequestMessage> chatMessages = new ArrayList<>();

    // 创建用户消息
    ChatCompletionRequestMessage userMessage = ChatCompletionRequestUserMessage.builder()
        .role(ChatCompletionRequestMessageType.USER) // 设置消息角色为用户
        .content(ChatCompletionMessageContent.ofString("常见的十字花科植物有哪些？json输出")) // 设置消息内容
        .build();

    // 将用户消息添加到消息列表
    chatMessages.add(userMessage);

    // 创建聊天完成请求
    ChatCompletionRequest chatCompletionRequest = ChatCompletionRequest.builder()
        .model("doubao-seed-2-2-turbo-261215")// Replace with Model ID
        .messages(chatMessages) // 设置消息列表
        .responseFormat(ChatCompletionResponseFormat.builder().type(ResponseFormatType.JSON_OBJECT).build())
        .thinking(Thinking.builder().type(ThinkingMode.DISABLED).build())
        .build();

    // 发送聊天完成请求并打印响应
    try {
      // 获取响应并打印每个选择的消息内容
      arkService.createChatCompletion(chatCompletionRequest)
          .getChoices()
          .forEach(choice -> System.out.println(choice.getMessage().getContent()));
    } catch (Exception e) {
      System.out.println("请求失败: " + e.getMessage());
    } finally {
      // 关闭服务执行器
      arkService.shutdownExecutor();
    }
  }
}
```

**选项：OpenAI SDK**

```Python
from openai import OpenAI
import os

# 初始化客户端
client = OpenAI(
    # 从环境变量获取方舟API Key（需提前设置环境变量）
    api_key=os.environ.get("ARK_API_KEY"),
    base_url="https://ark.cn-beijing.volces.com/api/v3"
)

# 调用方舟模型生成响应
completion = client.chat.completions.create(
    model="doubao-seed-2-2-turbo-261215",  # Replace with Model ID
    messages=[
        {"role": "user", "content": "常见的十字花科植物有哪些？json输出"}
    ],
    response_format={"type":"json_object"},
    extra_body={
         "thinking": {
             "type": "disabled" # 不使用深度思考能力
             # "type": "enabled" # 使用深度思考能力
         }
     },
)

# 打印原始响应内容
print(completion.choices[0].message.content)
```

返回预览

```JSON
{
  "common_cruciferous_plants": [
    "白菜",
    "萝卜",
    "油菜",
    "甘蓝（卷心菜）",
    "花椰菜（菜花）",
    "西兰花",
    "芥菜",
    "榨菜",
    "雪里蕻",
    "大头菜（芜菁）",
    "羽衣甘蓝",
    "荠菜",
    "诸葛菜（二月兰）",
    "独行菜",
    "紫罗兰"
  ]
}
```

<span id="3e3c187a"></span>
# 模式对比：**`json_schema`** 与 `json_object`

`json_schema` 是 `json_object` 的演进版本，两种模式都支持 JSON 结构化输出，具体的异同如下。

> 当前 `json_schema` 功能还在 beta 测试中，请谨慎评估后再在生产环境使用。

|结构化输出 |`json_schema`  |`json_object` |
|---|---|---|
|生成 JSON 回复 |是 |是 |
|可定义 JSON 结构 |是 |否 | \
| | |仅保障回复是合法 JSON |
|是否推荐 |是 |否 |
|支持的模型 |见 [结构化输出能力(beta)](https://ark.volcengine.com/docs/model-list#structured-output) |见 [结构化输出能力(beta)](https://ark.volcengine.com/docs/model-list#structured-output) |
|严格模式 |支持 |不涉及 | \
|> 严格按照定义的结构生成回复。 |通过设置 **strict** 为 `true` 生效。 | | \
| | | | \
| |遵循语法 [附1. JSON Schema 语法支持说明](https://ark.volcengine.com/docs/structured-output-beta#07ec5656)，若有不支持的结构会显示报错。 | |
|配置方式 |..., | ..., | \
| |"response_format": {  |"response_format": {  | \
| |  "type": "json_schema",  |  "type": "json_object" | \
| |  "json_schema":{ |}, | \
| |    "name":"my_schema", |... | \
| |    "strict": true,  | | \
| |    "schema": {...} | | \
| |  } | | \
| |}, | | \
| |... | |

<span id="7683a597"></span>
# 推荐使用步骤

<span id="8d92bc51"></span>
## 1.定义结构

在 **schema** 字段中定义模型回复的 JSON 结构，可以参考 [快速开始](https://ark.volcengine.com/docs/structured-output-beta#87d19412) 的示例。
* 是否启用严格模式：

  * 启用严格模式（`strict: true`）：模型严格按照 **schema** 定义结构输出。方舟支持的关键字可见 [附1. JSON Schema 语法支持说明](https://ark.volcengine.com/docs/structured-output-beta#07ec5656)，如果有明显不支持的定义，方舟会显示报错。

  * 不启用严格模式（`strict: false`或未配置 **strict** 字段）：模型输出合法 JSON 结构内容，会优先参考 **schema** 定义的结构，不会对语言校验及报错。
* 字段顺序：模型将根据 **schema** 定义的字段顺序输出数据，需注意同级字段的先后顺序。

> **说明**
>
> 通过设计 JSON Schema 和提示词，获得更好的生成质量，强烈建议阅读 [附2. JSON Schema 定义建议 ](https://ark.volcengine.com/docs/structured-output-beta#3267c790)、[附3. Prompt 建议](https://ark.volcengine.com/docs/structured-output-beta#05849c36)。

<span id="9915283f"></span>
## 2.API 中进行配置 JSON Schema

在 API 中指定结构化输出的模式

```JSON
...,
"response_format": {
  "type": "json_schema",
  "json_schema": {
    "name":"my_schema",
    "strict": true,
    "schema": {...}
  }
},
...
```

完整示例代码见 [快速开始](https://ark.volcengine.com/docs/structured-output-beta#87d19412)。

> **说明**
>
> 请勿与 **frequency_penalty**，**presence_penalty** 等采样参数共同使用，可能会导致模型输出异常。

<span id="adf6252e"></span>
## 3. 处理错误案例

模型输出结构仍然可能包含错误，可能因为输出长度限制、任务复杂度、格式不清晰等。可以尝试调整指令，或拆分任务为更简单子任务。

<span id="07ec5656"></span>
# 附1. JSON Schema 语法支持说明

> **说明**
>
> * 按关键字的作用域分类，JSON Schema 有效关键字全集 https://json-schema.org/understanding-json-schema/keywords
> * 下面支持的关键字代表方舟已支持关键字对应的输出格式约束语义。
> * 方舟会忽略 JSON Schema 规范中没有格式约束语义的关键字。
> * 使用明确不支持的关键字，方舟会显式报错。
> * 请勿与 **frequency_penalty**，**presence_penalty** 等采样参数共同使用，可能会导致模型输出异常。

<span id="cdc803ee"></span>
## Schema 层面公共关键字

* [type](https://www.learnjsonschema.com/2020-12/validation/type/)

  * integer

  * number

  * string

  * boolean

  * null

  * array

  * object
* [$ref](https://www.learnjsonschema.com/2020-12/core/ref/)

  * 只支持 `#` 开头的本地相对引用
* [$defs](https://www.learnjsonschema.com/2020-12/core/defs/)
* [const](https://www.learnjsonschema.com/2020-12/validation/const/)
* [enum](https://www.learnjsonschema.com/2020-12/validation/enum/)
* [anyOf](https://www.learnjsonschema.com/2020-12/applicator/anyof/)
* [oneOf](https://www.learnjsonschema.com/2020-12/applicator/oneof/)

  * 不严格保证 exactly one 语义
* [allOf](https://www.learnjsonschema.com/2020-12/applicator/allof/)

  * 不严格保证 all 语义

<span id="d2f98d7f"></span>
## type 相关的关键字

* "type": "array"

  * [prefixItems](https://www.learnjsonschema.com/2020-12/applicator/prefixitems/)

  * [items](https://www.learnjsonschema.com/2020-12/applicator/items/)

  * [unevaluatedItems](https://www.learnjsonschema.com/2020-12/unevaluated/unevaluateditems/)
* "type": "object"

  * [properties](https://www.learnjsonschema.com/2020-12/applicator/properties/)

  * [required](https://www.learnjsonschema.com/2020-12/validation/required/)

  * [additionalProperties](https://www.learnjsonschema.com/2020-12/applicator/additionalproperties/)

  * [unevaluatedProperties](https://www.learnjsonschema.com/2020-12/unevaluated/unevaluatedproperties/)

<span id="3267c790"></span>
# 附2. JSON Schema 定义建议

<span id="4eb8bb6c"></span>
### 字段命名与描述

字段命名含糊/无描述，导致模型难以判断含义。使用清晰有意义的英文名（如 user_name），并配合 `description` 详细说明字段用途。

错误示例

```JSON
{
  "type": "object",
  "properties": {
    "v1": {
      "type": "string"
    }
  }
}
```

改进后示例

```JSON
{
  "type": "object",
  "properties": {
    "user_name": {
      "type": "string",
      "description": "用户的姓名"
    }
  }
}
```

<span id="b5dffb5a"></span>
### 字段类型与结构设计

<span id="0a305a7e"></span>
#### 避免冗余嵌套与不必要复杂化

不过度使用 $ref，结构尽可能一次性展开。无意义的嵌套会增加模型生成难度，提高出错概率。

错误示例

```JSON
{
  "type": "object",
  "properties": {
    "date": {
      "type": "object",
      "properties": {
        "value": {
          "type": "string",
          "description": "日期"
        }
      }
    }
  }
}
```

改进后示例

```JSON
{
  "type": "object",
  "properties": {
    "date": {
      "type": "string",
      "description": "日期，格式为 YYYY-MM-DD"
    }
  }
}
```

<span id="28d8a165"></span>
#### 字段类型要明确、例子需补充

> 说明：类型应尽量贴合实际业务。对于数字、布尔值等不能简单用 string 替代。

错误示例

```JSON
{
  "score": {
    "type": "string"
  }
}
```

改进后示例

```JSON
{
  "score": {
    "type": "integer",
    "description": "成绩，0到100的整数"
  }
}
```

<span id="7da8f5ac"></span>
### 字段取值与约束设计

明确枚举值与格式

错误示例

```JSON
{
  "status": {
    "type": "string"
  }
}
```

改进后示例

```JSON
{
  "status": {
    "type": "string",
    "description": "处理状态，可为：pending、success 或 failed",
    "enum": ["pending", "success", "failed"]
  }
}
```

<span id="064bc324"></span>
### 结构层级与必填项

所有需要的结构明确 required，这样模型会始终输出所有必需字段，格式更规范。
推荐使用 required 时，始终加上`"additionalProperties": false`。

错误示例

以下示例缺少 `required` 字段。

```json
{
  "type": "object",
  "properties": {
    "steps": { "type": "array", "items": { "type": "string" } },
    "final_answer": { "type": "string" }
  }
}
```

改进后示例

```JSON
{
  "type": "object",
  "properties": {
    "steps": { "type": "array", "items": { "type": "string" } },
    "final_answer": { "type": "string" }
  },
  "required": ["steps", "final_answer"],
  "additionalProperties": false
}
```

<span id="04cb2281"></span>
### 业务语义简明清楚，避免歧义

错误示例

```JSON
{
  "type": "object",
  "properties": {
    "id": { "type": "string", "description": "用户或订单编号" }
  }
}
```

改进后示例

```JSON
{
  "type": "object",
  "properties": {
    "user_id": { "type": "string", "description": "用户编号" },
    "order_id": { "type": "string", "description": "订单编号" }
  }
}
```

<span id="7d13f9fd"></span>
## 使用工具评估和优化

为防止 JSON 模式与编程语言类型定义不一致，推荐使用语言原生的工具支持，如 Python 可使用 [Pydantic](https://docs.pydantic.dev/latest/)，TypeScript 可使用 [Zod](https://zod.dev/)。

<span id="05849c36"></span>
# 附3. Prompt 建议

<span id="0ca58701"></span>
### 指明任务目标，简洁表达意图

* 只需直接描述实际希望模型完成的任务即可，无须再过多强调“请用 JSON 输出”、“请用如下格式输出”等。
* 不必在 prompt 中重复 schema 结构的信息，避免造成矛盾或冗余。

错误示例

```Plaintext
请用如下 JSON 格式输出，并包含字段 steps、final_answer：8x + 9 = 32，x+y=1。
```

改进后示例

```Plaintext
请求解：8x + 9 = 32，x + y = 1。
```

<span id="92eb1341"></span>
### 结合结构化信息写业务内容，而不是格式引导

* 关注“内容本身”，而非“输出形式”。
* 业务描述越具体，LLM 更易给出符合 schema 的内容。

错误示例

```Plaintext
请输出一个包含 steps 和 final_answer 字段的 JSON。
```

改进后示例

```Plaintext
请一步步推理解答：8x + 9 = 32, x+y=1，并写出最终答案。
```
