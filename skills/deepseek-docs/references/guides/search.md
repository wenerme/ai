# 网页搜索

Search 接口返回结构化的搜索结果，支持文本搜索与图片搜索，由 DeepSeek 自研搜索引擎提供支持。

| 搜索   | `type`                                        | 结果         |
| ---- | --------------------------------------------- | ---------- |
| 文本搜索 | `text`（默认）                                    | 网页         |
| 图片搜索 | `text_to_image`（以文搜图）或 `image_to_image`（以图搜图） | 包含图片和文字的结果 |

Search 接口是原始 JSON API，使用与 DeepSeek API 相同的 Bearer 鉴权。

`POST https://api.deepseek.com/v1/tools/search`

完整的请求与响应 Schema 请参考 [Search API Reference](../api/search.md)。

***

## 鉴权

在请求头中携带 API Key 和 JSON 内容类型：

| 请求头             | 必填 | 值                           |
| --------------- | -- | --------------------------- |
| `Authorization` | 是  | `Bearer <DeepSeek API Key>` |
| `Content-Type`  | 是  | `application/json`          |

***

<a id="text-search"></a>

## 文本搜索

<a id="text-search-request"></a>

### 请求

请求字段：

| 字段             | 类型      | 必填 | 默认值     | 说明                                                   |
| -------------- | ------- | -- | ------- | ---------------------------------------------------- |
| `type`         | string  | 否  | `text`  | 搜索类型，文本搜索默认为 `text`。                                 |
| `query`        | string  | 是  | -       | 搜索词，1～10000 个 Unicode 字符，不能全为空白，支持下方列出的搜索语法。         |
| `count`        | integer | 否  | `10`    | 返回条数，1～50。                                           |
| `ori_question` | string  | 否  | -       | 触发搜索的用户原始问题，1～10000 个字符，有助于更好地理解搜索意图，传 `null` 视为未提供。 |
| `localization` | string  | 否  | `""`    | 用于优先返回本地化搜索结果的 IP 地址。                                |
| `need_content` | boolean | 否  | `false` | 是否在 `content` 中返回网页正文，为 `false` 时 `content` 恒为空字符串。  |

请求体中的未知字段会被忽略。

**curl**

```bash
curl https://api.deepseek.com/v1/tools/search \
  -H "Authorization: Bearer <DeepSeek API Key>" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "DeepSeek V4 模型 发布",
    "count": 5,
    "need_content": true
  }'
```

**python**

```python
import requests

response = requests.post(
    "https://api.deepseek.com/v1/tools/search",
    headers={
        "Authorization": "Bearer <DeepSeek API Key>",
    },
    json={
        "query": "DeepSeek V4 模型 发布",
        "count": 5,
        "need_content": True,
    },
)
response.raise_for_status()

for result in response.json()["results"]:
    print(result["title"], result["url"])
    print(result["summary"])
```

<a id="query-operators"></a>

#### 搜索语法

`query` 中的搜索语法会原样传递给搜索服务。下表中的示例将操作符与搜索词组合使用；你可以在一个 query 中组合多个操作符。

| 操作符       | 示例                                                    | 说明                                                                                     |
| --------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `site:`   | `DeepSeek site:github.com`                            | 将结果限制在指定站点，指定多个时用空格分隔并通过 `OR` 连接，例如 `DeepSeek site:github.com OR site:huggingface.co`。 |
| `-site:`  | `DeepSeek -site:example.com`                          | 排除指定站点，指定多个时用空格分隔。                                                                     |
| `-`       | `DeepSeek -广告`                                        | 排除包含指定关键词的网页，指定多个时用空格分隔。                                                               |
| `-"..."`  | `DeepSeek -"release notes"`                           | 排除包含指定短语的网页，短语内可以包含空格，指定多个时用空格分隔。                                                      |
| `"..."`   | `DeepSeek "精确短语"`                                     | 精确匹配指定短语，指定多个时用空格分隔。                                                                   |
| `lang:`   | `DeepSeek lang:zh,en`                                 | 将结果限制在指定语言，多种语言用逗号分隔，例如 `lang:zh,en`。                                                  |
| `after:`  | `DeepSeek after:2025` 或 `DeepSeek after:2025-01-01`   | 将结果限制在指定日期之后发布的网页。                                                                     |
| `before:` | `DeepSeek before:2026` 或 `DeepSeek before:2026-06-01` | 将结果限制在指定日期之前发布的网页。                                                                     |

例如：

```json
{
  "query": "DeepSeek 模型 site:github.com OR site:huggingface.co lang:zh after:2025",
  "count": 10
}
```

<a id="text-search-response"></a>

### 响应

