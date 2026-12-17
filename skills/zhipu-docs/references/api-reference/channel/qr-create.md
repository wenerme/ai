---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 创建渠道扫码会话

> 为飞书或个人微信 Channel 创建扫码会话。请求体可省略或传 {}。返回二维码和 session_key，供接入方展示及查询。

沿用 Channel API 的 Bearer 认证、`zai-version: 2026-05-26` 和 `zai-beta: managed-agents-2026-09-22`；也支持 `managed-agents-2026-05-26`，多个 Beta 值用逗号分隔并包含任一受支持值。发送 JSON 时设 `Content-Type: application/json`。扫码 POST / GET 分别计入 write / read 限流。

## 状态与响应字段

| 字段 | 说明 |
| - | - |
| `type` | 固定 channel\_qr\_session |
| `session_key` | 扫码会话 ID |
| `channel_id` | 所属 Channel |
| `provider` | feishu 或 wechat |
| `status` | waiting / scanned / confirmed / expired / denied / error |
| `qr_code` | PNG data URL；仅有效 waiting/scanned 状态可用，终态或过期后 null |
| `expires_at` | 以本次返回的过期时间为准 |
| `confirmed_at` | 手机端确认时间或 null |
| `created_at` / `updated_at` | 时间戳 |
| `error` | 仅 error 状态可能返回的安全提示 |

轮询直到 confirmed、expired、denied 或 error。waiting 和 scanned 均表示本次绑定还未完成。`scanned` 只表示已扫码，不表示确认成功。请用户用对应的飞书或个人微信账号扫码确认，轮询到 confirmed 后，再调用[获取 Channel](get.md)确认 `binding_status=bound` 与 `connection_status=connected`。

新建二维码使旧扫码会话失效；已有绑定以服务端确认状态为准。重建 WeChat Channel 后必须重新扫码，不能导入旧 bot token，也不能绕过微信安全验证。二维码只交给计划绑定账号的持有人，不要发送到群聊或共享文档。响应示例的二维码数据用 xxx 占位，不能用于扫码。

如果返回 `feishu_tenant_region_mismatch`，请核对扫码账号所属区域；若返回 `feishu_app_not_ready`，请核对企业审批和应用发布状态。若服务返回 503，请先检查对应渠道的扫码依赖是否已配置或可用。

## 请求示例

```bash
curl --request POST "https://agent-api.bigmodel.cn/api/agent/forward/v0/channels/$CHANNEL_ID/qr-sessions" \
  --header "Authorization: Bearer $ZHIPUAI_API_KEY" \
  --header "zai-version: 2026-05-26" \
  --header "zai-beta: managed-agents-2026-09-22" \
  --header "Content-Type: application/json" \
  --data '{}'
```

