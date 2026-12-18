> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Choosing a model

Pick a Gemini model by matching its reasoning depth, response speed, and token price to your task. Every general-purpose Gemini model accepts text, images, audio, video, and PDFs.

![](https://www.gstatic.com/cloud-cms/6821a266ea67ae8725bd6984479b0625.png)

Compare [Gemini Helium](/docs/models/gemini-helium), [Gemini 4 Neon](/docs/models/gemini-4-neon), [Gemini 4 Carbon](/docs/models/gemini-4-carbon), and [Gemini 3.5 Flash-Lite](/docs/models/gemini-3.5-flash-lite) in [General-purpose and reasoning models](/docs/choosing-a-model#reasoning-models). For purpose-built endpoints such as [`gemini-decision-2`](/docs/decisions-api) (routing and scoring), [Nano Banana](/docs/image-generation) (images), [Gemini Omni](/docs/omni) (video), and [Gemini Live 1](/docs/live-api) (voice and live video), see [Specialized and media models](/docs/choosing-a-model#specialized-models).

Send a request with the [Interactions API](/docs/interactions-overview), and swap `model` to test any tier on your prompts:

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-helium",  # Or "gemini-4-neon", "gemini-4-carbon", "gemini-3.5-flash-lite"
    input="Design a Postgres schema for multi-tenant webhook delivery with exponential retry.",
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const interaction = await client.interactions.create({
  model: "gemini-helium", // Or "gemini-4-neon", "gemini-4-carbon", "gemini-3.5-flash-lite"
  input: "Design a Postgres schema for multi-tenant webhook delivery with exponential retry.",
});

console.log(interaction.output_text);
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-helium",
    "input": "Design a Postgres schema for multi-tenant webhook delivery with exponential retry."
  }'
```

## General-purpose and reasoning models {#reasoning-models}

Gemini 4 Carbon, Neon, and Helium share a unified 1M-token context window and built-in tools ([Google Search](/docs/google-search), [code execution](/docs/code-execution), [function calling](/docs/function-calling), [computer use](/docs/computer-use), and [structured outputs](/docs/structured-output)). They differ in how many thinking tokens they spend per turn, how fast they respond, and what they cost.

| Model | Speed | Thinking levels | Price per 1M tokens (input / output) |
| :--- | :--- | :--- | :--- |
| [`gemini-4-carbon`](/docs/models/gemini-4-carbon) | Deliberate | `low`, `medium` (default), `high` | $4.00 / $20.00 |
| [`gemini-4-neon`](/docs/models/gemini-4-neon) | Moderate | `low`, `medium`, `high` (default), `xhigh` | $3.00 / $15.00 |
| [`gemini-helium`](/docs/models/gemini-helium) | Fast | `minimal`, `low`, `medium`, `high` (default), `xhigh` | $1.50 / $7.50 |
| [`gemini-3.5-flash-lite`](/docs/models/gemini-3.5-flash-lite) | Fastest | `minimal` (default), `low`, `medium`, `high` | $0.30 / $2.50 |

A few details the table leaves out:

* **AI Studio and API access:** Helium and Flash-Lite are available on the free and paid API tiers, and free on all plans in Google AI Studio. Neon and Carbon require the paid API tier. In Google AI Studio, you can also access Neon on paid AI Pro or Ultra and Carbon on AI Ultra (see [Google AI plans](/docs/google-ai-plans)).
* **Context and output:** Flash-Lite has a 1M-token input window and a separate 64K output limit, rather than the unified 1M window.

For full tier details and rate limits, see [Pricing](/docs/pricing) and [Rate limits](/docs/rate-limits).

### When to choose each model {#when-to-choose}

* **Gemini Helium (`gemini-helium`):** Best-in-class intelligence with speed and efficiency for high-volume workloads, parallel subagents, and complex everyday tasks. Adds the `minimal` thinking level for lower-latency turns and defaults to automatic video processing (`auto`). Choose it for high-volume workloads, parallel worker subagents, computer use, sharper knowledge work, and multimodal document and video pipelines.
* **Gemini 4 Neon (`gemini-4-neon`):** Built for complex, interactive software engineering, dense knowledge work, and science workflows. Neon delivers deeper reasoning than Helium while finishing faster with fewer output tokens than Carbon. Choose it for multi-file refactoring, repository-wide debugging, and analytical tasks where a developer or coding agent is waiting on the response.
* **Gemini 4 Carbon (`gemini-4-carbon`):** Built for long-horizon asynchronous work and deep verification. Carbon spends more thinking tokens per turn to test hypotheses, isolate root causes across repositories, and check fixes against tests. Choose it for multi-hour background runs, deep research, formal proofs, and security audits, or escalate to Carbon when Neon at `high` or `xhigh` thinking gets stuck.
* **Gemini 3.5 Flash-Lite (`gemini-3.5-flash-lite`):** Our fastest, lowest-cost general model for high-volume tasks. Choose it for translation, summarization, and structured JSON extraction at scale, or when you have sub-second latency targets. If your code only needs a label, a yes/no, or a score to branch on (classification, routing, or moderation), consider [`gemini-decision-2`](/docs/decisions-api), which returns calibrated answers with zero output tokens.

## Pair models in multi-step workflows {#pair-models}

You don't have to pick one model for your whole app. Because Carbon, Neon, and Helium share the same request schema, context window, and tools, you can route each step to the model that fits it.

A common pattern pairs `gemini-4-neon` or `gemini-4-carbon` with `gemini-helium`. Have Carbon or Neon design system interfaces or isolate a hard bug on the first turn. Then pass `previous_interaction_id` to Helium to write the code edits, run parallel subagent tasks, and iterate on tests at lower latency and cost.

Python

```python
from google import genai

client = genai.Client()

# Turn 1: Use Carbon to diagnose a concurrency bug and design the fix.
plan = client.interactions.create(
    model="gemini-4-carbon",
    input=(
        "Identify the race conditions in a Redis-backed distributed lock "
        "that renews TTL on a background thread, and outline a safe fix."
    ),
)

# Turn 2: Hand the conversation to Helium to implement code and unit tests.
implementation = client.interactions.create(
    model="gemini-helium",
    previous_interaction_id=plan.id,
    input="Write the Python implementation and pytest suite for your proposed fix.",
)

print(implementation.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

// Turn 1: Use Carbon to diagnose a concurrency bug and design the fix.
const plan = await client.interactions.create({
  model: "gemini-4-carbon",
  input:
    "Identify the race conditions in a Redis-backed distributed lock " +
    "that renews TTL on a background thread, and outline a safe fix.",
});

// Turn 2: Hand the conversation to Helium to implement code and unit tests.
const implementation = await client.interactions.create({
  model: "gemini-helium",
  previous_interaction_id: plan.id,
  input: "Write the TypeScript implementation and Vitest suite for your proposed fix.",
});

console.log(implementation.output_text);
```

REST

```bash
PLAN_ID=$(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-4-carbon",
    "input": "Identify the race conditions in a Redis-backed distributed lock that renews TTL on a background thread, and outline a safe fix."
  }' | jq -r '.id')

curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"model\": \"gemini-helium\",
    \"previous_interaction_id\": \"$PLAN_ID\",
    \"input\": \"Write the Python implementation and pytest suite for your proposed fix.\"
  }"
```

In [Gemini Managed Agents](/docs/agents), the [Antigravity agent](/docs/antigravity-agent) runs on `gemini-4-hydrogen` by default and lets you override `model` in [`agent_config`](/docs/antigravity-agent#model-selection) for tasks that need `gemini-4-carbon` or `gemini-4-neon`. If you manage conversation history on the client with the [`generateContent` API](/docs/text-generation?generate-content=true), return prior model turns and [thought signatures](/docs/thought-signatures?generate-content=true) unchanged when switching models across turns.

When switching models in a conversation (stateful or stateless), each follow-up model must accept earlier output modalities as input. For example, after generating an image with `gemini-nano-banana-3`, you can't continue that conversation with a text-only model or `lyria-4`.

## Tune speed, cost, and reasoning depth {#tune-reasoning-and-cost}

Before switching to a larger or smaller model, tune [`thinking_level`](/docs/thinking#thinking-levels). Thinking level sets how much internal reasoning a model performs before answering, which controls latency and token spend.

| Thinking level | Supported models | Token use | When to use |
| :--- | :--- | :--- | :--- |
| `minimal` | `gemini-3.5-flash-lite` (default), `gemini-helium` | Near-zero thinking, lowest latency | High-throughput extraction, translation, summarization, and fast chat. Not supported on other Gemini 4 models. |
| `low` | All Gemini 4 models, `gemini-3.5-flash-lite` | Fewest tokens, fast first token | Cost- and latency-sensitive chat, summarization, and straightforward tool calls. |
| `medium` | `gemini-4-carbon` (default), `gemini-4-neon`, `gemini-helium`, `gemini-3.5-flash-lite` | Balanced | Default for Carbon. Good fit on Neon and Helium for interactive coding and live UI prototyping. |
| `high` | `gemini-4-neon` (default), `gemini-helium` (default), `gemini-4-carbon`, `gemini-3.5-flash-lite` | Deeper multi-step reasoning | Default on Neon and Helium for coding, agents, and multimodal work. Maximum depth on Carbon. |
| `xhigh` | `gemini-4-neon`, `gemini-helium` | Most tokens, deepest reasoning | Hard multi-step coding and agent problems where `high` isn't enough. |

Run your evaluations across all supported levels with `max_output_tokens` set to at least 65,536 so the limit doesn't cut answers short. Then pick the lowest `thinking_level` that passes your quality bar. Keep `xhigh` (on `gemini-4-neon` and `gemini-helium`) for hard multi-step problems where `high` isn't enough, since `xhigh` increases latency and token use.

### Lower cost and latency with inference options {#inference-options}

Once you pick a model and thinking level, use these API options to match your production budget and latency targets:

* **[Implicit context caching](/docs/caching):** Runs by default on Gemini 4 prompts of at least 4,096 tokens and discounts cached input tokens by 95%. Place shared system instructions, tool definitions, and reference documents at the start of your prompt to maximize cache hits.
* **[Flex inference](/docs/flex-inference) and [Batch API](/docs/batch-api):** Cut token costs by 50% for offline evaluations, dataset processing, and non-urgent multi-step agent runs.
* **[Priority inference](/docs/priority-inference):** Route user-facing production traffic to non-sheddable compute queues for consistent low latency under peak load.

See [Optimization and inference](/docs/optimization) for a side-by-side comparison of service tiers.

## Specialized and media models {#specialized-models}

For scoring, media generation, real-time audio, embeddings, or robotics, use a purpose-built model. Each guide covers its model options.

| Workload | Start with |
| :--- | :--- |
| Classification, routing, and scoring | [`gemini-decision-2`](/docs/decisions-api) |
| Image generation and editing | [`gemini-nano-banana-3`](/docs/image-generation) |
| Video generation and editing | [`gemini-omni-1.2-flash`](/docs/omni) |
| Real-time voice and video agents (production) | [`gemini-live-1`](/docs/live-api) |
| Full-duplex audiovisual peers | [`gemini-live-duplex-1`](/docs/live-api/duplex) |
| Real-time speech-to-speech translation | [`gemini-4-live-translate`](/docs/live-api/live-translate) |
| Text-to-speech | [`gemini-3.8-flash-tts`](/docs/speech-generation) |
| Speech-to-text | [`gemini-transcribe-1`](/docs/transcribe), [`gemini-transcribe-live-1`](/docs/live-api/live-transcribe) |
| Multimodal embeddings | [`gemini-embedding-2`](/docs/embeddings) |
| Music generation and editing | [`lyria-4`](/docs/music-generation) (or [`lyria-3.5`](/docs/models/lyria-3.5) for image-to-music) |
| Robotics | [`gemini-robotics-er-2-preview`](/docs/robotics-overview) |
| Managed agents | [Antigravity](/docs/antigravity-agent), [Deep Research](/docs/deep-research) |

See [All models](/docs/models) for the full list.

## Upgrade from earlier Gemini models {#upgrade-paths}

Use these targets when upgrading from deprecated or earlier Gemini models. Check [Deprecations](/docs/deprecations) for shutdown and automatic routing dates.

| Current model | Recommended upgrade | Migration guide |
| :--- | :--- | :--- |
| `gemini-4-argon` | `gemini-4-carbon` (or `gemini-4-neon` for faster responses) | [Migrate from Gemini 4 Argon](/docs/whats-new-gemini-4-carbon#migrate-from-gemini-4-argon) |
| `gemini-4-hydrogen` | `gemini-helium` | [Migrate from Gemini 4 Hydrogen](/docs/whats-new-gemini-helium#migrate-from-gemini-4-hydrogen) |
| `gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3-flash-preview` | `gemini-helium` | [Migrate from Gemini 3.8 Flash and earlier](/docs/whats-new-gemini-helium#migrate-from-gemini-3-8-flash) |
| `gemini-3.1-pro-preview` | `gemini-4-neon` (or `gemini-4-carbon` for your hardest problems) | [Gemini 4 Neon migration checklist](/docs/whats-new-gemini-4-neon#migration-checklist) |
| `gemini-3.1-flash-lite` | `gemini-3.5-flash-lite` | [Migrate to Gemini 3.5 Flash-Lite](/docs/whats-new-gemini-3.6#migrate-to-gemini-3-5-flash-lite) |
| `gemini-2.5-pro` | `gemini-helium` (or `gemini-4-carbon` for your hardest problems) | [Migrate from Gemini 3.8 Flash and earlier](/docs/whats-new-gemini-helium#migrate-from-gemini-3-8-flash) |
| `gemini-2.5-flash`, `gemini-2.5-flash-lite` | `gemini-helium` or `gemini-3.5-flash-lite` | [Migrate from Gemini 3.8 Flash and earlier](/docs/whats-new-gemini-helium#migrate-from-gemini-3-8-flash) |
| `gemini-3.5-transcribe`, `gemini-3.5-transcribe-live` | `gemini-transcribe-1` or `gemini-transcribe-live-1` | [Gemini Transcribe 1](/docs/models/gemini-transcribe-1#migrating), [Gemini Transcribe Live 1](/docs/models/gemini-transcribe-live-1#migrating) |
| `gemini-decision-1` | `gemini-decision-2` | [Model calibration and migration](/docs/decisions-api#calibration-migration) |
| `gemini-3.8-live`, `gemini-3.8-live-extended-thinking`, `gemini-4-live` | `gemini-live-1` | [Gemini Live 1 migration guide](/docs/models/gemini-live-1#migrating) |

## What's next {#whats-next}

* Compare model specs and launch AI Studio playgrounds on [Latest Gemini models](/docs/latest-model).
* Browse the full endpoint catalog on [All models](/docs/models).
* Configure `thinking_level` and thought summaries in the [Thinking guide](/docs/thinking).
* Review [Optimization and inference](/docs/optimization), [Pricing](/docs/pricing), and [Rate limits](/docs/rate-limits).
