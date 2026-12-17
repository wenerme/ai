---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# MCP 内网隧道

MCP 隧道让云端 Agent 使用企业内网已有的工具。以客服查工单为例，Agent 需要拿到处理状态，工单服务仍保留在企业网络内，继续按客户身份校验权限。接入完成后，客服能在会话里回答「这张工单有人接手了吗」，企业可以限制哪些字段返回云端。

## 隧道架构：云端调用，内网执行

这条链路有三个参与方：Agent 向平台提供的服务地址发起查询，企业运行的隧道客户端通过出站连接领取请求，内网工单服务执行查询并返回结果。因此，企业无需为工单服务开放公网入站端口。

![托管平台的 Agent 通过凭据代理调用隧道。内网客户端主动建立连接，业务系统校验访问权限并回传结果。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/mcp-tunnels-architecture.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=38e12564cae5ee7b2ecf13b642684454)

![托管平台的 Agent 通过凭据代理调用隧道。内网客户端主动建立连接，业务系统校验访问权限并回传结果。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/mcp-tunnels-architecture-mobile.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=2154f3f47ce6b79cccd53da5be702f30)

内网客户端只需主动向外连接。Agent 使用平台提供的入口，真实内网地址留在客户端。后续接入时，平台和客户端会分别使用一把密钥，工单服务继续负责核对客户身份。

### 什么时候需要隧道

选择接入方式时，先看工具在哪里运行：

| 业务条件 | 接入方式 |
| - | - |
| 已有 Agent 能访问的公网 HTTPS MCP 服务 | 直接[连接 MCP](mcp.md)，配置服务地址和所需凭据 |
| 已有内网 MCP 服务，希望云端 Agent 调用其中的工具 | 按本文建立隧道。企业准备一台既能访问上游服务、也能出站连接平台的机器 |
| 需要在企业机器上直接读写目录、运行本地工具 | 使用[自部署沙箱](self-hosted.md)，由本地 worker 执行 |

## 第一步：创建隧道，把凭据交给各自的使用方

进入 **Managed Agents → MCP 隧道 → 创建隧道**。建议在名称中写明业务和环境，例如「工单查询-测试」。创建成功后，先在弹窗中保存下面三项。两把 Key 的明文只在签发时展示一次。

![创建 MCP 隧道时填写名称和描述](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/tunnel-create.jpg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=dfbf18546d1a0fd996241f62dfe5df7a)

| 创建结果 | 交给谁 | 放在哪里 |
| - | - | - |
| MCP Server URL | Agent 配置人 | 复制到 Agent 的自定义 MCP 地址，以及凭据库（Vault）中凭据的目标地址。两处与隧道详情逐字一致，包括路径和末尾斜杠 |
| Connector Key | Agent 配置人 | 保存为 Vault 中的 **MCP 静态 Bearer 凭据**，在创建会话时选择这个 Vault |
| Runtime Key | 内网维护人 | 保存到企业密钥系统，供 tunnel-client 领取请求与回传结果 |

**在创建结果中保存 Connector Key。** 选择未归档的 Vault。轮换同一地址的凭据时更新原记录，首次接入时新建凭据。若没有可用 Vault，先到[凭据管理](vaults.md)创建，再回到弹窗保存。也可在 Vault 中手动创建静态 Bearer 凭据，粘贴同一个 MCP Server URL。

保存后打开隧道详情，在「关联凭据」核对 Vault 和凭据记录。若误关弹窗且未保存明文，从「管理 Key」重新签发相应角色的 Key，再更新使用方。

![隧道详情中核对关联的 Vault、凭据记录和 Agent 接入地址](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/tunnel-linked-credential.jpg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=facf33434f35af411e26aca33a539f10)

## 第二步：让内网客户端连到平台

把隧道详情中的 **Tunnel ID**、控制台给出的平台入口和 Runtime Key 交给网络维护人。由维护人在能访问工单服务的主机上部署 tunnel-client，并按所用发行包的字段填写这三项和**上游 MCP 地址**。客户端的安装方式、启动命令和重载方式以该发行包为准。

启动前，在这台机器上用预定的业务身份查询一笔已知测试工单，记下状态。再检查机器能解析平台入口域名，并允许出站 HTTPS（443）。启动客户端后，从日志确认它能连接平台、没有鉴权或 TLS 错误。完成下文的会话验收后，将客户端设为常驻进程，配置退出后自动拉起、日志留存和离线告警。开发、测试与生产分别维护隧道及凭据。

## 第三步：在 Agent 中声明服务，创建会话

