---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 模型参数参考

> 查看 K3 系列、Kimi K2.7 Code 和 Kimi K2.6 在 Chat Completions API 中的参数默认值和使用限制。

## 参数对比

下表的 K3 系列一列适用于 `kimi-k3`、`kimi-k3.1-pro` 和 `kimi-k3.1-pro-highspeed`。`kimi-k2.7-code-highspeed` 与 `kimi-k2.7-code` 的参数约束相同。

| 参数 | K3 系列 | `kimi-k2.7-code` | `kimi-k2.6` |
| - | - | - | - |
| 上下文窗口 | 1M tokens | 256K tokens | 256K tokens |
| `thinking` | 不支持 | 可省略，始终开启思考和保留式思考 | 可省略。默认开启思考，但不保留历史轮次的推理内容 |
| `reasoning_effort` | `"low"` / `"high"` / `"max"`（默认 `"max"`） | 不支持 | 不支持 |
| [`tool_choice`](../guide/use-tool-choice.md) | `"auto"` / `"none"` / `"required"` | 传 `"required"` 会报错 | 传 `"required"` 会报错 |
| `temperature` | 固定 `1.0` | 固定 `1.0` | 思考模式固定 `1.0`，非思考模式固定 `0.6` |
| `top_p` | 固定 `0.95` | 固定 `0.95` | 固定 `0.95` |
| `n` | 固定 `1` | 固定 `1` | 固定 `1` |
| `presence_penalty` / `frequency_penalty` | 固定 `0` | 固定 `0` | 固定 `0` |

> [!NOTE]
>
> 表中“固定”表示该参数不可修改：传入其他值会报错，建议不要显式传入。当 `temperature` 接近 0 时，`n` 只能为 1，否则将返回 `invalid_request_error`。

### `thinking`

要关闭 `kimi-k2.6` 的思考，将请求中的 `thinking.type` 设为 `"disabled"`。

```bash theme={null}
curl https://api.moonshot.cn/v1/chat/completions \
  --header "Authorization: Bearer $MOONSHOT_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
    "model": "kimi-k2.6",
    "messages": [{"role": "user", "content": "What is 1 + 1?"}],
    "thinking": {"type": "disabled"}
  }'
```

思考关闭后，响应不返回 `reasoning_content`。`thinking.type` 和 `thinking.keep` 的取值见 [Chat Completions](chat.md)。

### `reasoning_effort`

K3 始终进行推理思考且保留式思考（Preserved Thinking）始终开启。通过请求顶层 `reasoning_effort` 配置推理强度，支持 `"low"` / `"high"` / `"max"` 三档，默认 `"max"`。详见[推理强度](../guide/use-reasoning-effort.md)。

> [!WARNING]
>
> 切换档位会破坏前缀缓存命中，建议在会话开始前确定 `effort` 档位，避免中途切换。

### 常见问题

**从 `kimi-k2.6` 或 `kimi-k2.7-code` 切换到 `kimi-k3`，需要改代码吗？**

将 `model` 改为 `kimi-k3`，并移除请求里的 `thinking` 字段。如需设置推理强度，使用顶层 `reasoning_effort`。多轮对话和工具调用时，将 API 返回的完整 `assistant` 消息原样回传到 `messages`，包括 `reasoning_content`。

**原来代码里用的是 OpenAI 的 `reasoning_effort`，切到 `kimi-k3` 需要改吗？**

不需要。K3 支持顶层 `reasoning_effort`，可选值为 `"low"` / `"high"` / `"max"`，默认 `"max"`。
