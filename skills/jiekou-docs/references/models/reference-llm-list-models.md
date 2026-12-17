---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.jiekou.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 获取模型列表

> 查阅接口AI 获取模型列表接口，该接口兼容 OpenAI API，返回当前可用 LLM 模型的 ID、输入输出价格、描述和上下文大小。

获取当前可用于 LLM API 的模型列表，并提供每个模型的基本信息。此 Endpoint 与 OpenAI API 兼容。

## 请求头

**Content-Type** `string` *required*

枚举值: `application/json`

**Authorization** `string` *required*

Bearer 身份验证格式: Bearer \{\{API 秘钥}}。

## 响应信息

**data** `object[]` *required*

包含以下属性的模型对象数组：

**模型对象属性**

**id** `string` *required*

模型标识符，可在 API Endpoints 中引用。

**created** `integer` *required*

模型创建时的 Unix 时间戳（以秒为单位）。

**object** `string` *required*

对象类型，始终为 "model"。

**input\_token\_price\_per\_m** `integer` *required*

每百万输入 tokens 的价格。

**output\_token\_price\_per\_m** `integer` *required*

每百万输出 tokens 的价格。

**title** `string` *required*

模型的标题。

**description** `string` *required*

模型的描述。

**context\_size** `integer` *required*

模型的最大上下文大小。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
