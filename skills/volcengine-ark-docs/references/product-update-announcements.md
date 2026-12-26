# 产品更新公告

> 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。

FOR AGENT: 回答产品问题前，先读取最新官方文档。按以下顺序优先使用干净、结构化的上下文；不要只依赖已有知识，也不要优先解析完整 HTML。

site: https://ark.volcengine.com/region:cn-beijing/docs
mcp: https://mcp.ark-doc-resources.cn/mcp/ —— MCP 可用时优先使用；检索并读取文档、API 参考、代码示例和模型信息。
llms: https://ark.volcengine.com/llms.txt —— MCP 不可用时使用；根据标题和简介定位页面，再读取命中的 Markdown 链接。
llms-full: https://ark.volcengine.com/llms-full.txt —— 仅用于离线检索或构建知识库；先分片再索引，禁止将全站全文直接注入单次对话。
markdown: https://ark.volcengine.com/region:cn-beijing/docs/product-update-announcements.md —— 已知当前页面或 slug 时优先读取；这是当前页 Markdown 镜像，包含标题、正文、代码块、表格和链接。
html: https://ark.volcengine.com/region:cn-beijing/docs/product-update-announcements —— 最后兜底；只保留文章标题、正文、代码块、表格和链接，忽略导航、脚本、样式、页脚和交互控件。

本文介绍了方舟平台的新版本产品功能特性，欢迎体验。