请求成功时返回 HTTP 200，`type` 为 `text`，响应包含 `results` 数组。搜索正常结束但没有匹配结果时，返回空数组。

`results` 中每一项包含以下字段：

| 字段             | 类型            | 说明                                              |
| -------------- | ------------- | ----------------------------------------------- |
| `rerank_score` | number        | 排序分数，0～3 分，综合考虑相关性、权威性、时效性等维度，大于等于 1.5 分为优质结果。  |
| `title`        | string        | 标题。                                             |
| `url`          | string        | 结果链接。                                           |
| `snippet`      | string        | 短摘要，与 query 相关，通常为 100～200 字符，适用于前端展现。          |
| `summary`      | string        | 长摘要，与 query 相关，通常为 600～800 字符，适用于给模型阅读。         |
| `content`      | string        | 网页正文，`need_content` 为 `false` 或正文缺失时为空字符串。      |
| `site_name`    | string 或 null | 站点名称，缺失时为 `null`。                               |
| `site_icon`    | string 或 null | 站点图标 URL，缺失时为 `null`。                           |
| `date`         | string 或 null | 发布时间，统一为东八区的 RFC 3339 格式（`+08:00`），未知时为 `null`。 |
| `authority`    | integer       | 网页权威性，0～4（`-1` 表示未知），大于等于 3 为极权威结果。             |

```json
{
  "type": "text",
  "results": [
    {
      "rerank_score": 2.4,
      "title": "DeepSeek V4 模型发布",
      "url": "https://example.com/deepseek-v4",
      "snippet": "DeepSeek V4 已上线，支持工具调用与长上下文。",
      "summary": "DeepSeek 发布了 V4 模型。此次发布改进了工具调用与长上下文能力，适合 Agent 工作流。",
      "content": "DeepSeek V4 现已正式上线……",
      "site_name": "Example News",
      "site_icon": "https://example.com/favicon.ico",
      "date": "2026-06-01T08:00:00+08:00",
      "authority": 3
    }
  ]
}
```

***

<a id="image-search"></a>

## 图片搜索

图片搜索支持以文搜图和以图搜图，`type` 分别是 `text_to_image` 与 `image_to_image`。两种方式返回的结果都包含图片和文字。

<a id="text-to-image"></a>

### 请求（以文搜图）

用文本搜索图片。

请求字段：

| 字段             | 类型      | 必填 | 默认值     | 说明                                                   |
| -------------- | ------- | -- | ------- | ---------------------------------------------------- |
| `type`         | string  | 是  | -       | 设为 `text_to_image`。                                  |
| `query`        | string  | 是  | -       | 搜索词，1～10000 个 Unicode 字符，不能全为空白。                     |
| `count`        | integer | 否  | `10`    | 返回条数，1～50。                                           |
| `ori_question` | string  | 否  | -       | 触发搜索的用户原始问题，1～10000 个字符，有助于更好地理解搜索意图，传 `null` 视为未提供。 |
| `localization` | string  | 否  | `""`    | 用于优先返回本地化搜索结果的 IP 地址。                                |
| `need_content` | boolean | 否  | `false` | 是否在 `content` 中返回图文内容。为 `false` 时，`content` 为空数组。    |

请求体中的未知字段会被忽略。`text_to_image` 不接受 `image` 字段，传入会返回 `400`。

```bash
curl https://api.deepseek.com/v1/tools/search \
  -H "Authorization: Bearer <DeepSeek API Key>" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "text_to_image",
    "query": "DeepSeek V4 发布海报",
    "count": 5
  }'
```

<a id="image-to-image"></a>

### 请求（以图搜图）

用图片搜索，可以附带文字 query。

请求字段：

| 字段             | 类型      | 必填 | 默认值     | 说明                                                                                                                                |
| -------------- | ------- | -- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `type`         | string  | 是  | -       | 设为 `image_to_image`。                                                                                                              |
| `query`        | string  | 否  | -       | 可选的辅助检索文本。提供时为 1～10000 个 Unicode 字符，不能全为空白。                                                                                       |
| `image`        | object  | 是  | -       | 查询图片。`url` 与 `base64` 必须且只能传一个。                                                                                                   |
| `image.url`    | string  | 否  | -       | 查询图片地址：不超过 8192 个字符，必须是含 host 的 HTTP/HTTPS URL，且不能携带用户名或密码。                                                                       |
| `image.base64` | string  | 否  | -       | 查询图片的纯 Base64（标准字母表），不接受 `data:` 前缀；解码后不超过 32 MiB。                                                                                |
| `image.region` | object  | 否  | 整图      | 查询图片中参与搜索的区域，使用相对坐标 `[0, 1]`。`x_min`、`y_min` 缺省为 `0`，`x_max`、`y_max` 缺省为 `1`；要求 `x_max > x_min`、`y_max > y_min`。设置后只使用裁剪出的区域进行搜索。 |
| `count`        | integer | 否  | `10`    | 返回条数，1～50。                                                                                                                        |
| `ori_question` | string  | 否  | -       | 触发搜索的用户原始问题，1～10000 个字符，有助于更好地理解搜索意图，传 `null` 视为未提供。                                                                              |
| `localization` | string  | 否  | `""`    | 用于优先返回本地化搜索结果的 IP 地址。                                                                                                             |
| `need_content` | boolean | 否  | `false` | 是否在 `content` 中返回图文内容。为 `false` 时，`content` 为空数组。                                                                                 |

