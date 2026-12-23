> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Nano Banana image generation {#nano-banana-image-generation}

[Try in Google AI Studio](https://aistudio.google.com)

**Nano Banana** is the name for Gemini's native image generation capabilities.
Gemini can generate and process images conversationally
with text, images, video, or a combination. This lets you create, edit, and
iterate on visuals with unprecedented control.

## Model selection {#model-selection}

Nano Banana refers to the following models available in the Gemini API:

* **Nano Banana 3**: The [Gemini Nano Banana 3](/docs/models/gemini-nano-banana-3)
  model (`gemini-nano-banana-3`). The latest high-efficiency image generation
  and editing model. It adds native alpha transparency, layer decomposition,
  object segmentation, and promptable dense visual perception alongside
  configurable visual thinking and Google Search grounding across 1K, 2K, 4K,
  and 8K resolutions.

* **Nano Banana 2.1**: The [Gemini Nano Banana 2.1](/docs/models/gemini-nano-banana-2.1)
  model (`gemini-nano-banana-2.1`). An update to Nano Banana 2 for
  high-efficiency image generation and conversational editing. It remains
  available with Flash-level speed and cost efficiency, strong visual quality,
  text rendering, multi-turn consistency, and Google Search grounding across
  1K, 2K, and 4K resolutions.

* **Nano Banana 2 Lite**: The [Gemini 3.1 Flash Lite Image](/docs/models/gemini-3.1-flash-lite-image)
  model (`gemini-3.1-flash-lite-image`). The fastest and cheapest Gemini image
  model, engineered for velocity and scale where speed and cost are primary
  constraints. Not optimized for multiple reference inputs or multi-turn
  sequential editing.

* **Nano Banana 2**: The [Gemini 3.1 Flash Image](/docs/models/gemini-3.1-flash-image)
  model (`gemini-3.1-flash-image`). The previous-generation high-efficiency
  workhorse model, optimized for speed, 4K generation, and multiple reference
  image consistency. Use Nano Banana 3 for new projects.

* **Nano Banana Pro**: The [Gemini 3 Pro Image](/docs/models/gemini-3-pro-image) model
  (`gemini-3-pro-image`). The premium choice for complex visual tasks,
  utilizing advanced reasoning ("Thinking") to follow complex instructions,
  maintain brand consistency, and render high-fidelity text.

* **Nano Banana**: The [Gemini 2.5 Flash Image](/docs/models/gemini-2.5-flash-image) model
  (`gemini-2.5-flash-image`). The legacy model of the Nano Banana series. Recommended
  migration path is Nano Banana 2 Lite for higher quality, faster speeds,
  and lower pricing.


All generated images include a [SynthID watermark](https://deepmind.google/technologies/synthid/).

## Image generation (text-to-image) {#image-generation-text-to-image}

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
)

with open("generated_image.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {

  const ai = new GoogleGenAI({});

  const prompt =
    "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme";

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: prompt,
  });
  const generatedImage = interaction.output_image;
  if (generatedImage) {
    if (generatedImage && generatedImage.data) {
    const buffer = Buffer.from(generatedImage.data, "base64");
    fs.writeFileSync("gemini-native-image.png", buffer);
  }
    console.log("Image saved as gemini-native-image.png");
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("generated_image.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("generated_image.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("generated_image.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [
      {"type": "text", "text": "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"}
    ]
  }'
```

CLI

```bash
gemini-api image "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme" \
  --output-mime-type image/png \
  --out generated_image.png
```

You can retrieve generated image data by using the `interaction.output_image`
property, which returns the last generated image block.

> Note: For complex, interleaved text-and-image outputs (such as stories
> containing illustrations), convenience properties will not capture all parts.
> You must manually iterate over the steps instead-see
> [Interleaved text and images](/docs/image-generation#interleaved-output) for an example.

## Image editing (text-and-image-to-image) {#gemini-image-editing}

**Reminder**: Make sure you have the necessary rights to any images you upload.
Don't generate content that infringe on others' rights, including videos or
images that deceive, harass, or harm. Your use of this generative AI service is
subject to our [Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy).

Provide an image and use text prompts to add, remove, or modify elements,
change the style, or adjust the color grading.

The following example demonstrates uploading `base64` encoded images.
For multiple images, larger payloads, and supported MIME types, check the [Image
understanding](/docs/image-understanding) page.

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open("/path/to/cat_image.png", "rb") as f:
    image_bytes = f.read()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
          "type": "text",
          "text": "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"
        },
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        }
    ],
)

with open("generated_image.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {

  const ai = new GoogleGenAI({});

  const imagePath = "path/to/cat_image.png";
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "text", text: "Create a picture of my cat eating a nano-banana in a" +
              "fancy restaurant under the Gemini constellation" },
      {
        type: "image",
        mime_type: "image/png",
        data: base64Image
      },
    ],
  });
  const generatedImage = interaction.output_image;
  if (generatedImage) {
    if (generatedImage && generatedImage.data) {
    const buffer = Buffer.from(generatedImage.data, "base64");
    fs.writeFileSync("gemini-native-image.png", buffer);
  }
    console.log("Image saved as gemini-native-image.png");
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] inputBytes = Files.readAllBytes(Paths.get("/path/to/cat_image.png"));
String base64Image = Base64.getEncoder().encodeToString(inputBytes);

Content textContent =
    TextContent.builder()
        .text("Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme")
        .build();
Content imageContent =
    ImageContent.builder()
        .data(base64Image)
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();

List<Content> contents = Arrays.asList(textContent, imageContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] outputBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("generated_image.png"), outputBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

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

    inputBytes, err := os.ReadFile("/path/to/cat_image.png")
    if err != nil {
        log.Fatal(err)
    }
    base64Image := base64.StdEncoding.EncodeToString(inputBytes)

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput([]interactions.Content{
                interactions.NewContent(interactions.TextContent{
                    Text: "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
                }),
                interactions.NewContent(interactions.ImageContent{
                    Data:     genai.Ptr(base64Image),
                    MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
                }),
            }),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        outputBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("generated_image.png", outputBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var inputBytes = await File.ReadAllBytesAsync("/path/to/cat_image.png");
var base64Image = Convert.ToBase64String(inputBytes);

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateText(new TextContent
        {
            Text = "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
        }),
        Content.CreateImage(new ImageContent
        {
            Data = base64Image,
            MimeType = ImageContentMimeType.ImagePng,
        }),
    }),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("generated_image.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -H "Api-Revision: 2026-05-20" \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
        {\"type\": \"text\", \"text\": \"Create a picture of my cat eating a nano-banana in a fancy restaurant under the Gemini constellation\"},
        {
          \"type\": \"image\",
          \"mime_type\": \"image/jpeg\",
          \"data\": \"[BASE64_IMAGE_DATA]\"
        }
      ]
    }"
```

CLI

```bash
gemini-api image "Create a picture of my cat eating a nano-banana in a fancy restaurant under the Gemini constellation" \
  -i /path/to/cat_image.png \
  --output-mime-type image/png \
  --out generated_image.png
```

### Multi-turn image editing {#multi-turn-image-editing}

Keep generating and editing images conversationally. Multi-turn
conversation is the recommended way to iterate on images. The following
example shows a prompt to generate an infographic about photosynthesis.

Python

```python
from google import genai
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food. Show the \"ingredients\" (sunlight, water, CO2) and the \"finished dish\" (sugar/energy). The style should be like a page from a colorful kids' cookbook, suitable for a 4th grader.",
    tools=[{"type": "google_search"}],
)

with open("photosynthesis.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

const ai = new GoogleGenAI({});

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food. Show the \"ingredients\" (sunlight, water, CO2) and the \"finished dish\" (sugar/energy). The style should be like a page from a colorful kids' cookbook, suitable for a 4th grader.",
    tools: [{"type": "google_search"}],
  });

  const generatedImage = interaction.output_image;
  if (generatedImage) {
    if (generatedImage && generatedImage.data) {
    const buffer = Buffer.from(generatedImage.data, "base64");
    fs.writeFileSync("photosynthesis.png", buffer);
  }
    console.log("Image saved as photosynthesis.png");
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.GoogleSearch;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food. Show the \"ingredients\" (sunlight, water, CO2) and the \"finished dish\" (sugar/energy). The style should be like a page from a colorful kids' cookbook, suitable for a 4th grader."))
        .tools(Arrays.asList(new GoogleSearch()))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("photosynthesis.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(`Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food. Show the "ingredients" (sunlight, water, CO2) and the "finished dish" (sugar/energy). The style should be like a page from a colorful kids' cookbook, suitable for a 4th grader.`),
            Tools: []interactions.Tool{
                interactions.NewTool(interactions.GoogleSearch{}),
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("photosynthesis.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food. Show the \"ingredients\" (sunlight, water, CO2) and the \"finished dish\" (sugar/energy). The style should be like a page from a colorful kids' cookbook, suitable for a 4th grader."),
    Tools = new List<Tool> { Tool.CreateGoogleSearch(new GoogleSearch()) },
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("photosynthesis.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [
      {"type": "text", "text": "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plants favorite food. Show the \"ingredients\" (sunlight, water, CO2) and the \"finished dish\" (sugar/energy). The style should be like a page from a colorful kids cookbook, suitable for a 4th grader."}
    ],
    "tools": [{"type": "google_search"}]
  }'
```

CLI

```bash
ID=$(gemini-api image "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food. Show the \"ingredients\" (sunlight, water, CO2) and the \"finished dish\" (sugar/energy). The style should be like a page from a colorful kids' cookbook, suitable for a 4th grader." \
  --search web \
  --output-mime-type image/png \
  --out photosynthesis.png \
  --jq '.response_id')
```

![AI-generated infographic about photosynthesis](https://www.gstatic.com/cloud-cms/bb7eae3c8034fd8aded280176d387543.png)

You can then use the `previous_interaction_id` to change the language on the
graphic to Spanish.

Python

```python
interaction_2 = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Update this infographic to be in Spanish. Do not change any other elements of the image.",
    previous_interaction_id=interaction.id,
    response_format={
        "type": "image",
        "mime_type": "image/jpeg",
        "aspect_ratio": "16:9",
        "image_size": "2K"
    },
)

generated_image = interaction_2.output_image
if generated_image:
    with open("photosynthesis_spanish.png", "wb") as f:
        f.write(base64.b64decode(generated_image.data))
```

JavaScript

```javascript
const interaction2 = await ai.interactions.create({
  model: "gemini-nano-banana-3",
  input: "Update this infographic to be in Spanish. Do not change any other elements of the image.",
  previous_interaction_id: interaction.id,
  response_format: {
    type: "image",
    mime_type: "image/jpeg",
    aspect_ratio: "16:9",
    image_size: "2K"
  },
});

const generatedImage = interaction2.output_image;
if (generatedImage) {
  if (generatedImage && generatedImage.data) {
    const buffer = Buffer.from(generatedImage.data, "base64");
    fs.writeFileSync("photosynthesis_spanish.png", buffer);
  }
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.GoogleSearch;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.ImageResponseFormatImageSize;
import com.google.genai.gaos.models.interactions.ImageResponseFormatMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction turn1Params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food."))
        .tools(Arrays.asList(new GoogleSearch()))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(turn1Params)).interaction().get();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .mimeType(ImageResponseFormatMimeType.IMAGE_JPEG)
                .aspectRatio(ImageResponseFormatAspectRatio.of("16:9"))
                .imageSize(ImageResponseFormatImageSize.TWO_K)
                .build()));

CreateModelInteraction turn2Params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Update this infographic to be in Spanish. Do not change any other elements of the image."))
        .previousInteractionId(interaction.id().orElse(""))
        .responseFormat(format)
        .build();

Interaction interaction2 =
    client.interactions.create(CreateInteractionRequestBody.of(turn2Params)).interaction().get();

if (interaction2.outputImage().isPresent()
    && interaction2.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction2.outputImage().get().data().get());
  Files.write(Paths.get("photosynthesis_spanish.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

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

    res1, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food."),
            Tools: []interactions.Tool{
                interactions.NewTool(interactions.GoogleSearch{}),
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            MimeType:    interactions.ImageResponseFormatMimeTypeImageJpeg.ToPointer(),
            AspectRatio: interactions.ImageResponseFormatAspectRatio("16:9").ToPointer(),
            ImageSize:   interactions.ImageResponseFormatImageSizeTwoK.ToPointer(),
        }),
    )

    res2, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:                 interactions.Model("gemini-nano-banana-3"),
            Input:                 interactions.NewInteractionsInput("Update this infographic to be in Spanish. Do not change any other elements of the image."),
            PreviousInteractionID: res1.Interaction.ID,
            ResponseFormat:        genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res2.Interaction.OutputImage != nil && res2.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res2.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("photosynthesis_spanish.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var turn1 = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Create a vibrant infographic that explains photosynthesis as if it were a recipe for a plant's favorite food."),
    Tools = new List<Tool> { Tool.CreateGoogleSearch(new GoogleSearch()) },
});

var turn2 = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Update this infographic to be in Spanish. Do not change any other elements of the image."),
    PreviousInteractionId = turn1.Interaction?.Id,
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImageJpeg,
            AspectRatio = ImageResponseFormatAspectRatio.Of("16:9"),
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = turn2.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("photosynthesis_spanish.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "Update this infographic to be in Spanish. Do not change any other elements of the image.",
    "previous_interaction_id": "[PREVIOUS_INTERACTION_ID]",
    "response_format": {
      "type": "image",
      "mime_type": "image/jpeg",
      "aspect_ratio": "16:9",
      "image_size": "2K"
    }
  }'
```

CLI

```bash
gemini-api image "Update this infographic to be in Spanish. Do not change any other elements of the image." \
  --previous-interaction-id "$ID" \
  --output-mime-type image/jpeg \
  --aspect-ratio 16:9 \
  --image-size 2K \
  --out photosynthesis_spanish.jpg
```

![AI-generated infographic of photosynthesis in Spanish](https://www.gstatic.com/cloud-cms/b435b5da9f72aebf268a1d821a46bd3a.png)

## Features of Nano Banana {#gemini-3-capabilities}

Nano Banana models provide native image generation and editing. Gemini Nano
Banana 3, Gemini Nano Banana 2.1, and Gemini 3.1 Flash Image are optimized for
speed and high-volume use cases, and Gemini 3 Pro Image is optimized for
professional asset production.
Designed for multi-turn creation and modification tasks, they combine visual
reasoning with fine-grained control over output format and composition.

- **Native alpha transparency**: Generate true RGBA PNG assets and edit existing transparent PNGs while preserving the alpha channel on Gemini Nano Banana 3. See [Native alpha transparency](/docs/image-generation#native-alpha-transparency).

- **Layer decomposition**: Split an image into 3 to 6 full-canvas raster PNG layers in one request on Gemini Nano Banana 3, separating the inpainted background from transparent foreground elements. See [Layer decomposition](/docs/image-generation#layer-decomposition).

- **Object segmentation**: Isolate one or more objects onto transparent RGBA PNGs on Gemini Nano Banana 3, with optional visual markup for crowded scenes. See [Object segmentation](/docs/image-generation#object-segmentation).

- **Promptable dense visual perception**: Generate pixel-aligned RGB maps for segmentation, monocular metric depth, and 3D surface normals on Gemini Nano Banana 3, steered with natural language. See [Promptable dense visual perception](/docs/image-generation#promptable-dense-visual-perception).

- **Direct upsampling**: Upscale 1 to 14 images (or images from a prior turn) to 2K, 4K, or 8K on Gemini Nano Banana 3 while preserving composition and aspect ratio. See [Direct upsampling](/docs/image-generation#direct-upsampling).

- **Layered SVG generation**: Generate a self-contained, editable layered SVG (`image/svg+xml`) alongside a flattened PNG preview on Gemini Nano Banana 3. See [Layered SVG generation](/docs/image-generation#svg-layering).

- **Hard mask-based editing**: Constrain edits to white pixels of a binary PNG mask while keeping unmasked pixels preserved on Gemini Nano Banana 3. See [Hard mask-based editing](/docs/image-generation#hard-mask-editing).

- **High-resolution output**: Built-in generation capabilities for 1K, 2K, and 4K visuals across Nano Banana models.

  - **Gemini Nano Banana 3** adds 8K resolution output.
  - **Gemini 3.1 Flash Image** adds the smaller 512px (0.5K) resolution (not supported on Gemini Nano Banana 3 or Gemini Nano Banana 2.1).

- **Advanced text rendering**: Generate legible, stylized text for infographics, menus, diagrams, and marketing assets.

- **Grounding with Google Search**: Use Google Search as a tool to verify facts and generate imagery based on real-time data (for example, current weather maps, stock charts, or recent events).

  - **Gemini Nano Banana 3, Gemini Nano Banana 2.1, and Gemini 3.1 Flash Image** add Google Image Search grounding alongside Web Search.

- **Thinking mode**: Use a reasoning process ("Thinking") for complex prompts. The model generates interim "thought images" (visible in the backend and not charged) to refine the composition before producing the final output.

- **Up to 14 reference images**: Mix up to 14 reference images to produce the final image.

- **New aspect ratios**: Gemini Nano Banana 3, Gemini Nano Banana 2.1, and Gemini 3.1 Flash Image add 1:4, 4:1, 1:8, and 8:1 [aspect ratios](/docs/image-generation#aspect-ratios-and-image-size).


### Native alpha transparency {#native-alpha-transparency}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) using the
`v1beta` API version (`http_options={"api_version": "v1beta"}` in Python or
`{ httpOptions: { apiVersion: "v1beta" } }` in JavaScript), use
`response_format.background` (with `"type": "image"`) to generate true RGBA PNG
images with an alpha channel, enforce an opaque background, or let the model
choose based on your prompt and input image.

The following table shows how `response_format.background` interacts with
`response_format.mime_type`:

| `response_format.background` | Behavior | Default MIME type (when `mime_type` is unset) | Allowed `response_format.mime_type` |
| :--- | :--- | :--- | :--- |
| `"auto"` (default) | Chooses a transparent or opaque background based on the prompt and input alpha channel | `image/png` (transparent) or `image/jpeg` (opaque) | `"image/png"`, `"image/jpeg"`, or unset |
| `"transparent"` | Forces a transparent RGBA PNG background | `image/png` | `"image/png"` or unset (`"image/jpeg"` returns `400 INVALID_ARGUMENT`) |
| `"opaque"` | Forces an opaque background, even when editing an RGBA input | `image/jpeg` | `"image/png"`, `"image/jpeg"`, or unset |

#### Generate a transparent RGBA asset {#generate-transparent-asset}

Pass `"type": "image"` and `"background": "transparent"` in `response_format`.
Setting `mime_type` to `"image/png"` is optional. When `background` is
`"transparent"` and you omit `mime_type`, the API defaults to `image/png`.

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A brass steampunk compass game icon with crisp silhouette edges, zero white outline, zero outer glow, and zero drop shadow.",
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "aspect_ratio": "1:1",
        "image_size": "2K",
    },
)

with open("compass_icon.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A brass steampunk compass game icon with crisp silhouette edges, zero white outline, zero outer glow, and zero drop shadow.",
    response_format: {
      type: "image",
      background: "transparent",
      mime_type: "image/png",
      aspect_ratio: "1:1",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("compass_icon.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A brass steampunk compass game icon with crisp silhouette edges, zero white outline, zero outer glow, and zero drop shadow."),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            Background = ImageBackground.Transparent,
            MimeType = ImageResponseFormatMimeType.ImagePng,
            AspectRatio = ImageResponseFormatAspectRatio.Of("1:1"),
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("compass_icon.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [{
      "type": "text",
      "text": "A brass steampunk compass game icon with crisp silhouette edges, zero white outline, zero outer glow, and zero drop shadow."
    }],
    "response_format": {
      "type": "image",
      "background": "transparent",
      "mime_type": "image/png",
      "aspect_ratio": "1:1",
      "image_size": "2K"
    }
  }' -o compass_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  compass_resp.json | base64 -d > compass_icon.png
```

#### Edit an existing transparent PNG {#edit-transparent-png}

When you pass an RGBA PNG in `input`, Gemini Nano Banana 3 preserves the alpha
channel across material, color, lighting, and style edits. To keep a transparent
output, set `"background": "transparent"`. To place the asset onto a new scene
background, set `"background": "opaque"`.

To iterate on an asset from an earlier interaction without re-uploading the
image, pass the previous interaction ID in `previous_interaction_id`.

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

