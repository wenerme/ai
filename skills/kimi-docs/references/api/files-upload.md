---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 上传文件

> 上传文件用于文本内容抽取、图片理解或视频理解，支持 pdf、doc、txt 等文本类格式。

> [!NOTE]
>
> 单文件大小上限为 100 MiB，超限时返回文件过大错误。文件个数不再受限，改为按组织总存储量限制，默认 10 GiB。文件解析服务限时免费，请求高峰期平台可能会有限流策略。

> [accordion] 支持的格式
>
> 文件接口支持以下格式：`.pdf`、`.txt`、`.csv`、`.doc`、`.docx`、`.xls`、`.xlsx`、`.ppt`、`.pptx`、`.md`、`.dot`、`.epub`、`.html`、`.json`、`.mobi`、`.log`、`.go`、`.h`、`.c`、`.cpp`、`.cxx`、`.cc`、`.cs`、`.java`、`.js`、`.css`、`.jsp`、`.php`、`.py`、`.py3`、`.asp`、`.yaml`、`.yml`、`.ini`、`.conf`、`.ts`、`.tsx` 等。
>
> 注意：图片文件不再支持内容抽取（`file-extract`）。如需图片理解，请使用 `purpose="image"` 上传图片，详见[使用视觉模型](../guide/use-kimi-vision-model.md)。

> [accordion] 文件内容抽取示例
>
> 上传文件时选择 `purpose="file-extract"`，随后可以让模型获取文件中的信息作为上下文。抽取结果为 Markdown 格式文本（加粗、标题、列表等以 Markdown 语法呈现），可直接放入 messages，详见[获取文件内容](files-content.md)。
>
> > [tab] python
> >
> > ```python showLineNumbers expandable theme={null}
> > from pathlib import Path
> > import os
> >
> > from openai import OpenAI
> >
> > client = OpenAI(
> >     api_key=os.environ["MOONSHOT_API_KEY"],
> >     base_url = "https://api.moonshot.cn/v1",
> > )
> >
> > # xlnet.pdf 是一个示例文件, 我们支持 pdf, doc 等文本类格式
> > file_object = client.files.create(file=Path("xlnet.pdf"), purpose="file-extract")
> >
> > # 获取结果
> > # 注意，之前 retrieve_content api 在最新版本标记了 warning, 可以用下面这行代替
> > # 如果是旧版本，可以用 retrieve_content
> > file_content = client.files.content(file_id=file_object.id).text
> >
> > # 把它放进请求中
> > messages = [
> >     {
> >         "role": "system",
> >         "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。",
> >     },
> >     {
> >         "role": "system",
> >         "content": file_content,
> >     },
> >     {"role": "user", "content": "请简单介绍 xlnet.pdf 讲了啥"},
> > ]
> >
> > # 然后调用 chat-completion, 获取 Kimi 的回答
> > completion = client.chat.completions.create(
> >   model="kimi-k3.1-pro",
> >   messages=messages,
> >   temperature=0.6,
> > )
> >
> > print(completion.choices[0].message)
> > ```
>
> > [tab] curl
> >
> > ```bash showLineNumbers theme={null}
> > # xlnet.pdf 是一个示例文件
> >
> > curl https://api.moonshot.cn/v1/files \
> >   -H "Authorization: Bearer $MOONSHOT_API_KEY" \
> >   -F purpose="file-extract" \
> >   -F file="@xlnet.pdf"
> > ```
>
> > [tab] node.js
> >
> > ```js showLineNumbers expandable theme={null}
> > const OpenAI = require("openai");
> > const fs = require("fs")
> >
> > const client = new OpenAI({
> >     apiKey: process.env.MOONSHOT_API_KEY,
> >     baseURL: "https://api.moonshot.cn/v1",
> > });
> >
> > async function main() {
> >     // xlnet.pdf 是一个示例文件, 我们支持 pdf, doc 等文本类格式
> >     let file_object = await client.files.create({
> >         file: fs.createReadStream("xlnet.pdf"),
> >         purpose: "file-extract"
> >     })
> >     // 注意，之前 retrieve_content api 在最新版本标记了 warning, 可以用下面这行代替
> >     // 如果是旧版本，可以用 retrieve_content
> >     let file_content = await (await client.files.content(file_object.id)).text()
> >
> >     // 把它放进请求中
> >     let messages = [
> >         {
> >             "role": "system",
> >             "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。",
> >         },
> >         {
> >             "role": "system",
> >             "content": file_content,
> >         },
> >         {"role": "user", "content": "请简单介绍 xlnet.pdf 讲了啥"},
> >     ]
> >
> >     const completion = await client.chat.completions.create({
> >         model: "kimi-k3.1-pro",
> >         messages: messages,
> >         temperature: 0.6
> >     });
> >     console.log(completion.choices[0].message.content);
> > }
> >
> > main();
> > ```
>
> 其中 `$MOONSHOT_API_KEY` 部分需要替换为您自己的 API Key。或者在调用前给它设置好环境变量。

> [accordion] 多文件对话示例
>
> 如果你想一次性上传多个文件，并根据这些文件与 Kimi 对话，你可以参考如下示例：
>
> ```python expandable theme={null}
> from typing import *
>
> import os
> import json
> from pathlib import Path
>
> from openai import OpenAI
>
> client = OpenAI(
>     base_url="https://api.moonshot.cn/v1",
>     api_key=os.environ["MOONSHOT_API_KEY"],
> )
>
>
> def upload_files(files: List[str]) -> List[Dict[str, Any]]:
>     """
>     upload_files 会将传入的文件（路径）全部通过文件上传接口 '/v1/files' 上传，并获取上传后的
>     文件内容生成文件 messages。每个文件会是一个独立的 message，这些 message 的 role 均为
>     system，Kimi 大模型会正确识别这些 system messages 中的文件内容。
>
>     :param files: 一个包含要上传文件的路径的列表，路径可以是绝对路径也可以是相对路径，请使用字符串
>         的形式传递文件路径。
>     :return: 一个包含了文件内容的 messages 列表，请将这些 messages 加入到 Context 中，
>         即请求 `/v1/chat/completions` 接口时的 messages 参数中。
>     """
>     messages = []
>
>     for file in files:
>         file_object = client.files.create(file=Path(file), purpose="file-extract")
>         file_content = client.files.content(file_id=file_object.id).text
>         messages.append({
>             "role": "system",
>             "content": file_content,
>         })
>
>     return messages
>
>
> def main():
>     file_messages = upload_files(files=["upload_files.py"])
>
>     messages = [
>         *file_messages,
>         {
>             "role": "system",
>             "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，"
>                        "准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不"
>                        "可翻译成其他语言。",
>         },
>         {
>             "role": "user",
>             "content": "总结一下这些文件的内容。",
>         },
>     ]
>
>     print(json.dumps(messages, indent=2, ensure_ascii=False))
>
>     completion = client.chat.completions.create(
>         model="kimi-k3.1-pro",
>         messages=messages,
>     )
>
>     print(completion.choices[0].message.content)
>
>
> if __name__ == '__main__':
>     main()
> ```

> [accordion] 用于图片或视频理解
>
> 上传文件时，选择 `purpose="image"` 或 `purpose="video"`，上传后的图片或视频可以用于模型的原生理解。
>
> 请参阅[使用视觉模型](../guide/use-kimi-vision-model.md)了解完整示例。


