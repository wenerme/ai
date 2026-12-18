> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# What's new in Gemini Helium

Gemini Helium (`gemini-helium`) delivers best-in-class intelligence with speed and efficiency for high-volume workloads, parallel subagents, and complex everyday tasks.

> **Info:**
>
> Use your coding agent to migrate to Gemini Helium:
>
> ```prompt
> Migrate this project to gemini-helium using https://aistudio.google.com/docs/models/gemini-helium.md and https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-api-dev/SKILL.md. Ask me to confirm which files or directories to edit first.
> ```

Gemini Helium is available on both the free and paid tiers in Google AI Studio and the Gemini API (across both GenerateContent and the Interactions API). Building on [Gemini 4 Hydrogen](/docs/whats-new-gemini-4-hydrogen), it improves speed and output efficiency across high-volume workloads, parallel subagents, computer use, coding, and sharper knowledge work with a unified 1M-token context window. It also adds a `minimal` [thinking level](/docs/thinking#understanding-thinking-levels) alongside `low`, `medium`, the default `high`, and `xhigh`, and defaults to [automatic video processing](/docs/video-understanding#agentic-video-understanding).

[Build in AI Studio](https://aistudio.google.com/apps?model=gemini-helium) — Build full-stack web apps in AI Studio Build.

[Migrate from Hydrogen](/docs/whats-new-gemini-helium#migrate-from-gemini-4-hydrogen) — Upgrade existing Gemini 4 Hydrogen workloads with the migration checklist.

[Model card](/docs/models/gemini-helium) — View token limits, supported capabilities, and full specifications.

This guide explains what's new in Gemini Helium, API defaults, code examples, and migration guidance.

## New model {#new-model}

| Model | Model ID | Thinking levels | Pricing |
| :--- | :--- | :--- | :--- |
| Gemini Helium | `gemini-helium` | `minimal`, `low`, `medium`, `high` (default), `xhigh` | See [Pricing](/docs/whats-new-gemini-helium#pricing) below. |

For full specifications, see the [Gemini Helium model page](/docs/models/gemini-helium) and [Latest Gemini models](/docs/latest-model).

## Quickstart {#quickstart}

Send a request to `gemini-helium` using the Interactions API. By default, the model uses the `high` thinking level and a 64K synchronous output token limit.

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-helium",
    input="Build an interactive single-file HTML token bucket rate-limiter simulator with live sliders for burst size and request traffic."
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const interaction = await client.interactions.create({
  model: "gemini-helium",
  input: "Build an interactive single-file HTML token bucket rate-limiter simulator with live sliders for burst size and request traffic.",
});

console.log(interaction.output_text);
```

REST

```bash
curl "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -X POST \
  -d '{
    "model": "gemini-helium",
    "input": "Build an interactive single-file HTML token bucket rate-limiter simulator with live sliders for burst size and request traffic."
  }'
```

## What's new in Gemini Helium {#whats-new-gemini-helium}

* **Speed and efficiency at scale:** Improves speed and output efficiency over [Gemini 4 Hydrogen](/docs/whats-new-gemini-4-hydrogen) across high-volume workloads, parallel subagents, computer use, coding, and sharper knowledge work.
* **Five configurable thinking levels:** Adds `minimal` (near-off thinking) alongside `low`, `medium`, `high` (default), and `xhigh`, letting you dial latency down for simple turns or scale up for multi-step reasoning. See the [thinking levels](/docs/whats-new-gemini-helium#understanding-thinking-levels) section for details.
* **Automatic video processing by default:** Defaults unspecified video parts to `"auto"`, routing short clips through static processing and long videos through agentic processing without client-side duration checks. See [Automatic video processing](/docs/whats-new-gemini-helium#auto-video-processing).
* **Streamlined PDF processing by default:** Sends rendered 288 DPI page images (`page_image`) only when `processing` options are omitted instead of duplicating extracted embedded text—Gemini still reads text visually from those rendered page images. To include extracted PDF text alongside page images, set `content_layers` to `["page_image", "page_text"]` (passing `["page_text"]` alone omits rendered page images, and explicitly requesting `page_text` bills the extracted text tokens; see [Document processing](/docs/document-processing#tokens-and-billing)).

## Automatic video processing {#auto-video-processing}

On Gemini Helium, omitting `processing` on a video part defaults to `"auto"` for synchronous requests from supported Google GenAI SDK versions. The server routes short clips statically and long videos agentically so you avoid agentic round-trips on short clips while keeping up to 88% token savings on long recordings. Requests with `background` set to `true` fall back to `"static"` when you omit `processing`, so pass `"processing": "auto"` explicitly for background video requests (`background=true`).

Set `"processing"` to `"static"` or `"agentic"` on individual video parts when you want to override the default:

Python

```python
from google import genai

client = genai.Client()

video_file = client.files.upload(file="path/to/clip.mp4")

interaction = client.interactions.create(
    model="gemini-helium",
    input=[
        {
            "type": "video",
            "uri": video_file.uri,
            "mime_type": video_file.mime_type,
            "processing": "static",  # Override the "auto" default when needed
        },
        {"type": "text", "text": "Summarize every scene transition in this clip."},
    ],
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const videoFile = await client.files.upload({
  file: "path/to/clip.mp4",
  config: { mimeType: "video/mp4" },
});

const interaction = await client.interactions.create({
  model: "gemini-helium",
  input: [
    {
      type: "video",
      uri: videoFile.uri,
      mime_type: videoFile.mimeType,
      processing: "static", // Override the "auto" default when needed
    },
    { type: "text", text: "Summarize every scene transition in this clip." },
  ],
});

console.log(interaction.output_text);
```

REST

```bash
curl "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -X POST \
  -d '{
    "model": "gemini-helium",
    "input": [
      {
        "type": "video",
        "uri": "'${file_uri}'",
        "mime_type": "video/mp4",
        "processing": "static"
      },
      {"type": "text", "text": "Summarize every scene transition in this clip."}
    ]
  }'
```

For SDK version minimums, multi-turn `step_list` replay rules, and token counting behavior, see [Agentic video understanding](/docs/video-understanding#agentic-video-understanding).

## Choosing between Helium, Hydrogen, Carbon, Neon, and other models {#choosing-between-models}

Gemini Helium succeeds [Gemini 4 Hydrogen](/docs/whats-new-gemini-4-hydrogen) for high-volume workloads, parallel subagents, computer use, coding, and complex everyday tasks. Use [Gemini 4 Carbon](/docs/whats-new-gemini-4-carbon) for hard architecture, debugging, science, and security verification, or [Gemini 4 Neon](/docs/whats-new-gemini-4-neon) for frontier-level intelligence with fast end-to-end task completion across complex software engineering and knowledge work. Keep [Gemini 3.5 Flash-Lite](/docs/whats-new-gemini-3.6) for high-volume classification, routing, and sub-second latency targets.

You can also pair Gemini 4 Neon (or Gemini 4 Carbon for long-horizon deep verification) with Gemini Helium in one workflow—using Neon to plan system interfaces or debug across repositories, then delegating code edits, parallel subagent tasks, and test runs to Helium. For side-by-side comparisons, specialized model recommendations, and multi-model code examples, see [Choosing a model](/docs/choosing-a-model).

## Understanding thinking levels {#understanding-thinking-levels}

The [thinking level](/docs/thinking) is your main control over quality, latency, and token use in Gemini Helium. The model defaults to `high` and supports five levels from `minimal` through `xhigh`.

| Thinking level | Token use | When to use |
| :--- | :--- | :--- |
| `minimal` | Near-off thinking, lowest latency | Fast chat, extraction, classification, and latency-sensitive turns. |
| `low` | Few tokens, low latency | Cost- and latency-sensitive workloads and high-throughput processing that still benefit from light reasoning. |
| `medium` | Lower token use, faster responses | Interactive coding, live UI prototyping, responsive chat, and latency-sensitive tool calls. |
| `high` (default) | Balanced intelligence and speed | Recommended default for most tasks, including complex coding, agentic execution, tool calling, and multimodal knowledge work. |
| `xhigh` | Most tokens, deepest reasoning | Reserve for hard, multi-step coding and agentic problems where `high` falls short, when you can trade higher latency and token use. |

Start with `high` for most complex tasks, drop to `minimal`, `low`, or `medium` when optimizing latency and token spend, and reserve `xhigh` for hard multi-step problems. Run your evaluations across levels with a high `max_output_tokens` so the limit does not cut answers short, then pick the lowest `thinking_level` that meets your quality bar. To learn more, see the [thinking guide](/docs/thinking).

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-helium",
    input="Audit this payment retry queue for race conditions and rewrite the lock acquisition logic.",
    generation_config={
        "thinking_level": "xhigh"
    }
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const interaction = await client.interactions.create({
  model: "gemini-helium",
  input: "Audit this payment retry queue for race conditions and rewrite the lock acquisition logic.",
  generation_config: {
    thinking_level: "xhigh",
  },
});

console.log(interaction.output_text);
```

REST

```bash
curl "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -X POST \
  -d '{
    "model": "gemini-helium",
    "input": "Audit this payment retry queue for race conditions and rewrite the lock acquisition logic.",
    "generation_config": {
      "thinking_level": "xhigh"
    }
  }'
```

## Migration checklist {#migration-checklist}

> **Note:**
>
> If you use a coding agent that supports skills, such as Antigravity, install the [gemini-api-dev skill](/docs/coding-agents#gemini-api-dev) to automate this upgrade:
>
> ```none
> /gemini-api-dev migrate my app to Gemini Helium
> ```

### Migrate from Gemini 4 Hydrogen and other Gemini 4 models {#migrate-from-gemini-4-hydrogen}

If you run `gemini-4-hydrogen`, `gemini-4-carbon`, `gemini-4-neon`, or `gemini-4-argon` today, switching to `gemini-helium` uses the same core request schema with three behavior updates to check:

* **Update model ID:** Set `model` to `gemini-helium` for standalone requests or subagent turns.
* **Check automatic video processing defaults:** On supported Google GenAI SDK versions, omitting `processing` on a video part defaults to `"auto"` for synchronous requests (short videos run statically and long videos run agentically). Requests with `background` set to `true` fall back to `"static"` when you omit `processing`, so pass `"processing": "auto"` explicitly for background video jobs. If your stateless client uses `step_list`, preserve `processing_call` and `processing_result` steps across turns, or set `"processing": "static"` explicitly if you need fixed 1 FPS sampling. See [Agentic video understanding](/docs/video-understanding#agentic-video-understanding).
* **Check PDF default extraction:** When `processing` options are omitted, Helium sends rendered 288 DPI page images (`page_image`) only by default instead of extracting embedded PDF text alongside page images—Gemini still reads text visually from those rendered page images. If your workflow needs raw extracted PDF text alongside page images, set `content_layers` to `["page_image", "page_text"]` (passing `["page_text"]` alone omits rendered page images, and explicitly requesting `page_text` bills the extracted text tokens; see [Document processing](/docs/document-processing#page-options)).
* **Evaluate the `minimal` thinking level:** Helium adds `minimal` (near-off thinking) alongside `low`, `medium`, `high` (default), and `xhigh`. Use `minimal` for low-latency chat or simple extraction turns where full reasoning is unnecessary.
* **Switch models across turns:** Route planning turns to `gemini-4-neon` (or `gemini-4-carbon`) and execution turns to `gemini-helium` in one multi-turn session using `previous_interaction_id` (see [Pair models in multi-step workflows](/docs/choosing-a-model#pair-models), or preserve [thought steps in stateless mode](/docs/thinking#stateless-mode)).

### Migrate from Gemini 3.8 Flash and earlier {#migrate-from-gemini-3-8-flash}

Gemini Helium uses the same core API design as Gemini 4 models. Review these changes when upgrading from `gemini-3.8-flash` or earlier Gemini 3 models:

* **Update model ID:** Change your model string from `gemini-3.8-flash` to `gemini-helium`.
* **Account for the unified 1M context window:** Gemini 3.8 Flash separates 1M input and 64K output budgets. Helium shares one 1,048,576-token window across input, thinking, and output tokens while keeping the 65,536 single-request default and cap across both streaming and non-streaming calls. Remove hardcoded low `max_output_tokens` caps or raise them to 65,536.
* **Configure `thinking_level`:** Helium defaults to `high` rather than `medium` and supports `minimal` (near-off thinking), `low`, `medium`, `high`, and `xhigh`. Test levels on your evaluation suite to balance speed and cost.
* **Check automatic video processing defaults:** On supported Google GenAI SDK versions, omitting `processing` on a video part defaults to `"auto"` for synchronous requests (short videos run statically and long videos run agentically). Requests with `background` set to `true` fall back to `"static"` when you omit `processing`, so pass `"processing": "auto"` explicitly for background video jobs. In stateless `step_list` sessions, preserve `processing_call` and `processing_result` steps across turns, or set `"processing": "static"` explicitly for fixed 1 FPS sampling. See [Agentic video understanding](/docs/video-understanding#agentic-video-understanding).
* **Check PDF default extraction:** When `processing` options are omitted, Helium sends rendered 288 DPI page images (`page_image`) only by default—Gemini still reads text visually from those rendered page images. To include extracted PDF text alongside page images, set `content_layers` to `["page_image", "page_text"]` (passing `["page_text"]` alone omits rendered page images, and explicitly requesting `page_text` bills the extracted text tokens; see [Document processing](/docs/document-processing#page-options)).
* **Move off explicit context caching:** Gemini Helium does not support explicit caching (`cachedContents` and `caches.create`). Remove `cached_content` fields from requests. [Implicit caching](/docs/caching) runs by default on prompts of at least 4,096 tokens and discounts cached input tokens by 95% on cache hits.
* **Remove sampling parameters:** Remove `temperature`, `top_p`, and `top_k` from requests. The server ignores in-range custom values for `temperature` and `top_p` (out-of-range values return a `400` validation error), while `top_k` is not supported in the Interactions API and returns a `400` error regardless of value.
* **Declare native tools or structured output schemas:** Do not prompt the model via system instructions to emit custom raw-text JSON tool calls with zero declared tools, which can return `MALFORMED_FUNCTION_CALL`. Always declare tools natively with [function calling](/docs/function-calling) or constrain JSON responses with [structured outputs](/docs/structured-output).
* **Preserve conversation state and thought steps:** Use `previous_interaction_id` in stateful mode so the server retains conversation state, thought signatures, and agentic video steps automatically. In stateless mode (`step_list`), resend all returned `thought`, `processing_call`, and `processing_result` steps unchanged across turns (see [Stateless mode](/docs/thinking#stateless-mode)).
* **Use background execution for outputs past 64K:** Set `background` to `true` and `max_output_tokens` above 65,536 for responses longer than 64K tokens (or use client-side continuation in the latest SDKs).
* **Review token billing estimates:** We count and bill every token the model processes, including thinking tokens and internal grounding system instructions and function declarations.

## Pricing {#pricing}

> **Note:**
>
> Every token the model processes is counted and billed, including thinking tokens and internal tool system instructions and function declarations when using grounding.

Standard

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Free of charge

</th>
<th>

$1.50

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Free of charge

</td>
<td>

$7.50

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Free of charge

</td>
<td>

$0.075   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

</td>
</tr>
<tr>
<td>

Grounding with Google Maps

</td>
<td>

Not available

</td>
<td>

5,000 requests per month (free, shared across all Gemini 3 and newer models), then $14 / 1,000
search queries.

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

* A customer-submitted request to Gemini may result in one or
more queries to Google Search. You will be charged for each individual search
query performed.


Batch

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$0.75

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$3.75

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.0375   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

Flex

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Not available

</th>
<th>

$0.75

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Not available

</td>
<td>

$3.75

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Not available

</td>
<td>

$0.0375   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

Priority

<table>
<thead>
<tr>
<th>

Feature

</th>
<th>

Free Tier

</th>
<th>

Paid Tier, per 1M tokens in USD

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Input price

</th>
<th>

Free of charge

</th>
<th>

$2.70

</th>
</tr>
<tr>
<td>

Output price (including thinking tokens)

</td>
<td>

Free of charge

</td>
<td>

$13.50

</td>
</tr>
<tr>
<td>

Context caching price

</td>
<td>

Free of charge

</td>
<td>

$0.135   
Implicit caching only (explicit caching is not supported).

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available

</td>
<td>

5,000 free search requests per month (shared across all Gemini 3 and newer models),
then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day).

</td>
</tr>
<tr>
<td>

Grounding with Google Maps

</td>
<td>

Not available

</td>
<td>

5,000 requests per month (free, shared across all Gemini 3 and newer models), then $14 / 1,000
search queries.

</td>
</tr>
<tr>
<td>

Used to improve our products

</td>
<td>

[Yes](/docs/terms)

</td>
<td>

[No](/docs/terms)

</td>
</tr>
</tbody>
</table>

* A customer-submitted request to Gemini may result in one or
more queries to Google Search. You will be charged for each individual search
query performed.


For rate limits, see the [rate limits page](/docs/rate-limits).

## Other models {#other-models}

* [Choosing a model](/docs/choosing-a-model)
* [Latest Gemini models](/docs/latest-model)
* [Gemini 4 Hydrogen](/docs/whats-new-gemini-4-hydrogen)
* [Gemini 4 Carbon](/docs/whats-new-gemini-4-carbon)
* [Gemini 4 Neon](/docs/whats-new-gemini-4-neon)
* [Gemini 3.8 Flash](/docs/whats-new-gemini-3.8)
* [Gemini 3.6 Flash and 3.5 Flash-Lite](/docs/whats-new-gemini-3.6)
* [See all models](/docs/models)

## What's next {#whats-next}

* Read the [video understanding guide](/docs/video-understanding#agentic-video-understanding) for `"auto"` processing details and SDK minimums.
* Learn how thinking levels and thought summaries work in the [thinking guide](/docs/thinking).
* Learn about asynchronous jobs in the [background execution guide](/docs/background-execution).
* Test and refine prompts in [Google AI Studio](https://aistudio.google.com/prompts/new_chat?model=gemini-helium).