with open("compass_icon.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {
            "type": "text",
            "text": "Turn the brass into weathered verdigris copper. Keep the original silhouette and transparency intact.",
        },
    ],
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

with open("compass_verdigris.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))

# For stateful follow-up edits, pass previous_interaction_id instead of re-uploading bytes:
# followup = client.interactions.create(
#     model="gemini-nano-banana-3",
#     previous_interaction_id=interaction.id,
#     input="Add subtle gold rivets around the bezel while keeping the transparent background.",
#     response_format={"type": "image", "background": "transparent", "mime_type": "image/png", "image_size": "2K"},
# )
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("compass_icon.png", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: imageB64 },
      {
        type: "text",
        text: "Turn the brass into weathered verdigris copper. Keep the original silhouette and transparency intact.",
      },
    ],
    response_format: {
      type: "image",
      background: "transparent",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("compass_verdigris.png", buffer);
  }

  // For stateful follow-up edits, pass previous_interaction_id instead of re-uploading bytes:
  // const followup = await ai.interactions.create({
  //   model: "gemini-nano-banana-3",
  //   previous_interaction_id: interaction.id,
  //   input: "Add subtle gold rivets around the bezel while keeping the transparent background.",
  //   response_format: { type: "image", background: "transparent", mime_type: "image/png", image_size: "2K" },
  // });
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("compass_icon.png"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent
        {
            Text = "Turn the brass into weathered verdigris copper. Keep the original silhouette and transparency intact.",
        }),
    }),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            Background = ImageBackground.Transparent,
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("compass_verdigris.png", Convert.FromBase64String(data));
}

// For stateful follow-up edits, pass PreviousInteractionId instead of re-uploading bytes:
// var followup = await client.Interactions.CreateAsync(new CreateModelInteraction
// {
//     Model = "gemini-nano-banana-3",
//     PreviousInteractionId = response.Interaction?.Id,
//     Input = InteractionsInput.CreateStr(
//         "Add subtle gold rivets around the bezel while keeping the transparent background."),
//     ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
//         ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
//         {
//             Background = ImageBackground.Transparent,
//             MimeType = ImageResponseFormatMimeType.ImagePng,
//             ImageSize = ImageResponseFormatImageSize.TwoK,
//         })),
// });
```

REST

```bash
base64 < compass_icon.png | tr -d '\n' > compass.b64

jq -n --rawfile img compass.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Turn the brass into weathered verdigris copper. Keep the original silhouette and transparency intact."}
  ],
  response_format: {
    type: "image",
    background: "transparent",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > edit_transparent_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @edit_transparent_req.json \
  -o edit_transparent_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  edit_transparent_resp.json | base64 -d > compass_verdigris.png
```

![Generated transparent RGBA steampunk compass icon on a checkerboard background on the left, edited into weathered verdigris copper with the silhouette and alpha channel preserved on the right](https://www.gstatic.com/cloud-cms/904b8b223cfa08cd127ebe4f23b1f97f.png)

#### Prompting tips for alpha transparency {#transparency-prompting-tips}

Conflicting background cues in your prompt can reduce edge quality even when you
set `"background": "transparent"`:

* **Avoid mentioning `"checkerboard"`:** The model can paint gray-and-white
  squares into the RGB pixels.
* **Avoid `"white background"`, `"black background"`, or `"solid background"`:**
  Mixed instructions can leave light or dark fringes along the silhouette, even
  for light-colored subjects. Instead, describe only the subject and omit
  background descriptions (or write `"isolated on a transparent background"`
  with `"background": "transparent"` set in config).
* **Describe partial alpha for glass, smoke, and soft shadows:** Specify both
  the material and its alpha behavior (for example, `"a crystal goblet,
  semi-transparent in the alpha channel"`). Alpha stores coverage rather than
  refraction, so composite semi-transparent assets onto backgrounds with
  matching lighting.
* **Threshold empty pixels at `alpha < 16`:** Empty areas can contain trace
  pixels with alpha values between `1` and `5`. When computing tight bounding
  boxes or slicing sprite sheets, treat `alpha < 16` as empty.
* **Inspect minimum and maximum alpha values:** An opaque PNG can still use RGBA
  mode with `255` in every alpha pixel. Inspect the minimum and maximum alpha
  range rather than checking PNG color mode alone.

### Layer decomposition {#layer-decomposition}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) on `v1beta`,
layer decomposition splits an input image into 3 to 6 full-canvas raster PNG
layers in a single request:

* **Layer 0 (first returned image):** The inpainted background with foreground
  subjects removed and filled in.
* **Layers 1 to N:** Each foreground subject, prop, or graphic element isolated
  onto a full-canvas transparent RGBA PNG at its original canvas position and
  scale.

Stack Layer 0 at the bottom and Layers 1 to N above it to rebuild the scene,
animate parallax layers, or edit individual elements without affecting the rest
of the image.

> **Caution:**
>
> For layer decomposition, omit `response_format.background` or set it to
> `"auto"`. Setting `"background": "transparent"` forces transparency on every
> returned image, including the base background layer. Set
> `response_format.mime_type` to `"image/png"` so that Layer 0 also returns as PNG
> instead of JPEG. Complex multi-layer splits can take several minutes, so set a
> client timeout of 300 seconds or higher.

#### Decompose a poster or graphic layout {#decompose-poster-layers}

Pass the source image in `input`, match its `aspect_ratio` in `response_format`,
name each layer explicitly, and use `"high"` thinking for tight spatial
registration. The response returns multiple `"type": "image"` blocks inside
`model_output` steps, so iterate through `steps` to save `layer_0.png` through
`layer_3.png` in z-order.

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

with open("poster.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Decompose this image into 4 separate full-canvas registered layers, "
                "keeping every element at its EXACT original pixel coordinates and scale "
                "(do not re-center, enlarge, or crop any layer): "
                "(1) the clean, fully inpainted background with all foreground subjects and text removed, "
                "(2) the vermilion torii gate isolated at its exact original position and size on a transparent background, "
                "(3) the calico cat and stone lantern isolated at their exact original position and size on a transparent background, and "
                "(4) the 'KYOTO' title lettering isolated at its exact original position and size on a transparent background."
            ),
        },
    ],
    generation_config={"thinking_level": "high"},
    response_format={
        "type": "image",
        "aspect_ratio": "3:4",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

layer_index = 0
for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "image":
                with open(f"layer_{layer_index}.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
                layer_index += 1
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("poster.png", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: imageB64 },
      {
        type: "text",
        text:
          "Decompose this image into 4 separate full-canvas registered layers, " +
          "keeping every element at its EXACT original pixel coordinates and scale " +
          "(do not re-center, enlarge, or crop any layer): " +
          "(1) the clean, fully inpainted background with all foreground subjects and text removed, " +
          "(2) the vermilion torii gate isolated at its exact original position and size on a transparent background, " +
          "(3) the calico cat and stone lantern isolated at their exact original position and size on a transparent background, and " +
          "(4) the 'KYOTO' title lettering isolated at its exact original position and size on a transparent background.",
      },
    ],
    generation_config: { thinking_level: "high" },
    response_format: {
      type: "image",
      aspect_ratio: "3:4",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  let layerIndex = 0;
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "image" && contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync(`layer_${layerIndex}.png`, buffer);
          layerIndex++;
        }
      }
    }
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("poster.png"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Decompose this image into 4 separate full-canvas registered layers, " +
                "keeping every element at its EXACT original pixel coordinates and scale " +
                "(do not re-center, enlarge, or crop any layer): " +
                "(1) the clean, fully inpainted background with all foreground subjects and text removed, " +
                "(2) the vermilion torii gate isolated at its exact original position and size on a transparent background, " +
                "(3) the calico cat and stone lantern isolated at their exact original position and size on a transparent background, and " +
                "(4) the 'KYOTO' title lettering isolated at its exact original position and size on a transparent background.",
        }),
    }),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.High },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("3:4"),
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

int layerIndex = 0;
foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    $"layer_{layerIndex}.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
                layerIndex++;
            }
        }
    }
}
```

REST

```bash
base64 < poster.png | tr -d '\n' > poster.b64

jq -n --rawfile img poster.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Decompose this image into 4 separate full-canvas registered layers, keeping every element at its EXACT original pixel coordinates and scale (do not re-center, enlarge, or crop any layer): (1) the clean, fully inpainted background with all foreground subjects and text removed, (2) the vermilion torii gate isolated at its exact original position and size on a transparent background, (3) the calico cat and stone lantern isolated at their exact original position and size on a transparent background, and (4) the '\''KYOTO'\'' title lettering isolated at its exact original position and size on a transparent background."}
  ],
  generation_config: {
    thinking_level: "high"
  },
  response_format: {
    type: "image",
    aspect_ratio: "3:4",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > decompose_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @decompose_req.json \
  -o decompose_resp.json

# Save each layer in z-order (layer_0.png = opaque background)
i=0
jq -r '.steps[] | select(.type == "model_output") | .content[] | select(.type == "image") | .data' \
  decompose_resp.json | while read -r b64; do
  printf '%s' "$b64" | base64 -d > "layer_${i}.png"
  i=$((i + 1))
done
```

![Kyoto travel poster decomposed into 4 full-canvas PNG layers: Layer 0 inpainted opaque RGB background, Layer 1 transparent RGBA torii gate midground, Layer 2 transparent RGBA sitting cat foreground, and Layer 3 transparent RGBA title lettering and frame](https://www.gstatic.com/cloud-cms/80f33f80eeab4e7f540b0c0d1b141a59.png)

#### Decompose a product or studio scene {#decompose-scene-layers}

For product photography or e-commerce scenes, split the hero product and props
onto separate transparent RGBA layers so you can swap backdrops or animate
parallax effects without re-rendering the product. Use `"medium"` thinking at
`"2K"` for faster turnaround on simpler 3-layer studio scenes.

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

with open("product_scene.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Decompose this studio photo into 3 separate full-canvas registered layers, "
                "keeping every element at its exact original pixel coordinates and scale "
                "(do not re-center, enlarge, or crop any layer): "
                "(1) the clean, fully inpainted studio tabletop and backdrop with the mug and eucalyptus removed, "
                "(2) the ceramic coffee mug with its soft contact shadow isolated on a transparent background, and "
                "(3) the foreground eucalyptus sprig prop isolated on a transparent background."
            ),
        },
    ],
    generation_config={"thinking_level": "medium"},
    response_format={
        "type": "image",
        "aspect_ratio": "1:1",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

layer_index = 0
for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "image":
                with open(f"layer_{layer_index}.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
                layer_index += 1
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("product_scene.png", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: imageB64 },
      {
        type: "text",
        text:
          "Decompose this studio photo into 3 separate full-canvas registered layers, " +
          "keeping every element at its exact original pixel coordinates and scale " +
          "(do not re-center, enlarge, or crop any layer): " +
          "(1) the clean, fully inpainted studio tabletop and backdrop with the mug and eucalyptus removed, " +
          "(2) the ceramic coffee mug with its soft contact shadow isolated on a transparent background, and " +
          "(3) the foreground eucalyptus sprig prop isolated on a transparent background.",
      },
    ],
    generation_config: { thinking_level: "medium" },
    response_format: {
      type: "image",
      aspect_ratio: "1:1",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  let layerIndex = 0;
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "image" && contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync(`layer_${layerIndex}.png`, buffer);
          layerIndex++;
        }
      }
    }
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("product_scene.png"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Decompose this studio photo into 3 separate full-canvas registered layers, " +
                "keeping every element at its exact original pixel coordinates and scale " +
                "(do not re-center, enlarge, or crop any layer): " +
                "(1) the clean, fully inpainted studio tabletop and backdrop with the mug and eucalyptus removed, " +
                "(2) the ceramic coffee mug with its soft contact shadow isolated on a transparent background, and " +
                "(3) the foreground eucalyptus sprig prop isolated on a transparent background.",
        }),
    }),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.Medium },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("1:1"),
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

int layerIndex = 0;
foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    $"layer_{layerIndex}.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
                layerIndex++;
            }
        }
    }
}
```

REST

```bash
base64 < product_scene.png | tr -d '\n' > product_scene.b64

jq -n --rawfile img product_scene.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Decompose this studio photo into 3 separate full-canvas registered layers, keeping every element at its exact original pixel coordinates and scale (do not re-center, enlarge, or crop any layer): (1) the clean, fully inpainted studio tabletop and backdrop with the mug and eucalyptus removed, (2) the ceramic coffee mug with its soft contact shadow isolated on a transparent background, and (3) the foreground eucalyptus sprig prop isolated on a transparent background."}
  ],
  generation_config: {
    thinking_level: "medium"
  },
  response_format: {
    type: "image",
    aspect_ratio: "1:1",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > decompose_scene_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @decompose_scene_req.json \
  -o decompose_scene_resp.json

# Save each layer in z-order (layer_0.png = opaque studio backdrop)
i=0
jq -r '.steps[] | select(.type == "model_output") | .content[] | select(.type == "image") | .data' \
  decompose_scene_resp.json | while read -r b64; do
  printf '%s' "$b64" | base64 -d > "layer_${i}.png"
  i=$((i + 1))
done
```

#### Re-composite and swap a single layer {#recomposite-layers}

After decomposing a scene into layers, edit only `layer_0.png` (the background)
while keeping foreground product and prop layers untouched, and then
alpha-composite the layers back in z-order.

Python

```python
import base64
from google import genai
from PIL import Image

client = genai.Client(http_options={"api_version": "v1beta"})

with open("layer_0.png", "rb") as f:
    bg_b64 = base64.b64encode(f.read()).decode("utf-8")

# Edit only the background layer while keeping the camera angle and horizon line
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": bg_b64},
        {
            "type": "text",
            "text": (
                "Replace the studio tabletop and backdrop with a warm sunlit travertine "
                "marble counter and soft morning window light. Keep the camera angle "
                "and tabletop horizon line identical."
            ),
        },
    ],
    response_format={
        "type": "image",
        "background": "opaque",
        "mime_type": "image/png",
        "aspect_ratio": "1:1",
        "image_size": "2K",
    },
)

with open("layer_0_marble.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))

# Re-composite the untouched foreground RGBA layers over the new background in z-order
canvas = Image.open("layer_0_marble.png").convert("RGBA")
for layer_path in ["layer_1.png", "layer_2.png"]:
    layer = Image.open(layer_path).convert("RGBA")
    if layer.size != canvas.size:
        layer = layer.resize(canvas.size, Image.Resampling.LANCZOS)
    canvas = Image.alpha_composite(canvas, layer)

canvas.save("recomposited_scene.png")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";
import sharp from "sharp";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const bgB64 = fs.readFileSync("layer_0.png", { encoding: "base64" });

  // Edit only the background layer while keeping the camera angle and horizon line
  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: bgB64 },
      {
        type: "text",
        text: "Replace the studio tabletop and backdrop with a warm sunlit travertine marble counter and soft morning window light. Keep the camera angle and tabletop horizon line identical.",
      },
    ],
    response_format: {
      type: "image",
      background: "opaque",
      mime_type: "image/png",
      aspect_ratio: "1:1",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const bgBuffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("layer_0_marble.png", bgBuffer);

    // Re-composite the untouched foreground RGBA layers over the new background in z-order
    const base = sharp(bgBuffer);
    const { width, height } = await base.metadata();
    const overlays = await Promise.all(
      ["layer_1.png", "layer_2.png"].map(async (layerPath) => ({
        input: await sharp(layerPath).resize(width, height).toBuffer(),
      }))
    );

    await base.composite(overlays).png().toFile("recomposited_scene.png");
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var bgB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("layer_0.png"));

// Edit only the background layer while keeping the camera angle and horizon line
var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = bgB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Replace the studio tabletop and backdrop with a warm sunlit travertine " +
                "marble counter and soft morning window light. Keep the camera angle " +
                "and tabletop horizon line identical.",
        }),
    }),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            Background = ImageBackground.Opaque,
            MimeType = ImageResponseFormatMimeType.ImagePng,
            AspectRatio = ImageResponseFormatAspectRatio.Of("1:1"),
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("layer_0_marble.png", Convert.FromBase64String(data));
    // Alpha-composite layer_1.png and layer_2.png over layer_0_marble.png in z-order
    // using an imaging library such as SixLabors.ImageSharp or SkiaSharp.
}
```

REST

```bash
base64 < layer_0.png | tr -d '\n' > layer_0.b64

jq -n --rawfile img layer_0.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Replace the studio tabletop and backdrop with a warm sunlit travertine marble counter and soft morning window light. Keep the camera angle and tabletop horizon line identical."}
  ],
  response_format: {
    type: "image",
    background: "opaque",
    mime_type: "image/png",
    aspect_ratio: "1:1",
    image_size: "2K"
  }
}' > edit_bg_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @edit_bg_req.json \
  -o edit_bg_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  edit_bg_resp.json | base64 -d > layer_0_marble.png

# Composite untouched foreground RGBA layers over the edited background (requires ImageMagick)
magick layer_0_marble.png layer_1.png -composite layer_2.png -composite recomposited_scene.png
```

#### Layer compositing tips {#layer-compositing-tips}

* **Match the source `aspect_ratio` to prevent drift:** Pass the input image's
  exact `aspect_ratio`, use `"high"` thinking for dense layouts, and explicitly
  instruct the model not to re-center, enlarge, or crop foreground layers.
* **Name foreground groups explicitly:** Listing the elements to separate (for
  example, background, main character, midground prop, and title lettering)
  produces cleaner boundaries than asking the model to `"split into layers"`.
* **Preserve untouched background pixels:** The model regenerates Layer 0 across
  the whole frame, so untouched pixels outside removed objects can shift. If
  untouched areas must stay byte-exact, keep the original image and blend
  Layer 0 only inside a dilated mask of the foreground layers.
* **Render editable text separately:** Layer decomposition outputs raster PNG
  images, not editable vector graphics. For editable typography, ask the model
  to omit text from foreground layers and render HTML or vector text between
  layers.
* **Tune latency with `thinking_level`:** Prototype with `"minimal"` or `"medium"`
  at `"2K"`, and then increase `thinking_level` to `"high"` when dense layouts
  or complex occlusions require deeper spatial planning.

### Object segmentation {#object-segmentation}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) on `v1beta`,
object segmentation extracts one or more subjects from a scene onto clean
transparent RGBA PNGs while preserving fine edges such as hair, fur, foliage,
and glass.

#### Extract a single object {#segment-single-object}

Pair a specific target description with `"background": "transparent"` to output
a transparent RGBA PNG cutout. Specify whether you want canvas-aligned placement
(for re-compositing onto the original image) or a centered standalone cutout
(for product catalogs, stickers, or UI icons).

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

with open("scene.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/jpeg", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Segment and extract only the red espresso machine onto a transparent background. "
                "Keep the object at its original canvas position, scale, lighting, and edge detail. "
                "Remove all other objects, shadows on the counter, and background."
            ),
        },
    ],
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

with open("espresso_machine.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("scene.jpg", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/jpeg", data: imageB64 },
      {
        type: "text",
        text: "Segment and extract only the red espresso machine onto a transparent background. Keep the object at its original canvas position, scale, lighting, and edge detail. Remove all other objects, shadows on the counter, and background.",
      },
    ],
    response_format: {
      type: "image",
      background: "transparent",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("espresso_machine.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("scene.jpg"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImageJpeg,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Segment and extract only the red espresso machine onto a transparent background. " +
                "Keep the object at its original canvas position, scale, lighting, and edge detail. " +
                "Remove all other objects, shadows on the counter, and background.",
        }),
    }),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            Background = ImageBackground.Transparent,
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("espresso_machine.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < scene.jpg | tr -d '\n' > scene.b64

jq -n --rawfile img scene.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/jpeg", data: $img},
    {type: "text", text: "Segment and extract only the red espresso machine onto a transparent background. Keep the object at its original canvas position, scale, lighting, and edge detail. Remove all other objects, shadows on the counter, and background."}
  ],
  response_format: {
    type: "image",
    background: "transparent",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > segment_single_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @segment_single_req.json \
  -o segment_single_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  segment_single_resp.json | base64 -d > espresso_machine.png
```

![Kitchen counter photo on the left and the extracted red espresso machine isolated onto a transparent checkerboard RGBA PNG at its original canvas position on the right](https://www.gstatic.com/cloud-cms/5f904590ec338c0a7b97d4628a474557.png)

For a standalone catalog or icon cutout instead of in-place compositing, replace
the placement instruction with `"Center the isolated object on the canvas with
even transparent margins and preserve all fine details."`

#### Extract multiple objects in one call {#segment-multiple-objects}

Request one transparent cutout per target object in a single call. Setting
`"background": "transparent"` applies to every image returned in that response.

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

with open("living_room.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/jpeg", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Extract 3 separate full-canvas transparent cutouts from this image, returning "
                "one image per object in order: (1) the mustard velvet armchair, (2) the ceramic "
                "floor lamp on the right, and (3) the potted monstera plant. Keep each object at "
                "its original position and scale on a transparent background."
            ),
        },
    ],
    generation_config={"thinking_level": "high"},
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