## OpenAPI

````yaml POST /v1/files
openapi: 3.2.0
info:
  title: Kimi 托管智能体
  version: 2026-09-01-beta
  description: >-
    ## 概览


    Kimi 托管智能体提供公共 REST API，用于配置智能体、运行会话，以及读取事件和产物。


    API 基础地址为 `https://api.moonshot.cn/v1`。本文操作路径已包含 `/v1`，拼接这些路径时使用服务器地址
    `https://api.moonshot.cn`。


    ### 资源模型


    **智能体**（Agent）定义执行所需的模型、指令、工具等配置。**会话**（Session）将冻结的智能体版本与对话及执行历史关联起来。会话可以覆盖部分配置，无需修改智能体。


    每个会话都有接收用户输入的协调者**线程**（Thread），可以将工作委托给独立执行的子线程。会话事件流包含子线程活动，通过
    `session_thread_id` 区分事件所属线程。


    其他资源用于配置执行环境或保存运行结果：


    - **环境**（Environment）提供云沙箱或自托管执行。自托管 worker
    认领**工作项**（WorkItem），在租约有效期间执行沙箱工具调用。环境工作密钥仅授权访问对应环境的工作队列。

    - **凭据库**（Vault）保存项目级凭据，秘密值只写不读。

    - **技能**（Skill）提供可复用指令；**插件**（Plugin）打包技能与 MCP 服务器。

    - **记忆库**（Memory Store）保存会话可访问的项目级文件；**Dreams** 维护这些记忆。

    - **触发器**（Trigger）按计划或手动启动、复用会话，每次执行都会生成一条触发器运行记录。

    - **产物**（Artifact）是会话交付的可下载文件。

    - **Webhook** 在项目资源变更时发送带签名的 HTTPS 通知。


    模型提供方操作中的 `provider binding` 指调用方为该提供方配置的接入。


    ## 认证


    通过 `Authorization` 请求头，以 Bearer 方式发送凭据。根据调用的操作选择凭据：


    | 凭据 | 授权范围 |

    | --- | --- |

    | API key（`sk-...`） | 调用方权限允许的项目 API。 |

    | 环境工作密钥 | 绑定环境的工作队列。 |

    | 会话 work token | 绑定会话允许的 worker 操作。 |


    worker 凭据不能与 API key 互换，环境和会话凭据也不能互换。


    例如，使用 API key 列出智能体：


    ```sh

    curl https://api.moonshot.cn/v1/agents \
      -H "Authorization: Bearer $KIMI_API_KEY" \
      -H "kimi-api-version: 2026-09-01-beta"
    ```


    ## API 版本


    ### 选择版本


    发送 `kimi-api-version: 2026-09-01-beta` 使用本契约。除 `/v1/files*` 外，缺少版本头返回 400
    `invalid_request_error`；所有端点都会拒绝未知版本。


    文件端点允许省略版本头，以使用兼容格式：上传和删除返回 200，而非 201/204；文件记录使用
    `status`、`status_details`，而非 `extract_status`；上传的文件不能挂载到会话。省略版本头不表示选择最新版。


    ### 兼容性


    稳定版本保持向后兼容。破坏性变更通过新的日期版本发布，包括删除或重命名端点、字段或枚举值，改变类型、含义或默认行为，新增必填请求字段，收窄合法输入，以及移除或重新定义错误类型。

    客户端需要容忍新增端点、可选请求字段、响应字段、响应头和响应枚举值，包括错误类型。消息措辞不属于稳定接口。


    ### Beta 与退役政策


    当前版本处于 beta 阶段，因此行为可能在同一版本内调整。调用方可见的变化会记录在 ChangeLog
    和发布说明中。新版本发布后，稳定版本仍会继续提供。我们会提前公告退役时间，但没有固定的通知期限。退役期间，响应会携带 `Deprecation` 和
    `Sunset` 头；到达 Sunset 日期后，API 将拒绝该版本。目前没有版本正在退役。


    ## 请求约定


    ### 资源标识符


    资源 ID 是不透明字符串，应完整保存和传递。不要校验前缀、解析结构，或通过 ID 推断资源属性。


    ### 请求体与更新


    JSON 请求体使用 `application/json`，文件和包上传使用 `multipart/form-data`。未声明的内容类型返回 400
    `invalid_request_error`。


    只发送操作声明的字段，未知 JSON 字段返回 400 `invalid_parameter_error`。`PATCH` 中省略字段表示不修改，非
    nullable 字段拒绝显式 `null`，清空时使用该字段说明中约定的空值。


    ### 分页


    列表操作接受 `page_size`（1–1000，默认 50）和 `page_token`，返回 `{items,
    next_page_token}`。将返回的令牌原样传入以读取下一页；`next_page_token` 缺省表示结束。


    ### 展示语言


    可选请求头 `X-Language`（BCP 47，如 `en-US` 或
    `zh-CN`）用于选择插件与技能响应中的展示名称和描述。缺省或不支持该语言时默认使用
    `zh-CN`，该语言无覆盖文案时回退到基础文案。运行时行为和提供给模型的定义不随请求语言变化。


    ## 幂等与写操作重试


    声明了 `Idempotency-Key` 的操作接受最长 255
    字节的键。每个独立的写入意图使用独立键，包括针对不同目标资源的写入。不要在同一项目内跨操作或资源复用键。


    已保存的响应在 24 小时内按原状态码和响应体重放。重试时保持键、请求目标、API 版本和请求体字节一致，JSON 空白变化或重新生成
    multipart boundary 都可能造成冲突。以相同键复用不同的请求目标、API 版本或请求体，或在原请求仍在执行时复用，均返回 409
    `conflict_error`。


    校验、认证与权限类失败和 5xx 不保存响应；业务拒绝可以被保存。没有重放记录不能证明写入未发生。超时、500 或键过期后，应先查询相关资源或
    Session 状态确认结果，再决定是否重试该写操作。幂等键减少重复执行，但不保证所有故障下都只写入一次。


    ## 限流与大小限制


    临时限流返回 429 `rate_limit_reached_error`，`Retry-After` 为等待秒数。配额或预算耗尽使用
    `exceeded_current_quota_error`，不携带该响应头。

    请求超限返回 400 `invalid_request_error`，而非 413。上传还受文件与包大小限制，其他约束见各操作说明。


    | 请求或上传 | 上限 |

    | --- | --- |

    | JSON 请求体，记忆写入除外 | 4 MiB |

    | 记忆写入请求体 | 28 MiB |

    | `POST /v1/files` | 每个文件 100 MiB |

    | `POST /v1/skills` | 每个技能包 64 MiB |

    | 插件包上传 | 每个插件包 64 MiB |


    ## 错误处理


    ### HTTP 错误


    API 错误使用 `{"error": {type, message, request_id, param?}}`。处理错误时同时检查 HTTP
    状态码和 `error.type`。`message` 用于向调用方说明原因，不要解析其文本。


    | 错误类型 | 状态码 | 恢复方式 |

    | --- | --- | --- |

    | `invalid_parameter_error` | 400 | 修正 `param` 指出的字段。 |

    | `invalid_request_error` | 400 | 修正请求格式、方法、版本或大小。 |

    | `failed_precondition_error` | 400、409、412 | 核对操作的状态要求。完成工作项停止操作时收到
    409，应继续处理当前租约中的工作；租约操作返回 412，表示租约已过期，应放弃当前工作并重新轮询。 |

    | `authentication_error` | 401 | 更新或更换凭据。 |

    | `permission_denied_error` | 403 | 核对权限和凭据范围。 |

    | `resource_not_found_error` | 404 | 核对 ID 和可见范围。 |

    | `conflict_error` | 409 | 解决名称、版本或幂等冲突后再重试。 |

    | `rate_limit_reached_error` | 429 | 按 `Retry-After` 指定的秒数等待。 |

    | `exceeded_current_quota_error` | 429 | 解决配额或预算耗尽后再重试。 |

    | `server_error` | 500 | 记录请求 ID，写操作先确认结果，读操作可退避重试。 |


    表中是当前声明的类型。客户端也应处理未知类型和不符合该格式的响应，包括基础设施故障。

    字段校验错误携带 `param`，路径可能包含位置前缀和数组下标，如
    `body.mcp_servers[2].name`，也可能只有字段名。不要依赖单一路径形状。

    资源中的错误字段，如 `TriggerRun.error`，使用各自的领域 schema 和仅供展示的类型，不是 HTTP 错误响应。


    ### 请求 ID


    响应携带 `Msh-Request-Id`，通常与错误体的 `request_id` 一致；重放可能保留原响应体的
    ID，而响应头标识本次重试。反馈重试问题时请同时提供两个 ID。


    ### 会话执行错误


    `session.error` 事件描述会话创建后的执行问题，其 `error_type` 独立于 HTTP
    `error.type`。重新连接事件流不会重试执行。


    | `error_type` | 恢复方式 |

    | --- | --- |

    | `internal_error` | 反馈错误并提供可用的请求 ID。 |

    | `model_error` | 按消息处理或稍后重试执行。 |

    | `model_unavailable` | 选择可用模型或新建会话。 |

    | `rate_limited` | 等待后重试执行。 |

    | `engine_overloaded` | 稍后重试执行。 |

    | `quota_exceeded` | 恢复模型配额或账户余额后继续。 |

    | `context_length_exceeded` | 缩短输入或新建会话。 |

    | `invalid_request` | 按消息修正模型请求。 |

    | `timeout` | 核对会话状态后再重试执行。 |

    | `max_steps` | 发送新输入，以新的轮次继续。 |

    | `mcp_connection_failed` | 检查受影响 MCP 服务器的连通性。 |

    | `mcp_authentication_failed` | 更新或重新连接受影响的 MCP 凭据。 |


    客户端应容忍新增值，并在恢复前核对会话状态。MCP 失败可能只让该服务器的工具不可用，其余执行仍然继续。存在 `mcp_server_name`
    时，可据此定位受影响的服务器。


    ## 事件流（SSE）


    ### 事件格式


    会话和线程事件流（`GET .../events/stream`）通过 `event:` 表示事件类型、`id:` 表示恢复游标、`data:`
    提供完整事件 JSON，每 30 秒发送一次 `: hb` 心跳。

    事件流按序投递完整事件；`agent.delta` 增量预览仅在 `include_deltas=true` 时发送。

    建流前失败返回 HTTP 错误格式。建流后报告的传输失败通过 `event: error` 携带同一格式并关闭连接。客户端也应处理没有错误帧的断线。


    ### 重连


    以最后收到的帧 `id` 作为 `cursor` 或 `Last-Event-ID` 重连。资源事件 ID 不是恢复游标。不可用的游标返回
    `invalid_parameter_error`，且 `param=cursor`。


    ### 游标过期后的恢复


    游标位置过期时，丢弃未完成的预览，并按以下顺序恢复：


    1. 打开 `cursor=now` 流，等待控制帧，暂存随后到达的实时事件。

    2. 通过 `GET .../events` 回补已持久化事件。

    3. 合并历史与暂存事件，去除重叠，再继续消费已打开的流。


    先建流再回补，可避免历史与实时事件之间留下空档。未写入持久历史的预览无法重建。


    ### 工具调用结果


    `agent.tool_result` 的 `data.tool_result` 包含两个必填数组（`structured_content` 和
    `content`）以及 `is_error`：


    - **客户端渲染规则**：`structured_content` 非空时优先渲染该字段；`structured_content` 为 `[]`
    时，回退渲染 `content`（包括 `is_error` 为 `true` 时的原始错误文本）。`2026-11-29`
    之前写入的历史事件保留其原有 `structured_content`。

    - **内容块边界**：`artifact` 与 `file` 卡片只出现在 `structured_content` 中；`video` 块只出现在
    `content` 中。工具调用成功时，智能体配置的 `result_hint` 会作为末尾的 `text` 块追加到
    `content`（不修改工具提供的 `structured_content`；客户端回退渲染 `content` 时一并可见）。

    - **`structured_content` 非空的条件**：仅当工具提供独立的用户向展示视图时填充，包括
    `save_artifact`（`artifact` 卡片）、读取图片、视频或转换 PDF / Office 文档的 `read` 和
    `read_file`（`file` 引用或结构化转换视图）、有结果的 `web_search`、`web_fetch` 和
    `web_open_url`，以及 `agent_toolset_20260901` 中成功的 `edit_file`、产出图片的
    `ipython`、有结果的 `search_image_by_text` 和 `search_image_by_image`、成功的
    `todo_read` 和 `todo_write`。

    - **`structured_content` 为 `[]` 的情形**：纯文本内置工具（读取文本或空文件的 `read` 和
    `read_file`、`write` 和 `write_file`、`edit`、`bash` 和
    `shell`、`glob`、`grep`）、纯文本输出的 `ipython`、无结果的搜索、自托管 worker 执行的工具调用、MCP
    工具，以及没有展示块的失败调用。


    纯文本或失败工具调用示例（`structured_content` 为 `[]`，客户端回退渲染 `content`）：


    ```json

    {
      "id": "sevt_01h455vb4pex5vsknk084sn02r",
      "processed_at": "2026-11-29T00:00:00Z",
      "type": "agent.tool_result",
      "data": {
        "tool_result": {
          "tool_use_id": "call_01",
          "structured_content": [],
          "content": [
            {"type": "text", "text": "1\thello world\n"}
          ],
          "is_error": false
        }
      }
    }

    ```


    提供独立展示视图的工具示例（`save_artifact`，客户端优先渲染 `structured_content`）：


    ```json

    {
      "id": "sevt_01h455vb4pex5vsknk084sn02s",
      "processed_at": "2026-11-29T00:00:01Z",
      "type": "agent.tool_result",
      "data": {
        "tool_result": {
          "tool_use_id": "call_02",
          "structured_content": [
            {
              "type": "artifact",
              "id": "arti_01h455vb4pex5vsknk084sn02q",
              "version": "1",
              "name": "report.md",
              "path": "/mnt/agents/report.md",
              "mime_type": "text/markdown",
              "size_bytes": 1024
            }
          ],
          "content": [
            {"type": "text", "text": "Saved 1 file(s) as artifacts..."}
          ],
          "is_error": false
        }
      }
    }

    ```


    ## ChangeLog


    ChangeLog
    按日期记录调用方可见的变化。同一天的条目先列影响现有接入的变化，再列新增能力和仅涉及契约的更新。每条说明变化的影响及调用方需要采取的操作；完整输入和输出见对应操作定义。


    ### 2026-12-01


    - **worker 协议版本**：自托管工作轮询新增可选 query 参数 `worker_version`。缺省为版本 0。Poll
    认领最早的兼容工作项；没有兼容工作时返回 204。不兼容的工作项继续留在队列中。


    ### 2026-11-29


    - **`agent.tool_result` 的 `structured_content` 不再回退复制
    `content`**（破坏性变更）：`structured_content`
    现在只携带工具提供的用户向展示内容（如文件或产物卡片、或结构化展示视图）；当工具没有独立展示内容时（包括
    `read`、`read_file`、`write`、`write_file`、`edit`、`bash`、`shell`、`glob`、`grep`
    等纯文本工具、MCP 工具以及没有展示块的失败调用），该字段返回空数组 `[]`。此前只读取 `structured_content`
    的客户端在收到空数组时须回退读取 `content`；此前写入的历史事件仍保留原有 `structured_content`。工具配置的
    `result_hint` 指令在调用成功时仍以 `text` 块形式追加到 `agent.tool_result` 的 `content`
    中（不修改工具提供的 `structured_content`）。


    ### 2026-11-26


    - **内置工具集更名**：内置沙箱工具集由 `default_toolset_<date>` 更名为 `agent_toolset_<date>`，即
    `agent_toolset_20260901` 与 `agent_toolset_20261101`。新建智能体未声明 `agent_toolset`
    时，默认补入 `agent_toolset_20261101`。请求与存量配置中的 `default_toolset_20260901` 仍作为
    `agent_toolset_20260901` 的废弃别名受支持。

    - **自托管环境支持 `agent_toolset_20261101`**：自托管环境现在同时支持
    `agent_toolset_20260901`（含废弃别名 `default_toolset_20260901`）和
    `agent_toolset_20261101`。`read`、`write`、`edit`、`bash`、`glob` 和 `grep` 由
    worker 本地执行，`web_search` 和 `web_fetch` 由平台执行，`save_artifact`
    在自托管环境中仍保持禁用。在自托管会话中使用 `agent_toolset_20261101` 前，请先升级自托管 worker。


    ### 2026-11-25


    - **工具错误详情写入 `structured_content`**：失败的 `agent.tool_result` 没有工具提供的 Display
    块时，`structured_content` 现在直接携带来自 `content` 的原始错误文本，不再返回统一的 `"The tool call
    failed."` 文案。包含 Display 块的结果保持不变，`is_error` 仍用于标记失败。此前为展示错误详情而读取 `content`
    的调用方可以直接渲染 `structured_content`。


    ### 2026-11-24


    - **默认工具集与版本固定**：`POST /v1/agents` 未声明 `agent_toolset` 时（包括省略、空数组或仅含 custom
    / MCP 工具），会在 `tools` 首位补入 `agent_toolset_20261101`（计入 128 项上限）。替换智能体 `tools`
    或设置会话 `agent_overrides.tools` 未包含 `agent_toolset` 时，沿用当前生效或绑定智能体的
    `agent_toolset`（无则补入 `agent_toolset_20261101`）；更新会话传 `tools: []` 仍用于清除覆盖。每个
    `tools` 列表最多声明一个沙箱工具集，混用 `agent_toolset_20260901` 和 `agent_toolset_20261101`
    返回 400 `invalid_parameter_error`。更新缺少 `agent_toolset` 的旧版智能体但未携带 `tools` 时返回
    400 `failed_precondition_error`，需携带 `tools`
    固定工具集。已有智能体版本保持原工具集不变。如需关闭全部内置工具，请声明 `agent_toolset` 并设置 `default_config:
    {enabled: false}`。自托管环境对启用的沙箱工具仍仅支持
    `agent_toolset_20260901`（全部禁用的沙箱工具集会跳过校验）；更新会话时如子智能体工具集不兼容，返回 400
    `failed_precondition_error`。

    - **插件与技能展示文案本地化**：公共 REST 端点现在根据可选请求头 `X-Language`（BCP 47，如 `en-US` 或
    `zh-CN`）渲染插件与技能的展示名称和描述。缺省或传入不支持的语言时仍默认使用
    `zh-CN`，该语言无覆盖文案时回退到基础文案；已有调用方无需修改。


    ### 2026-11-18


    - **会话生效技能**：获取会话的契约新增仅用于详情的 `include=resolved_skills` 选项和可选的顶层
    `resolved_skills`。条目复用现有 `SkillVersion` 模型，包含确切数字 `version`、规范
    `name`、`description` 和 `created_at`，按 `name` 排序。显式请求后的空集合为
    `[]`；不带此选项时省略该字段。未知 `include` 值返回 400 `invalid_parameter_error`。

    - **技能归档包**：技能版本内容的契约新增 `format=markdown|archive`。省略 `format` 或使用 `markdown`
    时，以 `text/markdown` 返回原始 `SKILL.md`；使用 `archive` 时，以 `application/zip`
    返回完整技能包。未知 `format` 值返回 400 `invalid_parameter_error`。


    ### 2026-11-13


    - **自托管工具集兼容性**：创建会话时，如果协调者或子智能体的生效沙箱工具集不是
    `agent_toolset_20260901`，自托管环境会在写入前拒绝请求，返回 400 `invalid_parameter_error`，且
    `param=environment_id`。更新会话覆盖时，如果生效工具集不兼容，包括清除覆盖后恢复了不兼容的继承值，同样在任何写入前拒绝，且
    `param=agent_overrides.tools`。请改选支持的工具集或兼容的托管环境后重试。智能体本身不绑定环境。


    ### 2026-11-11


    - **错误响应 Schema**：所有错误响应定义现在统一引用共享的 `APIError`
    Schema（`#/components/schemas/APIError`），不再按状态码重复声明同构的包装
    Schema。线上负载、状态码、响应头和请求处理行为不变。


    ### 2026-11-10


    - **新增内置工具集**：智能体工具配置与会话智能体覆盖现在接受 `agent_toolset_20261101`，包含
    `read`、`write`、`edit`、`bash`、`glob`、`grep`、`web_search`、`web_fetch`、`save_artifact`。显式选择该名称即可使用新工具，默认仍为
    `agent_toolset_20260901`。自托管环境仍仅支持旧工具集。


    ### 2026-11-09


    - **缺少 MCP 凭据**：创建会话时，如果已启用的插件 MCP 服务器明确声明 OAuth 或 bearer token
    认证，但绑定的凭据库已归档、导致没有匹配的活跃凭据，现在返回 400 `invalid_parameter_error`，且
    `param=resources`，不再返回 `failed_precondition_error`。请在 `resources`
    中改绑包含匹配活跃凭据的未归档凭据库后重试。


    ### 2026-11-05


    - **幂等指纹**：所有接受 `Idempotency-Key` 的操作现在同时核对请求目标、API
    版本和请求体。重试时保持键、目标、版本和请求体不变。基于本次变更前保存的响应重试可能返回 409 而不是重放；确认原请求结果后再使用新键。

    - **更多写操作支持安全重试**：`POST /v1/files`、`PATCH /v1/environments/{id}`、`POST
    /v1/sessions/{id}/events`、`POST /v1/sessions/{id}/resources` 以及凭据单条和批量创建现在接受
    `Idempotency-Key`。使用相同的键、请求目标、API 版本和请求体重试会重放首次保存的响应，不再执行对应事件或写入。

    - **项目 Webhook**：每个项目最多创建 32 个 Webhook，用于订阅资源事件并支持轮换签名密钥。新 Webhook
    初始处于禁用状态，保存返回的签名密钥并配置接收端后再启用。解析通知前须按 Standard Webhooks 规范验证签名，并按事件 ID
    去重；通知可能重复、乱序或丢失。


    ### 2026-11-04


    - **触发器资源**：触发器的 resources 数组复用与创建会话和会话响应相同的 `SessionResource`
    union。触发器的创建和更新操作接受 `github_repository` 条目。共享仓库 Schema 保留可选
    `authorization_token`，实际响应省略该字段。已有 normalized 仓库 URL 缺省 token
    时保留当前凭据，显式空字符串清除凭据。


    ### 2026-11-02


    - **事件流契约**：会话与线程事件流在业务事件之外补充声明已有的 `control` 和 `error`
    帧，让生成的客户端能够解析恢复游标和流错误。线上帧名称、负载和请求处理行为不变，已有客户端无需迁移。

    - **GitHub 仓库资源**：创建会话接受带分支、commit 和挂载路径配置的 `github_repository` 绑定。仓库异步
    provision，Create Session 成功不表示 clone 已就绪。请处理新增的仓库 `session.error` 类型。只写的
    `authorization_token` 输入不会返回，仓库绑定在创建后不能添加、修改或删除。


    ### 2026-10-28


    - **联合类型标题**：带 discriminator 的联合类型引用不再在 `$ref` 旁重复声明变体标题，标题仍保留在被引用的 Schema
    上。这改善了与 OpenAPI 工具的兼容性。Schema 校验、线上负载和请求处理行为均不变。

    - **错误响应与示例**：共享错误响应现在使用可复用的 response 组件，并提供有效示例。请求体、参数和 Schema
    也补充了示例与描述。线上负载和请求处理行为不变。


    ### 2026-10-27


    - **系统提示词文本**：Agent 和 Session 的 system prompt 现在按字面使用。`{{.Date}}`
    等模板样式文本不再被替换，也不再因模板语法被拒绝。依赖日期替换的配置应移除模板变量；仍通过动态消息提供当前时间。


    ### 2026-10-23


    - **凭据主机匹配**：创建或更新环境变量凭据时，现在会校验 `networking.allowed_hosts`。条目只接受精确主机名、单个 IP
    地址、`*.example.com` 通配模式，或仅含主机部分、末尾可带 `/` 的 `http`、`https` URL；保存时只保留 URL
    中的主机名或 IP 地址。访问范围为 `unrestricted` 时也会校验。新写入不再接受 `~regex` 和 CIDR
    网段；存量条目仍可匹配请求，但重新提交名单时须改用支持的格式。


    ### 2026-11-11


    - **文件内容**：不以 `file_` 为前缀、且不是 batch 对象 ID 的文件，现在返回与 `file-extract` 相同的解析文本
    JSON。文件不存在返回 404 `resource_not_found_error`。没有解析文本返回 400
    `failed_precondition_error`。


    ### 2026-10-22


    - **停止完成判断**：事件不再携带事件级 `epoch`。判断状态是否来自某次停止时，改用 `session.status` 新增的
    `data.control_epoch`，它表示本次状态变化所属的会话控制版本：停止后，等待 `data.control_epoch` 不小于停止响应
    `control_epoch` 的 `idle` 或 `terminated` 状态；该字段缺失时通过获取会话接口确认。


    ### 2026-10-21


    - **Token 用量**：会话（`Session`）和线程（`SessionThread`）新增可选字段
    `usage`（`TokenUsage`），记录成功模型调用累计的
    `input_tokens`、`cached_input_tokens`、`output_tokens`、`reasoning_output_tokens`
    与 `total_tokens`，列表项同样返回。新增 `session.usage`
    事件，在会话转为空闲或终止前携带会话级累计用量快照。`usage` 缺失表示未上报用量，不代表用量为零。


    ### 2026-10-14


    #### 触发器


    - **`reuse_session` 更新**：更新保持 `reuse_session` 的触发器时，修改
    `agent_id`、`agent_version`、`environment_id` 或 `resources` 现在返回 400
    `failed_precondition_error`。此前这些修改会被接受，但不会作用到托管会话，该会话沿用创建时的配置。需要修改时，先将
    `session_mode` 切换为 `new_session`，或新建触发器。

    - **平台发起的运行**：平台为托管触发器发起的运行（例如 Dreams 策略的活跃度检查）现在记录 `context.type:
    "system"`，不再记录为归属触发器创建者的 `manual` 上下文。按 `context.type` 分支的客户端须接受 `system`。


    #### 会话事件流


    - **增量预览改为可选**：会话与线程事件流默认不再包含 `agent.delta` 事件。需要继续接收增量预览时，设置新增的
    `include_deltas=true` 查询参数；只消费完整事件的调用方不再接收增量流量。


    - **oneOf 分支标题**：事件流 `itemSchema` 的 oneOf 分支新增 `title`（事件名字面量），供文档 UI
    显示变体名称；仅契约声明更新，请求与线上帧格式不变。


    #### 工具回复


    - **工具确认**：非法确认字段的 `error.param` 使用完整的 `body.events[index].data.field`
    路径。修正响应文档，说明接受 `user.tool_confirmation` 和 `user.custom_tool_result` 请求后返回
    202 和空 JSON 对象；响应行为不变。


    ### 2026-10-12


    - 创建会话时，如果已启用的远程插件 MCP 服务器明确声明 OAuth 或 bearer token 认证，且未配置非空静态
    Authorization header，请求必须绑定包含匹配凭据的凭据库。请求被拒绝后，请在 `resources`
    中绑定凭据库再重试。匿名探测结果本身不会要求绑定凭据库。


    ### 2026-10-10


    #### 自托管 worker 停止


    - **worker 停止**：中断会话在取消完成后可以释放工作项，即使仍保留排队输入。租约释放后，显式继续操作会重新将工作加入队列。使用
    `user.interrupt` 停止会话执行，使用工作项 stop 请求让 worker 停止。

    - **停止完成**：工作项 stop 不传 `final_status` 时进入 `stopping`；worker 取消工具、完成结果回写后提交
    `final_status: completed`，仍忙碌的会话会被取消。空闲 worker 可以直接提交
    `completed`，释放租约但不取消会话；活跃执行或新输入返回 409 `failed_precondition_error`。会话级 work
    token 可以停止自己绑定的工作项，REST 不接受 `force` 或 `reason`。


    #### 工具确认与自定义工具


    - **工具回复**：`always_ask` 工具产生 `agent.tool_use`，等待 `user.tool_confirmation`。使用
    `type: custom` 声明的工具产生 `agent.custom_tool_use`，由客户端执行并提交
    `user.custom_tool_result`。两类回复均通过 `data.event_id` 指定请求，不传
    `session_thread_id`，同一调用以首条有效回复为准。

    - **等待中的线程**：`requires_action` 和 `stop_reason.event_ids`
    标识待返回的确认与自定义工具结果。每个线程收到全部待返回回复后恢复执行，会话级列表汇总所有等待线程。子线程状态、请求和回复出现在会话事件流中，由顶层
    `session_thread_id` 标识所属线程。


    ### 2026-10-09


    - MCP 工具在工具集与单个工具均未设置 `load_mode` 时改为按需加载：模型先获得名称，需要时再加载
    schema。需要保留原加载行为时，设置 `load_mode: eager`，让 schema 随每次请求发送；不支持按需加载的模型仍使用 eager
    加载。

    - `agent_toolset_20260901` 中的 `search_image_by_text` 与
    `search_image_by_image` 采用同一默认规则，其他内置工具仍为 `eager`。


    ### 2026-09-24


    - `project` 插件引用接受 `version:
    "latest"`，每次唤醒时解析为采用版本。省略版本仍在写入时固定为最新发布版本。`official` 引用必须省略版本，任何显式值都返回 400
    `invalid_parameter_error`。


    ### 2026-09-23


    - **提示词校验**：创建和更新会话时，无效的 `agent_overrides.system` 模板返回 400
    `invalid_parameter_error`。

    - **执行事件**：新增 `agent.model_started` 和 `agent.tool_started`
    事件，标记模型请求与工具执行的开始。流式调用在各自首个片段产生 `agent.thinking_started` 和
    `agent.message_started`，非流式调用不产生这两个事件。可用 `agent.model_started` 到首个
    `agent.delta` 计算 TTFT。

    - **配置通知**：并发更新按提交顺序产生 `session.updated`，该事件不标识运行中的执行何时采用新配置。


    ### 2026-09-21


    #### 项目插件


    - **项目插件**：`POST /v1/plugins` 和 `POST /v1/plugins/{id}/versions` 发布不超过 64
    MiB 的 `.zip` 包，返回 201 与插件、版本和校验结果，两者均接受 `Idempotency-Key`。`POST
    /v1/plugins/validate` 只校验而不发布；不可发布的包返回 200 和 `ok: false` 的校验结果。

    - **插件版本与归档**：`GET /v1/plugins/{id}/versions` 按语义版本从新到旧列出，`GET
    /v1/plugins/{id}/versions/{version}/content` 下载 `application/zip`。`POST
    /v1/plugins/{id}/archive` 返回 204，插件退出读取 API，项目内名称释放，已有精确版本引用继续有效。

    - **插件选择**：`GET /v1/plugins` 接受 `scope` 为 `official` 或
    `project`，省略返回两者，`org` 和 `user` 返回 400 `invalid_parameter_error`。`Plugin` 新增
    `scope`、`status` 和 `latest_version`，`version` 仍表示配置写入时固定的版本。

    - **会话插件**：创建和更新接受 `agent_overrides.plugins`，以与 `skills`
    相同的三态语义替换冻结智能体的插件集合。`official` 条目省略 `version`，`project` 条目可以指定已发布版本。


    #### OAuth 路由


    - `MCPOAuthCredential` 和 `CreateVaultOAuthSession` 接受
    `egress_environment_id`，发现、动态客户端注册、令牌交换与后台刷新均经过该环境的代理。空字符串清除绑定；新建时省略表示不绑定，更新时省略保留已有绑定。


    ### 2026-09-20


    - 插件和技能响应新增用于展示的可选 `categories`，未分类时省略，声明的分类包括 `finance`。分类不改变智能体配置。`GET
    /v1/plugins` 和 `GET /v1/skills` 接受 `category` 过滤列表。


    ### 2026-09-19


    - 智能体与会话的 `model.reasoning_effort` 接受 `max`，它仍是所选模型可能忽略的提示。


    ### 2026-09-17


    #### 会话输入与配置


    - **输入容量**：会话已有 50 条待处理输入时，新输入返回 400
    `failed_precondition_error`。消费或撤回释放容量，Interrupt 和 Continue 仍可使用。

    - **会话覆盖**：`agent_overrides` 在 `mcp_servers`、`skills` 之外新增 `tools`、`model` 和
    `system`。`roster` 只能在创建时覆盖，`PATCH` 携带它返回 400 `invalid_parameter_error`。

    - **技能版本**：省略版本在写入时冻结为当前版本，`"latest"` 在每次唤醒时解析，精确版本经过校验后固定使用。同一 `skill_id`
    混用 `"latest"` 和精确版本返回 400 `invalid_parameter_error`。

    - **更新事件**：`session.updated` 仅在实际变化时产生，只携带变更字段：生效智能体快照与覆盖文档，或
    `title`。清空全部覆盖产生空 `agent_overrides` 对象，客户端可安全忽略不识别的事件。


    #### 触发器投递与暂停


    - **复用会话**：定时和手动 `reuse_session`
    运行跳过上次因执行错误停止的空闲会话（`session_failed`）和已满队列（`session_queue_full`）。同一会话连续 3
    次因这两类原因跳过才暂停触发器，其他结果重置计数，已有消息和会话自身重试不受影响。

    - **触发器暂停**：计划运行自动暂停活跃触发器时发送 `trigger.paused` webhook。通过 `data.id` 查询触发器的
    `paused_reason`，普通跳过和手动操作不发送该 webhook。


    #### 契约修正与说明


    - **触发器错误**：`TriggerRun.error` 和 `PausedReason.error` 使用
    `TriggerError`，其仅供展示的 `type` 为开放字符串，包括 `fire_failed`、`session_failed` 和
    `overlap_in_flight`。本次修正 schema 复用 `ErrorType` 的问题，线上负载不变。

    - **补充既有行为**：中断保留待处理输入；触发器更新重新校验未修改的
    `initial_events`；未配置子智能体名单的会话不提供编排工具；重复内置工具集只使用首份声明，不合并配置。请求与响应不变。


    ### 2026-09-15


    - **未知 JSON 字段**：未声明成员现在返回 400 `invalid_parameter_error`，路径如
    `body.unknown_key`，此前会被忽略。调用方应移除请求中的额外成员。

    - **时间过滤**：智能体和会话列表接受
    `created_at_gt`、`created_at_gte`、`created_at_lt`、`created_at_lte` 及对应
    `updated_at_*` 参数。`gt`、`lt` 不含边界，`gte`、`lte` 包含边界。

    - **契约声明**：OpenAPI 从 3.1.0 升级为 3.2.0；`POST /v1/files` 和 `POST /v1/skills` 的
    multipart 文件部分采用无类型 schema 与通配编码的标准声明；事件流通过 `itemSchema` 声明各事件的 `event` 和
    `data`；创建操作共用一份 `Idempotency-Key` 参数。线上格式与请求处理行为不变。


    ### 2026-09-14


    - 非 nullable 的可选请求字段显式传 `null` 现在返回 400 `invalid_parameter_error`，路径如
    `body.name` 或 `body.description`，此前会被视为省略。省略字段表示不修改，清空时使用该字段说明中约定的空值。


    ### 2026-09-13


    - 请求校验现在执行 query、path、header 和 JSON 输入声明的类型、必填、范围、模式、枚举与组合约束。违例返回 400
    `invalid_parameter_error`，校验路径带位置前缀与数组下标，如
    `body.mcp_servers[2].name`、`query.page_size`。此前部分违例被接受，或在后续校验中使用较短路径与不同消息。调用方应按声明约束检查请求，并使用
    `error.type` 与 `param` 判断错误，不匹配消息措辞。

    - 未声明的 `Content-Type` 现在返回 400 `invalid_request_error`，即使请求体可以解析。JSON 操作使用
    `application/json`，上传使用 `multipart/form-data`。


    ### 2026-09-10


    2026-09-09 预告的持久中断行为现已生效。


    - **中断**：空闲会话现在接受中断，返回 202 和 `control_epoch`，而非 400。会话与活跃线程异步停止，响应与
    `user.interrupt` 确认均不代表完成，需通过获取会话接口核对。可选令牌为
    `data.expected_control_epoch`，过期值返回 409
    `conflict_error`；会话仍处于中断状态时，重复中断不推进控制版本。

    - **继续**：`POST /v1/sessions/{id}/continue` 返回
    `control_epoch`，未中断会话保持不变，正在停止或已终止的会话返回 409
    `conflict_error`。请求被接受不代表启动完成，需核对返回控制版本上的 `continue_pending`。

    - **排队输入**：停止后发送的新输入在收尾完成后恢复执行，保留输入本身不会恢复会话，恢复后保持队列顺序。

    - **归档**：运行中的子线程可以归档并取消，会话停止期间也允许操作。父会话未终止时，重复归档子线程返回 204。归档会话在停止期间返回 409
    `conflict_error`，运行期间仍返回 400。


    ### 2026-09-09


    本日公告持久中断契约，执行行为于 2026-09-10 生效。停止完成与恢复规则见该日记录。


    - **控制状态**：线程新增 `interrupted`、`control_epoch`；会话新增
    `stopping`、`interrupted`、`control_epoch`、`continue_pending`；事件可含 `epoch` 与
    `user.interrupt` 确认。

    - **生命周期操作**：契约新增无需请求体的 `POST
    /v1/sessions/{id}/continue`、空闲会话中断，以及停止后新输入恢复执行。可选的预期控制版本在过期时返回 409
    `conflict_error`，省略则针对当前代次。子线程归档取消活跃执行；仍有生命周期任务或活跃线程时，删除会话返回 409
    `conflict_error`。

    - **触发器输入**：`initial_events` 和待处理事件接受可排队用户消息，不接受此 beta
    中的中断命令。`reuse_session` 触发器会恢复已停止的会话。


    ### 2026-09-07


    - **字段错误**：JSON 类型与校验失败使用 `invalid_parameter_error` 和字段路径，union 错误定位到 union
    本身；请求级错误使用不带 `param` 的 `invalid_request_error`。本次修正此前分类错误或路径不完整的字段错误，缺少
    `user.message.data` 和低于下限的 `activity.min_changed_sessions` 现在会被拒绝。

    - **不透明 ID**：资源 ID 不再声明 `pattern` 约束。调用方应移除基于旧模式的校验，其范围未覆盖所有已签发 ID。

    - **MCP 错误**：`SessionErrorType` 新增 `mcp_connection_failed` 和
    `mcp_authentication_failed`，用于初始连接或执行中途失败。凭据自动刷新并重试一次仍被拒绝时报告鉴权失败，其他刷新失败不作为会话错误。`SessionErrorPayload.mcp_server_name`
    标识受影响的服务器，其他类型与旧事件不含该字段，应据此定位而不解析消息。

    - **官方环境**：`GET /v1/environments` 新增 `official_only`，默认 false。


    ### 2026-09-06


    - `listTriggers` 接受 `agent_id`，按所属智能体过滤。


    ### 2026-09-05


    - `listMemoryStores` 和 `listMemories` 从按创建时间升序改为最新在前。依赖旧顺序的客户端需要调整处理逻辑。

    - `GET /v1/agents` 新增 `official_only`，默认 false。


    ### 2026-09-04


    - **仅更新契约声明**：各操作声明可选的 `kimi-api-version` 请求头，线上仍要求 `/v1/files*`
    之外携带，文件端点省略时采用兼容格式。事件流声明已有的 `Cache-Control: no-cache`、`X-Accel-Buffering:
    no` 响应头；共享 429 响应声明已有的 `Retry-After`，仅用于
    `rate_limit_reached_error`。请求处理行为不变。


    ### 2026-09-03


    - **batch 文件**：向会话挂载 `batch` 文件返回 400 `failed_precondition_error`，而非 404
    `resource_not_found_error`，仍不支持挂载。

    - **MCP 请求头**：智能体和会话的 `McpServer` 声明接受只写的
    `headers`，用于非敏感连接请求头。更新时，省略或空请求头保留身份未变的服务器（name、type、URL）的原值；非空整体替换，空字符串值删除键，仅大小写不同的重名请求头会被拒绝。

    - **环境代理**：`EnvironmentProxy.route_all` 将全部出站主机经代理转发，并允许空 `hosts`
    列表。平台内部端点绕过代理；`limited` 下主机白名单不生效，可达性由代理决定。
