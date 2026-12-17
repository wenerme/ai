---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# API 参考

本页列出 Managed Agents 与 Channel 的文档入口。选择资源和操作即可查看请求字段、响应示例与 Playground。

## 请求约定

### Base URL 与协议头

```text theme={null}
https://agent-api.bigmodel.cn/api/agent/managed
```

路径以 `/v1` 开头，例如 `POST /v1/agents`。

响应头 `request-id` 标识本次调用，联系支持时请附上该值。以下三个头用于 Managed Agents 请求，Authorization 使用智谱开放平台 API Key。Channel v0 也接受下方的协议头，其计费选项见本页末尾的 Channel API。

```bash theme={null}
-H "Authorization: Bearer $ZHIPUAI_API_KEY"
-H "zai-version: 2026-05-26"
-H "zai-beta: managed-agents-2026-09-22"
```

写请求另加 **content-type: application/json**。通过文件上传接口或上传 Skill 压缩包时使用 `multipart/form-data`。

需要把会话里的对话和工具内容加密落库时，创建会话再加 **x-events-encrypted: true**（只能是小写 true / false）。详见 [会话事件数据加密](events.md#%E4%BC%9A%E8%AF%9D%E4%BA%8B%E4%BB%B6%E6%95%B0%E6%8D%AE%E5%8A%A0%E5%AF%86)。

**/mnt/session/outputs** 用于交付文件。云托管会话可通过 Checkpoint 恢复系统盘，默认和显式开启时的保留期详见 [跨轮保留沙箱文件](create-session.md#%E8%B7%A8%E8%BD%AE%E4%BF%9D%E7%95%99%E6%B2%99%E7%AE%B1%E6%96%87%E4%BB%B6)。

### ID 与时间戳

资源 ID 带类型前缀，例如 **agent\_**、**env\_**、**sess\_**、**sevt\_**（事件）、**file\_**、**sesrsc\_**（会话资源）、**memstore\_**、**vlt\_**（Vault）、**vcrd\_**（凭据）、**skill\_**、**depl\_**、**drun\_**。错误响应中的 **request\_id** 以 **req\_** 开头，联系支持时请附上。时间戳统一为 RFC 3339 UTC 格式。

### 分页

大多数列表接口使用不透明游标：响应含 **next\_page**，把它作为 **page** 参数传入下一次请求；**limit** 控制页大小（各接口默认值不同）。新版 Files 列表同样返回 next\_page，page 优先；before\_id/after\_id 为兼容入口。事件列表支持 **order**（asc / desc）。

### metadata

多数资源支持 **metadata**：最多 16 个键值对，键 ≤64 字符、值 ≤512 字符，均为字符串。更新时按键级 patch：传字符串写入、传 null 删除该键、整个 metadata 传 null 清空。

### 限流

默认按组织区分读写请求：读请求突发容量 100、每秒恢复 50；写请求突发容量 20、每秒恢复 10。以下高频写接口默认使用更高的容量 100、每秒恢复 50：

* POST /v1/sessions/:sessionId/events
* POST /v1/deployments/:deploymentId/run
* POST /v1/sessions/:sessionId

平台可能按账号或接口调整限流值。收到 429 时，以响应头为准：**ratelimit-limit**、**ratelimit-remaining**、**ratelimit-reset** 和 **retry-after**；若 **x-ratelimit-scope: global**，表示平台全局容量已满。客户端应等待 retry-after 后重试。

## 端点总表

按资源查找已公开文档的接口。

### Agents

概念说明见 [定义 Agent](agent-setup.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/agents | [创建 Agent](../../api-reference/managed-agents--agent/%E5%88%9B%E5%BB%BA-agent.md) | 创建可复用的 Agent 配置 |
| GET | /v1/agents | [列出 Agent](../../api-reference/managed-agents--agent/%E5%88%97%E5%87%BA-agent.md) | 列出你的 Agent |
| GET | /v1/agents/:agentId | [获取 Agent](../../api-reference/managed-agents--agent/%E8%8E%B7%E5%8F%96-agent.md) | 获取当前配置 |
| POST | /v1/agents/:agentId | [更新 Agent](../../api-reference/managed-agents--agent/%E6%9B%B4%E6%96%B0-agent.md) | 更新配置，有变化时生成新版本 |
| GET | /v1/agents/:agentId/versions | [列出 Agent 版本](../../api-reference/managed-agents--agent/%E5%88%97%E5%87%BA-agent-%E7%89%88%E6%9C%AC.md) | 列出历史版本 |
| POST | /v1/agents/:agentId/archive | [归档 Agent](../../api-reference/managed-agents--agent/%E5%BD%92%E6%A1%A3-agent.md) | 已有会话继续，不能再开新会话 |

### Environments

概念说明见 [配置运行环境](cloud-environment.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/environments | [创建 Environment](../../api-reference/managed-agents--environment/%E5%88%9B%E5%BB%BA-environment.md) | 创建云环境并配置依赖和网络，或为已开通的自部署沙箱登记环境 |
| GET | /v1/environments | [列出 Environment](../../api-reference/managed-agents--environment/%E5%88%97%E5%87%BA-environment.md) | 列出运行环境 |
| GET | /v1/environments/<wbr />:environmentId | [获取 Environment](../../api-reference/managed-agents--environment/%E8%8E%B7%E5%8F%96-environment.md) | 获取单个环境 |
| POST | /v1/environments/<wbr />:environmentId | [更新 Environment](../../api-reference/managed-agents--environment/%E6%9B%B4%E6%96%B0-environment.md) | 只影响之后新建的会话 |
| POST | /v1/environments/<wbr />:environmentId/<wbr />archive | [归档 Environment](../../api-reference/managed-agents--environment/%E5%BD%92%E6%A1%A3-environment.md) | 已有会话继续，不能再绑新会话 |
| DELETE | /v1/environments/<wbr />:environmentId | [删除 Environment](../../api-reference/managed-agents--environment/%E5%88%A0%E9%99%A4-environment.md) | 删除环境 |

### Sessions

概念说明见 [创建会话](create-session.md)、[管理会话](session-operations.md)、[事件与流式输出](events.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/sessions | [创建 Session](../../api-reference/managed-agents--session/%E5%88%9B%E5%BB%BA-session.md) | 引用 Agent 与 Environment，可预置初始消息和验收目标 |
| GET | /v1/sessions | [列出 Session](../../api-reference/managed-agents--session/%E5%88%97%E5%87%BA-session.md) | 按条件列出会话 |
| GET | /v1/sessions/<wbr />:sessionId | [获取 Session](../../api-reference/managed-agents--session/%E8%8E%B7%E5%8F%96-session.md) | 获取状态、用量与配置快照 |
| POST | /v1/sessions/<wbr />:sessionId | [更新 Session](../../api-reference/managed-agents--session/%E6%9B%B4%E6%96%B0-session.md) | 更新标题或 metadata；idle 时也可换工具 |
| POST | /v1/sessions/<wbr />:sessionId/<wbr />archive | [归档 Session](../../api-reference/managed-agents--session/%E5%BD%92%E6%A1%A3-session.md) | 终止并只读 |
| DELETE | /v1/sessions/<wbr />:sessionId | [删除 Session](../../api-reference/managed-agents--session/%E5%88%A0%E9%99%A4-session.md) | 删除会话 |
| POST | /v1/sessions/<wbr />:sessionId/<wbr />events | [发送事件](../../api-reference/managed-agents--session/%E5%8F%91%E9%80%81%E4%BA%8B%E4%BB%B6.md) | 发送用户消息、工具结果、打断或验收目标 |
| GET | /v1/sessions/<wbr />:sessionId/<wbr />events | [列出事件](../../api-reference/managed-agents--session/%E5%88%97%E5%87%BA%E4%BA%8B%E4%BB%B6.md) | 分页拉取事件历史 |
| GET | /v1/sessions/<wbr />:sessionId/<wbr />events/<wbr />stream | [订阅实时事件](../../api-reference/managed-agents--session/%E8%AE%A2%E9%98%85%E5%AE%9E%E6%97%B6%E4%BA%8B%E4%BB%B6.md) | 用 SSE 订阅实时事件 |
| POST | /v1/sessions/<wbr />:sessionId/<wbr />resources | [新增会话资源](../../api-reference/managed-agents--session/%E6%96%B0%E5%A2%9E-session-file-resource.md) | 追加文件或记忆库资源；GitHub 仓库须在创建会话时声明 |
| GET | /v1/sessions/<wbr />:sessionId/<wbr />resources | [列出会话资源](../../api-reference/managed-agents--session/%E5%88%97%E5%87%BA-session-resource.md) | 列出已挂载资源 |
| GET | /v1/sessions/<wbr />:sessionId/<wbr />resources/<wbr />:resourceId | [获取会话资源](../../api-reference/managed-agents--session/%E8%8E%B7%E5%8F%96-session-file-resource.md) | 获取单个挂载资源 |
| DELETE | /v1/sessions/<wbr />:sessionId/<wbr />resources/<wbr />:resourceId | [删除会话资源](../../api-reference/managed-agents--session/%E5%88%A0%E9%99%A4-session-file-resource.md) | 移除挂载资源 |

### Files

概念说明见 [文件](files.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/files | [上传 File](../../api-reference/managed-agents--file/%E4%B8%8A%E4%BC%A0-file.md) | 上传文件，供会话挂载给 Agent 读 |
| GET | /v1/files | [列出 File](../../api-reference/managed-agents--file/%E5%88%97%E5%87%BA-file.md) | 列出已上传和会话产出的文件 |
| GET | /v1/files/:fileId | [获取 File](../../api-reference/managed-agents--file/%E8%8E%B7%E5%8F%96-file.md) | 获取文件元数据 |
| GET | /v1/files/:fileId/content | [下载 File 内容](../../api-reference/managed-agents--file/%E4%B8%8B%E8%BD%BD-file-%E5%86%85%E5%AE%B9.md) | 下载已编目且 downloadable 为 true 的会话产物 |
| DELETE | /v1/files/:fileId | [删除 File](../../api-reference/managed-agents--file/%E5%88%A0%E9%99%A4-file.md) | 删除文件 |

### Memory Stores

概念说明见 [记忆](memory-stores.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/memory\_stores | [创建 Memory Store](../../api-reference/managed-agents--memory/%E5%88%9B%E5%BB%BA-memory-store.md) | 创建跨会话的记忆库 |
| GET | /v1/memory\_stores | [列出 Memory Store](../../api-reference/managed-agents--memory/%E5%88%97%E5%87%BA-memory-store.md) | 列出记忆库 |
| GET | /v1/memory\_stores/<wbr />:storeId | [获取 Memory Store](../../api-reference/managed-agents--memory/%E8%8E%B7%E5%8F%96-memory-store.md) | 获取记忆库 |
| POST | /v1/memory\_stores/<wbr />:storeId | [更新 Memory Store](../../api-reference/managed-agents--memory/%E6%9B%B4%E6%96%B0-memory-store.md) | 更新名称、说明或 metadata |
| POST | /v1/memory\_stores/<wbr />:storeId/<wbr />archive | [归档 Memory Store](../../api-reference/managed-agents--memory/%E5%BD%92%E6%A1%A3-memory-store.md) | 归档后不能再挂到新会话 |
| DELETE | /v1/memory\_stores/<wbr />:storeId | [删除 Memory Store](../../api-reference/managed-agents--memory/%E5%88%A0%E9%99%A4-memory-store.md) | 删除记忆库及其中全部记忆 |
| POST | /v1/memory\_stores/<wbr />:storeId/<wbr />memories | [创建 Memory](../../api-reference/managed-agents--memory/%E5%88%9B%E5%BB%BA-memory.md) | 写入一条记忆 |
| GET | /v1/memory\_stores/<wbr />:storeId/<wbr />memories | [列出 Memory](../../api-reference/managed-agents--memory/%E5%88%97%E5%87%BA-memory.md) | 按路径前缀浏览记忆 |
| GET | /v1/memory\_stores/<wbr />:storeId/<wbr />memories/<wbr />:memoryId | [获取 Memory](../../api-reference/managed-agents--memory/%E8%8E%B7%E5%8F%96-memory.md) | 读取一条记忆 |
| POST | /v1/memory\_stores/<wbr />:storeId/<wbr />memories/<wbr />:memoryId | [更新 Memory](../../api-reference/managed-agents--memory/%E6%9B%B4%E6%96%B0-memory.md) | 更新路径或内容 |
| DELETE | /v1/memory\_stores/<wbr />:storeId/<wbr />memories/<wbr />:memoryId | [删除 Memory](../../api-reference/managed-agents--memory/%E5%88%A0%E9%99%A4-memory.md) | 删除一条记忆 |
| GET | /v1/memory\_stores/<wbr />:storeId/<wbr />memory\_versions | [列出 Memory Version](../../api-reference/managed-agents--memory/%E5%88%97%E5%87%BA-memory-version.md) | 列出记忆的变更记录 |
| GET | /v1/memory\_stores/<wbr />:storeId/<wbr />memory\_versions/<wbr />:versionId | [获取 Memory Version](../../api-reference/managed-agents--memory/%E8%8E%B7%E5%8F%96-memory-version.md) | 获取某次变更 |
| POST | /v1/memory\_stores/<wbr />:storeId/<wbr />memory\_versions/<wbr />:versionId/<wbr />redact | [脱敏 Memory Version](../../api-reference/managed-agents--memory/%E8%84%B1%E6%95%8F-memory-version.md) | 抹除该版本中的敏感内容，保留审计轨迹 |

### Vaults

概念说明见 [凭据管理](vaults.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/vaults | [创建 Vault](../../api-reference/managed-agents--vault/%E5%88%9B%E5%BB%BA-vault.md) | 创建凭据集合 |
| GET | /v1/vaults | [列出 Vault](../../api-reference/managed-agents--vault/%E5%88%97%E5%87%BA-vault.md) | 列出 Vault |
| GET | /v1/vaults/<wbr />:vaultId | [获取 Vault](../../api-reference/managed-agents--vault/%E8%8E%B7%E5%8F%96-vault.md) | 获取 Vault |
| POST | /v1/vaults/<wbr />:vaultId | [更新 Vault](../../api-reference/managed-agents--vault/%E6%9B%B4%E6%96%B0-vault.md) | 更新展示名或 metadata |
| POST | /v1/vaults/<wbr />:vaultId/<wbr />archive | [归档 Vault](../../api-reference/managed-agents--vault/%E5%BD%92%E6%A1%A3-vault.md) | 归档 Vault |
| DELETE | /v1/vaults/<wbr />:vaultId | [删除 Vault](../../api-reference/managed-agents--vault/%E5%88%A0%E9%99%A4-vault.md) | 删除 Vault |
| POST | /v1/vaults/<wbr />:vaultId/<wbr />credentials | [创建 Credential](../../api-reference/managed-agents--vault/%E5%88%9B%E5%BB%BA-credential.md) | 添加一条凭据 |
| GET | /v1/vaults/<wbr />:vaultId/<wbr />credentials | [列出 Credential](../../api-reference/managed-agents--vault/%E5%88%97%E5%87%BA-credential.md) | 列出凭据，不含密钥原文 |
| GET | /v1/vaults/<wbr />:vaultId/<wbr />credentials/<wbr />:credentialId | [获取 Credential](../../api-reference/managed-agents--vault/%E8%8E%B7%E5%8F%96-credential.md) | 获取凭据元数据 |
| POST | /v1/vaults/<wbr />:vaultId/<wbr />credentials/<wbr />:credentialId | [更新 Credential](../../api-reference/managed-agents--vault/%E6%9B%B4%E6%96%B0-credential.md) | 轮换 token 等密钥 |
| POST | /v1/vaults/<wbr />:vaultId/<wbr />credentials/<wbr />:credentialId/<wbr />mcp\_oauth\_validate | [验证 MCP OAuth](../../api-reference/managed-agents--vault/%E9%AA%8C%E8%AF%81-mcp-oauth.md) | 探测 MCP OAuth 凭据是否仍有效 |
| POST | /v1/vaults/<wbr />:vaultId/<wbr />credentials/<wbr />:credentialId/<wbr />archive | [归档 Credential](../../api-reference/managed-agents--vault/%E5%BD%92%E6%A1%A3-credential.md) | 归档凭据 |
| DELETE | /v1/vaults/<wbr />:vaultId/<wbr />credentials/<wbr />:credentialId | [删除 Credential](../../api-reference/managed-agents--vault/%E5%88%A0%E9%99%A4-credential.md) | 删除凭据 |

### Skills

概念说明见 [Skills](skills.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/skills | [创建 Skill](../../api-reference/managed-agents--skill/%E5%88%9B%E5%BB%BA-skill.md) | 上传自定义 Skill |
| GET | /v1/skills | [列出 Skill](../../api-reference/managed-agents--skill/%E5%88%97%E5%87%BA-skill.md) | 列出 Skill |
| GET | /v1/skills/:skillId | [获取 Skill](../../api-reference/managed-agents--skill/%E8%8E%B7%E5%8F%96-skill.md) | 获取 Skill |
| DELETE | /v1/skills/:skillId | [删除 Skill](../../api-reference/managed-agents--skill/%E5%88%A0%E9%99%A4-skill.md) | 删除 Skill |
| POST | /v1/skills/:skillId/versions | [创建 Skill Version](../../api-reference/managed-agents--skill/%E5%88%9B%E5%BB%BA-skill-version.md) | 上传新版本 |
| GET | /v1/skills/:skillId/versions | [列出 Skill Version](../../api-reference/managed-agents--skill/%E5%88%97%E5%87%BA-skill-version.md) | 列出版本 |
| GET | /v1/skills/:skillId/versions/:version | [获取 Skill Version](../../api-reference/managed-agents--skill/%E8%8E%B7%E5%8F%96-skill-version.md) | 获取某个版本 |
| GET | /v1/skills/:skillId/versions/:version/content | [下载 Skill ZIP](../../api-reference/managed-agents--skill/%E4%B8%8B%E8%BD%BD-skill-zip.md) | 下载该版本的 ZIP |
| DELETE | /v1/skills/:skillId/versions/:version | [删除 Skill Version](../../api-reference/managed-agents--skill/%E5%88%A0%E9%99%A4-skill-version.md) | 删除某个版本 |

### Deployments

概念说明见 [定时任务](deployments.md)。

| 方法 | 路径 | 名称 | 说明 |
| :- | :- | :- | :- |
| POST | /v1/deployments | [创建 Deployment](../../api-reference/managed-agents--deployment/%E5%88%9B%E5%BB%BA-deployment.md) | 创建定时或手动触发的任务 |
| GET | /v1/deployments | [列出 Deployment](../../api-reference/managed-agents--deployment/%E5%88%97%E5%87%BA-deployment.md) | 列出定时任务 |
| GET | /v1/deployments/:deploymentId | [获取 Deployment](../../api-reference/managed-agents--deployment/%E8%8E%B7%E5%8F%96-deployment.md) | 获取任务配置 |
| POST | /v1/deployments/:deploymentId | [更新 Deployment](../../api-reference/managed-agents--deployment/%E6%9B%B4%E6%96%B0-deployment.md) | 可重新固定 Agent 版本、切换同一所有者的 Agent，或更新调度、资源和初始消息 |
| POST | /v1/deployments/:deploymentId/pause | [暂停 Deployment](../../api-reference/managed-agents--deployment/%E6%9A%82%E5%81%9C-deployment.md) | 暂停定时触发；手动运行仍可用 |
| POST | /v1/deployments/:deploymentId/unpause | [恢复 Deployment](../../api-reference/managed-agents--deployment/%E6%81%A2%E5%A4%8D-deployment.md) | 恢复定时触发 |
| POST | /v1/deployments/:deploymentId/archive | [归档 Deployment](../../api-reference/managed-agents--deployment/%E5%BD%92%E6%A1%A3-deployment.md) | 归档后不再触发 |
| POST | /v1/deployments/:deploymentId/run | [手动运行 Deployment](../../api-reference/managed-agents--deployment/%E6%89%8B%E5%8A%A8%E8%BF%90%E8%A1%8C-deployment.md) | 立即触发一次运行 |
| GET | /v1/deployment\_runs | [列出 Deployment Run](../../api-reference/managed-agents--deployment/%E5%88%97%E5%87%BA-deployment-run.md) | 列出运行记录 |
| GET | /v1/deployment\_runs/:runId | [获取 Deployment Run](../../api-reference/managed-agents--deployment/%E8%8E%B7%E5%8F%96-deployment-run.md) | 获取单次运行结果 |

## 错误处理

常规错误响应使用下列信封，包含 **error.type**、**error.message** 与 **request\_id**；HTTP 状态码表示错误类别：

```json theme={null}
{
  "type": "error",
  "error": {
    "type": "invalid_request_error",
    "message": "environment_id: value is required"
  },
  "request_id": "req_xxxxxxxxxxxx"
}
```

| HTTP | error.type | 典型场景 |
| - | - | - |
| 400 / 422 | invalid\_request\_error | 参数非法、字段不支持、缺少必填字段 |
| 401 | authentication\_error | 缺少或无法解析凭据 |
| 403 | permission\_error | 身份可识别但权限不足 |
| 404 | not\_found\_error | 资源不存在或对调用者不可见 |
| 409 | conflict\_error | 版本或资源状态冲突。部分资源提供更具体的错误类型 |
| 413 | request\_too\_large | 请求体超限 |
| 429 | rate\_limit\_error | 配额或请求频率超限 |
| 500 | api\_error | 内部错误 |
| 504 | timeout\_error | 请求或上游处理超时 |
| 502 / 503 / 529 | overloaded\_error | 上游不可用或服务过载 |

读取请求遇到 429 与 5xx 可按 Retry-After 或指数退避重试；400 类错误应先修正请求。创建资源、提交 Event 等写请求结果未知时，先核对已有资源或历史，不要直接重复提交。会话内的异步失败不走 HTTP 错误，而是以 **session.error** 事件送达，见[事件与流式输出](events.md)。

## 协议与补充资源

本页和 Playground 默认使用新 beta header。旧协议继续兼容；effort、Skill、Files、Thinking、创建成功状态码等差异见[协议版本](protocol-versions.md)。

### Threads

| 方法 | 路径 | 用途 |
| - | - | - |
| GET | `/v1/sessions/:sessionId/threads` — [字段与示例](../../api-reference/session/threads/%E5%88%97%E5%87%BA%E4%BC%9A%E8%AF%9D%E7%BA%BF%E7%A8%8B.md) | 列出线程（含主线程），支持 statuses\[] |
| GET | `/v1/sessions/:sessionId/threads/:threadId` — [字段与示例](../../api-reference/session/threads/%E8%8E%B7%E5%8F%96%E4%BC%9A%E8%AF%9D%E7%BA%BF%E7%A8%8B.md) | 线程详情 |
| POST | `/v1/sessions/:sessionId/threads/:threadId/archive` — [字段与示例](../../api-reference/session/threads/%E5%BD%92%E6%A1%A3%E4%BC%9A%E8%AF%9D%E7%BA%BF%E7%A8%8B.md) | 归档 idle 子线程 |
| GET | `/v1/sessions/:sessionId/threads/:threadId/events` — [字段与示例](../../api-reference/session/threads/%E5%88%97%E5%87%BA%E7%BA%BF%E7%A8%8B%E4%BA%8B%E4%BB%B6.md) | 分页读取完整历史 |
| GET | `/v1/sessions/:sessionId/threads/:threadId/stream` — [字段与示例](../../api-reference/session/threads/%E8%AE%A2%E9%98%85%E7%BA%BF%E7%A8%8B%E5%AE%9E%E6%97%B6%E4%BA%8B%E4%BB%B6.md) | 独立 live-only SSE |

### Skill 与仓库补充端点

| 方法 | 路径 | 用途 |
| - | - | - |
| GET | /v1/skills/:id/versions/latest | [读取当前最新版本](../../api-reference/managed-agents--skill/%E8%8E%B7%E5%8F%96%E6%9C%80%E6%96%B0-skill-%E7%89%88%E6%9C%AC.md) |
| POST | /v1/sessions/:sessionId/resources/:resourceId | [轮换仓库资源的访问凭据](../../api-reference/managed-agents--session/%E8%BD%AE%E6%8D%A2%E4%BB%93%E5%BA%93%E5%87%AD%E6%8D%AE.md) |

完整用法见[会话线程](threads.md)、[Agent Skills](skills.md)、[访问 GitHub 仓库](github-repository.md)。仓库不能后续追加/删除，云托管 Deployment 可配置 GitHub 仓库资源。

### 控制台接入边界

[聊天渠道](channels.md)提供公开 Channel v0 的接入步骤；控制台 `/v1/console/*` 是另一套接口，不应替代公开 Channel API。

创建普通 Session 不需要先启用所有可选能力。新客户端只按自己需要的页配置工具、Skills、仓库、Memory 或 Deployment。

## Channel API

聊天渠道通过独立的 Channel v0 基础地址管理。示例沿用 `zai-version: 2026-05-26` 与 `zai-beta: managed-agents-2026-09-22`，旧 Beta 值也可用。支持飞书、企业微信、钉钉和个人微信。接入步骤、能力矩阵与 FAQ 见[接入聊天渠道](channels.md)。以下接口的错误响应使用 Channel API 的独立合同，详见[创建 Channel](../../api-reference/channel/create.md)。

| 方法 | 接口 | 用途 |
| - | - | - |
| POST | [创建 Channel](../../api-reference/channel/create.md) | 将固定版本的 Agent 绑定到指定渠道；个人微信随后扫码，飞书也可选择 API 扫码绑定 |
| GET | [列出 Channel](../../api-reference/channel/list.md) | 分页混合返回当前账号的四类渠道 |
| GET | [获取 Channel](../../api-reference/channel/get.md) | 查看绑定/连接状态、配置与错误 |
| PATCH | [更新 Channel 配置](../../api-reference/channel/update.md) | 切换同一 Agent 的绑定版本、按需升级已有会话，或调整定时开关、群聊和卡片设置 |
| DELETE | [删除 Channel](../../api-reference/channel/delete.md) | 停止接入并清除凭据，保留 Session 和 Memory |
| POST | [创建渠道扫码会话](../../api-reference/channel/qr-create.md) | 为飞书或个人微信生成绑定二维码 |
| GET | [查询渠道扫码会话](../../api-reference/channel/qr-get.md) | 轮询扫码确认状态 |


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
