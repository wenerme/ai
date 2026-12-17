---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://ppio.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 快速上手使用模型 API 服务

> 按照 PPIO 模型 API 快速上手指南准备账户和调用配置，了解获取 API 密钥、选择模型与体验服务的流程，开始构建 AI 应用。

本教程带您从注册账号开始，完成第一次模型 API 调用。全程使用 curl 和 `deepseek/deepseek-v4-pro` 模型，在终端中完成。

**1. 注册账号并登录**

访问[注册页面](https://ppio.com/user/register)，通过手机号或者账号的方式注册新账号，然后访问[登录页面](https://ppio.com/user/login)登录控制台。

**2. 完成实名认证**

访问[实名认证页面](https://ppio.com/account/verify)，完成个人或者企业认证。未完成实名认证的账户 API 调用限速为每分钟 1 次请求，购买资源、部署资源、开具发票等能力也受限，详情请参见[实名认证](https://ppio.com/docs/support/identity-verification.md#未实名与能力限制)。

**3. 充值账户**

访问[账户概览页面](https://ppio.com/billing)，完成账户充值。付款方式详情请参见[账户充值](https://ppio.com/docs/support/payment-methods.md)。

**4. 创建 API 密钥**

访问[API 密钥管理页面](https://ppio.com/settings/key-management)，单击「+创建」，输入密钥名称并选择有效期，然后单击「确认」。

> [!WARNING]
>
> API 密钥创建后无法再次查看，请立即保存。

**5. 把 API 密钥配置到环境变量**

在终端中执行以下命令，把 `sk_你的密钥` 替换为上一步保存的密钥：

```bash theme={null}
export PPIO_API_KEY="sk_你的密钥"
```

该命令只在当前终端会话生效。永久配置和 Windows 的设置方法参见[管理 API 密钥 — 环境变量配置](https://ppio.com/docs/support/api-key.md#环境变量配置)。

到这一步，您已经拥有可用的 API 密钥，并且没有把它写进代码。

**6. 发送第一个请求**

在同一个终端中执行：

```bash theme={null}
curl "https://api.ppio.com/openai/v1/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${PPIO_API_KEY}" \
  -d '{
    "model": "deepseek/deepseek-v4-pro",
    "messages": [
        {
            "role": "system",
            "content": "您是一个专业的 AI 文档助手。"
        },
        {
            "role": "user",
            "content": "PPIO 派欧云提供的 GPU 容器实例能用于哪些场景？"
        }
    ],
    "max_tokens": 512
}'
```

**7. 查看返回结果**

请求成功时，终端会输出一段 JSON。模型的回复在 `choices[0].message.content` 中，本次请求消耗的 Token 数在 `usage` 中。完整的响应字段说明参见[创建聊天对话请求](../models/reference-llm-create-chat-completion.md)。

到这一步，您已经完成了第一次模型 API 调用。

## 下一步

* 了解大语言模型的能力和选型方法，查看 Python 等更多调用示例：[大语言模型](https://ppio.com/docs/model/llm.md)
* 查看平台支持的模型列表：[大语言模型服务页面](https://ppio.com/model-api/product/llm-api)
* 查看全部请求参数，或在页面上单击「Try it」在线调用：[模型服务 API 手册](../models/reference-authentication.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
