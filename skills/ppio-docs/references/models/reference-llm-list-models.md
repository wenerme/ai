---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://ppio.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 列出模型

> 了解 PPIO 模型列表接口的使用方式，查阅如何获取模型信息，为应用准备模型选择与请求配置提供接入参考。

列出当前可用的 LLM 模型，并提供每个模型的基本信息。

该 Endpoint 与 OpenAI API 兼容。

## 请求头

**Content-Type** `string` *required*

枚举值：application/json。

**Authorization** `string` *required*

Bearer 身份验证格式，例如：Bearer \{\{API 密钥}}。

## 响应参数

**data** `object[]` *required*

包含以下属性的模型对象的数组。字段含义与[检索模型](reference-llm-retrieve-model.md)接口返回的模型对象一致。

**properties**

**id** `string` *required*

模型 ID ，用于标识模型。可以在 API Endpoints 中引用。

**created** `integer` *required*

模型创建时的 Unix 时间戳（以秒为单位）。

**object** `string` *required*

对象类型。取值固定为 model 。

**owned\_by** `string` *required*

模型所属方。取值固定为 ppio 。

**permission** `null` *required*

OpenAI 兼容字段，固定返回 null 。

**root** `string` *required*

OpenAI 兼容字段，固定返回空字符串。

**parent** `string` *required*

OpenAI 兼容字段，固定返回空字符串。

**title** `string` *required*

模型名称，与 id 相同。

**display\_name** `string` *required*

模型展示名称，例如 GLM 5.1 。

**description** `string` *required*

模型描述。

**tags** `string[]` *required*

模型标签列表，没有标签时为空数组。

**model\_type** `string` *required*

模型类型，取值为 chat 。

**status** `integer` *required*

模型状态。1 表示可用，3 表示待上线，4 表示已下架。

**context\_size** `integer` *required*

模型允许的最大上下文长度。

**max\_output\_tokens** `integer`

模型单次请求允许输出的最大 Token 数。

**min\_output\_tokens** `integer`

模型单次请求要求输出的最小 Token 数。仅配置了该限制的模型返回。

**features** `string[]`

模型支持的能力标识，取值为 function-calling 、structured-outputs 、reasoning 、serverless 。没有能力标识的模型不返回该字段。

**endpoints** `string[]` *required*

模型支持的 Endpoint，取值为 chat/completions 、completions 、responses 、anthropic 。

**input\_modalities** `string[]` *required*

模型支持的输入模态，取值为 text 、image 、video 、audio 。

**output\_modalities** `string[]` *required*

模型支持的输出模态，取值为 text 、audio 。

**input\_token\_price\_per\_m** `integer` *required*

输入价格（每百万 Token）。单位为万分之一元，例如 60000 表示 6 元。已包含当前生效的折扣，与 pricing.prompt.price\_per\_m 相同；不返回 pricing 的模型该值为 0。

**output\_token\_price\_per\_m** `integer` *required*

输出价格（每百万 Token）。单位为万分之一元。已包含当前生效的折扣，与 pricing.completion.price\_per\_m 相同；不返回 pricing 的模型该值为 0。

**pricing** `object`

按计费项拆分的价格，每个计费项同时给出目录价和折后价。没有价格的模型不返回该字段。

每个计费项都包含以下 4 个字段：

* origin\_price\_per\_m：目录价（每百万 Token），单位为万分之一元。
* price\_per\_m：当前生效折扣后的价格（每百万 Token），单位为万分之一元。没有折扣时与 origin\_price\_per\_m 相同。
* origin\_price\_per\_m\_decimal：目录价（每百万 Token），单位为元，以字符串返回。
* price\_per\_m\_decimal：折后价（每百万 Token），单位为元，以字符串返回。

精确值以 decimal 字段为准；decimal 字段为空字符串时以整数字段为准。

**properties**

**prompt** `object` *required*

输入 Token 价格。

**completion** `object` *required*

输出 Token 价格。

**input\_cache\_read** `object`

缓存读取价格，即命中 Prompt Cache 的输入 Token 价格。仅支持 Prompt Cache 的模型返回。

**input\_cache\_write** `object`

缓存写入价格，即写入 Prompt Cache 的输入 Token 价格。仅缓存写入单独计费的模型返回。

**input\_cache\_write\_1h** `object`

缓存有效期为 1 小时时的缓存写入价格。仅支持 1 小时缓存的模型返回。

**multimodal\_input** `object[]`

按输入模态拆分的输入价格，仅按模态分别计价的模型返回。每项包含 modals（模态列表，例如 \["image"]）、input\_token\_base\_price（目录价）和 input\_token\_discount\_price（折后价），价格为每百万 Token，单位为万分之一元。

**multimodal\_output** `object[]`

按输出模态拆分的输出价格，仅按模态分别计价且有非文本输出的模型返回。每项包含 modals、output\_token\_base\_price（目录价）和 output\_token\_discount\_price（折后价），价格为每百万 Token，单位为万分之一元。

**is\_tiered\_billing** `boolean` *required*

是否阶梯计费。为 true 时价格按单次请求的 Token 数分区间，各区间价格见 tiered\_billing\_configs 。

**tiered\_billing\_configs** `object[]`

阶梯计费配置，仅 is\_tiered\_billing 为 true 时返回。单次请求按输入 Token 数落入的区间计费；少数模型同时按输出 Token 数划分区间。阶梯计费模型的实际价格以各区间的 pricing 为准，顶层 input\_token\_price\_per\_m 和 output\_token\_price\_per\_m 与最高输入区间一致。

**properties**

**min\_tokens** `integer` *required*

区间的输入 Token 数下限。

**max\_tokens** `integer` *required*

区间的输入 Token 数上限。

**output\_min\_tokens** `integer`

区间的输出 Token 数下限。仅同时按输出 Token 数划分的区间返回。

**output\_max\_tokens** `integer`

区间的输出 Token 数上限。仅同时按输出 Token 数划分的区间返回。

**pricing** `object` *required*

该区间的价格，结构与顶层 pricing 相同，包含 prompt 、completion 以及该区间单独配置的缓存计费项。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
