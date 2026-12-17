---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bigmodel.cn/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 如何切换模型

> [!TIP]
>
> 当前，GLM Coding Plan 已面向全量用户（Max & Pro & Lite）支持最新的 GLM-5.4 模型，可以在您常用的 Coding Agent 中切换使用。

GLM-5.4 支持 1M 上下文。通过 GLM Coding Plan 使用 GLM-5.4 时，为获得更好的编码效果，建议将客户端上下文窗口设置为 `512000` tokens。

需要在日常执行和复杂规划之间切换时，参阅 [GLM-5.3-Flash 与 GLM-5.4 搭配使用](learning-resources/flash-and-glm-5-4.md)。

## 开始前

本文是面向现有 GLM Coding Plan 用户的模型切换指南，并非新手入门教程。开始前，请确保您已完成以下准备：

1. 已订阅有效的 GLM Coding Plan，并拥有可用的智谱 API Key。
2. 已为您的工具配置正确的调用地址：
   * Claude Code / Goose（**Anthropic 兼容**）：[https://open.bigmodel.cn/api/anthropic](https://open.bigmodel.cn/api/anthropic)
   * Codex ：[https://open.bigmodel.cn/api/v1](https://open.bigmodel.cn/api/v1)
   * 其他 **OpenAI 兼容**工具：[https://open.bigmodel.cn/api/coding/paas/v4](https://open.bigmodel.cn/api/coding/paas/v4)
3. 已确认您的工具可以成功调用现有 GLM 模型（例如 glm-5.3-flash）。如果基础调用失败，请先完成问题排查。

## 在 Claude Code 中切换

### Step 1 更改默认配置

> [tab] macOS
>
> * 方法一：控制台使用 `vim ~/.claude/settings.json` 打开并编辑文件，编辑后 ESC 输入 `:wq` 保存。
> * 方法二：访达 → 前往文件夹 → 输入 `~/.claude/settings.json` 找到此配置文件编辑。

> [tab] Windows
>
> Claude Code 配置文件位于：
>
> `%USERPROFILE%\.claude\settings.json`
>
> 在 PowerShell 中创建或打开该文件：
>
> ```
> New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.claude"
> notepad "$env:USERPROFILE\.claude\settings.json"
> ```
>
> 您也可以将 `%USERPROFILE%\.claude` 粘贴到文件资源管理器的地址栏中，直接打开该文件夹。
>
> > [!NOTE]
> >
> > 如果您使用 Git Bash 或 WSL，`~/.claude` 可能会解析到不同的主目录。请确保您编辑的是当前启动的 Claude Code 安装所读取的同一个配置文件。

> [tab] Linux/WSL
>
> Claude Code 配置文件位于：
>
> `~/.claude/settings.json`
>
> 创建或打开该文件：
>
> ```
> mkdir -p ~/.claude
> ${EDITOR:-nano} ~/.claude/settings.json
> ```
>
> > [!NOTE]
> >
> > 如果您同时使用 WSL 和 Windows 原生环境下的 Claude Code，配置文件的位置可能不同。请确保您修改的是实际启动的 Claude Code 安装所使用的配置文件。

使用 GLM-5.4，需要在配置文件 `settings.json` 中，添加或替换如下环境变量参数：

```json theme={null}
  {
    "env": {
      "CLAUDE_CODE_AUTO_COMPACT_WINDOW": "512000",
      "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-5.4[1m]",
      "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5.4[1m]",
      "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.4[1m]",
      "ANTHROPIC_DEFAULT_FABLE_MODEL": "glm-5.4[1m]"
    }
  }
```

#### Claude Code 的上下文配置

套餐推荐将 `CLAUDE_CODE_AUTO_COMPACT_WINDOW` 设为 `512000`，让 Claude Code 在对话接近该窗口时自动压缩历史。

对于旧版 Claude Code，模型名加上 `[1m]` 才能启用 1M 长上下文。套餐仍推荐在接近 `512000` tokens 时自动压缩。

#### 如何切换 effort（思考强度）

在支持思考强度切换的 Claude Code 会话中，运行 `/effort` 选择档位。Claude Code 使用 `output_config.effort` 传递档位，GLM Coding Plan 按下表顺序确定 GLM-5.4 的实际思考档位。

| 优先级 | 是否开启思考（`thinking.type`） | 思考深度（`reasoning_effort`） | GLM-5.4 实际档位 |
| - | - | - | - |
| 1 | 关闭思考 | 任意 | `low` |
| 2 | 按开启处理 | `none`、`minimal`、`light`、`low` | `low` |
| 3 | 按开启处理 | `medium`、`high` | `high` |
| 4 | 按开启处理 | `xhigh`、`max`、`ultra` | `max` |
| 5 | 按开启处理 | 未传、为空或其他未知字符串 | `max` |

* **关闭思考**：`disabled`、`none`、`off` 或 `false`。即使同时指定更高的 effort，实际档位仍为 `low`。
* **按开启处理**：`true`、`enabled`、`adaptive`、未传、为空或其他未知字符串。

### Step 2 确认模型是否切换

启动一个新的命令行窗口，运行 `claude` 启动 Claude Code，在 Claude Code 中输入 `/status` 确认模型状态：

1. **Settings source** 显示您的 `~/.claude/settings.json`.

2. **Model** 显示 `glm-5.4[1m]` 或 `glm-5.4`。选择 `fable` 别名时也会使用 GLM-5.4。

## 在其他工具中切换

> [!WARNING]
>
> 目前只能用于可以自定义模型的 Coding Agent，若使用的 Agent 工具不能设置自定义模型，需要等待官方后续支持

### 以 Cline 为例

请按照以下配置填入相关信息：

* **API Provider**：选择 `OpenAI Compatible`
* **Base URL**：输入 `https://open.bigmodel.cn/api/coding/paas/v4`
* **API Key**：填入您的智谱 API Key
* **模型**：选择"使用自定义"，并输入模型名称（如：`glm-5.4` 或 `glm-5.3-flash` ）
* **其他配置**：
  * GLM-5.4 与 GLM-5.3-FLASH 均为多模态模型，支持勾选 **Support Images**
  * 设置 **Context Window Size**。GLM-5.4 推荐 `512000`，GLM-5.3-Flash 可设为 `1000000`。
  * 根据您的任务需求调整 `temperature` 等其它参数


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
