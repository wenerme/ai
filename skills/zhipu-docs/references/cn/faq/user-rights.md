---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 用户权益

**Q：如何查看我的用户权益等级？**

**A：** 您可以在 [用户权益](https://bigmodel.cn/usercenter/corporateequity) 查看自己的积分与用户权益等级。

***

**Q：用户权益逻辑生效时间是什么时候？**

**A：** 本逻辑从 2025 年 4 月 7 日 晚 22:00 开始生效

***

**Q：消耗资源包中的 Tokens 会增加积分么？**

**A：** 不会，仅通过消耗现金余额、或三方支付购买产品时，才能产生积分。

***

**Q：使用 Batch API 会增加积分么？**

**A：** 若 Batch API 调用时消耗的是现金余额（不含赠金），则会积累积分。但用户权益升级后的折扣对 Batch API 不生效。

***

**Q：阶梯定价与用户权益的生效优先级是什么？**

**A：** 若推理模型配置了阶梯定价，则会以阶梯定价的逻辑生效。用户权益的折扣比例不对配置阶梯定价的模型实际生效。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
