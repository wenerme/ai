---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 模型参数参考

> 查看 `kimi-k3`、`kimi-k3.1-pro`、`kimi-k3.2-flash` 及 K2 系列模型在 Chat Completions API 中的参数默认值和使用限制。

## 参数对比

### K3 系列模型

下表列出 K3 系列模型的参数默认值和使用限制。`kimi-k3.1-pro-highspeed` 与 `kimi-k3.1-pro` 的参数相同。

| 参数 | `kimi-k3` | `kimi-k3.1-pro` | `kimi-k3.2-flash` |
| - | - | - | - |
| 上下文窗口 | 1M tokens | 1M tokens | 1M tokens |
| `thinking` | 不支持 | 不支持 | 不支持 |
| `reasoning_effort` | `"low"` / `"high"` / `"max"`（默认 `"max"`） | `"low"` / `"high"` / `"max"`（默认 `"max"`） | `"low"` / `"medium"` / `"high"` / `"xhigh"` / `"max"`（默认 `"max"`） |
| [`tool_choice`](../guide/use-tool-choice.md) | `"auto"` / `"none"` / `"required"` | `"auto"` / `"none"` / `"required"` | `"auto"` / `"none"` / `"required"` |
| `temperature` | 固定 `1.0` | 固定 `1.0` | 固定 `1.0` |
| `top_p` | 固定 `0.95` | 固定 `0.95` | 固定 `0.95` |
| `n` | 固定 `1` | 固定 `1` | 固定 `1` |
| `presence_penalty` / `frequency_penalty` | 固定 `0` | 固定 `0` | 固定 `0` |

> [!NOTE]
>
> 表中“固定”表示该参数不可修改：传入其他值会报错，请勿显式传入。

#### `reasoning_effort`

K3 系列模型均始终进行推理，且保留式思考（Preserved Thinking）始终开启。通过请求顶层 `reasoning_effort` 配置推理强度，默认值均为 `"max"`，详见 [推理强度](../guide/use-reasoning-effort.md)。

原来代码中使用 OpenAI `reasoning_effort` 字段时，迁移后无需修改字段名，只需按目标模型的支持档位传值。

> [!WARNING]
>
> 切换档位会破坏前缀缓存命中，建议在会话开始前确定 `reasoning_effort` 档位，避免中途切换。

### K2 系列模型

下表列出 K2 系列模型的参数默认值和使用限制。`kimi-k2.7-code-highspeed` 与 `kimi-k2.7-code` 的参数约束相同。

| 参数 | `kimi-k2.7-code` | `kimi-k2.6` |
| - | - | - |
| 上下文窗口 | 256K tokens | 256K tokens |
| `thinking` | 可省略，始终开启思考和保留式思考 | 可省略。默认开启思考，但不保留历史轮次的推理内容 |
| `reasoning_effort` | 不支持 | 不支持 |
| [`tool_choice`](../guide/use-tool-choice.md) | 传 `"required"` 会报错 | 传 `"required"` 会报错 |
| `temperature` | 固定 `1.0` | 思考模式固定 `1.0`，非思考模式固定 `0.6` |
| `top_p` | 固定 `0.95` | 固定 `0.95` |
| `n` | 固定 `1` | 固定 `1` |
| `presence_penalty` / `frequency_penalty` | 固定 `0` | 固定 `0` |
