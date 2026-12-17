> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# What's new in Gemini 3.6 Flash and 3.5 Flash-Lite

Gemini 3.6 Flash (`gemini-3.6-flash`) and Gemini 3.5 Flash-Lite
(`gemini-3.5-flash-lite`) are previous-generation releases in the Gemini 3
series and remain available for production use. For our newest Flash model, see
[Gemini 3.8 Flash](/docs/whats-new-gemini-3.8).

* **Gemini 3.6 Flash**: Stronger performance on complex agentic and multimodal tasks while reducing token usage, at a lower price point than 3.5 Flash.
* **Gemini 3.5 Flash-Lite**: The fastest, lowest-cost model in the 3.5 family. Outperforms prior Flash-Lite generations for high-throughput execution.

This guide explains what was introduced in each model, what API changes affect
your code, and how to migrate.

> **Note:**
>
> You can automate this migration with a coding agent that supports [skills](/docs/coding-agents#gemini-api-dev) (like Antigravity).

Gemini 3.6 Flash

1. Install the skill:

   ```bash
   npx skills add google-gemini/gemini-skills --skill gemini-interactions-api --global
   ```

2. Apply the skill:

   ```bash
   /gemini-interactions-api migrate my app to Gemini 3.6 Flash
   ```


Gemini 3.5 Flash-Lite

1. Install the skill:

   ```bash
   npx skills add google-gemini/gemini-skills --skill gemini-interactions-api --global
   ```

2. Apply the skill:

   ```bash
   /gemini-interactions-api migrate my app to Gemini 3.5 Flash-Lite
   ```


## New models {#new-models}

| Model | Model ID | Default thinking level | Pricing | Description |
| :--- | :--- | :---: | --- | :--- |
| Gemini 3.6 Flash | `gemini-3.6-flash` | `medium` | See [Gemini 3.6 Flash pricing](/docs/whats-new-gemini-3.6#pricing-gemini-3.6-flash) below. | Balances speed with intelligence for agentic and multimodal tasks. |
| Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | `minimal` | See [Gemini 3.5 Flash-Lite pricing](/docs/whats-new-gemini-3.6#pricing-gemini-3.5-flash-lite) below. | The fastest, lowest-cost 3.5 model for high-throughput execution. |

Both models support the 1M token context window, 64k max output tokens, thinking, and the full suite of built-in tools including [Computer Use](/docs/computer-use).

For complete specs, see the model pages:

* [Gemini 3.6 Flash model page](/docs/models/gemini-3.6-flash)
* [Gemini 3.5 Flash-Lite model page](/docs/models/gemini-3.5-flash-lite)

For full pricing details, see the [pricing section](/docs/whats-new-gemini-3.6#pricing) below or the [pricing page](/docs/pricing).

## Quickstart {#quickstart}

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-3.6-flash",
    input="Write a three.js script that renders an interactive 3D robot."
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-3.6-flash",
    input: "Write a three.js script that renders an interactive 3D robot.",
  });
  console.log(interaction.output_text);
}

await main();
```

REST

```bash
curl "https://generativelanguage.googleapis.com/v1beta/interactions"   -H "x-goog-api-key: $GEMINI_API_KEY"   -H 'Content-Type: application/json'   -X POST   -d '{
    "model": "gemini-3.6-flash",
    "input": {
      "parts": [{"text": "Write a three.js script that renders an interactive 3D robot."}]
    }
  }'