object_index = 0
for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "image":
                with open(f"object_{object_index}.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
                object_index += 1
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("living_room.jpg", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/jpeg", data: imageB64 },
      {
        type: "text",
        text: "Extract 3 separate full-canvas transparent cutouts from this image, returning one image per object in order: (1) the mustard velvet armchair, (2) the ceramic floor lamp on the right, and (3) the potted monstera plant. Keep each object at its original position and scale on a transparent background.",
      },
    ],
    generation_config: { thinking_level: "high" },
    response_format: {
      type: "image",
      background: "transparent",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  let objectIndex = 0;
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "image" && contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync(`object_${objectIndex}.png`, buffer);
          objectIndex++;
        }
      }
    }
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("living_room.jpg"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImageJpeg,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Extract 3 separate full-canvas transparent cutouts from this image, returning " +
                "one image per object in order: (1) the mustard velvet armchair, (2) the ceramic " +
                "floor lamp on the right, and (3) the potted monstera plant. Keep each object at " +
                "its original position and scale on a transparent background.",
        }),
    }),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.High },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            Background = ImageBackground.Transparent,
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

int objectIndex = 0;
foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    $"object_{objectIndex}.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
                objectIndex++;
            }
        }
    }
}
```

REST

```bash
base64 < living_room.jpg | tr -d '\n' > room.b64

jq -n --rawfile img room.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/jpeg", data: $img},
    {type: "text", text: "Extract 3 separate full-canvas transparent cutouts from this image, returning one image per object in order: (1) the mustard velvet armchair, (2) the ceramic floor lamp on the right, and (3) the potted monstera plant. Keep each object at its original position and scale on a transparent background."}
  ],
  generation_config: {
    thinking_level: "high"
  },
  response_format: {
    type: "image",
    background: "transparent",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > segment_multi_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @segment_multi_req.json \
  -o segment_multi_resp.json

i=0
jq -r '.steps[] | select(.type == "model_output") | .content[] | select(.type == "image") | .data' \
  segment_multi_resp.json | while read -r b64; do
  printf '%s' "$b64" | base64 -d > "object_${i}.png"
  i=$((i + 1))
done
```

![Living room scene on the left and 3 full-canvas transparent RGBA cutouts returned in a single API call on the right: mustard velvet armchair, ceramic floor lamp, and potted monstera plant](https://www.gstatic.com/cloud-cms/3e02f68c1251cb7a32708fa8c00549ec.png)

#### Disambiguate crowded scenes with visual markup {#segment-visual-markup}

When a scene contains similar objects (such as shelves of bottles or a row of
chairs), text descriptions alone can select the wrong item. To isolate a
specific object:

1. Draw a bold red box, circle, or arrow around the target on a copy of the
   image.
2. Send both the clean original (Image 1) and the annotated copy (Image 2).
3. Ask the model to extract the marked object from Image 1 without the markup.

Python

```python
from google import genai
import base64

client = genai.Client(http_options={"api_version": "v1beta"})

with open("shelf_clean.png", "rb") as f:
    clean_b64 = base64.b64encode(f.read()).decode("utf-8")
with open("shelf_marked.png", "rb") as f:
    marked_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": clean_b64},
        {"type": "image", "mime_type": "image/png", "data": marked_b64},
        {
            "type": "text",
            "text": (
                "Image 1 is the clean original photo. Image 2 has a red box around one specific "
                "bottle. Extract ONLY the bottle indicated by the red box from Image 1 onto a "
                "transparent background, keeping its original canvas position, scale, and glass "
                "highlights. Do not include the red box or any neighboring objects."
            ),
        },
    ],
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

with open("selected_bottle.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const cleanB64 = fs.readFileSync("shelf_clean.png", { encoding: "base64" });
  const markedB64 = fs.readFileSync("shelf_marked.png", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: cleanB64 },
      { type: "image", mime_type: "image/png", data: markedB64 },
      {
        type: "text",
        text: "Image 1 is the clean original photo. Image 2 has a red box around one specific bottle. Extract ONLY the bottle indicated by the red box from Image 1 onto a transparent background, keeping its original canvas position, scale, and glass highlights. Do not include the red box or any neighboring objects.",
      },
    ],
    response_format: {
      type: "image",
      background: "transparent",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("selected_bottle.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var cleanB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("shelf_clean.png"));
var markedB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("shelf_marked.png"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = cleanB64,
        }),
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = markedB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Image 1 is the clean original photo. Image 2 has a red box around one specific " +
                "bottle. Extract ONLY the bottle indicated by the red box from Image 1 onto a " +
                "transparent background, keeping its original canvas position, scale, and glass " +
                "highlights. Do not include the red box or any neighboring objects.",
        }),
    }),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            Background = ImageBackground.Transparent,
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("selected_bottle.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < shelf_clean.png | tr -d '\n' > shelf_clean.b64
base64 < shelf_marked.png | tr -d '\n' > shelf_marked.b64

jq -n \
  --rawfile clean shelf_clean.b64 \
  --rawfile marked shelf_marked.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $clean},
    {type: "image", mime_type: "image/png", data: $marked},
    {type: "text", text: "Image 1 is the clean original photo. Image 2 has a red box around one specific bottle. Extract ONLY the bottle indicated by the red box from Image 1 onto a transparent background, keeping its original canvas position, scale, and glass highlights. Do not include the red box or any neighboring objects."}
  ],
  response_format: {
    type: "image",
    background: "transparent",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > segment_markup_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @segment_markup_req.json \
  -o segment_markup_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  segment_markup_resp.json | base64 -d > selected_bottle.png
```

![Clean shelf photo with five bottles plus a copy annotated with a red box around the center clear glass bottle, producing a transparent RGBA cutout of only the selected bottle without any red markup](https://www.gstatic.com/cloud-cms/3a26a3b88d5d8ea3c2b0beb7fe5026c0.png)

Passing the clean original as Image 1 prevents red pixels from bleeding onto the
extracted object's edges.

### Promptable dense visual perception {#promptable-dense-visual-perception}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) on `v1beta`,
promptable dense visual perception generates pixel-aligned RGB maps for dense
instance segmentation, monocular metric depth, and camera-space 3D surface
normals from one input image. Request lossless PNG output
(`"mime_type": "image/png"`) to avoid JPEG compression artifacts. Each output
decodes deterministically into binary masks, physical distances in meters, or
unit 3D normal vectors. Unlike fixed vision models, natural-language prompts
steer how the model interprets ambiguous 3D geometry.

#### Instance segmentation {#instance-segmentation}

Segment hundreds of densely packed, repeating objects with sharp flat-color
boundaries in one call. Use `"high"` thinking for crowded scenes.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

with open("corn_kernels.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Segment each corn kernel in a distinct solid color, the other "
                "pixels will be solid black. No gradients, no borders, just solid colors."
            ),
        },
    ],
    generation_config={"thinking_level": "high"},
    response_format={
        "type": "image",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

with open("corn_masks.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("corn_kernels.png", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: imageB64 },
      {
        type: "text",
        text: "Segment each corn kernel in a distinct solid color, the other pixels will be solid black. No gradients, no borders, just solid colors.",
      },
    ],
    generation_config: { thinking_level: "high" },
    response_format: {
      type: "image",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("corn_masks.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("corn_kernels.png"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Segment each corn kernel in a distinct solid color, the other " +
                "pixels will be solid black. No gradients, no borders, just solid colors.",
        }),
    }),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.High },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("corn_masks.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < corn_kernels.png | tr -d '\n' > corn_kernels.b64

jq -n --rawfile img corn_kernels.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Segment each corn kernel in a distinct solid color, the other pixels will be solid black. No gradients, no borders, just solid colors."}
  ],
  generation_config: {
    thinking_level: "high"
  },
  response_format: {
    type: "image",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > seg_scale_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @seg_scale_req.json \
  -o seg_scale_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  seg_scale_resp.json | base64 -d > corn_masks.png
```

![Overhead photo of yellow sweet corn cobs on the left and hundreds of individual corn kernels segmented into distinct flat solid colors on a black background on the right](https://www.gstatic.com/cloud-cms/bdf33d3080045c44237fc6077191c8b2.png)

#### Monocular metric depth estimation {#monocular-metric-depth}

Encode physical distance in meters along a continuous rainbow gradient from
black (0 m) to white (infinity).

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

with open("window_glass.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

prompt = (
    "Produce a metric depth map of this image using a continuous rainbow "
    "gradient: black at 0m, dark red at 0.38m, red at 0.80m, orange at 1.28m, "
    "yellow at 1.83m, yellow-green at 2.47m, green at 3.23m, aquamarine at "
    "4.14m, cyan at 5.28m, sky blue at 6.73m, blue at 8.71m, violet at 11.6m, "
    "magenta at 16.5m, pink at 27.4m, pale pink at 50m, and white at infinity. "
    "Blend depth smoothly without original colors, textures, or shadows. "
    "For transparent surfaces like glass, ignore them and predict the depth "
    "of the scene behind them."
)

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {"type": "text", "text": prompt},
    ],
    generation_config={"thinking_level": "high"},
    response_format={
        "type": "image",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

with open("depth_through_glass.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("window_glass.png", { encoding: "base64" });

  const prompt =
    "Produce a metric depth map of this image using a continuous rainbow gradient: black at 0m, dark red at 0.38m, red at 0.80m, orange at 1.28m, yellow at 1.83m, yellow-green at 2.47m, green at 3.23m, aquamarine at 4.14m, cyan at 5.28m, sky blue at 6.73m, blue at 8.71m, violet at 11.6m, magenta at 16.5m, pink at 27.4m, pale pink at 50m, and white at infinity. Blend depth smoothly without original colors, textures, or shadows. For transparent surfaces like glass, ignore them and predict the depth of the scene behind them.";

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: imageB64 },
      { type: "text", text: prompt },
    ],
    generation_config: { thinking_level: "high" },
    response_format: {
      type: "image",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("depth_through_glass.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("window_glass.png"));

var prompt =
    "Produce a metric depth map of this image using a continuous rainbow " +
    "gradient: black at 0m, dark red at 0.38m, red at 0.80m, orange at 1.28m, " +
    "yellow at 1.83m, yellow-green at 2.47m, green at 3.23m, aquamarine at " +
    "4.14m, cyan at 5.28m, sky blue at 6.73m, blue at 8.71m, violet at 11.6m, " +
    "magenta at 16.5m, pink at 27.4m, pale pink at 50m, and white at infinity. " +
    "Blend depth smoothly without original colors, textures, or shadows. " +
    "For transparent surfaces like glass, ignore them and predict the depth " +
    "of the scene behind them.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent { Text = prompt }),
    }),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.High },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("depth_through_glass.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < window_glass.png | tr -d '\n' > window_glass.b64

jq -n --rawfile img window_glass.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Produce a metric depth map of this image using a continuous rainbow gradient: black at 0m, dark red at 0.38m, red at 0.80m, orange at 1.28m, yellow at 1.83m, yellow-green at 2.47m, green at 3.23m, aquamarine at 4.14m, cyan at 5.28m, sky blue at 6.73m, blue at 8.71m, violet at 11.6m, magenta at 16.5m, pink at 27.4m, pale pink at 50m, and white at infinity. Blend depth smoothly without original colors, textures, or shadows. For transparent surfaces like glass, ignore them and predict the depth of the scene behind them."}
  ],
  generation_config: {
    thinking_level: "high"
  },
  response_format: {
    type: "image",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > depth_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @depth_req.json \
  -o depth_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  depth_resp.json | base64 -d > depth_through_glass.png
```

![Hotel room sliding glass window input on the left, through-glass metric depth showing the outdoor deck and river in the center, and first-surface metric depth stopping at the glass plane on the right](https://www.gstatic.com/cloud-cms/be397233dcb21ae5c73856e73cf17a67.png)

To measure depth on the glass surface itself instead of the scene behind it
(shown on the right), replace the final sentence with `"For transparent surfaces
like glass, treat the glass as opaque and predict the depth of the glass surface
itself, ignoring what is behind it."`

#### Camera-space 3D surface normals {#surface-normals}

Predict pixel-aligned 3D surface normals mapped into RGB channels.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

with open("damaged_photo.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

prompt = (
    "Generate a camera-space 3D surface normal map aligned 1:1 with every "
    "pixel of this image (+x right, +y up, +z toward viewer; "
    "R = (1 - nx)/2 * 255, G = (1 + ny)/2 * 255, B = (1 + nz)/2 * 255): "
    "camera-facing (+Z) is light blue (128, 128, 255), left-facing (-X) is "
    "pinkish red (255, 128, 128), right-facing (+X) is teal (0, 128, 128), "
    "upward-facing (+Y) is light green (128, 255, 128), downward-facing (-Y) "
    "is purple (128, 0, 128), tilted up+camera is pale cyan (128, 218, 218), "
    "tilted left+camera is orchid pink (218, 128, 218), and tilted "
    "right+camera is medium blue (37, 128, 218), blending smoothly across "
    "curves while stripping away all lighting, shadows, and textures. "
    "Ignore the paper cracks and creases, and predict the 3D surface normals "
    "of the person depicted in the photograph."
)

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {"type": "text", "text": prompt},
    ],
    generation_config={"thinking_level": "high"},
    response_format={
        "type": "image",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)

with open("normals_portrait.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("damaged_photo.png", { encoding: "base64" });

  const prompt =
    "Generate a camera-space 3D surface normal map aligned 1:1 with every pixel of this image (+x right, +y up, +z toward viewer; R = (1 - nx)/2 * 255, G = (1 + ny)/2 * 255, B = (1 + nz)/2 * 255): camera-facing (+Z) is light blue (128, 128, 255), left-facing (-X) is pinkish red (255, 128, 128), right-facing (+X) is teal (0, 128, 128), upward-facing (+Y) is light green (128, 255, 128), downward-facing (-Y) is purple (128, 0, 128), tilted up+camera is pale cyan (128, 218, 218), tilted left+camera is orchid pink (218, 128, 218), and tilted right+camera is medium blue (37, 128, 218), blending smoothly across curves while stripping away all lighting, shadows, and textures. Ignore the paper cracks and creases, and predict the 3D surface normals of the person depicted in the photograph.";

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/png", data: imageB64 },
      { type: "text", text: prompt },
    ],
    generation_config: { thinking_level: "high" },
    response_format: {
      type: "image",
      mime_type: "image/png",
      image_size: "2K",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("normals_portrait.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("damaged_photo.png"));

var prompt =
    "Generate a camera-space 3D surface normal map aligned 1:1 with every " +
    "pixel of this image (+x right, +y up, +z toward viewer; " +
    "R = (1 - nx)/2 * 255, G = (1 + ny)/2 * 255, B = (1 + nz)/2 * 255): " +
    "camera-facing (+Z) is light blue (128, 128, 255), left-facing (-X) is " +
    "pinkish red (255, 128, 128), right-facing (+X) is teal (0, 128, 128), " +
    "upward-facing (+Y) is light green (128, 255, 128), downward-facing (-Y) " +
    "is purple (128, 0, 128), tilted up+camera is pale cyan (128, 218, 218), " +
    "tilted left+camera is orchid pink (218, 128, 218), and tilted " +
    "right+camera is medium blue (37, 128, 218), blending smoothly across " +
    "curves while stripping away all lighting, shadows, and textures. " +
    "Ignore the paper cracks and creases, and predict the 3D surface normals " +
    "of the person depicted in the photograph.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = imageB64,
        }),
        Content.CreateText(new TextContent { Text = prompt }),
    }),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.High },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("normals_portrait.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < damaged_photo.png | tr -d '\n' > damaged_photo.b64

jq -n --rawfile img damaged_photo.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/png", data: $img},
    {type: "text", text: "Generate a camera-space 3D surface normal map aligned 1:1 with every pixel of this image (+x right, +y up, +z toward viewer; R = (1 - nx)/2 * 255, G = (1 + ny)/2 * 255, B = (1 + nz)/2 * 255): camera-facing (+Z) is light blue (128, 128, 255), left-facing (-X) is pinkish red (255, 128, 128), right-facing (+X) is teal (0, 128, 128), upward-facing (+Y) is light green (128, 255, 128), downward-facing (-Y) is purple (128, 0, 128), tilted up+camera is pale cyan (128, 218, 218), tilted left+camera is orchid pink (218, 128, 218), and tilted right+camera is medium blue (37, 128, 218), blending smoothly across curves while stripping away all lighting, shadows, and textures. Ignore the paper cracks and creases, and predict the 3D surface normals of the person depicted in the photograph."}
  ],
  generation_config: {
    thinking_level: "high"
  },
  response_format: {
    type: "image",
    mime_type: "image/png",
    image_size: "2K"
  }
}' > normals_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @normals_req.json \
  -o normals_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  normals_resp.json | base64 -d > normals_portrait.png
```

![Crumpled cracked vintage portrait photo on the left, smooth 3D surface normals of the depicted person in the center, and flat light-blue normals of only the creased paper sheet on the right](https://www.gstatic.com/cloud-cms/4d16745b741e160f6c48be0eee6fc8c1.png)

To predict only the physical cracked paper surface instead of the depicted
portrait (shown on the right), replace the final sentence with `"Predict only
the surface normals of the crumpled blank paper sheet (flat light blue with only
physical cracks and creases), completely erasing all printed portrait, face,
hair, and clothing details."`

#### Post-processing and further reading {#visual-perception-resources}

* **RGB decoding code:** Use the
  [Gemini API Cookbook](https://github.com/google-gemini/cookbook) for Python
  code that decodes RGB maps into binary masks, metric depth values, and unit 3D
  surface normal vectors.
* **Full prompt templates and benchmarks:** Read
  [Promptable visual perception with Nano Banana 3](https://aistudio.google.com/learn/visual-perception-with-nano-banana-3)
  for additional prompt templates, benchmark results, and steerable examples.

### Direct upsampling {#direct-upsampling}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) on `v1beta`,
upscale 1 to 14 existing images while preserving their composition by setting
`generation_config.image_config.task` to `"upscale"`. Choose the target
resolution with `response_format.image_size` (`"2K"`, `"4K"`, or `"8K"`). When
you omit `image_size`, the API defaults to `"2K"`.

Pass image-only inputs in `input`, or pass `previous_interaction_id` to upscale
images generated in the previous turn. The API returns one upscaled image per
input image in input order.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta"})

with open("input_1k.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/jpeg", "data": image_b64},
    ],
    generation_config={
        "image_config": {
            "task": "upscale",
        },
    },
    response_format={
        "type": "image",
        "image_size": "4K",
        "mime_type": "image/png",
    },
)

with open("upscaled_4k.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });
  const imageB64 = fs.readFileSync("input_1k.jpg", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "image", mime_type: "image/jpeg", data: imageB64 },
    ],
    generation_config: {
      image_config: {
        task: "upscale",
      },
    },
    response_format: {
      type: "image",
      image_size: "4K",
      mime_type: "image/png",
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, "base64");
    fs.writeFileSync("upscaled_4k.png", buffer);
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions { ApiVersion = "v1beta" });
var imageB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("input_1k.jpg"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImageJpeg,
            Data = imageB64,
        }),
    }),
    GenerationConfig = new GenerationConfig
    {
        ImageConfig = new ImageConfig { Task = ImageConfigTask.Upscale },
    },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            ImageSize = ImageResponseFormatImageSize.FourK,
            MimeType = ImageResponseFormatMimeType.ImagePng,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("upscaled_4k.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < input_1k.jpg | tr -d '\n' > input_1k.b64

jq -n --rawfile img input_1k.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {type: "image", mime_type: "image/jpeg", data: $img}
  ],
  generation_config: {
    image_config: {
      task: "upscale"
    }
  },
  response_format: {
    type: "image",
    image_size: "4K",
    mime_type: "image/png"
  }
}' > upscale_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @upscale_req.json \
  -o upscale_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  upscale_resp.json | base64 -d > upscaled_4k.png
