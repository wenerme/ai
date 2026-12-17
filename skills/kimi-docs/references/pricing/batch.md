---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 批量推理定价

> [!NOTE]
> The upstream Markdown export omits data in one or more tables on this page. Use the [live documentation](<https://platform.kimi.com/docs/pricing/batch>) for the missing values.

> 查看 Kimi BatchJob 批量推理的输入、输出和缓存命中 token 价格及计费说明。

## 产品定价

Batch API 即批量推理 API，批量推理 API 费用为标准模型价格的 **60%**，适合大规模、低实时性要求的任务场景。

各模型的上下文窗口见[模型参数参考](../api/models-overview.md)。

<table>
  <thead>
    <tr />
  </thead>

  <tbody />
</table>

此处 1 MTok = 1,000,000 tokens，表格中的价格代表每消耗 1 MTok 的价格。

## 说明

* Batch API 支持模型见上表
* 缓存写入费用及支持情况以上表列示为准
* 由于批处理请求是异步并发处理的，缓存命中为尽力而为（best-effort），不保证命中
* Batch API 不受实时并发限制，适合大批量任务
* 任务需在指定的 `completion_window` 内完成，超时将变为 `expired` 状态
* 详细使用方法请参阅 [Batch API 指南](../guide/use-batch-api.md)
