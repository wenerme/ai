---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.jiekou.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 查询任务结果

> 查阅接口AI 查询任务结果接口，用 task_id 获取异步任务的状态、进度和失败原因，以及生成的图像、视频或音频地址。

`GET https://api.highwayapi.ai/v3/async/task-result`

「查询任务结果 API」用来获取异步任务返回的图像、音频或视频结果。

## 请求头

**Content-Type** `string` *required*

枚举值: `application/json`

**Authorization** `string` *required*

Bearer 身份验证格式: Bearer \{\{API 秘钥}}。

## 查询参数

**task\_id** `string` *required*

在异步 API 的 200 响应中返回的 task\_id 值。

## 响应信息参数

**extra** `object`

**properties**

**seed** `string`

**debug\_info** `object`

调试信息

**properties**

**request\_info** `string`

记录请求参数以用于调试。

**submit\_time\_ms** `string`

任务提交时的时间戳（以毫秒为单位）。

**execute\_time\_ms** `string`

任务开始执行时的时间戳（以毫秒为单位）。

**complete\_time\_ms** `string`

任务完成时的时间戳（以毫秒为单位）。

**task** `object` *required*

任务详细信息。

**properties**

**task\_id** `string` *required*

任务 ID。

**status** `string` *required*

任务当前状态。枚举值:

* `TASK_STATUS_QUEUED`：任务排队中，等待处理；
* `TASK_STATUS_SUCCEED`：任务已成功；
* `TASK_STATUS_FAILED`：任务失败；
* `TASK_STATUS_PROCESSING`：任务正在处理中；

**reason** `string`

任务失败原因，当任务失败时，该字段有效。

**task\_type** `string` *required*

任务的类型。

**eta** `number`

任务预计完成时间，以秒为单位。只有部分 API 该字段有效。

**progress\_percent** `number`

任务完成的进度百分比。此功能目前仅适用于：\
&#x20;1\. 视频生成 API; \
&#x20;2\. 文本到图像 API 和 图像到图像 API。

**images** `object[]`

返回与图像类任务的输出图片结果。

**properties**

**image\_url** `string`

图像 URL。

**image\_url\_ttl** `integer`

图像 URL 过期时间（以秒为单位）。默认值为 3600 秒。

**image\_type** `string`

图像类型。枚举值: `jpeg, png, webp`

**videos** `object[]`

返回与视频类任务的输出视频结果。

**properties**

**video\_url** `string`

视频 URL。

**video\_url\_ttl** `string`

视频 URL 过期时间（以秒为单位）。默认值为 3600 秒。

**video\_type** `string`

视频类型。枚举值: `mp4, gif`

**audios** `object[]`

返回与音频类任务的输出音频结果。

**properties**

**audio\_url** `string`

音频 URL。

**audio\_url\_ttl** `string`

音频 URL 过期时间（以秒为单位）。默认值为 3600 秒。

**audio\_type** `string`

音频类型。枚举值: `wav`

**audio\_metadata** `object`

生成的音频文件的详细元数据信息。

**properties**

**text** `string`

音频包含的文本信息。

**start\_time** `number`

文本的开始时间（以秒为单位）。

**end\_time** `number`

文本的结束时间（以秒为单位）。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
