---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.kimi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Kimi K3.2 Flash

> 了解 Kimi K3.2 Flash 的模型定位、适用场景与 API 调用方式：推理强度、流式输出、视觉输入、工具调用与 100 万 token 上下文。

> [!NOTE]
>
> `kimi-k3.2-flash` 暂未上线 API 开放平台，如有采购需求，请 [联系销售](https://www.kimi.com/contact-sales)。

## 模型简介

Kimi K3.2 Flash 是 Kimi 首个 Flash 模型，主打速度、成本与性能的平衡，面向日常高频任务和低延迟场景。支持 100 万 token 上下文窗口，原生支持图片和视频输入，在编程、推理与 Agent 任务上均有不错的表现。

在 Kimi 模型家族中，K3.2 Flash 与旗舰模型 K3.1 Pro 分工配合：**K3.1 Pro** 更适合高难度任务、复杂规划与深度审查；**K3.2 Flash** 更适合高吞吐、低延迟的日常任务，也适合作为 K3.1 Pro 的并行子代理（subagent），承担代码库探索、代码修改和测试验证。

### 性能与性价比

我们在编程、Agent、推理、知识与多模态等多个维度对 K3.2 Flash 进行了评测。在对比模型中，其在 APEX-Agents（76.2）、AutomationBench-AA（76.0）、GDP.pdf v1.1 - AA（49.0）、SWE-sweep（13.8）以及内部基准 Kimi Coding Bench 3.3b（74.0）和 Kimi Finance Bench-Research（61.7）上取得领先成绩，并在 GPQA-Diamond（93.2）、MMMU-Pro（83.9）和 OSWorld v2.1（82.1）上保持高水准表现。

定价方面，`kimi-k3.2-flash` 采用全上下文统一单价（不按长度分段），输入 ¥2.00 / MTok、输出 ¥8.00 / MTok，缓存命中 ¥0.04 / MTok（相比未命中输入节省 98%）。完整价格与缓存写入费率见 [产品定价](../pricing/chat.md)。

![Kimi K3.2 Flash 基准测试总览](https://mintcdn.com/moonshotcn/EaH1SPNDZZBG5ji-/assets/pics/k3-2-flash/benchmark-results.webp?fit=max\&auto=format\&n=EaH1SPNDZZBG5ji-\&q=85\&s=be9f0e4b12609e67fab09cc5b8dfa9ea)

### 典型应用场景

* **高吞吐日常任务与多代理协作**：适合文档处理、信息抽取、文本分类等高并发场景；在编程协作中，可由 K3.1 Pro 拆解任务、规划和做代码审查，多个 K3.2 Flash 子代理并行探索代码库、修改代码并运行测试。在 72 场景 Blender 重建测试中，K3.1 Pro 调度 10 个 Flash 子代理并行执行，相比单用 K3.1 Pro 将耗时从 3.5 小时降至 1.8 小时，token 消耗降低约 65%。
* **科研与投研工作流**：在科研场景中支持论文速览、数据清洗、出版级图表绘制与稿件排版；在投研场景中支持财报指标抽取、初创公司标的搜寻与行业图谱构建。
* **浏览器自动化**：浏览器任务往往包含数百步串行交互，单步推理延迟的降低会显著缩短端到端总耗时，适合财务、法务与销售运营（如线索信息补全、去重与 CRM 自动录入）等重复性企业流程。
* **视频分析与剪辑辅助**：结合原生视频理解与快速响应能力，可用于素材分析、镜头与分镜规划以及动效制作。

### 使用建议与已知局限

在日常调用中建议留意以下三点：

* **显式控制输出篇幅（避免过度解释）**：K3.2 Flash 有时会展开过多说明，即使只要求一句话也可能返回长篇回答。如需简明输出，建议在 Prompt 中明确长度或格式要求，或配合 [结构化输出](response_format.md) 使用。
* **按任务难度选择推理强度（避免 `max` 档过度思考）**：在 `max` 推理强度下，K3.2 Flash 思考过程容易拉得很长。建议日常任务显式将 `reasoning_effort` 设为 `low`、`medium` 或 `high`，仅在最具挑战性的复杂任务中使用 `xhigh` 或 `max`。
* **明确任务与目录边界（避免越界探索）**：在编程或 Agent 场景中，K3.2 Flash 偶尔会访问任务范围以外的文件或目录。建议在 Prompt 或 `AGENTS.md` 中写明操作边界，并配合沙箱隔离、目录权限控制或审批机制。

## 访问条件

`kimi-k3.2-flash` 暂未上线 API 开放平台，如有采购需求，请 [联系销售](https://www.kimi.com/contact-sales)。

正式上线后，调用前请确保账户有可用余额，完成充值（最低充值金额 10 元）即可解锁调用。累计充值金额同时决定账户等级与速率限制（并发、RPM、TPM、TPD），详见 [充值与限速](../pricing/limits.md)。

## 立即开始

* [Playground](https://platform.kimi.com/console/projects/playground)
* [申请 API Key](https://platform.kimi.com/console/api-keys)

以下示例需要 Python 3.9+ 和 OpenAI SDK。先安装 SDK，并初始化一次客户端；后续 Python 示例复用 `client`。

```bash theme={null}
python3 -m pip install --upgrade 'openai>=1.0'
```

```python theme={null}
import os

from openai import OpenAI

client = OpenAI(
    api_key=os.environ["MOONSHOT_API_KEY"],
    base_url="https://api.moonshot.cn/v1",
)
```

## 基础调用

> [tab] Python
>
> ```python theme={null}
> completion = client.chat.completions.create(
>     model="kimi-k3.2-flash",
>     messages=[{"role": "user", "content": "用一句话介绍 Kimi K3.2 Flash。"}],
> )
>
> print(completion.choices[0].message.content)
> ```

> [tab] cURL
>
> ```bash theme={null}
> curl https://api.moonshot.cn/v1/chat/completions \
>   --header "Authorization: Bearer $MOONSHOT_API_KEY" \
>   --header "Content-Type: application/json" \
>   --data '{
>     "model": "kimi-k3.2-flash",
>     "messages": [{"role": "user", "content": "用一句话介绍 Kimi K3.2 Flash。"}]
>   }'
> ```

## 推理强度

K3.2 Flash 始终开启思考模式，并支持通过请求顶层 `reasoning_effort` 配置推理强度。推理强度支持 `low` / `medium` / `high` / `xhigh` / `max` 五档（默认 `max`）。日常高频与延迟敏感任务建议显式设为 `low`、`medium` 或 `high`，高难任务再使用 `xhigh` 或 `max`。用法见 [推理强度](use-reasoning-effort.md)。

```python theme={null}
completion = client.chat.completions.create(
    model="kimi-k3.2-flash",
    reasoning_effort="high",
    messages=[{"role": "user", "content": "证明根号 2 是无理数。"}],
)

print(completion.choices[0].message.content)
```

多轮对话和工具调用时，将 API 返回的完整 assistant message 原样加入下一次请求，不要只保留 `content`。

## 流式输出

流式响应分别提供推理增量 `reasoning_content` 和最终答案增量 `content`。更多细节见 [流式输出](utilize-the-streaming-output-feature-of-kimi-api.md)。

```python theme={null}
stream = client.chat.completions.create(
    model="kimi-k3.2-flash",
    messages=[{"role": "user", "content": "解释为什么天空是蓝色的。"}],
    stream=True,
)

for chunk in stream:
    delta = chunk.choices[0].delta
    reasoning = getattr(delta, "reasoning_content", None)
    if reasoning:
        print(reasoning, end="", flush=True)
    if delta.content:
        print(delta.content, end="", flush=True)
```

## 视觉输入

视觉消息的 `content` 必须是对象数组，而不是序列化后的字符串。完整格式与限制见 [视觉输入](use-kimi-vision-model.md)。

> [tab] 本地图片
>
> ```python theme={null}
> import base64
> from pathlib import Path
>
> image_data: str = base64.b64encode(Path("image.png").read_bytes()).decode()
> completion = client.chat.completions.create(
>     model="kimi-k3.2-flash",
>     messages=[
>         {
>             "role": "user",
>             "content": [
>                 {
>                     "type": "image_url",
>                     "image_url": {"url": f"data:image/png;base64,{image_data}"},
>                 },
>                 {"type": "text", "text": "描述这张图片。"},
>             ],
>         }
>     ],
> )
>
> print(completion.choices[0].message.content)
> ```

> [tab] 视频文件
>
> ```python theme={null}
> from pathlib import Path
>
> video = client.files.create(file=Path("video.mp4"), purpose="video")
> try:
>     completion = client.chat.completions.create(
>         model="kimi-k3.2-flash",
>         messages=[
>             {
>                 "role": "user",
>                 "content": [
>                     {
>                         "type": "video_url",
>                         "video_url": {"url": f"ms://{video.id}"},
>                     },
>                     {"type": "text", "text": "概括这个视频。"},
>                 ],
>             }
>         ],
>     )
>     print(completion.choices[0].message.content)
> finally:
>     client.files.delete(video.id)
> ```

## 结构化输出

使用 `json_schema` 和 `strict: true` 约束最终 `message.content`，只解析该字段，不解析 `reasoning_content`。

> [accordion] 姓名与年龄 schema
>
> ```python theme={null}
> import json
>
> completion = client.chat.completions.create(
>     model="kimi-k3.2-flash",
>     messages=[
>         {"role": "user", "content": "小林今年 28 岁。提取姓名和年龄。"}
>     ],
>     response_format={
>         "type": "json_schema",
>         "json_schema": {
>             "name": "person",
>             "strict": True,
>             "schema": {
>                 "type": "object",
>                 "properties": {
>                     "name": {"type": "string"},
>                     "age": {"type": "integer"},
>                 },
>                 "required": ["name", "age"],
>                 "additionalProperties": False,
>             },
>         },
>     },
> )
>
> person: dict[str, object] = json.loads(
>     completion.choices[0].message.content or "{}"
> )
> print(person)
> ```

详见 [结构化输出](response_format.md)。

## Partial Mode

在消息末尾添加 `partial=True` 的 assistant message，让模型从指定文本前缀继续生成。最终展示时需要自行拼接前缀。

```python theme={null}
prefix: str = "结论："
completion = client.chat.completions.create(
    model="kimi-k3.2-flash",
    messages=[
        {"role": "user", "content": "用一句话说明保持接口兼容的重要性。"},
        {"role": "assistant", "content": prefix, "partial": True},
    ],
)

print(prefix + (completion.choices[0].message.content or ""))
```

详见 [Partial Mode](use-partial-mode-feature-of-kimi-api.md)。

## 自定义工具与 `tool_choice`

首轮用 `tool_choice="required"` 强制至少调用一个工具。执行每个调用后，回传完整 assistant message，并用对应的 `tool_call_id` 逐条追加工具结果。

> [accordion] 最小天气 Agent Loop
>
> ```python theme={null}
> import json
> from typing import Any
>
> tools: list[dict[str, Any]] = [
>     {
>         "type": "function",
>         "function": {
>             "name": "get_weather",
>             "description": "查询城市天气",
>             "parameters": {
>                 "type": "object",
>                 "properties": {"city": {"type": "string"}},
>                 "required": ["city"],
>             },
>         },
>     }
> ]
> messages: list[Any] = [
>     {"role": "user", "content": "北京今天天气怎么样？"}
> ]
>
> first = client.chat.completions.create(
>     model="kimi-k3.2-flash",
>     messages=messages,
>     tools=tools,
>     tool_choice="required",
> )
> assistant_message = first.choices[0].message
> messages.append(assistant_message)
>
> for tool_call in assistant_message.tool_calls or []:
>     arguments: dict[str, str] = json.loads(tool_call.function.arguments)
>     result: str = json.dumps(
>         {"city": arguments["city"], "weather": "晴", "temperature_c": 24},
>         ensure_ascii=False,
>     )
>     messages.append(
>         {"role": "tool", "tool_call_id": tool_call.id, "content": result}
>     )
>
> final = client.chat.completions.create(
>     model="kimi-k3.2-flash",
>     messages=messages,
>     tools=tools,
> )
> print(final.choices[0].message.content)
> ```

详见 [工具调用约束](use-tool-choice.md)。

## 动态加载工具

把完整工具定义放进一条不含 `content` 的 `system` message，即可从该位置起加载工具。

> [accordion] 动态加载计算器
>
> ```python theme={null}
> from typing import Any
>
> dynamic_messages: list[dict[str, Any]] = [
>     {"role": "user", "content": "计算 23 乘以 47。"},
>     {
>         "role": "system",
>         "tools": [
>             {
>                 "type": "function",
>                 "function": {
>                     "name": "calculate",
>                     "description": "计算一个算术表达式",
>                     "parameters": {
>                         "type": "object",
>                         "properties": {
>                             "expression": {
>                                 "type": "string",
>                                 "description": "待计算的算术表达式",
>                             }
>                         },
>                         "required": ["expression"],
>                     },
>                 },
>             }
>         ],
>     },
> ]
> completion = client.chat.completions.create(
>     model="kimi-k3.2-flash",
>     messages=dynamic_messages,
> )
>
> print(completion.choices[0].message.tool_calls)
> ```

* 工具定义必须包含完整的 `name`、`description` 和 `parameters`。
* 声明从该 message 所在位置起生效。
* 后续请求仍需在历史中携带该 message，服务端不会保存声明。

详见 [动态加载工具](use-dynamic-tool-loading.md)。

## 1M 上下文与 TTL 缓存

上下文缓存对普通模型请求自动生效，无需手动创建缓存：满足条件的前缀写入缓存后，命中部分按缓存命中价格计费，写入会产生一次性的缓存写入费用。TTL 支持 `5m`（默认）与 `1h`，建议按业务请求间隔选择——连续追问等间隔较短的场景用默认 `5m` 即可；间隔可能超过 5 分钟时，传 `prompt_cache_options.ttl` 选择 `1h` 档，避免缓存过期后重复写入。缓存按块存储，不足一整块的部分无法写入缓存，会计为缓存未命中。

```python theme={null}
from pathlib import Path

knowledge: str = Path("knowledge-base.md").read_text(encoding="utf-8")

for question in ["总结关键结论。", "列出三个实施风险。"]:
    completion = client.chat.completions.create(
        model="kimi-k3.2-flash",
        messages=[
            {"role": "system", "content": knowledge},
            {"role": "user", "content": question},
        ],
    )
    print(completion.choices[0].message.content)
```

如何选择 TTL、提高命中率并验证用量，详见 [上下文缓存](context-caching.md)。

## 官方工具

官方工具通过 Formula 接入：

1. 从 Formula 的 `/tools` 接口获取工具定义。
2. 将定义加入 Chat Completions 请求的 `tools`。
3. 收到 `tool_calls` 后，将对应函数名和参数提交到 Formula 的 `/fibers` 接口。
4. 将完整 assistant message 和 Fiber 输出作为对应的 tool message 加入历史。
5. 再次调用 Chat Completions，直到模型返回最终答案。

完整客户端与接口契约见 [官方工具](use-official-tools.md)。联网搜索工具正在更新，近期不建议使用。

## 重要限制

* 推理强度通过请求顶层 `reasoning_effort` 配置，支持 `low` / `medium` / `high` / `xhigh` / `max` 五档（默认 `max`）；K3.2 Flash 始终开启思考模式，日常任务建议优先使用 `low`、`medium` 或 `high`，以压低响应延迟、缩短思考长度，高难任务再使用 `xhigh` 或 `max`。
* `max_completion_tokens` 默认 131072，最大可设置为 1048576。
* `temperature=1.0`、`top_p=0.95`、`n=1`、`presence_penalty=0`、`frequency_penalty=0` 为固定值，请勿显式传入。
* 多轮对话和工具调用必须原样回传完整 assistant message。
* 视觉输入不支持公网图片 URL；请使用 base64 或 `ms://<file-id>`，并确保 `content` 是对象数组。
* 联网搜索正在更新，近期不建议用于生产流程。

## 常见问题

> [accordion] Kimi K3.2 Flash 如何计费？
>
> 计费不按上下文长度分档，缓存命中、缓存写入、未缓存输入和输出分别按对应单价计费，详见 [Kimi K3.2 Flash 定价](../pricing/chat.md)。

> [accordion] Kimi K3.2 Flash 的思维链怎么关？
>
> 目前关不了，K3.2 Flash 始终开启思考模式。日常使用如果觉得思考过程偏长，建议将 `reasoning_effort` 设置为 `low`、`medium` 或 `high`，详见 [推理强度](use-reasoning-effort.md)。

> [accordion] Kimi K3.2 Flash 和 Kimi K3.1 Pro 怎么选？
>
> 面向复杂规划、深度代码审查、3D 创作、高精度金融建模等高难度任务，推荐选择旗舰模型 [Kimi K3.1 Pro](kimi-k3-1-pro-quickstart.md)；面向高吞吐文档处理、信息抽取、浏览器自动化等延迟和成本敏感的日常任务，或作为多代理系统中的并行执行子代理，推荐选择 Kimi K3.2 Flash。

## 相关文档

> [card] [Kimi K3.2 Flash 定价](../pricing/chat.md)
>
> 查看输入与输出价格。

> [card] [推理强度](use-reasoning-effort.md)
>
> 配置 `reasoning_effort`。

> [card] [视觉输入](use-kimi-vision-model.md)
>
> 发送图片与视频。

> [card] [结构化输出](response_format.md)
>
> 使用严格 JSON Schema。

> [card] [Partial Mode](use-partial-mode-feature-of-kimi-api.md)
>
> 从指定前缀继续生成。

> [card] [工具调用约束](use-tool-choice.md)
>
> 控制模型是否调用工具。

> [card] [动态加载工具](use-dynamic-tool-loading.md)
>
> 按需注入工具定义。

> [card] [工具调用最佳实践](tool-calling-best-practices.md)
>
> 组合工具调用能力。

> [card] [官方工具](use-official-tools.md)
>
> 接入 Formula 工具。
