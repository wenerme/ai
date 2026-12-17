---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 自部署沙箱

如果 Agent 必须读取企业机器上的文件，或者使用企业维护的软件，可以在企业基础设施上部署执行工具的沙箱。创建运行环境时，对应的 API 类型是 `self_hosted`。企业在自己的机器上运行一个负责接收和执行任务的程序（worker），平台继续运行模型、保存会话记录。

本例让 Agent 汇总本地订单，业务方希望云端会话只收到批次号和合计金额。因此，接入时既要验证文件在哪里读取，也要检查工具实际回传了哪些内容。有这类需求的企业可联系我们咨询开通，获取对应 SDK 与接入说明。

## 运行架构：平台管理会话，企业执行本地工具

创建会话时，应用指定企业环境。该环境里的 worker 领取任务，在本机执行模型请求的工具，并把结果交回会话。随后模型根据工具结果答复。原始文件可以留在本机；工具结果中包含的内容会返回平台参与推理。

![Environment Key 用于领取目标环境的 work。任务交给会话处理进程后，进程使用会话凭据订阅事件、维持心跳并返回结果。两条路径分别决定哪台 worker 可以接单、哪个会话可以接收本次工具输出。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/self-hosted-architecture.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=b9d5fbd092d80a86cfdc1ca2240d70bf)

![Environment Key 用于领取目标环境的 work。任务交给会话处理进程后，进程使用会话凭据订阅事件、维持心跳并返回结果。两条路径分别决定哪台 worker 可以接单、哪个会话可以接收本次工具输出。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/self-hosted-architecture-mobile.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=1edbf53a83338deed2ca6ba0ace411c6)

如果只允许回传合计，应在企业侧计算并裁剪工具结果；让模型在最终答复中省略订单明细，并不能移除已经进入会话的工具结果。如果需求只是访问一个已有的内网 MCP 服务，可选择[MCP 隧道](mcp-tunnels.md)。

## 接入企业 worker 并创建第一次会话

先按企业开通指引准备 worker 发行包、本地执行账号，并与业务方确认允许回传的数据范围。下面用企业机器上的订单文件贯穿接入过程。

1. **登记环境。** 按[快速入门（API）](quickstart.md)配置 API Key、基础地址和版本请求头，向 `POST /v1/environments` 提交以下 JSON，保存响应的 `id`。

```json theme={null}
{"name":"order-summary-worker","config":{"type":"self_hosted"}}
```

2. **在企业机器上启动 worker。** 登记环境后，按开通指引取得或关联该环境的 Environment Key，将它与环境 ID 一起配置给 worker 的领取进程。安装工具依赖、设置运行账号，并为每个会话分配独立的工作目录。将以下内容保存为本轮目录下的只读文件 `orders.csv`。启动命令与进程管理方式以所用 SDK 为准。

```csv theme={null}
batch,order_id,amount
Q17,A01,120
Q17,A02,80
```

3. **准备 Agent。** 在 [Agent 定义](agent-setup.md)中启用 `agent_toolset_20260601`，配置本机汇总所需的工具和审批策略，保存版本。这个例子只需要工具返回批次号与合计。若明细必须留在内网，企业侧还要限制可用的读取与命令权限，检查运行记录里实际回传的字段。

文件、代码和软件包由企业在 worker 侧准备。云托管的 File、仓库挂载和环境变量型 Vault 凭据不适用于自托管路径。需要跨会话保留业务记录时，可以挂载 Memory Store。

4. **将会话分配到该环境。** 向 `POST /v1/sessions` 提交下面的请求体。将 Agent ID、版本号和环境 ID 换成实际值，特别核对 `environment_id` 与领取进程绑定的是同一环境。

```json theme={null}
{
  "agent": {"type": "agent", "id": "agent_example", "version": 1},
  "environment_id": "env_example",
  "title": "汇总本地订单",
  "initial_events": [{"type":"user.message","content":[{"type":"text","text":"读取当前工作目录中的 orders.csv，按批次合计 amount，只返回批次号和金额合计。"}]}]
}
```

## 验收一次本地执行：从领取任务到返回结果

| 环节 | 使用哪类凭据 | 能看到什么结果 |
| - | - | - |
| worker 领取并确认任务 | 环境凭据，用于领取指定环境的工作 | 领取记录指向本次会话 |
| 会话处理进程执行文件读取 | 本次任务的会话凭据，用于订阅事件、维持心跳和回传结果 | 收到工具请求；需要审批时，等待确认后再交给本机账号执行 |
| 工具结果进入云端会话 | 会话处理进程关联原调用提交 `user.tool_result` | 平台继续推理，最终答复包含正确批次与合计金额 |

本地文件能否打开取决于 worker 的系统账号。按会话隔离可写目录，分别约定输入、临时文件和最终交付物的保留期限。若业务还要求同事下载本地生成的报告，请在企业侧安排存储、授权下载和回执；云端工作盘 Checkpoint 不负责备份 worker 目录。

## 验证目录隔离并排查故障

以上任务的预期答复是批次 `Q17`、合计 200。若没有得到这个结果，先看任务停在哪一步，再决定改云端配置还是本地环境。

| 观察到的最后一步 | 下一处检查 | 修正后如何确认 |
| - | - | - |
| 会话已创建，worker 没有领取记录 | Session 引用的 Environment 与 worker 配置是否一致；领取进程是否在线 | 同一环境的 worker 记录到本次任务 |
| worker 已领取，文件读取失败 | 看实际执行账号、工作目录和挂载路径；需要审批时查看审批状态 | 在该账号下确认示例文件可读，再核对工具结果的批次号 |
| 本地已算出 200，会话仍在等待 | 检查处理进程是否使用本次会话凭据，以及提交结果时关联的工具调用 | 对应会话收到工具结果，Agent 能继续答复 |

接入第二个会话时，给它单独的目录，在同名 CSV 中准备一笔批次为 Q18、金额为 50 的订单。两个会话分别应答 Q17 合计 200、Q18 合计 50。若两个答案相同，先查 worker 的目录映射与复用逻辑。再用执行账号无权读取的测试文件重复一次，确认读取失败能回到对应会话。这样可以分别发现文件串读和权限过宽的问题。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
