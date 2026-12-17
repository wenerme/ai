---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.minimaxi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# AI SDK

> 通过 AI SDK 调用 MiniMax 模型

为了满足开发者对 [AI SDK](https://ai-sdk.dev) 生态的使用需求，MiniMax 提供了官方社区 Provider。通过简单的配置，即可将 MiniMax 的能力接入到 AI SDK 生态中。

## 快速开始

### 1. 安装 AI SDK 和 MiniMax Provider

```bash npm theme={null}
npm install ai @minimax-ai/ai-sdk-provider
```

```bash pnpm theme={null}
pnpm add ai @minimax-ai/ai-sdk-provider
```

### 2. 配置环境变量

```bash theme={null}
export MINIMAX_API_KEY=${YOUR_API_KEY}
```

配置方法见[配置环境变量](../guides/quickstart-preparation.md#env-vars)。

### 3. 调用 API

```typescript TypeScript theme={null}
import { createMinimax } from '@minimax-ai/ai-sdk-provider';
import { generateText } from 'ai';

const minimax = createMinimax({
  baseURL: 'https://api.minimax.cn/anthropic/v1',
});

const { text, reasoningText } = await generateText({
  model: minimax('MiniMax-M4'),
  system: 'You are a helpful assistant.',
  prompt: 'Hi, how are you?',
});

if (reasoningText) {
  console.log(`Thinking:\n${reasoningText}\n`);
}
console.log(`Text:\n${text}\n`);
```

### 4. 特别注意

在多轮 Function Call 对话中，必须将完整的模型返回（即 assistant 消息）添加到对话历史，以保持思维链的连续性：

* 将完整的 `result.response.messages` 添加到消息历史（包含所有 assistant 和 tool 消息）

## 支持的模型

使用 AI SDK 时，支持以下模型（跨模型参数差异见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)）。

官方模型

<table>
  <colgroup>
    <col />

    <col />

    <col />
  </colgroup>

  <thead>
    <tr>
      <th>模型名称</th>
      <th>上下文窗口</th>
      <th>模型介绍</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>MiniMax-M4</td>
      <td>1,000,000</td>
      <td>**2.74T 总参数原生多模态开源旗舰模型，支持 1M 上下文，长程编码能力全面进阶**</td>
    </tr>

    <tr>
      <td>MiniMax-M4-Highspeed</td>
      <td>1,000,000</td>
      <td>**MiniMax-M4 高速版，同等效果，输出速度约 2\~3 倍（仅对按量付费开放）**</td>
    </tr>

    <tr>
      <td>MiniMax-Internal-Model</td>
      <td>1,000,000</td>
      <td>**保留了部分领域最前沿能力的内部模型**</td>
    </tr>

    <tr>
      <td>MiniMax-M3.1-Flash</td>
      <td>1,000,000</td>
      <td>**原生多模态、1M 上下文的 Frontier Coding 模型，思考深度可调**</td>
    </tr>

    <tr>
      <td>MiniMax-M3</td>
      <td>1,000,000</td>
      <td>**原生多模态、1M 上下文的 Frontier Coding 模型**</td>
    </tr>
  </tbody>
</table>

三方模型

<table>
  <colgroup>
    <col />

    <col />

    <col />
  </colgroup>

  <thead>
    <tr>
      <th>模型名称</th>
      <th>上下文窗口</th>
      <th>模型介绍</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>DeepSeek-Flash</td>
      <td>1,000,000</td>
      <td>**DeepSeek V4.1 Flash（1214）三方模型，支持 1M 上下文与图文输入、可开关思考**</td>
    </tr>
  </tbody>
</table>

> [!NOTE]
>
> AI SDK 兼容接口支持 MiniMax 语言模型（其中 `MiniMax-Internal-Model` 仅支持默认 `createMinimax` 的 Anthropic 兼容格式）。其他类型的模型请使用对应的 MiniMax API 接口。

## 兼容性说明

### 支持的参数

在使用 AI SDK 接入时，我们支持以下输入参数：

| 参数 | 支持状态 | 说明 |
| :- | :- | :- |
| `model` | 支持 | 模型 ID |
| `messages` | 部分支持 | 支持文本、图片和工具调用；使用默认的 `minimax`（Anthropic 兼容格式）时还支持 PDF 文档；不支持视频输入 |
| `maxOutputTokens` | 支持 | 最大生成 token 数 |
| `system` | 支持 | 系统提示词 |
| `toolChoice` | 部分支持 | 工具选择策略，仅支持 `auto` |
| `tools` | 支持 | 工具定义 |
| `temperature` | 按模型而异 | MiniMax 系列固定为 `1`；`DeepSeek-Flash` 关思考时支持 `[0, 2]`（详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)） |
| `topP` | 按模型而异 | MiniMax 系列固定为 `0.95`；`DeepSeek-Flash` 开思考时支持 `[0.95, 1]`（详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)） |

