---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 托管智能体定价

> [!NOTE]
> The upstream Markdown export omits data in one or more tables on this page. Use the [live documentation](<https://platform.kimi.com/docs/pricing/hosted-agents>) for the missing values.

> 查看 Kimi 托管智能体（Hosted Agents）的沙箱、模型推理和插件定价。

Kimi 托管智能体的费用由云沙箱、模型推理和插件三部分组成，分别按运行时长、模型 token 用量和插件调用次数计费：

**总费用 = 沙箱运行时长（小时）× ¥0.072/小时 + 模型推理费用 + Σ（插件调用次数 x 插件单价）**

## 沙箱定价

托管智能体的每个会话运行在一个独立的云沙箱中，沙箱按运行时长计费。

<table>
  <thead>
    <tr />
  </thead>

  <tbody />
</table>

## 模型推理定价

托管智能体执行过程中产生的模型 token 消耗，按所选模型的推理价格计费，详见各模型的定价页面：[模型推理价格说明](chat.md)。

## 插件定价

为智能体挂载插件后，插件按调用次数计费。下表按每次使用费用分组列出各价格档位的插件：

<table>
  <thead>
    <tr />
  </thead>

  <tbody />
</table>