```

## What's new in Gemini 3.6 Flash {#whats-new-gemini-3-6-flash}

* **Token and turn reduction:** Completes multi-step workflows with fewer reasoning steps, conversational turns, and tool calls than Gemini 3.5. It also reduces execution loop spiraling.
* **Improved code generation:** Produces higher quality production-ready code with fewer unwanted edits and fewer debugging loops.
* **Better instruction following**: Reduces unwanted file changes during diagnostic tasks.
* **Strong multimodal and spatial reasoning:** Improved performance on chart interpretation, visual blueprint conversion, and multi-element web layout generation.
* **Upfront programmatic inspection:** Prefers running diagnostic code scripts before making changes more frequently than Gemini 3.5 Flash. This improves accuracy on complex tasks, but can add extra exploratory steps on routine frontend work.
* **Computer Use support:** Supported as a built-in tool for agentic UI automation.
* **UI styling preference**: Better at creating functional code, though human evaluators preferred earlier models for visual layout and styling. You can mitigate this by providing explicit design guidelines.
* **Default thinking effort (medium):** Uses the same `medium` default thinking level as Gemini 3.5 Flash.
* **Reduced pricing**: Lower output token costs than 3.5 Flash (see [Gemini 3.6 Flash pricing](/docs/whats-new-gemini-3.6#pricing-gemini-3.6-flash)).

## What's new in Gemini 3.5 Flash-Lite {#whats-new-gemini-3-5-flash-lite}

* **Reduced task execution latency:** Highest throughput in the 3.5 family for high-volume data parsing and document extraction.
* **Enhanced reasoning and multimodal performance:** Strong migration path from Gemini 2.5 Flash, with higher scores on reasoning tasks like HLE (18.0% versus 11.0%) and multimodal benchmarks like CharXIV (74.5% versus 63.7%).
* **Subagent orchestration and tool reliability:** Improves tool execution reliability for code execution, search, and MCP workflows. Increase the thinking level for autonomous planning and complex subagent tasks.
* **Improved document understanding:** Improves accuracy on document parsing and structured data extraction. Experiment with both minimal and high thinking levels depending on document complexity.
* **Interactive web coding and tabular data processing:** Performs strongly on frontend JavaScript and tabular data processing by planning using lightweight code execution.
* **Chatbot and persona persistence:** Stronger multi-turn instruction following and persona consistency over Gemini 3.1 Flash-Lite.
* **Computer Use support:** Supported as a built-in tool for agentic UI automation.

## Choosing the right Flash or Flash-Lite model {#choosing-the-right-flash-model}

Use this table to select the right model and migration path for your workloads.

Both models require removing deprecated sampling parameters (`temperature`, `top_p`, `top_k`) and prefilled model turns. See [API changes](/docs/whats-new-gemini-3.6#api-changes-and-parameter-updates) for details.

| Model | Primary use cases | Recommended migration target |
| :--- | :--- | :--- |
| **Gemini 3.6 Flash** (`gemini-3.6-flash`) | Code generation, spatial/multimodal reasoning, multi-step agentic workflows | **Gemini 3.5 Flash**, **Gemini 3 Flash (Preview)**, or **Gemini 3.1 Pro** |
| **Gemini 3.5 Flash-Lite** (`gemini-3.5-flash-lite`) | Autonomous subagent execution, high-volume data analysis and document extraction, structured JSON parsing | **Gemini 3.1 Flash-Lite** or **Gemini 2.5 Flash** |

## Antigravity agent support {#updated-antigravity-agent}

Gemini 3.6 Flash introduced support for the [Antigravity agent](/docs/antigravity-agent) in Gemini Managed Agents.

For current code samples and the latest default agent configuration, see the [Antigravity agent guide](/docs/antigravity-agent) and the [Gemini 3.8 Flash guide](/docs/whats-new-gemini-3.8#updated-antigravity-agent).

## API changes and parameter updates {#api-changes-and-parameter-updates}

Starting with Gemini 3.6 Flash and Gemini 3.5 Flash-Lite, the following API changes apply to these models and all future Gemini model releases.

* **Sampling parameter deprecation**: `temperature`, `top_p`, and `top_k` are deprecated. The Interactions API silently ignores in-range `temperature` and `top_p` values with HTTP `200` and no warning. Passing `top_k` or out-of-range values returns `400`. Future models may return `400` for any custom value.
* **Prefilled model turn validation**: Prefilling model turns is no longer supported. If the last non-empty turn in the request is a `model` turn, the API returns a `400` error.

The following sections provide detailed explanations and code samples for each API change.

### 1. Sampling parameter deprecation (temperature, top_p, top_k) {#sampling-parameter-deprecation}

Gemini 3.5 Flash, Gemini 3.5 Flash-Lite, Gemini 3.6 Flash, Gemini 3.7 Flash, Gemini 3.8 Flash, and all Gemini 4 models deprecate `temperature`, `top_p`, and `top_k`. The Interactions API silently ignores in-range `temperature` and `top_p` values with HTTP `200` and no warning. Passing `top_k` or out-of-range values returns HTTP `400`. Future models may return HTTP `400` for any custom value. **Remove these parameters from all requests.**

```python
# ⚠️ Remove these parameters (deprecated)
generation_config = {
     "temperature": 0.7,
     "top_p": 0.9,
     "top_k": 40,
}
```

To improve determinism, define a system instruction with explicit rules for your
specific use case.

### 2. Prefilled model turn validation {#prefilled-model-turn-validation}

API requests ending with a non-empty model role turn are disallowed and return an **HTTP 400 Error**.

#### ⚠️ Avoid {#prefill-avoid}

In legacy `generateContent` or raw REST payloads, ending with a model role turn
is now disallowed:

```json
/* ❌ DO NOT: End payload contents with a 'model' role turn */
{
  "contents": [
    {"role": "user", "parts": [{"text": "Translate 'Hello world' to Spanish."}]},
    {"role": "model", "parts": [{"text": "Translation:"}]}  /* ❌ Returns error */
  ]
}
```

#### ✅ Recommended Migration (Interactions API) {#prefill-recommended-migration}

In the Interactions API, model turns are not manually prefilled. If your application previously prefilled a model turn to suppress preambles or force JSON formatting, use system_instruction or [Structured outputs](/docs/structured-output) instead.

```python
# ✅ RECOMMENDED: Use system_instruction in the Interactions API to specify output format
interaction = client.interactions.create(
    model="gemini-3.6-flash",
    input="Translate 'Hello world' to Spanish.",
    system_instruction="Output only the translation without introductory text.",
)
```

## Migration checklist {#migration-checklist}

> **Note:**
>
> You can automate this migration with a coding agent that supports [skills](/docs/coding-agents#gemini-api-dev) (like Antigravity).

Gemini 3.6 Flash

1. Install the skill:

   ```bash
   npx skills add google-gemini/gemini-skills --skill gemini-interactions-api --global
   ```

2. Apply the skill:

   ```bash
   /gemini-interactions-api migrate my app to Gemini 3.6 Flash
   ```


Gemini 3.5 Flash-Lite

1. Install the skill:

   ```bash
   npx skills add google-gemini/gemini-skills --skill gemini-interactions-api --global
   ```

2. Apply the skill:

   ```bash
   /gemini-interactions-api migrate my app to Gemini 3.5 Flash-Lite
   ```


### Migrate to gemini-3.6-flash {#migrate-to-gemini-3-6-flash}

* **Update Model ID:** Change your target model string to `gemini-3.6-flash`.
* **Apply parameter updates:** Remove deprecated sampling parameters (`temperature`, `top_p`, `top_k`), `candidate_count` (unsupported in Gemini 3 and later), and prefilled model turns as detailed in [API changes and parameter updates](/docs/whats-new-gemini-3.6#api-changes-and-parameter-updates).
* **Configure thinking level:** Replace `thinking_budget` with `thinking_level` (`"medium"` or `"high"`).
* **Audit function calling:**
  * Place multimodal assets inside the response payload.
  * Format inline instructions using `\n\n`.
  * If you see `Malformed_Function_Call` errors tied to pre-tool text, see [Workarounds for pre-tool text requirements](/docs/function-calling#workarounds-for-pre-tool-text-requirements).

*   **Baseline Gemini 3.x requirements:** For SDK updates and thought signature
    preservation, see [Thought signatures](/docs/thinking#signatures).

### Migrate to gemini-3.5-flash-lite {#migrate-to-gemini-3-5-flash-lite}

* **Update Model ID:** Change your target model string to `gemini-3.5-flash-lite`.
* **Configure thinking effort level:**
  * For high-volume extraction, routing, or classification: leave `thinking_level` at `"minimal"` (default) for maximum throughput.
  * For autonomous subagents with tool calls, code execution, or multi-step reasoning: set `thinking_level` to `"medium"` or `"high"` to prevent premature tool termination.

* **Remove deprecated parameters and validate function calling:** Apply the [same rules as 3.6 Flash](/docs/whats-new-gemini-3.6#migrate-to-gemini-3-6-flash).
*   **Baseline Gemini 3.x requirements:** Refer to
    [Thought signatures](/docs/thinking#signatures).

## Pricing {#pricing}

### Gemini 3.6 Flash {#pricing-gemini-3.6-flash}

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

$0.75 through December 31, 2026.   
$1.50 starting January 1, 2027.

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

$3.75 through December 31, 2026.   
$7.50 starting January 1, 2027.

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

$0.075 through December 31, 2026.   
$0.15 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

$0.375 through December 31, 2026.   
$0.75 starting January 1, 2027.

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

$1.875 through December 31, 2026.   
$3.75 starting January 1, 2027.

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

$0.0375 through December 31, 2026.   
$0.075 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

$0.375 through December 31, 2026.   
$0.75 starting January 1, 2027.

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

$1.875 through December 31, 2026.   
$3.75 starting January 1, 2027.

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

$0.0375 through December 31, 2026.   
$0.075 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

$1.35 through December 31, 2026.   
$2.70 starting January 1, 2027.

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

$6.75 through December 31, 2026.   
$13.50 starting January 1, 2027.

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

$0.135 through December 31, 2026.   
$0.27 starting January 1, 2027.   
$0.50 / 1,000,000 tokens per hour (storage price) through December 31, 2026.   
$1.00 / 1,000,000 tokens per hour (storage price) starting January 1, 2027.

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

** Can be tested in Google AI Studio.

### Gemini 3.5 Flash-Lite {#pricing-gemini-3.5-flash-lite}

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

$0.30 (text / image / video / audio)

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

$2.50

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

$0.03    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

** Can be tested in Google AI Studio.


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

Free of charge

</th>
<th>

$0.15 (text / image / video / audio)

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

$1.25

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

$0.015    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

** Can be tested in Google AI Studio.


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

$0.15 (text / image / video / audio)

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

$1.25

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

$0.02    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

** Can be tested in Google AI Studio.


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

$0.54 (text / image / video / audio)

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

$4.50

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

$0.05    
$1.00 / 1,000,000 tokens per hour (storage price)

</td>
</tr>
<tr>
<td>

Grounding with Google Search*

</td>
<td>

Not available**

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

Not available**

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

** Can be tested in Google AI Studio.


## Other models {#other-models}

*   [Choosing a model](/docs/choosing-a-model)
*   [Latest Gemini models](/docs/latest-model)
*   [Gemini 4 Neon](/docs/whats-new-gemini-4-neon)
*   [Gemini 4 Hydrogen](/docs/whats-new-gemini-4-hydrogen)
*   [Gemini 4 Carbon](/docs/whats-new-gemini-4-carbon)
*   [Gemini 3.8 Flash](/docs/whats-new-gemini-3.8)
*   [See all models](/docs/models)

## What's next {#whats-next}

* Review API specs on the [Models Overview](/docs/models).
* Explore multi-agent orchestration in the [Interactions API Guide](/docs/interactions-overview).
* Test and refine prompts in [Google AI Studio](https://aistudio.google.com/).
