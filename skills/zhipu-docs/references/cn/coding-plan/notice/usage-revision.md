---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 老用户权益说明

> 帮助您快速了解 2026 年 7 月 30 日 GLM Coding Plan 套餐改版、已订阅用户权益保障及后续订阅安排。

> 公告发布时间：2026 年 7 月 30 日\
>
> 本文提及的所有日期和时间均以北京时间（UTC+8）为准

为提升额度计算的透明度和可预期性，GLM Coding Plan 套餐焕新上线，新版套餐采用以 Token 消耗为基础的积分制。新版套餐的具体档位、价格、积分额度及抵扣规则，请以[套餐订阅页](https://www.bigmodel.cn/glm-coding)及用量说明（[个人版](../overview.md#%E7%94%A8%E9%87%8F%E8%AF%B4%E6%98%8E)、[团队版](../team.md#%E7%94%A8%E9%87%8F%E9%A2%9D%E5%BA%A6)）为准。

> [!TIP]
>
> **要点概览**
>
> * **所有的老用户权益完全不受影响；同时，周末全天将按非高峰时段抵扣额度**
> * **V1 老用户到期前，可按本次调整前的 V2 版本价格购买及长期使用**
> * 历史版本套餐与新版套餐仅额度计算方式不同，其他权益如支持的模型将保持一致

## 一、如何判断您正在使用哪种套餐

可登录[个人控制台](https://bigmodel.cn/coding-plan/personal/overview)查看当前套餐类型，以对应本文中的后续影响。

| 套餐类型 | 识别方式 |
| :- | :- |
| V1 版个人套餐 | [套餐概览](https://bigmodel.cn/coding-plan/personal/overview) 页面显示"历史版本 V1" |
| V2 版个人套餐 | [套餐概览](https://bigmodel.cn/coding-plan/personal/overview) 页面显示"历史版本 V2" |
| 团队套餐 | [我的套餐](https://bigmodel.cn/coding-plan/team/my-plan) 页面显示"团队套餐" |
| 当前无生效套餐 | 套餐已到期或尚未订阅 |

## 二、不同用户将受到什么影响

### 1. 如果您正在使用 V1 版个人套餐

* 当前已生效套餐的价格、权益、额度及计算方式均不受影响，可正常使用至当前套餐周期结束。
* 您的 V1 套餐到期前，您可按 V2 的价格（如下表）订阅（含续订、升级）V2 套餐，订阅入口可在[套餐概览](https://bigmodel.cn/coding-plan/personal/overview)获得。

| 个人套餐 | 包月 | 包季 9 折 | 包年 8 折 |
| :- | :- | :- | :- |
| Lite | 49 | 44.1 | 39.2 |
| Pro | 149 | 134.1 | 119.2 |
| Max | 469 | 422.1 | 375.2 |

* 若您符合[《老套餐迁移与补偿说明》](https://docs.bigmodel.cn/cn/coding-plan/transition)中的相关条件，可待 V1 套餐到期、赠送的第二个 V2 套餐自动生效时，再进行续订或升级。已获得的迁移折扣仍将在原有效期内生效，并可用于订阅 V2 版套餐。

### 2. 如果您正在使用 V2 版个人套餐

* 当前套餐的价格、权益、额度及计算方式均不受影响，可按照原套餐继续使用、续订和升档。如有需求，请前往[套餐概览](https://bigmodel.cn/coding-plan/personal/overview)续订或升级 V2 套餐。

### 3. 如果您正在使用团队套餐

* 当前套餐的价格、权益、额度及计算方式均不受影响，可按照原套餐继续使用、续订。
* 当前套餐到期前，系统不会开放切换新版积分套餐；到期后，您可以订阅新版线上在售套餐。

### 4. 如果您当前没有生效套餐，或准备首次订阅

自 2026 年 7 月 30 日新版套餐上线后，当前没有生效套餐的用户和首次订阅用户，可以直接选择新版积分套餐。具体价格、积分额度及适用规则以订阅页面展示为准

## 三、历史套餐用量说明备查

> [!TIP]
>
> **限时活动**：2026 年 11 月 24 日至 2027 年 1 月 31 日，调用 GLM-5.3-Flash 所产生的消耗全部按原抵扣系数的 50% 结算，即可用额度为原来的 2 倍。

### 个人套餐（V2 版）

为了管理资源并确保所有用户的公平访问，我们进行每 5 小时的限额和每周使用额度限制，您可以在 [用量统计](https://www.bigmodel.cn/coding-plan/personal/usage) 中查看您的额度消耗进展。一次 prompt 指一次提问，每次 prompt 预计可调用模型 15-30 次。

| 套餐类型 | 每 5 小时限额 （动态刷新，额度在请求消耗 5 小时后刷新重置） | 每周限额 （自下单时开启，以 7 天为一个周期额度刷新重置） |
| :-: | :-: | :-: |
| Lite 套餐 | 最多约 80 次 prompts | 最多约 400 次 prompts |
| Pro 套餐 | 最多约 400 次 prompts | 最多约 2000 次 prompts |
| Max 套餐 | 最多约 1600 次 prompts | 最多约 8000 次 prompts |

> [!TIP]
>
> 上述次数为预估值，实际可用量会因项目复杂度、代码库大小以及是否启用自动接受等因素而有所不同。当前各模型的额度消耗规则如下：
>
> <li>
>   **GLM-5.4**：调用时将按照 “非高峰期 0.67 倍，高峰期 2 倍” 系数消耗额度。
> </li>
>
> <li>
>   **GLM-5.3**：调用时将按照 “非高峰期 1 倍，高峰期 3 倍” 系数消耗额度。
> </li>
>
> <li>
>   **GLM-5.3-Flash**：调用时将按照 “非高峰期 ~~0.4~~ 0.2 倍，高峰期 ~~1.2~~ 0.6 倍” 系数限时消耗额度。
> </li>
>
> 注：“高峰期”为**每周一至周五**的 14:00～18:00 （UTC+8）。

### 团队套餐

自 7 月 30 日起，历史版本团队套餐各席位额度统一上调 30%，以下为调整后额度。

<table>
  <thead>
    <tr>
      <th>
        套餐类型
      </th>

      <th>
        每 5 小时限额 / 席位

        （动态刷新，额度在请求消耗 5 小时后刷新重置）
      </th>

      <th>
        每周限额 / 席位

        （自下单时开启，以 7 天为一个周期额度刷新重置）
      </th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>
        团队标准版
      </td>

      <td>
        GLM-5.4：最多 1.17 亿 tokens\
        GLM-5.3：最多 0.78 亿 tokens\
        GLM-5.3-Flash：~~最多 1.95 亿 tokens~~ 最多 3.9 亿 tokens
      </td>

      <td>
        GLM-5.4：最多 5.85 亿 tokens\
        GLM-5.3：最多 3.9 亿 tokens\
        GLM-5.3-Flash：~~最多 9.75 亿 tokens~~ 最多 19.5 亿 tokens
      </td>
    </tr>

    <tr>
      <td>
        团队高级版
      </td>

      <td>
        GLM-5.4：最多 3.12 亿 tokens\
        GLM-5.3：最多 2.08 亿 tokens\
        GLM-5.3-Flash：~~最多 5.2 亿 tokens~~ 最多 10.4 亿 tokens
      </td>

      <td>
        GLM-5.4：最多 15.6 亿 tokens\
        GLM-5.3：最多 10.4 亿 tokens\
        GLM-5.3-Flash：~~最多 26 亿 tokens~~ 最多 52 亿 tokens
      </td>
    </tr>

    <tr>
      <td>
        说明
      </td>

      <td colSpan="2">
        “最多”指在 **非高峰期消耗系数** 下，可实际消耗的 Tokens 总量。

        当前各模型的额度消耗规则如下：

        <ul>
          <li>
            **GLM-5.4**：调用时将按照 “非高峰期 0.67 倍，高峰期 2 倍” 系数消耗额度。
          </li>

          <li>
            **GLM-5.3**：调用时将按照 “非高峰期 1 倍，高峰期 3 倍” 系数消耗额度。
          </li>

          <li>
            **GLM-5.3-Flash**：调用时将按照 “非高峰期 ~~0.4~~ 0.2 倍，高峰期 ~~1.2~~ 0.6 倍” 系数限时消耗额度。
          </li>
        </ul>

        \* 注：“高峰期”为**每周一至周五**的 14:00～18:00 （UTC+8）。
      </td>
    </tr>
  </tbody>
</table>


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
