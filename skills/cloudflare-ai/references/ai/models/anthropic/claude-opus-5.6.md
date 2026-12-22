---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Claude Opus 5.6 is Anthropic's model for long-running agentic coding and knowledge work. It combines a one million token context window with adaptive thinking that is always on and a 128K token maximum output.
title: Claude Opus 5.6
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Anthropic logo](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-9001490b567aa2dc.svg)![Anthropic logo](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-dark-1a8cb0f898489f73.svg)

# Claude Opus 5.6

Text Generation • Anthropic

Model ID

`anthropic/claude-opus-5.6` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Claude Opus 5.6 is Anthropic's model for long-running agentic coding and knowledge work. It combines a one million token context window with adaptive thinking that is always on and a 128K token maximum output.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 1,000,000 tokens |
| Terms and License | [link ↗](https://www.anthropic.com/legal/commercial-terms) |
| More information | [link ↗](https://platform.claude.com/docs/en/models/opus-5-6/overview) |
| Request formats | Anthropic Messages |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Cache write | Output |
| --- | --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-9001490b567aa2dc.svg)![](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-dark-1a8cb0f898489f73.svg) [Anthropic ↗](https://www.anthropic.com/) | `anthropic` | $4.00 | $0.20 | $5.00 | $20.00 |
| ![](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg) [Google ↗](https://ai.google/) | `google-vertex-ai` | $4.00 | $0.20 | $5.00 | $20.00 |
| aws-bedrock | `aws-bedrock` | $4.00 | $0.20 | $5.00 | $20.00 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'anthropic/claude-opus-5.6',
  {
    max_tokens: 1024,
    messages: [{ content: 'What are the three laws of thermodynamics?', role: 'user' }],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-opus-5.6",
  "max_tokens": 1024,
  "messages": [
    {
      "content": "What are the three laws of thermodynamics?",
      "role": "user"
    }
  ]
}'
```

```
# The Laws of Thermodynamics

**First Law (Conservation of Energy)**
Energy cannot be created or destroyed, only transferred or converted from one form to another. For a closed system:

ΔU = Q − W

where ΔU is the change in internal energy, Q is the heat added to the system, and W is the work done by the system.

*Example:* A car engine converts chemical energy in fuel into motion and heat, but the total energy stays the same.

**Second Law (Entropy Increases)**
The total entropy of an isolated system never decreases over time. It increases in irreversible processes and stays constant only in ideal reversible ones. As a consequence:
- Heat flows spontaneously from hot to cold, not the reverse.
- No heat engine can convert heat into work with 100% efficiency.

*Example:* Hot coffee cools to room temperature, but never spontaneously reheats itself by drawing heat from the cooler air.

**Third Law (Absolute Zero)**
As a system's temperature approaches absolute zero (0 K, or −273.15 °C), its entropy approaches a constant minimum value, which is zero for a perfect crystal. A related consequence is that absolute zero cannot be reached in a finite number of steps.

*Example:* Laboratories have cooled matter to within billionths of a degree of absolute zero or less, but never exactly to it.

## The "Zeroth" Law
There is also a fourth law, named later but considered more fundamental: if two systems are each in thermal equilibrium with a third, they are in equilibrium with each other. This is what makes temperature a meaningful, measurable quantity, and why thermometers work.

## A Popular Humorous Summary
1. You can't win (you can't get more energy out than you put in).
2. You can't break even (some energy always becomes unavailable for work).
3. You can't quit the game (you can't reach absolute zero).
```

```json
{
  "model": "claude-opus-5-6",
  "id": "msg_011CiFX8wsHNqupBCPVwiw2Q",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "text",
      "text": "# The Laws of Thermodynamics\n\n**First Law (Conservation of Energy)**\nEnergy cannot be created or destroyed, only transferred or converted from one form to another. For a closed system:\n\nΔU = Q − W\n\nwhere ΔU is the change in internal energy, Q is the heat added to the system, and W is the work done by the system.\n\n*Example:* A car engine converts chemical energy in fuel into motion and heat, but the total energy stays the same.\n\n**Second Law (Entropy Increases)**\nThe total entropy of an isolated system never decreases over time. It increases in irreversible processes and stays constant only in ideal reversible ones. As a consequence:\n- Heat flows spontaneously from hot to cold, not the reverse.\n- No heat engine can convert heat into work with 100% efficiency.\n\n*Example:* Hot coffee cools to room temperature, but never spontaneously reheats itself by drawing heat from the cooler air.\n\n**Third Law (Absolute Zero)**\nAs a system's temperature approaches absolute zero (0 K, or −273.15 °C), its entropy approaches a constant minimum value, which is zero for a perfect crystal. A related consequence is that absolute zero cannot be reached in a finite number of steps.\n\n*Example:* Laboratories have cooled matter to within billionths of a degree of absolute zero or less, but never exactly to it.\n\n## The \"Zeroth\" Law\nThere is also a fourth law, named later but considered more fundamental: if two systems are each in thermal equilibrium with a third, they are in equilibrium with each other. This is what makes temperature a meaningful, measurable quantity, and why thermometers work.\n\n## A Popular Humorous Summary\n1. You can't win (you can't get more energy out than you put in).\n2. You can't break even (some energy always becomes unavailable for work).\n3. You can't quit the game (you can't reach absolute zero)."
    }
  ],
  "container": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "stop_details": null,
  "usage": {
    "input_tokens": 22,
    "cache_creation_input_tokens": 0,
    "cache_read_input_tokens": 0,
    "cache_creation": {
      "ephemeral_5m_input_tokens": 0,
      "ephemeral_1h_input_tokens": 0
    },
    "output_tokens": 625,
    "output_tokens_details": {
      "thinking_tokens": 0
    },
    "service_tier": "standard",
    "inference_geo": "global",
    "speed": "standard"
  },
  "diagnostics": null
}
```

## Examples

<details>

<summary>**With System Message** — Using a system message to set context</summary>



```ts
const response = await env.AI.run(
  'anthropic/claude-opus-5.6',
  {
    max_tokens: 1024,
    messages: [{ content: 'How do I read a JSON file in Python?', role: 'user' }],
    system: 'You are a helpful coding assistant specializing in Python.',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-opus-5.6",
  "max_tokens": 1024,
  "messages": [
    {
      "content": "How do I read a JSON file in Python?",
      "role": "user"
    }
  ],
  "system": "You are a helpful coding assistant specializing in Python."
}'
```

````
Use the built-in `json` module:

```python
import json

with open("data.json", "r", encoding="utf-8") as f:
    data = json.load(f)

print(data)
```

`json.load()` parses the file into the matching Python types: JSON objects become dictionaries, arrays become lists, `true`/`false` become `True`/`False`, and `null` becomes `None`.

**Accessing values**

If `data.json` contains:

```json
{
  "name": "Alice",
  "skills": ["Python", "SQL"]
}
```

you can read it like this:

```python
print(data["name"])        # Alice
print(data["skills"][0])   # Python
print(data.get("email"))   # None (no KeyError if the key is missing)
```

**Handling errors**

```python
import json

try:
    with open("data.json", "r", encoding="utf-8") as f:
        data = json.load(f)
except FileNotFoundError:
    print("File not found.")
except json.JSONDecodeError as e:
    print(f"Invalid JSON: {e}")
```

**Using `pathlib`**

```python
import json
from pathlib import Path

data = json.loads(Path("data.json").read_text(encoding="utf-8"))
```

**Common points of confusion**

- `json.load(f)` reads from a file object, while `json.loads(s)` parses a string.
- If each line of the file is a separate JSON object (JSON Lines, often `.jsonl`), parse it line by line:

```python
with open("data.jsonl", "r", encoding="utf-8") as f:
    records = [json.loads(line) for line in f if line.strip()]
```

- If you get an "Unexpected UTF-8 BOM" error, open the file with `encoding="utf-8-sig"`.
````

```json
{
  "model": "claude-opus-5-6",
  "id": "msg_011CiFX9PTAhWHJXu8wEqPPE",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "text",
      "text": "Use the built-in `json` module:\n\n```python\nimport json\n\nwith open(\"data.json\", \"r\", encoding=\"utf-8\") as f:\n    data = json.load(f)\n\nprint(data)\n```\n\n`json.load()` parses the file into the matching Python types: JSON objects become dictionaries, arrays become lists, `true`/`false` become `True`/`False`, and `null` becomes `None`.\n\n**Accessing values**\n\nIf `data.json` contains:\n\n```json\n{\n  \"name\": \"Alice\",\n  \"skills\": [\"Python\", \"SQL\"]\n}\n```\n\nyou can read it like this:\n\n```python\nprint(data[\"name\"])        # Alice\nprint(data[\"skills\"][0])   # Python\nprint(data.get(\"email\"))   # None (no KeyError if the key is missing)\n```\n\n**Handling errors**\n\n```python\nimport json\n\ntry:\n    with open(\"data.json\", \"r\", encoding=\"utf-8\") as f:\n        data = json.load(f)\nexcept FileNotFoundError:\n    print(\"File not found.\")\nexcept json.JSONDecodeError as e:\n    print(f\"Invalid JSON: {e}\")\n```\n\n**Using `pathlib`**\n\n```python\nimport json\nfrom pathlib import Path\n\ndata = json.loads(Path(\"data.json\").read_text(encoding=\"utf-8\"))\n```\n\n**Common points of confusion**\n\n- `json.load(f)` reads from a file object, while `json.loads(s)` parses a string.\n- If each line of the file is a separate JSON object (JSON Lines, often `.jsonl`), parse it line by line:\n\n```python\nwith open(\"data.jsonl\", \"r\", encoding=\"utf-8\") as f:\n    records = [json.loads(line) for line in f if line.strip()]\n```\n\n- If you get an \"Unexpected UTF-8 BOM\" error, open the file with `encoding=\"utf-8-sig\"`."
    }
  ],
  "container": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "stop_details": null,
  "usage": {
    "input_tokens": 40,
    "cache_creation_input_tokens": 0,
    "cache_read_input_tokens": 0,
    "cache_creation": {
      "ephemeral_5m_input_tokens": 0,
      "ephemeral_1h_input_tokens": 0
    },
    "output_tokens": 587,
    "output_tokens_details": {
      "thinking_tokens": 0
    },
    "service_tier": "standard",
    "inference_geo": "global",
    "speed": "standard"
  },
  "diagnostics": null
}
```

</details>

<details>

<summary>**Creative Writing with High Effort** — Use adaptive thinking with high effort for deeper reasoning.</summary>



```ts
const response = await env.AI.run(
  'anthropic/claude-opus-5.6',
  {
    max_tokens: 2048,
    messages: [
      {
        content: 'Write a short story opening about a detective finding an unusual clue.',
        role: 'user',
      },
    ],
    output_config: { effort: 'high' },
    thinking: { type: 'adaptive' },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-opus-5.6",
  "max_tokens": 2048,
  "messages": [
    {
      "content": "Write a short story opening about a detective finding an unusual clue.",
      "role": "user"
    }
  ],
  "output_config": {
    "effort": "high"
  },
  "thinking": {
    "type": "adaptive"
  }
}'
```

```
The dead man had alphabetized everything: his spices, his records, even the takeout menus in the drawer beside the stove. So when Detective Mara Voss found the grandfather clock stuffed with birdseed, she stopped and set down her coffee.

"That's not in the report," she said.

Officer Dunleavy leaned over her shoulder. "Maybe he liked birds."

"Look around. Do you see a cage? A feeder? A window that opens?" She crouched and let a handful of millet sift through her gloved fingers. It was fresh, still dusty and sweet-smelling, packed so tightly around the pendulum that the clock had stopped at 4:17. The coroner had put the time of death closer to midnight.

Someone had wanted the clock silent hours before Arthur Pell died. Or Arthur had.

She reached deeper, up to the elbow, until her fingertips brushed something that wasn't seed. She drew it out slowly, grain spilling across the immaculate floorboards.

It was a small brass leg band, the kind used on homing pigeons. Engraved along its curve, in letters so fine she had to tilt it toward the lamp, were a serial number and two words.

*VOSS LOFT.*

The room seemed to contract around her. Her father had kept pigeons on the roof of their building on Calder Street, forty-one of them, each banded by hand at the kitchen table while she held the pliers. He had released them all on the morning he disappeared. She had been nine years old, and she had stood on that roof until dark, waiting for even one to come home.

"Detective?" Dunleavy said. "You find something?"

Mara closed her fist around the band. It was warm, though it had no reason to be.

"No," she said. "Just seed."

Then, from somewhere above the ceiling, in an apartment that was supposed to have no attic, came the soft, unmistakable rustle of wings.
```

```json
{
  "model": "claude-opus-5-6",
  "id": "msg_011CiFX9k1gQLefHwKdELCdS",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "text",
      "text": "The dead man had alphabetized everything: his spices, his records, even the takeout menus in the drawer beside the stove. So when Detective Mara Voss found the grandfather clock stuffed with birdseed, she stopped and set down her coffee.\n\n\"That's not in the report,\" she said.\n\nOfficer Dunleavy leaned over her shoulder. \"Maybe he liked birds.\"\n\n\"Look around. Do you see a cage? A feeder? A window that opens?\" She crouched and let a handful of millet sift through her gloved fingers. It was fresh, still dusty and sweet-smelling, packed so tightly around the pendulum that the clock had stopped at 4:17. The coroner had put the time of death closer to midnight.\n\nSomeone had wanted the clock silent hours before Arthur Pell died. Or Arthur had.\n\nShe reached deeper, up to the elbow, until her fingertips brushed something that wasn't seed. She drew it out slowly, grain spilling across the immaculate floorboards.\n\nIt was a small brass leg band, the kind used on homing pigeons. Engraved along its curve, in letters so fine she had to tilt it toward the lamp, were a serial number and two words.\n\n*VOSS LOFT.*\n\nThe room seemed to contract around her. Her father had kept pigeons on the roof of their building on Calder Street, forty-one of them, each banded by hand at the kitchen table while she held the pliers. He had released them all on the morning he disappeared. She had been nine years old, and she had stood on that roof until dark, waiting for even one to come home.\n\n\"Detective?\" Dunleavy said. \"You find something?\"\n\nMara closed her fist around the band. It was warm, though it had no reason to be.\n\n\"No,\" she said. \"Just seed.\"\n\nThen, from somewhere above the ceiling, in an apartment that was supposed to have no attic, came the soft, unmistakable rustle of wings."
    }
  ],
  "container": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "stop_details": null,
  "usage": {
    "input_tokens": 28,
    "cache_creation_input_tokens": 0,
    "cache_read_input_tokens": 0,
    "cache_creation": {
      "ephemeral_5m_input_tokens": 0,
      "ephemeral_1h_input_tokens": 0
    },
    "output_tokens": 619,
    "output_tokens_details": {
      "thinking_tokens": 0
    },
    "service_tier": "standard",
    "inference_geo": "global",
    "speed": "standard"
  },
  "diagnostics": null
}
```

</details>

<details>

<summary>**Streaming Response** — Enable streaming for real-time output</summary>



```ts
const response = await env.AI.run(
  'anthropic/claude-opus-5.6',
  {
    max_tokens: 1024,
    messages: [{ content: 'Explain the concept of recursion with a simple example.', role: 'user' }],
    stream: true,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-opus-5.6",
  "max_tokens": 1024,
  "messages": [
    {
      "content": "Explain the concept of recursion with a simple example.",
      "role": "user"
    }
  ],
  "stream": true
}'
```

````
# Recursion

**Recursion** is when a function solves a problem by calling itself on a smaller version of the same problem, until it reaches a case simple enough to answer directly.

Every recursive function needs two parts:

1. **Base case**: the simplest version of the problem, answered without another recursive call. This is what stops the process.
2. **Recursive case**: the function calls itself with an input that moves closer to the base case.

## Example: factorial

The factorial of a number multiplies it by every positive whole number below it:

`4! = 4 × 3 × 2 × 1 = 24`

Notice that `4!` is just `4 × 3!`, and `3!` is `3 × 2!`, and so on. The problem contains a smaller copy of itself, which makes it a natural fit for recursion.

```python
def factorial(n):
    if n <= 1:                      # Base case
        return 1
    return n * factorial(n - 1)     # Recursive case

print(factorial(4))  # 24
```

## What happens step by step

Each call pauses and waits for the call below it to finish:

```
factorial(4)
= 4 * factorial(3)
= 4 * (3 * factorial(2))
= 4 * (3 * (2 * factorial(1)))
= 4 * (3 * (2 * 1))        ← base case reached
= 4 * (3 * 2)
= 4 * 6
= 24
```

The calls go down until they hit the base case, then the answers are combined on the way back up.

## An everyday analogy

Imagine you're standing in a line and want to know your position. You ask the person ahead, "What number are you?" They don't know either, so they ask the person ahead of them, and so on. The person at the front says "I'm number 1" (the base case). Each person then adds 1 and passes the answer back until it reaches you.

## Common pitfall

If you forget the base case, or the input never gets closer to it, the function keeps calling itself until the program runs out of stack space. In Python, this raises a `RecursionError`.

## When to use it

Recursion works well for problems with a nested or self-similar structure, such as folders within folders, tree data structures, and sorting algorithms like merge sort. For simple repetition, a loop is often clearer and uses less memory, since each recursive call takes up space until it finishes.

**Try it yourself:** write a recursive function that sums the numbers in a list. Hint: the sum of a list is the first item plus the sum of the rest. What should the base case be?
````

```json
[
  {
    "type": "message_start",
    "message": {
      "model": "claude-opus-5-6",
      "id": "msg_011CiFXAGM4ESQvoigGn4GQM",
      "type": "message",
      "role": "assistant",
      "content": [],
      "container": null,
      "stop_reason": null,
      "stop_sequence": null,
      "stop_details": null,
      "usage": {
        "input_tokens": 24,
        "cache_creation_input_tokens": 0,
        "cache_read_input_tokens": 0,
        "cache_creation": {
          "ephemeral_5m_input_tokens": 0,
          "ephemeral_1h_input_tokens": 0
        },
        "output_tokens": 1,
        "service_tier": "standard",
        "inference_geo": "global",
        "speed": "standard"
      },
      "diagnostics": null
    }
  },
  {
    "type": "content_block_start",
    "index": 0,
    "content_block": {
      "type": "text",
      "text": ""
    }
  },
  "... 129 more chunks omitted ...",
  {
    "type": "message_stop"
  }
]
```

</details>

## Parameters

▶messages\[]

`array`required

max\_tokens

`number`requiredexclusiveMinimum: 0

▶system

`one of`

stream

`boolean`

▶metadata{}

`object`

▶thinking{}

`object`

▶output\_config{}

`object`

▶tool\_choice

`one of`

▶tools\[]

`array`

id

`string`

type

`string`const: message

role

`string`const: assistant

▶content\[]

`array`

model

`string`

stop\_reason

`string`

▶usage{}

`object`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/anthropic/claude-opus-5.6/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/anthropic/claude-opus-5.6/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/anthropic/claude-opus-5.6/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/anthropic/claude-opus-5.6/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/anthropic/claude-opus-5.6/#page","headline":"Claude Opus 5.6","description":"Claude Opus 5.6 is Anthropic's model for long-running agentic coding and knowledge work. It combines a one million token context window with adaptive thinking that is always on and a 128K token maximum output.","url":"https://developers.cloudflare.com/ai/models/anthropic/claude-opus-5.6/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
