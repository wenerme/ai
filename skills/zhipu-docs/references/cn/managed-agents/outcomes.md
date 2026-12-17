---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 为任务定义验收目标

Agent 已经生成月度工作簿，财务打开后却发现少了一笔订单。即使汇总金额正确，缺少明细也会让对账停下来。

通过 Outcome，你可以在提交云托管任务时写清交付要求，让平台在交付前独立检查文件。下面用四笔订单演示如何设定验收标准、跟进修订，并在达标后下载工作簿。

## 验收流程：生成工作簿、独立评估、按缺项修订

应用提交订单、任务和验收条件。执行 Agent 制作工作簿，独立评估者打开实际文件，检查订单是否齐全、金额能否复算。若漏了 A04 且仍可修订，缺项会送回执行 Agent；达标或评估次数用尽时，应用可以据此决定交付或人工处理。

![目标定义后，执行 Agent 按 description 制作交付物。独立评估者把 rubric 与工作区里的实际文件逐项对照。一次评估结束只意味着本轮有了结论，调用方还需要读取 result，判断目标已达标、需要修订，还是已因其他原因结束。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/outcomes-architecture.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=faac88a34065ea15c170a6fa6b802b10)

![目标定义后，执行 Agent 按 description 制作交付物。独立评估者把 rubric 与工作区里的实际文件逐项对照。一次评估结束只意味着本轮有了结论，调用方还需要读取 result，判断目标已达标、需要修订，还是已因其他原因结束。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/outcomes-architecture-mobile.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=658ccd566abc685c7bd5f297a47ddf9e)

## 把业务要求写成可检查的标准

将描述写给执行者，将标准写给独立评估者：前者需要知道从哪份材料生成什么文件，后者需要能打开工作簿并用可访问的数据独立判断。它无法联网核验外部网页，外部基准应先准备成可读材料。本例只挂订单 CSV，参考工作簿留给验收人。

| 业务要求 | 评估者实际检查 | 缺口如何修订 |
| - | - | - |
| 明细完整 | 逐一核对 A01–A04，检查每笔是否被计入一次 | 缺 A04 时补齐明细并重算；只有汇总数字正确仍不足以交付 |
| 计算可复核 | 对照源订单，11 月成交 2,400、退款 500，净收入应为 1,900 | 若填入 2,400，检查是否漏减退款 |
| 能交给同事使用 | 指定输出路径有可打开的工作簿，能用明细复算汇总 | 缺汇总表时补表并写回输出目录 |

若业务方改问“退款实际到账月”，当前 CSV 没有退款日期。应补充退款流水并另定口径；增加评估次数不会补齐缺失数据。下个月沿用标准时，把固定样本的预期值换为按新明细复算的规则。

## 在云托管会话中提交验收目标

先准备一个能写 Excel 的 Agent 和云环境，可直接复用[数据分析案例](data-analyst.md)。[下载四笔订单](https://docs.bigmodel.cn/resource/managed-agents/orders-example.csv)并上传，在创建版本化云托管会话时加入 File 资源。本例只挂载一份订单 CSV，可以在目标描述中直接引用“本次挂载的订单 CSV”。已有会话若有多个文件，先核对资源返回的实际路径再指定输入。自托管环境暂不支持 Outcome；比较多个 Agent 版本时使用[评测与自迭代](evaluation.md)。

**选择一种启动方式。** 若会话已创建且没有活跃目标，向 `POST /v1/sessions/{session_id}/events` 提交下面的完整请求体；若随新会话启动，把其中的**事件对象**放入创建请求的 `initial_events` 数组，发送一次即可。同一会话同一时刻只能有一个活跃目标。

```json theme={null}
{
  "events": [{
    "type": "user.define_outcome",
    "description": "读取本次会话挂载的订单 CSV，按订单月汇总成交、退款及净收入，将明细和汇总保存为 /mnt/session/outputs/revenue-review.xlsx。",
    "rubric": {
      "type": "text",
      "content": "工作簿可打开；对照挂载的 CSV，确认明细 A01 至 A04 各出现一次；月度汇总列出成交、退款、净收入；10 月净收入为 1800，11 月为 1900，且两行净收入均等于成交减退款。"
    },
    "max_iterations": 3
  }]
}
```

| 字段 | 如何填写 |
| - | - |
| `description` | 给 Agent 的任务说明。写清输入、计算口径、文件名和交付位置 |
| `rubric` | 提供文本标准，或以 `{"type":"file","file_id":"…"}` 引用有权读取的 UTF-8 文本。文件在接收定义时读取成快照 |
| `max_iterations` | 1–20，默认 3。计数单位是评估次数；设为 1 时只评一次 |

## 读取验收结论并交付文件

订阅 `span.outcome_evaluation_start`、`span.outcome_evaluation_ongoing` 和 `span.outcome_evaluation_end`。按 `outcome_id` 关联同一目标，按从 0 开始的 `iteration` 区分评估轮次。会话使用了事件加密时，按加密规则读取评估说明。

| 结束事件的 result | 调用方如何处理 |
| - | - |
| `needs_revision` | 本次评估发现缺口。读取 explanation，继续等待下一次评估 |
| `satisfied` | 此目标已满足标准。下载文件，完成业务流程要求的复核 |
| `max_iterations_reached` | 次数已用尽。保留已有文件，依据未满足项决定是否调整任务或标准 |
| `failed` | 阅读原因，检查评估标准是否适用于产物，或某一执行阶段是否失败 |
| `interrupted` | 目标已中断。核对已生成的文件和后续处理要求 |

任务需要审批或自定义工具回传时，调用方仍需完成相应操作。实时流断开后，用 `GET /v1/sessions/{session_id}` 查 `outcome_evaluations`，再用[历史事件接口](events.md)补齐相应轮次的判定与说明。也可订阅[评估结束 Webhook](webhooks.md)：每轮都可能触发，按通知中的 `data.id` 回查会话。外部交付按会话、目标和轮次记录处理结果，避免重复通知导致重复发送。

当目标返回 `satisfied` 且文件已写完，用 `GET /v1/files?scope_id=<会话 ID>` 找到本次的 `revenue-review.xlsx`，选择可下载的产物 ID，再用 `GET /v1/files/<产物 ID>/content` 下载。注意区分上传的 CSV 和本轮产物，完整请求见[文件下载](files.md)。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
