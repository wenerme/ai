# 网页抓取

Fetch 接口抓取单个网页，以 Markdown 文本返回页面标题与正文。

Fetch 接口是原始 JSON API，使用与 DeepSeek API 相同的 Bearer 鉴权。

`POST https://api.deepseek.com/v1/tools/fetch`

完整的请求与响应 Schema 请参考 [Fetch API Reference](../api/fetch.md)。

***

## 鉴权

在请求头中携带 API Key 和 JSON 内容类型：

| 请求头             | 必填 | 值                           |
| --------------- | -- | --------------------------- |
| `Authorization` | 是  | `Bearer <DeepSeek API Key>` |
| `Content-Type`  | 是  | `application/json`          |

***

## 请求

请求字段：

| 字段    | 类型     | 必填 | 说明                                                          |
| ----- | ------ | -- | ----------------------------------------------------------- |
| `url` | string | 是  | 要抓取的网页地址，长度不超过 8192，必须为含 host 的 HTTP/HTTPS URL，且不能携带用户名或密码。 |

**curl**

```bash
curl https://api.deepseek.com/v1/tools/fetch \
  -H "Authorization: Bearer <DeepSeek API Key>" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com/"
  }'
```

**python**

```python
import requests

response = requests.post(
    "https://api.deepseek.com/v1/tools/fetch",
    headers={
        "Authorization": "Bearer <DeepSeek API Key>",
    },
    json={"url": "https://example.com/"},
)
response.raise_for_status()

page = response.json()
print(page["title"])
print(page["content"])
```

***

## 响应

| 字段        | 类型     | 说明                |
| --------- | ------ | ----------------- |
| `title`   | string | 页面标题，缺失时为空字符串。    |
| `content` | string | 抓取后的 Markdown 正文。 |

```json
{
  "title": "Example article",
  "content": "# Example article\n\nArticle content."
}
```

Fetch 的结果受目标站点的可用性和访问策略影响。

***

## 错误

错误响应使用 OpenAI 兼容的错误格式，`param` 字段恒为 `null`。

```json
{
  "error": {
    "message": "failed to fetch URL",
    "type": "not_found_error",
    "param": null,
    "code": "not_found_error"
  }
}
```

| HTTP 状态码 | 说明                                                                           |
| -------- | ---------------------------------------------------------------------------- |
| 400      | 请求头或请求体不合法，包括 JSON 格式错误或字段值无效。                                               |
| 401      | API Key 缺失或无效。                                                               |
| 402      | 账号余额不足。                                                                      |
| 403      | Fetch 请求被安全策略拒绝。                                                             |
| 404      | Fetch 未能获取可用的网页内容，例如 URL 不可用、被站点策略拦截、目标站点返回错误、内容类型不受支持或页面没有可提取的 Markdown 正文。 |
| 408      | 读取请求体超时。                                                                     |
| 413      | 请求体超过大小限制。                                                                   |
| 429      | 超过 Fetch 的 QPS 限制。                                                           |
| 500      | 服务器内部错误。                                                                     |
| 504      | 下游请求超时。                                                                      |

Fetch 接口是只读请求。遇到 HTTP 408、429 或 5xx 错误时，请等待后重试。遇到 HTTP 402 时，请先充值再重试。对于其它 4xx 错误，如不修改请求，请勿重试。

***

<a id="billing"></a>

## 计费

Fetch API 按成功请求次数计费，不按 token 或页面大小计费：

| API       | 计费单位          | 价格 |
| --------- | ------------- | -- |
| Fetch API | 每 1,000 次成功请求 | 5元 |

请求只有返回 HTTP 200 且返回页面正文时才会计费。请求失败或超时不计费。搜索以及服务端工具调用的计费见 [网页搜索](search.md#billing)。

***

<a id="rate-limits"></a>

## 限速

对每个账号，Fetch 的 QPS 限制为：

| API   | QPS 限制 |
| ----- | ------ |
| Fetch | 25     |

QPS（每秒请求数）限制按账号粒度计算，与使用哪个 API Key 无关，并与模型并发限制相互独立。超过账号级 QPS 限制的请求会收到 HTTP 429 错误码。除了账号级限制，Fetch 还针对目标域名有 QPS 限制，超过该限制也会收到 HTTP 429 错误码。
