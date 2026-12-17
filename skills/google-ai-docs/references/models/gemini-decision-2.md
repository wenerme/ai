> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Gemini Decision 2

Gemini Decision 2 is a specialized multimodal model built for the
[Decisions API](/docs/decisions-api). Compared with Gemini Decision 1, it
delivers higher accuracy and lower latency at the same price, extends yes/no
(`noul`) probabilities across the full 0 to 1 range, and uses spread-aware
confidence for rubric scoring (`score`). It evaluates typed questions over
text, images, video, audio, and PDFs in a single prefill pass with zero output
tokens.

Use Gemini Decision 2 for request routing, policy checks across many rules at
once, candidate scoring against a rubric, tool selection, and low-latency
classification over live media streams. A single request can evaluate up to
1,000 independent questions over shared input up to 262,144 tokens:

*   **Yes/no (`noul`):** Returns a calibrated probability from 0 to 1 and a
    confidence score.
*   **Single-select (`choice`):** Evaluates 2 to 255 options and returns the top
    option, per-option probabilities, and confidence.
*   **Rubric rating (`score`):** Evaluates 2 to 255 ordered rubric levels and
    returns the probability-weighted expected score, per-level probabilities,
    and a spread-aware confidence score.

[View documentation](/docs/decisions-api)

## Quickstart {#quickstart}

Evaluate a yes/no question and a routing choice over the same customer message
in one call:

Python

```python
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

result = client.decisions.create(
    model="gemini-decision-2",
    input="The blue mug I ordered on Monday arrived cracked on Wednesday.",
    questions={
        "is_damaged": {
            "type": "noul",
            "instructions": "Did the item arrive damaged?",
        },
        "queue": {
            "type": "choice",
            "instructions": "Which support queue should handle this message?",
            "criteria": {
                "billing": "Payment, invoice, or refund questions.",
                "replacements": "Damaged, missing, or wrong items.",
                "general": "Product questions and account updates.",
            },
        },
    },
)

damaged = result.answers["is_damaged"]
queue = result.answers["queue"]
print(f"P(damaged)={damaged.noul:.2f} queue={queue.choice}")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiVersion: "v1beta" });

const result = await ai.decisions.create({
  model: "gemini-decision-2",
  input: "The blue mug I ordered on Monday arrived cracked on Wednesday.",
  questions: {
    is_damaged: {
      type: "noul",
      instructions: "Did the item arrive damaged?",
    },
    queue: {
      type: "choice",
      instructions: "Which support queue should handle this message?",
      criteria: {
        billing: "Payment, invoice, or refund questions.",
        replacements: "Damaged, missing, or wrong items.",
        general: "Product questions and account updates.",
      },
    },
  },
});

const damaged = result.answers?.is_damaged;
const queue = result.answers?.queue;
if (damaged?.type === "noul" && queue?.type === "choice") {
  console.log(`P(damaged)=${damaged.noul} queue=${queue.choice}`);
}
```

REST

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/decisions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-decision-2",
    "input": "The blue mug I ordered on Monday arrived cracked on Wednesday.",
    "questions": {
      "is_damaged": {
        "type": "noul",
        "instructions": "Did the item arrive damaged?"
      },
      "queue": {
        "type": "choice",
        "instructions": "Which support queue should handle this message?",
        "criteria": {
          "billing": "Payment, invoice, or refund questions.",
          "replacements": "Damaged, missing, or wrong items.",
          "general": "Product questions and account updates."
        }
      }
    }
  }'
```

## Documentation {#documentation}

Visit the [Decisions API](/docs/decisions-api) guide for request schemas,
criteria design, multimodal inputs, and
[migration notes from Gemini Decision 1](/docs/decisions-api#calibration-migration).
See [Pricing](/docs/models/gemini-decision-2#pricing) and
[Rate limits](/docs/rate-limits#gemini-decision-2) for billing and quota tiers.

## Sample apps {#sample-apps}

Explore interactive sample apps in Google AI Studio built with the Decisions API:

*   [Decisions Playground](https://aistudio.google.com/apps/bundled/gemini-decisions-api-playground):
    Test yes/no, choice, and score questions interactively on custom text and
    media inputs.
*   [Doorstep Parcels](https://aistudio.google.com/apps/bundled/doorstep-parcels-qa):
    Classify delivery photos for package condition and placement using
    calibrated probabilities.
*   [Find the Zookeeper](https://aistudio.google.com/apps/bundled/find-the-zoo-keeper):
    Evaluate visual attributes across scene candidates in a single pass.

## gemini-decision-2 {#gemini-decision-2}

<table>
<thead>
<tr>
<th>

Property

</th>
<th>

Description

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Model code

</th>
<th>

`gemini-decision-2`

</th>
</tr>
<tr>
<td>

Supported data types

</td>
<td>

**Inputs**
Text, Image, Video, Audio, and PDF

**Output**
Calibrated probabilities (yes/no, choice, and score, with 0 output tokens)

</td>
</tr>
<tr>
<td>

Token limits[[*]](/docs/tokens)

</td>
<td>

**Input token limit**
262,144

**Output token limit**
0 (up to 1,000 questions per request)

</td>
</tr>
<tr>
<td>

Capabilities

</td>
<td>

[**Calibrated decisions**](/docs/decisions-api)

supported

**Audio generation**

not-supported

**Batch API**

not-supported

**Caching**

not-supported

**Code execution**

not-supported

**Computer use**

not-supported

**File search**

not-supported

**Flex inference**

not-supported

**Function calling**

not-supported

**Grounding with Google Maps**

not-supported

**Image generation**

not-supported

**Live API**

not-supported

**Priority inference**

not-supported

**Search grounding**

not-supported

**Structured outputs**

not-supported

**Text generation**

not-supported

**Thinking**

not-supported

**URL context**

not-supported

</td>
</tr>
<tr>
<td>

Versions

</td>
<td>

Read the [model version patterns](/docs/models#model-versions) for more details.

*   `gemini-decision-2`

</td>
</tr>
<tr>
<td>

Latest update

</td>
<td>

December 2026

</td>
</tr>
<tr>
<td>

Rate limits

</td>
<td>

[Rate limits](/docs/rate-limits#gemini-decision-2)

</td>
</tr>
<tr>
<td>

Pricing

</td>
<td>

See [Pricing](/docs/models/gemini-decision-2#pricing) below.

</td>
</tr>
</tbody>
</table>

## Pricing {#pricing}

Each request bills shared input tokens once, regardless of question count. Each
question adds tokens for its own instructions, criteria, and formatting, and
generates zero output tokens. [Batch API](/docs/batch-api) isn't supported.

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

Input price (text, image, video, audio, PDF)

</th>
<th>

Free of charge

</th>
<th>

$0.10

</th>
</tr>
<tr>
<td>

Output price

</td>
<td>

Not applicable (0 output tokens)

</td>
<td>

Not applicable (0 output tokens)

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

Not available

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
