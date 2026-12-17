---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.jiekou.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# API 鉴权方式

> 了解接口AI API 的鉴权方式，查看在请求头 Authorization 字段中以 Bearer 格式携带 API 密钥的写法，以及密钥的查看与管理入口。

JieKou AI API 使用 `请求头` 中的 Authorization 字段携带 API 密钥进行身份认证。您可以在 [设置页面](https://jiekou.vip/settings/key-management) 查看和管理您的 API 密钥。

```js theme={null}
{
    "Authorization": "Bearer {{API Key}}"
}
```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
