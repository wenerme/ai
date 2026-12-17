---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 模型列表

> 查看 Kimi 开放平台当前可用的多模态与编程模型，以及已下线模型的迁移提示。

> 模型定价信息参见 [产品定价](pricing/chat.md) 页面。

## 多模态模型

| 模型名称 | 描述 |
| - | - |
| `kimi-k3.1-pro` | Kimi K3.1 系列的首个模型，也是 Kimi 迄今能力最强的旗舰模型：3 万亿级参数，原生支持视觉理解，100 万 token 上下文窗口，代码、3D 创作、金融研究与建模等能力显著提升。 |
| `kimi-k3.1-pro-highspeed` | Kimi K3.1 Pro 的高速版模型，约为 K3.1 Pro 的 2～3 倍速度。 |
| `kimi-k3` | 上一代旗舰模型，全球首个开源的 3 万亿级模型（2.8 万亿参数）；原生支持视觉理解，100 万 token 上下文窗口，面向长程编程、知识工作和深度推理等前沿智能场景而设计。 |

## 已下线模型

| 模型名称 | 描述 |
| - | - |
| `kimi-k2.7-code` | 已停止向新注册用户提供，11 月 1 日前注册的用户仍可继续使用，预计于 2026 年 12 月底全面下线。 |
| `kimi-k2.7-code-highspeed` | 已停止向新注册用户提供，11 月 1 日前注册的用户仍可继续使用，预计于 2026 年 12 月底全面下线。 |
| `kimi-k2.6` | 已停止向新注册用户提供，11 月 1 日前注册的用户仍可继续使用，预计于 2026 年 12 月底全面下线。 |
| `kimi-k2.5` | 已下线 |
| `moonshot-v1-8k` | 已下线 |
| `moonshot-v1-32k` | 已下线 |
| `moonshot-v1-128k` | 已下线 |
| `moonshot-v1-auto` | 已下线 |
| `moonshot-v1-8k-vision-preview` | 已下线 |
| `moonshot-v1-32k-vision-preview` | 已下线 |
| `moonshot-v1-128k-vision-preview` | 已下线 |
| `kimi-k2-0905-preview` | 已下线 |
| `kimi-k2-0711-preview` | 已下线 |
| `kimi-k2-turbo-preview` | 已下线 |
| `kimi-k2-thinking` | 已下线 |
| `kimi-k2-thinking-turbo` | 已下线 |
| `kimi-latest` | 已下线 |
| `kimi-thinking-preview` | 已下线 |

如需更多支持，请 [联系销售](https://www.kimi.com/contact-sales)
