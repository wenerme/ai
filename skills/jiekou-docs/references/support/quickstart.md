---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.jiekou.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 快速开始

> 按步骤登录接口AI、创建 API 密钥并充值余额，开始调用模型服务。

接口AI 是一个一站式的大模型 API 平台，提供稳定、高效且经济的企业级 API 解决方案。

> [!TIP]
>
> 如果您有任何疑问，请先查看我们的[常见问题](https://docs.jiekou.ai/docs/support/faq_billing.md)，或联系我们 [support@jiekou.ai](mailto:support@jiekou.ai)。

## 1. 登录 接口AI

您可以访问 [jiekou.vip/user/login](https://jiekou.vip/user/login) 使用 Google 或 GitHub 认证登录，首次登录时将自动创建新账户。您也可以[使用电子邮件地址注册](https://jiekou.vip/user/register)。

## 2. 管理 API 密钥

接口AI 使用 Bearer 认证通过请求头中的 API 密钥进行 API 访问认证，例如："Authorization: Bearer \{API Key}"。

如果您需要访问 API，可以前往[API Key管理](https://jiekou.vip/settings/key-management)设置页面创建或管理您的 API 密钥。

## 3. 保持账户中有足够的账户余额

使用接口AI的服务需要账户中余额不为0，请访问[充值页面](https://jiekou.vip/billing)检查余额，如果余额不足请按照[支付方式](https://docs.jiekou.ai/docs/support/payment-methods.md)指南进行充值。

此外，为避免服务中断，请确保您的账户中有足够的账户余额，[设置自动充值](https://docs.jiekou.ai/docs/support/auto-top-up.md)是推荐的做法。

## 4. 使用 接口AI

[模型服务使用指南](https://docs.jiekou.ai/docs/model/overview.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
