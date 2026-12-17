---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://ppio.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# API 鉴权方式

> 查阅 PPIO 模型 API 的身份认证说明，了解使用 API 密钥准备请求的方式，为应用接入模型服务和排查鉴权问题提供参考。

[PPIO 派欧云平台](https://ppio.com) API 使用 `请求头` 中的 Authorization 字段携带 API 密钥进行身份认证。您可以在[API 密钥管理页面](https://ppio.com/settings/key-management)查看和管理您的 API 密钥。

```json theme={null}
{
  "Authorization": "Bearer {{API 密钥}}"
}
```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