请求体中的未知字段会被忽略。

```bash
curl https://api.deepseek.com/v1/tools/search \
  -H "Authorization: Bearer <DeepSeek API Key>" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "image_to_image",
    "image": {
      "url": "https://api-docs.deepseek.com/img/chatbot_response_blocks_cn.webp",
      "region": {"x_min": 0.15, "y_min": 0.10, "x_max": 0.85, "y_max": 0.90}
    },
    "query": "同风格海报",
    "count": 5
  }'
```

如果要在请求体中直接传入查询图片，使用 `image.base64` 代替 `image.url`：

```json
{
  "type": "image_to_image",
  "image": {"base64": "<BASE64_DATA>"}
}
```

<a id="image-input-limits"></a>

#### 图片输入限制

| 限制项                                    | 数值                     |
| -------------------------------------- | ---------------------- |
| 支持的格式                                  | JPEG、PNG、GIF（取首帧）、WebP |
| 单张查询图片大小（`image.url` / `image.base64`） | 32 MiB                 |
| 图片尺寸                                   | 单边 10～8192 像素          |
| `image.url` 长度                         | 8192 个字符               |
| 请求体大小                                  | 48 MiB                 |

<a id="image-search-response"></a>

### 响应

请求成功时返回 HTTP 200，`type` 回显本次请求的搜索类型，响应包含 `results` 数组。搜索正常结束但没有匹配结果时，返回空数组。注意：文本搜索返回的 `content` 是字符串，图片搜索返回的 `content` 是文字与图片交织组成的数组。

`results` 中每一项包含以下字段：

