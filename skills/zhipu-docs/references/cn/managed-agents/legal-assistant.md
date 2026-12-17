---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 法律助理

法律助理可以协助法务审阅合同修订稿，找出哪些变化影响履约，把两版原句和待确认事项整理成可编辑的 Word 工作稿。审阅人据此回到原件核对，并把需要补材料的问题交给业务方。

例如，两版合同都写着「十个工作日内付款」，修订稿却增加了「验收通过」这个前提。本例从这两份合同出发，先交付差异表，再补交验收附件，更新原来无法判断的事项。

## 审阅架构：从两份合同到一份差异表

同一个法律 Agent 在会话沙箱中读取原版和修订稿，借助合同审阅技能对齐条款，再用文档工具写出 Word。正文比对直接以合同为据；如果还要判断某项外部规则是否适用，才调用已授权的检索服务，并在工作稿中单列外部出处。

![单个法律助理挂载专业技能，使用云沙箱处理合同，按需通过 Vault 调用检索 MCP，最终写入 DOCX。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/legal-assistant-architecture.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=4fa07fb037fa765f76c41cfe2378f0da)

![单个法律助理挂载专业技能，使用云沙箱处理合同，按需通过 Vault 调用检索 MCP，最终写入 DOCX。](https://mintcdn.com/zhipu-ef7018ed/5wxKntb6oyKYuKMc/resource/managed-agents/legal-assistant-architecture-mobile.svg?fit=max\&auto=format\&n=5wxKntb6oyKYuKMc\&q=85\&s=85ca8ca2812b6f9ba274425d4fb94468)

合同条款号可能随修订而变化。本例原版 §4.2 与修订版 §5.1 讨论同一笔付款，因此应放在差异表的同一行。稍后可以用这两个位置检查助理是否读对了材料。

## 搭建合同审阅助理，选择所需能力

先决定要复用完整模板，还是只搭本例所需的合同对照能力。两条路径都能交付 Word 差异表，准备工作不同。

**使用完整模板。** [打开法律助理模板](https://bigmodel.cn/managed-agents/quick-start?template=legal-assistant)，按向导安装模板依赖并创建 Agent。模板使用 `glm-5.3-flashx-legal`、推理强度 `max`，带有 17 项技能和 13 个外部服务。首次使用可新建模板环境；复用已有环境时，向导会逐项检查所需软件包及指定版本，并要求网络策略为 `unrestricted`。若提示缺包，可回到环境选择步骤新建模板环境。

选择或创建 Vault 后，在「配置法律助理凭据」表单填写当前项目的 BigModel API Key。向导保留已匹配的凭据，补齐模板所需的法律 MCP 与辅助审阅、视觉调用凭据。即使首次只比对文本，完整模板仍要经过这个步骤；本次需要调用的外部服务应先在 MCP 市场开通。

**从空白搭建。** 若首个任务只比较提供的合同，[创建 Agent](agent-setup.md)，选择法律模型，添加内置工具集 `agent_toolset_20260601`，在[已安装技能](skills.md)中选取合同审阅与 Word 技能，再保存版本。根据材料选择下表中的环境能力。仅处理文本和写入 DOCX 时可以先跑通第一行，以后再接扫描件或外部依据。

| 审阅任务 | Agent 使用的能力 | 环境和材料怎么准备 |
| - | - | - |
| 对照合同并出具差异表（本例） | 内置文件工具、`legal-v2-contract-review`、`legal-v2-docx` | 选择支持 Word 写入的云环境，模板包含 `python-docx`。两版输入用不同文件名，保留版本信息 |
| 读取 PDF 或扫描页 | `legal-v2-pdf-text-extractor`、PDF 提取和中文 OCR | 模板包含 `PyMuPDF`、`tesseract-ocr-chi-sim`。抽查一处金额、期限或否定词，核对原页和提取文字 |
| 查外部法律依据 | `yd-law` 检索法规，`yd-case` 检索案例 | 确认所用服务已开通、费用适用，在会话选择相应凭据库。给出法域、交易背景与核对日期 |

### 约定工作稿格式和本次审阅范围

在 Agent 定义中固定审阅的**方法和输出格式**，把每份合同的**材料和问题**放到会话。这样，同一个版本既能处理付款条款，也能换成保密或交付条款，而不会把上一份合同的交易背景带入下一次工作。

| 写在哪里 | 本例可直接采用的内容 | 为什么放这里 |
| - | - | - |
| 系统提示词 | 每条差异保留原版位置、修订版位置、两版原句、业务影响和待补材料。编号移动时先按条款主题对齐。外部依据单列 | 每份工作稿都应遵守同一证据格式 |
| 会话任务 | 对比本次上传的两版合同，只审付款与验收。第一版材料缺附件一，先做正文对照 | 文件版本、审阅范围、已收材料会随任务变化 |
| 云环境 | 纯文本输入配 Word 写入工具即可完成本例；扫描 PDF 再启用中文 OCR 相关依赖 | 先分别验证文件读取和工作稿写入，再处理低清扫描或检索失败 |

如果团队习惯按风险分级，可以给差异表加一列「需谁确认」，例如付款条件交业务负责人、引用的外部规则交专业审阅人。风险等级不能替代条款出处。没有原句或条款位置的一行，即使标为“高风险”，也很难回到原件核对。

## 第一轮：对照付款条件，下载差异表

先下载[原版节选](https://docs.bigmodel.cn/resource/managed-agents/contract-review-original.txt)和[修订版节选](https://docs.bigmodel.cn/resource/managed-agents/contract-review-revision.txt)。两份纯文本材料保留了原句，方便逐字核对。任选一种方式准备会话：

* **控制台**：选择已保存的法律助理版本和云环境；使用完整模板时选上已配置的 Vault。创建会话，在会话资源面板挂载这两个文件。
* **API**：先[上传两份文件](files.md)并记下各自的 ID，再在同一个创建会话请求中挂载。使用完整模板时记得引用向导配置好的 Vault。

> [accordion] 创建合同审阅会话的 API 示例
>
> 以下是 `POST /v1/sessions` 的请求体示例。将 Agent ID、版本、环境 ID 和两个文件 ID 替换为实际值。精简自建版本可直接挂载合同；完整模板还需加 `vault_ids`。为原版和修订版分别指定文件名，便于助理引用正确的材料。
>
> ```json theme={null}
> {
>   "agent": {"type": "agent", "id": "agent_example", "version": 1},
>   "environment_id": "env_example",
>   "title": "合同付款条件对照",
>   "resources": [
>     {"type": "file", "file_id": "file_original", "mount_path": "/contracts/original.txt"},
>     {"type": "file", "file_id": "file_revision", "mount_path": "/contracts/revision.txt"}
>   ]
> }
> ```

会话创建后，核对资源面板或创建响应中的挂载路径，再向同一会话发送任务：

> 请对照两版合同的付款条件和验收条款。逐项记录条款号、两版原文、对付款起算的影响和待确认问题。把可编辑的差异表保存为 /mnt/session/outputs/合同审阅稿.docx。

在会话资源面板下载 DOCX 并打开，检查以下一行。即使条款号发生移动，原版和修订版也应出现在同一项里。

| 原版 §4.2 | 修订版 §5.1 | 工作稿应说明的变化 |
| - | - | - |
| 甲方应在收到发票后十个工作日内付款。 | 甲方应在验收通过且收到发票后十个工作日内付款。 | 十个工作日未变，起算增加了「验收通过」这一条件。修订版 §6.1 把验收方式指向附件一，本轮材料里尚无附件。 |

如果会话只返回了文字，检查输出目录中是否实际写入 DOCX。如果差异表把这一条拆成“原 §4.2 已删除”和“新 §5.1 已增加”，要求按付款主题和相邻条款重新对齐，再回到两份原件核对。

## 第二轮：用验收附件更新原工作稿

下载[示例附件一](https://docs.bigmodel.cn/resource/managed-agents/contract-review-annex.txt)，在原会话的**资源面板**上传并挂载。使用 API 时先上传文件，把返回的 File ID 通过 `POST /v1/sessions/{session_id}/resources` 追加到原会话。再发一条消息：「请引用新收到的附件，逐项更新待确认问题，保留第一版并另存合同审阅稿-v2.docx。」附件规定验收单由项目负责人签署，签署时记录验收日期，因此第二版可以补齐“谁签、日期记在哪”，并引用附件版本。材料里依然没有实际签署日和收票日，付款到期日仍待确认。

如果业务还要求解释某项外部规则，在工作稿另列其来源、适用日期和引用位置。检索服务不可用时，交付已完成的合同对照，明确留下哪一项外部依据有待核实。最终由审阅人对照原件和外部来源确认业务结论。

## 验收交付：核对原文、附件和待确认项

[下载参考审阅稿（DOCX）](https://docs.bigmodel.cn/resource/managed-agents/contract-review-worked-example.docx)。这是按本例三份虚构材料整理的教学样稿，展示的是补件后的交付深度。实际生成的文档可以采用不同排版，核对重点是结论能否逐项追溯。

| 打开工作稿后检查 | 本例应看到什么 | 有问题时怎样返工 |
| - | - | - |
| 两版原文是否完整 | 原版只写收票；修订版同时写了验收通过和收票；两版均为十个工作日 | 指定两个条款位置，要求逐字摘录后再解释差异 |
| 附件改变了什么 | 附件明确谁签署、日期记在哪里，工作稿保留附件版本 | 把原先的待确认项与补件后的结论并列，逐项注明来源 |
| 日期有无依据 | 附件的版本日期是 2026-11-30，交易的实际签署日与收票日仍缺失 | 列出需要的验收单和收票记录，撤回缺乏材料支撑的具体到期日 |
| 文件能否继续编辑 | 下载的 DOCX 能打开，审阅人可以改写意见并保留原文对照 | 只有聊天摘要时，重新要求写入输出目录，并在资源列表确认文件名 |

换成真实扫描合同时，可先选一页有金额、期限和否定词的条款做抽查。要求助理同时给出页码与识别文字；在原页上对照“十”与“七”、“应”与“不应”等会改变义务的内容。若这一页仍有歧义，就在对应行标出原页供人工确认，再决定是否扩大审阅范围。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