```

#### Direct upsampling rules and billing {#direct-upsampling-rules}

* **Image-only input (1 to 14 images, no text prompt):** Pass 1 to 14 images in
  `input` with no text prompt, or pass `previous_interaction_id` to upscale
  images from the previous turn. Including user text returns a
  `400 INVALID_ARGUMENT` error. The upsampler writes its own detail-enrichment
  prompt or reuses the previous turn's generation prompt in multi-turn
  sessions.
* **Omit `aspect_ratio`:** Direct upsampling preserves each input image's aspect
  ratio. Setting `aspect_ratio` in `response_format` or `image_config` returns a
  `400 INVALID_ARGUMENT` error.
* **Input dimension limits:** Each side must be 16 px to 16,384 px, total pixels
  must be at most `8192x8192` (~67.1 MP), and the aspect ratio must be between
  `1:8` and `8:1`.
* **`8K` minimum input size:** `8K` direct upsampling requires at least a
  `2K`-tier input (more than 2,048 patches of 32x32 px or a long side of at
  least 4,096 px). A standard square `2K` input is `2048x2048` (about 4 MP).
  Smaller inputs (such as `1K`) return a `400 INVALID_ARGUMENT` error because
  there is no `1K` to `8K` upsampler. To reach `8K` from a smaller image,
  upscale to `2K` first and then upscale the `2K` output to `8K`.
* **`2K` and `4K` sub-1K passthrough and scaling:** `2K` and `4K` accept inputs
  smaller than `1K` down to 16 px without pre-enlargement. Requesting `"4K"`
  applies 4x scaling for inputs up to 2,048 patches of 32x32 px (for example,
  `512x512` outputs `2048x2048`) and 2x scaling for inputs above 2,048 patches
  (for example, `2048x2048` outputs `4096x4096`).
* **Token billing:** Each upsampled input image consumes `1,120` input image
  tokens. Output billing uses the actual decoded output resolution tier, capped
  at the requested tier (`1K`: `1,120` tokens, `2K`: `1,680` tokens, `4K`:
  `3,780` tokens, and `8K`: `11,340` tokens). For example, upscaling a
  `512x512` image with `"4K"` produces a `2048x2048` image and bills at the
  `2K` output tier (`1,680` tokens), not `4K`.
* **Tools, thinking, and timeouts:** Tools (such as Google Search grounding) are
  not supported during direct upsampling, and `thinking_level` has no effect.
  Configure a client timeout of 300 seconds or higher for `4K` and `8K`
  upsampling.

### Layered SVG generation {#svg-layering}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) on `v1beta`,
set `generation_config.image_config.task` to `"svg_layering"` to generate a
self-contained layered SVG (`image/svg+xml`) with editable `<text>` elements and
`<g>` groups alongside a flattened PNG preview in `steps[]`.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta", "timeout": 300_000})

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=(
        "A minimalist mid-century modern poster for a jazz festival in Paris, "
        "bold geometric saxophone silhouette, warm terracotta, navy, and cream palette, "
        "clean title 'PARIS JAZZ 2026'."
    ),
    response_modalities=["text", "image"],
    generation_config={
        "image_config": {"task": "svg_layering"},
        "thinking_level": "medium",
    },
    response_format={
        "type": "image",
        "aspect_ratio": "3:4",
        "image_size": "2K",
    },
)

for step in interaction.steps or []:
    if step.type != "model_output":
        continue
    for item in step.content or []:
        if item.type == "image" and item.data:
            out = (
                "layered_poster.svg"
                if "svg" in str(item.mime_type or "")
                else "layered_poster_preview.png"
            )
            with open(out, "wb") as f:
                f.write(base64.b64decode(item.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta", timeout: 300_000 } });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input:
      "A minimalist mid-century modern poster for a jazz festival in Paris, " +
      "bold geometric saxophone silhouette, warm terracotta, navy, and cream palette, " +
      "clean title 'PARIS JAZZ 2026'.",
    response_modalities: ["text", "image"],
    generation_config: {
      image_config: { task: "svg_layering" },
      thinking_level: "medium",
    },
    response_format: {
      type: "image",
      aspect_ratio: "3:4",
      image_size: "2K",
    },
  });

  for (const step of interaction.steps ?? []) {
    if (step.type !== "model_output") {
      continue;
    }
    for (const item of step.content ?? []) {
      if (item.type !== "image" || !item.data) {
        continue;
      }
      const out = String(item.mime_type ?? "").includes("svg")
        ? "layered_poster.svg"
        : "layered_poster_preview.png";
      fs.writeFileSync(out, Buffer.from(item.data, "base64"));
    }
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A minimalist mid-century modern poster for a jazz festival in Paris, " +
        "bold geometric saxophone silhouette, warm terracotta, navy, and cream palette, " +
        "clean title 'PARIS JAZZ 2026'."),
    ResponseModalities = new List<ResponseModality>
    {
        ResponseModality.Text,
        ResponseModality.Image,
    },
    GenerationConfig = new GenerationConfig
    {
        ImageConfig = new ImageConfig { Task = ImageConfigTask.SvgLayering },
        ThinkingLevel = ThinkingLevel.Medium,
    },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("3:4"),
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (!step.Type.Equals(StepType.ModelOutput) || step.ModelOutputStep?.Content == null)
    {
        continue;
    }
    foreach (var item in step.ModelOutputStep.Content)
    {
        if (item.ImageContent?.Data != null)
        {
            var outputPath = (item.ImageContent.MimeType?.Value ?? "").Contains("svg")
                ? "layered_poster.svg"
                : "layered_poster_preview.png";
            await File.WriteAllBytesAsync(outputPath, Convert.FromBase64String(item.ImageContent.Data));
        }
    }
}
```

REST

```bash
curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A minimalist mid-century modern poster for a jazz festival in Paris, bold geometric saxophone silhouette, warm terracotta, navy, and cream palette, clean title '\''PARIS JAZZ 2026'\''.",
    "response_modalities": ["text", "image"],
    "generation_config": {
      "image_config": {"task": "svg_layering"},
      "thinking_level": "medium"
    },
    "response_format": {
      "type": "image",
      "aspect_ratio": "3:4",
      "image_size": "2K"
    }
  }' -o svg_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image" and ((.mime_type // "") | contains("svg")))][0].data' \
  svg_resp.json | base64 -d > layered_poster.svg

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image" and ((.mime_type // "") | contains("svg") | not))][0].data' \
  svg_resp.json | base64 -d > layered_poster_preview.png
```

![Layered SVG poster generated with task svg_layering showing a mid-century modern geometric saxophone in terracotta, navy, and cream with editable PARIS JAZZ 2026 vector typography](https://www.gstatic.com/cloud-cms/864a5b92ba8d9bfcde718c708473e423.png)

**Layered SVG rules and billing:**

* **Single-turn only:** Multi-turn chaining (`previous_interaction_id`) is not
  supported when `image_config.task` is `"svg_layering"`.
* **Tools and timeouts:** Tools (such as Google Search, Image Search, and code
  execution) are not supported during SVG layering. Configure a client timeout
  of 300 seconds or higher.
* **Token billing:** Layered SVG outputs share the standard text and image
  output token rates on `gemini-nano-banana-3` rather than a separate pricing
  tier.

### Hard mask-based editing {#hard-mask-editing}

Available only on Gemini Nano Banana 3 (`gemini-nano-banana-3`) on `v1beta`,
hard mask-based editing restricts edits to the white region of a binary PNG mask
while keeping unmasked black pixels preserved. Tag one input image with
`annotations: [{"type": "image_metadata", "reference_type": "base_image"}]` and
a matching-size binary PNG with `reference_type: "mask"`.

Python

```python
import base64
from google import genai

client = genai.Client(http_options={"api_version": "v1beta", "timeout": 300_000})

with open("base_photo.png", "rb") as f:
    base_b64 = base64.b64encode(f.read()).decode("utf-8")
with open("binary_mask.png", "rb") as f:
    mask_b64 = base64.b64encode(f.read()).decode("utf-8")

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
            "type": "image",
            "mime_type": "image/png",
            "data": base_b64,
            "annotations": [
                {"type": "image_metadata", "reference_type": "base_image"}
            ],
        },
        {
            "type": "image",
            "mime_type": "image/png",
            "data": mask_b64,
            "annotations": [
                {"type": "image_metadata", "reference_type": "mask"}
            ],
        },
        {
            "type": "text",
            "text": (
                "Replace the cracked blue mug inside the masked area with a matte "
                "terracotta ceramic mug with a carved leaf pattern, matching the "
                "soft workshop lighting."
            ),
        },
    ],
    response_modalities=["text", "image"],
    response_format={"type": "image", "mime_type": "image/png", "image_size": "2K"},
    generation_config={"thinking_level": "medium"},
)

if interaction.output_image and interaction.output_image.data:
    with open("edited_mug.png", "wb") as f:
        f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta", timeout: 300_000 } });
  const baseB64 = fs.readFileSync("base_photo.png", { encoding: "base64" });
  const maskB64 = fs.readFileSync("binary_mask.png", { encoding: "base64" });

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {
        type: "image",
        mime_type: "image/png",
        data: baseB64,
        annotations: [{ type: "image_metadata", reference_type: "base_image" }],
      },
      {
        type: "image",
        mime_type: "image/png",
        data: maskB64,
        annotations: [{ type: "image_metadata", reference_type: "mask" }],
      },
      {
        type: "text",
        text: "Replace the cracked blue mug inside the masked area with a matte terracotta ceramic mug with a carved leaf pattern, matching the soft workshop lighting.",
      },
    ],
    response_modalities: ["text", "image"],
    generation_config: { thinking_level: "medium" },
    response_format: { type: "image", mime_type: "image/png", image_size: "2K" },
  });

  if (interaction.output_image && interaction.output_image.data) {
    fs.writeFileSync(
      "edited_mug.png",
      Buffer.from(interaction.output_image.data, "base64")
    );
  }
}

await main();
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;
using HttpOptions = Google.GenAI.Types.HttpOptions;

var client = new Client(httpOptions: new HttpOptions
{
    ApiVersion = "v1beta",
    Timeout = 300_000,
});
var baseB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("base_photo.png"));
var maskB64 = Convert.ToBase64String(await File.ReadAllBytesAsync("binary_mask.png"));

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = baseB64,
            Annotations = new List<ImageAnnotation>
            {
                ImageAnnotation.CreateImageMetadata(new ImageMetadata
                {
                    ReferenceType = ImageReferenceType.BaseImage,
                }),
            },
        }),
        Content.CreateImage(new ImageContent
        {
            MimeType = ImageContentMimeType.ImagePng,
            Data = maskB64,
            Annotations = new List<ImageAnnotation>
            {
                ImageAnnotation.CreateImageMetadata(new ImageMetadata
                {
                    ReferenceType = ImageReferenceType.Mask,
                }),
            },
        }),
        Content.CreateText(new TextContent
        {
            Text =
                "Replace the cracked blue mug inside the masked area with a matte " +
                "terracotta ceramic mug with a carved leaf pattern, matching the " +
                "soft workshop lighting.",
        }),
    }),
    ResponseModalities = new List<ResponseModality>
    {
        ResponseModality.Text,
        ResponseModality.Image,
    },
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.Medium },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImagePng,
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("edited_mug.png", Convert.FromBase64String(data));
}
```

REST

```bash
base64 < base_photo.png | tr -d '\n' > base.b64
base64 < binary_mask.png | tr -d '\n' > mask.b64

jq -n --rawfile base base.b64 --rawfile mask mask.b64 '{
  model: "gemini-nano-banana-3",
  input: [
    {
      type: "image",
      mime_type: "image/png",
      data: $base,
      annotations: [{type: "image_metadata", reference_type: "base_image"}]
    },
    {
      type: "image",
      mime_type: "image/png",
      data: $mask,
      annotations: [{type: "image_metadata", reference_type: "mask"}]
    },
    {
      type: "text",
      text: "Replace the cracked blue mug inside the masked area with a matte terracotta ceramic mug with a carved leaf pattern, matching the soft workshop lighting."
    }
  ],
  response_modalities: ["text", "image"],
  generation_config: {thinking_level: "medium"},
  response_format: {type: "image", mime_type: "image/png", image_size: "2K"}
}' > hard_mask_req.json

curl -sS --max-time 300 -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d @hard_mask_req.json \
  -o hard_mask_resp.json

jq -r '[.steps[] | select(.type == "model_output") | .content[] | select(.type == "image")][0].data' \
  hard_mask_resp.json | base64 -d > edited_mug.png
```

![Hard mask-based editing example showing the original cracked blue mug on the left, the binary white-on-black PNG mask in the center, and the edited matte terracotta ceramic mug on the right with unmasked pixels preserved](https://www.gstatic.com/cloud-cms/72c9611eef878942b98e8dd901462bd0.png)

**Hard mask requirements:**

* **Lossless PNG mask with exact dimensions:** The `mask` image must be
  `image/png` (`image/jpeg` returns a `400 INVALID_ARGUMENT` error) and match
  the EXIF-oriented pixel width and height of `base_image`. Apply EXIF
  transposition before generating the mask if your base image is a camera JPEG.
* **Mask polarity:** White pixels (`> 127`) are editable; black pixels
  (`<= 127`) remain preserved. At least one white pixel is required.
* **Base image resolution limits:** `base_image` must fall between `512x512`
  and the `2K` patch budget, with at most an `8:1` aspect ratio.

### Use up to 14 reference images {#use-14-images}

Nano Banana models allow you to mix up to 14 reference images. These 14 images
can include the following:

| Gemini Nano Banana 3, Gemini Nano Banana 2.1, and Gemini 3.1 Flash Image | Gemini 3 Pro Image |
| :--- | :--- |
| Up to 10 images of objects with high-fidelity to include in the final image | Up to 6 images of objects with high-fidelity to include in the final image |
| Up to 4 images of characters to maintain character consistency | Up to 5 images of characters to maintain character consistency |
| Not applicable | Up to 3 images to be used as style references |

Python

```python
from google import genai
from google.genai import types
from PIL import Image
import base64

prompt = "An office group photo of these people, they are making funny faces."

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
            "type": "text",
            "text": prompt,
        },
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
    ],
    response_format={
        "type": "image",
        "aspect_ratio": "5:4",
        "image_size": "2K"
    },
)

with open("office.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-nano-banana-3",
  input: [
    {
      type: "text",
      text: "An office group photo of these people, they are making funny faces.",
    },
    { type: "image", mime_type: "image/jpeg", data: base64ImageFile1 },
    { type: "image", mime_type: "image/jpeg", data: base64ImageFile2 },
    { type: "image", mime_type: "image/jpeg", data: base64ImageFile3 },
    { type: "image", mime_type: "image/jpeg", data: base64ImageFile4 },
    { type: "image", mime_type: "image/jpeg", data: base64ImageFile5 },
  ],
  response_format: {
    type: "image",
    aspect_ratio: "5:4",
    image_size: "2K",
  },
});

if (interaction.output_image && interaction.output_image.data) {
  const buffer = Buffer.from(interaction.output_image.data, 'base64');
  fs.writeFileSync('office.png', buffer);
}
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.ImageResponseFormatImageSize;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

String prompt = "An office group photo of these people, they are making funny faces.";

byte[] imageBytes = Files.readAllBytes(Paths.get("/path/to/person.png"));
String base64Image = Base64.getEncoder().encodeToString(imageBytes);

Content textContent = TextContent.builder().text(prompt).build();
Content imageContent =
    ImageContent.builder()
        .data(base64Image)
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();

List<Content> contents =
    Arrays.asList(
        textContent,
        imageContent,
        imageContent,
        imageContent,
        imageContent,
        imageContent);

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .aspectRatio(ImageResponseFormatAspectRatio.of("5:4"))
                .imageSize(ImageResponseFormatImageSize.TWO_K)
                .build()));

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] outBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("office.png"), outBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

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

    prompt := "An office group photo of these people, they are making funny faces."

    imageBytes, err := os.ReadFile("/path/to/person.png")
    if err != nil {
        log.Fatal(err)
    }
    base64Image := base64.StdEncoding.EncodeToString(imageBytes)

    textContent := interactions.NewContent(interactions.TextContent{
        Text: prompt,
    })
    imageContent := interactions.NewContent(interactions.ImageContent{
        Data:     genai.Ptr(base64Image),
        MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
    })

    contents := []interactions.Content{
        textContent,
        imageContent,
        imageContent,
        imageContent,
        imageContent,
        imageContent,
    }

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            AspectRatio: interactions.ImageResponseFormatAspectRatio("5:4").ToPointer(),
            ImageSize:   interactions.ImageResponseFormatImageSizeTwoK.ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput(contents),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        outBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("office.png", outBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var prompt = "An office group photo of these people, they are making funny faces.";
var imageBytes = await File.ReadAllBytesAsync("/path/to/person.png");
var base64Image = Convert.ToBase64String(imageBytes);

var textContent = Content.CreateText(new TextContent { Text = prompt });
var imageContent = Content.CreateImage(new ImageContent
{
    Data = base64Image,
    MimeType = ImageContentMimeType.ImagePng,
});

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        textContent,
        imageContent,
        imageContent,
        imageContent,
        imageContent,
        imageContent,
    }),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("5:4"),
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("office.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
"https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d "{
    \"model\": \"gemini-nano-banana-3\",
    \"input\": [
      {\"type\": \"text\", \"text\": \"An office group photo of these people, they are making funny faces.\"},
      {\"type\": \"image\", \"mime_type\": \"image/png\", \"data\": \"[BASE64_DATA_IMG_1]\"},
      {\"type\": \"image\", \"mime_type\": \"image/png\", \"data\": \"[BASE64_DATA_IMG_2]\"},
      {\"type\": \"image\", \"mime_type\": \"image/png\", \"data\": \"[BASE64_DATA_IMG_3]\"},
      {\"type\": \"image\", \"mime_type\": \"image/png\", \"data\": \"[BASE64_DATA_IMG_4]\"},
      {\"type\": \"image\", \"mime_type\": \"image/png\", \"data\": \"[BASE64_DATA_IMG_5]\"}
    ],
    \"response_format\": {
      \"type\": \"image\",
      \"aspect_ratio\": \"5:4\",
      \"image_size\": \"2K\"
    }
  }"
```

CLI

```bash
# The CLI caps inline -i inputs at ~14 MB combined raw data per request (20 MB body with base64). Use gemini-api files upload --wait for larger files.
gemini-api image "An office group photo of these people, they are making funny faces." \
  -i person1.png -i person2.png -i person3.png -i person4.png -i person5.png \
  --aspect-ratio 5:4 \
  --image-size 2K \
  --output-mime-type image/png \
  --out office.png
```

![AI-generated office group photo](https://www.gstatic.com/cloud-cms/e4b16a85c6cedde829bc7532c456fe5a.jpeg)

### Grounding with Google Search {#use-with-grounding}

Use the [Google Search tool](/docs/google-search) to generate images
based on real-time information, such as weather forecasts, stock charts, or
recent events.

Note that when using Grounding with Google Search with image generation,
image-based search results are not passed to the generation model and are
excluded from the response (see [Grounding with Google Image Search](/docs/image-generation#image-search)).

> **Note:**
>
> Grounding with Google Search is not supported by the
> `gemini-3.1-flash-lite-image` model.

Python

```python
from google import genai
from google.genai import types
import base64
prompt = "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day"

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=prompt,
    tools=[{"type": "google_search"}],
    response_format={
        "type": "image",
        "mime_type": "image/jpeg",
        "aspect_ratio": "16:9"
    },
)

with open("weather.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day",
    tools: [{"type": "google_search"}],
    response_format: {
      type: "image",
      mime_type: "image/jpeg",
      aspect_ratio: "16:9",
      image_size: "2K"
    },
  });

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, 'base64');
    fs.writeFileSync('weather.png', buffer);
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.GoogleSearch;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.ImageResponseFormatMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;

String prompt =
    "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day";

Client client = new Client();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .mimeType(ImageResponseFormatMimeType.IMAGE_JPEG)
                .aspectRatio(ImageResponseFormatAspectRatio.of("16:9"))
                .build()));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.of(prompt))
        .tools(Arrays.asList(new GoogleSearch()))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("weather.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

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

    prompt := "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day"

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            MimeType:    interactions.ImageResponseFormatMimeTypeImageJpeg.ToPointer(),
            AspectRatio: interactions.ImageResponseFormatAspectRatio("16:9").ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(prompt),
            Tools: []interactions.Tool{
                interactions.NewTool(interactions.GoogleSearch{}),
            },
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("weather.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var prompt =
    "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(prompt),
    Tools = new List<Tool> { Tool.CreateGoogleSearch(new GoogleSearch()) },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImageJpeg,
            AspectRatio = ImageResponseFormatAspectRatio.Of("16:9"),
        })),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("weather.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [
      {"type": "text", "text": "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day"}
    ],
    "tools": [{"type": "google_search"}],
    "response_format": {
      "type": "image",
      "mime_type": "image/jpeg",
      "aspect_ratio": "16:9"
    }
  }'
```

CLI

```bash
# Add -o json to include citations and text when returned. Pass --raw-response -o json instead of --out to inspect search_suggestions.
gemini-api image "Visualize the current weather forecast for the next 5 days in San Francisco as a clean, modern weather chart. Add a visual on what I should wear each day" \
  --search web \
  --output-mime-type image/jpeg \
  --aspect-ratio 16:9 \
  --out weather.jpg
```

![AI-generated five day weather chart for San Francisco](https://www.gstatic.com/cloud-cms/3444f386f283ac68b9d97cfe37c2f588.png)

The response includes `google_search_call` and `google_search_result` steps,
along with inline `url_citation` annotations on the text step:

- **`google_search_result`**: Contains `search_suggestions`, an HTML snippet
  for rendering search suggestions in your UI.

- **`url_citation` annotations**: Inline citations on the text step linking
  parts of the response to their web sources.


### Grounding with Google Search for images (Nano Banana 3, Nano Banana 2.1, and 3.1 Flash) {#image-search}

> **Note:**
>
> This feature is available for the Gemini Nano Banana 3, Gemini Nano Banana 2.1, and Gemini 3.1 Flash Image models.

Grounding with Google Image Search allows models to use web images retrieved via
Google Image Search as visual context for image generation. Image Search is a
new search type within the existing Grounding with Google Search tool,
functioning alongside standard [Web Search](/docs/image-generation#use-with-grounding).

To enable Image Search, configure the `google_search` tool in your API request
and specify `image_search` within the `search_types` array. Image Search can be
used independently or together with Web Search.

Python

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A detailed painting of a Timareta butterfly resting on a flower",
    tools=[{
      "type": "google_search",
      "search_types": ["web_search", "image_search"]
    }]
)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A detailed painting of a Timareta butterfly resting on a flower",
    tools: [{
      "type": "google_search",
      "search_types": ["web_search", "image_search"]
    }]
  });
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.GoogleSearch;
import com.google.genai.gaos.models.interactions.GoogleSearchSearchType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.util.Arrays;

Client client = new Client();

GoogleSearch searchTool =
    GoogleSearch.builder()
        .searchTypes(
            Arrays.asList(
                GoogleSearchSearchType.WEB_SEARCH, GoogleSearchSearchType.IMAGE_SEARCH))
        .build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A detailed painting of a Timareta butterfly resting on a flower"))
        .tools(Arrays.asList(searchTool))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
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

    searchTool := interactions.GoogleSearch{
        SearchTypes: []interactions.GoogleSearchSearchType{
            interactions.GoogleSearchSearchTypeWebSearch,
            interactions.GoogleSearchSearchTypeImageSearch,
        },
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("A detailed painting of a Timareta butterfly resting on a flower"),
            Tools: []interactions.Tool{
                interactions.NewTool(searchTool),
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var searchTool = new GoogleSearch
{
    SearchTypes = new List<GoogleSearchSearchType>
    {
        GoogleSearchSearchType.WebSearch,
        GoogleSearchSearchType.ImageSearch,
    },
};

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A detailed painting of a Timareta butterfly resting on a flower"),
    Tools = new List<Tool> { Tool.CreateGoogleSearch(searchTool) },
});
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A detailed painting of a Timareta butterfly resting on a flower",
    "tools": [{"type": "google_search", "search_types": ["web_search", "image_search"]}]
  }'
```

**Display requirements**

When you use Image Search within Grounding with Google Search, you must display
the `search_suggestions` from the `google_search_result` step. Full usage
requirements are detailed in the
[Terms of Service](/docs/terms#grounding-with-google-search).

**Response**

For grounded responses using image search, the API returns inline citations
and attribution metadata as part of the response steps:

* **`url_citation` annotations**: Inline citations on the text content block
  within `model_output`, linking the generated content to its source.

* **`google_search_result`**: Contains `search_suggestions`, an HTML
  snippet for rendering search suggestions in your UI.


### Video-to-image generation (Nano Banana 3, Nano Banana 2.1, 3.1 Flash, and 3.1 Flash Lite) {#video-to-image}

> **Note:**
>
> This feature is available for the Gemini Nano Banana 3, Gemini Nano Banana 2.1, Gemini 3.1 Flash Image, and Gemini 3.1 Flash Lite Image models.

Video-to-image generation allows you to generate new images using a video's
context as a multimodal reference. This is useful for creating high-quality
video thumbnails, cinematic
posters, summary infographics, or new artwork inspired by a video scene.

During generation, the model analyzes the video frames in context to extract
visual themes and key events, then uses them alongside your text prompt to
synthesize the output image.

You can pass public [YouTube URLs](/docs/video-understanding#youtube)
directly in your API request or upload local video files using the
[Files API](/docs/files).

Python

```python
from google import genai
from google.genai import types
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
            "type": "video",
            "uri": "https://www.youtube.com/watch?v=UTdfxFyOQTI",
            "mime_type": "video/mp4"
        },
        {"type": "text", "text": "Generate a poster image that captures the key themes of this video."}
    ],
    response_format={"type": "image", "aspect_ratio": "16:9"}
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("video_poster.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
                print("Image saved as video_poster.png")
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {
        type: "video",
        uri: "https://www.youtube.com/watch?v=UTdfxFyOQTI",
        mime_type: "video/mp4"
      },
      { type: "text", text: "Generate a poster image that captures the key themes of this video." }
    ],
    response_format: {
      type: "image",
      aspect_ratio: "16:9"
    }
  });

  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("video_poster.png", buffer);
        }
          console.log("Image saved as video_poster.png");
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.interactions.VideoContent;
import com.google.genai.gaos.models.interactions.VideoContentMimeType;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

