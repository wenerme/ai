# 限流

> 百炼模型限流规则与各模型限流额度。主流生成模型采用同步动态限流（软限流），TPM 限流值随百炼月消费档位按月调整；视频生成等异步模型采用异步动态限流，并发额度随百炼月消费档位按月调整，超出并发额度的任务进入排队等待；其余模型与地域为静态限流，超出限制时请求被拒绝，通常在一分钟内自动恢复。限流按主账号维度计算，RAM 子账号、业务空间和 API Key 调用量合并。



## 限流规则 <span id="0d83adbf7f19s" />

- <strong>账号级别限流</strong>：限流按主账号维度计算，账号下所有RAM子账号、业务空间和API Key 的调用量合并计算。
- <strong>模型独立限流</strong>：不同模型限流额度相互独立，具体参见下方表格。
- <strong>限流形态</strong>：模型限流形态分为以下三类：

<table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "18.00%" }} /><col style={{ width: "30.00%" }} /><col style={{ width: "37.00%" }} /><col style={{ width: "15.00%" }} /></colgroup><thead style={{ verticalAlign: "top" }}><tr><th style={{ verticalAlign: "top" }}><p><strong>限流形态</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>适用模型</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>限流特点</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>参见</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><strong>同步动态限流</strong></p></td><td style={{ verticalAlign: "top" }}><p>主流生成模型（如 qwen3.8-max、qwen3.8-flash、deepseek-v4-pro-0813、kimi-k3 等）</p></td><td style={{ verticalAlign: "top" }}><p>TPM 限流值随百炼月消费档位按月动态调整</p></td><td style={{ verticalAlign: "top" }}><p>[同步动态限流](#dynamic-rate-limiting)</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>异步动态限流</strong></p></td><td style={{ verticalAlign: "top" }}><p>视频生成模型 `happywan`、`happywan-prime`、`happywan-prime-us`</p></td><td style={{ verticalAlign: "top" }}><p>并发额度随百炼月消费档位按月调整，Prime 版另支持每日浮动的并发额度</p></td><td style={{ verticalAlign: "top" }}><p>[异步动态限流](#async-dynamic-rate-limiting)</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>静态限流</strong></p></td><td style={{ verticalAlign: "top" }}><p>其余模型与地域</p></td><td style={{ verticalAlign: "top" }}><p>限流值固定</p></td><td style={{ verticalAlign: "top" }}><p>[静态限流规则](#static-rate-limit-rules)</p></td></tr></tbody></table>

## 同步动态限流 <span id="dynamic-rate-limiting" />

### 同步动态限流机制 <span id="sec-mechanism-h2" />

百炼对部分模型采用同步动态限流机制，核心要点如下：

- <strong>限流值</strong>：按用户在百炼的月消费额度分档确定，作为常态下可预期的吞吐水平，每月调整。
- <strong>软限流</strong>：同步动态限流为软限流，达到限流值后请求不会立即被拒绝——平台资源充裕时，实际可用 TPM 可超出限流值；调用时观察到的实际限流值可能高于该限流值，属预期行为。
- <strong>限流粒度</strong>：按账号 + 模型，主账号下所有 RAM 子账号、业务空间、API Key 的调用量合并计入该账号对该模型的 TPM 配额，共享同一限额。
- <strong>业务空间</strong>：可为模型单独设置限流值，未单独设置的业务空间共享账号级配额。
- <strong>报错表现</strong>：当平台资源不足时，百炼会保护性地拒绝部分请求并返回 429 错误（报错信息为 Too many requests.）。这类报错表征的是平台侧资源状况，并非用户侧调用量问题；服务本身正常运行，被拒绝的请求未交付、不计费，稍后重试即可。
- <strong>错误码区分</strong>：未超出限流值的请求被拒时返回 Throttling.ResourceExhausted；超出限流值的请求会以较低优先级继续尝试，被拒时返回 Throttling.ServiceOverloaded。错误处理建议参见[错误码](error-code.md)。
- <strong>更多说明</strong>：业务空间限流设置见[权限管理](https://help.aliyun.com/zh/model-studio/permission-management-overview)。

### 模型与限流档位 <span id="sec-tier-h2" />

TPM 限流值按<strong>百炼平台月消费金额</strong>分档，支持的模型在不同地域的分档如下（数值以控制台实际展示为准）：

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.00%" }} /><col style={{ width: "25.00%" }} /><col style={{ width: "25.00%" }} /><col style={{ width: "25.00%" }} /></colgroup><thead style={{ verticalAlign: "top" }}><tr><th style={{ verticalAlign: "top" }}><p><strong>百炼平台月消费：</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级1（当前）≤¥10万</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级2 ¥10万\~¥100万</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级3 >¥100万</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>支持的模型</strong></p></th><th colSpan={3} style={{ verticalAlign: "top" }}><p><strong>TPM 限流档位</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen4-max</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen4-35b-a3b</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-max</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-max-0902</strong></p></td><td style={{ verticalAlign: "top" }}><p>150万</p></td><td style={{ verticalAlign: "top" }}><p>150万</p></td><td style={{ verticalAlign: "top" }}><p>150万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-flash</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-omni-flash</strong></p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-2.4t-a95b</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4.1-flash-1214</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4.1-flash-1017</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4.1-flash</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4-pro-0813</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>kimi-k3.1-pro-prime</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>kimi-k3.1-pro</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>kimi-k3</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>glm-5.4</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>glm-5.3</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>glm-5.3-prime</strong></p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-27b</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    以下档位适用于新加坡的国际部署范围，以及 deepseek-v4.1-flash-1017 与 kimi-k3.1-pro 的全球部署范围。

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.00%" }} /><col style={{ width: "25.00%" }} /><col style={{ width: "25.00%" }} /><col style={{ width: "25.00%" }} /></colgroup><thead style={{ verticalAlign: "top" }}><tr><th style={{ verticalAlign: "top" }}><p><strong>百炼平台月消费：</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级1（当前）≤¥10万</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级2 ¥10万\~¥100万</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级3 >¥100万</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>支持的模型</strong></p></th><th colSpan={3} style={{ verticalAlign: "top" }}><p><strong>TPM 限流档位</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen4-max</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen4-35b-a3b</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td><td style={{ verticalAlign: "top" }}><p>2000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-max</strong></p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-max-0902</strong></p></td><td style={{ verticalAlign: "top" }}><p>150万</p></td><td style={{ verticalAlign: "top" }}><p>150万</p></td><td style={{ verticalAlign: "top" }}><p>150万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-flash</strong></p></td><td style={{ verticalAlign: "top" }}><p>250万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-omni-flash</strong></p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-2.4t-a95b</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4.1-flash-1214</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4.1-flash-1017</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4.1-flash</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>deepseek-v4-pro-0813</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>kimi-k3.1-pro</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>kimi-k3.1-pro-prime</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>kimi-k3</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>1000万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>glm-5.4</strong></p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td><td style={{ verticalAlign: "top" }}><p>120万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>glm-5.3</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>glm-5.3-prime</strong></p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td><td style={{ verticalAlign: "top" }}><p>200万</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>qwen3.8-27b</strong></p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td><td style={{ verticalAlign: "top" }}><p>500万</p></td></tr></tbody></table>
  </Tab>
</Tabs>

以华北2（北京）为例：某账号上一自然月百炼消费金额为 50 万元，落入等级2（¥10万\~¥100万）档位，对应 qwen4-max 的 TPM 限流值为 1000万。

### 额度展示 <span id="sec-view-quota-h2" />

登录[百炼控制台](https://bailian.console.aliyun.com/cn-beijing/costing-balance/quota-managements)，在左侧导航栏，选择<strong>模型限额</strong>进入模型限额页。

模型限额页为只读展示页，展示支持同步动态限流的<strong>模型</strong>、当前 <strong>TPM 限流值</strong>与<strong>百炼消费档位</strong>。页面顶部展示当前<strong>生效周期</strong>（如 2026-08-15 ～ 2026-09-15）、<strong>上月消费</strong>（按上月自然月统计，如 8 月 1 日—8 月 31 日）与<strong>本月消费</strong>金额，可通过<strong>查看消费详情</strong>查看消费明细，点击<strong>查看规则</strong>可查看限流档位规则说明。下方表格列出各模型的 TPM 限流档位。

<Note>
  若 TPM 限流值无法满足业务需求，可联系商务经理申请提额。
</Note>

![image](https://help-static-aliyun-doc.aliyuncs.com/assets/img/zh-CN/7706865871/p1092125.png)

### 限流动态调整策略 <span id="sec-adjust-tier-h2" />

限流档位按以下规则动态调整：

- <strong>分档依据</strong>：百炼平台消费金额。
- <strong>测算周期</strong>：按自然月账单周期测算。
- <strong>通知</strong>：每月 10 日向调整用户发送通知。
- <strong>生效时点</strong>：每月 15 日新档位生效，有效期至次月 15 日。
- <strong>调整方向</strong>：低档→高档（升级）或持平不变。

## 异步动态限流 <span id="async-dynamic-rate-limiting" />

视频生成等异步模型不按 TPM 限流，限流维度为并发额度，并发指同一时刻可并行处理的任务数量。当前适用的模型为 `happywan`、`happywan-prime` 与 `happywan-prime-us`；其余异步模型仍为[静态限流](#static-rate-limit-rules)。

<Note>
  该功能于 2026 年 12 月 8 日至 12 月 15 日灰度发布，灰度期间请以实际请求结果为准。

  支持地域：华北2（北京）、新加坡与全球地域（日本、德国、美国、中国香港）。
</Note>

### 异步动态限流机制 <span id="async-mechanism-h2" />

百炼对部分异步模型采用异步动态限流机制。并发额度 = 基础并发 + 浮动并发额度，机制要点如下：

- <strong>基础并发</strong>：按账号上月的百炼平台月消费金额分档确定，每月更新，为并发额度的保底部分。
- <strong>浮动并发额度</strong>：每日更新，仅 Prime 版本模型支持，规则参见[浮动并发额度](#async-floating-h2)。
- <strong>排队</strong>：超出并发额度的任务提交成功，进入排队等待（任务状态为 PENDING，开始处理后转为 RUNNING）。
- <strong>错误处理</strong>：错误处理建议参见[错误码](error-code.md)。

### 模型与限流数值 <span id="async-tier-h2" />

基础并发按账号上月的百炼平台月消费金额分档确定，分档金额与[同步动态限流](#sec-tier-h2)一致；账号被认证为个人账号时，基础并发为 1，由风控策略控制。各模型基础并发如下（功能规划值，上线后以控制台实际展示为准）：

<table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.00%" }} /><col style={{ width: "20.00%" }} /><col style={{ width: "18.33%" }} /><col style={{ width: "18.33%" }} /><col style={{ width: "18.34%" }} /></colgroup><thead style={{ verticalAlign: "top" }}><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>风控</strong></p></th><th colSpan={3} style={{ verticalAlign: "top" }}><p><strong>百炼平台月消费</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>等级1（当前）≤¥10万</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级2 ¥10万\~¥100万</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>等级3 >¥100万</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><strong>happywan</strong></p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>happywan-prime</strong></p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>7</p></td><td style={{ verticalAlign: "top" }}><p>10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><strong>happywan-prime-us</strong></p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>15</p></td><td style={{ verticalAlign: "top" }}><p>20</p></td></tr></tbody></table>

<Note>
  若并发额度无法满足业务需求，可联系商务经理申请提额。
</Note>

### 浮动并发额度 <span id="async-floating-h2" />

仅 Prime 版模型（当前为 `happywan-prime`、`happywan-prime-us`）支持浮动并发额度；Prime 版与标准版的其他差异（处理速度、价格等）参见[Prime 模式](https://help.aliyun.com/zh/model-studio/prime-mode)。

- <strong>计算方式</strong>：系统根据账号近 7 天使用情况与平台资源状况，每日调整浮动并发额度，使用越多额度越高（快升慢降）。
- <strong>叠加关系</strong>：浮动并发额度叠加在基础并发之上，不影响基础并发的保底额度。
- <strong>超额行为</strong>：Prime 版超出并发额度时，若平台资源充裕，任务仍并发处理，与[同步动态限流机制](#sec-mechanism-h2)的软限流机制类似。

### 额度展示 <span id="async-view-quota-h2" />

登录[百炼控制台](https://bailian.console.aliyun.com/cn-beijing/costing-balance/quota-managements)，在左侧导航栏，选择<strong>模型限额</strong>进入模型限额页，切换至<strong>多模态限额</strong>页签，查看支持异步动态限流的模型列表及各消费分档下的基础并发数值。

## 静态限流明细 <span id="model-rate-limits" />

以下按模型类别列出各模型的限流值：标注[同步动态限流](#sec-tier-h2)的模型，其 TPM 限流值随百炼月消费档位调整，参见[模型与限流档位](#sec-tier-h2)；其余模型为静态限流，规则参见[静态限流规则](#static-rate-limit-rules)。

### 静态限流规则 <span id="static-rate-limit-rules" />

未纳入同步动态限流的模型采用静态限流，规则如下：

- <strong>固定限流值</strong>：每个模型有固定的 RPM 与 TPM 限流值，各模型相互独立。
- <strong>秒级执行</strong>：限流除按分钟级 RPM/TPM 外，还可能按秒级 RPS（RPM/60）与 TPS（TPM/60）执行，短时间内的请求爆发即使未超出分钟级上限也可能触发限流。
- <strong>触发与恢复</strong>：超出限制时请求被拒绝并返回 429 错误，通常在一分钟内自动恢复，具体错误信息分类参见[为什么触发限流？](#08b8421697cff)与[错误码](error-code.md)。

### 文本生成 <span id="3392a1d49fftj" />

#### 千问语言模型 <span id="ae2b12964a71a" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-17
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-max

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-04-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-latest

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-07-14

            （qwen-plus-0714）
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-04-28

            （qwen-plus-0428）
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-01-25

            （qwen-plus-0125）
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            150,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-long

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            弗吉尼亚
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            150,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-max

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-04-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-latest
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-07-14

            (qwen-plus-0714)
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-04-28

            (qwen-plus-0428)
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-01-25

            (qwen-plus-0125)
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            150,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            250,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            250,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-06-08
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-plus-2026-02-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            35,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            35,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            150,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            250,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-max-2026-05-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-plus-2026-05-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus-2026-04-02
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash-2026-04-16
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen4-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-max-0902
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            150,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-flash-2026-07-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-flash-2026-02-23
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问VL（视觉理解/图生文） <span id="590df02870hyp" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-plus

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            欧盟
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问Omni <span id="5b7c656e788u8" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2000000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2000000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2000000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            30000
          </td>

          <td style={{ verticalAlign: "top" }}>
            2000000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问Omni-Realtime <span id="a410617af4cte" /> <span id="realtime-request-counting" />

通过 WebSocket 接入时，RPM 限制每分钟的建连请求次数。同一连接内的多轮响应不重复计数；重连计为新请求。目前没有单独限制同时保持的连接总数，但仍受 TPM 限制。各型号限额见下方表格。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-omni-flash-realtime-2025-09-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-omni-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-plus-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-omni-flash-realtime-2026-03-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-omni-flash-realtime-2025-09-15
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问OCR（文字提取） <span id="9c49551dfbk4r" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            60,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2024-10-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            30,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-vl-ocr-2025-11-20
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问Audio（音频理解） <span id="2deeb92f4f8de" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-turbo
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-turbo-latest
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            无 TPM 限制
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问Coder <span id="f7770a0349vq5" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-coder-flash-2025-07-28
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问翻译模型 <span id="19090eae8arxa" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            25,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            35,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-lite
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-lite
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-lite
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-lite
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            25,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            35,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-mt-lite
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Qwen-MT-Uni <span id="uni-rate-limit" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%"  , overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25%" }} /><col style={{ width: "18.75%" }} /><col style={{ width: "18.75%" }} /><col style={{ width: "18.75%" }} /><col style={{ width: "18.75%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={4} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟消耗Token数（TPM）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>异步并发数</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>异步排队数</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-uni</p></td><td style={{ verticalAlign: "top" }}><p>170</p></td><td style={{ verticalAlign: "top" }}><p>2,592,000</p></td><td style={{ verticalAlign: "top" }}><p>3</p></td><td style={{ verticalAlign: "top" }}><p>500</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 千问数据挖掘模型 <span id="9828e02499d55" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-doc-turbo
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问深入研究模型 <span id="9884d121bfy7o" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-deep-research
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 通义晓蜜对话分析模型 <span id="cd57449384qjp" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-xiaomi-analysis-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-xiaomi-analysis-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 千问语言模型开源版 <span id="a1264d06b9yyl" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-2.4t-a95b
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-27b
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-397b-a17b
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-122b-a10b
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-397b-a17b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-122b-a10b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-2.4t-a95b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-397b-a17b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-122b-a10b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.6-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-397b-a17b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-122b-a10b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-27b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-35b-a3b
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### DeepSeek <span id="f5d967328bgje" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-r1-distill-qwen-1.5b
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            日本
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35.03%" }} />

        <col style={{ width: "15.01%" }} />

        <col style={{ width: "25.02%" }} />

        <col style={{ width: "24.94%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash-1214
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-flash-0731
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### DeepSeek-硅基流动直供 <span id="8981b276d2fab" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-v3.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-v3.1-terminus
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-r1-0528
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            siliconflow/deepseek-v3-0324
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### DeepSeek-快手万擎直供 <span id="vanchin-deepseek-ratelimit-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v3.2-think
          </td>

          <td style={{ verticalAlign: "top" }}>
            30
          </td>

          <td style={{ verticalAlign: "top" }}>
            600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v3.1-terminus
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-r1
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v3
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-ocr
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4-pro-0813
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            30
          </td>

          <td style={{ verticalAlign: "top" }}>
            600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4.1-flash-1017
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vanchin/deepseek-v4.1-flash-1214
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Kimi <span id="a9ee85ed0emvu" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro-prime
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.7-code
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.6
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3

            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.7-code
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3

            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.7-code
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3

            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.7-code
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3.1-pro-prime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td colSpan={2} style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.7-code
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k3

            [kimi-k3.1-pro](/zh/model-studio/kimi-k3-1-pro)
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi-k2.7-code
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Kimi-月之暗面直供 <span id="4c5e80ec70q4z" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k3.1-pro-highspeed
          </td>

          <td rowSpan={7} style={{ verticalAlign: "top" }}>
            500

            > 同一个阿里云百炼API Key 下，在 7 个模型中共享 500 RPM 限流配额。即这 7 个模型的每分钟请求总数加起来不能超过 500。
          </td>

          <td rowSpan={7} style={{ verticalAlign: "top" }}>
            3,000,000

            > 同一个阿里云百炼API Key 下，在 7 个模型中共享 3000000 TPM 限流配额。即这 7 个模型的每分钟 Token 消耗总数加起来不能超过 3000000。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k3.1-pro
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k3
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k2.7-code-highspeed
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k2.7-code
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k2.6
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kimi/kimi-k2.5
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### GLM <span id="c66e2c68c1w9s" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2-fast-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            美国
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35.03%" }} />

        <col style={{ width: "15.01%" }} />

        <col style={{ width: "25.02%" }} />

        <col style={{ width: "24.94%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            15,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            [动态限流](#sec-tier-h2)
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2-fast-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35.03%" }} />

        <col style={{ width: "15.01%" }} />

        <col style={{ width: "25.02%" }} />

        <col style={{ width: "24.94%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            glm-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### GLM-智谱直供 <span id="cb01c6d8c8zxp" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.4
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.3
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.3-Flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.3-FlashX
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.2
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            ZHIPU/GLM-5
          </td>

          <td style={{ verticalAlign: "top" }}>
            200
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### MiniMax <span id="cf86f6b6a7cku" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax-M2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### MiniMax-稀宇科技直供 <span id="d92c3ff8f4tw1" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M4
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M3.1-Flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M3
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M2.7
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M2.5
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/MiniMax-M2.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### MiMo-小米直供 <span id="54b32ee55e7zu" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            xiaomi/mimo-v2.6-pro-ultraspeed
          </td>

          <td style={{ verticalAlign: "top" }}>
            100
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            xiaomi/mimo-v2.5-pro
          </td>

          <td style={{ verticalAlign: "top" }}>
            100
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Stepfun-阶跃星辰直供 <span id="sf_ratelimit_h3" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            stepfun/step-3.7-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            stepfun/step-5
          </td>

          <td style={{ verticalAlign: "top" }}>
            100
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            stepfun/step-5-preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            500
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Unisound-云知声直供

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            unisound/unisound-u2
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Ling-蚂蚁数科直供

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            antdigital/Ling-3.1-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            antdigital/ling-3.2-air
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            10,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Xing直供

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            Xing/Xing4.1-Preview
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 图像生成 <span id="5998fd159df49" />

#### 千问（Qwen-Image） <span id="f812e7c63axvx" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "23.078698%" }} /><col style={{ width: "38.460651%" }} /><col style={{ width: "38.460651%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>任务下发接口调用限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>120 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-06-22</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-04-22</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>2 次/秒</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>2 次/秒</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>60 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-image</p></td><td style={{ verticalAlign: "top" }}><p>1 次/秒</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 2</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "19.99%" }} /><col style={{ width: "13.31%" }} /><col style={{ width: "33.35%" }} /><col style={{ width: "33.35%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>任务下发接口调用限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>120 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>任务下发接口调用限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-06-22</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-04-22</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-pro-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2 次/秒</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.0-2026-03-03</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2 次/秒</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-mt-image-2.0</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>60 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 2</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "19.99%" }} /><col style={{ width: "13.31%" }} /><col style={{ width: "33.35%" }} /><col style={{ width: "33.35%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>任务下发接口调用限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>120 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "19.99%" }} /><col style={{ width: "13.31%" }} /><col style={{ width: "33.35%" }} /><col style={{ width: "33.35%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>任务下发接口调用限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>120 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr></tbody></table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "19.99%" }} /><col style={{ width: "13.31%" }} /><col style={{ width: "33.35%" }} /><col style={{ width: "33.35%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>任务下发接口调用限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-3.0</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-pro</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>20 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>qwen-image-2.1-turbo</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>120 次/分钟</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制 / 异步接口 10</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 文生图-Z-Image <span id="e17ad85fd8wwl" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>z-image-turbo</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "15%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>z-image-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 万相 <span id="513e0a3df24v7" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "23.078698%" }} /><col style={{ width: "38.460651%" }} /><col style={{ width: "38.460651%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image-pro</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-t2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-flash</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2i-turbo</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.0-t2i-turbo</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-i2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-imageedit</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-v1</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-x-painting</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-sketch-to-image-lite</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>100</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>100</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image-pro</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-image</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-t2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2i-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2i-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-i2i-preview</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2i</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-image</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 图像编辑与生成 <span id="980e34f881ihz" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>shoemodel-v1</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-virtualmodel</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-style-repaint-v1</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx-poster-generation-v1</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>virtualmodel-v2</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>image-instance-segmentation</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>image-erase-completion</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 人物写真生成-FaceChain <span id="88756e5f858dv" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>facechain-facedetect</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>facechain-finetune</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 可灵系列 <span id="fdd6e348d2md4" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟请求数（RPM）限制</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v4-image-generation
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            10

            > 同一阿里云百炼 API Key 下，可灵系列的 9 个模型（[图像](/zh/model-studio/rate-limit#fdd6e348d2md4)及[视频](/zh/model-studio/rate-limit#kling-third-party-title)）共享 10 个并发数。这 9 个模型处于运行状态的任务总数不能超过 10 个，不按模型或图像、视频类别分别计算。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v4-long-image-generation
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v3-omni-image-generation
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v3-image-generation
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Vidu系列 <span id="vidu-img-third-party-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟请求数RPM限制</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3.1-fast\_reference2image
          </td>

          <td rowSpan={9} style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={9} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 下，Vidu参考生图系列的模型共享 5 个并发数。即所有模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/vidu-image-lite\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/vidu-image\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-fast\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-pro\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-fast\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/vidu-image-pro\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/vidu-i2.5-fos\_reference2image
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/vidu-i2.5-solis\_reference2image
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 语音识别 <span id="speech-recognition-rate-limit" /> <span id="55945fd2b5bbf" /> <span id="语音" />

#### Qwen-Audio-ASR <span id="8e353130f9pmp" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "65%" }} /><col style={{ width: "35%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-asr-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-asr-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "45%" }} /><col style={{ width: "25%" }} /><col style={{ width: "30%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-asr-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-asr-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Qwen-Audio-ASR-Streaming <span id="6314d076aabhs" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "70%" }} />

        <col style={{ width: "30%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            **模型名称**
          </th>

          <th style={{ verticalAlign: "top" }}>
            **每分钟调用次数（RPM）**
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-asr-flash-streaming
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            1200
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-asr-flash-streaming
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "50%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            **模型名称**
          </th>

          <th style={{ verticalAlign: "top" }}>
            **服务部署范围**
          </th>

          <th style={{ verticalAlign: "top" }}>
            **每分钟调用次数（RPM）**
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-asr-flash-streaming
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            1200
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-asr-flash-streaming
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    部署范围：欧盟

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "70%" }} />

        <col style={{ width: "30%" }} />
      </colgroup>

      <thead><tr><th>模型名称</th><th>每分钟调用次数（RPM）</th></tr></thead>
      <tbody><tr><td>qwen-audio-3.0-asr-flash-streaming</td><td>1200</td></tr></tbody>
    </table>
  </Tab>
</Tabs>

#### Qwen-Audio-ASR-Filetrans <span id="29376bdaa5s47" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "65%" }} /><col style={{ width: "35%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-asr-flash-filetrans</span></p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-asr-flash-filetrans</span></p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "45%" }} /><col style={{ width: "25%" }} /><col style={{ width: "30%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-asr-flash-filetrans</span></p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-asr-flash-filetrans</span></p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Qwen-Audio-ASR-Message <span id="asr-message" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "60%" }} /><col style={{ width: "40%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}>模型名称</th><th style={{ verticalAlign: "top" }}>每分钟调用次数（RPM）</th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}>qwen-audio-3.1-asr-flash-message</td><td style={{ verticalAlign: "top" }}>1200</td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "50%" }} /><col style={{ width: "20%" }} /><col style={{ width: "30%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}>模型名称</th><th style={{ verticalAlign: "top" }}>服务部署范围</th><th style={{ verticalAlign: "top" }}>每分钟调用次数（RPM）</th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}>qwen-audio-3.1-asr-flash-message</td><td style={{ verticalAlign: "top" }}>国际</td><td style={{ verticalAlign: "top" }}>1200</td></tr></tbody></table>
  </Tab>
</Tabs>

#### Qwen3-ASR <span id="7d2f0509a3n03" />

<Tabs>
  <Tab title="华北2（北京）">
    <Tabs>
      <Tab title="Qwen3-ASR-Flash-Filetrans">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40.075897%" }} /><col style={{ width: "59.924103%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash-filetrans</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>100</p></td></tr></tbody></table>
      </Tab>

      <Tab title="Qwen3-ASR-Flash">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40.052898%" }} /><col style={{ width: "59.947102%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>100</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>

  <Tab title="新加坡">
    <Tabs>
      <Tab title="Qwen3-ASR-Flash-Filetrans">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.85%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.11%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash-filetrans</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>100</p></td></tr></tbody></table>
      </Tab>

      <Tab title="Qwen3-ASR-Flash">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.83%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.13%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>100</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.83%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.13%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash</p></td><td style={{ verticalAlign: "top" }}><p>美国</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>100</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Qwen3-ASR-Realtime <span id="9f21be56e82vj" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "40.052898%" }} /><col style={{ width: "59.947102%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash-realtime</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>20</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.83%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.13%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-asr-flash-realtime</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={3} style={{ verticalAlign: "top" }}><p>20</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Fun-ASR <span id="8c50a9f1e526h" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "36.706532%" }} /><col style={{ width: "63.293468%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-asr</p></td><td rowSpan={6} style={{ verticalAlign: "top" }}><p>600</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-flash-2026-06-15</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "31.98%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "54.98%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-asr</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-flash-2026-06-15</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>600</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Fun-ASR-Realtime <span id="c9c9419f7btw4" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "57.072217%" }} /><col style={{ width: "42.927783%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-realtime</p></td><td rowSpan={6} style={{ verticalAlign: "top" }}><p>20</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-realtime-2026-02-28</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-flash-8k-realtime</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-flash-8k-realtime-2026-01-28</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "49.63%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "37.33%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-asr-realtime</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>20</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Paraformer <span id="71c5d28fb01yz" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "49.9925%" }} /><col style={{ width: "50.0075%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>paraformer-realtime-v2</p></td><td rowSpan={4} style={{ verticalAlign: "top" }}><p>20</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>paraformer-realtime-8k-v2</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "49.9925%" }} /><col style={{ width: "50.0075%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>paraformer-v2</p></td><td style={{ verticalAlign: "top" }}><p>1,200</p></td></tr></tbody></table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /><col style={{ width: "33.333333%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>paraformer-8k-v2</p></td><td style={{ verticalAlign: "top" }}><p>20</p></td><td style={{ verticalAlign: "top" }}><p>100</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 语音合成 <span id="speech-synthesis-rate-limit" />

#### Qwen-Audio-TTS <span id="79352135767l3" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "39.972401%" }} /><col style={{ width: "60.027599%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-tts-plus</span></p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.1-tts-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-tts-plus</span></p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p><span>qwen-audio-3.0-tts-flash</span></p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "34.76%" }} />

        <col style={{ width: "13.04%" }} />

        <col style={{ width: "52.2%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-tts-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            180
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-tts-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            180
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-tts-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            180
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-tts-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            180
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <Table style={{ tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "45%" }} />

        <col style={{ width: "20%" }} />

        <col style={{ width: "35%" }} />
      </colgroup>

      <thead><tr><th>模型名称</th><th>服务部署范围</th><th>每分钟调用次数（RPM）</th></tr></thead>

      <tbody>
        <tr>
          <td>
            qwen-audio-3.1-tts-flash
          </td>

          <td>
            欧盟
          </td>

          <td>
            180
          </td>
        </tr>
      </tbody>
    </Table>
  </Tab>
</Tabs>

#### CosyVoice <span id="95cc317401h9u" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "39.972401%" }} /><col style={{ width: "60.027599%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3.5-plus</p></td><td rowSpan={6} style={{ verticalAlign: "top" }}><p>3</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3.5-flash</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-plus</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-flash</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v2</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.76%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.2%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td rowSpan={2} style={{ verticalAlign: "top" }}><p>3</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>cosyvoice-v3-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### MiniMax-稀宇科技直供 <span id="7ba64ebc288nj" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗字符数</strong>

            > <strong>仅含输入字符数</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/speech-2.8-hd
          </td>

          <td style={{ verticalAlign: "top" }}>
            20
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/speech-02-hd
          </td>

          <td style={{ verticalAlign: "top" }}>
            20
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/speech-2.8-turbo
          </td>

          <td style={{ verticalAlign: "top" }}>
            20
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            MiniMax/speech-02-turbo
          </td>

          <td style={{ verticalAlign: "top" }}>
            20
          </td>

          <td style={{ verticalAlign: "top" }}>
            20,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Qwen3-TTS <span id="476158da2fwdl" />

<Tabs>
  <Tab title="华北2（北京）">
    <Tabs>
      <Tab title="Qwen3-TTS-Flash">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "29.231831%" }} /><col style={{ width: "70.768169%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-tts-flash</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>

  <Tab title="新加坡">
    <Tabs>
      <Tab title="Qwen3-TTS-Flash">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.42%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "61.54%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-tts-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>
</Tabs>

#### Qwen3-TTS-Realtime <span id="0deabef960pq1" />

<Tabs>
  <Tab title="华北2（北京）">
    <Tabs>
      <Tab title="Qwen3-TTS-Flash-Realtime">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "29.231831%" }} /><col style={{ width: "70.768169%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-tts-flash-realtime</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>

  <Tab title="新加坡">
    <Tabs>
      <Tab title="Qwen3-TTS-Flash-Realtime">
        <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "25.42%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "61.54%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen3-tts-flash-realtime</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
      </Tab>
    </Tabs>
  </Tab>
</Tabs>

#### Sambert <span id="3f9ff5ba2b5tt" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "49.9925%" }} /><col style={{ width: "50.0075%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型服务</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>Sambert系列模型</p></td><td style={{ verticalAlign: "top" }}><p>20</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 音频理解 <span id="audio-understanding-rate-limit" />

#### Qwen-Audio-Understanding <span id="qwen-audio-understanding-rate-limit" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "40%" }} />

        <col style={{ width: "30%" }} />

        <col style={{ width: "30%" }} />
      </colgroup>

      <thead><tr><th>模型 ID</th><th>每分钟请求数（RPM）</th><th>每分钟 Token 数（TPM）</th></tr></thead>

      <tbody>
        <tr>
          <td>
            qwen-audio-3.1-understanding
          </td>

          <td>
            1200
          </td>

          <td>
            1000000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "40%" }} />

        <col style={{ width: "30%" }} />

        <col style={{ width: "30%" }} />
      </colgroup>

      <thead><tr><th>模型 ID</th><th>每分钟请求数（RPM）</th><th>每分钟 Token 数（TPM）</th></tr></thead>

      <tbody>
        <tr>
          <td>
            qwen-audio-3.1-understanding
          </td>

          <td>
            1200
          </td>

          <td>
            1000000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 音频打标 <span id="audio-tagging-rate-limit" />

#### Qwen-Audio-Captioner <span id="captioner-rate-limit" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "65%" }} />

        <col style={{ width: "35%" }} />
      </colgroup>

      <thead>
        <tr>
          <th style={{ verticalAlign: "top" }}><strong>模型名称</strong></th>
          <th style={{ verticalAlign: "top" }}><strong>每分钟调用次数（RPM）</strong></th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-captioner
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 音频生成 <span id="audio-generation-rate-limit" /> <span id="音频与音乐生成" />

#### Qwen-Audio-TTS-Next <span id="qwen-audio-tts-next-rate-limit" />

<Tabs>
  <Tab title="华北2（北京）">
| 模型名称                    | 每分钟调用次数（RPM） |
| ----------------------- | ------------ |
| qwen-audio-3.1-tts-next | 180          |
  </Tab>

  <Tab title="新加坡">
| 模型名称                    | 每分钟调用次数（RPM） |
| ----------------------- | ------------ |
| qwen-audio-3.1-tts-next | 180          |
  </Tab>
</Tabs>

### 语音对话 <span id="speech-dialogue-rate-limit" />

#### Qwen-Audio-Live <span id="qwen-audio-live-rate-limit" />

WebSocket 最多同时保持 5 条连接。

#### Qwen-Audio-Realtime <span id="739e085c10fxx" /> <span id="实时语音对话" />

通过 WebSocket 接入时，RPM 限制每分钟的建连请求次数。同一连接内的多轮响应不重复计数；重连计为新请求。目前没有单独限制同时保持的连接总数，但仍受 TPM 限制。各型号限额见下方表格。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-realtime-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-realtime-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-realtime-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-realtime-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "29.16%" }} />

        <col style={{ width: "29.16%" }} />

        <col style={{ width: "20.8%" }} />

        <col style={{ width: "20.88%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-realtime-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.1-realtime-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-realtime-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-audio-3.0-realtime-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 音视频翻译 <span id="audio-video-translation-rate-limit" />

#### Qwen3-LiveTranslate-Flash <span id="4be13d2d4a3r9" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "39.972401%" }} />

        <col style={{ width: "29.967801%" }} />

        <col style={{ width: "30.059798%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-livetranslate-flash
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            100
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-livetranslate-flash-2025-12-01
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "34.76%" }} />

        <col style={{ width: "13.04%" }} />

        <col style={{ width: "26.06%" }} />

        <col style={{ width: "26.14%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-livetranslate-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            100
          </td>

          <td rowSpan={2} style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-livetranslate-flash-2025-12-01
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Qwen-LiveTranslate-Flash-Realtime <span id="ea64133a8buvv" />

通过 WebSocket 接入时，RPM 限制每分钟的建连请求次数。同一连接内的多轮响应不重复计数；重连计为新请求。目前没有单独限制同时保持的连接总数，但仍受 TPM 限制。各型号限额见下方表格。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "39.972401%" }} />

        <col style={{ width: "29.967801%" }} />

        <col style={{ width: "30.059798%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-livetranslate-flash-realtime
          </td>

          <td rowSpan={5} style={{ verticalAlign: "top" }}>
            10
          </td>

          <td rowSpan={5} style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime-2026-05-19
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "34.76%" }} />

        <col style={{ width: "13.04%" }} />

        <col style={{ width: "26.06%" }} />

        <col style={{ width: "26.14%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.8-livetranslate-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td rowSpan={5} style={{ verticalAlign: "top" }}>
            10
          </td>

          <td rowSpan={5} style={{ verticalAlign: "top" }}>
            100,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.5-livetranslate-flash-realtime-2026-05-19
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 音色复刻/设计 <span id="voice-enrollment-rate-limit" />

#### Qwen-Audio-TTS/CosyVoice声音复刻/设计 <span id="86517f838d10u" />

Qwen-Audio-TTS/CosyVoice声音复刻/设计共用一个模型，共用限流额度。

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "39.880405%" }} /><col style={{ width: "60.119595%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>voice-enrollment</p></td><td style={{ verticalAlign: "top" }}><p>10</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.68%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.28%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>voice-enrollment</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>10</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### Qwen3-TTS声音复刻 <span id="f4de4b96c09v6" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "39.880405%" }} /><col style={{ width: "60.119595%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-voice-enrollment</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "34.68%" }} /><col style={{ width: "13.04%" }} /><col style={{ width: "52.28%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>qwen-voice-enrollment</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 音乐生成 <span id="music-generation-rate-limit" />

#### Fun-Music <span id="fun-music-rate-limit" />

<Note>
  该模型即将下线，详情请参见[下线公告](https://www.aliyun.com/notice/118917)。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "50%" }} /><col style={{ width: "50%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>fun-music-preview</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>fun-music-v1</p></td><td style={{ verticalAlign: "top" }}><p>180</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 视频生成 <span id="d809366847gza" />

#### HappyWan系列 <span id="happywan-series-rate-limit" />

<Note>
  happywan、happywan-prime 和 happywan-prime-us 采用[异步动态限流](#async-dynamic-rate-limiting)，基础并发随百炼月消费档位调整，具体数值参见[模型与限流数值](#async-tier-h2)。
</Note>

#### HappyHorse系列 <span id="hh-third-party-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "15%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "15%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35%" }} /><col style={{ width: "15%" }} /><col style={{ width: "25%" }} /><col style={{ width: "25%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "35.04%" }} /><col style={{ width: "15%" }} /><col style={{ width: "24.98%" }} /><col style={{ width: "24.98%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流值（任何一个值超出即触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>正在处理中的任务数（并发）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.1-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>happyhorse-1.0-video-edit</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 万相系列 <span id="018a73300efzz" />

<Note>
  `wan3.0-video` 和 `wan3.0-video-prime` 的限流值请前往[百炼控制台模型广场](https://bailian.console.aliyun.com/cn-beijing/model/market)，切换至实际调用地域并查看对应模型详情。
</Note>

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "23.078698%" }} /><col style={{ width: "38.460651%" }} /><col style={{ width: "38.460651%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-r2v-2026-06-12</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-06-12</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-04-25</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-t2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-t2v-preview</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2v-turbo</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-i2v-2026-04-25</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-i2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-i2v-preview</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-i2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-i2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-i2v-turbo</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-i2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-kf2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-kf2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wanx2.1-vace-plus</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-videoedit</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-r2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-r2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-s2v-detect</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>同步接口无限制</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-s2v</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-animate-move</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-animate-mix</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-r2v-2026-06-12</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>60</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>60</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>6,000</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>60</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td style={{ verticalAlign: "top" }}><p>美国</p></td><td style={{ verticalAlign: "top" }}><p>60</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-06-12</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-t2v-2026-04-25</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-t2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-t2v-preview</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2v-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-t2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-i2v-2026-04-25</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-i2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.5-i2v-preview</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-i2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-i2v-turbo</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-i2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-kf2v-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>60</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.1-vace-plus</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>120</p></td><td style={{ verticalAlign: "top" }}><p>2</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-videoedit</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.7-r2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-r2v-flash</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-animate-move</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.2-animate-mix</p></td><td style={{ verticalAlign: "top" }}><p>国际</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td></tr></tbody></table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "20%" }} /><col style={{ width: "13.33%" }} /><col style={{ width: "33.33%" }} /><col style={{ width: "33.33%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>服务部署范围</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每分钟调用次数（RPM）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-t2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-i2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr><tr><td style={{ verticalAlign: "top" }}><p>wan2.6-r2v</p></td><td style={{ verticalAlign: "top" }}><p>全球</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 声动人像VideoRetalk <span id="4bb36ecec8el3" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>videoretalk</p></td><td style={{ verticalAlign: "top" }}><p>1</p></td><td style={{ verticalAlign: "top" }}><p>1</p><p>在同一时刻，只有1个作业实际处于运行状态，其他队列中的作业处于排队状态。</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 视频风格重绘 <span id="101f9ad4210ev" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>每秒钟调用次数（RPS）</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>video-style-transform</p></td><td style={{ verticalAlign: "top" }}><p>20</p></td><td style={{ verticalAlign: "top" }}><p>2</p><p>在同一时刻，只有1个作业实际处于运行状态，其他队列中的作业处于排队状态。</p></td></tr></tbody></table>
  </Tab>
</Tabs>

#### 爱诗系列 <span id="d64654d0f0rfx" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.226315%" }} />

        <col style={{ width: "29.386842%" }} />

        <col style={{ width: "29.386842%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟任务下发接口RPM限制</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-lipsync
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 下，这 3 个模型共享 5 个并发数。即这 3 个模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-motioncontrol
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-upscale
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>
      </tbody>
    </table>

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.18%" }} />

        <col style={{ width: "29.41%" }} />

        <col style={{ width: "29.41%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟请求数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v7-t2v
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={3} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 下，这 3 个模型共享 5 个并发数。即这 3 个模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v7-it2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v7-r2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-c1-t2v
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 下，这 4 个模型共享 5 个并发数。即这 4 个模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-c1-it2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-c1-kf2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-c1-r2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-r2v-omni
          </td>

          <td rowSpan={7} style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={7} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 下，这 7 个模型共享 5 个并发数。即这 7 个模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-max-t2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-max-it2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-t2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-it2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-kf2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v6-r2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v5.6-t2v
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            300
          </td>

          <td rowSpan={4} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 下，这 4 个模型共享 5 个并发数。即这 4 个模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v5.6-it2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v5.6-kf2v
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            pixverse/pixverse-v5.6-r2v
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 可灵系列 <span id="kling-third-party-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />

        <col style={{ width: "33.33%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每秒钟调用次数（RPS）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v3-omni-video-generation
          </td>

          <td rowSpan={5} style={{ verticalAlign: "top" }}>
            5
          </td>

          <td rowSpan={5} style={{ verticalAlign: "top" }}>
            10

            > 同一阿里云百炼 API Key 下，可灵系列的 9 个模型（[图像](/zh/model-studio/rate-limit#fdd6e348d2md4)及[视频](/zh/model-studio/rate-limit#kling-third-party-title)）共享 10 个并发数。这 9 个模型处于运行状态的任务总数不能超过 10 个，不按模型或图像、视频类别分别计算。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v3-turbo-video-generation
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v3-video-generation
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v4-video-generation
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            kling/kling-v4-omni-reference-video-generation
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### Vidu系列 <span id="vidu-third-party-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "23.078698%" }} />

        <col style={{ width: "38.460651%" }} />

        <col style={{ width: "38.460651%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每秒钟调用次数（RPS）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq4-preview\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>

          <td rowSpan={22} style={{ verticalAlign: "top" }}>
            5

            > 同一个阿里云百炼API Key 在 22 个模型间共享并发额度。即这 22 个模型处于运行状态的任务总数加起来不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq4-preview\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-ad\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-drama\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-pro-fast\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-turbo\_text2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-pro\_text2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2\_text2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-turbo\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-pro\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-turbo\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-pro\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-pro-fast\_img2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-turbo\_start-end2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-pro\_start-end2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-turbo\_start-end2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-pro\_start-end2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-mix\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq3-turbo\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2-pro\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            vidu/viduq2\_reference2video
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### MiniMax系列 <span id="minimax-h3-video-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "41.176471%" }} /><col style={{ width: "29.411765%" }} /><col style={{ width: "29.411765%" }} /></colgroup><thead><tr><th rowSpan={2} style={{ verticalAlign: "top" }}><p><strong>模型名称</strong></p></th><th colSpan={2} style={{ verticalAlign: "top" }}><p><strong>限流条件（超出任一数值时触发限流）</strong></p></th></tr><tr><th style={{ verticalAlign: "top" }}><p><strong>每分钟任务下发接口RPM限制</strong></p></th><th style={{ verticalAlign: "top" }}><p><strong>同时处理中任务数量（并发数）</strong></p></th></tr></thead><tbody><tr><td style={{ verticalAlign: "top" }}><p>MiniMax/MiniMax-H3</p></td><td style={{ verticalAlign: "top" }}><p>300</p></td><td style={{ verticalAlign: "top" }}><p>5</p></td></tr></tbody></table>
  </Tab>
</Tabs>

### 3D模型生成 <span id="0b7e66f09e7lj" />

#### Tripo系列 <span id="tripo-third-party-title" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟任务下发接口RPM限制</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>同时处理中任务数量（并发数）</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-H3.1
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            10
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-P1.0
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-ImageToSplat
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }}>
            5
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-AutoRig
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }} rowSpan={3}>
            10

            > 自动绑骨、绑骨前检查、动画重定向共享同一并发额度，三个模型处于运行状态的任务总数不能超过 10 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-RigCheck
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-AnimationRetarget
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-Texture
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }} rowSpan={2}>
            5

            > 贴图、格式转换共享同一并发额度，两个模型处于运行状态的任务总数不能超过 5 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-ConvertFormat
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-Segmentation
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>

          <td style={{ verticalAlign: "top" }} rowSpan={4}>
            10

            > 分割、智能分割、网格补全、重拓扑共享同一并发额度，四个模型处于运行状态的任务总数不能超过 10 个。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-SmartSegmentation
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-MeshCompletion
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            Tripo/Tripo-Retopology
          </td>

          <td style={{ verticalAlign: "top" }}>
            300
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### HappyOyster-世界探索（Adventure） <span id="happyoyster-adventure-rate-limit" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "50%" }} /><col style={{ width: "50%" }} /></colgroup><thead><tr><th>模型名称</th><th>RPM（每分钟请求数）</th></tr></thead><tbody><tr><td>happyoyster-1.5-adventure</td><td>18000</td></tr></tbody></table>
  </Tab>

  <Tab title="新加坡">
    部署范围：国际

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "50%" }} /><col style={{ width: "50%" }} /></colgroup><thead><tr><th>模型名称</th><th>RPM（每分钟请求数）</th></tr></thead><tbody><tr><td>happyoyster-1.5-adventure</td><td>6000</td></tr></tbody></table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    部署范围：全球

    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}><colgroup><col style={{ width: "50%" }} /><col style={{ width: "50%" }} /></colgroup><thead><tr><th>模型名称</th><th>RPM（每分钟请求数）</th></tr></thead><tbody><tr><td>happyoyster-1.5-adventure</td><td>6000</td></tr></tbody></table>
  </Tab>
</Tabs>

### 向量与排序模型 <span id="68ae4e7d1ehra" />

#### 文本向量 <span id="953ddcd76495l" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）/作业数</strong>

            > <strong>仅输入Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-embedding
          </td>

          <td style={{ verticalAlign: "top" }}>
            24,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-embedding-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            24,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v1

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,800
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v2

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,800
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v3

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,800
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v4

            > 用[Batch API](/zh/model-studio/batch-interfaces-compatible-with-openai)调用服务时，不受限流限制。
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,800
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-async-v1
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            当前用户在系统通用文本向量异步作业排队中和运行中的作业数量不超过50个。

            另外，为了避免大量突发的作业占据太多资源，限制并发的作业数为3个，即任意时间，单个用户最多只有3个通用文本向量的异步作业在并发运行，其他的作业只能在队列中等待。
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-async-v2
          </td>

          <td style={{ verticalAlign: "top" }}>
            60
          </td>

          <td style={{ verticalAlign: "top" }}>
            当前用户在系统通用文本向量异步作业排队中和运行中的作业数量不超过50个。

            另外，为了避免大量突发的作业占据太多资源，限制并发的作业数为3个，即任意时间，单个用户最多只有3个通用文本向量的异步作业在并发运行，其他的作业只能在队列中等待。
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-embedding
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-embedding
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v4
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,800
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v3
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            6,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            24,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            text-embedding-v4
          </td>

          <td style={{ verticalAlign: "top" }}>
            中国香港
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,800
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 多模态向量 <span id="d59f78d5c18y5" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>仅输入Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-embedding
          </td>

          <td style={{ verticalAlign: "top" }}>
            2,400
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen2.5-vl-embedding
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-embedding-vision-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-embedding-vision-flash
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            200,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-embedding-vision-flash-2026-03-06
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            9,600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-embedding-vision-plus-2026-03-06
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            9,600,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            multimodal-embedding-v1
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 排序模型 <span id="1b5bd6eddbdau" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3.7-text-rerank
          </td>

          <td style={{ verticalAlign: "top" }}>
            3,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            9,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-rerank
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,400
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-vl-rerank
          </td>

          <td style={{ verticalAlign: "top" }}>
            600
          </td>

          <td style={{ verticalAlign: "top" }}>
            9,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            gte-rerank-v2
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,040
          </td>

          <td style={{ verticalAlign: "top" }}>
            4,980,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen3-rerank
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,400
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            gte-rerank-v2
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,040
          </td>

          <td style={{ verticalAlign: "top" }}>
            4,980,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 行业 <span id="e6785f7240c8r" />

#### 意图理解 <span id="3921a60f269e3" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            tongyi-intent-detect-v3
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,200
          </td>

          <td style={{ verticalAlign: "top" }}>
            1,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 角色扮演 <span id="86e73ce5885wo" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character-2026-02-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character-ja
          </td>

          <td style={{ verticalAlign: "top" }}>
            国际
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-flash-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            500,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "35%" }} />

        <col style={{ width: "15%" }} />

        <col style={{ width: "25%" }} />

        <col style={{ width: "25%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>服务部署范围</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            qwen-plus-character
          </td>

          <td style={{ verticalAlign: "top" }}>
            全球
          </td>

          <td style={{ verticalAlign: "top" }}>
            120
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 界面交互 <span id="2c80cf1f06pw2" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            gui-plus
          </td>

          <td style={{ verticalAlign: "top" }}>
            80
          </td>

          <td style={{ verticalAlign: "top" }}>
            540,000
          </td>
        </tr>

        <tr>
          <td style={{ verticalAlign: "top" }}>
            gui-plus-2026-02-26
          </td>

          <td style={{ verticalAlign: "top" }}>
            100
          </td>

          <td style={{ verticalAlign: "top" }}>
            540,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

#### 决策模型 <span id="dm-ratelimit" />

<Tabs>
  <Tab title="华北2（北京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            decision-model
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="新加坡">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            decision-model
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="美国（弗吉尼亚）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            decision-model
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="德国（法兰克福）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            decision-model
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="日本（东京）">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            decision-model
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>

  <Tab title="中国香港">
    <table style={{ display: "table", tableLayout: "fixed", width: "100%", overflowWrap: "anywhere" }}>
      <colgroup>
        <col style={{ width: "41.176471%" }} />

        <col style={{ width: "29.411765%" }} />

        <col style={{ width: "29.411765%" }} />
      </colgroup>

      <thead>
        <tr>
          <th rowSpan={2} style={{ verticalAlign: "top" }}>
            <strong>模型名称</strong>
          </th>

          <th colSpan={2} style={{ verticalAlign: "top" }}>
            <strong>限流条件（超出任一数值时触发限流）</strong>

            > <strong>以下为每分钟限流条件，服务可能按 RPS（RPM/60）与 TPS（TPM/60）限制</strong>
          </th>
        </tr>

        <tr>
          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟调用次数（RPM）</strong>
          </th>

          <th style={{ verticalAlign: "top" }}>
            <strong>每分钟消耗Token数（TPM）</strong>

            > <strong>含输入与输出Token</strong>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td style={{ verticalAlign: "top" }}>
            decision-model
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000
          </td>

          <td style={{ verticalAlign: "top" }}>
            5,000,000
          </td>
        </tr>
      </tbody>
    </table>
  </Tab>
</Tabs>

### 已下线模型 <span id="14dd0e482478d" />

详细信息，请参见 [模型下线机制说明](https://help.aliyun.com/zh/model-studio/model-depreciation) 。

## FAQ <span id="d1688da3e3egs" />

### 为什么触发限流？ <span id="08b8421697cff" />

根据错误信息判断触发了哪类限流：

- `Requests rate limit exceeded` 或 `You exceeded your current requests list`：触发了每分钟请求数（RPM）限流。
- `Allocated quota exceeded` 或 `You exceeded your current quota`：触发了每分钟 Token 消耗（TPM）限流。
- `Request rate increased too quickly`：请求频率在短时间内激增，触发了系统稳定性保护——即使总调用量未达到 RPM 或 TPM 上限也会触发。
- `Too many requests.`（错误码为 Throttling.ResourceExhausted 或 Throttling.ServiceOverloaded）：同步动态限流模型的保护性拒绝，由平台资源不足导致，并非超出限流值；被拒绝的请求不计费，稍后重试即可。参见[同步动态限流机制](#sec-mechanism-h2)，支持的模型见[模型与限流档位](#sec-tier-h2)。
- 其他报错，参见[错误码](error-code.md)确认原因。

短时间内的请求爆发即使未超出分钟级上限也可能触发限流，秒级执行口径参见[静态限流规则](#static-rate-limit-rules)。

### 如何查看模型调用量？ <span id="2c4544e8d8wy6" />

模型调用发生后<strong>分钟级</strong>即可在监控图表查看。登录模型监控页面（[北京](https://bailian.console.aliyun.com/cn-beijing/model/telemetry)或[新加坡](https://bailian.console.aliyun.com/ap-southeast-1/model/telemetry)），在左侧导航栏选择<strong>运维管理</strong> > <strong>模型监控</strong>进入监控概览页，设置查询条件（例如，选择时间范围、业务空间等），再在<strong>模型列表</strong>区域找到目标模型并单击<strong>查看详情</strong>，即可查看该模型的调用统计结果。具体请参见[模型监控](https://help.aliyun.com/zh/model-studio/model-telemetry)文档。

> 监控数据按分钟级更新，仅供参考，不作为计费依据。

### 遇到限流后多久恢复？ <span id="45e83f5504b7t" />

每分钟请求数（RPM）或每分钟 Token 消耗（TPM）类限流通常在一分钟内恢复；同步动态限流的保护性拒绝（`Too many requests.`）取决于平台资源状况，无固定恢复时长，稍后重试即可。如出现其他报错，参见[错误码](error-code.md)进行处理。

### 异步任务提交成功但状态为排队中（PENDING），是触发限流了吗？ <span id="async-faq-pending-h" />

不是。异步动态限流模型超出并发额度时，任务提交仍会成功（不返回错误），超出部分任务进入排队状态（PENDING）。任务开始处理后转为 RUNNING，完成后转为 SUCCEEDED，属于正常排队而非限流。限流维度参见[异步动态限流机制](#async-mechanism-h2)，任务状态枚举参见[万相3.0-视频生成API参考](wan3-video-generation-api-reference.md)。

### happywan 与 happywan-prime 的限流有什么区别？ <span id="async-faq-diff-h" />

两模型均按百炼月消费档位获得基础并发，档位数值参见[模型与限流数值](#async-tier-h2)；Prime 版支持每日调整的浮动并发额度，参见[浮动并发额度](#async-floating-h2)，Prime 版与标准版的其他差异参见[Prime 模式](https://help.aliyun.com/zh/model-studio/prime-mode)。

### 模型响应速度与付费有关吗？ <span id="faq-speed-paid-h" />

模型输出速度与是否付费无关。免费额度和付费调用使用相同的模型服务基础设施，同一模型的生成速度相同。免费额度仅控制请求是否被接受——额度耗尽时返回 403 错误（开通<strong>免费额度用完即停</strong>后），不会降低已接受请求的生成速度。

### 什么因素影响模型响应速度？ <span id="faq-speed-factors-h" />

- <strong>模型类型</strong>：轻量模型（如 qwen-flash）比大型模型（如 qwen-max）生成更快。
- <strong>输出长度</strong>：输出 Token 越多，总耗时越长。
- <strong>服务器负载</strong>：高峰期可能略有波动。

### 限流会降低已接受请求的生成速度吗？ <span id="faq-rate-limit-speed-h" />

不会。限流（RPM/TPM）仅导致超出限制的请求被拒绝（返回 429 错误）。免费额度耗尽时（开通<strong>免费额度用完即停</strong>）返回 403 错误，同样不影响已接受请求的速度。429 为速率限制，403 为配额耗尽，两者均为拒绝机制。

### 如何避免限流？ <span id="0e4e875b9c2eg" />

1. <strong>选用高限流模型</strong>

   - 优先使用 [qwen-plus](https://help.aliyun.com/zh/model-studio/models) 等限流额度更高的模型。
   - 稳定版或最新版比带日期的快照版本限流更宽松。
2. <strong>优化调用策略</strong>

   - <strong>降低调用频率</strong>：收到 `Requests rate limit exceeded` 或 `You exceeded your current requests list` 时，降低API调用频率。
   - <strong>减少 Token 消耗</strong>：收到 `Allocated quota exceeded` 或 `You exceeded your current quota` 时，缩短输入或限制输出长度。
   - <strong>平滑请求速率</strong>：收到 `Request rate increased too quickly` 时，采用匀速调度、指数退避或请求队列将请求均匀分散，避免瞬时高峰。
3. <strong>添加备选模型</strong>

   触发限流后切换到备用模型继续生成，可降低失败概率、提升吞吐量。以下代码在调用 `qwen-plus` 触发限流后，自动改用 `qwen-flash` 重试。也可以选择不同系列的模型（如 qwen-flash）作为备选模型，进一步降低主备模型同时限流的风险。

   <Accordion title="示例代码">
     ```python expandable
     import os
     import asyncio
     from openai import AsyncOpenAI, APIStatusError

     # 配置
     API_KEY = os.getenv("DASHSCOPE_API_KEY")
     # 主用模型
     MODEL = "qwen-plus"
     # 备选模型
     BACKUP_MODEL = "qwen-flash"
     # 测试问题
     QUESTION = "你是谁？"
     # 并发设置
     NUM_REQUESTS = 10

     client = AsyncOpenAI(
         api_key=API_KEY,
         # 以下为华北2（北京）地域的URL，请将WorkspaceId替换为真实的业务空间ID。
         base_url="https://{WorkspaceId}.cn-beijing.maas.aliyuncs.com/compatible-mode/v1"
     )

     async def send_request(model):
         """发送单个请求"""
         try:
             await client.chat.completions.create(
                 model=model,
                 messages=[{"role": "user", "content": QUESTION}]
             )
             return True
         except APIStatusError as e:
             if e.status_code == 429:
                 print(f"[限流触发] 模型 {model}")
                 return False
             raise
         except Exception as e:
             print(f"[请求失败] 模型 {model}，错误：{e}")
             return False

     async def task(i):
         # 尝试主模型
         if await send_request(MODEL):
             return True
         # 限流时尝试备用模型
         return await send_request(BACKUP_MODEL)

     async def main():
         results = await asyncio.gather(*(task(i) for i in range(NUM_REQUESTS)))
         print(f"成功请求: {sum(results)}, 失败请求: {len(results) - sum(results)}")

     if __name__ == "__main__":
         asyncio.run(main())
     ```
   </Accordion>
4. <strong>拆分任务</strong>：长对话或大型文档会快速消耗大量 Token。将大批量任务拆分为小批次，分时段提交。
5. <strong>批量推理</strong>：无需实时响应时，使用[批量推理](https://help.aliyun.com/zh/model-studio/batch-inference)（Batch API）。批量请求不受实时限流约束，但需考虑排队和处理时间。

### 如何控制 Token 用量或费用支出？ <span id="faq_cost_ctrl_h3" />

限流仅约束单位时间内的调用速率，不限制累计用量。如需控制 Token 用量或费用支出，可通过以下方式管理：

- <strong>设置消费限额与费用告警</strong>：在<strong>账单费用</strong>卡片设置<strong>费用告警</strong>，开启月度消费限额并配置阈值通知，达到阈值即提醒，避免超额支出。详见[账单查询与成本管理](https://help.aliyun.com/zh/model-studio/bill-query-and-cost-management)。
- <strong>开启免费额度用完即停</strong>：对支持免费额度的模型，可开启<strong>免费额度用完即停</strong>，免费额度耗尽后自动停止调用，避免产生额外费用。详见[新人免费额度](https://help.aliyun.com/zh/model-studio/new-free-quota)。
- <strong>监控模型调用量</strong>：定期查看各模型的 Token 用量，及时发现异常增长，参见上文[如何查看模型调用量？](rate-limit.md#2c4544e8d8wy6)。

### 充值后是否还会被限流？ <span id="faq_recharge_limit_h3" />

充值不改变静态限流模型的 RPM 和 TPM 限流阈值。限流按阿里云主账号维度配置，与计费相互独立；充值（按量付费）仅确保账号不因欠费停服，不会提升静态限流值。采用[同步动态限流](#sec-mechanism-h2)的模型，TPM 限流档位随百炼月消费金额自动调整，消费提升后档位可随之升级，调整规则参见[限流动态调整策略](#sec-adjust-tier-h2)。

如需更高的限流额度，请联系商务经理申请。
