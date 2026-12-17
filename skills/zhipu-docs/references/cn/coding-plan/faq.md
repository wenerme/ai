---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 常见问题

## 一、套餐详情

**Q：GLM Coding Plan 是否已支持 GLM-5.4 ？如何切换使用的模型？**

**A：** 所有套餐均支持 `GLM-5.4`、`GLM-5.3`、`GLM-5.3-Flash`。

> [!TIP]
>
> GLM-5.4 支持 1M 上下文。通过 GLM Coding Plan 使用 GLM-5.4 时，为获得更好的编码效果，建议将客户端上下文窗口设置为 `512000` tokens。 详见[如何切换模型](latest-model.md)。

***

**Q：套餐的用量额度大概是多少？**

**A:** 为了更好地管理计算资源并保障所有用户的公平使用，套餐采用 **每 5 小时限额 + 每周限额** 的使用机制，您可以在 [用量统计](https://www.bigmodel.cn/coding-plan/personal/usage) 中查看当前的额度消耗情况与剩余额度。

用量详情请见：

* [个人用量额度说明](overview.md#%E7%94%A8%E9%87%8F%E8%AF%B4%E6%98%8E)
* [团队用量额度说明](team.md#%E7%94%A8%E9%87%8F%E9%A2%9D%E5%BA%A6)

***

**Q：套餐额度有应用场景限制吗？**

**A：**  GLM Coding Plan 仅限在官方支持的 [指定工具与产品环境](tool/others.md#%E4%B8%80%E3%80%81%E9%80%82%E7%94%A8%E5%B7%A5%E5%85%B7) 中使用。在除规定工具外调用 API，不可享用 Coding 套餐的额度。 如需在自建应用、网站、机器人、SaaS 产品等场景中通过 API 集成模型能力，请使用智谱提供的标准 API 服务，并根据对应协议计费。

***

**Q：套餐体验卡有多少额度，支持使用什么模型？**

**A：**  每张体验卡包含 2,000 积分，可用于套餐支持的模型 `GLM-5.4`、`GLM-5.3`、`GLM-5.3-Flash` 及相关能力，积分用完后本次体验结束。

***

**Q：额度重置卡是什么？有什么使用规则？**

**A：**  额度重置卡是 GLM Coding Plan 在特定活动期间向用户发放的权益，使用后可将已消耗的套餐额度恢复至满额状态，无需等待下一个自然重置周期。具体使用规则如下：

1. **重置类型**：额度重置卡分为 5 小时限额重置和周限额重置两种。使用周限额重置卡时，5 小时限额会同步回满，且不额外消耗 5 小时重置次数。
2. **重置时间**：使用重置卡后，会同时刷新该额度的重置周期，即从使用时刻起重新计算下一个重置时间点。
3. **有效期规则**：每张重置卡均有独立的使用有效期，过期后自动失效。
4. **获取方式与位置**：重置卡并非套餐标准权益，一般在活动期间发放，若您获得了重置卡，可在您套餐的用量统计页面查看。

***

**Q：套餐额度耗尽后，系统是否会继续消耗我的资源包/账户余额？**

**A：** 不会，当套餐额度耗尽后，需要等待下一个 5 小时周期恢复额度，系统不会继续消耗您的其他资源包/账户余额。

***

**Q：我可以与他人共享一个订阅套餐吗？**

**A：** 不可以。GLM Coding Plan 套餐为订阅人专享使用，若因账号共享导致出现多人共用同一套餐的情况，我们可能会视为不当使用，并在必要时对订阅权益做出相应限制，严重时或将影响账号正常使用。

***

## 二、调用 MCP

**Q：哪些套餐等级支持视觉理解、联网搜索、网页读取和开源仓库 MCP 工具？**

**A：** 所有等级的套餐都支持。

***

**Q：视觉理解、联网搜索、网页读取、开源仓库 MCP 的调用额度是多少？**

**A：** 模型与 MCP 共享套餐调用额度，详情请查看 [用量说明](overview.md#%E7%94%A8%E9%87%8F%E8%AF%B4%E6%98%8E)。

***

**Q：除了使用 GLM Coding Plan 套餐包，我能采用其他方式调用这些 MCP 工具吗？**

**A:** 除了套餐包，我们暂未提供其他调用这些 MCP 工具的接入方案。若您调用其他类似的 MCP 工具，使用过程产生的计费问题，不属于此套餐的范畴。

***

## 三、管理订阅

**Q: 订阅费用是如何扣除的？**

**A:** 系统会按照以下顺序扣费：

1. 优先使用赠金余额。
2. 若赠金不足，则使用现金余额。
3. 若以上余额不足，再从您绑定的第三方支付方式（如微信、支付宝）扣款。

***

**Q: 如何取消自动续费？**

**A:** 您可以在 [套餐概览页面](https://www.bigmodel.cn/coding-plan/personal/overview) 取消自动续费。请务必在下一个扣费日前**至少 3 天**取消，以避免自动续费。取消后，当前周期继续有效，到期后不再续费。

***

**Q: 套餐支持退款吗？**

**A:** 订阅服务一经购买即视为确认，不支持退款。即使您未使用完套餐，费用也无法退回。我们建议您根据使用需求选择合适的订阅套餐和周期。

***

## 四、套餐升级

**Q: 如何升级我的套餐？**

**A:** 在订阅管理中选择“升级”，支付差额后即可立即生效。操作步骤如下：

1. 打开 [套餐计划](https://bigmodel.cn/claude-code?t=1756888375675) 页面 。
2. 点击 **“订阅升级”**，选择目标套餐。
3. 支付差额。
4. 新套餐立即生效。

***

## 五、使用问题

**Q：为什么购买了编码套餐还报错"1113 余额不足"？为什么购买了编码套餐还扣账号余额？**

**A：** 报错余额不足/扣账号余额的情况可能是由于未满足 GLM Coding Plan 编码套餐的使用条件：

1. 套餐仅限在官方支持的[指定工具与产品环境](tool/others.md#%E4%B8%80%E3%80%81%E9%80%82%E7%94%A8%E5%B7%A5%E5%85%B7)中使用.
2. 需配置所订阅套餐对应的 API Key：
   套餐 API Key 与模型标准 API 的 API Key 已分开管理、互不通用（详见 [API Key 分类管理说明](notice/api-key-management.md)）。请按您的套餐类型新建对应的 API Key：

* 个人版套餐（或领取体验卡）的用户：在 [个人版 Coding Plan](https://bigmodel.cn/apikey/coding-plan-per) 新建 API Key。
* 团队版套餐的成员：在 [团队版 Coding Plan](https://bigmodel.cn/apikey/coding-plan-team) 新建 API Key。

3. 官网体验中心不支持使用编码套餐。

***

**Q：怎么查看是否扣的是编码套餐？**

**A：** 您可以在[费用明细](https://bigmodel.cn/finance/expensebill/list)的抵扣资源包列表项查看是否是用编码套餐抵扣的。

***

**Q：再次购买/升级编码套餐，会在之前套餐基础上叠加时间吗？**

**A：** 不会叠加，再次购买/升级编码套餐时，会把之前的套餐作废，之前套餐未使用时间会作为现有套餐剩余价值，计算到您的再次购买中。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
