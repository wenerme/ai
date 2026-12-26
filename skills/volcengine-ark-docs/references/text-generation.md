# 文本生成

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/text-generation.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/text-generation —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

根据输入的提示词生成连贯清晰的文本内容。

> **说明**
>
> 方舟平台的新用户？获取 API Key 及 开通模型等准备工作，请参见 [快速入门](https://ark.volcengine.com/docs/quick-start)。

<span id="18cf565a"></span>
## 快速开始

以下示例展示如何通过 Chat API 向模型发送提示词并获取生成的文本。

|输入 |输出预览 |
|---|---|
|```Plain Text |```Plain Text | \
|请将下面内容进行结构化处理：火山方舟是火山引擎推出的大模型服务平台，提供模型训练、推理、评测、精调等全方位功能与服务，并重点支撑大模型生态。 火山方舟通过稳定可靠的安全互信方案，保障模型提供方的模型安全与模型使用者的信息安全，加速大模型能力渗透到千行百业，助力模型提供方和使用者实现商业新增长。 |# 火山方舟大模型服务平台结构化信息 | \
|``` | | \
| |## 一、基本属性 | \
| |1. **推出主体**：火山引擎 | \
| |2. **平台定位**：大模型服务平台 | \
| | | \
| |## 二、核心功能与服务 | \
| |提供模型训练、推理、评测、精调等全方位大模型相关功能与服务，核心定位包括： | \
| |1.  支撑大模型生态建设 | \
| |2.  推动大模型能力向千行百业渗透 | \
| | | \
| |## 三、安全保障方案 | \
| |通过稳定可靠的安全互信方案，双向保障信息安全： | \
| |1.  模型提供方：保障其模型安全 | \
| |2.  模型使用者：保障其信息安全 | \
| | | \
| |## 四、价值目标 | \
| |助力模型提供方和使用者实现商业新增长，构建大模型生态下的商业共赢模式。 | \
| |``` |

**选项：Curl**

```Bash
curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "doubao-seed-2-2-turbo-261215",
    "messages": [
        {"role": "user", "content": "请将下面内容进行结构化处理：火山方舟是火山引擎推出的大模型服务平台，提供模型训练、推理、评测、精调等全方位功能与服务，并重点支撑大模型生态。 火山方舟通过稳定可靠的安全互信方案，保障模型提供方的模型安全与模型使用者的信息安全，加速大模型能力渗透到千行百业，助力模型提供方和使用者实现商业新增长。"}
    ],
     "thinking":{
         "type":"disabled"
     }
  }'
```

* 按需替换 Model ID，查询 Model ID 请参见 [模型列表](https://ark.volcengine.com/docs/model-list)。

**选项：Python**

```Python
import os
# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

# 初始化Ark客户端
client = Ark(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    # Get API Key:https://ark.volcengine.com/region:cn-beijing/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

completion = client.chat.completions.create(
    # Replace with Model ID
    model = "doubao-seed-2-2-turbo-261215",
    messages=[
        {"role": "user", "content": "请将下面内容进行结构化处理：火山方舟是火山引擎推出的大模型服务平台，提供模型训练、推理、评测、精调等全方位功能与服务，并重点支撑大模型生态。 火山方舟通过稳定可靠的安全互信方案，保障模型提供方的模型安全与模型使用者的信息安全，加速大模型能力渗透到千行百业，助力模型提供方和使用者实现商业新增长。"},
    ],
    # thinking={"type": "disabled"}, #  Manually disable deep thinking
)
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
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"),
    )

    ctx := context.Background()
    req := &chat.ChatCompletionRequest{
        // Replace with Model ID
       Model: "doubao-seed-2-2-turbo-261215",
       Messages: []chat.ChatCompletionRequestMessage{
userMessage("请将下面内容进行结构化处理：火山方舟是火山引擎推出的大模型服务平台，提供模型训练、推理、评测、精调等全方位功能与服务，并重点支撑大模型生态。 火山方舟通过稳定可靠的安全互信方案，保障模型提供方的模型安全与模型使用者的信息安全，加速大模型能力渗透到千行百业，助力模型提供方和使用者实现商业新增长。"),
       },
       Thinking: chat.NewOptThinking(chat.Thinking{Type: chat.NewOptThinkingMode(chat.ThinkingModeDisabled)}),
    }

    resp, err := client.CreateChatCompletion(ctx, req)
    if err != nil {
       fmt.Printf("standard chat error: %v\n", err)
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
package com.ark.sample;

import com.volcengine.ark.runtime.models.chat.*;
import com.volcengine.ark.runtime.service.ArkService;
import java.util.ArrayList;
import java.util.List;

public class ChatCompletionsExample {
    public static void main(String[] args) {
        String apiKey = System.getenv("ARK_API_KEY");
        // The base URL for model invocation
        ArkService service = ArkService.builder().apiKey(apiKey)
                .baseUrl("https://ark.cn-beijing.volces.com/api/v3")
                .build();
        final List<ChatCompletionRequestMessage> messages = new ArrayList<>();
        final ChatCompletionRequestMessage userMessage = ChatCompletionRequestUserMessage.builder().role(ChatCompletionRequestMessageType.USER).content(ChatCompletionMessageContent.ofString("请将下面内容进行结构化处理：火山方舟是火山引擎推出的大模型服务平台，提供模型训练、推理、评测、精调等全方位功能与服务，并重点支撑大模型生态。 火山方舟通过稳定可靠的安全互信方案，保障模型提供方的模型安全与模型使用者的信息安全，加速大模型能力渗透到千行百业，助力模型提供方和使用者实现商业新增长。")).build();

        messages.add(userMessage);

        ChatCompletionRequest chatCompletionRequest = ChatCompletionRequest.builder()
               .model("doubao-seed-2-2-turbo-261215")//Replace with Model ID
               .messages(messages)
               // .thinking(Thinking.builder().type(ThinkingMode.DISABLED).build()) // Manually disable deep thinking
               .build();
        service.createChatCompletion(chatCompletionRequest).getChoices().forEach(choice -> System.out.println(choice.getMessage().getContent()));
        // shutdown service
        service.shutdownExecutor();
    }
}
```

> **说明**
>
> 使用 Responses API 实现单轮对话的示例，请参见 [快速开始](https://ark.volcengine.com/docs/responses-api-text-generation#17377051)。

<span id="3e5edc90"></span>
## 模型与 API

支持的模型：[文本生成能力](https://ark.volcengine.com/docs/model-list#text-and-code)
支持的 API ：
* [Responses API](https://ark.volcengine.com/docs/create-model-responses-api)：新推出的 API，简洁上下文管理，增强工具调用能力，缓存能力降低成本，新业务及用户推荐。
* [Chat API](https://ark.volcengine.com/docs/chat-api)：使用广泛的 API，存量业务迁移成本低。
* [Messages API](https://ark.volcengine.com/docs/messages-api)：兼容 Anthropic Messages 接口协议，可用于 Claude Code 等工具接入。

<span id="1d866118"></span>
## 使用示例

<span id="f6222fec"></span>
### 多轮对话

实现多轮对话，需将包含系统消息、模型消息和用户消息的对话历史组合成一个列表，以便模型理解上下文，并延续之前的话题进行问答。

**选项：手动管理上下文**

- 使用示例

  ```JSON
  ...
      "model": "doubao-seed-2-2-turbo-261215",
      "messages":[
          {"role": "user", "content": "Hi, tell a joke."},
          {"role": "assistant", "content": "Why did the math book look sad? Because it had too many problems! 😄"},
          {"role": "user", "content": "What's the punchline of this joke?"}
      ]
  ...
  ```

- **API**：[Chat API](https://ark.volcengine.com/docs/chat-api)

**选项：通过 ID 管理上下文**

- 使用示例

  ```JSON
  ...
      "model": "doubao-seed-2-2-turbo-261215",
      "previous_response_id":"<id>",
      "input": "What is the punchline of this joke?"
  ...
  ```

- **API**：[Responses API](https://ark.volcengine.com/docs/create-model-responses-api)

> 更多说明及完整示例请参见 [上下文管理](https://ark.volcengine.com/docs/context-management)。

<span id="78d5cc11"></span>
### 流式输出

|预览 |优势 |
|---|---|
|[视频](https://p9-arcosite.byteimg.com/obj/tos-cn-i-goo7wpa0wc/0b0ed47ec1b94b20a4f4966aa80130e6) |**改善等待体验**：无需等待完整内容生成完毕，可立即处理过程内容。 | \
| |**实时过程反馈**：多轮交互场景，实时了解任务当前的处理阶段。 | \
| |**更高的容错性**：中途出错，也能获取到已生成内容，避免非流式输出失败无返回的情况。 | \
| |**简化超时管理**：保持客户端与服务端的连接状态，避免复杂任务耗时过长而连接超时。 |

通过配置 **stream** 为 `true`，来启用流式输出。

```JSON
...
    "model": "doubao-seed-2-2-turbo-261215",
    "messages": [
        {"role": "user", "content": "深度思考模型与非深度思考模型区别"}
    ],
    "stream": true
 ...
```

> 完整示例及更多说明请参见 [流式输出](https://ark.volcengine.com/docs/streaming-output)。

<span id="3821b26a"></span>
### 设置最大回答

当控制成本或者回答问题时间，可通过限制模型回答长度实现。当回答篇幅较长，如翻译长文本，避免中途截断，可通过设置`max_tokens`更大值实现。

> **说明**
>
> `doubao-seed-2-2-turbo-261215`、`coze-2-2-turbo-261215`、DeepSeek-V4.1-Flash 模型的 `max_tokens`：控制模型回答和模型思维链内容长度，超出长度后不报错。

```JSON
...
    "model": "doubao-seed-2-2-turbo-261215",
    "messages": [
        {"role": "user","content": "What are some common cruciferous plants?"}
    ],
    "max_tokens": 300
...
```

> 完整示例代码，请参见 [控制回答长度](https://ark.volcengine.com/docs/context-management#c7fbdbe3)。

<span id="8783d86f"></span>
### 异步输出

当任务较为复杂或者多个任务并发等场景下，可使用 Asyncio 接口实现并发调用，提高程序的效率，优化体验。
* Chat API 代码示例：

**选项：Python**

```Python
import asyncio
import os
# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import AsyncArk

# 初始化Ark客户端
client = AsyncArk(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    # Get API Key:https://ark.volcengine.com/region:cn-beijing/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

async def main() -> None:
    stream = await client.chat.completions.create(
        # Replace with Model ID
        model = "doubao-seed-2-2-turbo-261215",
        messages=[
            {"role": "system", "content": "你是 AI 人工智能助手"},
            {"role": "user", "content": "常见的十字花科植物有哪些？"},
        ],
        stream=True
    )
    async for completion in stream:
        print(completion.choices[0].delta.content, end="")
    print()

if __name__ == "__main__":
    asyncio.run(main())
```

* Responses API 代码示例：

**选项：Python**

```Python
import asyncio
import os
from arkruntime import AsyncArk
from arkruntime.types.responses.response_completed_event import ResponseCompletedEvent
from arkruntime.types.responses.response_reasoning_summary_text_delta_event import ResponseReasoningSummaryTextDeltaEvent
from arkruntime.types.responses.response_output_item_added_event import ResponseOutputItemAddedEvent
from arkruntime.types.responses.response_text_delta_event import ResponseTextDeltaEvent
from arkruntime.types.responses.response_text_done_event import ResponseTextDoneEvent


client = AsyncArk(
    base_url='https://ark.cn-beijing.volces.com/api/v3',
    api_key=os.getenv('ARK_API_KEY')
)

async def main():
    stream = await client.responses.create(
        model="doubao-seed-2-2-turbo-261215",
        input=[
            {"role": "system", "content": "你是 AI 人工智能助手"},
            {"role": "user", "content": "常见的十字花科植物有哪些？"},
        ],
        stream=True
    )
    async for event in stream:
        if isinstance(event, ResponseReasoningSummaryTextDeltaEvent):
            print(event.delta, end="")
        if isinstance(event, ResponseOutputItemAddedEvent):
            print("\noutPutItem " + event.type + " start:")
        if isinstance(event, ResponseTextDeltaEvent):
            print(event.delta,end="")
        if isinstance(event, ResponseTextDoneEvent):
            print("\noutPutTextDone.")
        if isinstance(event, ResponseCompletedEvent):
            print("Response Completed. Usage = " + event.response.usage.model_dump_json())


if __name__ == "__main__":
    asyncio.run(main())
```

<span id="10b8a01c"></span>
## 更多使用

<span id="a1d6b42a"></span>
### 深度思考

模型在输出回答前，先对输入问题进行系统性分析与逻辑拆解，再基于拆解结果生成回答。
可以显著提升回复质量，但会增加 token 消耗，详细信息请参见 [深度思考](https://ark.volcengine.com/docs/deep-thinking)。

<span id="19b5e705"></span>
### 提示词工程

正确设计和编写提示词，如提供说明、示例、好的规范等方法可提高模型输出的质量和准确性。进行提示词优化的工作也被称为提示词工程（Prompt Engineering）。详细信息请参见 [提示词工程](https://ark.volcengine.com/docs/prompt-engineering)。

<span id="39a7195c"></span>
### 工具调用

通过集成内置工具、自定义工具或连接远程 MCP 服务器，您可以扩展模型的功能，以便更好回答问题或执行任务。

详细信息请参见 [工具概述](https://ark.volcengine.com/docs/tools-overview)。

<span id="8d0362b6"></span>
### 续写模式

通过预填（Prefill）部分 **assistant** 角色的内容，引导和控制模型从已有的文本片段继续输出，以及控制模型在角色扮演场景中保持一致性。
* [续写模式](https://ark.volcengine.com/docs/continuation-mode)：使用 [Chat API](https://ark.volcengine.com/docs/chat-api) 实现续写模式。
* [续写模式](https://ark.volcengine.com/docs/responses-api-text-generation#a1384090)：使用 [Responses API](https://ark.volcengine.com/docs/create-model-responses-api) 实现续写模式。

<span id="c22bed1a"></span>
### 结构化输出（beta）

控制模型输出程序可处理的标准格式（主要是 JSON）而非自然语言，方便标准化处理或展示。
* [结构化输出(beta)](https://ark.volcengine.com/docs/structured-output-beta)：使用 [Chat API](https://ark.volcengine.com/docs/chat-api) 实现结构化输出。
* [结构化输出(beta)](https://ark.volcengine.com/docs/structured-output-beta)：使用 [Responses API](https://ark.volcengine.com/docs/create-model-responses-api) 实现结构化输出。
* [结构化输出(beta)](https://ark.volcengine.com/docs/structured-output-beta)：使用 [Messages API](https://ark.volcengine.com/docs/messages-api) 实现结构化输出。

<span id="4f8038b1"></span>
### 批量推理

方舟为您提供批量推理的能力，当您有大批量数据处理任务，可使用批量推理能力，以获得更大吞吐量和更低的成本。详细介绍和使用，请参见 [批量推理](https://ark.volcengine.com/docs/batch-inference)。
<span id="3b458a44"></span>
### 异常处理

增加异常处理，帮助定位问题。

**选项：Python**

```Python
import os
# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark
from arkruntime._exceptions import ArkAPIError

# 初始化Ark客户端
client = Ark(
    # The base URL for model invocation
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    api_key=os.getenv('ARK_API_KEY'),
)

# Streaming
try:
    stream = client.chat.completions.create(
    # Replace with Model ID
    model = "doubao-seed-2-2-turbo-261215",
        messages=[
            {"role": "system", "content": "你是 AI 人工智能助手"},
            {"role": "user", "content": "常见的十字花科植物有哪些？"},
        ],
        stream=True
    )
    for chunk in stream:
        if not chunk.choices:
            continue

        print(chunk.choices[0].delta.content, end="")
    print()
except ArkAPIError as e:
    print(e)
```

**选项：Go**

```Go
package main

import (
    "context"
    "errors"
    "fmt"
    "io"
    "os"
    "github.com/volcengine/ark-runtime-go/arkruntime"
    arkmodel "github.com/volcengine/ark-runtime-go/arkruntime/model"
    "github.com/volcengine/ark-runtime-go/arkruntime/model/chat"
)

func main() {
    client := arkruntime.NewClientWithApiKey(
        os.Getenv("ARK_API_KEY"),
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"),
    )
    ctx := context.Background()

    fmt.Println("----- streaming request -----")
    req := &chat.ChatCompletionRequest{
        // Replace with Model ID
       Model: "doubao-seed-2-2-turbo-261215",
       Messages: []chat.ChatCompletionRequestMessage{
systemMessage("你是 AI 人工智能助手"),
userMessage("常见的十字花科植物有哪些？"),
       },
    }
    stream, err := client.CreateChatCompletionStream(ctx, req)
    if err != nil {
       apiErr := &arkmodel.APIError{}
       if errors.As(err, &apiErr) {
          fmt.Printf("stream chat error: %v\n", apiErr)
       }
       return
    }
    defer stream.Close()

    for {
       recv, err := stream.Recv()
       if err == io.EOF {
          return
       }
       if err != nil {
          apiErr := &arkmodel.APIError{}
          if errors.As(err, &apiErr) {
             fmt.Printf("stream chat error: %v\n", apiErr)
          }
          return
       }

       if len(recv.Choices) > 0 {
          fmt.Print(recv.Choices[0].Delta.Content.Or(""))
       }
    }
}

func systemMessage(content string) chat.ChatCompletionRequestMessage {
    return chat.ChatCompletionRequestMessage{
        OneOf: chat.NewChatCompletionRequestSystemMessageChatCompletionRequestMessageSum(
            chat.ChatCompletionRequestSystemMessage{
                Role: chat.ChatCompletionRequestSystemMessageRoleSystem,
                Content: chat.NewStringChatCompletionMessageContent(content),
            },
        ),
    }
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
package com.volcengine.ark.runtime;

import com.volcengine.ark.runtime.models.chat.*;
import com.volcengine.ark.runtime.exception.ArkHttpException;
import com.volcengine.ark.runtime.service.ArkService;
import java.util.ArrayList;
import java.util.List;


public class ChatCompletionsExample {
    public static void main(String[] args) {

        String apiKey = System.getenv("ARK_API_KEY");
        // The base URL for model invocation
        ArkService service = ArkService.builder().apiKey(apiKey)
                .baseUrl("https://ark.cn-beijing.volces.com/api/v3")
                .build();

        System.out.println("----- streaming request -----");
        final List<ChatCompletionRequestMessage> streamMessages = new ArrayList<>();
        final ChatCompletionRequestMessage streamSystemMessage = ChatCompletionRequestSystemMessage.builder().role(ChatCompletionRequestMessageType.SYSTEM).content(ChatCompletionMessageContent.ofString("你是 AI 人工智能助手")).build();
        final ChatCompletionRequestMessage streamUserMessage = ChatCompletionRequestUserMessage.builder().role(ChatCompletionRequestMessageType.USER).content(ChatCompletionMessageContent.ofString("常见的十字花科植物有哪些？")).build();
        streamMessages.add(streamSystemMessage);
        streamMessages.add(streamUserMessage);

        ChatCompletionRequest streamChatCompletionRequest = ChatCompletionRequest.builder()
               .model("doubao-seed-2-2-turbo-261215")//Replace with Model ID
               .messages(streamMessages)
               .build();

        try {
            service.streamChatCompletion(streamChatCompletionRequest)
                   .doOnError(Throwable::printStackTrace)
                   .blockingForEach(
                            choice -> {
                                if (choice.getChoices().size() > 0) {
                                    System.out.print(choice.getChoices().get(0).getDelta().getContent());
                                }
                            }
                    );
        } catch (ArkHttpException e) {
            System.out.print(e.toString());
        }

        // shutdown service
        service.shutdownExecutor();
    }

}
```

<span id="b411f06e"></span>
### 对话加密

除了默认的网络层加密，火山方舟还提供免费的应用层加密功能，为您的推理会话数据提供更强的安全保护。您只需增加一行代码即可启用。完整示例代码请参见 [加密数据](https://ark.volcengine.com/docs/sdk-common-examples#23274b89)；更多原理信息，请参见 [推理会话数据应用层加密方案](https://ark.volcengine.com/docs/application-layer-encryption-for-inference-session-data)。

<span id="ca2551d7"></span>
## 使用说明

* 模型关键限制：

  * 最大上下文长度（Context Window）：即单次请求模型能处理的内容长度，包括用户输入和模型输出，单位 token 。超出最大上下文长度的内容时，会截断并停止输出。如碰到上下文限制导致的内容截断，可选择支持更大上下文长度规格的模型。

  * 最大输出长度（Max Tokens）：即单次模型输出的内容的最大长度。如碰到这种情况，可参考 [续写模式](https://ark.volcengine.com/docs/continuation-mode)，通过多次续写回复，拼接出完整内容。

  * 每分钟处理内容量（TPM）：即账号下同模型（不区分版本）每分钟能处理的内容量限制，单位 token。如默认 TPM 限制无法满足您的业务，可通过 [工单](https://console.volcengine.com/workorder/create?step=2&SubProductID=P00001166) 联系售后提升配额。举例：某模型的 TPM 为 500w，一个主账号下创建的该模型的所有版本接入点共享此配额。

  * 每分钟处理请求数（RPM）：即账号下同模型（不区分版本）每分钟能处理的请求数上限，与上面 TPM 类似。如默认 RPM 限制无法满足您的业务，可通过 [工单](https://console.volcengine.com/workorder/create?step=2&SubProductID=P00001166) 联系售后提升配额。

  * 各模型详细的规格信息，请参见 [模型列表](https://ark.volcengine.com/docs/model-list)。
* 用量查询：

  * 对于某次请求 token 用量：可在返回的 **usage** 结构体中查看。

  * 输入/输出内容的 token 用量：可使用 [Tokenization API](https://ark.volcengine.com/docs/tokenization-api)  或 [Token 计算器](https://ark.volcengine.com/region:cn-beijing/tokenCalculator) 来估算。

  * 账号/项目/接入点维度 token 用量：可在 [用量统计](https://ark.volcengine.com/region:cn-beijing/usageTracking) 页面查看。

<span id="901dd971"></span>
## 常见问题

[常见问题](https://ark.volcengine.com/docs/modelark-faq)-[在线推理](https://ark.volcengine.com/docs/modelark-faq#aa45e6c0)：在线推理的常见问题，如遇到错误，可尝试在这里找解决方案。
