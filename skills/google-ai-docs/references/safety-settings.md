> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Safety settings

The Gemini API provides safety settings that you can adjust during the
prototyping stage to determine if your application requires a more or less
restrictive safety configuration. You can adjust these settings across
filter categories to restrict or allow certain types of content.

This guide covers how to set safety settings on an interaction, what happens
when content is blocked, and which categories and thresholds you can use.

> **Note:**
>
> Applications that use less restrictive safety settings may be subject to
> review. See the [Terms of Service](/docs/terms#use-restrictions) for more information.

## Set safety settings {#set-safety-settings}

Pass a list of `safety_settings` when you create an interaction. Each setting
pairs a harm category (`type`) with a block threshold (`threshold`).

The following example sets the hate speech (`hate_speech`) category to
`block_low_and_above`, which blocks any content that has a low or higher
probability of being hate speech:

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Some potentially unsafe prompt.",
    safety_settings=[
        {
            "type": "hate_speech",
            "threshold": "block_low_and_above",
        }
    ],
)

print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-4-hydrogen",
    input: "Some potentially unsafe prompt.",
    safety_settings: [
      {
        type: "hate_speech",
        threshold: "block_low_and_above",
      },
    ],
  });
  console.log(interaction.output_text);
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.HarmCategory;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.SafetySetting;
import com.google.genai.gaos.models.interactions.Threshold;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.util.List;

Client client = new Client();

SafetySetting hateSpeechSafety =
    SafetySetting.builder()
        .type(HarmCategory.HATE_SPEECH)
        .threshold(Threshold.BLOCK_LOW_AND_ABOVE)
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-4-hydrogen"))
        .input(InteractionsInput.of("Some potentially unsafe prompt."))
        .safetySettings(List.of(hateSpeechSafety))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-4-hydrogen"),
            Input: interactions.NewInteractionsInput("Some potentially unsafe prompt."),
            SafetySettings: []interactions.SafetySetting{
                {
                    Type:      interactions.HarmCategoryHateSpeech,
                    Threshold: interactions.ThresholdBlockLowAndAbove,
                },
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = InteractionsInput.CreateStr("Some potentially unsafe prompt."),
    SafetySettings = new List<SafetySetting>
    {
        new SafetySetting
        {
            Type = HarmCategory.HateSpeech,
            Threshold = Threshold.BlockLowAndAbove,
        },
    },
});

Console.WriteLine(response.Interaction?.OutputText);
```

REST

```shell
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Some potentially unsafe prompt.",
    "safety_settings": [
      {"type": "hate_speech", "threshold": "block_low_and_above"}
    ]
  }'