Content videoContent =
    VideoContent.builder()
        .uri("https://www.youtube.com/watch?v=UTdfxFyOQTI")
        .mimeType(VideoContentMimeType.VIDEO_MP4)
        .build();
Content textContent =
    TextContent.builder()
        .text("Generate a poster image that captures the key themes of this video.")
        .build();

List<Content> contents = Arrays.asList(videoContent, textContent);

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .aspectRatio(ImageResponseFormatAspectRatio.of("16:9"))
                .build()));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content block : outputStep.content().get()) {
          if (block instanceof TextContent) {
            System.out.println(((TextContent) block).text().orElse(""));
          } else if (block instanceof ImageContent) {
            ImageContent img = (ImageContent) block;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("video_poster.png"), imgBytes);
              System.out.println("Image saved as video_poster.png");
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    contents := []interactions.Content{
        interactions.NewContent(interactions.VideoContent{
            URI:      genai.Ptr("https://www.youtube.com/watch?v=UTdfxFyOQTI"),
            MimeType: interactions.VideoContentMimeTypeVideoMp4.ToPointer(),
        }),
        interactions.NewContent(interactions.TextContent{
            Text: "Generate a poster image that captures the key themes of this video.",
        }),
    }

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            AspectRatio: interactions.ImageResponseFormatAspectRatio("16:9").ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput(contents),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, block := range step.ModelOutputStep.Content {
                if block.TextContent != nil {
                    fmt.Println(block.TextContent.Text)
                } else if block.ImageContent != nil && block.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*block.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("video_poster.png", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                    fmt.Println("Image saved as video_poster.png")
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateVideo(new VideoContent
        {
            Uri = "https://www.youtube.com/watch?v=UTdfxFyOQTI",
            MimeType = VideoContentMimeType.VideoMp4,
        }),
        Content.CreateText(new TextContent
        {
            Text = "Generate a poster image that captures the key themes of this video.",
        }),
    }),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("16:9"),
        })),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var block in step.ModelOutputStep.Content)
        {
            if (block.TextContent != null)
            {
                Console.WriteLine(block.TextContent.Text);
            }
            else if (block.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "video_poster.png",
                    Convert.FromBase64String(block.ImageContent.Data));
                Console.WriteLine("Image saved as video_poster.png");
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [
      {
        "type": "video",
        "uri": "https://www.youtube.com/watch?v=UTdfxFyOQTI",
        "mime_type": "video/mp4"
      },
      {
        "type": "text",
        "text": "Generate a poster image that captures the key themes of this video."
      }
    ],
    "response_format": {
      "type": "image",
      "aspect_ratio": "16:9"
    }
  }'
```

CLI

```bash
gemini-api image "Generate a poster image that captures the key themes of this video." \
  -i "https://www.youtube.com/watch?v=UTdfxFyOQTI" \
  --aspect-ratio 16:9 \
  --output-mime-type image/png \
  --out video_poster.png
```

![AI-generated infographic from a youtube video](https://www.gstatic.com/cloud-cms/f0d79a97f2742cf79b96cc961e8625bb.jpg)

### Generate images up to 8K resolution {#generate-4k-images}

Nano Banana image models generate 1K images by default and support 2K and 4K
output. Gemini Nano Banana 3 (`gemini-nano-banana-3`) also supports 8K output,
and Gemini 3.1 Flash Image supports 512px (0.5K) output (not supported on
Gemini Nano Banana 3 or Gemini Nano Banana 2.1). To choose a resolution, set
`image_size` in `response_format`.

Use an uppercase `K` (`1K`, `2K`, `4K`, or `8K`). Lowercase values (such as
`1k`) are rejected. Requests using `"8K"` require the `v1beta` API version
(`http_options={"api_version": "v1beta"}` in Python or
`{ httpOptions: { apiVersion: "v1beta" } }` in JavaScript). Because `8K`
outputs return larger payloads and require additional upsampling time,
configure a client timeout of 300 seconds or higher.

Python

```python
from google import genai
from google.genai import types
import base64

prompt = "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English."

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=prompt,
    response_format={
        "type": "image",
        "mime_type": "image/jpeg",
        "aspect_ratio": "1:1",
        "image_size": "1K"
    },
)

print(interaction.output_text)

with open("butterfly.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English.",
    response_format: {
      type: "image",
      mime_type: "image/jpeg",
      aspect_ratio: "1:1",
      image_size: "1K",
    },
  });

  console.log(interaction.output_text);

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, 'base64');
    fs.writeFileSync('butterfly.png', buffer);
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.ImageResponseFormatImageSize;
import com.google.genai.gaos.models.interactions.ImageResponseFormatMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

String prompt =
    "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English.";

Client client = new Client();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .mimeType(ImageResponseFormatMimeType.IMAGE_JPEG)
                .aspectRatio(ImageResponseFormatAspectRatio.of("1:1"))
                .imageSize(ImageResponseFormatImageSize.ONE_K)
                .build()));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.of(prompt))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("butterfly.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    prompt := "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English."

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            MimeType:    interactions.ImageResponseFormatMimeTypeImageJpeg.ToPointer(),
            AspectRatio: interactions.ImageResponseFormatAspectRatio("1:1").ToPointer(),
            ImageSize:   interactions.ImageResponseFormatImageSizeOneK.ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput(prompt),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("butterfly.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var prompt =
    "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(prompt),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            MimeType = ImageResponseFormatMimeType.ImageJpeg,
            AspectRatio = ImageResponseFormatAspectRatio.Of("1:1"),
            ImageSize = ImageResponseFormatImageSize.OneK,
        })),
});

Console.WriteLine(response.Interaction?.OutputText);

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("butterfly.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English.",
    "response_format": {
      "type": "image",
      "mime_type": "image/jpeg",
      "aspect_ratio": "1:1",
      "image_size": "1K"
    }
  }'
```

CLI

```bash
gemini-api image "Da Vinci style anatomical sketch of a dissected Monarch butterfly. Detailed drawings of the head, wings, and legs on textured parchment with notes in English." \
  --output-mime-type image/jpeg \
  --aspect-ratio 1:1 \
  --image-size 1K \
  --out butterfly.jpg
```

The following is an example image generated from this prompt:

![AI-generated Da Vinci style anatomical sketch of a dissected Monarch
butterfly.](https://www.gstatic.com/cloud-cms/c111455910e372aa2c46d7cb7b0c5d85.png)

### Thinking Process {#thinking-process}

Gemini 3 image models are thinking models that use a reasoning
process ("Thinking") for complex prompts. This feature is enabled by default and
cannot be disabled in the API. To learn more about the thinking process, see
the [Gemini Thinking](/docs/thinking) guide.

The model generates up to two interim images to test composition and logic. The
last image within Thinking is also the final rendered image.

You can check the thoughts that lead to the final image being produced.

Python

```python
for step in interaction.steps:
    if step.type == "thought":
        for content_block in step.summary:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                image = Image.open(io.BytesIO(base64.b64decode(content_block.data)))
                image.show()
