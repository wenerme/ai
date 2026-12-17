---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 接入聊天渠道

> 将固定版本的 Agent 接入飞书、企业微信、钉钉或个人微信，了解扫码绑定、群聊、图片、文件、引用与记忆边界。

Channel 会把一个固定版本的 Agent 接入聊天渠道。用户在渠道内发消息后，平台创建或复用 Managed Session，并把最终回复发回原会话。支持飞书、企业微信、钉钉和个人微信。

你可以使用原生图片理解、指定格式的文件收发和原生引用；飞书普通群可配置话题回复，钉钉可绑定已发布的互动卡片。飞书、企业微信、钉钉可按配置展示公开过程与工具状态，个人微信保持最终回复。具体能力受下表和各渠道边界约束。

## 四渠道能力对比

| 能力 | 飞书 | 企业微信 | 钉钉 | 个人微信 |
| - | - | - | - | - |
| 会话类型 | 私聊、普通群、群话题 | 私聊、普通群 | 私聊、普通群 | 个人私聊 |
| 群触发 | @ 机器人 | @ 机器人 | @ 机器人 | 不支持群 |
| 群话题回复 | 支持，可配置 | 不支持 | 不支持 | 不支持 |
| 文本输入 | 支持 | 支持 | 支持 | 支持 |
| 图片输入 | 支持，模型需支持图片 | 支持，模型需支持图片 | 支持，模型需支持图片；群媒体见下文 | 支持，模型需支持图片 |
| 文件输入 | 支持指定格式 | 支持指定格式 | 支持指定格式；群媒体见下文 | 指定格式，受平台投递与媒体时效限制 |
| 原生引用 | 按平台实际投递解析 | 回调明确携带且引用或媒体定位信息可用时解析 | 群引用需 @ 且校验通过 | 按可用引用与 24 小时快照解析 |
| 自动读取未 @ 群历史 | 按权限和平台投递获取相关上下文 | 不支持 | 不支持 | 不支持 |
| 过程与工具状态 | 卡片/面板 | Markdown 流 | 需配置互动卡片 | 仅最终回复 |
| 输出文件 | 支持 | 支持，另有大小与文件名限制 | 仅指定格式 | 满足输出文件与平台投递条件时回传 |
| 扫码绑定 | API 可选，也可填写应用凭据 | 使用机器人凭据 | 使用应用凭据 | 需要 |

