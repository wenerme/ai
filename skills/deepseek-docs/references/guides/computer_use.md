# 自动电脑操作

“自动电脑操作”（Computer Use）让模型能够按照你的指令，在桌面应用中完成任务。

模型会根据应用窗口中显示的内容，判断在哪里点击、输入什么文字或何时滚动页面。客户端在你的电脑上执行这些操作，并将结果返回给模型，以便模型决定下一步操作。

## 支持的模型

**DeepSeek-V4.1-Flash-1214** 及后续版本模型支持自动电脑操作。旧版模型（包括 DeepSeek-V4.1-Flash-1017 和 DeepSeek-V4-Pro）未针对自动电脑操作任务进行专门训练，不建议使用。

- **DeepSeek 开放平台**：请继续使用 `deepseek-flash` 作为模型 ID。
- **第三方平台**：请确认所用的模型是 DeepSeek-V4.1-Flash-1214 或更新版本。

<a id="computer-use-in-deepseek-harness"></a>

## 在 DeepSeek Harness 中使用自动电脑操作

DeepSeek Harness（DSH）内置了自动电脑操作功能。

<a id="enable-computer-use"></a>

### 设置自动电脑操作

**Windows**

从 DSH 0.3.0-rc.3 起，自动电脑操作默认开启。你可以在侧栏打开**插件**，在**内置插件配置**下开启或关闭**自动电脑操作**。

