---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.jiekou.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 官方公告📢

> 查看接口AI 发布的官方公告，了解计划下线的 LLM 和多模态模型、下线时间与替换模型，以及国内直连 Base URL 的启用说明。

## 【重要通知】部分 LLM 模型计划下线的通知

尊敬的用户：

为持续优化平台服务效率，聚焦核心产品能力提升，提供更先进、优质、规范的服务，接口AI 将对部分 LLM 模型进行计划下线处理。**下架模型及相应替换模型列表**如下：

| **下架模型** | **下架时间** | **替换模型** |
| :- | :- | :- |
| `baidu/ernie-4.5-300b-a47b-paddle` | 2026-10-29 | `deepseek/deepseek-v4.1-flash` |
| `baidu/ernie-4.5-vl-424b-a47b` | 2026-10-29 | `deepseek/deepseek-v4.1-flash` |

请尽快将业务迁移至替代模型。停服后原 API 调用将返回错误代码，为避免业务中断，请及时联系我们处理迁移事宜。感谢您的理解与支持。

**jiekou.ai 团队**

2026 年 10 月 16 日

***

## 【重要通知】部分多模态模型计划下线的通知

尊敬的用户：

为持续优化平台服务效率，聚焦核心产品能力提升，提供更先进、优质、规范的服务，接口AI 将对部分多模态模型进行计划下线处理。**下架模型及相应替换模型列表**如下：

| **下架模型** | **下架时间** | **替换模型** |
| :- | :- | :- |
| Qwen-Image 文生图 | 2026-09-30 | — |
| Qwen-Image 图像编辑 | 2026-09-30 | — |
| Midjourney 文生图 | 2026-09-30 | — |
| Midjourney 变化 | 2026-09-30 | — |
| Midjourney 高清 | 2026-09-30 | — |
| Midjourney 重新执行 | 2026-09-30 | — |
| Midjourney 扩图 | 2026-09-30 | — |
| Midjourney 区域重绘 | 2026-09-30 | — |
| Midjourney 重塑 | 2026-09-30 | — |
| Midjourney 移除背景 | 2026-09-30 | — |
| Wan 2.5 Preview 文生视频 | 2026-09-30 | — |
| Wan 2.5 Preview 图生视频 | 2026-09-30 | — |
| Wan 2.6 文生视频 | 2026-09-30 | — |
| Wan 2.6 图生视频 | 2026-09-30 | — |
| Wan 2.6 参考生视频 | 2026-09-30 | — |
| Minimax Hailuo 2.3 文生视频 | 2026-09-30 | — |
| Minimax Hailuo 2.3 图生视频 | 2026-09-30 | — |
| Minimax Hailuo 2.3 Fast 图生视频 | 2026-09-30 | — |
| OpenAI Sora 2 文生视频 | 2026-09-30 | — |
| OpenAI Sora 2 图生视频 | 2026-09-30 | — |
| Heygen Video-translate | 2026-09-30 | — |
| 万相 Wan 2.7 图生视频 | 2026-09-30 | — |
| 万相 Wan 2.7 文生视频 | 2026-09-30 | — |
| 万相 Wan 2.7 参考生视频 | 2026-09-30 | — |
| 万相 Wan 2.7 视频编辑 | 2026-09-30 | — |
| MiniMax Music | 2026-09-30 | — |
| MiniMax Lyrics | 2026-09-30 | — |
| MOSS TTS | 2026-09-30 | — |

请在下线前停止使用上述模型并调整相关业务。停服后原 API 调用将返回错误代码。为避免业务中断，请及时联系我们处理迁移事宜。感谢您的理解与支持。

**jiekou.ai 团队**

2026 年 9 月 1 日

***

## 【重要通知】部分多模态模型计划下线的通知

尊敬的用户：

为持续优化平台服务效率，聚焦核心产品能力提升，提供更先进、优质、规范的服务，接口AI 将对部分多模态模型进行计划下线处理。**下架模型及相应替换模型列表**如下：

