---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 用户权益

> 了解智谱用户权益体系，通过积分提升等级，享受模型并发权益和平台服务。

**最新版本生效日期**：2025 年 11 月 1 日

> [!NOTE]
>
> 开发者通过获取积分来提升用户权益等级。凭用户权益等级享受模型并发权益、智谱新产品体验、智谱平台服务等多项平台权益内容。

## 积分获取规则

**1. 消耗现金余额**

通过调用模型 API 接口等消耗现金余额获得积分

**2. 购买资源包**

购买产品资源包时获得对应积分

**3. 一比一兑换**

花费金额与积分按 1:1 比例兑换

> [!WARNING]
>
> 需注意，赠金账户的余额消耗不会换算到积分内。若用户发生退款动作，积分将对应变化。例如，发生退款后，在退款当月，积分将减去退款金额。

## 用户权益使用

当开发者提升用户权益等级后将获得：

> [card] 并发提升
>
> 实时推理官方模型的并发将相应增加

> [!NOTE]
>
> 相关适用模型及具体折扣可通过当前权益等级查看。

## 权益等级计算规则

### 等级权益说明

| 等级 | 积分范围 | 主要权益 |
| :- | :- | :- |
| V0 等级 | \[0, 2,000) | 基础服务 |
| V1 等级 | \[2,000, 10,000) | 并发权益 |
| V2 等级 | \[10,000, 50,000) | 更高并发 |
| V3 等级 | >= 50,000 | 最高并发 |

### 等级更新机制

> [!NOTE]
>
> 平台将于 T+1 日 06:00:00 更新积分，并根据用户最近三个月的最高积分确定本月的用户权益等级。

### 积分兑换规则

若用户参与了其他形式的折扣活动，在计算积分时，会按照折扣前的金额进行计算。例如，实时推理时获得 9 折优惠，花费 90 元时，积分将按 9 折前的 100 元记录对应积分 100。避免因为折扣原因导致积分下滑。

> [!WARNING]
>
> Batch 推理按实际扣费金额计算积分。

## 常见问题

> [accordion] 用户权益逻辑生效时间？
>
> 本逻辑从2025.11.1日 00:00:00 开始生效。

> [accordion] 如何查看我的用户权益等级？
>
> 您可以在[用户权益页面](https://bigmodel.cn/usercenter/equity-mgmt/user-rights)查看自己的积分与用户权益等级。

> [accordion] 消耗资源包中的 Tokens 会增加积分么？
>
> 不会，仅通过消耗现金余额、或三方支付购买产品时，才能产生积分。

> [accordion] 使用 Batch API 会增加积分么？
>
> 若 Batch API 调用时消耗的是现金余额（不含赠金），则会积累积分。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