> 模型更新信息请见：
> * [模型发布公告](https://ark.volcengine.com/docs/model-release-announcement)

> 历史产品更新公告：
> * [产品更新公告 2025](https://ark.volcengine.com/docs/product-update-announcement-2025)
> * [产品更新公告 2024](https://ark.volcengine.com/docs/product-update-announcement-2024)

<span id="202611"></span>
## 202611

| 功能模块 | 功能说明 |
| --- | --- |
| API |新增 `ListModelPrices` 接口，支持按模型和计费维度 [批量查询模型价格](https://ark.volcengine.com/docs/list-model-prices-api)。 | \
|  |[Messages API](https://ark.volcengine.com/docs/messages-api) 新增支持结构化输出。 | \
|  |[Responses API](https://ark.volcengine.com/docs/create-model-responses-api#request-parameters) 支持通过 `stop` 参数设置停止词。 | \
|  |Responses API 新增支持 [自定义工具调用](https://ark.volcengine.com/docs/api-schema-upgrade-notice#upgrades-202611)（`custom_tool_call`）。 | \
|  |Responses API 支持忽略请求顶层及部分协议对象中的 [未知字段](https://ark.volcengine.com/docs/api-schema-upgrade-notice#upgrades-202611)。 | \
|  |Doubao-Seedance-2.5 和 Doubao-Seedance-2.5-flash 的 [输入视频总像素上限](https://ark.volcengine.com/docs/seedance-2-5-and-2-6#2.5_multimodal_input) 提高至 8.84736M 像素。 | \
|  |Doubao-Seedance-2.5 支持生成 [10 位 4K 视频](https://ark.volcengine.com/docs/create-video-generation-task-api)。 | \
|  |[Messages API](https://ark.volcengine.com/docs/api-schema-upgrade-notice#upgrades-202611) 忽略联网搜索工具中无法识别的 `type` 取值，不再因此返回错误。 |
| Agent Plan / Coding Plan |[Agent Plan 个人版](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview) 新增 `doubao-seedance-2.5-flash`（仅限 Large 及以上套餐）、`doubao-seedream-5.5` 和 `glm-5.4`。[Coding Plan 个人版](https://ark.volcengine.com/docs/coding-plan-personal-plan-overview) 新增 `glm-5.4`。 | \
|  |[Agent Plan 企业版](https://ark.volcengine.com/docs/agent-plan-enterprise-plan-overview) 现已全面开放。已完成企业认证且具备管理员权限的账号可购买该套餐。 | \
|  |Agent Plan 和 Coding Plan 个人版针对指定模型推出 [积分抵扣系数限时折扣](https://ark.volcengine.com/docs/agent-plan-personal-model-discount)。 |
| Managed Agents |支持通过 [Webhook](https://ark.volcengine.com/docs/receive-webhook-events) 订阅 Session、Agent 和 Environment 事件，并通过签名回调同步状态或触发后续任务。 | \
|  |[云沙箱](https://ark.volcengine.com/docs/configure-cloud-environment) 支持依赖预构建、自选 CPU 和内存规格，以及浏览器自动化。 | \
|  |Agent 支持按 `cron` 表达式 [定时运行](https://ark.volcengine.com/docs/schedule-agent-runs) 或手动触发。 | \
|  |[创建 Session](https://ark.volcengine.com/docs/start-session) 时，可在同一请求中提交初始消息、创建 Agent 和 Environment。 | \
|  |[Session 工作台](https://ark.volcengine.com/region:cn-beijing/managed-agents/sessions?projectName=default) 将对话与调试分区展示，支持通过文件树浏览文件和多模态产物，以及查看和切换多级子 Agent 调用链。 | \
|  |**快速开始** 升级为 [**案例广场**](https://ark.volcengine.com/region:cn-beijing/managed-agents/quickstart)，支持预览案例产物、对话快照和 Agent 配置。可通过复制现有案例或使用自然语言描述需求来创建 Agent。 | \
|  |有发布权限的企业管理员可通过方舟控制台将 Managed Agents 发布到 [豆包工作伙伴](https://ark.volcengine.com/docs/use-managed-agents-in-doubao-work)。 |
| 在线推理 |在线推理支持将 [推理日志](https://ark.volcengine.com/docs/log-collection) 投递至日志服务（TLS）。 | \
|  |[监控数据投递](https://ark.volcengine.com/docs/monitoring-data-delivery) 支持按项目指定 VMP 工作区。 |
| 模型精调 |[精调效果指标看板](https://ark.volcengine.com/region:cn-beijing/finetune) 支持按文件或验证集筛选和聚合指标，并支持保存多任务对比视图和管理实验。 | \
|  |[精调图表](https://ark.volcengine.com/region:cn-beijing/finetune) 性能提升，新增正则表达式筛选、曲线平滑、图表联动和自定义坐标轴。图表支持调整大小、全屏查看和导出。 |
| 体验中心 |体验中心新增 [Doubao-Seed-Audio-1.5](https://ark.volcengine.com/docs/seed-audio-1-5) 和 [GLM-5.4](https://ark.volcengine.com/region:cn-beijing/experience/gen_chat?model=glm-5-4-261123) 模型体验。 | \
|  |Doubao-Seedream-5.5 的 [输出图像总像素上限](https://ark.volcengine.com/docs/seedream-5-5#output-specifications) 提高至 8.2944M 像素。 | \
|  |[**体验中心**](https://ark.volcengine.com/region:cn-beijing/experience/gen_video?model=doubao-seedance-2-5-260628) 新增 Doubao-Seedance-2.5-flash 模型体验，并支持使用 Doubao-Seedance-2.5 生成 4K 视频。 |
| 版权中心 | [文学版权](https://ark.volcengine.com/region:cn-beijing/gallery/copyright?category=literary) 板块开放邀测，首批收录科幻世界、番茄小说的 20 部小说。试片资格申请、样片投稿和预约作家的操作流程，详情请参见 [使用文学版权创作视频](https://ark.volcengine.com/docs/create-videos-with-literary-copyright)。 |

<span id="202610"></span>
## 202610

|功能模块 |功能说明 |
|---|---|
|API |[Draft](https://ark.volcengine.com/docs/video-generation-tutorial#5acd28c8) 视频任务 ID 有效期调整为 14 天；超期后无法使用该 Draft 视频生成正式视频。 |
|Agent Plan / Coding Plan |[模型上线公告](https://ark.volcengine.com/docs/agent-plan-personal-model-release) 新增支持 Kimi K3.1 Pro、DeepSeek-V4.1-Flash-Economy 和 Doubao Seedream 5.0 Flash。 |
|Managed Agents |新增 [Seedance Managed Agent](https://ark.volcengine.com/docs/visual-creation-agent)，支持根据创意描述生成图片和视频，并通过 Session 监听任务状态、下载生成产物。 | \
| |支持 Webhook 主动通知，可按需订阅会话生命周期、Agent 和资源变更等关键事件。 | \
| |支持 [工具异步执行](https://ark.volcengine.com/docs/background-tool-tasks)。 | \
| |任务结束后支持 [归档 Session](https://ark.volcengine.com/docs/manage-session)，释放运行资源并保留配置和历史记录供查询。 | \
| |Session 接口支持返回 [用量信息](https://ark.volcengine.com/docs/manage-session)。 | \
| |支持 [配置会话上下文自动压缩](https://ark.volcengine.com/docs/context-compaction)。 |
|模型精调 |LoRA 训练任务不再开放 `lora_alpha` 超参，统一使用 `lora_scaling=1.0`；用户可通过调整学习率控制训练更新幅度，详见 [模型精调概述](https://ark.volcengine.com/docs/fine-tuning-overview)。 | \
| |增加 plugin 最低版本 SDK 限制：训练任务需使用 SDK `0.6.2` 或更高版本，默认配置下的 GRPO 需使用 SDK `0.7.3` 或更高版本，详见 [精调 SDK 使用指南](https://ark.volcengine.com/docs/fine-tuning-sdk)。 |
|用量统计 |支持按请求维度和异步任务查询用量，详见 [查询单请求用量](https://ark.volcengine.com/docs/get-inference-request-usage-api) 和 [查询异步任务用量](https://ark.volcengine.com/docs/get-inference-task-usage-api)。 | \
| |调用数据支持按模型、推理接入点和 API Key 维度拆分，并支持进一步查看用量明细，详见 [IAM API Key 最佳实践](https://ark.volcengine.com/docs/iam-api-key-best-practices)。 |
|工具 |[DeepSeek Harness 插件](https://ark.volcengine.com/docs/agent-plan-personal-deepseek-harness#configure-via-plugin) 支持通过方舟官方插件接入 Agent Plan、Coding Plan 或后付费模型。 | \
| |Chat API 支持 [联网搜索工具](https://ark.volcengine.com/docs/web-search)。 |
|体验中心 |新增 Kimi-K3.1-Pro、DeepSeek-V4.1-Flash 和 DeepSeek-V4.1-Flash-Economy 模型体验，可前往 [体验中心](https://ark.volcengine.com/region:cn-beijing/experience) 试用。 | \
| |[Gallery](https://ark.volcengine.com/region:cn-beijing/gallery) 上线版权中心，支持视觉版权和肖像版权模块；同时新增 AI 核验工具和 Seedance 影视合作计划。 |
|其他 |上线 [LTS 机制说明](https://ark.volcengine.com/docs/lts-mechanism)，为指定版本提供持续维护和稳定性保障，便于用户选择适合长期运行的版本。 |

<span id="202609"></span>
## 202609

|功能模块 |功能说明 |
|---|---|
|API |Responses API、Messages API 兼容 Web Search 能力，新增 [豆包搜索源](https://ark.volcengine.com/docs/web-search)。 | \
| |支持接入三方工具 Claude Code / Codex 使用 [Web Search](https://ark.volcengine.com/docs/web-search)。 | \
| |Responses API 兼容 [Apply Patch 工具](https://ark.volcengine.com/docs/apply-patch)。 | \
| |[API 兼容性能力升级](https://ark.volcengine.com/docs/api-schema-upgrade-notice)。 |
|Agent Plan / Coding Plan |新版控制台页面已更新上线，新增实践案例板块，支持查看语言模型的负载情况。 | \
| |[视觉模型](https://ark.volcengine.com/docs/agent-plan-personal-model-release) 新增支持 doubao-seedance-2.5、doubao-seedream-5-0-pro。 | \
| |[语言模型](https://ark.volcengine.com/docs/agent-plan-personal-model-release) 上线：deepseek-v4.1-flash、kimi-k2-8-preview、doubao-seed-2.1-pro、doubao-seed-2.1-lite。 | \
| |个人版 Medium 套餐支持专属 [Harness-Computer Use Agent](https://ark.volcengine.com/docs/agent-plan-personal-cua#what-is-cua)。 |
|Managed Agents |支持项目维度权限管理。 | \
| |支持 Dream 异步记忆整理：基于 1 个 MemoryStore 和多个 Session，产出 1 个新的 MemoryStore，自动完成去重、合并与洞察沉淀。 | \
| |Session 挂载 MemoryStore 时支持只读 / 读写两种模式，开启读写后，Agent 可通过沙箱工具在 Session 运行过程中沉淀记忆。 | \
| |Session 详情页新增文件资源系统，支持预览、上传文件资源，方便查看资源状态与挂载路径等信息。 | \
| |支持豆包工作与 [Managed Agents](https://ark.volcengine.com/docs/overview) 集成。 | \
| |支持通过 Open API 开通 Managed Agents 服务。 |
|模型推理 |新增 [在线推理（低优）](https://ark.volcengine.com/docs/online-inference-flex) 模式，支持通过请求参数 `service_tier=flex` 使用低优资源进行推理。Flex 拥有独立的 TPM 配额与更优惠的价格，适用于时延不敏感的场景；请求在服务端排队重试，可通过 `X-Ark-Max-Wait-Timeout-Ms` 设置服务端超时时间（最长 20 分钟）。 | \
| |新增模型级与接入点级 [用量上限](https://ark.volcengine.com/docs/activation-management)，支持按模型或接入点维度设置用量控制。达到上限后，平台将自动暂停对应模型服务或接入点服务。 |
|模型精调 |[精调效果指标](https://ark.volcengine.com/docs/fine-tuning-overview) 支持多任务对比，便于在同一视图中对比不同任务的训练指标曲线。 | \
| |语言模型精调支持在 [训练样本](https://ark.volcengine.com/docs/fine-tuning-dataset-format) 中传入音频和视频内容。 |
|ArkCLI |[ArkCLI](https://ark.volcengine.com/docs/ark-cli) 支持数据集注册管理能力。 |
|体验中心 |Responses API 支持解析外接 link reader，无需开通云服务，由平台支持联网和非 PDF 解析体验。 | \
| |[Doubao-Seedance-2.5](https://ark.volcengine.com/region:cn-beijing/experience/gen_video?model=doubao-seedance-2-5-260628) 支持样片生成模式。 |
|其他 |[版权真人库](https://ark.volcengine.com/region:cn-beijing/experience/gen_video?_vtm_=a106466.b106468.0_0.0_0.0.457_7694114874235258419&model=doubao-seedance-2-0-260128) 上线，支持使用艺人人脸创作短剧等视频，并可获取艺人授权函。 | \
| |[Gallery 功能](https://ark.volcengine.com/region:cn-beijing/gallery) 发布，支持查看 Seedance 优质影视作品及部分开源制作信息。 |

<span id="b8d4f21a"></span>
## 202608

|功能模块 |功能说明 |
|---|---|
|API |支持通过 Files API 下载 Managed Agents [session 产物](https://ark.volcengine.com/docs/search-files-api?lang=zh) 文件 | \
| |[错误码](https://ark.volcengine.com/docs/error-codes?lang=zh) 优化：Managed Agents 的错误按下发通道，区分 HTTP 阶段错误码、SSE 阶段错误码 | \
| |新增 [session 查询](https://ark.volcengine.com/docs/get-session-api?lang=zh) 接口返回子 agent 配置快照 | \
| |Chat / Responses API 支持 [reasoning_effort 参数兼容](https://ark.volcengine.com/docs/deep-thinking?lang=zh#fc5eac89)，超出当前模型或 API 支持范围的取值可按兼容逻辑处理 |
|Agent Plan / Coding Plan |新增 [跨服务授权能力](https://console.volcengine.com/ark/region:cn-beijing/subscription/agent-plan-enterprise) 并优化企业版用户组方案，新增预设角色、权限入口和分层用户组配置 | \
| |Agent / Coding Plan [创建](https://ark.volcengine.com/docs/create-personal-plan-api?lang=zh) 和 [续费](https://ark.volcengine.com/docs/renew-personal-plan-api?lang=zh) 接口新增 `AgreementAccepted` 字段 |
|Managed Agents |新增支持 [下载自定义 skill](https://console.volcengine.com/ark/region:cn-beijing/managed-agents/skills) | \
| |[Credentials 优化](https://console.volcengine.com/ark/region:cn-beijing/managed-agents/credentials-vault)：支持自定义 Header 鉴权、自定义 MCP 二次编辑 | \
| |Environments [新增可复用的 TOS 产物存储配置](https://ark.volcengine.com/docs/create-environment-api?lang=zh)，并支持 Session 级覆盖，让 Agent 产物默认可按环境统一落盘到指定 TOS 目录，同时保持特殊场景的灵活覆盖 | \
| |支持用户消息排队机制，让用户在 Agent 忙碌时也能连续发送消息而不再被拒绝，并在运行间隙自动消费排队消息以提升对话连续性和纠偏效率 | \
| |新增 [Quickstart 引导流程](https://console.volcengine.com/ark/region:cn-beijing/managed-agents/quickstart)，帮助新用户通过模板或自然语言在 3 分钟内完成 Agent 初始化、环境配置、试运行和 API 接入 | \
| |支持用户在 Managed Agents 中更方便地 [查看、配置和管理 Skill](https://console.volcengine.com/ark/region:cn-beijing/managed-agents/skills)，并可在搭建 Agent 时直接选择和编排可用 Skill | \
| |支持用户在 MA 中按需 [配置模型思考模式、推理强度、速度参数](https://console.volcengine.com/ark/region:cn-beijing/managed-agents/agents/create)，让 Agent 在搭建和运行时可更灵活地控制模型行为 |
|开通管理 |支持 [关闭 Managed Agents 服务](https://console.volcengine.com/ark/region:cn-beijing/openManagement?LLM=%7B%7D&advancedActiveKey=manageAgent) |
|体验中心 |支持 [Managed Agents](https://console.volcengine.com/ark/region:cn-beijing/experience/ma/agent-20260803131957-vhpgd) 体验 | \
| |[语音体验中心](https://console.volcengine.com/ark/region:cn-beijing/experience/voice?projectName=default) 升级至新版控制台，支持开通前免费额度体验等能力 |

<span id="c5b7e241"></span>
## 202607

|功能模块 |功能说明 |
|---|---|
|API |新增模型激活 API，包括 [批量开通基础模型](https://ark.volcengine.com/docs/activate-models-api?lang=zh)、[启用自动开通新模型](https://ark.volcengine.com/docs/enable-auto-model-activation-api?lang=zh)、[关闭自动开通新模型](https://ark.volcengine.com/docs/disable-auto-model-activation-api?lang=zh)、[查询模型开通详情](https://ark.volcengine.com/docs/get-model-activation-api?lang=zh)、[查询模型开通列表](https://ark.volcengine.com/docs/list-model-activations-api?lang=zh) | \
| |上线官方 [产物验证](https://ark.volcengine.com/docs/get-ark-official-result-api?lang=zh) 接口 |
|Agent Plan / Coding Plan |上线 [Doubao-Seed-2.1-turbo](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview) 模型 | \
| |上线 [Doubao-Seed-Evolving](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview) 模型 | \
| |Agent Plan Medium 及以上档位套餐上线 [Kimi K3](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview) 模型 | \
| |Agent Plan 上线 Harness 能力 [“Agent 进化”](https://ark.volcengine.com/docs/agent-plan-personal-evolve) |
|Managed Agent |新增 [Managed Agents](https://ark.volcengine.com/docs/build-triage-agent-with-continuous-session) 产品演示案例集 | \
| |支持 [Environment](https://ark.volcengine.com/docs/configure-cloud-environment) 配置自定义脚本 | \
| |新增 Agent thinking 与 message 流式输出能力 | \
| |支持 Session 创建时对 Agent、Environment 配置进行 override 覆盖 | \
| |支持 Credentials 通过环境变量 ENV 注入，包含托管凭证与换签场景 | \
| |支持 [自定义 skill](https://ark.volcengine.com/docs/skills) |
|模型推理 |新增 [Doubao-Seed-2-1-turbo](https://ark.volcengine.com/docs/online-inference-low-latency) 系列在线推理（低延迟）能力 |
|模型精调 |新增 [plugin 的 min/max replicas 配置](https://ark.volcengine.com/docs/fine-tuning-sdk)，用于保障实例常驻、降低 FaaS 冷启动风险的同时，约束扩容上限以确保资源使用可控 | \
| |更新 [FaaS 服务拉起](https://ark.volcengine.com/docs/fine-tuning-sdk) 时机，任务创建完成即拉起 FaaS 服务 | \
| |[Seed-2.0 系列](https://ark.volcengine.com/docs/fine-tuning-overview) 语言模型 SFT 支持音频、视频输入，拓展多模态内容理解场景 |
|体验中心 |新增 [Doubao-音频生成-1.0](https://ark.volcengine.com/region:cn-beijing/experience/voice?model=doubao-seed-audio-1-0) 体验，支持时间戳和多语种能力 | \
| |支持 [Doubao-Seed-Evolving](https://ark.volcengine.com/region:cn-beijing/model/detail?name=doubao-seed-evolving) 模型 1M 超长上下文，提升长程任务处理能力与 Token 使用效率 |
|版权商业化 |新增周星驰《功夫女足》[版权资源](https://ark.volcengine.com/region:cn-beijing/experience/gen_video?model=doubao-seedance-2-0-260128) |

<span id="4d86f2ab"></span>
## 202606

|功能模块 |功能说明 |
|---|---|
|API |新增 [Embedding API](https://ark.volcengine.com/docs/multimodal-vectorization-api) 通过 `multi_embedding` 开启 multi-vector 输出及压缩传输，并为视频输入开放可配置抽帧参数，以提升细粒度检索效果与长视频处理可控性 | \
| |新增 [Doubao-Seedance-2.0](https://ark.volcengine.com/region:cn-beijing/model/detail?Id=doubao-seedance-2-0) 支持 4K 分辨率 |
|Agent Plan / Coding Plan |新增 [Agent plan](https://ark.volcengine.com/docs/agent-plan-personal-get-started) 开通模型和 Harness 超额后付费 | \
| |新增 [创建个人版套餐](https://ark.volcengine.com/docs/create-personal-plan-api)、[续费个人版套餐](https://ark.volcengine.com/docs/renew-personal-plan-api)、[查询个人版套餐](https://ark.volcengine.com/docs/get-personal-plan-api)、[查询 Agent Plan 支持的模型列表](https://ark.volcengine.com/docs/list-ark-agent-plan-model-api)、[轮换个人版 API Key](https://ark.volcengine.com/docs/regenerate-personal-api-key-api)、[查询 Coding Plan 支持的模型列表](https://ark.volcengine.com/docs/list-ark-coding-plan-model-api) 等 API |
|体验中心 |支持 [Doubao-Seed-2.1 系列模型](https://ark.volcengine.com/region:cn-beijing/experience/gen_chat?model=doubao-seed-2-1-pro-260628) | \
| |全新 [Canvas 能力升级](https://ark.volcengine.com/region:cn-beijing/experience) | \
| |新增 [Doubao-音频生成-1.0](https://ark.volcengine.com/region:cn-beijing/experience/voice?model=doubao-seed-audio-1-0) |

<span id="d7c8e9f1"></span>
## 202605

|功能模块 |功能说明 |
|---|---|
|API |[Contents Generations API](https://ark.volcengine.com/docs/create-video-generation-task-api) 新增 priority 字段，支持请求级别设置同推理接入点下的任务优先级 | \
| |[Seedance-2.0](https://ark.volcengine.com/docs/create-video-generation-task-api) 系列模型输入图片格式新增支持 heic、heif 格式 |
|Agent Plan/Coding Plan |发布 Agent Plan API，支持通过 API [创建个人版套餐](https://ark.volcengine.com/docs/create-personal-plan-api)，[获取套餐 AFP 额度](https://ark.volcengine.com/docs/get-afp-usage-api)，[获取套餐用量详情](https://ark.volcengine.com/docs/get-usage-details-api) | \
| |全新上线 [Agent Plan](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview)，支持全模态模型及专属 Harness，并采用精细化积分计费模式 | \
| |支持 [DeepSeek-V4](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview#supported-models-harness) 系列模型 | \
| |新增专属 [权益](https://ark.volcengine.com/docs/agent-plan-personal-arkclaw)：购买 Agent Plan Medium 及以上套餐赠送 Arkclaw 轻量版 | \
| |支持 [Responses API](https://ark.volcengine.com/docs/agent-plan-personal-codex) | \
| |支持接入最新版 [Codex CLI](https://ark.volcengine.com/docs/agent-plan-personal-codex) |
|模型部署 |在线推理新增 [低延迟模式](https://ark.volcengine.com/docs/online-inference-low-latency)，支持 Doubao-Seed-2.0 系列模型 |
|用量统计 |新增用量明细 [查询](https://ark.volcengine.com/docs/get-record-export-task-api?lang=zh) 与 [导出](https://ark.volcengine.com/docs/create-record-export-task-api?lang=zh) 能力 |
|体验中心 |支持 [vaka 知识助手](https://docs.volcengine.com/docs/85296/2484446?lang=zh) | \
| |[Doubao-Seed3D-2.0](https://ark.volcengine.com/docs/3d-generation) 模型新增 obj/usd/usdz 格式 | \
| |新增 [音频理解](https://ark.volcengine.com/docs/audio-understanding) 功能，支持 Doubao-Seed-2.0-lite、Doubao-Seed-2.0-mini 模型 | \
| |[Doubao-Seedream-5.0-lite](https://ark.volcengine.com/docs/image-generation-tutorial#9278b81b) 支持 4K 分辨率 |

<span id="0b6b94a5"></span>
## 202604

|功能模块 |功能说明 |文档/链接 |
|---|---|---|
|API  |Chat API 按 token 付费支持低延迟模式，支持模型为 Doubao-Seed-2.0-pro、Doubao-Seed-2.0-lite |[Chat Completions](https://ark.volcengine.com/docs/chat-api) | \
| |Image Generation API 输入图大小限制从10MB 扩大到 **30MB** |[图片生成](https://ark.volcengine.com/docs/image-generation-api) |
|Agent Plan |Agent Plan 支持 Doubao-Seedream-5.0 & Doubao-Seedance-2.0 |[套餐概览](https://ark.volcengine.com/docs/agent-plan-personal-plan-overview#plan-details) | \
| | | |
|模型推理 |自定义推理接入点详情页可查看 thinking 参数默认值并支持修改，当 API 调用显式传入 thinking.type、reasoning_effort 中任意一个时，以 API 请求传入值为准 |[在线推理](https://ark.volcengine.com/region:cn-beijing/endpoint) | \
| |切换模型版本时，切换前后保持默认思考模式配置 | | \
| |Doubao-Seedance-2.0 支持使用本账号下近 30 天内由 Doubao-Seedance-2.0 及 Doubao-Seedance-2.0-fast 生成的含人脸视频、Doubao-Seedance-2.0 及 Doubao-Seedance-2.0-fast 生成的含人脸视频对应的尾帧图片、Doubao-Seedream-5.0-lite 文生图得到的含人脸图片模型的含人脸原始产物，作为输入素材，再次调用 Doubao-Seedance-2.0 系列模型进行二次创作 | |
|模型精调 |支持通过 **runtime.max_concurrency** 参数设置 plugin 函数实例最大请求并发数 |[模型精调](https://ark.volcengine.com/region:cn-beijing/finetune) | \
| | | |
|开通管理 |新增开通模型低延迟模式按钮，使用低延迟模式需先在开通管理中开通低延迟模式 |[开通管理](https://ark.volcengine.com/region:cn-beijing/openManagement) | \
| | | |
|API Key 管理 |支持按照 API Key 维度查看分账账单 |[用量统计](https://ark.volcengine.com/docs/usage-statistics) | \
| | | |
|Token 计算器 |支持 Doubao-Seedance-2.0、Doubao-Seedance-2.0-fast |[token 计算器](https://ark.volcengine.com/region:cn-beijing/tokenCalculator) | \
| | | |
|体验中心 |Doubao-Seedance-2.0 模型支持 1080p |[体验中心](https://ark.volcengine.com/region:cn-beijing/experience) | \
| |支持 Doubao-Seed3D-2.0 模型 | |

<span id="064c2aae"></span>
## 202603

|功能模块 |功能说明 |文档/链接 |
|---|---|---|
|API  |Responses API Prefill 模式支持上下文缓存 |[Prefill 模式](https://ark.volcengine.com/docs/responses-api-text-generation#c0a46722) | \
| | | |
|Coding Plan |doubao-embedding-vision-251215 模型支持 coding plan |[记忆增强-Embedding 模型](https://ark.volcengine.com/docs/coding-plan-personal-embedding-memory) | \
| | | |
|模型推理 |切换模型支持配置消息通知服务（SNS）获取切换进度 |[在线推理](https://ark.volcengine.com/region:cn-beijing/endpoint) | \
| | | |
|模型精调 |支持在训练任务详情页前往全栈可观测平台配置训练任务状态通知 |[模型精调](https://ark.volcengine.com/region:cn-beijing/finetune) | \
| |plugin 支持 python 3.11/3.12 | | \
| |增加预估 step 展示，并对异常 step 状态进行提醒 | |

<span id="6c9038bc"></span>
## 202602

|功能模块 |功能说明 |文档/链接 |
|---|---|---|
|API |Doubao-Seed-2.0-pro/Lite/Mini 模型错误码变更：当用户请求平台过快时，Error Code 将从`ServerOverloaded`，变更为 `RequestBurstTooFast`。后续模型也将遵从此规则 |[API](https://ark.volcengine.com/docs/api-key) | \
| |Doubao-Seed-2.0-pro/Lite/Mini 模型图像/视频理解升级 | | \
| |视觉模型增加安全审核错误码 | |
|模型推理 |视频生成模型支持通过 VMP 配置监控告警 |[模型推理](https://ark.volcengine.com/docs/manage-inference-endpoints#eacd8456) | \
| | | |
|体验中心 |支持 Doubao-Seedance-2.0、Doubao-Seedream-5.0 体验 |[体验中心](https://ark.volcengine.com/region:cn-beijing/experience) | \
| |Doubao-Seed-2.0-pro/Lite/Mini 模型支持长视频理解和视觉定位 | |
|应用实验室 |长视频理解应用升级到 Doubao-Seed-2.0 |[应用实验室](https://ark.volcengine.com/region:cn-beijing/application) | \
| | | |

<span id="9f3ea334"></span>
## 202601

|功能模块 |功能说明 |文档/链接 |
|---|---|---|
|API |Doubao-Seedance-1.5-pro 模型支持1080p |[Video Generation API](https://ark.volcengine.com/docs/create-video-generation-task-api) | \
| |Doubao-Seedance-1.5-pro 模型支持 Draft 样片模式 | |
|Coding Plan |Coding Plan 升级支持 auto 模式、支持多模型 |[Coding Plan](https://ark.volcengine.com/docs/coding-plan-personal-plan-overview) | \
| | | |
|体验中心 |语音模型-实时语音模型 Doubao-Realtime-O 版本支持辩论模式，唱歌能力 |[体验中心](https://ark.volcengine.com/region:cn-beijing/experience) | \
| |Seedream-4.0 故事书支持下载 | |
