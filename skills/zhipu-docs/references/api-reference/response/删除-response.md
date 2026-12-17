---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 删除 Response

> 删除已保存的 Response。创建时须 `store=true`。点击 **Try it** 可试用。



## OpenAPI

````yaml /openapi/openapi-responses.json delete /v1/responses/{response_id}
openapi: 3.0.1
info:
  title: 智谱 AI Response API
  version: 1.0.0
  description: >-
    创建、查询与删除模型 Response。端点 `https://open.bigmodel.cn/api/v1`。概念见 [Response
    API](/cn/guide/develop/responses/introduction)。
  contact:
    name: Z.AI 开发者
    url: https://chat.z.ai/legal-agreement/privacy-policy
    email: user_feedback@z.ai
servers:
  - url: https://open.bigmodel.cn/api
    description: 开放平台 Response API
security:
  - bearerAuth: []
tags:
  - name: Response
    description: 创建、查询、列举输入项与删除 Response。
paths:
  /v1/responses/{response_id}:
    delete:
      tags:
        - Response
      summary: 删除 Response
      description: 删除已保存的 Response。创建时须 `store=true`。点击 **Try it** 可试用。
      operationId: deleteResponse
      parameters:
        - name: response_id
          in: path
          required: true
          description: 要删除的响应 ID，即创建响应时返回的 `id`。
          schema:
            type: string
            example: resp_xxx
      responses:
        '200':
          description: 删除成功
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ResponseDeleted'
        default:
          description: 请求失败。
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
components:
  schemas:
    ResponseDeleted:
      type: object
      required:
        - id
        - object
        - deleted
      properties:
        id:
          type: string
          description: 被删除的响应 ID。
        object:
          type: string
          enum:
            - response
          description: 固定为 `response`。
        deleted:
          type: boolean
          enum:
            - true
          description: 固定为 `true`，表示删除成功。
    Error:
      type: object
      description: >-
        Response API 错误。`error.code` 为字符串，与对话补全的数字业务码不是同一套。


        | code | 含义 |

        | --- | --- |

        | `invalid_request` | 请求参数或格式错误 |

        | `model_not_found` | 模型不存在 |

        | `not_implemented` | 接口或能力未实现 |

        | `request_too_large` | 请求体超过大小限制 |

        | `authentication_error` / `invalid_api_key` / `expired` | 认证失败 |

        | `permission_denied` | 权限不足 |

        | `context_length_exceeded` | 输入超过模型上下文窗口 |

        | `rate_limit_exceeded` | 请求频率超限 |

        | `insufficient_quota` / `quota_exceeded` / `usage_limit_reached` /
        `usage_not_included` | 额度或用量限制 |

        | `server_error` | 服务端内部错误 |

        | `server_is_overloaded` / `overloaded` / `slow_down` | 服务过载或要求降速 |

        | `content_filter` / `cyber_policy` | 内容或安全策略拦截 |
      properties:
        error:
          type: object
          required:
            - code
            - message
          properties:
            code:
              type: string
              description: 错误码，例如 `invalid_request`。
            message:
              type: string
              description: 错误描述。
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      description: >-
        标准 HTTP Bearer 认证。在 [API
        Keys](https://bigmodel.cn/usercenter/proj-mgmt/apikeys) 获取密钥。

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