servers:
  - url: https://api.moonshot.cn
    description: 生产环境
    variables: {}
security:
  - BearerAuth: []
tags:
  - name: 智能体
    description: 管理智能体配置及其版本。
  - name: 会话
    description: 管理会话、线程、资源、消息和事件。
  - name: 文件
    description: 上传、浏览、下载和删除用户文件。
  - name: 产物
    description: 查看已交付的产物，下载指定版本。
  - name: 技能
    description: 管理技能包及不可变版本。
  - name: 工作队列
    description: 经环境工作队列认领并驱动自托管会话工作。
  - name: 环境
    description: 管理执行环境及其配置。
  - name: 凭据库
    description: 管理凭据库、凭据和 OAuth 会话。
  - name: 插件
    description: 列出并查看可用插件。
  - name: 记忆库
    description: 管理记忆库、文件、版本和 Dreams 策略。
  - name: Webhook 通知
    description: 为项目接收端订阅资源变化通知。
  - name: 触发器
    description: 创建、管理和运行触发器。
paths:
  /v1/files:
    post:
      tags:
        - 文件
      summary: 上传文件
      description: >-
        以 multipart 表单数据上传一个文件，并返回其文件记录。


        - **表单**：`file` 部分必填，须携带文件名（或在表单中显式提供 `filename`）。该部分自身的 Content-Type
        可以省略，存储的 MIME 类型将按文件内容与文件名检测。

        - **限制**：单个文件上限 100 MiB 且不能为空。上传后的文件不可修改。

        - **命名**：与现有文件重名上传时，服务器会在存储的文件名上添加后缀，例如 `report (1).txt`。
      operationId: uploadFile
      parameters:
        - $ref: '#/components/parameters/APIVersionHeader'
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              properties:
                file:
                  description: 文件字节内容。
                filename:
                  $ref: '#/components/schemas/UploadFilename'
                purpose:
                  $ref: '#/components/schemas/FilePurpose'
              required:
                - file
            encoding:
              file:
                contentType: '*/*'
              filename:
                contentType: text/plain
              purpose:
                contentType: text/plain
            example: {}
        description: 要上传的文件内容，以及可选的文件名和处理模式。
      responses:
        '201':
          description: 上传文件的记录。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/FileMetadata'
              example:
                id: file_01h455vb4pex5vsknk084sn02q
                filename: report.txt
                mime_type: text/plain
                size_bytes: 15
                created_at: '2026-08-26T12:00:00Z'
                purpose: file-extract
                extract_status: ready
        '400':
          $ref: '#/components/responses/BadRequestErrorResponse'
        '401':
          $ref: '#/components/responses/UnauthorizedErrorResponse'
        '429':
          $ref: '#/components/responses/TooManyRequestsErrorResponse'
        default:
          $ref: '#/components/responses/APIError'