```

JavaScript

```javascript
for (const step of interaction.steps) {
  if (step.type === "thought") {
    for (const contentBlock of step.summary) {
      if (contentBlock.type === "text") {
        console.log(contentBlock.text);
      } else if (contentBlock.type === "image") {
        if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("thought_image.png", buffer);
        }
      }
    }
  }
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.interactions.ThoughtStep;
import com.google.genai.gaos.models.interactions.ThoughtSummaryContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A futuristic city built inside a giant glass bottle floating in space"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ThoughtStep) {
      ThoughtStep thoughtStep = (ThoughtStep) step;
      if (thoughtStep.summary().isPresent()) {
        for (ThoughtSummaryContent contentBlock : thoughtStep.summary().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("thought_image.png"), imgBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("A futuristic city built inside a giant glass bottle floating in space"),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ThoughtStep != nil {
            for _, contentBlock := range step.ThoughtStep.Summary {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("thought_image.png", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A futuristic city built inside a giant glass bottle floating in space"),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.Thought) && step.ThoughtStep?.Summary != null)
    {
        foreach (var contentBlock in step.ThoughtStep.Summary)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "thought_image.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

#### Interleaved text and images {#interleaved-output}

While standard image generation models only output images, some advanced Gemini
3 models (such as `gemini-3-pro-image`) can generate interleaved
content-like stories or instructional guides containing both text blocks and
illustrations inside the same response.

Because the output is complex and interleaved, convenience properties like
`.output_image` or `.output_text` will not capture the full sequence. To access
and save interleaved content, you must manually iterate over `steps`:

Python

```python
interaction = client.interactions.create(
    model="gemini-3-pro-image",
    input="Write the story of the lifecycle of a monarch butterfly, interleave illustrations",
)

image_counter = 1
for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                filename = f"butterfly_lifecycle_{image_counter}.png"
                with open(filename, "wb") as f:
                    f.write(base64.b64decode(content_block.data))
                print(f"\n[Saved illustration: {filename}]\n")
                image_counter += 1
```

JavaScript

```javascript
const interaction = await ai.interactions.create({
    model: "gemini-3-pro-image",
    input: "Write the story of the lifecycle of a monarch butterfly, interleave illustrations",
});

let imageCounter = 1;
for (const step of interaction.steps) {
  if (step.type === "model_output") {
    for (const contentBlock of step.content || []) {
      if (contentBlock.type === "text") {
        console.log(contentBlock.text);
      } else if (contentBlock.type === "image") {
        const buffer = Buffer.from(contentBlock.data, "base64");
        const filename = `butterfly_lifecycle_${imageCounter}.png`;
        fs.writeFileSync(filename, buffer);
        console.log(`\n[Saved illustration: ${filename}]\n`);
        imageCounter++;
      }
    }
  }
}
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-3-pro-image"))
        .input(
            InteractionsInput.of(
                "Write the story of the lifecycle of a monarch butterfly, interleave illustrations"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

int imageCounter = 1;
if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              String filename = String.format("butterfly_lifecycle_%d.png", imageCounter);
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get(filename), imgBytes);
              System.out.printf("%n[Saved illustration: %s]%n", filename);
              imageCounter++;
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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
            Model: interactions.Model("gemini-3-pro-image"),
            Input: interactions.NewInteractionsInput("Write the story of the lifecycle of a monarch butterfly, interleave illustrations"),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    imageCounter := 1
    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    filename := fmt.Sprintf("butterfly_lifecycle_%d.png", imageCounter)
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile(filename, imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                    fmt.Printf("\n[Saved illustration: %s]\n", filename)
                    imageCounter++
                }
            }
        }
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
    Model = "gemini-3-pro-image",
    Input = InteractionsInput.CreateStr(
        "Write the story of the lifecycle of a monarch butterfly, interleave illustrations"),
});

int imageCounter = 1;
foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                var filename = $"butterfly_lifecycle_{imageCounter}.png";
                await File.WriteAllBytesAsync(
                    filename,
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
                Console.WriteLine($"\n[Saved illustration: {filename}]\n");
                imageCounter++;
            }
        }
    }
}
```

#### Controlling thinking levels {#thinking-levels}

With Gemini Nano Banana 3, Gemini Nano Banana 2.1, Gemini 3.1 Flash Image, and
Gemini 3.1 Flash Lite Image, you can control the amount of thinking the model
uses to balance quality and latency:

| Model | Supported thinking levels | Default |
| :--- | :--- | :--- |
| **Gemini Nano Banana 3** | `minimal`, `medium`, `high` | `medium` |
| **Gemini Nano Banana 2.1** | `minimal`, `medium`, `high` | `medium` |
| **Gemini 3.1 Flash Image** | `minimal`, `high` | `minimal` |
| **Gemini 3.1 Flash Lite Image** | `minimal`, `high` | `minimal` |

Lower levels (`minimal` and `medium`) reduce latency. Higher levels (`high`) help
with dense layouts, multi-object segmentation, and complex layer splits.

Python

```python
from google import genai
from PIL import Image
import base64
import io

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A futuristic city built inside a giant glass bottle floating in space",
    generation_config={"thinking_level": "high"},
)

print(interaction.output_text)

image = Image.open(io.BytesIO(base64.b64decode(interaction.output_image.data)))

image.show()
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A futuristic city built inside a giant glass bottle floating in space",
    generation_config: { thinking_level: "high" },
  });

  console.log(interaction.output_text);

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, 'base64');
    fs.writeFileSync('image.png', buffer);
  }
}
await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.GenerationConfig;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ThinkingLevel;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A futuristic city built inside a giant glass bottle floating in space"))
        .generationConfig(GenerationConfig.builder().thinkingLevel(ThinkingLevel.HIGH).build())
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("futuristic_city.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("A futuristic city built inside a giant glass bottle floating in space"),
            GenerationConfig: &interactions.GenerationConfig{
                ThinkingLevel: interactions.ThinkingLevelHigh.ToPointer(),
            },
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("futuristic_city.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A futuristic city built inside a giant glass bottle floating in space"),
    GenerationConfig = new GenerationConfig { ThinkingLevel = ThinkingLevel.High },
});

Console.WriteLine(response.Interaction?.OutputText);

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("futuristic_city.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A futuristic city built inside a giant glass bottle floating in space",
    "generation_config": {
      "thinking_level": "high"
    }
  }'
```

CLI

```bash
gemini-api image "A futuristic city built inside a giant glass bottle floating in space" \
  --thinking-level high \
  --output-mime-type image/png \
  --out bottle_city.png
```

Note that thinking tokens are billed by default for thinking models, as the
[thinking process](/docs/image-generation#thinking-process) always happens by default whether you view
the process or not.

> **Note:**
>
> Nano Banana image generation models don't support
> `generation_config.max_output_tokens`, so omit it from image generation
> requests. This parameter doesn't cap image tokens or billed output, and setting
> it can cause incomplete or failed requests. Use
> `generation_config.thinking_level` and `response_format.image_size` to control
> reasoning depth, latency, and output tokens.

## Other image generation modes {#other-modes}

Although Nano Banana image generation models are recommended for most use cases,
you can also explore dedicated image generation models:

* **Imagen**: Google's legacy text-to-image models (shut down).

* **[Veo](/docs/video)**: Google's video generation model.


## Generate images in batch {#batch-api}

All of the image generation capabilities described on this page can also be
run as batch jobs using the [Batch API](/docs/batch-api).

## Prompting guide and strategies {#prompt-guide}

This section provides prompt examples and templates for common image generation
and editing workflows. Each example includes a re-usable template and a
sample prompt for the Interactions API.

### Prompts for generating images {#image-generation-prompts}

The following examples show how to use text prompts to generate various types of
images.

#### 1. Photorealistic scenes {#1-photorealistic-scenes}

Describe a scene in rich detail. The more specific you are, the more control you
have over the results.

Template

```none
A photorealistic [type of shot] of a [subject description] in a [setting
description]. [Description of the light]. Shot from a [camera angle]
with a [lens type].
```

Prompt

```none
A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9.
```

Python

```python
from google import genai
from google.genai import types
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9.",
    response_format=[
        {
            "type": "image",
            "mime_type": "image/jpeg",
            "aspect_ratio": "16:9",
        }
    ],
)

print(interaction.output_text)

with open("coral_reef.png", "wb") as f:

    f.write(base64.b64decode(interaction.output_image.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9.",
    response_format: [
      {
        type: "image",
        mime_type: "image/jpeg",
        aspect_ratio: "16:9",
      }
    ],
  });
  console.log(interaction.output_text);

  if (interaction.output_image && interaction.output_image.data) {
    const buffer = Buffer.from(interaction.output_image.data, 'base64');
    fs.writeFileSync('coral_reef.png', buffer);
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.ImageResponseFormatMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;

Client client = new Client();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        Arrays.asList(
            ResponseFormat.of(
                ImageResponseFormat.builder()
                    .mimeType(ImageResponseFormatMimeType.IMAGE_JPEG)
                    .aspectRatio(ImageResponseFormatAspectRatio.of("16:9"))
                    .build())));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9."))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("coral_reef.png"), imageBytes);
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    format := interactions.NewCreateModelInteractionResponseFormat([]interactions.ResponseFormat{
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            MimeType:    interactions.ImageResponseFormatMimeTypeImageJpeg.ToPointer(),
            AspectRatio: interactions.ImageResponseFormatAspectRatio("16:9").ToPointer(),
        }),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput("A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9."),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("coral_reef.png", imageBytes, 0644); err != nil {
            log.Fatal(err)
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9."),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateArrayOfResponseFormat(
        new List<ResponseFormat>
        {
            ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
            {
                MimeType = ImageResponseFormatMimeType.ImageJpeg,
                AspectRatio = ImageResponseFormatAspectRatio.Of("16:9"),
            }),
        }),
});

Console.WriteLine(response.Interaction?.OutputText);

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("coral_reef.png", Convert.FromBase64String(data));
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A photorealistic wide-angle shot of a vibrant coral reef teeming with tropical fish. Crystal-clear turquoise water with sunbeams filtering down from the surface, illuminating a sea turtle gliding gracefully over the coral. Shot from a low perspective with a wide-angle lens. Aspect ratio 16:9.",
    "response_format": {
      "type": "image",
      "mime_type": "image/jpeg",
      "aspect_ratio": "16:9"
    }
  }'
```

#### 2. Stylized illustrations & stickers {#2-stylized-illustrations-stickers}

Describe the artistic style, subject, and medium. Be specific about the visual
detail (bold lines, colors, etc.) for consistent results. To generate stickers
with a transparent background instead of a white background, set
`response_format.background` to `"transparent"` on `gemini-nano-banana-3` (see
[Native alpha transparency](/docs/image-generation#native-alpha-transparency)).

Template

```none
A [style] of a [subject, with details about accessories or actions]
doing [activity]. The design features [visual qualities, e.g., bold outlines,
cel-shading, etc.] and [color/background preference].
```

Prompt

```none
A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It's munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white.
```

Python

```python
from google import genai
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It's munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white.",
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("red_panda_sticker.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It's munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white.",
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("red_panda_sticker.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It's munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("red_panda_sticker.png"), imgBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It's munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white."),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("red_panda_sticker.png", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It's munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white."),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "red_panda_sticker.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A kawaii-style sticker of a happy red panda wearing a tiny bamboo hat. It is munching on a green bamboo leaf. The design features bold, clean outlines, simple cel-shading, and a vibrant color palette. The background must be white."
  }'
```

![A kawaii-style sticker of a happy red...](https://www.gstatic.com/cloud-cms/239971d11d553532aaf0f70ca49f30ef.png)

#### 3. Accurate text in images {#3-accurate-text-in-images}

Gemini excels at rendering text. Be clear about the text, the font style
(descriptively), and the overall design. Use Gemini 3 Pro Image for
professional asset production.

Template

```none
Create a [image type] for [brand/concept] with the text "[text to render]"
in a [font style]. The design should be [style description], with a
[color scheme].
```

Prompt

```none
Create a modern, minimalist logo for a coffee shop called 'The Daily Grind'. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way.
```

Python

```python
from google import genai
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Create a modern, minimalist logo for a coffee shop called 'The Daily Grind'. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way.",
    response_format={"type": "image", "aspect_ratio": "1:1"},
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("logo_example.jpg", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "Create a modern, minimalist logo for a coffee shop called 'The Daily Grind'. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way.",
    response_format: { type: "image", aspect_ratio: "1:1" },
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("logo_example.jpg", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .aspectRatio(ImageResponseFormatAspectRatio.of("1:1"))
                .build()));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Create a modern, minimalist logo for a coffee shop called 'The Daily Grind'. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way."))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("logo_example.jpg"), imgBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            AspectRatio: interactions.ImageResponseFormatAspectRatio("1:1").ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput("Create a modern, minimalist logo for a coffee shop called 'The Daily Grind'. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way."),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("logo_example.jpg", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Create a modern, minimalist logo for a coffee shop called 'The Daily Grind'. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way."),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("1:1"),
        })),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "logo_example.jpg",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "Create a modern, minimalist logo for a coffee shop called The Daily Grind. The text should be in a clean, bold, sans-serif font. The color scheme is black and white. Put the logo in a circle. Use a coffee bean in a clever way.",
    "response_format": {
      "type": "image",
      "aspect_ratio": "1:1"
    }
  }'
```

![Create a modern, minimalist logo for a coffee shop called
'The Daily Grind'...](https://www.gstatic.com/cloud-cms/f501e05c7e3dbb96395eb156fa3faeb4.jpg)

#### 4. Product mockups & commercial photography {#4-product-mockups-commercial-photography}

Perfect for creating clean, professional product shots for ecommerce,
advertising, or branding.

Template

```none
A high-resolution, studio-lit product photograph of a [product description]
on a [background surface/description]. The lighting is a [lighting setup,
e.g., three-point softbox setup] to [lighting purpose]. The camera angle is
a [angle type] to showcase [specific feature]. Ultra-realistic, with sharp
focus on [key detail]. [Aspect ratio].
```

Prompt

```none
A high-resolution, studio-lit product photograph of a minimalist ceramic
coffee mug in matte black, presented on a polished concrete surface. The
lighting is a three-point softbox setup designed to create soft, diffused
highlights and eliminate harsh shadows. The camera angle is a slightly
elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with
sharp focus on the steam rising from the coffee. Square image.
```

Python

```python
from google import genai
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A high-resolution, studio-lit product photograph of a minimalist ceramic coffee mug in matte black, presented on a polished concrete surface. The lighting is a three-point softbox setup designed to create soft, diffused highlights and eliminate harsh shadows. The camera angle is a slightly elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with sharp focus on the steam rising from the coffee. Square image.",
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("product_mockup.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A high-resolution, studio-lit product photograph of a minimalist ceramic coffee mug in matte black, presented on a polished concrete surface. The lighting is a three-point softbox setup designed to create soft, diffused highlights and eliminate harsh shadows. The camera angle is a slightly elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with sharp focus on the steam rising from the coffee. Square image.",
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("product_mockup.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A high-resolution, studio-lit product photograph of a minimalist ceramic coffee mug in matte black, presented on a polished concrete surface. The lighting is a three-point softbox setup designed to create soft, diffused highlights and eliminate harsh shadows. The camera angle is a slightly elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with sharp focus on the steam rising from the coffee. Square image."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("product_mockup.png"), imgBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("A high-resolution, studio-lit product photograph of a minimalist ceramic coffee mug in matte black, presented on a polished concrete surface. The lighting is a three-point softbox setup designed to create soft, diffused highlights and eliminate harsh shadows. The camera angle is a slightly elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with sharp focus on the steam rising from the coffee. Square image."),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("product_mockup.png", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A high-resolution, studio-lit product photograph of a minimalist ceramic coffee mug in matte black, presented on a polished concrete surface. The lighting is a three-point softbox setup designed to create soft, diffused highlights and eliminate harsh shadows. The camera angle is a slightly elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with sharp focus on the steam rising from the coffee. Square image."),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "product_mockup.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A high-resolution, studio-lit product photograph of a minimalist ceramic coffee mug in matte black, presented on a polished concrete surface. The lighting is a three-point softbox setup designed to create soft, diffused highlights and eliminate harsh shadows. The camera angle is a slightly elevated 45-degree shot to showcase its clean lines. Ultra-realistic, with sharp focus on the steam rising from the coffee. Square image."
  }'
```

![A high-resolution, studio-lit product photograph of a minimalist
ceramic coffee mug...](https://www.gstatic.com/cloud-cms/4c77e8a2b3655d5d94b134b073b976c2.png)

#### 5. Minimalist & negative space design {#5-minimalist-negative-space-design}

Excellent for creating backgrounds for websites, presentations, or marketing
materials where text will be overlaid.

Template

```none
A minimalist composition featuring a single [subject] positioned in the
[bottom-right/top-left/etc.] of the frame. The background is a vast, empty
[color] canvas, creating significant negative space. Soft, subtle lighting.
[Aspect ratio].
```

Prompt

```none
A minimalist composition featuring a single, delicate red maple leaf
positioned in the bottom-right of the frame. The background is a vast, empty
off-white canvas, creating significant negative space for text. Soft,
diffused lighting from the top left. Square image.
```

Python

```python
from google import genai
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A minimalist composition featuring a single, delicate red maple leaf positioned in the bottom-right of the frame. The background is a vast, empty off-white canvas, creating significant negative space for text. Soft, diffused lighting from the top left. Square image.",
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("minimalist_design.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "A minimalist composition featuring a single, delicate red maple leaf positioned in the bottom-right of the frame. The background is a vast, empty off-white canvas, creating significant negative space for text. Soft, diffused lighting from the top left. Square image.",
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("minimalist_design.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "A minimalist composition featuring a single, delicate red maple leaf positioned in the bottom-right of the frame. The background is a vast, empty off-white canvas, creating significant negative space for text. Soft, diffused lighting from the top left. Square image."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("minimalist_design.png"), imgBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("A minimalist composition featuring a single, delicate red maple leaf positioned in the bottom-right of the frame. The background is a vast, empty off-white canvas, creating significant negative space for text. Soft, diffused lighting from the top left. Square image."),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("minimalist_design.png", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "A minimalist composition featuring a single, delicate red maple leaf positioned in the bottom-right of the frame. The background is a vast, empty off-white canvas, creating significant negative space for text. Soft, diffused lighting from the top left. Square image."),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "minimalist_design.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "A minimalist composition featuring a single, delicate red maple leaf positioned in the bottom-right of the frame. The background is a vast, empty off-white canvas, creating significant negative space for text. Soft, diffused lighting from the top left. Square image."
  }'
```

![A minimalist composition featuring a single, delicate red maple leaf...](https://www.gstatic.com/cloud-cms/eabdf57912bb9e3412cb7ae92f1e7ce6.png)

#### 6. Sequential art (Comic panel / Storyboard) {#6-sequential-art-comic-panel-storyboard}

Builds on character consistency and scene description to create panels for
visual storytelling. For accuracy with text and storytelling ability, these
prompts work best with Gemini 3 Pro and Gemini 3.1 Flash Image.

Template

```none
Make a 3 panel comic in a [style]. Put the character in a [type of scene].
```

Prompt

```none
Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene.
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/man_in_white_glasses.jpg', 'rb') as f:
    image_bytes = f.read()
text_input = "Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene."

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "text", "text": text_input},
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/jpeg"
        }
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("comic_panel.jpg", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const imagePath = "/path/to/your/man_in_white_glasses.jpg";
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "text", text: "Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene." },
      {
        type: "image",
        mime_type: "image/jpeg",
        data: base64Image
      },
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("comic_panel.jpg", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] imageBytes = Files.readAllBytes(Paths.get("/path/to/your/man_in_white_glasses.jpg"));
String base64Image = Base64.getEncoder().encodeToString(imageBytes);
String textInput =
    "Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene.";

Content textContent = TextContent.builder().text(textInput).build();
Content imageContent =
    ImageContent.builder()
        .data(base64Image)
        .mimeType(ImageContentMimeType.IMAGE_JPEG)
        .build();

List<Content> contents = Arrays.asList(textContent, imageContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("comic_panel.jpg"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    imageBytes, err := os.ReadFile("/path/to/your/man_in_white_glasses.jpg")
    if err != nil {
        log.Fatal(err)
    }
    base64Image := base64.StdEncoding.EncodeToString(imageBytes)
    textInput := "Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene."

    contents := []interactions.Content{
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64Image),
            MimeType: interactions.ImageContentMimeTypeImageJpeg.ToPointer(),
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("comic_panel.jpg", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var imageBytes = await File.ReadAllBytesAsync("/path/to/your/man_in_white_glasses.jpg");
var base64Image = Convert.ToBase64String(imageBytes);
var textInput =
    "Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateText(new TextContent { Text = textInput }),
        Content.CreateImage(new ImageContent
        {
            Data = base64Image,
            MimeType = ImageContentMimeType.ImageJpeg,
        }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "comic_panel.jpg",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [
      {"type": "text", "text": "Make a 3 panel comic in a gritty, noir art style with high-contrast black and white inks. Put the character in a humurous scene."},
      {"type": "image", "data": "[BASE64_IMAGE_DATA]", "mime_type": "image/jpeg"}
    ]
  }'
```

<table>
<thead>
<tr>
<th>

Input

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/75f6d00e713587601b3fde0d1ce3f39f.jpg)
Input image

</th>
<th>

![](https://www.gstatic.com/cloud-cms/aa62e80cd0c43fa1a4f086d3e4c720fb.jpg)
Make a 3 panel comic in a gritty, noir art style...

</th>
</tr>
</tbody>
</table>

#### 7. Grounding with Google Search {#grounding-with-search}

Use Google Search to generate images based on recent or real-time information.
This is useful for news, weather, and other time-sensitive topics.

Prompt

```none
Make a simple but stylish graphic of last night's Arsenal game in the Champion's League
```

Python

```python
from google import genai
from google.genai import types
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Make a simple but stylish graphic of last night's Arsenal game in the Champion's League",
    tools=[{"type": "google_search"}],
    response_format={"type": "image", "aspect_ratio": "16:9"},
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("football-score.jpg", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: "Make a simple but stylish graphic of last night's Arsenal game in the Champion's League",
    tools: [{ type: "google_search" }],
    response_format: { type: "image", aspect_ratio: "16:9", image_size: "2K" },
  });

  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("football-score.jpg", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.GoogleSearch;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;

Client client = new Client();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .aspectRatio(ImageResponseFormatAspectRatio.of("16:9"))
                .build()));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Make a simple but stylish graphic of last night's Arsenal game in the Champion's League"))
        .tools(Arrays.asList(new GoogleSearch()))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] imgBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("football-score.jpg"), imgBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            AspectRatio: interactions.ImageResponseFormatAspectRatio("16:9").ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("Make a simple but stylish graphic of last night's Arsenal game in the Champion's League"),
            Tools: []interactions.Tool{
                interactions.NewTool(interactions.GoogleSearch{}),
            },
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    imgBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("football-score.jpg", imgBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Make a simple but stylish graphic of last night's Arsenal game in the Champion's League"),
    Tools = new List<Tool> { Tool.CreateGoogleSearch(new GoogleSearch()) },
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("16:9"),
        })),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "football-score.jpg",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "Make a simple but stylish graphic of last nights Arsenal game in the Champions League",
    "tools": [{"type": "google_search"}],
    "response_format": {
      "type": "image",
      "aspect_ratio": "16:9"
    }
  }'
```

![AI-generated graphic of an Arsenal football score](https://www.gstatic.com/cloud-cms/ab8ab85b1d93b1802adeb3ea7c3b8bea.jpg)

### Prompts for editing images {#image-editing-prompts}

These examples show how to provide images alongside your text prompts for
editing, composition, and style transfer.

#### 1. Adding and removing elements {#1-adding-and-removing-elements}

Provide an image and describe your change. The model will match the original
image's style, lighting, and perspective.

Template

```none
Using the provided image of [subject], please [add/remove/modify] [element]
to/from the scene. Ensure the change is [description of how the change should
integrate].
```

Prompt

```none
"Using the provided image of my cat, please add a small, knitted wizard hat
on its head. Make it look like it's sitting comfortably and matches the soft
lighting of the photo."
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/cat_photo.png', 'rb') as f:
    image_bytes = f.read()
text_input = """Using the provided image of my cat, please add a small, knitted wizard hat on its head. Make it look like it's sitting comfortably and not falling off."""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "text", "text": text_input},
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        }
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("cat_with_hat.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const imagePath = "/path/to/your/cat_photo.png";
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      { type: "text", text: "Using the provided image of my cat, please add a small, knitted wizard hat on its head. Make it look like it's sitting comfortably and not falling off." },
      {
        type: "image",
        mime_type: "image/png",
        data: base64Image
      },
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("cat_with_hat.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] imageBytes = Files.readAllBytes(Paths.get("/path/to/your/cat_photo.png"));
String base64Image = Base64.getEncoder().encodeToString(imageBytes);
String textInput =
    "Using the provided image of my cat, please add a small, knitted wizard hat on its head. Make it look like it's sitting comfortably and not falling off.";

Content textContent = TextContent.builder().text(textInput).build();
Content imageContent =
    ImageContent.builder()
        .data(base64Image)
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();

List<Content> contents = Arrays.asList(textContent, imageContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("cat_with_hat.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    imageBytes, err := os.ReadFile("/path/to/your/cat_photo.png")
    if err != nil {
        log.Fatal(err)
    }
    base64Image := base64.StdEncoding.EncodeToString(imageBytes)
    textInput := "Using the provided image of my cat, please add a small, knitted wizard hat on its head. Make it look like it's sitting comfortably and not falling off."

    contents := []interactions.Content{
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64Image),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("cat_with_hat.png", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var imageBytes = await File.ReadAllBytesAsync("/path/to/your/cat_photo.png");
var base64Image = Convert.ToBase64String(imageBytes);
var textInput =
    "Using the provided image of my cat, please add a small, knitted wizard hat on its head. Make it look like it's sitting comfortably and not falling off.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateText(new TextContent { Text = textInput }),
        Content.CreateImage(new ImageContent
        {
            Data = base64Image,
            MimeType = ImageContentMimeType.ImagePng,
        }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "cat_with_hat.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
            {\"type\": \"text\", \"text\": \"Using the provided image of my cat, please add a small, knitted wizard hat on its head. Make it look like it's sitting comfortably and not falling off.\"},
            {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA]\"}
        ]
    }"
```

<table>
<thead>
<tr>
<th>

Input

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/4a26c9e6a813d316fcc515db9c6721e8.png)
A photorealistic picture of a fluffy ginger cat...

</th>
<th>

![](https://www.gstatic.com/cloud-cms/aaf4ca309bb3731c7a607e89dddd8a7a.png)
Using the provided image of my cat, please add a small, knitted wizard
hat...

</th>
</tr>
</tbody>
</table>

#### 2. Inpainting (Semantic masking) {#2-inpainting-semantic-masking}

Conversationally define a "mask" to edit a specific part of an image while
leaving the rest untouched.

Template

```none
Using the provided image, change only the [specific element] to [new
element/description]. Keep everything else in the image exactly the same,
preserving the original style, lighting, and composition.
```

Prompt

```none
"Using the provided image of a living room, change only the blue sofa to be
a vintage, brown leather chesterfield sofa. Keep the rest of the room,
including the pillows on the sofa and the lighting, unchanged."
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/living_room.png', 'rb') as f:
    image_bytes = f.read()
text_input = """Using the provided image of a living room, change only the blue sofa to be a vintage, brown leather chesterfield sofa. Keep the rest of the room, including the pillows on the sofa and the lighting, unchanged."""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {"type": "text", "text": text_input}
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("living_room_edited.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const imagePath = "/path/to/your/living_room.png";
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {
        type: "image",
        mime_type: "image/png",
        data: base64Image
      },
      { type: "text", text: "Using the provided image of a living room, change only the blue sofa to be a vintage, brown leather chesterfield sofa. Keep the rest of the room, including the pillows on the sofa and the lighting, unchanged." },
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("living_room_edited.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] imageBytes = Files.readAllBytes(Paths.get("/path/to/your/living_room.png"));
String base64Image = Base64.getEncoder().encodeToString(imageBytes);
String textInput =
    "Using the provided image of a living room, change only the blue sofa to be a vintage, brown leather chesterfield sofa. Keep the rest of the room, including the pillows on the sofa and the lighting, unchanged.";

Content imageContent =
    ImageContent.builder()
        .data(base64Image)
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content textContent = TextContent.builder().text(textInput).build();

List<Content> contents = Arrays.asList(imageContent, textContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("living_room_edited.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    imageBytes, err := os.ReadFile("/path/to/your/living_room.png")
    if err != nil {
        log.Fatal(err)
    }
    base64Image := base64.StdEncoding.EncodeToString(imageBytes)
    textInput := "Using the provided image of a living room, change only the blue sofa to be a vintage, brown leather chesterfield sofa. Keep the rest of the room, including the pillows on the sofa and the lighting, unchanged."

    contents := []interactions.Content{
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64Image),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("living_room_edited.png", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var imageBytes = await File.ReadAllBytesAsync("/path/to/your/living_room.png");
var base64Image = Convert.ToBase64String(imageBytes);
var textInput =
    "Using the provided image of a living room, change only the blue sofa to be a vintage, brown leather chesterfield sofa. Keep the rest of the room, including the pillows on the sofa and the lighting, unchanged.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            Data = base64Image,
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateText(new TextContent { Text = textInput }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "living_room_edited.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
        {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA]\"},
        {\"type\": \"text\", \"text\": \"Using the provided image of a living room, change only the blue sofa to be a vintage, brown leather chesterfield sofa. Keep the rest of the room, including the pillows on the sofa and the lighting, unchanged.\"}
      ]
    }"
```

<table>
<thead>
<tr>
<th>

Input

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/c4bc515821aabf9438b4140dd581ee04.png)
A wide shot of a modern, well-lit living room...

</th>
<th>

![](https://www.gstatic.com/cloud-cms/50e14b41157a17030d665ec71fbe17e0.png)
Using the provided image of a living room, change only the blue sofa to be a
vintage, brown leather chesterfield sofa...

</th>
</tr>
</tbody>
</table>

#### 3. Style transfer {#3-style-transfer}

Provide an image and ask the model to recreate its content in a different
artistic style.

Template

```none
Transform the provided photograph of [subject] into the artistic style of [artist/art style]. Preserve the original composition but render it with [description of stylistic elements].
```

Prompt

```none
"Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows."
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/city.png', 'rb') as f:
    image_bytes = f.read()
text_input = """Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows."""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
            "type": "image",
            "data": base64.b64encode(image_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {"type": "text", "text": text_input}
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("city_style_transfer.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});
  const imageData = fs.readFileSync("/path/to/your/city.png");
  const base64Image = imageData.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {
        type: "image",
        mime_type: "image/png",
        data: base64Image
      },
      { type: "text", text: "Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows." },
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("city_style_transfer.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] imageBytes = Files.readAllBytes(Paths.get("/path/to/your/city.png"));
String base64Image = Base64.getEncoder().encodeToString(imageBytes);
String textInput =
    "Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows.";

Content imageContent =
    ImageContent.builder()
        .data(base64Image)
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content textContent = TextContent.builder().text(textInput).build();

List<Content> contents = Arrays.asList(imageContent, textContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("city_style_transfer.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    imageBytes, err := os.ReadFile("/path/to/your/city.png")
    if err != nil {
        log.Fatal(err)
    }
    base64Image := base64.StdEncoding.EncodeToString(imageBytes)
    textInput := "Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows."

    contents := []interactions.Content{
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64Image),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("city_style_transfer.png", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var imageBytes = await File.ReadAllBytesAsync("/path/to/your/city.png");
var base64Image = Convert.ToBase64String(imageBytes);
var textInput =
    "Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            Data = base64Image,
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateText(new TextContent { Text = textInput }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "city_style_transfer.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
        {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA]\"},
        {\"type\": \"text\", \"text\": \"Transform the provided photograph of a modern city street at night into the artistic style of Vincent van Gogh's 'Starry Night'. Preserve the original composition of buildings and cars, but render all elements with swirling, impasto brushstrokes and a dramatic palette of deep blues and bright yellows.\"}
      ]
    }"
```

<table>
<thead>
<tr>
<th>

Input

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/c6c7a301a3e30f428a159cd359f37827.png)
A photorealistic, high-resolution photograph of a busy city street...

</th>
<th>

![](https://www.gstatic.com/cloud-cms/e749119638b1abc50d2620ed76a60706.png)
Transform the provided photograph of a modern city street at night...

</th>
</tr>
</tbody>
</table>

#### 4. Advanced composition: Combining multiple images {#4-advanced-composition-combining-multiple-images}

Provide multiple images as context to create a new, composite scene. This is
perfect for product mockups or creative collages.

Template

```none
Create a new image by combining the elements from the provided images. Take
the [element from image 1] and place it with/on the [element from image 2].
The final image should be a [description of the final scene].
```

Prompt

```none
"Create a professional e-commerce fashion photo. Take the blue floral dress
from the first image and let the woman from the second image wear it.
Generate a realistic, full-body shot of the woman wearing the dress, with
the lighting and shadows adjusted to match the outdoor environment."
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/dress.png', 'rb') as f:
    dress_bytes = f.read()
with open('/path/to/your/model.png', 'rb') as f:
    model_bytes = f.read()
text_input = """Create a professional e-commerce fashion photo. Take the blue floral dress from the first image and let the woman from the second image wear it. Generate a realistic, full-body shot of the woman wearing the dress, with the lighting and shadows adjusted to match the outdoor environment."""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {
            "type": "image",
            "data": base64.b64encode(dress_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {
            "type": "image",
            "data": base64.b64encode(model_bytes).decode('utf-8'),
            "mime_type": "image/png"
        },
        {"type": "text", "text": text_input}
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("fashion_ecommerce_shot.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const imagePath1 = "/path/to/your/dress.png";
  const imageData1 = fs.readFileSync(imagePath1);
  const base64Image1 = imageData1.toString("base64");
  const imagePath2 = "/path/to/your/model.png";
  const imageData2 = fs.readFileSync(imagePath2);
  const base64Image2 = imageData2.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {
        type: "image",
        mime_type: "image/png",
        data: base64Image1
      },
      {
        type: "image",
        mime_type: "image/png",
        data: base64Image2
      },
      { type: "text", text: "Create a professional e-commerce fashion photo. Take the blue floral dress from the first image and let the woman from the second image wear it. Generate a realistic, full-body shot of the woman wearing the dress, with the lighting and shadows adjusted to match the outdoor environment." },
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("fashion_ecommerce_shot.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] dressBytes = Files.readAllBytes(Paths.get("/path/to/your/dress.png"));
byte[] modelBytes = Files.readAllBytes(Paths.get("/path/to/your/model.png"));
String textInput =
    "Create a professional e-commerce fashion photo. Take the blue floral dress from the first image and let the woman from the second image wear it. Generate a realistic, full-body shot of the woman wearing the dress, with the lighting and shadows adjusted to match the outdoor environment.";

Content dressContent =
    ImageContent.builder()
        .data(Base64.getEncoder().encodeToString(dressBytes))
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content modelContent =
    ImageContent.builder()
        .data(Base64.getEncoder().encodeToString(modelBytes))
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content textContent = TextContent.builder().text(textInput).build();

List<Content> contents = Arrays.asList(dressContent, modelContent, textContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("fashion_ecommerce_shot.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    dressBytes, err := os.ReadFile("/path/to/your/dress.png")
    if err != nil {
        log.Fatal(err)
    }
    modelBytes, err := os.ReadFile("/path/to/your/model.png")
    if err != nil {
        log.Fatal(err)
    }
    textInput := "Create a professional e-commerce fashion photo. Take the blue floral dress from the first image and let the woman from the second image wear it. Generate a realistic, full-body shot of the woman wearing the dress, with the lighting and shadows adjusted to match the outdoor environment."

    contents := []interactions.Content{
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(dressBytes)),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(modelBytes)),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("fashion_ecommerce_shot.png", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var dressBytes = await File.ReadAllBytesAsync("/path/to/your/dress.png");
var modelBytes = await File.ReadAllBytesAsync("/path/to/your/model.png");
var textInput =
    "Create a professional e-commerce fashion photo. Take the blue floral dress from the first image and let the woman from the second image wear it. Generate a realistic, full-body shot of the woman wearing the dress, with the lighting and shadows adjusted to match the outdoor environment.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            Data = Convert.ToBase64String(dressBytes),
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateImage(new ImageContent
        {
            Data = Convert.ToBase64String(modelBytes),
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateText(new TextContent { Text = textInput }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "fashion_ecommerce_shot.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
            {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA_1]\"},
            {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA_2]\"},
            {\"type\": \"text\", \"text\": \"Create a professional e-commerce fashion photo. Take the blue floral dress from the first image and let the woman from the second image wear it. Generate a realistic, full-body shot of the woman wearing the dress, with the lighting and shadows adjusted to match the outdoor environment.\"}
      }]
    }"
```

<table>
<thead>
<tr>
<th>

Input 1

</th>
<th>

Input 2

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/ef38320013ceae07bd42686c364a16a3.png)
A blue floral summer dress on a neutral background

</th>
<th>

![](https://www.gstatic.com/cloud-cms/39a9891907e0a1b80ecb168c32bda34d.png)
Full-body shot of a woman with her hair in a bun...

</th>
<th>

![](https://www.gstatic.com/cloud-cms/e6ea1787bd4158e76d6490d18301d7fd.png)
A woman wearing a blue floral summer dress in an outdoor setting

</th>
</tr>
</tbody>
</table>

#### 5. High-fidelity detail preservation {#5-high-fidelity-detail-preservation}

To ensure critical details (like a face or logo) are preserved during an edit,
describe them in great detail along with your edit request.

Template

```none
Using the provided images, place [element from image 2] onto [element from
image 1]. Ensure that the features of [element from image 1] remain
completely unchanged. The added element should [description of how the
element should integrate].
```

Prompt

```none
"Take the first image of the woman with brown hair, blue eyes, and a neutral
expression. Add the logo from the second image onto her black t-shirt.
Ensure the woman's face and features remain completely unchanged. The logo
should look like it's naturally printed on the fabric, following the folds
of the shirt."
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/woman.png', 'rb') as f:
    woman_bytes = f.read()
with open('/path/to/your/logo.png', 'rb') as f:
    logo_bytes = f.read()
text_input = """Take the first image of the woman with brown hair, blue eyes, and a neutral expression. Add the logo from the second image onto her black t-shirt. Ensure the woman's face and features remain completely unchanged. The logo should look like it's naturally printed on the fabric, following the folds of the shirt."""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
      {"type": "image", "mime_type":"image/png", "data": base64.b64encode(woman_bytes).decode('utf-8')},
      {"type": "image", "mime_type":"image/png", "data": base64.b64encode(logo_bytes).decode('utf-8')},
      {"type": "text", "text": text_input}
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("woman_with_logo.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const imagePath1 = "/path/to/your/woman.png";
  const imageData1 = fs.readFileSync(imagePath1);
  const base64Image1 = imageData1.toString("base64");
  const imagePath2 = "/path/to/your/logo.png";
  const imageData2 = fs.readFileSync(imagePath2);
  const base64Image2 = imageData2.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {"type": "image", "mime_type":"image/png", "data": base64Image1},
      {"type": "image", "mime_type":"image/png", "data": base64Image2},
      {"type": "text", "text": "Take the first image of the woman with brown hair, blue eyes, and a neutral expression. Add the logo from the second image onto her black t-shirt. Ensure the woman's face and features remain completely unchanged. The logo should look like it's naturally printed on the fabric, following the folds of the shirt."},
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("woman_with_logo.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] womanBytes = Files.readAllBytes(Paths.get("/path/to/your/woman.png"));
byte[] logoBytes = Files.readAllBytes(Paths.get("/path/to/your/logo.png"));
String textInput =
    "Take the first image of the woman with brown hair, blue eyes, and a neutral expression. Add the logo from the second image onto her black t-shirt. Ensure the woman's face and features remain completely unchanged. The logo should look like it's naturally printed on the fabric, following the folds of the shirt.";

Content womanContent =
    ImageContent.builder()
        .data(Base64.getEncoder().encodeToString(womanBytes))
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content logoContent =
    ImageContent.builder()
        .data(Base64.getEncoder().encodeToString(logoBytes))
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content textContent = TextContent.builder().text(textInput).build();

List<Content> contents = Arrays.asList(womanContent, logoContent, textContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("woman_with_logo.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    womanBytes, err := os.ReadFile("/path/to/your/woman.png")
    if err != nil {
        log.Fatal(err)
    }
    logoBytes, err := os.ReadFile("/path/to/your/logo.png")
    if err != nil {
        log.Fatal(err)
    }
    textInput := "Take the first image of the woman with brown hair, blue eyes, and a neutral expression. Add the logo from the second image onto her black t-shirt. Ensure the woman's face and features remain completely unchanged. The logo should look like it's naturally printed on the fabric, following the folds of the shirt."

    contents := []interactions.Content{
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(womanBytes)),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(logoBytes)),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("woman_with_logo.png", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var womanBytes = await File.ReadAllBytesAsync("/path/to/your/woman.png");
var logoBytes = await File.ReadAllBytesAsync("/path/to/your/logo.png");
var textInput =
    "Take the first image of the woman with brown hair, blue eyes, and a neutral expression. Add the logo from the second image onto her black t-shirt. Ensure the woman's face and features remain completely unchanged. The logo should look like it's naturally printed on the fabric, following the folds of the shirt.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            Data = Convert.ToBase64String(womanBytes),
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateImage(new ImageContent
        {
            Data = Convert.ToBase64String(logoBytes),
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateText(new TextContent { Text = textInput }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "woman_with_logo.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
        {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA_1]\"},
        {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA_2]\"},
        {\"type\": \"text\", \"text\": \"Take the first image of the woman with brown hair, blue eyes, and a neutral expression. Add the logo from the second image onto her black t-shirt. Ensure the woman's face and features remain completely unchanged. The logo should look like it's naturally printed on the fabric, following the folds of the shirt.\"}
      ]
    }"
```

<table>
<thead>
<tr>
<th>

Input 1

</th>
<th>

Input 2

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/f1f3d04375e487bc630f1af0e2b081fb.png)
A professional headshot of a woman with brown hair and blue eyes...

</th>
<th>

![](https://www.gstatic.com/cloud-cms/5c6702cf25e4707c890457d7b315f0b2.png)
Modern brand identifier with letters G and A

</th>
<th>

![](https://www.gstatic.com/cloud-cms/2b6b85696ca48b750cffa82a29cf56b3.png)
Take the first image of the woman with brown hair, blue eyes, and a neutral
expression...

</th>
</tr>
</tbody>
</table>

#### 6. Bring something to life {#6-bring-something-to-life}

Upload a rough sketch or drawing and ask the model to refine it into a
finished image.

Template

```none
Turn this rough [medium] sketch of a [subject] into a [style description]
photo. Keep the [specific features] from the sketch but add [new details/materials].
```

Prompt

```none
"Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting."
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/car_sketch.png', 'rb') as f:
    sketch_bytes = f.read()
text_input = """Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting."""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
      {"type": "image", "mime_type":"image/png", "data": base64.b64encode(sketch_bytes).decode('utf-8')},
      {"type": "text", "text": text_input}
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("car_photo.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({});

  const imagePath = "/path/to/your/car_sketch.png";
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString("base64");

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: [
      {"type": "image", "mime_type":"image/png", "data": base64Image},
      {"type": "text", "text": "Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting."},
    ],
  });
  for (const step of interaction.steps) {
    if (step.type === "model_output") {
      for (const contentBlock of step.content || []) {
        if (contentBlock.type === "text") {
          console.log(contentBlock.text);
        } else if (contentBlock.type === "image") {
          if (contentBlock.data) {
          const buffer = Buffer.from(contentBlock.data, "base64");
          fs.writeFileSync("car_photo.png", buffer);
        }
        }
      }
    }
  }
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] sketchBytes = Files.readAllBytes(Paths.get("/path/to/your/car_sketch.png"));
String textInput =
    "Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting.";

Content sketchContent =
    ImageContent.builder()
        .data(Base64.getEncoder().encodeToString(sketchBytes))
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();
Content textContent = TextContent.builder().text(textInput).build();

List<Content> contents = Arrays.asList(sketchContent, textContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("car_photo.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

Go

```go
package main

import (
    "context"
    "encoding/base64"
    "fmt"
    "log"
    "os"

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

    sketchBytes, err := os.ReadFile("/path/to/your/car_sketch.png")
    if err != nil {
        log.Fatal(err)
    }
    textInput := "Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting."

    contents := []interactions.Content{
        interactions.NewContent(interactions.ImageContent{
            Data:     genai.Ptr(base64.StdEncoding.EncodeToString(sketchBytes)),
            MimeType: interactions.ImageContentMimeTypeImagePng.ToPointer(),
        }),
        interactions.NewContent(interactions.TextContent{
            Text: textInput,
        }),
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput(contents),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    for _, step := range res.Interaction.Steps {
        if step.ModelOutputStep != nil {
            for _, contentBlock := range step.ModelOutputStep.Content {
                if contentBlock.TextContent != nil {
                    fmt.Println(contentBlock.TextContent.Text)
                } else if contentBlock.ImageContent != nil && contentBlock.ImageContent.Data != nil {
                    outBytes, err := base64.StdEncoding.DecodeString(*contentBlock.ImageContent.Data)
                    if err != nil {
                        log.Fatal(err)
                    }
                    if err := os.WriteFile("car_photo.png", outBytes, 0644); err != nil {
                        log.Fatal(err)
                    }
                }
            }
        }
    }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var sketchBytes = await File.ReadAllBytesAsync("/path/to/your/car_sketch.png");
var textInput =
    "Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting.";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateImage(new ImageContent
        {
            Data = Convert.ToBase64String(sketchBytes),
            MimeType = ImageContentMimeType.ImagePng,
        }),
        Content.CreateText(new TextContent { Text = textInput }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "car_photo.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -d "{
      \"model\": \"gemini-nano-banana-3\",
      \"input\": [
        {\"type\": \"image\", \"mime_type\":\"image/png\", \"data\": \"[BASE64_IMAGE_DATA]\"},
        {\"type\": \"text\", \"text\": \"Turn this rough pencil sketch of a futuristic car into a polished photo of the finished concept car in a showroom. Keep the sleek lines and low profile from the sketch but add metallic blue paint and neon rim lighting.\"}
      ]
    }"
```

<table>
<thead>
<tr>
<th>

Input

</th>
<th>

Output

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/937f4ad9bbc91213c1b069acf78da4eb.jpg)
Rough sketch of a car

</th>
<th>

![](https://www.gstatic.com/cloud-cms/93d2f7208f11510ad185f0572c7ca616.jpg)
Polished photo of a car

</th>
</tr>
</tbody>
</table>

#### 7. Character consistency: 360 view {#7-character-consistency-360-view}

You can generate 360-degree views of a character by iteratively prompting for
different angles. For best results, include previously generated images in
subsequent prompts to maintain consistency. For complex poses, include a
reference image of the selected pose.

Template

```none
A studio portrait of [person] against [background], [looking forward/in profile looking right/etc.]
```

Prompt

```none
A studio portrait of this man against white, in profile looking right
```

Python

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

with open('/path/to/your/man_in_white_glasses.jpg', 'rb') as f:
    image_bytes = f.read()
text_input = """A studio portrait of this man against white, in profile looking right"""

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
      {"type": "text", "text": text_input},
      {"type": "image", "mime_type":"image/png", "data": base64.b64encode(image_bytes).decode('utf-8')}
    ],
)

for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "text":
                print(content_block.text)
            elif content_block.type == "image":
                with open("man_right_profile.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.Content;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.ImageContent;
import com.google.genai.gaos.models.interactions.ImageContentMimeType;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ModelOutputStep;
import com.google.genai.gaos.models.interactions.Step;
import com.google.genai.gaos.models.interactions.TextContent;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;

Client client = new Client();

byte[] imageBytes = Files.readAllBytes(Paths.get("/path/to/your/man_in_white_glasses.jpg"));
String textInput = "A studio portrait of this man against white, in profile looking right";

Content textContent = TextContent.builder().text(textInput).build();
Content imageContent =
    ImageContent.builder()
        .data(Base64.getEncoder().encodeToString(imageBytes))
        .mimeType(ImageContentMimeType.IMAGE_PNG)
        .build();

List<Content> contents = Arrays.asList(textContent, imageContent);

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.ofContent(contents))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.steps().isPresent()) {
  for (Step step : interaction.steps().get()) {
    if (step instanceof ModelOutputStep) {
      ModelOutputStep outputStep = (ModelOutputStep) step;
      if (outputStep.content().isPresent()) {
        for (Content contentBlock : outputStep.content().get()) {
          if (contentBlock instanceof TextContent) {
            System.out.println(((TextContent) contentBlock).text().orElse(""));
          } else if (contentBlock instanceof ImageContent) {
            ImageContent img = (ImageContent) contentBlock;
            if (img.data().isPresent()) {
              byte[] outBytes = Base64.getDecoder().decode(img.data().get());
              Files.write(Paths.get("man_right_profile.png"), outBytes);
            }
          }
        }
      }
    }
  }
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var imageBytes = await File.ReadAllBytesAsync("/path/to/your/man_in_white_glasses.jpg");
var textInput = "A studio portrait of this man against white, in profile looking right";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateArrayOfContent(new List<Content>
    {
        Content.CreateText(new TextContent { Text = textInput }),
        Content.CreateImage(new ImageContent
        {
            Data = Convert.ToBase64String(imageBytes),
            MimeType = ImageContentMimeType.ImagePng,
        }),
    }),
});

foreach (var step in response.Interaction?.Steps ?? [])
{
    if (step.Type.Equals(StepType.ModelOutput) && step.ModelOutputStep?.Content != null)
    {
        foreach (var contentBlock in step.ModelOutputStep.Content)
        {
            if (contentBlock.TextContent != null)
            {
                Console.WriteLine(contentBlock.TextContent.Text);
            }
            else if (contentBlock.ImageContent?.Data != null)
            {
                await File.WriteAllBytesAsync(
                    "man_right_profile.png",
                    Convert.FromBase64String(contentBlock.ImageContent.Data));
            }
        }
    }
}
```

<table>
<thead>
<tr>
<th>

Input

</th>
<th>

Output 1

</th>
<th>

Output 2

</th>
</tr>
</thead>
<tbody>
<tr>
<th>

![](https://www.gstatic.com/cloud-cms/75f6d00e713587601b3fde0d1ce3f39f.jpg)
Original image

</th>
<th>

![](https://www.gstatic.com/cloud-cms/2143d148c8ca3169e2d42869ab4af6a6.jpg)
Man in white glasses looking right

</th>
<th>

![](https://www.gstatic.com/cloud-cms/91dd9874fa2cd0fe714418c9a4ba9f5c.jpg)
Man in white glasses looking forward

</th>
</tr>
</tbody>
</table>

### Best Practices {#best-practices}

To elevate your results from good to great, incorporate these professional
strategies into your workflow.

* **Be Hyper-Specific:** The more detail you provide, the more control you
  have. Instead of "fantasy armor," describe it: "ornate elven plate armor, etched
  with silver leaf patterns, with a high collar and pauldrons shaped like falcon
  wings."

* **Provide Context and Intent:** Explain the *purpose* of the image. The
  model's understanding of context will influence the final output. For example,
  "Create a logo for a high-end, minimalist skincare brand" will yield better
  results than just "Create a logo."

* **Iterate and Refine:** Don't expect a perfect image on the first try. Use
  the conversational nature of the model to make small changes. Follow up with
  prompts like, "That's great, but can you make the lighting a bit warmer?" or
  "Keep everything the same, but change the character's expression to be more
  serious."

* **Use Step-by-Step Instructions:** For complex scenes with many elements,
  break your prompt into steps. "First, create a background of a serene, misty
  forest at dawn. Then, in the foreground, add a moss-covered ancient stone altar.
  Finally, place a single, glowing sword on top of the altar."

* **Use "Semantic Negative Prompts":** Instead of saying "no cars," describe
  the intended scene positively: "an empty, deserted street with no signs of
  traffic."

* **Control the Camera:** Use photographic and cinematic language to control
  the composition. Terms like `wide-angle shot`, `macro shot`, `low-angle
  perspective`.


## Limitations {#limitations}

* For best performance, use the following languages: EN, ar-EG, de-DE, es-MX,
  fr-FR, hi-IN, id-ID, it-IT, ja-JP, ko-KR, pt-BR, ru-RU, ua-UA, vi-VN, zh-CN.

* Image generation doesn't support audio inputs. Only Gemini Nano Banana 3, Gemini Nano Banana 2.1, Gemini 3.1 Flash Image, and Gemini 3.1 Flash Lite Image support video inputs.

* The model won't always follow the exact number of image outputs that the
  user explicitly asks for.

* `gemini-2.5-flash-image` works best with up to 3 images as input, while
  `gemini-3-pro-image` supports 5 images with high fidelity, and up to
  14 images in total. `gemini-nano-banana-3`, `gemini-nano-banana-2.1`, and
  `gemini-3.1-flash-image` support character resemblance of up to 4
  characters and the fidelity of up to 10 objects in a single workflow.

* When generating text for an image, Gemini works best if you first generate
  the text and then ask for an image with the text.

* Grounding with Google Search on `gemini-nano-banana-3`, `gemini-nano-banana-2.1`, and `gemini-3.1-flash-image` doesn't support using real-world images of people from web search.

* On `gemini-nano-banana-3`, transparent background outputs require PNG format. Combining `response_format.background: "transparent"` with `response_format.mime_type: "image/jpeg"` returns a `400 INVALID_ARGUMENT` error.

* On `gemini-nano-banana-3`, `generation_config.temperature` and `generation_config.top_p` are deprecated in the Interactions API and apply only to the text model rather than image diffusion sampling. To tune quality and latency, use `generation_config.thinking_level`.

* Nano Banana image generation models don't support `generation_config.max_output_tokens`, so omit it from image generation requests. This parameter doesn't cap image tokens or billed output, and setting it can cause incomplete or failed requests. On supported models, adjust [`thinking_level`](/docs/image-generation#thinking-levels) and [`image_size`](/docs/image-generation#aspect-ratios-and-image-size) to control latency and output tokens.

* Complex multi-layer decompositions, as well as `4K` and `8K` outputs at the `high` thinking level, can take several minutes. Configure a client timeout of 300 seconds or higher.

* All generated images include a [SynthID watermark](https://deepmind.google/technologies/synthid/).


## Optional configurations {#optional-configurations}

You can optionally configure the output format, aspect ratio, and image size
using the `response_format` parameter.

### Output format {#output-format}

The model defaults to returning both text and image responses. You can configure
the response to return only the generated images (omitting the conversational
text) by specifying an image format in the `response_format` parameter.

To request multiple modalities (for example, both text and the generated image),
pass an array of format entries to `response_format` instead.

When you omit `response_format.mime_type`, any input image is opaque, and your
prompt does not request transparency, `gemini-nano-banana-3` defaults to
`image/jpeg`. Set `response_format.mime_type` to `"image/png"` when you need
lossless PNG output.

Python

```python
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Write a short poem about a starry night and generate an image of it.",
    response_format=[
        {"type": "text"},
        {"type": "image"},
    ],
)
```

JavaScript

```javascript
const interaction = await ai.interactions.create({
  model: "gemini-nano-banana-3",
  input: "Write a short poem about a starry night and generate an image of it.",
  response_format: [
    { type: "text" },
    { type: "image" },
  ],
});
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.interactions.TextResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.util.Arrays;

Client client = new Client();

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        Arrays.asList(
            ResponseFormat.of(TextResponseFormat.builder().build()),
            ResponseFormat.of(ImageResponseFormat.builder().build())));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Write a short poem about a starry night and generate an image of it."))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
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

    format := interactions.NewCreateModelInteractionResponseFormat([]interactions.ResponseFormat{
        interactions.NewResponseFormat(interactions.TextResponseFormat{}),
        interactions.NewResponseFormat(interactions.ImageResponseFormat{}),
    })

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput("Write a short poem about a starry night and generate an image of it."),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Write a short poem about a starry night and generate an image of it."),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateArrayOfResponseFormat(
        new List<ResponseFormat>
        {
            ResponseFormat.CreateTextResponseFormat(new TextResponseFormat()),
            ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat()),
        }),
});
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "Write a short poem about a starry night and generate an image of it.",
    "response_format": [
      { "type": "text" },
      { "type": "image" }
    ]
  }'
```

CLI

```bash
gemini-api image "Write a short poem about a starry night and generate an image of it." \
  --body '{"response_format":[{"type":"text"},{"type":"image"}]}' \
  --raw-response -o json
```

### Aspect ratios and image size {#aspect-ratios-and-image-size}

By default, the model matches the output image size to that of your input image,
or otherwise generates 1:1 squares. You can control the aspect ratio and the
size of the output image using the `aspect_ratio` and `image_size` fields under
`response_format` when `type` is set to `"image"`.

Python

```python
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=prompt,
    response_format={
        "type": "image",
        "aspect_ratio": "16:9",
        "image_size": "2K",
    },
)
```

JavaScript

```javascript
const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: prompt,
    response_format: {
      type: "image",
      aspect_ratio: "16:9",
      image_size: "2K",
    },
  });
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.CreateModelInteractionResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormat;
import com.google.genai.gaos.models.interactions.ImageResponseFormatAspectRatio;
import com.google.genai.gaos.models.interactions.ImageResponseFormatImageSize;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.interactions.ResponseFormat;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = new Client();
String prompt = "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme";

CreateModelInteractionResponseFormat format =
    CreateModelInteractionResponseFormat.of(
        ResponseFormat.of(
            ImageResponseFormat.builder()
                .aspectRatio(ImageResponseFormatAspectRatio.of("16:9"))
                .imageSize(ImageResponseFormatImageSize.TWO_K)
                .build()));

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-nano-banana-3"))
        .input(InteractionsInput.of(prompt))
        .responseFormat(format)
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();
```

Go

```go
package main

import (
    "context"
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

    prompt := "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"

    format := interactions.NewCreateModelInteractionResponseFormat(
        interactions.NewResponseFormat(interactions.ImageResponseFormat{
            AspectRatio: interactions.ImageResponseFormatAspectRatio("16:9").ToPointer(),
            ImageSize:   interactions.ImageResponseFormatImageSizeTwoK.ToPointer(),
        }),
    )

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model:          interactions.Model("gemini-nano-banana-3"),
            Input:          interactions.NewInteractionsInput(prompt),
            ResponseFormat: genai.Ptr(format),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    _ = res
}
```

C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();
var prompt =
    "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme";

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(prompt),
    ResponseFormat = CreateModelInteractionResponseFormat.CreateResponseFormat(
        ResponseFormat.CreateImageResponseFormat(new ImageResponseFormat
        {
            AspectRatio = ImageResponseFormatAspectRatio.Of("16:9"),
            ImageSize = ImageResponseFormatImageSize.TwoK,
        })),
});
```

REST

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
    "response_format": {
      "type": "image",
      "aspect_ratio": "16:9",
      "image_size": "2K"
    }
  }'
```

CLI

```bash
gemini-api image "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme" \
  --aspect-ratio 16:9 \
  --image-size 2K \
  --output-mime-type image/png \
  --out generated_image.png
```

The different ratios available and the size of the image generated are listed in
the following tables:

Nano Banana 3

| Aspect ratio | 1K resolution | 1K tokens | 2K resolution | 2K tokens | 4K resolution | 4K tokens | 8K resolution | 8K tokens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1:1** | 1024x1024 | 1120 | 2048x2048 | 1680 | 4096x4096 | 3780 | 8192x8192 | 11340 |
| **1:4** | 512x2048 | 1120 | 1024x4096 | 1680 | 2048x8192 | 3780 | 4096x16384 | 11340 |
| **1:8** | 352x2816 | 1120 | 704x5632 | 1680 | 1408x11264 | 3780 | 2816x22528 | 11340 |
| **2:3** | 832x1248 | 1120 | 1664x2496 | 1680 | 3328x4992 | 3780 | 6656x9984 | 11340 |
| **3:2** | 1248x832 | 1120 | 2496x1664 | 1680 | 4992x3328 | 3780 | 9984x6656 | 11340 |
| **3:4** | 864x1152 | 1120 | 1752x2336 | 1680 | 3504x4672 | 3780 | 7008x9344 | 11340 |
| **4:1** | 2048x512 | 1120 | 4096x1024 | 1680 | 8192x2048 | 3780 | 16384x4096 | 11340 |
| **4:3** | 1152x864 | 1120 | 2336x1752 | 1680 | 4672x3504 | 3780 | 9344x7008 | 11340 |
| **4:5** | 895x1120 | 1120 | 1817x2272 | 1680 | 3634x4544 | 3780 | 7268x9088 | 11340 |
| **5:4** | 1120x895 | 1120 | 2272x1817 | 1680 | 4544x3634 | 3780 | 9088x7268 | 11340 |
| **8:1** | 2816x352 | 1120 | 5632x704 | 1680 | 11264x1408 | 3780 | 22528x2816 | 11340 |
| **9:16** | 756x1344 | 1120 | 1530x2720 | 1680 | 3060x5440 | 3780 | 6120x10880 | 11340 |
| **16:9** | 1344x756 | 1120 | 2720x1530 | 1680 | 5440x3060 | 3780 | 10880x6120 | 11340 |
| **21:9** | 1493x640 | 1120 | 3061x1312 | 1680 | 6122x2624 | 3780 | 12244x5248 | 11340 |

Nano Banana 2.1

| Aspect ratio | 1K resolution | 1K tokens | 2K resolution | 2K tokens | 4K resolution | 4K tokens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1:1** | 1024x1024 | 1120 | 2048x2048 | 1680 | 4096x4096 | 2520 |
| **1:4** | 512x2048 | 1120 | 1024x4096 | 1680 | 2048x8192 | 2520 |
| **1:8** | 384x3072 | 1120 | 768x6144 | 1680 | 1536x12288 | 2520 |
| **2:3** | 848x1264 | 1120 | 1696x2528 | 1680 | 3392x5056 | 2520 |
| **3:2** | 1264x848 | 1120 | 2528x1696 | 1680 | 5056x3392 | 2520 |
| **3:4** | 896x1200 | 1120 | 1792x2400 | 1680 | 3584x4800 | 2520 |
| **4:1** | 2048x512 | 1120 | 4096x1024 | 1680 | 8192x2048 | 2520 |
| **4:3** | 1200x896 | 1120 | 2400x1792 | 1680 | 4800x3584 | 2520 |
| **4:5** | 928x1152 | 1120 | 1856x2304 | 1680 | 3712x4608 | 2520 |
| **5:4** | 1152x928 | 1120 | 2304x1856 | 1680 | 4608x3712 | 2520 |
| **8:1** | 3072x384 | 1120 | 6144x768 | 1680 | 12288x1536 | 2520 |
| **9:16** | 768x1376 | 1120 | 1536x2752 | 1680 | 3072x5504 | 2520 |
| **16:9** | 1376x768 | 1120 | 2752x1536 | 1680 | 5504x3072 | 2520 |
| **21:9** | 1584x672 | 1120 | 3168x1344 | 1680 | 6336x2688 | 2520 |

3.1 Flash Image

| Aspect ratio | 512px resolution | 0.5K tokens | 1K resolution | 1K tokens | 2K resolution | 2K tokens | 4K resolution | 4K tokens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1:1** | 512x512 | 747 | 1024x1024 | 1120 | 2048x2048 | 1680 | 4096x4096 | 2520 |
| **1:4** | 256x1024 | 747 | 512x2048 | 1120 | 1024x4096 | 1680 | 2048x8192 | 2520 |
| **1:8** | 192x1536 | 747 | 384x3072 | 1120 | 768x6144 | 1680 | 1536x12288 | 2520 |
| **2:3** | 424x632 | 747 | 848x1264 | 1120 | 1696x2528 | 1680 | 3392x5056 | 2520 |
| **3:2** | 632x424 | 747 | 1264x848 | 1120 | 2528x1696 | 1680 | 5056x3392 | 2520 |
| **3:4** | 448x600 | 747 | 896x1200 | 1120 | 1792x2400 | 1680 | 3584x4800 | 2520 |
| **4:1** | 1024x256 | 747 | 2048x512 | 1120 | 4096x1024 | 1680 | 8192x2048 | 2520 |
| **4:3** | 600x448 | 747 | 1200x896 | 1120 | 2400x1792 | 1680 | 4800x3584 | 2520 |
| **4:5** | 464x576 | 747 | 928x1152 | 1120 | 1856x2304 | 1680 | 3712x4608 | 2520 |
| **5:4** | 576x464 | 747 | 1152x928 | 1120 | 2304x1856 | 1680 | 4608x3712 | 2520 |
| **8:1** | 1536x192 | 747 | 3072x384 | 1120 | 6144x768 | 1680 | 12288x1536 | 2520 |
| **9:16** | 384x688 | 747 | 768x1376 | 1120 | 1536x2752 | 1680 | 3072x5504 | 2520 |
| **16:9** | 688x384 | 747 | 1376x768 | 1120 | 2752x1536 | 1680 | 5504x3072 | 2520 |
| **21:9** | 792x168 | 747 | 1584x672 | 1120 | 3168x1344 | 1680 | 6336x2688 | 2520 |

3 Pro Image

| Aspect ratio | 1K resolution | 1K tokens | 2K resolution | 2K tokens | 4K resolution | 4K tokens |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1:1** | 1024x1024 | 1120 | 2048x2048 | 1120 | 4096x4096 | 2000 |
| **2:3** | 848x1264 | 1120 | 1696x2528 | 1120 | 3392x5056 | 2000 |
| **3:2** | 1264x848 | 1120 | 2528x1696 | 1120 | 5056x3392 | 2000 |
| **3:4** | 896x1200 | 1120 | 1792x2400 | 1120 | 3584x4800 | 2000 |
| **4:3** | 1200x896 | 1120 | 2400x1792 | 1120 | 4800x3584 | 2000 |
| **4:5** | 928x1152 | 1120 | 1856x2304 | 1120 | 3712x4608 | 2000 |
| **5:4** | 1152x928 | 1120 | 2304x1856 | 1120 | 4608x3712 | 2000 |
| **9:16** | 768x1376 | 1120 | 1536x2752 | 1120 | 3072x5504 | 2000 |
| **16:9** | 1376x768 | 1120 | 2752x1536 | 1120 | 5504x3072 | 2000 |
| **21:9** | 1584x672 | 1120 | 3168x1344 | 1120 | 6336x2688 | 2000 |

Gemini 2.5 Flash Image

| Aspect ratio | Resolution | Tokens |
| --- | --- | --- |
| 1:1 | 1024x1024 | 1290 |
| 2:3 | 832x1248 | 1290 |
| 3:2 | 1248x832 | 1290 |
| 3:4 | 864x1184 | 1290 |
| 4:3 | 1184x864 | 1290 |
| 4:5 | 896x1152 | 1290 |
| 5:4 | 1152x896 | 1290 |
| 9:16 | 768x1344 | 1290 |
| 16:9 | 1344x768 | 1290 |
| 21:9 | 1536x672 | 1290 |

`gemini-nano-banana-3` defines resolution tiers by pixel area rather than
standard UHD dimensions, so `16:9` at `8K` outputs `10880x6120` (~66.6 MP,
area-equivalent to `8192x8192`).

## When to use Imagen {#choose-a-model}

> **Warning:**
>
> Imagen models are shut down. Use Nano Banana models for all image generation tasks.

Imagen is shut down and no longer available through the Gemini API. Use Nano Banana for image generation and editing.

## What's next {#what-is-next}

* Check out the [Veo guide](/docs/video) to learn how to generate
  videos with the Gemini API.

* To learn more about Gemini models, see [Gemini models](/docs/models).
