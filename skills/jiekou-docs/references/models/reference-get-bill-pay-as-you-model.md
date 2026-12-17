---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.jiekou.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 查询账单

> 查阅接口AI 查询账单接口的请求参数与响应字段，按小时、天、周或月获取汇总或大语言模型账单，并了解以美元计的金额字段精度。

## 请求头

**Content-Type** `string` *required*

枚举值: `application/json`

**Authorization** `string` *required*

Bearer 身份验证格式: Bearer \{\{API 秘钥}}。

## 响应信息

**cycleType** `string` *required*

计费周期粒度。选项：

* `Hour`：按小时
* `Day`: 按天
* `Week`：按周
* `Month`：按月

**productCategory** `string` *required*

产品类型。选项：

* `summary`：汇总账单
* `llm`： 大语言模型

**productName** `string`

产品名称。支持模糊匹配。

**startTime** `string`

查询账单周期的开始时间，时间戳（秒），默认值：0。

**endTime** `string`

查询账单周期的结束时间，时间戳（秒），默认值：0。

**ownerId** `string`

指定要查询的实例 ID。

## 金额精度说明

Decimal 金额字段为十进制字符串，单位为美元，无需除以 10000。

具有对应 Decimal 字段的旧整数金额字段已标记为【弃用】，仍保留兼容，JSON 中以字符串返回，单位为 1/10000 美元。

## 响应信息参数

**bills** `object[]` *required*

按需实例计费信息。

**属性**

**userId** `string` *required*

实例所属的用户 ID。

**startTime** `string` *required*

账单的开始时间。格式为 Unix 时间戳。

**endTime** `string` *required*

账单的结束时间。格式为 Unix 时间戳。

**billingMethod** `int32` *required*

实例的计费方式。值为 1 表示按需计费。

**productName** `string` *required*

产品名称。

**category** `string` *required*

产品类别。

**ownerID** `string` *required*

实例 ID。

**billNum0** `string` *required*

* llm：输入 tokens

**billNum1** `string` *required*

* llm：输出 tokens

**basePrice0** `string` *required*

原价

**basePrice1** `string` *required*

无意义

**discountPrice0** `string` *required*

* llm：输入 tokens 单价
* 其他：单价

**discountPrice1** `string` *required*

* llm：输出 tokens 单价

**originAmountDecimal** `string` *required*

原始金额（未抵扣）。 十进制字符串，单位为美元。

**amountDecimal** `string` *required*

总价。 十进制字符串，单位为美元。

**voucherAmountDecimal** `string` *required*

代金券扣除金额。 十进制字符串，单位为美元。

**payableDecimal** `string` *required*

现金支付金额。 十进制字符串，单位为美元。

**payAmountDisplay** `float` *required*

**pricePrecision** `int32` *required*

价格精度。

**productId** `string` *required*

产品 ID。

**originAmount** `string` *required* *deprecated*

【弃用】原始金额（未抵扣）。 整数以字符串返回，单位为 1/10000 美元。 请使用单位为美元的 `originAmountDecimal`。

**amount** `string` *required* *deprecated*

【弃用】总价。 整数以字符串返回，单位为 1/10000 美元。 请使用单位为美元的 `amountDecimal`。

**voucherAmount** `string` *required* *deprecated*

【弃用】代金券扣除金额。 整数以字符串返回，单位为 1/10000 美元。 请使用单位为美元的 `voucherAmountDecimal`。

**payAmount** `string` *required* *deprecated*

【弃用】现金支付金额。 整数以字符串返回，单位为 1/10000 美元。 请使用单位为美元的 `payableDecimal`。

```json 200 theme={null}
{
  "bills": [
    {
      "userId": "<string>",
      "startTime": "1790812800",
      "endTime": "1790899199",
      "billingMethod": 1,
      "productName": "<string>",
      "category": "llm",
      "ownerID": "<string>",
      "billNum0": "1000",
      "billNum1": "500",
      "basePrice0": "0",
      "basePrice1": "0",
      "discountPrice0": "0",
      "discountPrice1": "0",
      "originAmountDecimal": "1.23456789",
      "amountDecimal": "1.000019",
      "voucherAmountDecimal": "0",
      "payableDecimal": "1.000019",
      "payAmount": "10000",
      "payAmountDisplay": 1,
      "pricePrecision": 1,
      "productId": "<string>",
      "originAmount": "12345",
      "amount": "10000",
      "voucherAmount": "0"
    }
  ]
}
```


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