components:
  parameters:
    APIVersionHeader:
      name: kimi-api-version
      in: header
      required: false
      description: >-
        本次请求使用的 API 版本，格式为 `YYYY-MM-DD`。发送 `2026-09-01-beta`
        即使用本文档所述版本。`/v1/files*` 之外必传：未携带请求头将被拒绝并返回 400 `invalid_request_error`；在
        `/v1/files*` 上缺省时选择兼容行为。所有端点对未知取值均返回 400 `invalid_request_error`。
      schema:
        $ref: '#/components/schemas/APIVersion'
      example: 2026-09-01-beta
  schemas:
    UploadFilename:
      type: string
      maxLength: 4096
      description: 上传时显式指定的文件名，覆盖文件部分自身的名称。
      examples:
        - report.pdf
    FilePurpose:
      type: string
      enum:
        - file-extract
        - image
        - video
        - batch
      description: >-
        上传文件的处理用途。默认为 `file-extract`。


        - `file-extract`：文档（包括表格和公式）会解析为供模型使用的 Markdown。内容端点返回一个携带解析出的 Markdown
        的 JSON 对象，而非原始上传内容。图片和视频由媒体解析处理，因此其内容端点不可用。

        - `image`/`video`：跳过文档解析。只有检测为图片或视频的文件才会进行媒体处理。图片不做 OCR，内容端点不可用。

        -
        `batch`：上传文件作为批处理输入。内容端点返回上传的文件；文件在上传时经解析规范化，返回的字节可能与原文件不同。只有上传者本人可以读取或删除。该文件不能挂载到会话。
    FileMetadata:
      type: object
      required:
        - id
        - filename
        - mime_type
        - size_bytes
        - created_at
        - extract_status
      properties:
        id:
          type: string
          description: 文件 ID。
          examples:
            - file_01h455vb4pex5vsknk084sn02q
        filename:
          type: string
          description: 原始文件名（可能带有服务器分配的去重后缀）。
          examples:
            - report.txt
        mime_type:
          type: string
          description: 上传时检测到的 MIME 类型。
          examples:
            - text/plain
        size_bytes:
          type: integer
          format: int64
          description: 文件大小（字节）。
          examples:
            - 15
        created_at:
          type: string
          format: date-time
          description: 上传时间戳。
          examples:
            - '2026-08-26T12:00:00Z'
        purpose:
          $ref: '#/components/schemas/FilePurpose'
          description: 处理用途。
          examples:
            - file-extract
        extract_status:
          $ref: '#/components/schemas/FileStatus'
          description: 当前处理状态。
          examples:
            - ready
      description: 上传到调用方项目的文件元数据。
    APIVersion:
      type: string
      enum:
        - 2026-09-01-beta
      description: 平台当前支持的 API 版本。新的日期版本发布时加入；版本在公告的 Sunset 日期后移除。
    FileStatus:
      type: string
      enum:
        - ready
        - error
      description: |-
        文件的处理状态。

        - `ready`：文件可按指定用途使用。图片或视频解析失败不会改变此状态。
        - `error`：文档解析失败。文件仍可见、可删除，也可以挂载到新的会话。
    APIError:
      type: object
      required:
        - error
      properties:
        error:
          $ref: '#/components/schemas/ErrorObject'
          description: 错误详情。
          example:
            type: server_error
            message: The platform could not complete the request. Retry later.
            request_id: req_01h455vb4pex5vsknk084sn02q
      description: API 错误共用的标准响应体。
      example:
        error:
          type: server_error
          message: The platform could not complete the request. Retry later.
          request_id: req_01h455vb4pex5vsknk084sn02q
    ErrorObject:
      type: object
      required:
        - type
        - message
      properties:
        type:
          $ref: '#/components/schemas/ErrorType'
          description: 来自注册词汇表的机器可读错误类型。
          example: invalid_parameter_error
        message:
          type: string
          description: 人类可读的错误消息。
          example: The `name` parameter is invalid.
        param:
          type: string
          description: 适用时，为与错误相关的请求参数或请求体字段。在 `invalid_parameter_error` 上始终存在。
          example: name
        request_id:
          type: string
          description: 报告错误时使用的请求 ID。每个错误响应都会返回此字段，通常与 `Msh-Request-Id` 相同。
          example: req_01h455vb4pex5vsknk084sn02q
      description: 所有 API 版本共用的机器可读错误详情。
    ErrorType:
      type: string
      enum:
        - invalid_parameter_error
        - invalid_request_error
        - failed_precondition_error
        - authentication_error
        - permission_denied_error
        - resource_not_found_error
        - conflict_error
        - rate_limit_reached_error
        - exceeded_current_quota_error
        - server_error
      description: >-
        已注册的机器可读错误类型，每种客户端恢复策略对应一个。该集合对客户端封闭，可穷尽处理，但响应侧保持开放：客户端必须容忍未来新增的取值（新增取值不属于破坏性变更）。
  responses:
    BadRequestErrorResponse:
      description: >-
        请求未通过校验。具体原因见 `message`：`invalid_parameter_error`
        表示字段错误，`invalid_request_error` 表示请求格式错误，`failed_precondition_error`
        表示资源当前状态不允许执行该操作。
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/APIError'
          example:
            error:
              type: invalid_parameter_error
              message: The `name` parameter is invalid.
              request_id: req_01h455vb4pex5vsknk084sn02q
              param: name
    UnauthorizedErrorResponse:
      description: 凭据缺失或无效。请提供有效凭据后重试。
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/APIError'
          example:
            error:
              type: authentication_error
              message: Provide valid credentials before retrying.
              request_id: req_01h455vb4pex5vsknk084sn02q
    TooManyRequestsErrorResponse:
      description: 调用方触发了速率限制，或已耗尽配额。
      headers:
        Retry-After:
          required: false
          description: >-
            重试前等待的秒数。仅当 `error.type` 为 `rate_limit_reached_error`
            时返回此头；配额错误不会返回。
          schema:
            type: integer
            format: int32
          example: 60
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/APIError'
          example:
            error:
              type: rate_limit_reached_error
              message: Too many requests. Retry after 60 seconds.
              request_id: req_01h455vb4pex5vsknk084sn02q
    APIError:
      description: 意外的错误响应。
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/APIError'
          example:
            error:
              type: server_error
              message: The platform could not complete the request. Retry later.
              request_id: req_01h455vb4pex5vsknk084sn02q
  securitySchemes:
    BearerAuth:
      type: http
      scheme: Bearer
      description: 用于 API 认证的 Bearer token。

````