| **下架模型** | **下架时间** | **替换模型** |
| :- | :- | :- |
| FLUX.1 Kontext Dev | 2026-08-19 | Qwen-Image 文生图 |
| FLUX.1 Kontext Pro | 2026-08-19 | Qwen-Image 文生图 |
| FLUX.1 Kontext Max | 2026-08-19 | Qwen-Image 文生图 |
| Flux 2 Dev 生图 | 2026-08-19 | Qwen-Image 文生图 |
| Flux 2 Flex 生图 | 2026-08-19 | Qwen-Image 文生图 |
| Flux 2 Pro 生图 | 2026-08-19 | Qwen-Image 文生图 |
| Z Image Turbo 图像生成 | 2026-08-19 | Qwen-Image 文生图 |
| Z Image Turbo LoRA 图像生成 | 2026-08-19 | Qwen-Image 文生图 |
| Wan 2.1 文生视频 | 2026-08-19 | Seedance 2.0 |
| Wan 2.1 图生视频 | 2026-08-19 | Seedance 2.0 |
| Wan 2.2 文生视频 | 2026-08-19 | Seedance 2.0 |
| Wan 2.2 图生视频 | 2026-08-19 | Seedance 2.0 |
| Seedance 1.5 Pro 文生视频 | 2026-08-19 | Seedance 2.0 |
| Seedance 1.5 Pro 图生视频 | 2026-08-19 | Seedance 2.0 |
| MiniMax Speech-2.6-hd 同步语音合成 | 2026-08-19 | MiniMax Speech 2.8 HD 同步语音合成 |
| MiniMax Speech-2.6-hd 异步语音合成 | 2026-08-19 | MiniMax Speech 2.8 HD 异步语音合成 |
| MiniMax Speech-2.6-turbo 同步语音合成 | 2026-08-19 | MiniMax Speech 2.8 Turbo 同步语音合成 |
| MiniMax Speech-2.6-turbo 异步语音合成 | 2026-08-19 | MiniMax Speech 2.8 Turbo 异步语音合成 |

请尽快将业务迁移至替代模型。停服后原 API 调用将返回错误代码，为避免业务中断，请立即联系我们处理技术迁移事宜。感谢您的理解与支持。

**jiekou.ai 团队**

2026 年 8 月 3 日

***

## 【重要通知】jiekou.ai 访问方式及 Base URL 更新

尊敬的用户：

为提升国内网络环境下的 API 调用稳定性与速度，jiekou.ai 正式上线国内直连 Base URL。该域名无需任何 VPN 或代理，国内用户可直接使用。

Base URL 调整说明：

* 国内直连（无需 VPN，推荐国内用户使用）：
  [https://api.highwayapi.ai/openai](https://api.highwayapi.ai/openai)
* 原域名（海外用户或已配置 VPN 时使用）：
  [https://api.jiekou.ai/openai](https://api.jiekou.ai/openai)
  原域名将继续稳定服务，调用方式、认证信息、速率限制等均保持不变，现有集成方案无需调整。

兼容的 API Endpoint：

* /chat/completions（OpenAI 聊天补全兼容）
* /completions（文本补全）
* /anthropic（Anthropic 模型请求）
  以上 Endpoint 可通过两个域名中任意一个进行访问，功能与返回格式完全一致。

我们将持续保障接口服务的稳定性与可用性，并承诺服务永久可访问。

如在使用过程中遇到任何问题，请及时联系我们。感谢您的理解与支持！

jiekou.ai 团队

2026 年 5 月 20 日

***

## 🎉 接口AI 正式上线公告 🎉

亲爱的开发者与 AI 爱好者们，

我们很高兴地宣布，接口AI 正式上线啦！🚀

作为一站式大模型 API 接口平台，我们致力于为您提供 企业级稳定性 的 开源 & 闭源模型 服务，涵盖最新、最强大的 AI 技术，助您轻松集成智能能力到您的产品中！

🌟 核心优势

✅ 丰富模型库：支持最新开源与闭源模型，持续更新，满足多样化需求

✅ 稳定可靠：企业级服务保障，高可用、低延迟，专注您的业务而非运维

✅ 灵活计费：按需调用，透明计价，成本可控

🎁 上线福利

1️⃣ 新用户礼遇：注册即赠体验额度，零门槛试用强大模型！

2️⃣ 邀请返券：成功邀请好友，双方均可获得额外代金券！

3️⃣ 充值返利：	好友充值后，您还可额外获赠邀请奖励券（奖励与好友充值额度相关）
👉 具体规则详见 [活动页](https://jiekou.vip/referral)

🚀 立即体验

👉 访问官网：[https://www.jiekou.vip](https://www.jiekou.vip)

👉 注册即送福利，开启高效 AI 集成之旅！

我们期待与您共同探索 AI 的无限可能！如有任何问题或建议，欢迎随时联系客服团队 💌

JieKou.AI 团队敬上

2025 年 9 月 29 日


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
