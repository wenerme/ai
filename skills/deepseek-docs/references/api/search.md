# 网页搜索

搜索网页或图片，返回结构化的结果列表。支持文本搜索与图片搜索。请求字段、搜索语法、图片外链、错误处理和计费说明请参考[网页搜索指南](../guides/search.md)。

## 接口

```http
POST /v1/tools/search
```

operationId: `search`

### 服务地址

- `https://api.deepseek.com`

## 身份验证

### 验证方式 1

**bearerAuth**

`Authorization: Bearer <API_KEY>`

```yaml
type: http
scheme: bearer
```

## 请求体

**必填**

### application/json

- 引用: [SearchRequest](#schema-search-request) (`#/components/schemas/SearchRequest`)

## 响应

### 200

OK, 返回搜索结果。

#### application/json

- 引用: [SearchResponse](#schema-search-response) (`#/components/schemas/SearchResponse`)

**示例**

```json
{
  "type": "text",
  "results": [
    {
      "rerank_score": 2.4,
      "title": "DeepSeek V4 model released",
      "url": "https://example.com/deepseek-v4",
      "snippet": "DeepSeek V4 is now available, with tool calling and long-context support.",
      "summary": "DeepSeek has released the V4 model. The release adds improved tool calling and long-context support for agent workflows.",
      "content": "",
      "site_name": "Example News",
      "site_icon": "https://example.com/favicon.ico",
      "date": "2026-06-01T08:00:00+08:00",
      "authority": 3
    }
  ]
}
```

## 代码示例

### curl

```bash
# Set DEEPSEEK_API_KEY to your API key before running this example.
curl --silent --show-error --max-time 60 "https://api.deepseek.com/v1/tools/search" \
  --header "Authorization: Bearer ${DEEPSEEK_API_KEY}" \
  --header "Content-Type: application/json" \
  --data '{
  "query": "DeepSeek API documentation",
  "count": 1,
  "need_content": false
}'
```

### Python — requests

```python
# Set DEEPSEEK_API_KEY to your API key before running this example.
import os
import requests

response = requests.post(
    "https://api.deepseek.com/v1/tools/search",
    headers={"Authorization": f"Bearer {os.environ['DEEPSEEK_API_KEY']}"},
    json={
        "query": "DeepSeek API documentation",
        "count": 1,
        "need_content": False,
    },
    timeout=60,
)
response.raise_for_status()
for result in response.json()["results"]:
    print(result["title"], result["url"])
    print(result["summary"])
```

## 引用的数据结构

### schema-search-request

**SearchRequest** — `#/components/schemas/SearchRequest`

搜索请求。通过 `type` 选择文本搜索或图片搜索。

- `type`: `object`

- **字段**

  - **`type`** (可选)

    搜索类型：`text` 为文本搜索，`text_to_image` 为以文搜图，`image_to_image` 为以图搜图。默认为 `text`。

    - `type`: `string`

    - `enum`: `["text","text_to_image","image_to_image"]`

    - `default`: `text`

  - **`query`** (可选)

    搜索词。`text` 与 `text_to_image` 必填，`image_to_image` 可选（作为辅助检索文本）。必须为 1～10000 个 Unicode 字符，且不能全为空白。`text` 支持 `site:`、`-site:`、引号等搜索语法。

    - `type`: `string`

    - `minLength`: `1`

    - `maxLength`: `10000`

  - **`image`** (可选)

    - 引用: [SearchImage](#schema-search-image) (`#/components/schemas/SearchImage`)

  - **`count`** (可选)

    返回条数，取值在 1 到 50 之间，默认为 10。

    - `type`: `integer`

    - `minimum`: `1`

    - `maximum`: `50`

    - `default`: `10`

  - **`ori_question`** (可选)

    触发搜索的用户原始问题，1～10000 个字符。提供该字段有助于更好地理解搜索意图；传 `null` 视为未提供。

    - `type`: `string`

    - `nullable`: `true`

    - `minLength`: `1`

    - `maxLength`: `10000`

  - **`localization`** (可选)

    用于优先返回本地化搜索结果的 IP 地址，默认为空字符串。

    - `type`: `string`

    - `default`: `""`

  - **`need_content`** (可选)

    是否在 `content` 中返回网页正文。默认为 `false`；为 `false` 时，文本搜索的 `content` 为空字符串，图片搜索的 `content` 为空数组。

    - `type`: `boolean`

    - `default`: `false`

### schema-search-response

**SearchResponse** — `#/components/schemas/SearchResponse`

- `type`: `object`

- `required`: `["type","results"]`

- **字段**

  - **`type`** (必填)

    本次请求的搜索类型。

    - `type`: `string`

    - `enum`: `["text","text_to_image","image_to_image"]`

  - **`results`** (必填)

    搜索结果；没有匹配结果时为空数组。

    - `type`: `array`

    - **数组元素**

      - 引用: [SearchResult](#schema-search-result) (`#/components/schemas/SearchResult`)

### schema-search-image

**SearchImage** — `#/components/schemas/SearchImage`

`image_to_image` 的查询图片。`type` 为 `image_to_image` 时必填，其它类型不接受该字段。`url` 与 `base64` 必须且只能传一个。

- `type`: `object`

- **字段**

  - **`url`** (可选)

    查询图片地址。不超过 8192 个字符，必须为含 host 的 HTTP/HTTPS URL，且不能携带用户名或密码。

    - `type`: `string`

    - `maxLength`: `8192`

  - **`base64`** (可选)

    查询图片的纯 Base64（标准字母表），不接受 `data:` 前缀；解码后不超过 32 MiB。

    - `type`: `string`

  - **`region`** (可选)

    - 引用: [SearchImageRegion](#schema-search-image-region) (`#/components/schemas/SearchImageRegion`)

### schema-search-result

**SearchResult** — `#/components/schemas/SearchResult`

- `type`: `object`

- `required`: `["rerank_score","title","url","snippet","summary","content","site_name","site_icon","date","authority"]`

- **字段**

  - **`rerank_score`** (必填)

    排序分数，0～3 分，综合考虑相关性、权威性、时效性等维度。大于等于 1.5 分为优质结果。

    - `type`: `number`

    - `format`: `float`

    - `minimum`: `0`

    - `maximum`: `3`

  - **`title`** (必填)

    搜索结果标题。

    - `type`: `string`

  - **`url`** (必填)

    搜索结果链接；图片搜索时为图片所在来源页的链接。

    - `type`: `string`

  - **`snippet`** (必填)

    短摘要，与 query 相关，通常为 100～200 字符，适用于前端展现。

    - `type`: `string`

  - **`summary`** (必填)

    长摘要，与 query 相关，通常为 600～800 字符，适用于给模型阅读。

    - `type`: `string`

  - **`content`** (必填)

    网页正文。文本搜索时为字符串，`need_content` 为 `false` 或正文缺失时为空字符串；图片搜索时为按原顺序排列的文字与图片分段数组，`need_content` 为 `false` 时为空数组。

    - **oneOf**

      - oneOf 1

        - `type`: `string`

      - oneOf 2

        - `type`: `array`

        - **数组元素**

          - 引用: [SearchContentSegment](#schema-search-content-segment) (`#/components/schemas/SearchContentSegment`)

  - **`site_name`** (必填)

    站点名称；缺失时为 `null`。

    - `type`: `string`

    - `nullable`: `true`

  - **`site_icon`** (必填)

    站点图标 URL；缺失时为 `null`。

    - `type`: `string`

    - `nullable`: `true`

  - **`date`** (必填)

    发布时间，统一为东八区的 RFC 3339 格式（`+08:00`）；未知时为 `null`。

    - `type`: `string`

    - `format`: `date-time`

    - `nullable`: `true`

    **示例**

    ```json
    "2026-06-01T08:00:00+08:00"
    ```

  - **`authority`** (必填)

    网页权威性，0～4（`-1` 表示未知）；大于等于 3 为极权威结果。

    - `type`: `integer`

    - `minimum`: `-1`

    - `maximum`: `4`

  - **`image`** (可选)

    - 引用: [SearchResultImage](#schema-search-result-image) (`#/components/schemas/SearchResultImage`)

### schema-search-image-region

**SearchImageRegion** — `#/components/schemas/SearchImageRegion`

查询图片中参与搜索的区域，使用相对坐标，取值 0～1。默认使用整张图片；设置后只使用裁剪出的区域。要求 `x_max > x_min`、`y_max > y_min`。

- `type`: `object`

- **字段**

  - **`x_min`** (可选)

    区域左边界，默认为 0。

    - `type`: `number`

    - `minimum`: `0`

    - `maximum`: `1`

    - `default`: `0`

  - **`y_min`** (可选)

    区域上边界，默认为 0。

    - `type`: `number`

    - `minimum`: `0`

    - `maximum`: `1`

    - `default`: `0`

  - **`x_max`** (可选)

    区域右边界，默认为 1。

    - `type`: `number`

    - `minimum`: `0`

    - `maximum`: `1`

    - `default`: `1`

  - **`y_max`** (可选)

    区域下边界，默认为 1。

    - `type`: `number`

    - `minimum`: `0`

    - `maximum`: `1`

    - `default`: `1`

### schema-search-content-segment

**SearchContentSegment** — `#/components/schemas/SearchContentSegment`

图片搜索响应中 `content` 的一个分段。`text` 分段包含 `text`；`image` 分段包含 `img_url` 与 `img_alt`。

- `type`: `object`

- `required`: `["type"]`

- **字段**

  - **`type`** (必填)

    分段类型。

    - `type`: `string`

    - `enum`: `["text","image"]`

  - **`text`** (可选)

    `text` 分段的文字内容。

    - `type`: `string`

  - **`img_url`** (可选)

    `image` 分段的图片地址。

    - `type`: `string`

  - **`img_alt`** (可选)

    `image` 分段的图片替代文本。

    - `type`: `string`

### schema-search-result-image

**SearchResultImage** — `#/components/schemas/SearchResultImage`

网页中最匹配的图片，仅在图片搜索时返回。

- `type`: `object`

- `required`: `["image_alt","url","thumbnail_url"]`

- **字段**

  - **`originurl`** (可选)

    网页中最匹配图片的原图地址。该字段可能不存在，也不保证能访问。

    - `type`: `string`

  - **`image_alt`** (必填)

    网页中最匹配图片的替代文本（对应 `originurl` 的图片 `alt`）；缺失或未匹配时为空字符串。

    - `type`: `string`

  - **`url`** (必填)

    原图的临时链接，不可用时为 `null`。见[网页搜索指南](https://api-docs.deepseek.com/zh-cn/guides/search.md#image-links)中的「图片外链」一节。

    - `type`: `string`

    - `nullable`: `true`

  - **`thumbnail_url`** (必填)

    缩略图的临时链接，不可用时为 `null`。见[网页搜索指南](https://api-docs.deepseek.com/zh-cn/guides/search.md#image-links)中的「图片外链」一节。

    - `type`: `string`

    - `nullable`: `true`