在 **Agent 定义 → 工具** 添加**自定义 MCP**，填入唯一的服务名和平台 MCP Server URL，设置整个服务的权限并保存 Agent 新版本。工单查询可以只暴露一个只读工具；若服务还暴露写操作，先按业务拆分服务，或在交互场景将服务设为「先询问」。

控制台保存自定义 MCP 时，**具体工具名和参数会在会话运行时由上游返回**。配置页此时看不到清单是正常现象。「自定义工具」的输入 Schema 用于另一种调用方式，无需在那里补写隧道工具。

> [accordion] 通过 API 配置时，怎样只启用指定工具？
>
> 在 Agent 请求的 `mcp_servers` 和 `tools` 中加入以下条目。URL 换成控制台给出的完整地址，`get_ticket_status` 换成上游实际提供的工具名；更新已有 Agent 时合并原有配置。两个数组通过服务名 `support` 关联。
>
> ```json theme={null}
> {
>   "mcp_servers": [{"type": "url", "name": "support", "url": "https://example.com/your-tunnel-url"}],
>   "tools": [{
>     "type": "mcp_toolset",
>     "mcp_server_name": "support",
>     "default_config": {"enabled": false},
>     "configs": [{"name": "get_ticket_status", "enabled": true}]
>   }]
> }
> ```

创建测试会话时选择刚保存的 Agent 版本、运行环境和保存 Connector Key 的 Vault。受限网络环境还要允许访问已声明的 MCP 服务，见[环境网络策略](cloud-environment.md)。

## 第四步：用两笔工单验收接入

先由内网服务负责人定义一个只读工具，例如 `get_ticket_status`：查询有权读取的工单时返回编号、状态和更新时间，备注、联系方式与附件留在内网。在同一测试身份下分别发起两次查询。到会话详情的工具和事件面板核对实际工具名、工单号、返回字段与错误，再与内网记录对照。

| 测试任务 | 预期结果 | 验证什么 |
| - | - | - |
| 查询当前客户的 T-1042 | 若内网状态是已接管，会话应收到相同状态；仅包含约定字段 | 云端调用、客户端转发、业务查询和结果回传全程可用 |
| 查询另一客户的 T-1043 | 按业务约定返回拒绝或空结果，答复中没有该单详情 | 工单系统确实按客户身份授权 |

第二笔也返回详情时，优先检查业务身份和工单归属校验。更换隧道 Key 不会改变工单系统的授权逻辑。其他故障可按最后一处有记录的位置排查：

| 现象 | 第一处该查哪里 |
| - | - |
| 详情显示尚未关联凭据 | 核对 Connector Key 是否已保存到目标 Vault，刷新关联记录 |
| 会话访问隧道入口时报 401 | 核对本次会话选择的 Vault、Connector Key 状态，以及隧道详情、Agent、凭据中的三个 URL |
| 工具在会话中不可用，客户端没有领取记录 | 查实际 Agent 版本、环境出网策略、Runtime Key、客户端在线状态及 DNS/HTTPS |
| 客户端领取了请求，但超时或被业务服务拒绝 | 按时间和工单号对照客户端转发日志与上游记录。超时查上游地址和处理耗时；业务拒绝查租户、身份与工具权限 |

## 轮换密钥与下线

在隧道详情打开「管理 Key」。Connector 和 Runtime 分别计数，每种角色最多 3 把有效 Key，同角色的最后一把有效 Key 不能吊销。若名额已满，先核实哪把旧 Key 已退出使用，再释放名额。最近使用时间可辅助判断，切换结果以真实只读查询为准。

![Key 管理中分别查看 Connector 和 Runtime 的有效数量、状态及最近使用时间](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/tunnel-key-management.jpg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=48ae3994c9316214d364b7144c3f78b1)

| 变更 | 操作顺序 | 完成标志 |
| - | - | - |
| 轮换 Connector Key | 签发新 Key → 更新原 Vault 凭据 → 选该 Vault 建新会话查询 → 吊销旧 Key | 新会话能查到已知工单 |
| 轮换 Runtime Key | 签发新 Key → 更新客户端密钥并重载或重启 → 查询同一工单 → 吊销旧 Key | 客户端重新连接，能领取新请求并回传结果 |
| 删除隧道 | 先迁移或停用依赖它的 Agent 与定时任务，再删除隧道，清理旧 Vault 凭据与 Agent 服务配置 | 隧道的 Key 已失效，仍在使用的 Agent 版本已指向可用服务 |

编辑隧道名称或描述不改变入口 URL 和已有 Key。删除隧道则会使它的 Key 失效，用户保存在 Vault 中的凭据和 Agent 定义中的 MCP 条目仍需分别处理。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
