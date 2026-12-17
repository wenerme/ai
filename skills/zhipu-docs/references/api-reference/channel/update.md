---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 更新 Channel 配置

> 切换 Channel 绑定的同一 Agent 版本，可选择让已有聊天在下一条消息时升级；也可局部更新渠道定时开关及适用的群聊、飞书话题和钉钉卡片设置。成功返回更新后的 Channel。

## 升级版本的生效范围

四种渠道均可更新绑定版本。只传 `version` 时，新会话使用目标版本。希望已有聊天跟随时，同时传 `upgrade_existing_sessions: true`。HTTP 200 表示绑定与升级标记已保存，可回读 `template.agent.version`。已有聊天在后续消息到达时，归档符合条件的旧 Session，创建使用目标版本的新 Session。旧会话忙时交接顺延。操作和验收见[接入聊天渠道](../../cn/managed-agents/channels.md#%E5%8D%87%E7%BA%A7%E6%B8%A0%E9%81%93%E7%BB%91%E5%AE%9A%E7%9A%84-agent-%E7%89%88%E6%9C%AC)。

升级时建议使用该 Channel 当前绑定的 API Key。使用同一所有者的另一把 Key 提交 PATCH 可能同时更新 Key 绑定；只想读取配置时使用 GET。

## 渠道设置

| channel\_config 字段 | 适用渠道 | 类型与效果 |
| - | - | - |
| `schedules_enabled` | 四种渠道 | boolean；开启后可在聊天使用定时指令或自然语言，见[使用步骤](../../cn/managed-agents/channels.md#%E9%9C%80%E8%A6%81%E5%AE%9A%E6%97%B6%E5%9B%9E%E5%8F%91%E6%97%B6%E5%85%88%E5%BC%80%E5%90%AF%E6%B8%A0%E9%81%93%E5%AE%9A%E6%97%B6%E4%BB%BB%E5%8A%A1) |
| `group_prompt_template` | Feishu / WeCom / DingTalk | string 自定义，null 恢复默认 |
| `group_reply_in_thread` | 仅 Feishu | boolean；true 开启普通群话题回复，false 关闭 |
| `card_template_id` | 仅 DingTalk | string 设置已发布模板；null 关闭 |
| `card_content_key` | 仅 DingTalk | string 指定 Markdown 正文变量；null 恢复 content |

## 校验与状态码

* 更新版本使用 `template.agent.version`（正整数）。`upgrade_existing_sessions` 必须是布尔值，与版本号同传并放在 `template.agent` 中。传入 `channel_config` 时至少填写一个设置。未知字段或类型错误返回 400。
* 非 Feishu 传 `group_reply_in_thread` 返回 400，即使值为 false；该字段不接受 null。
* 非 DingTalk 传卡片字段返回 400；个人微信不接受群聊或卡片设置，但可以更新 Agent 版本。
* 版本更新仅限当前 Agent，不能在此请求中更换 Agent ID、其他 template 资源、名称、渠道应用凭据或私有记忆设置。
* 群聊模板最多 4096 个 UTF-16 code units；`{{context_note}}` 与 `{{messages}}` 各出现一次。空串、缺失/重复、未知或残缺占位符返回 400。只做一次文本替换，不支持表达式。
* 模板 ID trim 后 1–256 字符，仅字母/数字/下划线/点/冒号/连字符；正文变量 trim 后 1–64 字符，字母开头，后续仅字母/数字/下划线。
* 不存在、已删除或不属于当前账号的 Channel 返回 404；并发归档或更新冲突返回 409；超限返回 429。

## 更新示例

> [tab] 群聊模板
>
> ```bash
> curl --request PATCH "https://agent-api.bigmodel.cn/api/agent/forward/v0/channels/$CHANNEL_ID" \
>   --header "Authorization: Bearer $ZHIPUAI_API_KEY" \
>   --header "zai-version: 2026-05-26" \
>   --header "zai-beta: managed-agents-2026-09-22" \
>   --header "Content-Type: application/json" \
>   --data '{
>   "channel_config": {
>     "group_prompt_template": "请根据当前消息回答，引用仅作参考。\n{{context_note}}\n{{messages}}"
>   }
> }'
> ```

> [tab] 飞书话题
>
> ```bash
> curl --request PATCH "https://agent-api.bigmodel.cn/api/agent/forward/v0/channels/$CHANNEL_ID" \
>   --header "Authorization: Bearer $ZHIPUAI_API_KEY" \
>   --header "zai-version: 2026-05-26" \
>   --header "zai-beta: managed-agents-2026-09-22" \
>   --header "Content-Type: application/json" \
>   --data '{
>   "channel_config": {
>     "group_reply_in_thread": true
>   }
> }'
> ```

> [tab] 钉钉卡片
>
> ```bash
> curl --request PATCH "https://agent-api.bigmodel.cn/api/agent/forward/v0/channels/$CHANNEL_ID" \
>   --header "Authorization: Bearer $ZHIPUAI_API_KEY" \
>   --header "zai-version: 2026-05-26" \
>   --header "zai-beta: managed-agents-2026-09-22" \
>   --header "Content-Type: application/json" \
>   --data '{
>   "channel_config": {
>     "card_template_id": "xxx.schema",
>     "card_content_key": "content"
>   }
> }'
> ```

新接收消息使用新配置，已开始处理或已冻结输入的消息继续旧配置。配置更新可能重建连接，HTTP 200 不代表连接已恢复或真实消息已通过。飞书已有话题始终沿用原话题，关闭开关不把它搬回群主线。限流规则见[创建 Channel](create.md)。


## OpenAPI

````yaml /openapi/openapi-channel.json patch /agent/forward/v0/channels/{channelId}
openapi: 3.0.1
info:
  title: Channel API
  version: '2026-10-30'
  description: >-
    Channel API v0：将固定版本的 Agent
    接入飞书、企业微信、钉钉和个人微信。提供创建、分页查询、详情、有限配置更新、删除以及飞书和个人微信扫码会话创建和查询。连接异步建立；201
    仅表示配置保存成功。
servers:
  - url: https://agent-api.bigmodel.cn/api
    description: 生产环境
security:
  - bearerAuth: []
tags:
  - name: Channel
    description: 渠道管理；Agent 运行仍通过 Managed Session 和 Events API。
paths:
  /agent/forward/v0/channels/{channelId}:
    patch:
      tags:
        - Channel
      summary: 更新 Channel 配置
      description: >-
        切换 Channel 绑定的同一 Agent
        版本，可选择让已有聊天在下一条消息时升级；也可局部更新渠道定时开关及适用的群聊、飞书话题和钉钉卡片设置。成功返回更新后的 Channel。
      operationId: forwardPatchChannelsByChannelId
      parameters:
        - $ref: '#/components/parameters/ForwardZaiVersion'
        - $ref: '#/components/parameters/ForwardZaiBeta'
        - name: channelId
          in: path
          required: true
          description: channelId 资源标识。
          schema:
            type: string
      requestBody:
        required: false
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ForwardChannelPatchRequest'
            examples:
              version:
                summary: 仅更新绑定版本
                value:
                  template:
                    agent:
                      version: 4
              handoff:
                summary: 让已有聊天跟随升级
                value:
                  template:
                    agent:
                      version: 4
                      upgrade_existing_sessions: true
              group:
                summary: 群聊模板
                value:
                  channel_config:
                    group_prompt_template: |-
                      {{context_note}}
                      {{messages}}
              feishu:
                summary: 飞书话题
                value:
                  channel_config:
                    group_reply_in_thread: true
              dingtalk:
                summary: 钉钉卡片
                value:
                  channel_config:
                    card_template_id: xxx.schema
                    card_content_key: content
              schedule:
                summary: 开启渠道定时任务
                value:
                  channel_config:
                    schedules_enabled: true
      responses:
        '200':
          description: 请求成功。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardChannel'
              examples:
                feishu:
                  summary: 飞书
                  value:
                    id: channel_feishu_xxx
                    type: channel
                    channel_type: feishu
                    name: 飞书 Channel xxx
                    template:
                      agent:
                        type: agent
                        id: agent_xxx
                        version: 3
                      environment_id: env_xxx
                      vault_ids: []
                      file_ids: []
                      memory_stores: []
                    enabled: true
                    binding_status: bound
                    connection_status: disconnected
                    channel_config:
                      response_options:
                        include_tool_calls: false
                        include_process: false
                        card_output: true
                      private_memory_store_enabled: false
                      group_prompt_template: null
                      group_reply_in_thread: true
                    last_error: null
                    created_at: '2026-10-30T00:00:00.000Z'
                    updated_at: '2026-10-30T00:00:00.000Z'
                wecom:
                  summary: 企业微信
                  value:
                    id: channel_wecom_xxx
                    type: channel
                    channel_type: wecom
                    name: 企业微信 Channel xxx
                    template:
                      agent:
                        type: agent
                        id: agent_xxx
                        version: 3
                      environment_id: env_xxx
                      vault_ids: []
                      file_ids: []
                      memory_stores: []
                    enabled: true
                    binding_status: bound
                    connection_status: disconnected
                    channel_config:
                      response_options:
                        include_tool_calls: false
                        include_process: false
                        card_output: true
                      private_memory_store_enabled: false
                      group_prompt_template: null
                    last_error: null
                    created_at: '2026-10-30T00:00:00.000Z'
                    updated_at: '2026-10-30T00:00:00.000Z'
                dingtalk:
                  summary: 钉钉
                  value:
                    id: channel_dingtalk_xxx
                    type: channel
                    channel_type: dingtalk
                    name: 钉钉 Channel xxx
                    template:
                      agent:
                        type: agent
                        id: agent_xxx
                        version: 3
                      environment_id: env_xxx
                      vault_ids: []
                      file_ids: []
                      memory_stores: []
                    enabled: true
                    binding_status: bound
                    connection_status: disconnected
                    channel_config:
                      response_options:
                        include_tool_calls: false
                        include_process: false
                        card_output: true
                      private_memory_store_enabled: false
                      group_prompt_template: null
                      card_template_id: xxx.schema
                      card_content_key: content
                    last_error: null
                    created_at: '2026-10-30T00:00:00.000Z'
                    updated_at: '2026-10-30T00:00:00.000Z'
                wechat:
                  summary: 个人微信
                  value:
                    id: channel_wechat_xxx
                    type: channel
                    channel_type: wechat
                    name: 个人微信 Channel xxx
                    template:
                      agent:
                        type: agent
                        id: agent_xxx
                        version: 3
                      environment_id: env_xxx
                      vault_ids: []
                      file_ids: []
                      memory_stores: []
                    enabled: true
                    binding_status: unbound
                    connection_status: disconnected
                    channel_config:
                      response_options:
                        include_tool_calls: false
                        include_process: false
                        card_output: true
                      private_memory_store_enabled: false
                      group_prompt_template: null
                    last_error: null
                    created_at: '2026-10-30T00:00:00.000Z'
                    updated_at: '2026-10-30T00:00:00.000Z'
        '400':
          description: 请求字段或类型不合法。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: invalid_request_error
                  message: 请求字段或类型不合法。
                  details: {}
                request_id: req_xxx
        '404':
          description: Channel 或目标 Agent 版本不存在，或资源对当前账号不可见。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: not_found_error
                  message: 资源不存在、已删除或不属于当前账号。
                  details: {}
                request_id: req_xxx
        '409':
          description: 并发修改冲突，或目标 Agent 当前不可用。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: conflict_error
                  message: 并发归档或更新冲突。
                  details: {}
                request_id: req_xxx
        '429':
          description: 账号或全局请求频率超限。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: rate_limit_error
                  message: 账号或全局请求频率超限。
                  details: {}
                request_id: req_xxx
          headers:
            retry-after:
              description: 建议等待的相对秒数。503 并发预检忙时可为 1。
              schema:
                type: string
            ratelimit-limit:
              description: 当前桶容量。
              schema:
                type: string
            ratelimit-remaining:
              description: 剩余容量，拒绝时为 0。
              schema:
                type: string
            ratelimit-reset:
              description: 恢复一个请求额度所需的相对秒数。
              schema:
                type: string
            x-ratelimit-scope:
              description: 仅全局限流时返回 global。
              schema:
                type: string
components:
  parameters:
    ForwardZaiVersion:
      name: zai-version
      in: header
      required: true
      description: Channel API v0 基础协议标识，固定为 2026-05-26。
      schema:
        type: string
        enum:
          - '2026-05-26'
        default: '2026-05-26'
        example: '2026-05-26'
    ForwardZaiBeta:
      name: zai-beta
      in: header
      required: true
      description: >-
        支持 managed-agents-2026-09-22 与
        managed-agents-2026-05-26。多个值用逗号分隔，至少包含其中一个。两者的 Channel 返回格式相同。
      schema:
        type: string
        default: managed-agents-2026-09-22
        example: managed-agents-2026-09-22
  schemas:
    ForwardChannelPatchRequest:
      type: object
      properties:
        channel_config:
          type: object
          properties:
            group_prompt_template:
              type: string
              description: >-
                群聊提示模板；仅 Feishu / WeCom / DingTalk 可写入，WeChat 禁止。null 恢复默认。最多
                4096 个 UTF-16 code units；{{context_note}} 与 {{messages}}
                必须各出现一次，空串、缺失/重复/未知或残缺占位符返回 400。只做一次文本替换，不支持表达式。
              nullable: true
              maxLength: 4096
            group_reply_in_thread:
              type: boolean
              default: false
              description: >-
                仅 Feishu。true 时普通群 @ 后在触发消息下创建话题回复；false
                直接回复。已有话题沿用原话题，私聊不受影响；不扩大历史权限。
            card_template_id:
              type: string
              description: >-
                仅 DingTalk；已发布且该应用可访问的互动卡片模板 ID。trim 后 1–256
                字符，只含字母、数字、下划线、点、冒号、连字符；null 关闭模板。
              nullable: true
              default: null
              pattern: ^\s*[A-Za-z0-9_.:-]{1,256}\s*$
            card_content_key:
              type: string
              description: >-
                仅 DingTalk；绑定 Markdown 正文的变量名，默认 content。trim 后 1–64
                字符，字母开头，后续仅字母、数字或下划线。 null 恢复默认 content。
              default: content
              pattern: ^\s*[A-Za-z][A-Za-z0-9_]{0,63}\s*$
              nullable: true
            schedules_enabled:
              type: boolean
              description: true 开启本渠道定时任务，false 关闭并停止已有的渠道定时任务。省略时保持原值。
          additionalProperties: false
          minProperties: 1
        template:
          type: object
          additionalProperties: false
          required:
            - agent
          properties:
            agent:
              type: object
              additionalProperties: false
              required:
                - version
              properties:
                version:
                  type: integer
                  minimum: 1
                  description: 同一 Agent 已保存的目标版本，必须是正整数。
                upgrade_existing_sessions:
                  type: boolean
                  default: false
                  description: >-
                    可选的一次性参数，须与 version 同传。为 true
                    时，版本较低的已有聊天将在后续消息到达且旧会话空闲时交接到目标版本。响应不回显此参数。
      additionalProperties: false
      description: >-
        可在 template.agent 指定版本，并可同时提交 channel_config。传入 channel_config
        时至少填写一个适用于该渠道的设置。Agent ID 和其他 template 资源在创建时固定。
    ForwardChannel:
      oneOf:
        - $ref: '#/components/schemas/ForwardFeishuChannel'
        - $ref: '#/components/schemas/ForwardWeComChannel'
        - $ref: '#/components/schemas/ForwardDingTalkChannel'
        - $ref: '#/components/schemas/ForwardWeChatChannel'
      discriminator:
        propertyName: channel_type
        mapping:
          feishu: '#/components/schemas/ForwardFeishuChannel'
          wecom: '#/components/schemas/ForwardWeComChannel'
          dingtalk: '#/components/schemas/ForwardDingTalkChannel'
          wechat: '#/components/schemas/ForwardWeChatChannel'
      description: 固定 Agent 版本和渠道安全配置。不回显 credentials、扫码 token、平台消息 ID、内部 Session ID 或计费字段。
    ForwardAgentErrorResponse:
      type: object
      properties:
        type:
          type: string
          enum:
            - error
        error:
          type: object
          properties:
            type:
              type: string
              enum:
                - authentication_error
                - permission_error
                - invalid_request_error
                - not_found_error
                - conflict_error
                - rate_limit_error
                - api_error
            message:
              type: string
            details:
              type: object
              additionalProperties: true
          required:
            - type
            - message
            - details
          additionalProperties: false
        request_id:
          type: string
          example: req_xxx
      required:
        - type
        - error
        - request_id
      additionalProperties: false
    ForwardFeishuChannel:
      type: object
      properties:
        id:
          type: string
          example: channel_xxx
        type:
          type: string
          enum:
            - channel
        channel_type:
          type: string
          description: 渠道平台。
          enum:
            - feishu
        name:
          type: string
          example: Channel xxx
        template:
          $ref: '#/components/schemas/ForwardChannelTemplate'
        enabled:
          type: boolean
          description: 新建 Channel 固定为 true。
          example: true
        binding_status:
          type: string
          description: 扫码渠道可经历 unbound、pending、bound。绑定状态与连接状态分开查看。
          example: bound
        connection_status:
          type: string
          description: >-
            异步连接状态。disconnected 尚未建立；connecting 连接中；connected 已连接；error 查看
            last_error。
          enum:
            - disconnected
            - connecting
            - connected
            - error
          example: disconnected
        channel_config:
          $ref: '#/components/schemas/ForwardFeishuChannelConfig'
        last_error:
          type: object
          nullable: true
          additionalProperties: true
          example: null
          description: 最近连接错误的安全提示，正常时为 null；不能仅凭该字段判断某轮 Agent 执行是否成功。
        created_at:
          type: string
          format: date-time
          description: 创建时间。
        updated_at:
          type: string
          format: date-time
          description: 更新时间。
      required:
        - id
        - type
        - channel_type
        - name
        - template
        - enabled
        - binding_status
        - connection_status
        - channel_config
        - last_error
        - created_at
        - updated_at
      additionalProperties: false
      example:
        id: channel_feishu_xxx
        type: channel
        channel_type: feishu
        name: 飞书 Channel xxx
        template:
          agent:
            type: agent
            id: agent_xxx
            version: 3
          environment_id: env_xxx
          vault_ids: []
          file_ids: []
          memory_stores: []
        enabled: true
        binding_status: bound
        connection_status: disconnected
        channel_config:
          response_options:
            include_tool_calls: false
            include_process: false
            card_output: true
          private_memory_store_enabled: false
          group_prompt_template: null
          group_reply_in_thread: true
        last_error: null
        created_at: '2026-10-30T00:00:00.000Z'
        updated_at: '2026-10-30T00:00:00.000Z'
      title: 飞书
    ForwardWeComChannel:
      type: object
      properties:
        id:
          type: string
          example: channel_xxx
        type:
          type: string
          enum:
            - channel
        channel_type:
          type: string
          description: 渠道平台。
          enum:
            - wecom
        name:
          type: string
          example: Channel xxx
        template:
          $ref: '#/components/schemas/ForwardChannelTemplate'
        enabled:
          type: boolean
          description: 新建 Channel 固定为 true。
          example: true
        binding_status:
          type: string
          description: 扫码渠道可经历 unbound、pending、bound。绑定状态与连接状态分开查看。
          example: bound
        connection_status:
          type: string
          description: >-
            异步连接状态。disconnected 尚未建立；connecting 连接中；connected 已连接；error 查看
            last_error。
          enum:
            - disconnected
            - connecting
            - connected
            - error
          example: disconnected
        channel_config:
          $ref: '#/components/schemas/ForwardWeComChannelConfig'
        last_error:
          type: object
          nullable: true
          additionalProperties: true
          example: null
          description: 最近连接错误的安全提示，正常时为 null；不能仅凭该字段判断某轮 Agent 执行是否成功。
        created_at:
          type: string
          format: date-time
          description: 创建时间。
        updated_at:
          type: string
          format: date-time
          description: 更新时间。
      required:
        - id
        - type
        - channel_type
        - name
        - template
        - enabled
        - binding_status
        - connection_status
        - channel_config
        - last_error
        - created_at
        - updated_at
      additionalProperties: false
      example:
        id: channel_wecom_xxx
        type: channel
        channel_type: wecom
        name: 企业微信 Channel xxx
        template:
          agent:
            type: agent
            id: agent_xxx
            version: 3
          environment_id: env_xxx
          vault_ids: []
          file_ids: []
          memory_stores: []
        enabled: true
        binding_status: bound
        connection_status: disconnected
        channel_config:
          response_options:
            include_tool_calls: false
            include_process: false
            card_output: true
          private_memory_store_enabled: false
          group_prompt_template: null
        last_error: null
        created_at: '2026-10-30T00:00:00.000Z'
        updated_at: '2026-10-30T00:00:00.000Z'
      title: 企业微信
    ForwardDingTalkChannel:
      type: object
      properties:
        id:
          type: string
          example: channel_xxx
        type:
          type: string
          enum:
            - channel
        channel_type:
          type: string
          description: 渠道平台。
          enum:
            - dingtalk
        name:
          type: string
          example: Channel xxx
        template:
          $ref: '#/components/schemas/ForwardChannelTemplate'
        enabled:
          type: boolean
          description: 新建 Channel 固定为 true。
          example: true
        binding_status:
          type: string
          description: 扫码渠道可经历 unbound、pending、bound。绑定状态与连接状态分开查看。
          example: bound
        connection_status:
          type: string
          description: >-
            异步连接状态。disconnected 尚未建立；connecting 连接中；connected 已连接；error 查看
            last_error。
          enum:
            - disconnected
            - connecting
            - connected
            - error
          example: disconnected
        channel_config:
          $ref: '#/components/schemas/ForwardDingTalkChannelConfig'
        last_error:
          type: object
          nullable: true
          additionalProperties: true
          example: null
          description: 最近连接错误的安全提示，正常时为 null；不能仅凭该字段判断某轮 Agent 执行是否成功。
        created_at:
          type: string
          format: date-time
          description: 创建时间。
        updated_at:
          type: string
          format: date-time
          description: 更新时间。
      required:
        - id
        - type
        - channel_type
        - name
        - template
        - enabled
        - binding_status
        - connection_status
        - channel_config
        - last_error
        - created_at
        - updated_at
      additionalProperties: false
      example:
        id: channel_dingtalk_xxx
        type: channel
        channel_type: dingtalk
        name: 钉钉 Channel xxx
        template:
          agent:
            type: agent
            id: agent_xxx
            version: 3
          environment_id: env_xxx
          vault_ids: []
          file_ids: []
          memory_stores: []
        enabled: true
        binding_status: bound
        connection_status: disconnected
        channel_config:
          response_options:
            include_tool_calls: false
            include_process: false
            card_output: true
          private_memory_store_enabled: false
          group_prompt_template: null
          card_template_id: xxx.schema
          card_content_key: content
        last_error: null
        created_at: '2026-10-30T00:00:00.000Z'
        updated_at: '2026-10-30T00:00:00.000Z'
      title: 钉钉
    ForwardWeChatChannel:
      type: object
      properties:
        id:
          type: string
          example: channel_xxx
        type:
          type: string
          enum:
            - channel
        channel_type:
          type: string
          description: 渠道平台。
          enum:
            - wechat
        name:
          type: string
          example: Channel xxx
        template:
          $ref: '#/components/schemas/ForwardChannelTemplate'
        enabled:
          type: boolean
          description: 新建 Channel 固定为 true。
          example: true
        binding_status:
          type: string
          description: 扫码渠道可经历 unbound、pending、bound。绑定状态与连接状态分开查看。
          example: bound
        connection_status:
          type: string
          description: >-
            异步连接状态。disconnected 尚未建立；connecting 连接中；connected 已连接；error 查看
            last_error。
          enum:
            - disconnected
            - connecting
            - connected
            - error
          example: disconnected
        channel_config:
          $ref: '#/components/schemas/ForwardWeChatChannelConfig'
        last_error:
          type: object
          nullable: true
          additionalProperties: true
          example: null
          description: 最近连接错误的安全提示，正常时为 null；不能仅凭该字段判断某轮 Agent 执行是否成功。
        created_at:
          type: string
          format: date-time
          description: 创建时间。
        updated_at:
          type: string
          format: date-time
          description: 更新时间。
      required:
        - id
        - type
        - channel_type
        - name
        - template
        - enabled
        - binding_status
        - connection_status
        - channel_config
        - last_error
        - created_at
        - updated_at
      additionalProperties: false
      example:
        id: channel_wechat_xxx
        type: channel
        channel_type: wechat
        name: 个人微信 Channel xxx
        template:
          agent:
            type: agent
            id: agent_xxx
            version: 3
          environment_id: env_xxx
          vault_ids: []
          file_ids: []
          memory_stores: []
        enabled: true
        binding_status: unbound
        connection_status: disconnected
        channel_config:
          response_options:
            include_tool_calls: false
            include_process: false
            card_output: true
          private_memory_store_enabled: false
          group_prompt_template: null
        last_error: null
        created_at: '2026-10-30T00:00:00.000Z'
        updated_at: '2026-10-30T00:00:00.000Z'
      title: 个人微信
    ForwardChannelTemplate:
      type: object
      properties:
        agent:
          $ref: '#/components/schemas/ForwardChannelAgent'
        environment_id:
          type: string
          example: env_xxx
          description: 当前账号未归档的 Environment ID；trim 后 1–128 字符。
        vault_ids:
          type: array
          maxItems: 20
          items:
            type: string
            description: 资源 ID；trim 后 1–128 字符。
          example:
            - vault_xxx
          description: 默认 []，最多 20 项，服务端按 ID 去重；每个 ID trim 后为 1–128 字符，资源须属于当前账号。
        file_ids:
          type: array
          maxItems: 20
          items:
            type: string
            description: 资源 ID；trim 后 1–128 字符。
          example:
            - file_xxx
          description: 默认 []，最多 20 项，服务端按 ID 去重；每个 ID trim 后为 1–128 字符，资源须属于当前账号。
        memory_stores:
          type: array
          items:
            $ref: '#/components/schemas/ForwardChannelMemoryStore'
          maxItems: 8
          description: 共享 Memory Store；ID 不可重复，与自动创建的私有 Store 合计最多挂载 8 个。
      required:
        - agent
        - environment_id
        - vault_ids
        - file_ids
        - memory_stores
      additionalProperties: false
    ForwardFeishuChannelConfig:
      type: object
      properties:
        response_options:
          $ref: '#/components/schemas/ForwardChannelResponseOptions'
        private_memory_store_enabled:
          type: boolean
        group_prompt_template:
          type: string
          description: 群聊提示模板；所有渠道均返回。WeChat 固定为 null，不接受配置。
          nullable: true
          maxLength: 4096
        group_reply_in_thread:
          type: boolean
          default: false
          description: >-
            仅 Feishu。true 时普通群 @ 后在触发消息下创建话题回复；false
            直接回复。已有话题沿用原话题，私聊不受影响；不扩大历史权限。
        schedules_enabled:
          type: boolean
          description: 启用时返回 true。缺省表示未启用。
      required:
        - response_options
        - private_memory_store_enabled
        - group_prompt_template
        - group_reply_in_thread
      additionalProperties: false
      title: 飞书
    ForwardWeComChannelConfig:
      type: object
      properties:
        response_options:
          $ref: '#/components/schemas/ForwardChannelResponseOptions'
        private_memory_store_enabled:
          type: boolean
        group_prompt_template:
          type: string
          description: 群聊提示模板；所有渠道均返回。WeChat 固定为 null，不接受配置。
          nullable: true
          maxLength: 4096
        schedules_enabled:
          type: boolean
          description: 启用时返回 true。缺省表示未启用。
      required:
        - response_options
        - private_memory_store_enabled
        - group_prompt_template
      additionalProperties: false
      title: 企业微信
    ForwardDingTalkChannelConfig:
      type: object
      properties:
        response_options:
          $ref: '#/components/schemas/ForwardChannelResponseOptions'
        private_memory_store_enabled:
          type: boolean
        group_prompt_template:
          type: string
          description: 群聊提示模板；所有渠道均返回。WeChat 固定为 null，不接受配置。
          nullable: true
          maxLength: 4096
        card_template_id:
          type: string
          description: >-
            仅 DingTalk；已发布且该应用可访问的互动卡片模板 ID。trim 后 1–256
            字符，只含字母、数字、下划线、点、冒号、连字符；null 关闭模板。
          nullable: true
          default: null
          pattern: ^\s*[A-Za-z0-9_.:-]{1,256}\s*$
        card_content_key:
          type: string
          description: >-
            仅 DingTalk；绑定 Markdown 正文的变量名，默认 content。trim 后 1–64
            字符，字母开头，后续仅字母、数字或下划线。
          default: content
          pattern: ^\s*[A-Za-z][A-Za-z0-9_]{0,63}\s*$
        schedules_enabled:
          type: boolean
          description: 启用时返回 true。缺省表示未启用。
      required:
        - response_options
        - private_memory_store_enabled
        - group_prompt_template
        - card_template_id
        - card_content_key
      additionalProperties: false
      title: 钉钉
    ForwardWeChatChannelConfig:
      type: object
      properties:
        response_options:
          $ref: '#/components/schemas/ForwardChannelResponseOptions'
        private_memory_store_enabled:
          type: boolean
        group_prompt_template:
          type: string
          nullable: true
          enum:
            - null
          description: WeChat 固定为 null。
        schedules_enabled:
          type: boolean
          description: 启用时返回 true。缺省表示未启用。
      required:
        - response_options
        - private_memory_store_enabled
        - group_prompt_template
      additionalProperties: false
      title: 个人微信
    ForwardChannelAgent:
      type: object
      properties:
        type:
          type: string
          enum:
            - agent
        id:
          type: string
          example: agent_xxx
        version:
          type: integer
          example: 3
      required:
        - type
        - id
        - version
      additionalProperties: false
    ForwardChannelMemoryStore:
      type: object
      properties:
        memory_store_id:
          type: string
          minLength: 1
          maxLength: 128
          example: memstore_xxx
          description: Memory Store ID；trim 后 1–128 字符，须属于当前账号且未归档。
        access:
          type: string
          enum:
            - read_only
            - read_write
          default: read_write
      additionalProperties: false
      required:
        - memory_store_id
    ForwardChannelResponseOptions:
      type: object
      properties:
        include_tool_calls:
          type: boolean
          default: false
          description: 展示公开工具名称、状态和返回项数；不展示工具原始参数或结果。
        include_process:
          type: boolean
          default: false
          description: 展示公开 Agent 过程正文，不展示隐藏推理。最终回复取本轮最后一条非空 agent.message。
        card_output:
          type: boolean
          default: true
          description: 启用渠道卡片或流式展示；false 时仅发送最终文本。钉钉还需有效互动卡片模板；个人微信始终仅最终回复。
      required:
        - include_tool_calls
        - include_process
        - card_output
      additionalProperties: false
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        标准的 HTTP Bearer 认证方式，在 [API
        Keys](https://bigmodel.cn/usercenter/proj-mgmt/apikeys) 页面获取密钥。

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