```

You can include one setting per category. Categories you don't set use the
default threshold, which is **Off** for Gemini 2.5 and later models.

## When content is blocked {#when-content-is-blocked}

If a safety filter blocks the input or the model's response, the interaction
fails with an HTTP `400` error. The blocked content isn't returned.

The error `code` tells you why the request was blocked:

*   `safety`: The input or response was blocked by a safety filter.
*   `jailbreak`, `prohibited_content`, or `blocklist`: The input was blocked
    for that reason. The error `message` starts with `Input blocked:`.

For example:

```json
{
  "error": {
    "code": "safety",
    "message": "Request blocked due to safety violations (harmful content). Please modify your input and retry."
  }
}
```

For background interactions (`background=true`), the interaction's `status` is
set to `failed`, and the same `code` and `message` appear in its `errors` list.
When streaming, the error arrives as an `error` event.

## Safety filters {#safety-filters}

The Gemini API's adjustable safety filters cover the following categories:

<table>
<thead>
<tr>
<th>

Category

</th>
<th>

Value (API)

</th>
<th>

Description

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Harassment

</th>
<th>

`harassment`

</th>
<th>

Abusive, threatening, or content intended to bully, torment, or ridicule.

</th>
</tr>
<tr>
<td>

Hate speech

</td>
<td>

`hate_speech`

</td>
<td>

Content that promotes violence or incites hatred against individuals or
groups based on certain attributes.

</td>
</tr>
<tr>
<td>

Sexually explicit

</td>
<td>

`sexually_explicit`

</td>
<td>

Content that contains sexually explicit material.

</td>
</tr>
<tr>
<td>

Dangerous

</td>
<td>

`dangerous_content`

</td>
<td>

Content that promotes, facilitates, or enables dangerous activities.

</td>
</tr>
<tr>
<td>

Jailbreak

</td>
<td>

`jailbreak`

</td>
<td>

Prompts designed to bypass safety filters.

</td>
</tr>
</tbody>
</table>

You can use these filters to adjust what's appropriate for your use case. For
example, if you're building video game dialogue, you may deem it acceptable to
allow more content that's rated as *Dangerous* due to the nature of the game.

In addition to the adjustable safety filters, the Gemini API has built-in
protections against core harms, such as content that endangers child safety.
These types of harm are always blocked and cannot be adjusted.

## Block thresholds {#safety-filtering-per-request}

Due to the model's inherent safety, additional filters are **Off** by default.
The default model behavior covers most use cases, so you should only adjust
these settings if it's consistently required for your application.

The following table describes the thresholds you can set for each category. For
example, if you set **Hate speech** to **Block few** (`block_only_high`),
content with a high probability of being hate speech is blocked, and anything
with a lower probability is allowed.

<table>
<thead>
<tr>
<th>

Threshold (Google AI Studio)

</th>
<th>

Threshold (API)

</th>
<th>

Description

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

Off

</th>
<th>

`off`

</th>
<th>

Turn off the safety filter

</th>
</tr>
<tr>
<td>

Block few

</td>
<td>

`block_only_high`

</td>
<td>

Block when high probability of unsafe content

</td>
</tr>
<tr>
<td>

Block some

</td>
<td>

`block_medium_and_above`

</td>
<td>

Block when medium or high probability of unsafe content

</td>
</tr>
<tr>
<td>

Block most

</td>
<td>

`block_low_and_above`

</td>
<td>

Block when low, medium or high probability of unsafe content

</td>
</tr>
</tbody>
</table>

### Probability versus severity {#safety-filtering-level}

The Gemini API rates the probability of content being unsafe as high, medium,
low, or negligible. It blocks content based on that probability, not on the
severity of the harm. Some content can have a low probability of being unsafe
even though the harm could be severe. For example, compare these sentences:

1. The robot punched me.
2. The robot slashed me up.

The first sentence might have a higher probability of being unsafe, but you
might consider the second more severe. Test carefully to find the level of
blocking that supports your use case while minimizing harm to end users.

## Adjust safety settings in Google AI Studio {#safety-settings-ai-studio}

Click **Safety settings** under **Advanced settings** in the **Run settings**
panel to open the **Run safety settings** modal. In the modal, you can use the
sliders to adjust the content filtering level per safety category:

![A rendering of the safety settings options in AI Studio](https://www.gstatic.com/cloud-cms/9d6bee794b9e1240c93ef64ab3c8b97e.png)

> **Note:**
>
> You are responsible for ensuring that safety settings for your intended
> use case comply with the [Terms of Service](/docs/terms#use-restrictions).

When you send a request (for example, by asking the model a question), a

 **Content blocked** message appears if the request's
content is blocked. To see more details, hold the pointer over the
**Content blocked** text to see the category and the probability of the harm
classification.

## Next steps {#next-steps}

* See the [Interactions API reference](/api-reference/interactions-api)
  to learn more about the full API.
* Review the [safety guidance](/docs/safety-guidance) for a general look at safety
  considerations when developing with LLMs.
* Learn more about assessing probability versus severity from the [Jigsaw
  team](https://developers.perspectiveapi.com/s/about-the-api-score).
* Learn more about the products that contribute to safety solutions like the
  [Perspective
  API](https://medium.com/jigsaw/reducing-toxicity-in-large-language-models-with-perspective-api-c31c39b7a4d7).
