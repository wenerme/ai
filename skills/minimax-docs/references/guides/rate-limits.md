---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.minimaxi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 速率限制

> 为保证资源的高效使用，引入速率限制（Rate Limits），以确保服务的可用性、稳定性。

## 资源详情

各模型与接口的具体速率限制如下表所示，指标含义详见下方[什么是速率限制](#1、什么是速率限制)。

### 语言

<table>
  <thead>
    <tr>
      <th scope="col">模型</th>
      <th scope="col">RPM\
      （免费用户）</th>
      <th scope="col">TPM\
      （免费用户）</th>
      <th scope="col">RPM\
      （充值用户）</th>
      <th scope="col">TPM\
      （充值用户）</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>**MiniMax-M4**</td>
      <td rowSpan="6">20</td>
      <td rowSpan="6">1,000,000</td>
      <td rowSpan="6">200</td>
      <td rowSpan="6">10,000,000</td>
    </tr>

    <tr>
      <td>**MiniMax-M4-Highspeed**</td>
    </tr>

    <tr>
      <td>**MiniMax-Internal-Model**</td>
    </tr>

    <tr>
      <td>**MiniMax-M3.1-Flash**</td>
    </tr>

    <tr>
      <td>**MiniMax-M3**</td>
    </tr>

    <tr>
      <td>**DeepSeek-Flash**</td>
    </tr>
  </tbody>
</table>

### 视频

| 接口名           | Video Generation | Video Generation V2     |
| :- | :- | :- |
| 模型 | Hailuo 系列 | MiniMax-H3 |
| RPM | 20 | 300 |
| 最大并行运行任务数（inflight tasks） | — | 30 |

### 图片

| 接口名                | 文生图 / 图片编辑 | 文生图 / 图片编辑 | H3-Image-Context-IR | Image Generation |
| :- | :- | :- | :- | :- |
| 模型 | MiniMax-H3-Image | MiniMax-H3-Image-Highspeed | MiniMax-H3-Image | image-01 image-01-live |
| RPM | — | — | 200 | 10 |
| TPM | — | — | — | 60 |
| IPM | 1000 | 1000 | — | — |

> [!NOTE]
>
> MiniMax-H3-Image 与 MiniMax-H3-Image-Highspeed 的 IPM 分别计算；同一模型的文生图与图片编辑共用该模型的 IPM 额度，每个请求按生成张数 `n` 计入。

### 语音

| 接口名 | T2A v2 | Voice Cloning     | Voice Design | Speech to Text |
| :- | :- | :- | :- | :- |
| 模型 | speech-02-hd speech-02-turbo  speech-2.6-hd speech-2.6-turbo  speech-2.8-hd speech-2.8-turbo | —— | —— | asr-1.0 |
| 限制类型 | RPM | RPM | RPM | CONN / TPM |
| 免费用户 | 10 | 60 | 20 | —— |
| 充值用户 | 20 | 60 | 20 | 2 / 30,000 |

> [!NOTE]
>
> Speech to Text 暂不对免费用户开放，需为**充值用户**方可调用。TPM 以**音频秒数**作为 token 计量，即每分钟累计可识别的音频秒数。

### 音乐

| 接口名                   | 模型                 | RPM         | CONN               |
| :- | :- | :- | :- |
| Music Generation | music-3.0 music-2.6 music-cover | 120 | 20 |

> [!NOTE]
>
> 自 2026 年 8 月 20 日起，音乐生成接口不再面向新用户开放，上表速率限制仅适用于继续使用该服务的历史付费用户。

## 相关说明

### 1、什么是速率限制

速率限制（Rate Limits）是 API 对账号在单位时间内的调用量或同一时刻的并发量所设置的上界。MiniMax API 根据不同模态与接口采用以下限制维度（单个接口可能同时适用多项）：

* **RPM（Requests Per Minute）**：每分钟可发送的最大请求数。
* **TPM（Tokens Per Minute）**：每分钟可处理的最大 token 数（文本模型按输入 + 输出 token 合计；部分语音接口按音频秒数折算，以对应表格说明为准）。
* **IPM（Images Per Minute）**：每分钟可生成的最大图片张数，单次请求按生成张数 `n` 计入。
* **CONN / 最大并行运行任务数（inflight tasks）**：同一时刻允许保持的最大并发连接数或并行运行中的任务数。

### 2、为什么会有速率限制

速率限制是 API 的常见做法，实施速率限制有几个不同的原因：

* 有助于防止 API 被滥用和误用。例如，防止有些用户恶意的超载调用 API，试图使其过载或导致服务中断。我们通过设置速率限制可以防止此类恶意使用的发生
* 速率限制有助于确保每个人都可以公平访问 API。防止一个人或组织发出过多的请求，造成可能会使其他人的 API 资源分配不均的情况。通过限制单个用户可以发出的请求数量，可以确保最多的人有机会使用 API，而不会遇到速度变慢的情况
* 通过设置速率限制，MiniMax 可以帮助为所有用户保持流畅一致的体验

### 3、我们的 API 的限速具体数值

我们会根据您使用的模型、接口以及您拥有的账户类型，对您的账号（包括主账号+子账号）实施相应的速率限制策略。即您的主账号和子账号共同享有以下所有速率限制。\
例如：当您的账号拥有 120 个 RPM 时，你的账号每分钟内可以发送 120 个请求，当您的主账号每分钟发送了 30 个请求时，您的子账号该时间段内还可以发送 90 个请求。

### 4、如果触发速率限制会怎样？

您将收到速率限制的返回报错，其表示您在短时间内发出了太多请求，或者短时间发出了太多的字符。此时 API 将会拒绝满足进一步的请求，直到经过指定的时间。

### 5、如何更好的在限速策略下进行 API 的使用

由于 API 对每分钟请求数和每分钟 token 数有单独的限制，所以我们建议您集中处理请求。\
如果您的每分钟请求数量已经达到了限制，但是每分钟的 token 数量仍然具有可用容量，则建议您可以通过将多个任务批量放到每个请求来提高 token 的吞吐量。这样将允许您每分钟处理更多的 token 数。

### 6、如何提高速率限制

我们的默认限速是为了帮助最大限度的提高 API 调用的稳定性，以及更公平合理的将相应资源进行分配。\
如果您认为您拥有必要的流量数据以来申请提高速率限制时，您可以通过页面底部官方客服或邮件[**api@minimax.io**](mailto:api@minimax.io) 进行提高速率限制的申请。\
需要您知悉的是，提高限速有时可能需要 3-5 个工作日，因此如果您有确定数据支持您的申请时，为了不影响您的产品的正常上线发布，请务必尽早提交限速提升申请。