![在内置插件配置中开启或关闭自动电脑操作](https://api-docs.deepseek.com/zh-cn/img/computer_use/enable_cn_rc3.png)

**macOS**

从 DSH 0.3.0-rc.3 起，自动电脑操作默认开启。你可以在侧栏打开**插件**，在**内置插件配置**下开启或关闭**自动电脑操作**。macOS 用户还需额外授予**辅助功能**和**屏幕录制**两项系统权限。

![在内置插件配置中开启或关闭自动电脑操作](https://api-docs.deepseek.com/zh-cn/img/computer_use/enable_cn_rc3.png)

打开**自动电脑操作**插件详情页，为这两项权限分别点击**申请权限**，并在系统设置中开启对应辅助程序的访问权限（如果列表中没有该辅助程序，请先将它拖入列表）。返回插件详情页，确认两项权限均显示**已允许**。

![申请两项权限，在系统设置中允许 DSH Computer Use 访问，然后返回插件详情页确认授权状态](https://api-docs.deepseek.com/zh-cn/img/computer_use/mac_permissions_cn.png)

### 让智能体执行任务

在对话中直接告诉智能体你想完成的任务。当 DSH 请求访问应用时，核对应用名称，点击**允许**即可继续。**智能体只能操作你已授权的应用。**

![DSH 请求访问“日历”，你可以选择是否记住本次授权](https://api-docs.deepseek.com/zh-cn/img/computer_use/app_approval_cn.png)

### 使用建议

授权前，请确认应用支持自动化操作，且其使用条款允许你以自动化方式执行该任务。

建议使用 **PTC 模式**。如果任务对操作时机要求精确，或需要快速连续输入，请在设置中关闭动画。

智能体会尽量在后台模拟按键和鼠标点击，减少对你的干扰。有些应用需要切换到前台才能操作，有些则需要智能体直接控制鼠标和键盘。如果你需要使用的应用确实要求这项权限，可以在**自动电脑操作**插件设置中开启**允许请求使用系统鼠标和键盘**，之后智能体会在需要时向你请求授权。

### 使用限制

- 自动电脑操作支持 macOS 14 及以上版本和 Windows 11 x64，不支持 WSL。
- macOS 和 Windows 上的部分系统应用不支持自动电脑操作。
- 在 Windows 上，锁屏状态或用户账户控制（UAC）提示可能会阻止智能体操作。请先解锁电脑或处理提示，再继续执行任务。

如果你是从源码自行构建 DSH，请参考 DeepSeek Harness 文档配置[辅助程序签名](https://deepseek-harness.github.io/deepseek-harness/guide/computer-use#building-from-source-permissions-and-security)，避免 macOS 反复要求授权或 Windows 阻止辅助程序运行。

<a id="other-computer-use-apps"></a>

## 其他自动电脑操作应用

**DeepSeek-V4.1-Flash-1214** 可直接用于其他内置自动电脑操作功能的应用，如 Codex、Cua Driver（[trycua](https://cua.ai/cua-driver)）等。这类应用可自行执行电脑操作，无需安装 DeepSeek Harness，只需在应用中配置使用新版 `deepseek-flash` 模型即可。

### 示例：在 Codex 中使用

1. 参照 [Codex 配置指南](../quick_start/agent_integrations/codex.md)，将 DeepSeek 模型接入 Codex。如果此前用旧版一键配置脚本配置过，请重新运行最新版脚本并选择第 1 项刷新 `models.json`，该操作会启用自动电脑操作。重启 Codex 后，选择 `deepseek-flash` 模型。
2. 在 Codex 输入框中输入 `@computer`，按回车键选中 **Computer**，然后输入任务描述并发送。

![在 Codex 中选中 Computer，输入指令让它打开日历并查看明天的日程](https://api-docs.deepseek.com/zh-cn/img/computer_use/codex_cn.png)

## 通过 MCP 为其他应用接入自动电脑操作

对于 Claude Code、Cursor 等不具备自动电脑操作能力的应用，可以借助 MCP 来获得这项能力。DSH 也内置了自动电脑操作 MCP 服务器：客户端通过 `stdio` 与服务器通信，模型发起工具调用后，由 DSH 在本机执行操作。

如果你使用的是 [DeepSeek Harness](#computer-use-in-deepseek-harness) 或[其他内置自动电脑操作功能的应用](#other-computer-use-apps)，可以跳过本节。

### 安装 `dsh` 命令

1. 下载并安装最新版 [DeepSeek Harness 桌面端](https://www.deepseek.com/harness/)。

2. 打开桌面端，在 macOS 的 **DeepSeek Harness** 菜单或 Windows 的**应用**菜单中选择**管理 dsh 命令…**。点击**安装**，如需管理员认证，请按提示完成。

   ![macOS 的“DeepSeek Harness”菜单和 Windows 的“应用”菜单中的“管理 dsh 命令”](https://api-docs.deepseek.com/zh-cn/img/computer_use/install_dsh_cn.png)

3. 打开新的终端窗口，检查安装结果。
   - **macOS**：运行 `which dsh`，记下输出的绝对路径（通常为 `/usr/local/bin/dsh`）。
   - **Windows**：运行 `dsh --version`，确认能看到版本号。

### 授予系统权限

请参考上文[设置自动电脑操作](#enable-computer-use)中的说明完成系统权限授权；若此前已在 DeepSeek Harness 中授权，无需重复操作。

### 接入 MCP 客户端

`DSH_CUA_CONSENT` 默认为 `elicit`。模型请求访问应用时，客户端会询问你是否允许。

无人值守运行（如 `claude -p`）时，可将 `DSH_CUA_CONSENT` 设为 `allow`。请注意，这会自动批准本次连接中的**所有应用访问请求**。

#### Claude Code

**Windows**

在命令提示符（`cmd.exe`）中运行以下命令：

```bat
claude mcp add-json dsh_cua "{\"type\":\"stdio\",\"command\":\"cmd\",\"args\":[\"/c\",\"dsh\",\"--profile\",\"cua-mcp\"],\"env\":{\"DSH_CUA_CONSENT\":\"elicit\"},\"timeout\":600000,\"alwaysLoad\":true}"
```

**macOS**

将 `/absolute/path/to/dsh` 替换为上文 `which dsh` 输出的路径，然后运行以下命令：

```sh
claude mcp add-json dsh_cua '{"type":"stdio","command":"/absolute/path/to/dsh","args":["--profile","cua-mcp"],"env":{"DSH_CUA_CONSENT":"elicit"},"timeout":600000,"alwaysLoad":true}'
```

默认情况下，配置仅对你本人在当前项目中生效。如需在所有项目中使用，请在 `add-json` 后加上 `--scope user`。

运行 `claude mcp list`，确认 `dsh_cua` 的状态为 `✔ Connected`。

#### 其他 MCP 客户端

对于 Cursor、VS Code 等支持 MCP 的客户端，请将下面的 `dsh_cua` 条目添加到对应的配置文件中。如使用 [VS Code 的 `.vscode/mcp.json`](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)，请将顶层键 `mcpServers` 改为 `servers`。

**Windows**

```json
{
  "mcpServers": {
    "dsh_cua": {
      "type": "stdio",
      "command": "cmd",
      "args": ["/c", "dsh", "--profile", "cua-mcp"],
      "env": { "DSH_CUA_CONSENT": "elicit" }
    }
  }
}
```

**macOS**

将 `/absolute/path/to/dsh` 替换为上文 `which dsh` 输出的路径：

```json
{
  "mcpServers": {
    "dsh_cua": {
      "type": "stdio",
      "command": "/absolute/path/to/dsh",
      "args": ["--profile", "cua-mcp"],
      "env": { "DSH_CUA_CONSENT": "elicit" }
    }
  }
}
```
