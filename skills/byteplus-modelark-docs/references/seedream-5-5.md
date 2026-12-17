# Dola-Seedream-5.5 tutorial

> The complete documentation index is available at [llms.txt](https://ai.byteplus.com/ark/llms.txt). Append `.md` to any documentation page URL to get its Markdown version.

Dola-Seedream-5.5 supports text-to-image, single-image-to-image, and multi-reference-to-image generation. It further improves multi-turn editing consistency, native RGBA image generation, and layer decomposition. Layer decomposition can return one base image and up to 99 layers, plus rich-text OCR information such as text content, position, and approximate visual styles for regular text layers.

This document focuses on Seedream-5.5 capabilities. For complete Image Generation API field definitions, ranges, and response structures, see [Image generation API](https://ai.byteplus.com/docs/image-generation-api).

<span id="featured-capabilities"></span>
## Featured capabilities

Seedream-5.5 provides the following featured capabilities.

| Featured capability | Description | Preview |
| --- | --- | --- |
| [Multi-turn editing consistency](#consistent-editing) | * Supports continuous editing of the same subject while preserving subject features, composition, and visual style across multiple turns. | [Video](https://arkdocs-en.tos-ap-southeast-1.volces.com/videos/image-generation/seedream-5-5-multi-round-editing-demo.mp4) | \
|  |  |  |
| [Native RGBA images](#native-rgba) | * Generates native RGBA images with alpha channels from text or images, for stickers, icons, product materials, and other alpha channel scenarios. | [Video](https://arkdocs-en.tos-ap-southeast-1.volces.com/videos/image-generation/seedream-5-5-rgba-demo-en.mp4) | \
|  |  |  |
| [Fine-grained layer decomposition](#fine-layer-decomposition) and [rich-text OCR](#rich-text-ocr) | * Decomposes one image into one base image and up to 99 independently editable layers, and lets you configure the maximum output image count. | [Video](https://arkdocs-en.tos-ap-southeast-1.volces.com/videos/image-generation/seedream-5-5-ocr-demo-en.mp4) | \
|  |   * The model returns rich-text OCR information for regular text layers, including text content, position, and approximate styling, enabling design tools or applications to further edit and composite the text layers. |  |

<span id="capability-overview"></span>
## Capability overview

Seedream-5.5 builds on the image-generation and layer-decomposition capabilities of Seedream-5.0-pro / flash. It improves multi-turn editing consistency, expands RGBA image-generation scenarios and input support, and provides finer layer decomposition and rich-text OCR.

| Model || [Seedream-5.5](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-5) | [Seedream-5.0-pro](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-0-pro) | [Seedream-5.0-flash](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-0-flash) |
| --- | --- | --- | --- | --- |
| Model ID || dola-seedream-5-5-261028 | dola-seedream-5-0-pro-260628 | dola-seedream-5-0-flash-260915 |
| [Text-to-image](https://ai.byteplus.com/docs/image-generation-tutorial#9695d195) || ◉ | ◉ | ◉ |
| [Single-image-to-image](https://ai.byteplus.com/docs/image-generation-tutorial#8bc49063) || ◉ | ◉ | ◉ |
| [Multi-reference-to-image](https://ai.byteplus.com/docs/image-generation-tutorial#4a35e28f) || ◉, up to 10 images | ◉, up to 10 images | ◉, up to 10 images |
| Layer decomposition || 1 base image + up to 99 layers | 1 base image + up to 16 layers | 1 base image + up to 16 layers |
| [Native RGBA images](#native-rgba) | Text-to-image | ◉ | ◯ | ◯ |
| ^^ |  |  |  |  | \
|  | Image-to-image | ◉, up to 10 reference images; no alpha channel required for inputs | ◉, one PNG reference image with an alpha channel | ◉, one PNG reference image with an alpha channel |
| Maximum output count for layer decomposition || ◉, 2-100 images including the base image and layers | ◯ | ◯ |
| [Rich-text OCR](#rich-text-ocr) || ◉ | ◯ | ◯ |
| Model parameters | Resolution<blockquote>Image generation</blockquote> | * Method 1: Resolution preset: `1K`, `1.5K`, `2K` | * Method 1: Resolution preset: `1K`, `1.5K`, `2K` | * Method 1: Resolution preset: `1K`, `1.5K`, `2K` | \
|  |  | * Method 2: Width and height in pixels: [`1280x720`, `2880x2880`] | * Method 2: Width and height in pixels: [`1280x720`, `2048x2048x1.1025`] | * Method 2: Width and height in pixels: [`1280x720`, `2048x2048x1.1025`] |
| ^^ |  |  |  |  | \
|  | Resolution<blockquote>Layer decomposition</blockquote> | 1K, 1.5K, 2K, auto (default) | 1K, 1.5K, 2K, auto (default) | 1K, 1.5K, 2K, auto (default) |
| ^^ |  |  |  |  | \
|  | Output format | png (default), jpeg | png, jpeg (default) | png, jpeg (default) |
| ^^ |  |  |  |  | \
|  | Background type<blockquote>Image generation</blockquote> | auto (default), transparent, opaque | transparent, opaque (default) | transparent, opaque (default) |
| ^^ |  |  |  |  | \
|  | Prompt optimization | standard mode (default) | standard mode (default), fast mode | standard mode (default) |

<span id="basic-usage"></span>
## Basic usage

Text-to-image, single-image-to-image, multi-reference-to-image, and interactive editing use the same workflow as Seedream-5.0-pro / flash. Set `model` to the Seedream-5.5 model ID (for example, `dola-seedream-5-5-261028`), or to an inference endpoint ID (for example, `ep-...`).

For common workflows and code samples, see:

- [Text-to-image](https://ai.byteplus.com/docs/image-generation-tutorial#9695d195)
- [Single-image-to-image](https://ai.byteplus.com/docs/image-generation-tutorial#8bc49063)
- [Multi-reference-to-image](https://ai.byteplus.com/docs/image-generation-tutorial#4a35e28f)
- [Interactive editing](https://ai.byteplus.com/docs/seedream-5-0-pro#interactive-edit)

<span id="consistent-editing"></span>
## Multi-turn editing consistency

Seedream-5.5 supports continuous edits to the same image and improves consistency of subject features, composition, and unchanged regions across turns. Use the image generated in the preceding turn as the next input, and state clearly what to change and preserve.

> **Note: Tip**
>
> For more consistent multi-turn editing, we recommend using an image without an alpha channel (an RGB image) as the input and setting `background` to `opaque` while editing.

The following example edits the same portrait continuously. Each turn uses the preceding output as input and preserves the earlier edits.

> The code sample shows only the first request. For later turns, use the prior response image URL as `image` and replace `prompt`.

| Original input | Turn 1<blockquote>Add bubble gum</blockquote> | Turn 2<blockquote>Add sunglasses</blockquote> | Turn 3<blockquote>Change the sunglasses</blockquote> | Result |
| --- | --- | --- | --- | --- |
| ![](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-input.png) | ![First turn, add bubble gum](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-round-1-20261103.png) | ![Second turn, add sunglasses](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-round-2-20261103.png) | ![Third turn, change sunglasses](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-round-3-sunglasses-20261103.png) | ![Multi-turn editing result](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-demo2.gif) |

**Tab: cURL**

```Bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Have the person blow a round, semi-transparent pink bubblegum bubble. Preserve the identity, facial features, gaze, hairstyle, pearl earrings, clothing, pose, blue background, composition, and visual style of the person.",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-input.png",
    "size": "2K",
    "output_format": "png",
    "background": "opaque",
    "response_format": "url",
    "watermark": true
  }'
```

**Tab: Python**

```Python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Have the person blow a round, semi-transparent pink bubblegum bubble. Preserve the identity, facial features, gaze, hairstyle, pearl earrings, clothing, pose, blue background, composition, and visual style of the person.",
    image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-input.png",
    size="2K",
    output_format="png",
    background="opaque",
    response_format="url",
    watermark=True,
)

for item in response.data:
    print(item)
```

**Tab: Java**

```Java
package com.ark.sample;

import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                .dispatcher(new Dispatcher())
                .connectionPool(new ConnectionPool(5, 1, TimeUnit.SECONDS))
                .apiKey(System.getenv("ARK_API_KEY"))
                .build();

        CreateImageGenerationRequest request = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028")
                .prompt("Have the person blow a round, semi-transparent pink bubblegum bubble. Preserve the identity, facial features, gaze, hairstyle, pearl earrings, clothing, pose, blue background, composition, and visual style of the person.")
                .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-input.png"))
                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .background(Background.OPAQUE)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        try {
            ImageGenerationResponse response = service.generateImages(request);
            response.getData().forEach(System.out::println);
        } finally {
            service.shutdownExecutor();
        }
    }
}
```

**Tab: Go**

```Go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/volcengine/ark-runtime-go/arkruntime"
	model "github.com/volcengine/ark-runtime-go/arkruntime/model/images"
)

func main() {
	client := arkruntime.NewClientWithApiKey(
		os.Getenv("ARK_API_KEY"),
		arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
	)
	request := &model.CreateImageGenerationRequest{
		Model:          "dola-seedream-5-5-261028",
		Prompt:         model.NewOptString("Have the person blow a round, semi-transparent pink bubblegum bubble. Preserve the identity, facial features, gaze, hairstyle, pearl earrings, clothing, pose, blue background, composition, and visual style of the person."),
		Image:          model.NewOptCreateImageGenerationRequestImage(model.NewStringCreateImageGenerationRequestImage("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-input.png")),
		Size:           model.NewOptString("2K"),
		OutputFormat:   model.NewOptOutputFormat(model.OutputFormatPNG),
		Background:     model.NewOptBackground(model.BackgroundOpaque),
		ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
		Watermark:      model.NewOptBool(true),
	}
	response, err := client.GenerateImages(context.Background(), request)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	for _, item := range response.Data {
		fmt.Printf("%+v\n", item)
	}
}
```

**Tab: OpenAI**

```Python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Have the person blow a round, semi-transparent pink bubblegum bubble. Preserve the identity, facial features, gaze, hairstyle, pearl earrings, clothing, pose, blue background, composition, and visual style of the person.",
    size="2K",
    output_format="png",
    background="opaque",
    response_format="url",
    extra_body={
        "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-multi-round-editing-input.png",
        "watermark": True,
    },
)

for item in response.data:
    print(item)
```

<span id="native-rgba"></span>
## Native RGBA images

Seedream-5.5 supports generating RGBA images with alpha channels through text-to-image and image-to-image. Compared with Seedream-5.0-pro / flash, it expands the scenarios and input range for transparent-background image generation:

| Comparison | Seedream-5.5 | Seedream-5.0-pro / flash |
| --- | --- | --- |
| Text-to-RGBA | Supported | Not supported |
| Image-to-RGBA | Supported<blockquote>Up to 10 reference images</blockquote> | Supported<blockquote>One reference image only</blockquote> |
| Input image requirement | No alpha channel required | A PNG image with an alpha channel is required |

Set `background` to `transparent` and `output_format` to `png`.

### Text-to-RGBA

Do not pass `image`. Describe the subject and transparent-background requirement in the prompt.

| Prompt | Output |
| --- | --- |
| A transparent acrylic standee with a Christmas theme, a rectangular outline, and a thin white edge on all sides that brings out the transparent material. Use a scrapbook collage style: place a red-and-green two-tone vinyl record with a golden rim at the center, surrounded by a dimensional Christmas wreath of acorn leaves and pine branches. Decorate the wreath with hand-drawn red berries, golden four-pointed stars, reindeer, and snowflake stickers. Overlay a minimalist white music-player UI below, with play/pause controls, a progress bar (01:24 / 04:32), and a volume icon. Use vintage red, forest green, champagne gold, and off-white. Add occasional highlights refracted by the acrylic thickness for a realistic product finish. Set a transparent background. | ![](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-text-to-image-output.png) |

**Tab: cURL**

```Bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "A transparent acrylic standee with a Christmas theme, a rectangular outline, and a thin white edge on all sides that brings out the transparent material. Use a scrapbook collage style: place a red-and-green two-tone vinyl record with a golden rim at the center, surrounded by a dimensional Christmas wreath of acorn leaves and pine branches. Decorate the wreath with hand-drawn red berries, golden four-pointed stars, reindeer, and snowflake stickers. Overlay a minimalist white music-player UI below, with play/pause controls, a progress bar (01:24 / 04:32), and a volume icon. Use vintage red, forest green, champagne gold, and off-white. Add occasional highlights refracted by the acrylic thickness for a realistic product finish. Set a transparent background.",
    "size": "2K",
    "output_format": "png",
    "background": "transparent",
    "response_format": "url",
    "watermark": true
  }'
```

**Tab: Python**

```Python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="A transparent acrylic standee with a Christmas theme, a rectangular outline, and a thin white edge on all sides that brings out the transparent material. Use a scrapbook collage style: place a red-and-green two-tone vinyl record with a golden rim at the center, surrounded by a dimensional Christmas wreath of acorn leaves and pine branches. Decorate the wreath with hand-drawn red berries, golden four-pointed stars, reindeer, and snowflake stickers. Overlay a minimalist white music-player UI below, with play/pause controls, a progress bar (01:24 / 04:32), and a volume icon. Use vintage red, forest green, champagne gold, and off-white. Add occasional highlights refracted by the acrylic thickness for a realistic product finish. Set a transparent background.",
    size="2K",
    output_format="png",
    background="transparent",
    response_format="url",
    watermark=True,
)

for item in response.data:
    print(item)
```

**Tab: Java**

```Java
package com.ark.sample;

import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                .dispatcher(new Dispatcher())
                .connectionPool(new ConnectionPool(5, 1, TimeUnit.SECONDS))
                .apiKey(System.getenv("ARK_API_KEY"))
                .build();

        CreateImageGenerationRequest request = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028")
                .prompt("A transparent acrylic standee with a Christmas theme, a rectangular outline, and a thin white edge on all sides that brings out the transparent material. Use a scrapbook collage style: place a red-and-green two-tone vinyl record with a golden rim at the center, surrounded by a dimensional Christmas wreath of acorn leaves and pine branches. Decorate the wreath with hand-drawn red berries, golden four-pointed stars, reindeer, and snowflake stickers. Overlay a minimalist white music-player UI below, with play/pause controls, a progress bar (01:24 / 04:32), and a volume icon. Use vintage red, forest green, champagne gold, and off-white. Add occasional highlights refracted by the acrylic thickness for a realistic product finish. Set a transparent background.")
                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .background(Background.TRANSPARENT)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        try {
            ImageGenerationResponse response = service.generateImages(request);
            response.getData().forEach(System.out::println);
        } finally {
            service.shutdownExecutor();
        }
    }
}
```

**Tab: Go**

```Go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/volcengine/ark-runtime-go/arkruntime"
	model "github.com/volcengine/ark-runtime-go/arkruntime/model/images"
)

func main() {
	client := arkruntime.NewClientWithApiKey(
		os.Getenv("ARK_API_KEY"),
		arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
	)
	request := &model.CreateImageGenerationRequest{
		Model:          "dola-seedream-5-5-261028",
		Prompt:         model.NewOptString("A transparent acrylic standee with a Christmas theme, a rectangular outline, and a thin white edge on all sides that brings out the transparent material. Use a scrapbook collage style: place a red-and-green two-tone vinyl record with a golden rim at the center, surrounded by a dimensional Christmas wreath of acorn leaves and pine branches. Decorate the wreath with hand-drawn red berries, golden four-pointed stars, reindeer, and snowflake stickers. Overlay a minimalist white music-player UI below, with play/pause controls, a progress bar (01:24 / 04:32), and a volume icon. Use vintage red, forest green, champagne gold, and off-white. Add occasional highlights refracted by the acrylic thickness for a realistic product finish. Set a transparent background."),
		Size:           model.NewOptString("2K"),
		OutputFormat:   model.NewOptOutputFormat(model.OutputFormatPNG),
		Background:     model.NewOptBackground(model.BackgroundTransparent),
		ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
		Watermark:      model.NewOptBool(true),
	}
	response, err := client.GenerateImages(context.Background(), request)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	for _, item := range response.Data {
		fmt.Printf("%+v\n", item)
	}
}
```

**Tab: OpenAI**

```Python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="A transparent acrylic standee with a Christmas theme, a rectangular outline, and a thin white edge on all sides that brings out the transparent material. Use a scrapbook collage style: place a red-and-green two-tone vinyl record with a golden rim at the center, surrounded by a dimensional Christmas wreath of acorn leaves and pine branches. Decorate the wreath with hand-drawn red berries, golden four-pointed stars, reindeer, and snowflake stickers. Overlay a minimalist white music-player UI below, with play/pause controls, a progress bar (01:24 / 04:32), and a volume icon. Use vintage red, forest green, champagne gold, and off-white. Add occasional highlights refracted by the acrylic thickness for a realistic product finish. Set a transparent background.",
    size="2K",
    output_format="png",
    background="transparent",
    response_format="url",
    extra_body={"watermark": True},
)

for item in response.data:
    print(item)
```

### Image-to-RGBA

Pass one reference image or up to 10 reference images with `image`. This example extracts stickers from two images and places them in a single transparent-background image.

| Prompt | Input image 1 | Input image 2 | Output |
| --- | --- | --- | --- |
| Extract the sticker elements from Image 1 and Image 2 separately, then place all extracted stickers in one transparent-background image. Preserve each sticker's original text, colors, shapes, and details; remove all background content other than the stickers. Arrange the stickers separately without overlap, with sharp and intact edges. | ![First reference image for sticker extraction](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test3.png) | ![Second reference image for sticker extraction](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test4.png) | ![Transparent-background image generated from two reference images](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-transparent-stickers-output-20261103.png) |

**Tab: cURL**

```Bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Extract the sticker elements from Image 1 and Image 2 separately, then place all extracted stickers in one transparent-background image. Preserve the original text, colors, shapes, and details of each sticker; remove all background content other than the stickers. Arrange the stickers separately without overlap, with sharp and intact edges.",
    "image": [
      "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test3.png",
      "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test4.png"
    ],
    "size": "2K",
    "output_format": "png",
    "background": "transparent",
    "response_format": "url",
    "watermark": true
  }'
```

**Tab: Python**

```Python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Extract the sticker elements from Image 1 and Image 2 separately, then place all extracted stickers in one transparent-background image. Preserve the original text, colors, shapes, and details of each sticker; remove all background content other than the stickers. Arrange the stickers separately without overlap, with sharp and intact edges.",
    image=[
        "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test3.png",
        "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test4.png",
    ],
    size="2K",
    output_format="png",
    background="transparent",
    response_format="url",
    watermark=True,
)

for item in response.data:
    print(item)
```

**Tab: Java**

```Java
package com.ark.sample;

import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.Arrays;
import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                .dispatcher(new Dispatcher())
                .connectionPool(new ConnectionPool(5, 1, TimeUnit.SECONDS))
                .apiKey(System.getenv("ARK_API_KEY"))
                .build();

        CreateImageGenerationRequest request = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028")
                .prompt("Extract the sticker elements from Image 1 and Image 2 separately, then place all extracted stickers in one transparent-background image. Preserve the original text, colors, shapes, and details of each sticker; remove all background content other than the stickers. Arrange the stickers separately without overlap, with sharp and intact edges.")
                .image(CreateImageGenerationRequestImage.ofList(Arrays.asList(
                        "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test3.png",
                        "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test4.png")))
                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .background(Background.TRANSPARENT)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        try {
            ImageGenerationResponse response = service.generateImages(request);
            response.getData().forEach(System.out::println);
        } finally {
            service.shutdownExecutor();
        }
    }
}
```

**Tab: Go**

```Go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/volcengine/ark-runtime-go/arkruntime"
	model "github.com/volcengine/ark-runtime-go/arkruntime/model/images"
)

func main() {
	client := arkruntime.NewClientWithApiKey(
		os.Getenv("ARK_API_KEY"),
		arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
	)
	request := &model.CreateImageGenerationRequest{
		Model:  "dola-seedream-5-5-261028",
		Prompt: model.NewOptString("Extract the sticker elements from Image 1 and Image 2 separately, then place all extracted stickers in one transparent-background image. Preserve the original text, colors, shapes, and details of each sticker; remove all background content other than the stickers. Arrange the stickers separately without overlap, with sharp and intact edges."),
		Image: model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{
			"https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test3.png",
			"https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test4.png",
		})),
		Size:           model.NewOptString("2K"),
		OutputFormat:   model.NewOptOutputFormat(model.OutputFormatPNG),
		Background:     model.NewOptBackground(model.BackgroundTransparent),
		ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
		Watermark:      model.NewOptBool(true),
	}
	response, err := client.GenerateImages(context.Background(), request)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	for _, item := range response.Data {
		fmt.Printf("%+v\n", item)
	}
}
```

**Tab: OpenAI**

```Python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Extract the sticker elements from Image 1 and Image 2 separately, then place all extracted stickers in one transparent-background image. Preserve the original text, colors, shapes, and details of each sticker; remove all background content other than the stickers. Arrange the stickers separately without overlap, with sharp and intact edges.",
    size="2K",
    output_format="png",
    background="transparent",
    response_format="url",
    extra_body={
        "image": [
            "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test3.png",
            "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-test4.png",
        ],
        "watermark": True,
    },
)

for item in response.data:
    print(item)
```

<span id="fine-layer-decomposition"></span>
## Fine-grained layer decomposition

The **layer-decomposition workflow, prompting, and layer reconstruction** are the same as for Seedream-5.0-pro / flash. See [Layer decomposition](https://ai.byteplus.com/docs/seedream-5-0-pro#layer-decomposition). This section covers the Seedream-5.5 enhancements.

| Enhancement | Description |
| --- | --- |
| More layers | A request can return up to 100 images: one base image and up to 99 layers. |
| Maximum output image count | Set `layer_decomposition_options.max_images` to control the total number of base image and layers. | \
|  | * Range: [2, 100] | \
|  | * Default: 30, which returns at most one base image and 29 layers. | \
|  | **Decomposition rules**<blockquote>When a prompt does not specify how to decompose the image, the model plans a result based on `max_images` and input-image complexity. Larger `max_images` values generally produce finer decomposition results.</blockquote> |

### Example output

This example decomposes every animal in an illustrated scene into an individual layer and leaves other scene elements in the base image. With `max_images: 40`, the response returns 33 images: one base image and 32 animal layers.

> For display, the layer overview combines the 32 output layers into one image. It is not one image directly generated by the model.

| Input | Base image | Layer overview |
| --- | --- | --- |
| ![Illustrated forest, river, and camping scene with animals](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/animal-test.jpeg) | ![Base image of the animal scene](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-base-20261104.png) | ![32 independent animal layers ordered by z_index](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layers-overview-transparent-20261104.png) |

**View complete outputs**

> **Note: Tip**
>
> Download the [full example package (ZIP, approximately 67 MB)](https://arkdocs-en.tos-ap-southeast-1.volces.com/files/image-generation/seedream-5-5-animal-layers-20261104-v3.zip) for the base image, 32 transparent animal layers, and an interactive preview page.
>
> After extracting the package, open `preview.html` in a browser. Select animal-layer cards to show or hide them and inspect the reconstructed image.

**Example layers**

The following table shows selected original transparent PNG layers. The numbers match the response `z_index` values.

| Layer 1: Bald eagle | Layer 7: Giant panda | Layer 11: Zebra |
| --- | --- | --- |
| ![Layer 1, bald eagle in flight](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layer-01-20261104.png) | ![Layer 7, giant panda on a branch](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layer-07-20261104.png) | ![Layer 11, zebra on a wooden bridge](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layer-11-20261104.png) |

| Layer 17: Lion | Layer 24: Fox | Layer 32: Frog |
| --- | --- | --- |
| ![Layer 17, lion walking in grass](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layer-17-20261104.png) | ![Layer 24, fox by a campfire](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layer-24-20261104.png) | ![Layer 32, frog on a lily pad](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-animal-layer-32-20261104.png) |

### Request example

The following request uses the animal illustration and decomposes each animal into an independent layer.

**Tab: cURL**

```Bash
curl "https://ark.ap-southeast.bytepluses.com/api/v3/images/generations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Separate each animal into a complete, independent layer, including animals of the same species. Preserve the appearance, colors, pose, white outline, and original position of each animal. Keep all non-animal elements in the base image and naturally fill the areas left after the animals are removed.",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/animal-test.jpeg",
    "layer_decomposition": true,
    "layer_decomposition_options": {
      "max_images": 40,
      "text_recognition": true
    },
    "size": "2K",
    "output_format": "png",
    "response_format": "url",
    "watermark": true
  }'
```

**Tab: Python**

```Python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Separate each animal into a complete, independent layer, including animals of the same species. Preserve the appearance, colors, pose, white outline, and original position of each animal. Keep all non-animal elements in the base image and naturally fill the areas left after the animals are removed.",
    image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/animal-test.jpeg",
    layer_decomposition=True,
    layer_decomposition_options={
        "max_images": 40,
        "text_recognition": True,
    },
    size="2K",
    output_format="png",
    response_format="url",
    watermark=True,
)

for item in response.data:
    print(item)
```

**Tab: Java**

```Java
package com.ark.sample;

import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                .dispatcher(new Dispatcher())
                .connectionPool(new ConnectionPool(5, 1, TimeUnit.SECONDS))
                .apiKey(System.getenv("ARK_API_KEY"))
                .build();

        CreateImageGenerationRequest request = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028")
                .prompt("Separate each animal into a complete, independent layer, including animals of the same species. Preserve the appearance, colors, pose, white outline, and original position of each animal. Keep all non-animal elements in the base image and naturally fill the areas left after the animals are removed.")
                .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/animal-test.jpeg"))
                .layerDecomposition(true)
                .layerDecompositionOptions(LayerDecompositionOptions.builder()
                        .maxImages(40)
                        .textRecognition(true)
                        .build())
                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        try {
            ImageGenerationResponse response = service.generateImages(request);
            response.getData().forEach(System.out::println);
        } finally {
            service.shutdownExecutor();
        }
    }
}
```

**Tab: Go**

```Go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/volcengine/ark-runtime-go/arkruntime"
	model "github.com/volcengine/ark-runtime-go/arkruntime/model/images"
)

func main() {
	client := arkruntime.NewClientWithApiKey(
		os.Getenv("ARK_API_KEY"),
		arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
	)
	request := &model.CreateImageGenerationRequest{
		Model:              "dola-seedream-5-5-261028",
		Prompt:             model.NewOptString("Separate each animal into a complete, independent layer, including animals of the same species. Preserve the appearance, colors, pose, white outline, and original position of each animal. Keep all non-animal elements in the base image and naturally fill the areas left after the animals are removed."),
		Image:              model.NewOptCreateImageGenerationRequestImage(model.NewStringCreateImageGenerationRequestImage("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/animal-test.jpeg")),
		LayerDecomposition: model.NewOptBool(true),
		LayerDecompositionOptions: model.NewOptLayerDecompositionOptions(model.LayerDecompositionOptions{
			MaxImages:       model.NewOptInt32(40),
			TextRecognition: model.NewOptBool(true),
		}),
		Size:           model.NewOptString("2K"),
		OutputFormat:   model.NewOptOutputFormat(model.OutputFormatPNG),
		ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
		Watermark:      model.NewOptBool(true),
	}
	response, err := client.GenerateImages(context.Background(), request)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	for _, item := range response.Data {
		fmt.Printf("%+v\n", item)
	}
}
```

**Tab: OpenAI**

```Python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Separate each animal into a complete, independent layer, including animals of the same species. Preserve the appearance, colors, pose, white outline, and original position of each animal. Keep all non-animal elements in the base image and naturally fill the areas left after the animals are removed.",
    size="2K",
    output_format="png",
    response_format="url",
    extra_body={
        "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/animal-test.jpeg",
        "layer_decomposition": True,
        "layer_decomposition_options": {
            "max_images": 40,
            "text_recognition": True,
        },
        "watermark": True,
    },
)

for item in response.data:
    print(item)
```

<span id="rich-text-ocr"></span>
## Extract text-layer content and styles (rich-text OCR)

During layer decomposition, Seedream-5.5 can return rich-text OCR results for regular text layers, including text content, position, text-line rotation angles, similar fonts, font sizes for text reconstruction, and additional letter spacing. Design tools and applications can combine these results with the decomposed layers to modify text, localize content, and reuse templates.

![Seedream 5.5 returns a base image, layers, and OCR results for regular text; an application or design tool edits the text and composites the layers](https://arkdocs-en.tos-ap-southeast-1.volces.com/flowcharts/image-generation/seedream-5-5-ocr-workflow-overview-en-v1.svg)

### Example output

The following example decomposes a poster containing tilted text into separate layers and obtains OCR results for its text layers. The request sets `max_images: 15` and returns 13 images: one base image and 12 layers. Nine text layers return OCR results.

For example, the `SO MUCH!` text layer (`z_index: 5`) returns the text content, text-line bounding box (axis-aligned), unrotated text-line bounding box, text-line rotation angle, similar font, font size for text reconstruction, and additional letter spacing.

| Input image | Text layer | OCR results |
| --- | --- | --- |
| ![Input poster with tilted THANK YOU and SO MUCH! text](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-xuanzhaun2.png) | ![SO MUCH! text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-so-much-20261202.png) | **Text**: <code>SO MUCH!</code><br>**Text-line bounding box (axis-aligned)**: <code>[138, 688, 783, 883]</code><br>**Unrotated text-line bounding box**: <code>[149, 719, 771, 826]</code><br>**Text-line rotation angle**: <code>-6.5°</code> (counterclockwise)<br>**Similar font**: Barlow<br>**Font size for text reconstruction**: <code>142.9 px</code><br>**Additional letter spacing**: <code>0 px</code><br>**Text color**: <code>#1B3B8F</code><br>**Bold / italic**: <code>true / false</code> |

**Text-layer response example**

The following example corresponds to the `SO MUCH!` text layer (`z_index: 5`) above and shows its complete `data[]` element.

```json
{
  "url": "<IMAGE_URL>",
  "size": "1517x691",
  "output_format": "png",
  "z_index": 5,
  "bounding_box": {
    "absolute": [28, 580, 897, 976],
    "normalized": [14, 504, 438, 848]
  },
  "name": "Large dark blue bold text “SO MUCH!”",
  "description": "Large dark blue bold text “SO MUCH!”",
  "text_recognition": {
    "text": "SO MUCH!",
    "lines": [
      {
        "bounding_box": {
          "absolute": [138, 688, 783, 883],
          "normalized": [67, 598, 382, 767]
        },
        "unrotated_bounding_box": {
          "absolute": [149, 719, 771, 826],
          "normalized": [73, 625, 376, 718]
        },
        "rotation_angle": -6.5,
        "runs": [
          {
            "text": "SO MUCH!",
            "style": {
              "similar_font_family": "Barlow",
              "font_size": 142.9,
              "letter_spacing": 0,
              "foreground_color": "#1B3B8F",
              "bold": true,
              "italic": false,
              "underline": false,
              "strikethrough": false,
              "shadow": false,
              "translucent": false
            }
          }
        ]
      }
    ]
  },
  "background": "transparent"
}
```

**View the complete decomposition results**

The numbers below correspond to `z_index` in this response.
**Output base image**

![Base image generated by decomposing the poster](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-base-20261202.png)

**Layers with OCR results**

| Layer 2: Date | Layer 4: Title text “THANK YOU” | Layer 5: Title text “SO MUCH!” |
| --- | --- | --- |
| ![Date layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-date-20261202.png) | ![THANK YOU title text layer with OCR results](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-thank-you-20261202.png) | ![SO MUCH title text layer with OCR results](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-so-much-20261202.png) |

| Layer 6: Presented by | Layer 7: Presented to | Layer 9: Email |
| --- | --- | --- |
| ![Presented-by text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-presented-by-20261202.png) | ![Presented-to text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-presented-to-20261202.png) | ![Email text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-email-20261202.png) |

| Layer 10: Social media | Layer 11: Phone number | Layer 12: Website |
| --- | --- | --- |
| ![Social media text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-social-media-20261202.png) | ![Phone number text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-phone-number-20261202.png) | ![Website text layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-website-20261202.png) |

**Layers without OCR results**

| Layer 1: Brand logo | Layer 3: Building | Layer 8: Arrow |
| --- | --- | --- |
| ![Brand logo layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-brand-20261202.png) | ![Building layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-big-ben-20261202.png) | ![Arrow layer](https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-ocr-rotated-arrow-20261202.png) |

<!--

<collapse type="section" status="fold">

**Basic text-editing example**

<Tip title="Try text editing and tilted-text reconstruction">

This example package uses the poster and OCR data in this section. The “SO MUCH!” text layer is selected by default so that you can try text editing, tilted-text reconstruction, and layer compositing.

Download the [complete example package (ZIP, approximately 8.6 MB)](https://arkdocs-en.tos-ap-southeast-1.volces.com/files/image-generation/seedream-5-5-ocr-interactive-example-20261202-v4.zip). The package contains the input poster, base image, 12 layers without watermarks, OCR data, offline fonts, and an interactive page.

- **Open the example**: Extract the package and open `seedream-55-ocr-preview.html` in a browser. Keep the extracted directory structure unchanged.
- **View parameters**: Select a text layer and text line to view `bounding_box`, `unrotated_bounding_box`, `rotation_angle`, and 10 style attributes. Switch between text boxes to compare their geometry.
- **Try reconstruction and editing**: Click “Apply OCR reconstruction” to draw text using `font_size`, `letter_spacing`, the unrotated text box, and the rotation angle. Modify the text, color, styles, font size, letter spacing, angle, or unrotated text-box coordinates to preview the result in real time. Click “Restore PNG” to compare it with the model output.
- **Show and hide**: Select or clear layers to view their compositing effect on the poster.

If the model does not identify a line's unrotated text box, rotation angle, or valid font size, the example retains that layer's original PNG without reconstructing its text.

Editing and compositing run in the browser. Fonts and visual effects may differ from the original image. Edits are not retained after refreshing or closing the page. Use “Download current data” to save the edited JSON.

</Tip>

</collapse>

-->

### Enable OCR recognition

For layer decomposition with OCR, set:

- **Layer decomposition**: Set `layer_decomposition` to `true` to enable layer decomposition.
- **Text recognition**: Set `layer_decomposition_options.text_recognition` to `true` to request OCR results for regular text layers.

**Tab: cURL**

```Bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Decompose the elements in the image into independent layers.",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-xuanzhaun2.png",
    "layer_decomposition": true,
    "layer_decomposition_options": {
      "max_images": 15,
      "text_recognition": true
    },
    "size": "auto",
    "output_format": "png",
    "response_format": "url",
    "watermark": true
  }'
```

**Tab: Python**

```Python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Decompose the elements in the image into independent layers.",
    image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-xuanzhaun2.png",
    layer_decomposition=True,
    layer_decomposition_options={
        "max_images": 15,
        "text_recognition": True,
    },
    size="auto",
    output_format="png",
    response_format="url",
    watermark=True,
)

for item in response.data:
    print(item)
    if item.text_recognition is not None:
        print(item.text_recognition.model_dump_json(indent=2))
```

**Tab: Java**

```Java
package com.ark.sample;

import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                .dispatcher(new Dispatcher())
                .connectionPool(new ConnectionPool(5, 1, TimeUnit.SECONDS))
                .apiKey(System.getenv("ARK_API_KEY"))
                .build();

        CreateImageGenerationRequest request = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028")
                .prompt("Decompose the elements in the image into independent layers.")
                .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-xuanzhaun2.png"))
                .layerDecomposition(true)
                .layerDecompositionOptions(LayerDecompositionOptions.builder()
                        .maxImages(15)
                        .textRecognition(true)
                        .build())
                .size("auto")
                .outputFormat(OutputFormat.PNG)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        try {
            ImageGenerationResponse response = service.generateImages(request);
            for (ImageDataItem item : response.getData()) {
                System.out.println(item);
                if (item.getTextRecognition() != null) {
                    System.out.println(item.getTextRecognition());
                }
            }
        } finally {
            service.shutdownExecutor();
        }
    }
}
```

**Tab: Go**

```Go
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"os"

	"github.com/volcengine/ark-runtime-go/arkruntime"
	model "github.com/volcengine/ark-runtime-go/arkruntime/model/images"
)

func main() {
	client := arkruntime.NewClientWithApiKey(
		os.Getenv("ARK_API_KEY"),
		arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
	)
	request := &model.CreateImageGenerationRequest{
		Model:              "dola-seedream-5-5-261028",
		Prompt:             model.NewOptString("Decompose the elements in the image into independent layers."),
		Image:              model.NewOptCreateImageGenerationRequestImage(model.NewStringCreateImageGenerationRequestImage("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-xuanzhaun2.png")),
		LayerDecomposition: model.NewOptBool(true),
		LayerDecompositionOptions: model.NewOptLayerDecompositionOptions(model.LayerDecompositionOptions{
			MaxImages:       model.NewOptInt32(15),
			TextRecognition: model.NewOptBool(true),
		}),
		Size:           model.NewOptString("auto"),
		OutputFormat:   model.NewOptOutputFormat(model.OutputFormatPNG),
		ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
		Watermark:      model.NewOptBool(true),
	}
	response, err := client.GenerateImages(context.Background(), request)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	for _, item := range response.Data {
		fmt.Printf("%+v\n", item)
		if ocr, ok := item.TextRecognition.Get(); ok {
			content, err := json.MarshalIndent(ocr, "", "  ")
			if err != nil {
				fmt.Fprintln(os.Stderr, err)
				os.Exit(1)
			}
			fmt.Println(string(content))
		}
	}
}
```

**Tab: OpenAI**

```Python
import json
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Decompose the elements in the image into independent layers.",
    size="auto",
    output_format="png",
    response_format="url",
    extra_body={
        "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/ocr-xuanzhaun2.png",
        "layer_decomposition": True,
        "layer_decomposition_options": {
            "max_images": 15,
            "text_recognition": True,
        },
        "watermark": True,
    },
)

for item in response.data:
    print(item)
    ocr = (item.model_extra or {}).get("text_recognition")
    if ocr is not None:
        print(json.dumps(ocr, ensure_ascii=False, indent=2))
```

### OCR response fields

The model provides OCR results for the current text layer through `data[].text_recognition`. A text layer contains one or more text lines (`lines[]`), and each line can contain one or more text segments (`runs[]`) grouped by style. The line object does not return a separate `text` field. Concatenate each `runs[].text` in order to obtain the line text.

The layer's `data[].bounding_box` locates the layer image, while `data[].text_recognition.lines[].bounding_box` locates a text line. Choose the information that matches your use case:

| Use case | Main fields | Usage |
| --- | --- | --- |
| Read the complete text | `text_recognition.text` | The complete plain text of the current text layer, with lines separated by `\n`. |
| Locate and bound the text area | `lines[].bounding_box` | The text-line bounding box (axis-aligned), used to locate the text's coverage in the base image. |
| Determine text layout position and orientation | `lines[].bounding_box`, `lines[].unrotated_bounding_box`, `lines[].rotation_angle` | When the text is parallel to the base image's horizontal axis, use the text-line bounding box as a position and size reference. When the text is rotated relative to that axis, combine the unrotated text-line bounding box and text-line rotation angle to determine position, size, and orientation. |
| Set text content and styles | `runs[].text`, `runs[].style` | Organize text content by segment and provide the similar font, font size for text reconstruction, additional letter spacing, text color, and styles such as bold. |

**View the field hierarchy and descriptions**

For complete field definitions, coordinate rules, and response structures, see [Image generation](https://ai.byteplus.com/docs/image-generation-api).

| Response hierarchy | Field | Meaning |
| --- | --- | --- |
| ![Rich-text OCR field hierarchy: text lines contain an axis-aligned bounding box, an unrotated bounding box, a rotation angle, and text runs; run styles contain a similar font, font size for text reconstruction, additional letter spacing, text color, and boolean style fields](https://arkdocs-en.tos-ap-southeast-1.volces.com/flowcharts/image-generation/seedream-5-5-ocr-field-hierarchy-v1.svg) | `text_recognition` | Rich-text OCR results for the current text layer. |
| ^^ | `text_recognition.text` | The complete plain text of the current layer, ordered from top to bottom and left to right, with lines separated by `\n`. |
| ^^ | `text_recognition.lines[]` | An ordered list of text lines. Each element corresponds to one text line and contains its position and text segments grouped by style. |
| ^^ | `lines[].bounding_box` | The text-line bounding box (axis-aligned), used to locate the line's coverage in the base image. Contains absolute coordinates `absolute` and normalized coordinates `normalized`. |
| ^^ | `lines[].bounding_box.absolute` | Absolute pixel coordinates of the text-line bounding box (axis-aligned) in the returned base-image coordinate system, in `[left, top, right, bottom]` format. The top-left coordinate of the returned base image is `(0, 0)`. |
| ^^ | `lines[].bounding_box.normalized` | Normalized integer coordinates of the text-line bounding box (axis-aligned), converted to `[0, 1000]` using the returned base image's width and height, in `[left, top, right, bottom]` format. |
| ^^ | `lines[].unrotated_bounding_box` | The unrotated text-line bounding box, with the same coordinate structure as `lines[].bounding_box`. Use it as a reference for position, size, and rotation center when reconstructing text. |
| ^^ | `lines[].rotation_angle` | The text-line rotation angle. Clockwise rotation is positive, and counterclockwise rotation is negative. |
| ^^ | `lines[].runs[]` | A list of text segments grouped by style within the current text line. Each segment has consistent styling. A line with consistent styling contains only one segment; changes in font, color, bold, or other styles produce multiple segments. |
| ^^ | `runs[].text` | The content of the current text segment, excluding line breaks. |
| ^^ | `runs[].style` | The approximate visual style and text-reconstruction parameters of the current text segment, containing the following 10 fields. This information is identified automatically by the model and may differ from the exact attributes in the original text layer. |
| ^^ | `style.similar_font_family` | The name of the most similar font matched by the model based on the text's appearance. An exact match to the original font is not guaranteed. Returns `unknown` when the font cannot be recognized or confidence is insufficient. |
| ^^ | `style.font_size` | The font size for reconstructing the current text segment, in returned base-image pixels (px). This field is not returned when the model cannot estimate the font size. |
| ^^ | `style.letter_spacing` | The additional letter spacing of the current text segment, in returned base-image pixels (px). `0` means no extra spacing is added. This field is not returned when the model cannot estimate the additional letter spacing. |
| ^^ | `style.foreground_color` | The color of the current text segment, in uppercase hexadecimal `#RRGGBB` format without an alpha (transparency) channel. |
| ^^ | `style.bold` | Whether the model identifies the current text segment as using bold styling. |
| ^^ | `style.italic` | Whether the model identifies the current text segment as using italic styling. Returns `true` only when the glyph itself slants to the right; rotation of the entire layer or slant caused by perspective is not considered italic. |
| ^^ | `style.underline` | Whether the model identifies the current text segment as having a text underline. Separate divider lines, table lines, and decorative horizontal lines are not considered underlines. |
| ^^ | `style.strikethrough` | Whether the model identifies the current text segment as having strikethrough styling. |
| ^^ | `style.shadow` | Whether the model identifies the current text segment as having a distinct drop shadow, shadow, or glow offset. Ordinary antialiasing transitions along text edges are not considered shadows. |
| ^^ | `style.translucent` | Whether the text ink itself is visibly translucent, allowing the background texture or color beneath it to show through. Solid light-colored text, such as light gray or light blue, is not considered translucent. |

<span id="ocr-text-positioning"></span>
### Reconstruct text layers using OCR results

Text reconstruction means using OCR information in an application or design tool to lay out the text in a text layer as editable text. Text-line geometry and run styles together determine the text's position, orientation, and appearance, allowing the application to render a text effect similar to the original image.

> **Note**
>
> Absolute coordinates, bounding box dimensions, font sizes for text reconstruction, and additional letter spacing for all text lines use the returned base image as a common scale, regardless of an individual layer's dimensions.

**Reconstruct text-layer position and orientation**

In an application or design tool, use the appropriate geometry to reconstruct text according to its orientation relative to the returned base image's horizontal axis:

- **When text is parallel to the base image's horizontal axis**: Use `bounding_box` directly as the text line's position and size reference.
- **When text is rotated relative to the base image's horizontal axis**: Combine `unrotated_bounding_box` and `rotation_angle`. Use the unrotated bounding box as the position and size reference, and rotate the entire line by the rotation angle about the box's center.

The diagram below uses the actual OCR results for `SO MUCH!`, which is rotated relative to the base image's horizontal axis, to illustrate the differences between the three geometry parameters and how to use them:

![SO MUCH! text-line geometry: bounding_box marks text coverage; the tilted solid box shows the unrotated bounding box after rotation; unrotated_bounding_box provides position and size; rotation_angle is -6.5 degrees counterclockwise about the box center; coordinates are absolute pixel values](https://arkdocs-en.tos-ap-southeast-1.volces.com/flowcharts/image-generation/seedream-5-5-ocr-so-much-geometry-en-v1.svg)

- **Left panel**: The dashed box `[138, 688, 783, 883]` is the text coverage marked by `bounding_box`. The tilted solid box shows the unrotated text-line bounding box after rotation. The two boxes represent different areas.
- **Middle panel**: The solid box `[149, 719, 771, 826]` is the text line's boundary before rotation, marked by `unrotated_bounding_box`. Use it as a position and size reference when reconstructing the line.
- **Right panel**: Use the center `(460, 772.5)` of the middle panel's unrotated text-line bounding box `[149, 719, 771, 826]` as the rotation center. Rotate the entire line counterclockwise by `rotation_angle: -6.5` to approximately restore its original orientation.

  > The rotation center is the center of the unrotated text-line bounding box, calculated as `((left + right) / 2, (top + bottom) / 2)`.

> **Note**
>
> - **When reconstructing text on the original input image or a proportionally scaled base image**, scale absolute coordinates and bounding box dimensions according to the target image's size relative to the returned base image. Keep the rotation angle unchanged.
> - **When the model cannot identify valid text-layout geometry**, `unrotated_bounding_box` and `rotation_angle` are not returned.

**Reconstruct text-layer styles**

To reconstruct text-layer styles, an application or design tool can concatenate each `runs[].text` in order to obtain the line text. Use each segment's `runs[].style` information to set the similar font, font size for text reconstruction, additional letter spacing, text color, and styles such as bold, italic, underline, strikethrough, shadow, and translucency.

> **Note**
>
> - When scaling the target image proportionally, scale font sizes for text reconstruction and additional letter spacing by the same factor as absolute coordinates and bounding box dimensions. Keep similar font names, text colors, and styles such as bold and italic unchanged.
>
> - For example, when scaling to 50% of the original size, the font size for text reconstruction in this example becomes `71.45 px`, while additional letter spacing remains `0 px`.

### Limitations

- **Recognition scope**: Only regular text layers return OCR results. For the supported font range, see [Dola-Seedream-5.5 OCR supported fonts](https://ai.byteplus.com/docs/ocr-supported-fonts). Base images, non-text layers, and non-regular text layers such as artistic lettering and handwriting do not return `text_recognition`.
- **Font recognition**: The model returns a similar font through `similar_font_family`; an exact match to the original font is not guaranteed. Returns `unknown` when the font cannot be recognized or confidence is insufficient.
- **Layout and style recognition**: Font sizes for text reconstruction, additional letter spacing, and style information are approximate recognition results and may differ from the exact attributes in the original text layer. A boolean field set to `false` means the model did not identify the corresponding style.

<span id="output-specifications"></span>
## Customize image output

Use the following parameters to control image output:

- `size`: Output image size.
- `response_format`: How generated images are returned.
- `output_format`: Image file format. For layer decomposition, this controls the base image only.
- `background`: Whether image-generation output includes an alpha channel.
- `watermark`: Whether the output image has a watermark.

### Image size

`size` has different values and defaults for image-generation and layer-decomposition scenarios.

**Image generation**

Use either resolution presets or explicit dimensions, but do not combine them.

**Method 1: Use a resolution preset (recommended)**

Describe aspect ratio, image shape, or use in `prompt`; the model determines the final dimensions.

- Default: `2K`
- Valid values: `1K`, `1.5K`, and `2K`

**Method 2: Specify pixel dimensions (`widthxheight`)**

- **Total pixel range**: [`1280x720` (921600), `2880x2880` (8294400)]
  > For images with a 16:9 aspect ratio, the maximum supported output resolution is 3840 × 2160, which conforms to the UHD-1 (4K UHD) specification.
- **Aspect ratio range**: [1/16, 16]

> **Note: Pixel dimensions**
>
> When you use Method 2, both the total-pixel and aspect-ratio ranges apply. The total-pixel limit applies to the product of width and height, not either dimension independently.

| Method 1 | Method 2 |
| --- | --- |
| ```json | ```json | \
| { | { | \
|   "prompt": "Generate a 16:9 image", |   "prompt": "Generate an image", | \
|   "size": "2K" |   "size": "2880x1440" | \
| } | } | \
| ``` | ``` |

**Layer decomposition**

Only resolution presets are supported. The output-image resolution follows these rules:

- **Base image**: Uses the resolution specified by `size` and retains the aspect ratio of the source image being decomposed.
- **Each layer**: Uses a resolution close to the value specified by `size` and retains its aspect ratio in the source image.

- Default: `auto`
- Valid values: `1K`, `1.5K`, `2K`, and `auto`

See [Image generation API](https://ai.byteplus.com/docs/image-generation-api) for dimension mapping and `auto` adaptation.

### Response format

Set `response_format` to choose how generated images are returned:

- `url` (default): Returns an image download URL. The URL is valid for 24 hours after generation.
- `b64_json`: Returns Base64-encoded image data in the response `b64_json` field.

### Output format

Set `output_format` to choose the output image file format:

- `png` (default)
- `jpeg`

> **Note**
>
> - In layer decomposition, `output_format` controls only the base image; layers are always output as PNG.
> - When `output_format` is `jpeg`, `background` cannot be `transparent`.

### Background type

Set `background` to control whether generated images include an alpha channel:

- `auto` (default): The model determines the background from the prompt and `output_format`. JPEG output has no alpha channel.
- `transparent`: Returns an RGBA image with an alpha channel.
- `opaque`: Returns an RGB image without an alpha channel.

> **Note**
>
> - `background` applies only to image generation. Layer decomposition automatically returns transparent PNG images, and passing this parameter causes an error.
> - When `background` is `transparent`, `output_format` must be `png`; setting it to `jpeg` causes an error.

### Watermark

Set `watermark` to control output watermarks. The default is `true`.

- `false`: Do not add a watermark.
- `true`: Add an "AI generated" watermark in the lower-right corner.

<span id="usage-limits"></span>
## Usage limits

**Upgrade the SDK**

Use the latest SDK version so model capabilities work correctly. See [Install and upgrade SDK](https://ai.byteplus.com/docs/install-and-upgrade-sdk).

**Image input**

For both scenarios, pass images in either of the following forms:

- **Image URL**: Ensure that the image URL is accessible.

  Example: `https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream-5-5-transparent-input.png`

- **Base64 encoding**: Use the format `data:image/<IMAGE_FORMAT>;base64,<BASE64_ENCODING>`. Replace `<IMAGE_FORMAT>` with a lowercase image format, for example `data:image/png;base64,<BASE64_IMAGE>`.

| Constraint | Image generation | Layer decomposition |
| --- | --- | --- |
| Image formats | jpeg, png, webp, bmp, tiff, gif, heic, heif | png, jpeg |
| Total pixels (width x height) | [196, `6000x6000` (36,000,000)] | [`512x512` (262,144), `6000x6000` (36,000,000)] |
| Width and height | Greater than 14 px | — |
| Aspect ratio | [1/16, 16] | [1/16, 16] |
| File size | Up to 30 MB | Up to 30 MB |
| Image count | Up to 10 reference images | One image only |

> **Note**
>
> The total-pixel limit applies to the product of a single image's width and height, not either dimension independently.

**Retention**

Image URLs are retained for 24 hours and then removed automatically. Save generated images promptly.

**Rate limits**

- IPM rate limit: The maximum number of images generated per minute for the same model and model version in an account. Requests exceeding the limit fail.
  - For layer decomposition, each request pre-deducts IPM based on `max_images`. After all images are generated, excess quota is returned based on the actual output count.
- Limits vary by model. See [Image generation capabilities](https://ai.byteplus.com/docs/model-list#image-generation).