| 字段                    | 类型            | 说明                                                                                                                                                  |
| --------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `image`               | object        | 网页中最匹配的图片。                                                                                                                                          |
| `image.originurl`     | string        | 网页中最匹配图片的原图地址。该字段可能不存在，也不保证能访问。                                                                                                                     |
| `image.image_alt`     | string        | 网页中最匹配图片的替代文本（对应 `originurl` 的图片 `alt`）；缺失或未匹配时为空字符串。                                                                                               |
| `image.url`           | string 或 null | 原图的临时链接，不可用时为 `null`。见 [图片外链](#image-links)。                                                                                                        |
| `image.thumbnail_url` | string 或 null | 缩略图的临时链接，不可用时为 `null`。见 [图片外链](#image-links)。                                                                                                       |
| `rerank_score`        | number        | 排序分数，0～3 分，综合考虑相关性、权威性、时效性等维度，大于等于 1.5 分为优质结果。                                                                                                      |
| `title`               | string        | 标题。                                                                                                                                                 |
| `url`                 | string        | 图片所在来源页的链接。                                                                                                                                         |
| `snippet`             | string        | 短摘要，与 query 相关，通常为 100～200 字符，适用于前端展现。                                                                                                              |
| `summary`             | string        | 长摘要，与 query 相关，通常为 600～800 字符，适用于给模型阅读。                                                                                                             |
| `content`             | array         | 页面正文，按原顺序拆分的文字与图片分段；`need_content` 为 `false` 时为空数组。每项为 `{"type": "text", "text": "..."}` 或 `{"type": "image", "img_url": "...", "img_alt": "..."}`。 |
| `site_name`           | string 或 null | 站点名称，缺失时为 `null`。                                                                                                                                   |
| `site_icon`           | string 或 null | 站点图标 URL，缺失时为 `null`。                                                                                                                               |
| `date`                | string 或 null | 发布时间，统一为东八区的 RFC 3339 格式（`+08:00`），未知时为 `null`。                                                                                                     |
| `authority`           | integer       | 网页权威性，0～4（`-1` 表示未知），大于等于 3 为极权威结果。                                                                                                                 |

```json
{
  "type": "text_to_image",
  "results": [
    {
      "image": {
        "originurl": "https://img.example.com/deepseek-v4-poster.png",
        "image_alt": "DeepSeek V4 发布海报",
        "url": "https://example.com/image/<token>",
        "thumbnail_url": "https://example.com/image/<thumbnail-token>"
      },
      "rerank_score": 2.1,
      "title": "DeepSeek V4 发布海报",
      "url": "https://example.com/posters/deepseek-v4",
      "snippet": "DeepSeek V4 发布海报，带有模型名称与版本。",
      "summary": "DeepSeek V4 发布相关的海报，带有模型名称与版本。",
      "content": [
        {"type": "text", "text": "DeepSeek V4 现已正式上线。"},
        {"type": "image", "img_url": "https://img.example.com/deepseek-v4-poster.png", "img_alt": "DeepSeek V4 发布海报"},
        {"type": "text", "text": "详情见官方公告。"}
      ],
      "site_name": "Example News",
      "site_icon": "https://example.com/favicon.ico",
      "date": "2026-06-01T08:00:00+08:00",
      "authority": 2
    }
  ]
}
```

<a id="image-links"></a>

#### 图片外链

`image.url` 与 `image.thumbnail_url` 是 DeepSeek 图片服务提供的临时链接，可直接用于 `<img>` 标签等场景，不需要 API Key，也不计费。

- 链接有效期为 7 天，过期后访问会返回 HTTP `410`，无效或被修改的链接会返回 HTTP `404`。重新发起搜索即可获取新链接。
- 链接格式不属于接口约定的一部分。请把它当作不透明字符串原样使用，不要解析或修改。
- 访问链接会按原样返回图片字节，不做转码。`Content-Type` 为识别出的图片格式（JPEG、PNG、GIF 或 WebP），无法识别时为 `application/octet-stream`。

***

## 错误

错误响应使用 OpenAI 兼容的错误格式，`param` 字段恒为 `null`。

```json
{
  "error": {
    "message": "'count' must be between 1 and 50",
    "type": "invalid_request_error",
    "param": null,
    "code": "invalid_request_error"
  }
}
```

输入或查询图片未通过内容审核时返回 `400`，错误消息为 `Content Exists Risk`。

| HTTP 状态码 | 说明                                                        |
| -------- | --------------------------------------------------------- |
| 400      | 请求头或请求体不合法，包括 JSON 格式错误或字段值无效。图片搜索中，查询图片可能无法获取、无效或格式不受支持。 |
| 401      | API Key 缺失或无效。                                            |
| 402      | 账号余额不足。                                                   |
| 408      | 读取请求体超时。                                                  |
| 413      | 请求体超过大小限制。                                                |
| 429      | 超过 Search 的 QPS 限制。                                       |
| 500      | 服务器内部错误。                                                  |
| 503      | 图片预处理服务繁忙，请稍后重试。                                          |
| 504      | 下游请求超时。                                                   |

Search 接口是只读请求。遇到 HTTP 408、429 或 5xx 错误时，请等待后重试。遇到 HTTP 402 时，请先充值再重试。对于其它 4xx 错误，如不修改请求，请勿重试。

***

<a id="billing"></a>

## 计费

Search API 按成功请求次数计费，不按 token 或返回结果条数计费：

| API                 | 计费单位          | 价格 |
| ------------------- | ------------- | -- |
| Search API（文本与图片搜索） | 每 1,000 次成功请求 | 5元 |

请求只有返回 HTTP 200 且 `results` 非空时才会计费。请求失败、搜索无结果、超时，以及图片搜索在发起搜索前失败（例如查询图片无法获取或无效）均不计费。`count` 只控制返回的结果条数，不影响单次请求的价格。文本搜索与图片搜索价格相同，共用同一个 QPS 额度。

模型通过服务端工具执行的搜索不计费（文本搜索、图片搜索与网页抓取），只有模型 Token 用量计费。服务端工具包括[联网工具](web_tools.md#billing)、Responses API 的 `web_search`、Claude Code 的 Web Search，以及 DeepSeek Harness 中「网页搜索提供方」设为「DeepSeek 服务端搜索」或「自动」（默认值）时的搜索。

客户端直接调用 Search API 的搜索按上表价格计费，例如 DeepSeek Harness 中「网页搜索提供方」为「DeepSeek Search API」时的搜索，以及 [Codex Alpha Search](../quick_start/agent_integrations/codex.md)。

***

<a id="rate-limits"></a>

## 限速

对每个账号，Search 的 QPS 限制为：

| API    | QPS 限制 |
| ------ | ------ |
| Search | 100    |

文本搜索与图片搜索共用该额度。QPS（每秒请求数）限制按账号粒度计算，与使用哪个 API Key 无关，并与模型并发限制相互独立。超过账号级 QPS 限制的请求会收到 HTTP 429 错误码。
