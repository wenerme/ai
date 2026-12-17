> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# What's new in Gemini 3.7 Flash

> **Caution:**
>
>  **Deprecated:** Gemini 3.7 Flash
> (`gemini-3.7-flash`) is deprecated and has been replaced by
> [Gemini 3.8 Flash (`gemini-3.8-flash`)](/docs/whats-new-gemini-3.8). It is no longer
> available to select in Google AI Studio, and API requests to
> `gemini-3.7-flash` are automatically routed to `gemini-3.8-flash`.
> Update your model string to `gemini-3.8-flash` and review the
> [Gemini 3.8 Flash guide](/docs/whats-new-gemini-3.8).

Gemini 3.7 Flash (`gemini-3.7-flash`) is a previous-generation Flash model in
the Gemini 3 series, now deprecated and automatically routed to
[Gemini 3.8 Flash](/docs/whats-new-gemini-3.8).

This guide is preserved for reference and documents the capabilities and changes
introduced in Gemini 3.7 Flash.

## Model overview {#new-model}

| Model | Model ID | Default thinking level | Description |
| :--- | :--- | :---: | :--- |
| Gemini 3.7 Flash (Deprecated) | `gemini-3.7-flash` | `medium` | Previous-generation Flash model built for coding, agentic workflows, and multi-step execution. Replaced by [Gemini 3.8 Flash](/docs/whats-new-gemini-3.8). |

Gemini 3.7 Flash supports a 1M token context window, 64k max output tokens, tunable thinking levels (`low`, `medium`, `high`), and the same suite of built-in tools as 3.6 Flash.

For complete specs, see the
[Gemini 3.7 Flash model page](/docs/models/gemini-3.7-flash).

## Quickstart {#quickstart}

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-3.7-flash",
    input="Write a responsive navigation component in React with smooth animations and dark mode toggle."
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const interaction = await client.interactions.create({
  model: "gemini-3.7-flash",
  input: "Write a responsive navigation component in React with smooth animations and dark mode toggle.",
});

console.log(interaction.output_text);
```

Java

```java
import com.google.genai.Client;
    import com.google.genai.gaos.models.interactions.CreateModelInteraction;
    import com.google.genai.gaos.models.interactions.Interaction;
    import com.google.genai.gaos.models.interactions.InteractionsInput;
    import com.google.genai.gaos.models.interactions.Model;
    import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

    Client client = new Client();
    CreateModelInteraction req = CreateModelInteraction.builder()
        .model(Model.of("gemini-3.7-flash"))
        .input(InteractionsInput.of("Write a responsive navigation component in React with smooth animations and dark mode toggle."))
        .build();
    Interaction interaction =
        client.interactions.create(CreateInteractionRequestBody.of(req)).interaction().get();
    System.out.println(interaction.outputText().orElse(""));
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-3.7-flash",
    Input = InteractionsInput.CreateStr("Write a responsive navigation component in React with smooth animations and dark mode toggle."),
});

Console.WriteLine(response.Interaction?.OutputText);
```

REST

```bash
curl "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -X POST \
  -d '{
    "model": "gemini-3.7-flash",
    "input": "Write a responsive navigation component in React with smooth animations and dark mode toggle."
  }'
```

## What's new in Gemini 3.7 Flash {#whats-new-gemini-3-7-flash}

* **Coding and agentic tasks:** Significantly higher quality on real-world software engineering and agentic benchmarks, improving issue resolution and reducing failed agent loops.
* **Web development and stronger design parity:** Generates higher-fidelity desktop and web application code directly from design mocks, with strong gains in design adherence and in auditing existing codebases against mocks to verify 1:1 design parity.

## Understanding reasoning levels {#understanding-reasoning-levels}

Gemini 3.7 Flash gives developers flexible control over latency and intelligence by adjusting the model's thinking level:

* **Low thinking effort**: Reduces time-to-answer for latency-critical tasks like incident response pipelines, real-time chat, writing drafts, and fast data analysis.
* **Medium (default):** Best quality for most tasks. Recommended for complex code and agentic use cases, with higher first-pass accuracy.
* **High thinking effort**: Maximizes the model's ability to think and use tools. Best for complex reasoning, hard math, and difficult coding and agent tasks. Allows extended thoughts and function calls, with higher token consumption and cost.

To configure thinking levels in Gemini 3.7 Flash:

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-3.7-flash",
    input="Analyze this payment processing pipeline for race conditions during retry attempts and rewrite the transaction locks safely.",
    generation_config={
        "thinking_level": "medium"  # Balanced reasoning effort for complex tasks
    }
)

print(interaction.output_text)
```

For multi-language code examples (JavaScript, Java, Go, REST) and in-depth reasoning concepts, see [Understanding reasoning levels in Gemini 3.8 Flash](/docs/whats-new-gemini-3.8#understanding-reasoning-levels).

## Antigravity agent support {#updated-antigravity-agent}

Gemini 3.7 Flash introduced support for powering the [Antigravity agent](/docs/antigravity-agent) in Gemini Managed Agents and the [Google Antigravity SDK](https://antigravity.google/docs/sdk/overview/).

For current code samples and the latest default agent configuration, see the [Antigravity agent guide](/docs/antigravity-agent) and the [Gemini 3.8 Flash guide](/docs/whats-new-gemini-3.8#updated-antigravity-agent).

## Other models {#other-models}

*   [Latest Gemini models](/docs/latest-model)
*   [Gemini 4 Neon](/docs/whats-new-gemini-4-neon)
*   [Gemini 4 Hydrogen](/docs/whats-new-gemini-4-hydrogen)
*   [Gemini 4 Carbon](/docs/whats-new-gemini-4-carbon)
*   [Gemini 3.8 Flash](/docs/whats-new-gemini-3.8)
*   [Gemini 3.6 Flash and 3.5 Flash-Lite](/docs/whats-new-gemini-3.6)
*   [See all models](/docs/models)

## What's next {#whats-next}

* Review API specs on the [Models Overview](/docs/models).
* Explore multi-agent orchestration in the [Interactions API Guide](/docs/interactions-overview).
* Test and refine prompts in [Google AI Studio](https://aistudio.google.com/).