### Messages 字段支持

| 字段类型 | 支持状态 | 说明 |
| :- | :- | :- |
| `role="user"` | 支持 | 用户文本消息 |
| `role="assistant"` | 支持 | 助手响应 |
| `role="tool"` | 支持 | 工具调用结果 |
| `type="text"` | 支持 | 文本内容 |
| `type="tool-call"` | 支持 | 工具调用 |
| `type="tool-result"` | 支持 | 工具调用结果 |
| `type="image"` | 支持 | 图片输入。使用默认的 `minimax` 传图片 URL 时，需指定具体的 `mediaType`（如 `image/jpeg`）。AI SDK 已不再推荐该类型，建议改用 `type="file"` |
| `type="file"` | 部分支持 | 支持图片，`mediaType` 需为具体的图片类型（如 `image/jpeg`、`image/png`），可传 URL 或 base64；使用默认的 `minimax` 时还支持 PDF（`application/pdf`）；不支持视频 |

## 示例代码

### OpenAI 兼容格式

默认的 `minimax` 使用 Anthropic 兼容格式（`/anthropic/v1/messages`）。如需使用 OpenAI Chat Completions 兼容格式（`/v1/chat/completions`），请改用 `createMinimaxOpenAI`：

```typescript TypeScript theme={null}
import { createMinimaxOpenAI } from '@minimax-ai/ai-sdk-provider';
import { generateText } from 'ai';

const minimax = createMinimaxOpenAI({
  baseURL: 'https://api.minimax.cn/v1',
});

const { text, reasoningText } = await generateText({
  model: minimax('MiniMax-M4'),
  system: 'You are a helpful assistant.',
  prompt: 'Hi, how are you?',
});

if (reasoningText) {
  console.log(`Thinking:\n${reasoningText}\n`);
}
console.log(`Text:\n${text}\n`);
```

### 流式响应

```typescript TypeScript theme={null}
import { createMinimax } from '@minimax-ai/ai-sdk-provider';
import { streamText } from 'ai';

const minimax = createMinimax({
  baseURL: 'https://api.minimax.cn/anthropic/v1',
});

console.log("Starting stream response...\n");
console.log("=".repeat(60));
console.log("Thinking Process:");
console.log("=".repeat(60));

const result = streamText({
  model: minimax('MiniMax-M4'),
  system: 'You are a helpful assistant.',
  prompt: 'Hi, how are you?',
  onError({ error }) {
    console.error(error);
  },
});

let inText = false;

for await (const part of result.fullStream) {
  if (part.type === 'reasoning-delta') {
    // 流式输出思考过程
    process.stdout.write(part.text);
  } else if (part.type === 'text-delta') {
    if (!inText) {
      inText = true;
      console.log("\n" + "=".repeat(60));
      console.log("Response Content:");
      console.log("=".repeat(60));
    }
    // 流式输出文本内容
    process.stdout.write(part.text);
  }
}

console.log("\n");
```

## 注意事项

> [!WARNING]
>
> 1. AI SDK 兼容接口支持 MiniMax 语言模型
>
> 2. `temperature`、`topP` 在 MiniMax 系列模型中会被忽略，`DeepSeek-Flash` 参数支持见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)
>
> 3. 当前不支持通过 AI SDK 输入视频；PDF 文档仅在使用默认的 `minimax`（Anthropic 兼容格式）时支持
>
> 4. 默认的 `minimax` Provider 实例使用 Anthropic 兼容 API 格式。如需使用 OpenAI 兼容格式，请使用 `createMinimaxOpenAI`，详见 [OpenAI 兼容格式](#openai-兼容格式)。
>
> 5. 更多信息请参阅 [MiniMax AI Provider on AI SDK](https://ai-sdk.dev/providers/community-providers/minimax) 和 [GitHub 仓库](https://github.com/MiniMax-AI/vercel-minimax-ai-provider)
