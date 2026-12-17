---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 基准测试最佳实践

> 使用流式请求、合理采样和重试策略，对 Kimi 模型进行可复现的基准评测。

基准测试是一项对稳定性要求极高的工程任务。你需要与模型进行大量交互，即使是微小的系统偏差或网络波动也可能影响结果的准确性。以下建议用于提高评估的可复现性和可信度。

## API 推荐参数与注意事项

* 强烈推荐使用官方 API 进行基准测试，部分第三方 API 可能存在精度偏差。
* 使用当前可用模型，不沿用已下线型号的专属参数表。
* 必须设置 `stream = true`，降低长输出过程中的连接中断风险。
* `temperature`、`top_p`、`reasoning_effort` 等参数应按当前[模型参数参考](../api/models-overview.md)设置，不根据历史型号推断。
* Reasoning、Coding 和 Agentic Task 的 max token、采样次数及评测题量，应根据当前模型的专项评测结果确定。
* 保持较低并发，并对网络抖动、服务器过载和限流等临时错误进行重试。

## FAQ

**Q1: temperature 取值对不同模型是一致的吗？**

**A:** 应以当前[模型参数参考](../api/models-overview.md)为准。`kimi-k3.1-pro` 和 `kimi-k3` 当前固定为 `1.0`，不要根据旧型号设置。

**Q2: 为什么要用 stream=true？**

**A:** 长输出可能需要若干分钟。流式传输能保持连接活跃，降低中间网络设备提前终止连接的风险。

**Q3: 我应该使用多少并发数？**

**A:** 从较低并发开始，并根据[账户限速](../pricing/limits.md)和 429 响应调整。评估准确性比速度更重要。

**Q4: 为什么要重试某些错误？**

**A:** 即使使用流式传输，请求仍可能因网络抖动、服务器过载或限流而失败。应对临时性故障进行重试，避免影响评测结果的完整性。

**Q5: 为什么多轮对话和多步骤任务必须带上完整上下文和思考过程？**

**A:** 完整上下文能帮助模型在多步推理过程中保持连贯性，特别是在工具调用过程中。省略思考过程可能导致后续回复不一致或质量下降。

## 联系我们

如果您遇到任何问题，请发送邮件至 [api-service@moonshot.ai](mailto:api-service@moonshot.ai) 获得进一步的技术支持。