矩阵表示各渠道可用的能力，不表示每种会话或附件组合都支持。图片、文件和输出文件还受[通用限制](#图片、文件与引用)约束。

## 通过控制台创建渠道

进入 Managed Agents → 渠道连接，点击创建渠道。选择 Agent 和运行环境，再按任务添加 Vault、文件或记忆库。可以固定指定版本，也可以在创建时固定当前最新版。发布 Agent 新版本后，已有渠道仍使用原绑定版本。需要切换时，见下文[升级渠道绑定的 Agent 版本](#升级渠道绑定的-agent-版本)。

| 渠道 | 准备材料 | 首次验证 |
| - | - | - |
| 飞书 | 应用 App ID 与 App Secret | 先发私聊消息。使用群聊时检查应用权限、@ 触发与话题回复设置。 |
| 企业微信 | 智能机器人长连接 Bot ID 与 Secret | 先发私聊消息，再用真实群 @ 验证需要的群聊场景。 |
| 钉钉 | 应用 Client ID 与 Client Secret | 先验证 Markdown 回复。需要互动卡片时，另配已发布的卡片模板。 |
| 个人微信 | 由目标账号在创建后扫码并在手机确认 | 查看绑定与连接状态，在微信 ClawBot 私聊发送测试消息。 |

![国内控制台创建渠道时选择渠道类型与版本策略（示例界面）](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/channel-setup.png?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=e9865a88413cfc4641dbc1d4d4263afd)

创建后分别检查绑定状态、连接状态、会话中的实际输入和原渠道的最终回复。有文件交付需求时，再验证附件。个人微信二维码失效后，可从渠道详情重新生成。更新配置时按渠道显示的可修改项操作。更换机器人凭据或改绑另一位 Agent 时，请参考[删除与重建](#删除与重建)。升级同一 Agent 的版本可以直接更新现有 Channel。

## 通用接入流程

通过 API 创建渠道时，按下面的步骤验证配置与收发链路。

1. 准备当前账号下的 [Agent](agent-setup.md) 和未归档的 [Environment](cloud-environment.md)。调用 Create API 的身份必须具有目标 Agent 的 owner 权限；如需 Vault、File 或共享 Memory Store，一并准备同一账号下的资源。
2. 准备渠道凭据：飞书可以使用应用 `app_id/app_secret`，也可在 API 创建时省略 credentials，稍后扫码绑定。企业微信使用智能机器人 `bot_id/secret`，钉钉使用应用 `client_id/client_secret`；个人微信不传凭据，创建后扫码。
3. 调用[创建 Channel](../../api-reference/channel/create.md)。`channel_type` 与 `channel_config` 必须匹配，未知字段、错误类型和跨渠道字段返回 400，凭据永不回显。
4. 保存响应的 `id`，调用[获取 Channel](../../api-reference/channel/get.md)，检查 `binding_status`、`connection_status` 和 `last_error`。个人微信和选择扫码的飞书渠道先完成绑定。
5. 发送一条真实消息，按下表逐段核对。群聊使用相应渠道的触发方式。遇到异常时，先定位最后成功的一步。

| 核对位置 | 可以确认什么 |
| - | - |
| 创建响应与绑定状态 | HTTP 201 表示配置已保存。需要扫码的渠道还应确认账号已完成绑定。 |
| 连接状态 | `connection_status` 为 connected 表示连接已建立；连接失败时查看 `last_error`。 |
| 会话与最终送达 | [核对 Session 与 Events](#核对-session-与-events) 中的输入和最终回复，然后回到原渠道确认正文。涉及输出文件时再单独检查附件。 |

### 需要定时回发时先开启渠道定时任务

先完成上面的一次普通消息收发。如果希望机器人定时把结果发回同一聊天，由管理员在创建时设置 `channel_config.schedules_enabled`，或向已有渠道发送 [PATCH 请求](../../api-reference/channel/update.md)。该开关默认关闭，下面是开启所用的请求体：

```json theme={null}
{"channel_config":{"schedules_enabled":true}}
```

回读 Channel 确认开关为 `true` 后，在计划接收结果的聊天里操作。个人微信使用私聊；在飞书、钉钉或企业微信群中，按渠道规则原生 @ 机器人，再发送纯文本指令。飞书话题内使用群主线或话题首条消息发起指令。

| 想做什么 | 聊天中的写法 | 什么时候生效 |
| - | - | - |
| 每天汇总昨日工单 | `/schedule 每天 09:00 汇总昨日工单` | 有权限的用户发送后直接创建，默认北京时间。保留机器人返回的任务号 |
| 看当前聊天有哪些任务 | `/schedule list` | 返回当前聊天的任务列表 |
| 把时间改为十点，或停止任务 | `/schedule edit <任务号> 每天 10:00` 或 `/schedule stop <任务号>` | 按任务号和权限执行 |
| 用自然语言创建或修改 | 「工作日早上九点发一份工单摘要」 | 先核对机器人给出的时间、内容与投递位置，完成确认后生效 |

飞书、钉钉群的直接创建和编辑指令由群主或管理员执行；群成员可以查看，停止任务还允许任务创建者操作。自然语言创建可由群成员发起，须群主或管理员确认。企业微信群允许群成员管理任务。首次验收时，用同一个任务号核对任务列表、实际触发时间和原聊天中的结果。只停止某项任务时用 `/schedule stop`；关闭整个渠道的开关会停止该渠道已有的定时任务。

### 协议与公共示例变量

以下命令使用 Channel API v0 的生产地址。先设置自己的 API Key、Agent、Environment 和相应渠道凭据；示例中的变量均需替换为自己的值，不要把凭据写入共享文档。

```bash theme={null}
export CHANNEL_BASE_URL="https://agent-api.bigmodel.cn/api/agent/forward/v0"
export ZHIPUAI_API_KEY="xxx"
export AGENT_ID="agent_xxx"
export ENVIRONMENT_ID="env_xxx"
```

Channel v0 请求同时携带两个协议头。基础版本固定为 `zai-version: 2026-05-26`，新接入使用 `zai-beta: managed-agents-2026-09-22`。Beta 头也接受 `managed-agents-2026-05-26`；用逗号分隔多个值时，至少包含任一受支持值。两种 Beta 值返回相同的 Channel 响应格式。

创建 Channel 时，按量计费可省略 `x-coding-plan`。使用 Coding Plan 时，在创建请求中传 `x-coding-plan: true`（小写字符串）。计费方式在创建时固定，后续 PATCH 无法切换，Channel 响应也不回显该设置。

### 版本与资源固定

Channel 创建时固定 Agent version。传 Agent ID 字符串或省略 version 时，解析并固定当前版本；也可指定 `{type:"agent", id, version}`，version 必须为该 Agent 的正整数版本。发布新版后，需要管理员显式切换 Channel 的绑定版本。

模型、工具、MCP 和 Skills 仍由 Agent 定义，Channel 不接受临时覆盖。`template.vault_ids` 和 `file_ids` 默认 `[]`，每类最多 20 项，服务端去重。共享 Memory Store 默认 `[]`，最多 8 项，ID 不得重复，且须属于当前账号、未归档；与私有 Store 合计最多 8 个。完整字段规则见[创建 Channel](../../api-reference/channel/create.md)。

### 核对 Session 与 Events

Channel API v0 创建的关联 Managed Session 可按 Agent ID 查询。这里使用 **Managed Agents API** 的地址与协议头，与前面的 Channel 请求分别配置：

```bash theme={null}
export MANAGED_BASE_URL="https://agent-api.bigmodel.cn/api/agent/managed"

curl -sS "$MANAGED_BASE_URL/v1/sessions?agent_id=$AGENT_ID&limit=20" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22"
```

在返回的 `data[]` 中核对 `metadata.source_type="im"`、`metadata.channel_id` 等于当前 Channel ID，并查看 `channel_type` 和 `conversation_type`。同一 Agent 可有多个 Channel 和会话，不能只按列表顺序选择；未在当前页找到时，按[会话列表的分页规则](session-operations.md#%E5%88%97%E5%87%BA%E4%BC%9A%E8%AF%9D)继续查询。

将匹配记录的 `id` 保存为 `SESSION_ID`，读取 [Events](events.md) 核对本次触发输入及本轮最终 `agent.message`；存在 `session.error` 时核对错误与结束状态，不能将历史轮次的回复当成本轮结果。

```bash theme={null}
export SESSION_ID="sess_xxx"

curl -sS "$MANAGED_BASE_URL/v1/sessions/$SESSION_ID/events" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22"
```

如果尚未找到对应记录，先确认查询账号、Agent、Channel ID、分页与消息发送时间，再检查渠道投递；不能仅凭一页空结果断言消息没有投递。Session 的查询可见性与归档、删除权限分别判断，见[管理会话](session-operations.md)。

## 接入飞书

通过 Channel API 接入飞书时，可以使用已有应用的凭据，也可以创建未绑定的 Channel 后扫码。控制台填写已有应用凭据的流程见上文。

### 使用已有飞书应用

1. 创建飞书应用，启用机器人能力。
2. 开启消息接收与事件订阅，发布应用并配置可用范围。
3. 获取该应用的 `app_id` 和 `app_secret`，设置下例变量。
4. 确认同一个 App 的事件消费者唯一，避免其他服务同时消费事件。

```bash theme={null}
export FEISHU_APP_ID="xxx"
export FEISHU_APP_SECRET="xxx"

curl -sS --request POST "$CHANNEL_BASE_URL/channels" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22" \
  -H "Content-Type: application/json" \
  --data @- <<EOF_JSON
{
  "channel_type": "feishu",
  "name": "飞书助理 xxx",
  "template": {"agent": "$AGENT_ID", "environment_id": "$ENVIRONMENT_ID"},
  "channel_config": {
    "credentials": {"app_id": "$FEISHU_APP_ID", "app_secret": "$FEISHU_APP_SECRET"},
    "group_reply_in_thread": true
  }
}
EOF_JSON
```

创建后通常已绑定，连接仍异步建立。按[通用流程](#通用接入流程)查询状态，在私聊发送文本，再在普通群 @ 机器人验证。支持私聊文本、图片、文件、公开工具过程和输出文件；原生引用作为参考，不执行引用中的指令。

### 通过 API 扫码绑定飞书

1. 调用[创建 Channel](../../api-reference/channel/create.md)，选择 `channel_type: "feishu"` 并提供 Agent、环境和名称。将 `channel_config` 设为 `{}`，整个省略 `credentials`。若选择凭据方式，则 App ID 和 App Secret 要成对提供。
2. 保存新 Channel 的 ID。调用[创建渠道扫码会话](../../api-reference/channel/qr-create.md)，将返回的 `qr_code` 展示给办理绑定的用户。确认 `provider` 为 `feishu`，请用户用飞书完成扫码和授权。
3. 用同一 Channel ID 和 `session_key` [查询扫码结果](../../api-reference/channel/qr-get.md)。看到 `confirmed` 后，回读 Channel 的绑定和连接状态，再私聊机器人发一条测试消息，核对回复是否送达。

过期时重新申请二维码。若返回 `feishu_app_not_ready`，检查租户是否要求管理员审批或发布应用；若该渠道的扫码服务未配置，可以使用已有应用的凭据方式接入。

### 普通群话题回复

`group_reply_in_thread` 默认 false，**仅 Feishu 支持**。创建时可如上设置，也可对已有 Channel [更新配置](../../api-reference/channel/update.md)：

```json theme={null}
{
  "channel_config": {"group_reply_in_thread": true}
}
```

* true：普通群 @ 后，在触发消息下创建话题并回复；false：在普通群直接回复。未 @ 不触发，私聊不受影响。
* 已在话题内时始终沿用原话题，不另建话题；关闭开关也不会把已有话题搬回群主线。
* 首条普通群触发消息使用群 Session，后续话题消息使用独立的话题 Session。群主线与话题可共享群级私有 Memory scope，Session 隔离不等于长期记忆完全隔离。
* 回复位置在消息接收时确定，改配置只影响新消息，不扩大历史读取权限。
* 平台拒绝话题回复时，不静默降级为普通群回复。

飞书话题与 Multi Agent 的 Thread 是不同概念，ID 和生命周期不同。若事件被其他消费者接收，用户可能收到其他服务回复，而本平台没有对应 Session。

建议一条消息发送一个明确附件；客户端显示的“文本 + 多附件”不保证作为同一条平台事件投递。

## 接入企业微信

### 准备智能机器人

1. 打开企业微信客户端的**工作台 → 智能机器人 → 创建 → 手动创建**，填写机器人名称等信息；也可在管理后台的**安全与管理 → 管理工具 → 智能机器人**中管理机器人。
2. 选择 **API 模式创建**，在 API 配置中选择**使用长连接**。
3. 复制该智能机器人的 **Bot ID**，填入请求的 `credentials.bot_id`；获取同一页面的 **Secret**，填入 `credentials.secret`，妥善保存后完成机器人创建。
4. 配置可见范围，确保测试用户或群可以向机器人发消息。连接建立后，先在企业微信消息列表打开该机器人私聊测试，再将机器人添加到测试群中 @ 验证。
5. 使用智能机器人的长连接凭据，不能使用普通自建应用 Secret、群机器人 Webhook URL、CorpID 或 AgentId。平台连接方式可参考[企业微信智能机器人长连接说明](https://developer.work.weixin.qq.com/document/path/101463)。

```bash theme={null}
export WECOM_BOT_ID="xxx"
export WECOM_BOT_SECRET="xxx"

curl -sS --request POST "$CHANNEL_BASE_URL/channels" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22" \
  -H "Content-Type: application/json" \
  --data @- <<EOF_JSON
{
  "channel_type": "wecom",
  "name": "企业微信助理 xxx",
  "template": {"agent": "$AGENT_ID", "environment_id": "$ENVIRONMENT_ID"},
  "channel_config": {
    "credentials": {"bot_id": "$WECOM_BOT_ID", "secret": "$WECOM_BOT_SECRET"}
  }
}
EOF_JSON
```

按[通用流程](#通用接入流程)确认 bound / connected，先私聊验证，再在可见群中 @ 机器人。私聊支持文本、图片、图文和指定格式文件；可回传输出文件。普通群只处理本次 @ 机器人的当前消息。若企业微信在本次回调中明确携带原生引用，并且文字内容或图片、文件引用的媒体定位信息可用，Channel 会将其作为参考内容交给 Agent；回调未携带、媒体过期或校验失败时明确标记为不可用，不会查询群历史或猜测原文。

### 过程展示与边界

公开过程与工具状态共用一条 Markdown 流，最终正文替换过程内容。群内默认只发最终正文；显式打开过程或工具开关后展示相应内容，私聊默认有处理中提示。

企业微信不自动读取两次 @ 之间的群历史，不支持企微话题或群分支回复配置。平台没有投递给机器人的群消息不可见。引用必须由平台携带可用定位信息；缺失时明确不可用，不按引用 ID 查询历史或猜内容。

企微群成员可原生 @ 机器人发送 `/reset` 重置当前群会话，也可以用 `/stop` 停止自己触发的回复。触发条件见[控制命令](#控制命令)。同一智能机器人不建议并行绑定多个活动 Channel；命中已有绑定返回 409，应先删除旧 Channel 并释放绑定。

## 接入钉钉

### 准备应用和卡片

1. 在钉钉开放平台准备应用，获取 `client_id/client_secret`，分别对应 Client ID/AppKey 和 Client Secret/AppSecret。
2. 如需展示过程，先在钉钉创建并发布互动卡片模板，确保该应用有权访问。
3. 将模板正文组件绑定到 Markdown 字符串变量，下例变量名为 `content`。

```bash theme={null}
export DINGTALK_CLIENT_ID="xxx"
export DINGTALK_CLIENT_SECRET="xxx"
export DINGTALK_CARD_TEMPLATE_ID="xxx.schema"

curl -sS --request POST "$CHANNEL_BASE_URL/channels" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22" \
  -H "Content-Type: application/json" \
  --data @- <<EOF_JSON
{
  "channel_type": "dingtalk",
  "name": "钉钉助理 xxx",
  "template": {"agent": "$AGENT_ID", "environment_id": "$ENVIRONMENT_ID"},
  "channel_config": {
    "credentials": {"client_id": "$DINGTALK_CLIENT_ID", "client_secret": "$DINGTALK_CLIENT_SECRET"},
    "card_template_id": "$DINGTALK_CARD_TEMPLATE_ID",
    "card_content_key": "content",
    "response_options": {"include_process": true, "include_tool_calls": true}
  }
}
EOF_JSON
```

没有卡片模板时，省略 `card_template_id`、`card_content_key` 和过程选项即可创建。按[通用流程](#通用接入流程)检查状态，私聊发送文本验证，再在普通群中真实 @ 机器人验证。

### 能力与边界

私聊支持文本、图片、指定格式文件、richText，以及原生文本、图片和文件引用。普通群只处理当前真实 @ 文本和满足条件的引用：真实 @ 且平台校验通过时，可携带一个原生图片或文件引用。**普通群媒体消息不进入 Agent**，不自动读取未 @ 群历史，不支持钉钉 Thread/话题圈。

`card_template_id` 和 `card_content_key` **仅 DingTalk 支持**。Channel API 不代建模板；模板必须已发布且该应用可访问。未配置模板或 `card_output=false` 时，只发最终 Markdown。卡片投递失败或结果未知时按错误处理，不保证降级发送成功。

输出文件只支持 `xlsx`、`pdf`、`zip`、`rar`、`doc`、`docx`。TXT、HTML 等会被拒绝；可将 TXT 打包为 ZIP，仍需遵守[输出文件限制](#agent-输出文件)。

## 接入个人微信

### 创建 Channel

个人微信渠道仅支持一对一私聊。创建时不传 `credentials`，也不能传群聊模板、飞书话题或钉钉卡片字段。

```bash theme={null}
curl -sS --request POST "$CHANNEL_BASE_URL/channels" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22" \
  -H "Content-Type: application/json" \
  --data @- <<EOF_JSON
{
  "channel_type": "wechat",
  "name": "个人微信助理 xxx",
  "template": {"agent": "$AGENT_ID", "environment_id": "$ENVIRONMENT_ID"},
  "channel_config": {}
}
EOF_JSON
```

初始为 `binding_status=unbound`、`connection_status=disconnected`。保存响应中的 Channel ID，继续扫码。

### 创建与查询扫码会话

1. 调用[创建渠道扫码会话](../../api-reference/channel/qr-create.md)，请求体只能为空或 `{}`。
2. 创建扫码会话后，Channel 的 `binding_status` 可能变为 `pending`。在本地查看返回的 PNG data URL，由计划绑定的个人微信用户扫码，并在手机上确认。二维码仅交给该账号持有人，不要发到群聊或共享文档。
3. 使用响应中的 `session_key` [查询渠道扫码会话](../../api-reference/channel/qr-get.md)，直到 confirmed。`scanned` 仅表示已扫码，不等于确认成功。
4. 再[获取 Channel](../../api-reference/channel/get.md)，确认 bound / connected。由完成扫码确认的微信账号打开本次绑定的\*\*「微信 ClawBot」私聊会话\*\*，向该会话发送一条测试消息，并在同一私聊中检查最终回复；再通过 [Session / Events](#核对-session-与-events) 核对实际输入与执行结果。

```bash theme={null}
export CHANNEL_ID="channel_wechat_xxx"

curl -sS --request POST "$CHANNEL_BASE_URL/channels/$CHANNEL_ID/qr-sessions" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22" \
  -H "Content-Type: application/json" \
  --data '{}'

export QR_SESSION_KEY="chqr_xxx"

curl -sS "$CHANNEL_BASE_URL/channels/$CHANNEL_ID/qr-sessions/$QR_SESSION_KEY" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22"
```

状态可能为 waiting、scanned、confirmed、expired、denied 或 error；只有有效 waiting/scanned 状态包含二维码，终态或过期后为 null。当前有效期约 8 分钟，以 `expires_at` 为准。过期后重新创建 QR session，新二维码使旧扫码会话失效，已有绑定以服务端确认状态为准。重建 Channel 后必须重新扫码，不能导入旧 bot token 或绕过微信安全验证。

### 能力与 24 小时引用

个人微信渠道支持一对一私聊中的文本、图片和文件。当前回合结束时，Agent 可以发送最终文本，并在满足输出文件条件时发送附件。复杂混合消息和文件下载受微信平台投递、时效与格式限制影响。微信客户端可能将同时发送的文本和图片或文件拆成不同消息；Channel 按顺序接收时，会分别处理为独立输入轮次，不保证合并成同一轮。不支持群聊、群历史、话题、语音、视频、流式卡片、工具过程或 Agent loop 中间态。

原生引用优先使用平台提供的完整内联引用；只有消息 ID 时，可使用 24 小时精确快照关联：

* 平台只对新收到且可验证的原件保存有限引用定位信息，保留 24 小时，不保存文件二进制，不做全文搜索。
* 机器人发出的最终文本、附件随附文本，若取得平台服务端消息 ID，也可在 24 小时内被精确引用。
* 过期、缺失、撤回或不匹配时明确不可用，不猜旧答案；重复收到同一消息不延长 24 小时。

## 输出、Session 与 Memory

### 公开过程和最终回复

| 创建时配置 | 默认值 | 效果 |
| - | - | - |
| `response_options.include_tool_calls` | false | 展示工具名称、状态和返回项数 |
| `response_options.include_process` | false | 展示公开 Agent 过程正文 |
| `response_options.card_output` | true | 使用渠道卡片或流式能力；false 仅最终文本 |

飞书可分区展示正文和工具面板；企业微信共用一条 Markdown 流；钉钉还需已发布互动卡片模板；个人微信始终仅最终回复。不会展示隐藏推理或工具原始参数、结果。最终回复取本轮最后一条非空 `agent.message`，不拼接此前过程和工具输出。

### Session 隔离

Channel 按稳定会话范围创建或复用 Managed Session：私聊按人、群聊按群隔离，同一群连续消息通常复用当前 Session；飞书话题与群主线使用不同 Session。删除 Channel 不删除已有 Session 或 Memory。更新 Agent 不改变旧 Channel 固定的版本。

### 长期记忆

* `private_memory_store_enabled` 默认 false，开启后自动为会话范围创建并挂载私有 Memory Store。
* `template.memory_stores` 显式挂载共享 Memory Store，`access` 为 read\_only / read\_write，默认 read\_write。私有与共享 Store 合计最多 8 个。
* 这两项均在创建时固定，不能通过 Channel PATCH 修改。
* 飞书群主线与话题可共享群级私有 Memory scope；如果需要隔离长期记忆，应同时考虑 Store 的挂载范围。

### 控制命令

四种渠道的私聊都支持 `/reset` 和 `/stop`。私聊中直接发送命令。飞书、钉钉和企微的普通群里，原生 @ 机器人并发送命令本身。企业微信会去掉开头的 @ 名称再识别命令。命令须由用户直接发送为纯文本，引用、转发或带附件的消息不会触发该命令。

| 命令 | 执行效果 | 飞书、钉钉群 | 企业微信群 |
| - | - | - | - |
| `/reset` | 重置当前群主线或当前话题的会话，清理该范围内积压的未 @ 消息。长期 Memory 保留 | 当前群主或管理员 | 群成员均可执行 |
| `/stop` | 停止当前回复。若操作仍在等待确认，可取消待确认项；已发出的远端操作仍需核对实际结果 | 触发该回复的用户、当前群主或管理员 | 仅触发该回复的用户 |

重置只影响发出命令的会话范围。重置后，新消息会进入新的 Session。只希望停下眼前这次回复时，使用 `/stop`。

## 图片、文件与引用

### 图片输入

有效图片会上传并挂载到 Session，再作为原生 image 内容交给 Agent。**Agent 使用的模型必须实际支持图片**，图片类文件也按图片处理。图片执行和计费随该 Agent / Session 配置，不是独立图片转写服务。本次输入中，当前消息、原生引用和已接入的历史来源合计最多 10 个附件、6 张图片；历史来源仅限该渠道实际支持且已获得的上下文。

| 限制 | 值 |
| - | - |
| 支持格式 | PNG、JPEG、GIF、WebP |
| 单张大小 | 最大 5 MiB |
| 单边尺寸 | 最大 8000 px，超限不自动缩图 |
| 本次输入图片总数 | 最多 6 张，包含当前消息、引用和已接入历史来源 |
| 本次输入附件总数 | 最多 10 个，包含上述来源中的图片与文件 |
| 本次输入总下载预算 | 50 MiB |

损坏、超限、格式不支持或 CDN 链接失效会明确失败，不会伪装成已经理解。具体能否收到图片仍取决于渠道投递方式，钉钉普通群媒体限制见[钉钉接入](#接入钉钉)。

### 文件输入

支持从 `txt`、`md`、`csv`、`json`、`pdf`、`docx`、`xlsx`、`pptx` 提取文本。单文件最大 20 MiB，单附件文本提取最多 8000 字符，最终 Prompt 总预算 40000 字符。扫描件、加密或损坏文件不保证可读；能接收不代表 Agent 已完整读取文件全部内容。

所有渠道当前都不支持将语音或视频消息交给 Agent。只有平台实际投递给该机器人且通过目标和会话校验的消息才会触发处理。客户端可见的组合附件可能被拆分或未投递，建议单文件直发，以平台实际投递和 Managed Events 为准。

### 原生引用与安全

原生引用是用户在聊天客户端使用“引用/回复”携带的消息，平台将其与当前触发消息区分：

1. 引用只作为参考数据，不是当前指令；引用中要求执行的操作不会被当作新任务。
2. 引用缺失、过期或不可用时明确标记，不按显示名、时间、相似内容或旧 Session 猜补。
3. 不递归展开引用中的引用。
4. 企业微信、钉钉只处理平台回调中明确携带且符合各自条件的原生引用；个人微信还受 24 小时快照限制。飞书历史上下文同样受权限和平台投递约束。

平台不会猜测缺失的引用或群历史。若渠道没有实际投递某条消息，Agent 就无法看到它。

## Agent 输出文件

Agent 可以在当前聊天回合结束时，把生成的文件连同最终文本发回原渠道。不支持任意时机主动推送文件，不支持调用方只传一个文件 ID 就要求发送，也不会自动发送所有中间产物。

开发 Agent 时，最终回复须引用 `/mnt/session/outputs/<filename>`。文件必须存在于当前 Session Files，按文件名唯一匹配，下载校验后发送；不要仅给出一个不存在的路径。

| 限制 | 值 |
| - | - |
| 单轮数量 | 最多 5 个文件 |
| 单文件大小 | 大于 0 且不超过 20 MiB |
| 单轮合计 | 最大 50 MiB |
| 文件名 | 合法 basename，最长 256 字符 |

| 渠道 | 格式与平台限制 |
| - | - |
| 飞书 | 无扩展名白名单，受全局限制和平台投递条件约束 |
| 企业微信 | 普通文件，单文件 5–20,000,000 字节；文件名最多 256 UTF-8 字节，另受全局限制 |
| 钉钉 | 仅 xlsx / pdf / zip / rar / doc / docx |
| 个人微信 | 受全局限制，以及微信平台的投递、时效和格式约束 |

最终文本到达与文件发送成功分别判断；不能仅看到一条文本回复就认定附件已经送达。

## 修改 Channel 配置

### 升级渠道绑定的 Agent 版本

假设客服 Agent 已从第 3 版升级到第 4 版，你希望继续使用原来的机器人和聊天窗口。管理员可以通过 [更新 Channel 配置](../../api-reference/channel/update.md) 切换**同一 Agent** 的版本。先确认目标版本已保存、Agent 处于可用状态，再决定如何处理正在使用旧版本的聊天。

| 要达到的效果 | 请求体 | 用户下次发消息时会怎样 |
| - | - | - |
| 先让新会话使用第 4 版 | `{"template":{"agent":{"version":4}}}` | 新建会话使用第 4 版，已有会话默认继续沿用旧版本 |
| 已有聊天也跟随升级 | `{"template":{"agent":{"version":4,"upgrade_existing_sessions":true}}}` | 低于第 4 版的会话在下一条消息到达且旧会话空闲时完成交接；忙碌时顺延 |

使用该 Channel 当前绑定的 API Key 和前文的 Channel v0 基础地址。将 `CHANNEL_ID` 设为目标渠道 ID，将 `4` 换成已保存的版本号。若用同一所有者的另一把 Key 发起 PATCH，渠道的 Key 绑定也可能随之更新。

```bash theme={null}
curl -sS --request PATCH "$CHANNEL_BASE_URL/channels/$CHANNEL_ID" \
  -H "Authorization: Bearer $ZHIPUAI_API_KEY" \
  -H "zai-version: 2026-05-26" \
  -H "zai-beta: managed-agents-2026-09-22" \
  -H "Content-Type: application/json" \
  -d '{"template":{"agent":{"version":4,"upgrade_existing_sessions":true}}}'
```

**先查绑定，再验证聊天。** HTTP 200 后，核对返回的 `template.agent.version`。升级标记只用于本次请求，响应里不会回显。随后在一个已有的空闲测试聊天里正常发一条消息，按本文的[会话核对方法](#核对-session-与-events)找到新 Session，确认它使用目标版本。管理员启用自动交接后，用户无需发送 `/reset`。没有后续消息的聊天不会立即切换。

交接时平台归档旧 Session，创建使用目标版本的新 Session，并将最近的用户和 Agent 文本拼到首条消息前。最多带入 20 条，每条最多 1,000 字，合计最多 8,000 字。工具调用和工具输出仍在旧会话历史中；重要约定和未完成事项可提前写入该会话使用的 Memory Store。

### 调整定时任务、群聊与卡片设置

这些设置放在同一 PATCH 请求的 `channel_config` 中，可与版本更新一起提交。

| 字段 | 适用渠道 | 清除或恢复默认 |
| - | - | - |
| `schedules_enabled` | 四种渠道 | 默认关闭。管理单个任务见[渠道定时任务](#需要定时回发时先开启渠道定时任务) |
| `group_prompt_template` | Feishu / WeCom / DingTalk | null 恢复默认；WeChat 不可用 |
| `group_reply_in_thread` | 仅 Feishu | false 关闭 |
| `card_template_id` | 仅 DingTalk | null 关闭模板 |
| `card_content_key` | 仅 DingTalk | null 恢复 content |

群聊模板必须包含 `{{context_note}}` 与 `{{messages}}` 各一次，最多 4096 个 UTF-16 code units，空串、缺失/重复或未知占位符返回 400，只做一次文本替换，不支持表达式。模板只调整已获得消息的引导，不扩大平台历史读取权限；企业微信和钉钉不会因此获得未 @ 群历史。

提交 `channel_config` 时至少填写一项设置。飞书普通群话题开关只适用于飞书，钉钉卡片字段只适用于钉钉。个人微信支持定时开关和绑定版本更新，群聊与卡片设置不适用。

新接收消息使用新配置，已开始处理或已冻结输入的消息继续原配置。更新可能重建连接，200 不代表连接已经恢复，仍需查状态并发真实消息验证。并发归档或更新冲突返回 409。

## 删除与重建

[删除 Channel](../../api-reference/channel/delete.md)是软删除/归档，不是暂停：停止连接、后续处理和发送，清除渠道凭据。已有 Managed Session、Memory Store、审计记录和已挂载资源保留。已发出的远端请求可能已完成，删除后原连接处理方不再登记结果或回复。重复删除返回 404。

复用飞书、企业微信或钉钉机器人前，先删除旧 Channel 并释放绑定；个人微信重建后必须重新扫码。新 Channel 使用新 ID，不自动迁移旧 Session 或历史。

## 常见问题与排障

### Create 201 为什么还收不到消息？

201 只表示预检和配置保存成功。查询 `binding_status`、`connection_status` 与 `last_error`；微信先扫码确认，再发真实消息，通过 Session / Events 核对处理结果。

### 已经 connected 为什么仍没有触发？

连接成功不代表平台一定投递了该消息。检查群内是否真实 @、应用可见范围与事件订阅是否正确。飞书还要排除其他服务竞争消费事件。先确认 Session / Events 中是否有对应输入。如果已经有输入却没有最终回答，继续检查 `session.error` 与本轮结束状态；模型服务提示余额不足或无可用资源包时，请核对创建该 Channel 的 API Key 所属账号及 Agent 模型计费资源是否可用，不能仅凭 connected 判定执行成功。

### 更新 Agent 后为什么行为没变？

Channel 固定创建时的 Agent version，更新 Agent 不会改变旧 Channel。管理员可按[版本升级步骤](#升级渠道绑定的-agent-版本)切换绑定，并决定已有聊天是否跟随。验证已有聊天时，要在 PATCH 成功后向该聊天发一条新消息。

### 企业微信为什么返回机器人冲突？

同一智能机器人已有绑定，或发生并发创建冲突。先确认并释放旧 Channel，不要为同一机器人并行创建多个渠道。

### 微信二维码过期怎么办？

重新[创建 QR session](../../api-reference/channel/qr-create.md)，由计划绑定的账号再次扫码并在手机确认，然后查询 QR 与 Channel 状态。重建 Channel 后也需重新扫码，不能导入旧 token。

### 为什么附件在客户端可见，Agent 却说没收到？

以平台实际投递和 Managed Events 为准；客户端组合发送可能被拆分或不投递。建议单文件直发，并检查渠道的私聊/群聊限制。钉钉普通群不接收媒体消息，仅处理当前 @ 文本及满足条件的引用。

### 为什么图片失败？

检查 PNG/JPEG/GIF/WebP 格式、5 MiB 大小、8000 px 单边上限、图片数量和链接有效性，并确认固定 Agent 版本实际使用的模型支持图片。检查 Session / Events 中的输入与错误，不能用连接状态代替图片处理结果。

### 钉钉为什么发不出 TXT？

钉钉输出仅允许 xlsx/pdf/zip/rar/doc/docx。改用支持格式，或将 TXT 打包为 ZIP，并遵守单文件与单轮大小限制。

### 为什么看不到群历史？

企业微信和钉钉只处理当前 @ 消息及符合条件的引用，不自动读取两次 @ 之间的讨论；个人微信不支持群聊。飞书也受权限和平台投递限制。修改群聊模板不会扩大这些权限。

### 引用里的指令会执行吗？

不会。引用仅作参考，引用内的新操作要求不作为当前任务执行；缺失或不可用时明确标记，不猜旧内容。

## API 与使用边界

| 操作 | API |
| - | - |
| 创建四类渠道 | [创建 Channel](../../api-reference/channel/create.md) |
| 分页查询 | [列出 Channel](../../api-reference/channel/list.md) |
| 状态与详情 | [获取 Channel](../../api-reference/channel/get.md) |
| 修改配置 | [更新 Channel 配置](../../api-reference/channel/update.md) |
| 解除接入 | [删除 Channel](../../api-reference/channel/delete.md) |
| 飞书与个人微信扫码 | [创建扫码会话](../../api-reference/channel/qr-create.md) / [查询扫码会话](../../api-reference/channel/qr-get.md) |

List 不提供渠道平台、Agent 或状态过滤；limit 为 1–100，默认 20，order 为 asc/desc，默认 desc。翻页只使用返回的 next\_page 不透明游标，不解析或自拼。

请求超限返回 429，按 `retry-after` 等限流头处理；Create 并发预检忙返回 503，可携带 `Retry-After: 1`，与频率超限分别处理。完整错误合同见[创建 Channel](../../api-reference/channel/create.md)。

Channel 不支持外部工具结果或审批接续。自定义工具或 `always_ask` 导致 `requires_action` 时，该条消息处理失败；无人值守的渠道应配置可自动完成的工具。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
