---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 快速开始

> 从创建 API Key 到完成第一次 Kimi API 调用。

你可以通过 Kimi API 调用 Kimi K3.1 Pro 等模型。调用时，可以选择 [Chat Completions API](api/chat.md)、[Responses API](api/responses.md) 或 [Messages API](api/messages.md)。创建 API Key、选择模型并配置 `base_url` 后，即可直接通过 HTTP 发送请求，或使用 OpenAI SDK、Anthropic SDK 发起调用。

> [!NOTE]
>
> [Kimi K3.1 Pro](guide/kimi-k3-1-pro-quickstart.md) 普速版和高速版已发布！作为 Kimi 迄今为止能力最强的旗舰模型，K3.1 Pro 支持 1M token 上下文与原生视觉理解，在代码、3D 创作、金融研究与建模等方面的能力得到显著提升，适合 [Kimi Code](guide/kimi-code-cli.md)、[Codex](guide/codex-kimi.md)、[Claude Code](guide/claude-code-kimi.md) 等编程 Agent 以及知识工作与深度推理场景。加入 [Kimi 开发者交流群](api/join-the-community.md)，let’s build with Kimi!

## 开始使用

**1. 获取 API Key**

访问 [Kimi API 开放平台](https://platform.kimi.com/) ，登录后进入 [API Keys](https://platform.kimi.com/console/api-keys) 页面创建并复制 API Key。

请妥善保管你的 API Key，不要泄露给他人，也不要直接硬编码在代码中。建议使用环境变量保存：

```bash theme={null}
export MOONSHOT_API_KEY="你的_KIMI_API_KEY"
```

> [card] [Kimi API 开放平台](https://platform.kimi.com/)
>
> 登录开放平台，进入控制台、开发工作台和用户中心。

> [card] [API Keys](https://platform.kimi.com/console/api-keys)
>
> 创建、复制和管理用于 API 调用的密钥。

**2. 选择模型**

作为快速开始入口，建议优先从 Kimi K3.1 Pro 开始；追求更高输出速度时可选择 Kimi K3.1 Pro 高速版。

> [card] [Kimi K3.1 Pro](guide/kimi-k3-1-pro-quickstart.md)
>
> `kimi-k3.1-pro` 是全新 K3.1 系列的首个旗舰模型——3 万亿级参数、1M token 上下文，代码、3D 创作、金融研究与建模能力显著提升。

> [card] [Kimi K3.1 Pro 高速版](guide/kimi-k3-1-pro-quickstart.md)
>
> `kimi-k3.1-pro-highspeed` 是 Kimi K3.1 Pro 的高速版，能力相同、约为 2～3 倍速度，适合对输出速度要求更高的场景。

**3. 选择调用方式**

Kimi API 兼容 OpenAI 与 Anthropic API 格式，你可以根据项目技术栈选择最合适的接入方式。

> [card] [Chat Completions API](api/chat.md)
>
> OpenAI 兼容格式，支持 OpenAI SDK 与任意语言 HTTP 接入。

> [card] [Responses API](api/responses.md)
>
> OpenAI 兼容格式，生成文本/JSON 输出或调用函数工具。

> [card] [Messages API](api/messages.md)
>
> Anthropic 兼容格式，适合 Anthropic SDK、Claude Code 等工具接入。

> [card] [开发工作台](https://platform.kimi.com/console/projects/playground)
>
> 无需写代码，快速测试提示词、模型效果和业务样例。

**4. 发起第一次调用**

请将第 1 步创建的 API Key 设置为 `MOONSHOT_API_KEY` 环境变量，示例会通过该变量读取密钥。

运行示例前，请准备：

1. Python 3.9 及以上版本，或 Node.js 18 及以上版本。
2. OpenAI SDK 1.0.0 及以上版本。Kimi API 兼容 OpenAI API 格式，你可以直接使用 Python 或 Node.js OpenAI SDK 进行调用。
   ```text theme={null}
   pip install --upgrade 'openai>=1.0' # Python
   npm install openai@latest # Node.js
   ```

> [tab] python
>
> ```python theme={null}
> import os
> from openai import OpenAI
>
> client = OpenAI(
>     api_key=os.environ["MOONSHOT_API_KEY"],
>     base_url="https://api.moonshot.cn/v1",
> )
>
> completion = client.chat.completions.create(
>     model="kimi-k3.1-pro",
>     messages=[
>         {"role": "system", "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。"},
>         {"role": "user", "content": "你好，我叫李雷，1+1等于多少？"}
>     ]
> )
>
> print(completion.choices[0].message.content)
> ```

> [tab] curl
>
> ```bash theme={null}
> curl https://api.moonshot.cn/v1/chat/completions \
>     -H "Content-Type: application/json" \
>     -H "Authorization: Bearer $MOONSHOT_API_KEY" \
>     -d '{
>         "model": "kimi-k3.1-pro",
>         "messages": [
>             {"role": "system", "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。"},
>             {"role": "user", "content": "你好，我叫李雷，1+1等于多少？"}
>         ]
>    }'
> ```

> [tab] node.js
>
> ```js theme={null}
> const OpenAI = require("openai");
>
> const client = new OpenAI({
>   apiKey: process.env.MOONSHOT_API_KEY,
>   baseURL: "https://api.moonshot.cn/v1",
> });
>
> async function main() {
>   const completion = await client.chat.completions.create({
>     model: "kimi-k3.1-pro",
>     messages: [
>       {"role": "system", "content": "你是 Kimi，由 Moonshot AI 提供的人工智能助手，你更擅长中文和英文的对话。你会为用户提供安全，有帮助，准确的回答。同时，你会拒绝一切涉及恐怖主义，种族歧视，黄色暴力等问题的回答。Moonshot AI 为专有名词，不可翻译成其他语言。"},
>       {"role": "user", "content": "你好，我叫李雷，1+1等于多少？"}
>     ]
>   });
>
>   console.log(completion.choices[0].message.content);
> }
>
> main();
> ```

如果成功运行上述代码，且没有任何报错，你将看到类似如下的内容输出：

```text theme={null}
你好，李雷！1+1 等于 2。这是一个基本的数学加法问题。如果你有其他问题或需要帮助，请随时告诉我。
```

*注：由于 Kimi 大模型的不确定性，实际的回复内容可能并不与上述内容完全一致。*

## 模型参数补充说明

本页示例默认使用最新模型 `kimi-k3.1-pro`。K3.1 Pro 使用请求顶层 `reasoning_effort` 配置推理强度（支持 `"low"` / `"high"` / `"max"`，默认 `"max"`）。换用 `kimi-k3.1-pro-highspeed` 等其他模型时，需要替换 `model` 字段，并根据模型支持情况调整参数配置，详见[模型参数参考](api/models-overview.md)。

## 探索更多功能

> [card] [流式输出](guide/utilize-the-streaming-output-feature-of-kimi-api.md)
>
> 启用 `stream`，让回复边生成边返回，适合聊天、代码生成和长文本输出场景。

> [card] [多轮对话](guide/engage-in-multi-turn-conversations-using-kimi-api.md)
>
> 通过维护 `messages` 列表实现上下文记忆，让模型记住对话历史。

> [card] [多模态输入](guide/use-kimi-vision-model.md)
>
> Kimi K3.1 Pro 和 Kimi K3 均支持文本、图片与视频输入。

> [card] [工具调用](guide/use-kimi-api-to-complete-tool-calls.md)
>
> 让模型调用外部函数或 API，实现 Agent 任务、联网搜索和复杂工作流。

> [card] [JSON Mode](guide/use-json-mode-feature-of-kimi-api.md)
>
> 强制模型输出合法 JSON，方便结构化数据提取和下游系统对接。

> [card] [思考模型](guide/use-thinking-models.md)
>
> 使用思考能力处理复杂推理、多步工具调用和 Agent 任务。

## 相关资源

> [card] [Kimi K3.1 Pro 模型](guide/kimi-k3-1-pro-quickstart.md)
>
> 查看 Kimi K3.1 Pro 的模型能力、调用示例和最佳实践。

> [card] [Kimi K3.1 Pro Highspeed](pricing/chat.md)
>
> 查看 Kimi K3.1 Pro Highspeed 的模型定价。

> [card] [加入 Kimi 开发者反馈群](api/join-the-community.md)
>
> 提供建议、问题反馈、分享案例: Let's Build with Kimi !

> [card] [模型列表](models.md)
>
> 查看当前可用模型名称和模型说明。
