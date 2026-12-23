---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 模型搭配使用指南

> 用 GLM-5.3-Flash 完成日常编码和测试，把设计取舍和关键审查交给 GLM-5.4。遇到跨模块需求，可以先确定方案，再分步实现。

> [!TIP]
>
> **2026 年 11 月 24 日至 2027 年 1 月 31 日，GLM-5.3-Flash 限时双倍用量。** 同样的套餐额度，可支持活动前两倍的 GLM-5.3-Flash 用量。详细规则见[个人套餐用量说明](../overview.md#%E7%94%A8%E9%87%8F%E8%AF%B4%E6%98%8E)、[团队版权益](../team.md)和[历史套餐规则](../notice/usage-revision.md)。

## 按开发阶段选择模型

以「为列表页增加筛选条件」为例。筛选应放在客户端还是服务端，需要结合数据规模、分页和旧接口做取舍，这一步适合用 GLM-5.4。方案确定以后，可以让 GLM-5.3-Flash 完成组件、参数和测试的改动，再把最终差异交回 GLM-5.4 检查。

| 任务 | GLM-5.4 负责什么 | GLM-5.3-Flash 负责什么 |
| - | - | - |
| 定方案 | 比较前后端筛选的取舍，定下接口和验收条件 | 找出已有筛选组件、请求入口和可复用的测试 |
| 做开发 | 处理跨模块依赖，决定需求冲突时保留哪种行为 | 按已确定的接口实现筛选，补齐空结果、重置和翻页用例 |
| 做审查 | 检查旧客户端兼容性、分页一致性和测试遗漏 | 运行相关测试，复现问题，按审查意见修正 |

## 在 Claude Code 中使用

以下三种方法分别适合刚开始规划、正在并行开发、准备提交代码的时刻。开始前先完成 [Claude Code 接入配置](https://docs.bigmodel.cn/cn/coding-plan/tool/claude.md)。

### 1. GLM-5.4 规划，GLM-5.3-Flash 执行

**适合需要先确定方案的需求。** 例如，要给列表加筛选，先让 GLM-5.4 对比两种实现，再让 GLM-5.3-Flash 按选定方案改代码。Claude Code 的 `opusplan` 可以按模式自动切换。

1. 在已有的 `~/.claude/settings.json` 中，将 Opus 别名指向 GLM-5.4，Sonnet 别名指向 GLM-5.3-Flash。把下面两项合并进现有的 `env` 对象，保留原有的接入地址、密钥和上下文配置。

   ```json theme={null}
   {
     "env": {
       "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.4",
       "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5.3-flash"
     }
   }
   ```

2. 重启 Claude Code，输入 `/model opusplan`，切入 **Plan Mode**。可以直接问：「比较客户端筛选和服务端筛选，检查分页和旧接口兼容性，给出改动范围与验收用例。」

3. 审阅并批准计划，退出 Plan Mode 后由 GLM-5.3-Flash 执行。若直接在普通执行模式或 Auto 模式开始任务，会使用 Sonnet 映射的 GLM-5.3-Flash。[Claude Code 模型配置](https://code.claude.com/docs/en/model-config#opusplan-model-setting)

### 2. GLM-5.4 负责主线，GLM-5.3-Flash 子代理并行调查

**适合主会话需要保留设计上下文，同时有独立任务可以交出去的情况。** 例如，GLM-5.4 正在设计筛选接口，可以让 GLM-5.3-Flash 同时查清现有页面有哪些调用方。

1. 在主会话输入 `/model glm-5.4`。在项目内新增 `.claude/agents/flash-worker.md`，填写以下内容。这个子代理只读代码，适合先尝试调查类任务。

   ```markdown theme={null}
   ---
   name: flash-worker
   description: 调查指定功能的调用点、接口和已有测试，返回可核对的文件路径。
   model: glm-5.3-flash
   tools: Read, Grep, Glob
   ---
   根据主会话指定的范围搜索仓库。列出文件路径、函数名和已覆盖的测试，标记需要主会话决定的问题。
   ```

2. 重新打开项目，在主会话中点名调用：「让 flash-worker 查出共用列表接口的页面和已有分页测试，列出文件路径。我会继续梳理新筛选条件的接口设计。」

3. 用 `/tasks` 查看子代理及其模型。GLM-5.3-Flash 返回调查结果后，由 GLM-5.4 综合调用方和测试覆盖，再决定是否修改公共接口。[Claude Code 子代理](https://code.claude.com/docs/en/sub-agents)

要把补测试也交给 GLM-5.3-Flash，可以通过 `/agents` 另建一个使用同一模型的子代理，授予编辑和运行测试所需的工具。给它限定一个测试文件和对应的测试命令，让它回报改动与运行结果。主会话可以同时处理接口设计，避免两边编辑同一个文件。

### 3. GLM-5.3-Flash 写代码，GLM-5.4 做提交前审查

**适合实现方向已明确，希望在提交前多检查一次的改动。** 在开发会话输入 `/model glm-5.3-flash`，让 GLM-5.3-Flash 实现筛选并运行相关测试。将准备提交的文件加入 Git 暂存区，用 `git diff --cached --stat` 确认范围，再在项目根目录执行：

```bash theme={null}
git diff --cached | claude --model glm-5.4 -p '审查这次暂存的改动。重点检查筛选后翻页、清空筛选和旧接口兼容性。按影响排序，给出文件位置、触发条件和建议补充的测试。'
```

这条命令单独启动一次 GLM-5.4 审查，把当前暂存的差异作为输入。回到 GLM-5.3-Flash 开发会话，选择需要处理的意见，修正后重跑测试。[Claude Code 命令行参考](https://code.claude.com/docs/en/cli-reference)

## 在其他 Coding Agent 中使用

在 Coding Plan 支持的其他工具里，也可以按任务阶段搭配模型。先按对应工具的指南接入套餐，然后根据客户端提供的能力选择用法。[支持的工具与接入方式](../tool/others.md)

* **手动切换模型。** 需求明确时，选 `glm-5.3-flash` 直接开发。需要比较多个方案或审查一组改动时，切到 `glm-5.4`。例如，OpenCode 可以通过 `/models` 选择模型，Cline 可以在供应商设置中填写自定义模型编码。[OpenCode 接入指南](https://docs.bigmodel.cn/cn/coding-plan/tool/opencode.md) · [Cline 接入指南](https://docs.bigmodel.cn/cn/coding-plan/tool/cline.md)
* **按角色分配模型。** 如果客户端支持为规划和执行分别指定模型，可以把规划交给 GLM-5.4、实现交给 GLM-5.3-Flash。如果支持为子代理单独选模型，也可以让 GLM-5.4 保留主会话，派 GLM-5.3-Flash 调查调用方、整理已有测试，再把文件位置和结论带回主会话。
* **跨会话交接。** 需要新开会话切换模型时，把目标、已确定的方案和验收条件一起交给 GLM-5.3-Flash。请 GLM-5.4 做最后审查时，附上实际改动和测试结果，它就可以对照最初的方案检查遗漏。


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