[下一步：查询扫码会话](qr-get.md)。接入流程见[飞书扫码绑定](../../cn/managed-agents/channels.md#%E9%80%9A%E8%BF%87-api-%E6%89%AB%E7%A0%81%E7%BB%91%E5%AE%9A%E9%A3%9E%E4%B9%A6)和[个人微信](../../cn/managed-agents/channels.md#%E6%8E%A5%E5%85%A5%E4%B8%AA%E4%BA%BA%E5%BE%AE%E4%BF%A1)。


## OpenAPI

````yaml /openapi/openapi-channel.json post /agent/forward/v0/channels/{channelId}/qr-sessions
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
  /agent/forward/v0/channels/{channelId}/qr-sessions:
    post:
      tags:
        - Channel
      summary: 创建渠道扫码会话
      description: 为飞书或个人微信 Channel 创建扫码会话。请求体可省略或传 {}。返回二维码和 session_key，供接入方展示及查询。
      operationId: forwardPostChannelQrSession
      parameters:
        - $ref: '#/components/parameters/ForwardZaiVersion'
        - $ref: '#/components/parameters/ForwardZaiBeta'
        - name: channelId
          in: path
          required: true
          schema:
            type: string
            example: channel_wechat_xxx
          description: 当前账号的 WeChat Channel ID。
      requestBody:
        required: false
        description: 只允许空 body 或 {}；其他内容返回 400。
        content:
          application/json:
            schema:
              type: object
              properties: {}
              additionalProperties: false
            example: {}
      responses:
        '201':
          description: 扫码会话创建成功。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ChannelQrSession'
              examples:
                feishu:
                  summary: 飞书
                  value:
                    type: channel_qr_session
                    session_key: chqr_xxx
                    channel_id: channel_feishu_example
                    provider: feishu
                    status: waiting
                    qr_code: data:image/png;base64,xxx
                    expires_at: '2026-10-30T00:08:00.000Z'
                    confirmed_at: null
                    created_at: '2026-10-30T00:00:00.000Z'
                    updated_at: '2026-10-30T00:00:00.000Z'
                wechat:
                  summary: 个人微信
                  value:
                    type: channel_qr_session
                    session_key: chqr_xxx
                    channel_id: channel_wechat_xxx
                    provider: wechat
                    status: waiting
                    qr_code: data:image/png;base64,xxx
                    expires_at: '2026-10-30T00:08:00.000Z'
                    confirmed_at: null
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
          description: 资源不存在、已删除或不属于当前账号。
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
          description: 渠道类型不支持扫码，或签发期间区域已变更。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: conflict_error
                  message: QR binding requires a WeChat or Feishu Channel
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
        '502':
          description: 二维码响应无效或渲染异常。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: api_error
                  message: 二维码响应无效或渲染异常。
                  details: {}
                request_id: req_xxx
        '503':
          description: 对应渠道的扫码服务未配置，或依赖暂时不可用。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ForwardAgentErrorResponse'
              example:
                type: error
                error:
                  type: api_error
                  message: 二维码服务或依赖不可用。
                  details: {}
                request_id: req_xxx
          headers:
            retry-after:
              description: 建议等待的相对秒数。503 并发预检忙时可为 1。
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
    ChannelQrSession:
      type: object
      properties:
        type:
          type: string
          description: 固定资源类型。
          enum:
            - channel_qr_session
        session_key:
          type: string
          description: 扫码会话 ID。
          example: chqr_xxx
        channel_id:
          type: string
          description: 所属 Channel。
          example: channel_wechat_xxx
        provider:
          type: string
          description: 生成本次绑定二维码的渠道。
          enum:
            - wechat
            - feishu
        status:
          type: string
          description: scanned 只表示已扫码；confirmed 表示手机端确认成功，仍需查询 Channel 状态。
          enum:
            - waiting
            - scanned
            - confirmed
            - expired
            - denied
            - error
        qr_code:
          type: string
          description: PNG data URL，仅有效 waiting/scanned 状态返回；终态或过期为 null。不要公开到群聊或共享文档。
          nullable: true
        expires_at:
          type: string
          description: 本次二维码的过期时间，以服务端返回值为准。
          format: date-time
        confirmed_at:
          type: string
          description: 确认时间，未确认时为 null。
          format: date-time
          nullable: true
        created_at:
          type: string
          format: date-time
          description: 创建时间。
        updated_at:
          type: string
          format: date-time
          description: 更新时间。
        error:
          type: object
          nullable: true
          additionalProperties: true
          description: 终态 error 时可能返回 code 和 message，例如飞书应用未就绪或租户区域不匹配。
      required:
        - type
        - session_key
        - channel_id
        - provider
        - status
        - qr_code
        - expires_at
        - confirmed_at
        - created_at
        - updated_at
      additionalProperties: false
      example:
        type: channel_qr_session
        session_key: chqr_xxx
        channel_id: channel_wechat_xxx
        provider: wechat
        status: confirmed
        qr_code: null
        expires_at: '2026-10-30T00:08:00.000Z'
        confirmed_at: '2026-10-30T00:01:00.000Z'
        created_at: '2026-10-30T00:00:00.000Z'
        updated_at: '2026-10-30T00:01:00.000Z'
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
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        标准的 HTTP Bearer 认证方式，在 [API
        Keys](https://bigmodel.cn/usercenter/proj-mgmt/apikeys) 页面获取密钥。

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
