# Image generation

> The complete documentation index is available at [llms.txt](https://ai.byteplus.com/ark/llms.txt). Append `.md` to any documentation page URL to get its Markdown version.

`POST https://ark.ap-southeast.bytepluses.com/api/v3/images/generations`

This document describes the API for invoking image generation models, including input and output parameters, value ranges, and notes, for reference when using the API.

> **Note: Rate limit adjustment**
>
> All times below are in UTC+8.
>
> * **Accounts with Seedream-5.5 enabled at or after 21:00 on November 30, 2026** have a default rate limit of 50 IPM.
> * **Accounts with Seedream-5.5 enabled before that time** retain their existing rate limit through December 4, 2026 (inclusive). Starting December 5, 2026, the rate limit is adjusted to 50 IPM.

**Image generation capabilities by model**

* **Seedream-5.5<sup>==new==</sup>**
    * Layer decomposition: Supports decomposing a single image into one base image and multiple output layers, with up to 99 layers. You can control the maximum total number of output images.
    * Rich-text OCR: During layer decomposition, supports recognizing and returning text content and style information for regular text, including font, color, bold, italic, underline, strikethrough, shadow, and translucency.
    * Native RGBA images: Supports directly generating RGBA images with alpha channels from text or reference images.
    * Single image generation: Configuring `sequential_image_generation` is not supported.
        * Generate a single image from <u>**multiple reference images (2-10)** </u><u>+ text prompt</u>.
        * Generate a single image from <u>a single reference image + text prompt</u>.
        * Generate a single image from <u>text prompt</u>.
    * Sequential image generation, web search, and streaming output are not currently supported.
* **Seedream-5.0-pro**, **Seedream-5.0-flash**
    * Layer decomposition: Supports decomposing a single image into one base image and multiple output layers, with up to 16 layers.
    * Interactive editing: Supports specifying edit locations in multiple ways, such as coordinates, selection boxes, and arrows, for precise image editing.
    * Single image generation: `sequential_image_generation` is not supported.
        * Generate a single image from <u>**multiple reference images (2-10)** </u><u>+ text prompt</u>.
        * Generate a single image from <u>a single reference image + text prompt</u>.
        * Generate a single image from <u>text prompt</u>.
    * Sequential image generation, web search, and streaming output are not currently supported.
* **Seedream-5.0-lite**, **Seedream-4.5 / 4.0**
    * Generate multiple images in sequence - i.e., a batch of related images generated based on your input; set `sequential_image_generation` to `auto`
        * Generate a batch of related images based on your input of **<u>multiple reference images (2-14) +</u>**<u> text prompt</u> (the total number of input and output images ≤ 15).
        * Generate a batch of related images (up to 14) from a <u>single reference image + text prompt</u>.
        * Generate a batch of related images (up to 15) from a text <u>prompt</u>.
    * Generate a single image (set `sequential_image_generation` to `disabled`).
        * Generate a single image from <u>**multiple reference images (2-14)** </u><u>+ text prompt</u>.
        * Generate a single image from <u>a single reference image + text prompt</u>.
        * Generate a single image from <u>text prompt</u>.

## Authentication

This API supports the following authentication method(s). For details, see [Base URL and authentication](https://ai.byteplus.com/docs/base-url-and-authentication).

* API Key authentication. Go to the [API Key Management](https://ai.byteplus.com/ark/region:ap-southeast-1/apiKey) page. Obtain a long-lived API key.

---

<span id="request-parameters"></span>
## Request parameters

### Body parameters

**model** `string` `Required` | Model ID

The ID of the model to call. Activate the model on the [Model activation](https://ai.byteplus.com/ark/region:ap-southeast-1/openManagement?LLM=%7B%7D&OpenTokenDrawer=false) page, and then find its [Model ID](https://ai.byteplus.com/docs/model-list#image-generation).

You can also call the model by using an Endpoint ID to access advanced capabilities such as rate limits, payment options, runtime status, monitoring, and security. For details, see [Get an Endpoint ID](https://ai.byteplus.com/docs/online-inference-standard).

**prompt** `string` | Prompt

The text prompt used to generate an image or specify the intended layer decomposition.

> **Note**
>
> * **Prompt language support**: All models support Chinese and English prompts.
>   * `Seedream-5.5`, `Seedream-5.0-pro`, and `Seedream-5.0-flash` also support Russian, Arabic, Filipino, Thai, Turkish, Korean, Malay, Spanish, Portuguese, Indonesian, French, German, Vietnamese, and Japanese.
> * **Prompt length recommendation**: Use no more than 300 Chinese characters or 600 English words. Excessively long prompts may scatter information, causing the model to overlook details and focus only on major elements, which can result in missing details in the generated image.

**Image generation scenario `Required`**

Describes the content to generate. The model generates the corresponding image based on the prompt. Prompt guide: [Seedream-4.0-5.0 prompt guide](https://ai.byteplus.com/docs/seedream-4-0-5-0-prompt-guide).

**Layer decomposition scenario `Optional`**

Specifies the intended layer decomposition. The model identifies and decomposes specified elements based on the prompt intent.
If you do not pass a prompt, the model automatically identifies all major elements in the image and decomposes them into separate layers.

**image** `string / string[]` | Reference image

Provide the image as a Base64 string or an accessible URL.
* Image URL: Ensure that the image URL is accessible.
* Base64 encoding: The format must be `data:image/<IMAGE_FORMAT>;base64,<BASE64_ENCODING>`. Replace `<IMAGE_FORMAT>` with a lowercase image format, for example `data:image/png;base64,<BASE64_IMAGE>`.

**Image generation scenario `Optional`**

Seedream-5.5, Seedream-5.0-pro, and Seedream-5.0-flash support up to 10 reference images. Seedream-5.0-lite, 4.5, and 4.0 support up to 14 reference images.

**Single-image input requirements**:

* Image format: jpeg, png, webp, bmp, tiff, gif, heic, or heif
* Aspect ratio (width / height): [1/16, 16]
* Width and height (px): > 14
* Size: Up to 30 MB
* Total pixels: [196, `6000×6000` (36,000,000)]. The total pixel limit applies to the product of the single image's width and height, rather than to either dimension individually.

**Layer decomposition scenario `Required`**

When layer decomposition mode is enabled for Seedream-5.5, Seedream-5.0-pro, or Seedream-5.0-flash (`layer_decomposition` is `true`), `image` is required. Only one image is supported. Passing multiple images causes an error.

**Single-image input requirements**:

* Image format: png or jpeg
* Aspect ratio: [1/16, 16]
* Size: Up to 30 MB
* Total pixels (width × height): [`512×512` (262,144), `6000×6000` (36,000,000)]. The total pixel limit applies to the product of the single image's width and height, rather than to either dimension individually.

**layer_decomposition<sup>==new==</sup>** `boolean` `Default false` | Layer decomposition

Controls whether to enable layer decomposition.

Layer decomposition automatically decomposes subjects, backgrounds, text, and other content in a single image into one base image and multiple independently editable layers. Each layer is a PNG image with an alpha channel.

* `true`: Layer decomposition mode. The model decomposes the input image into one base image and multiple layers.
* `false`: Image generation mode. Layer decomposition is not performed.

> **Note: Layer decomposition mode usage notes**
>
> * Only one image to be decomposed is supported. Passing multiple images causes an error.
> * If any layer fails to generate, the entire request fails. Partial success is not supported.
> * If the prompt requests more layers than the upper limit, some layer information may be lost.
> * The `data` response object returns the position and content information of each output layer, including the layer order (`z_index`), bounding box information (`bounding_box`), name (`name`), and description (`description`).

**Supported models**:

* **Seedream-5.5**: Up to one base image and 99 layers; supports setting the maximum output image count (including the base image) and recognizing rich-text OCR for regular text.
* **Seedream-5.0-pro**: Up to one base image and 16 layers.
* **Seedream-5.0-flash**: Up to one base image and 16 layers.

**layer_decomposition_options<sup>==new==</sup>** `object` | Layer decomposition configuration

Configuration for the layer decomposition feature. Takes effect only when `layer_decomposition` is `true`.

**Supported models**:

* `Seedream-5.5`

**max_images<sup>==new==</sup>** `integer` `Default 30` | Maximum output image count

`layer_decomposition_options.max_images`

Sets the maximum total number of images generated by this request, including the base image and layers.

**Range**: `[2, 100]`

> **Note**
>
> * Each request pre-deducts IPM based on `max_images`. If fewer images are actually generated, the excess quota is returned.
> * When the prompt does not specify how to decompose the image or is unclear, the model plans the decomposition based on `max_images` and the complexity of the input image. A larger `max_images` value generally produces a more fine-grained decomposition.

**text_recognition<sup>==new==</sup>** `boolean` `Default false` | Rich-text OCR return switch

`layer_decomposition_options.text_recognition`

Controls whether to additionally return rich-text OCR results for regular text layers. It supports recognizing text content and text styles, including bold, italic, underline, strikethrough, shadow, and translucency.

* `true`: Returns rich-text OCR results through `data[].text_recognition`.
* `false`: Does not return rich-text OCR results.

> **Note**
>
> * For the supported font range, see [Dola-Seedream-5.5 OCR supported fonts](https://ai.byteplus.com/docs/ocr-supported-fonts).
> * OCR results are not returned for non-text layers or for irregular text layers such as artistic text and handwriting.

**size** `string` | Image dimensions

Specifies the dimensions of the generated image. The configuration methods, supported resolutions, default values, total pixel ranges, and aspect ratio ranges vary by model and scenario. Expand the corresponding section below for details.

**Seedream-5.5 (image generation)**

Choose one of the following methods; do not combine them:

* Method 1 (recommended): Specify a resolution tier and describe the image aspect ratio, shape, or intended use in the prompt. The model determines the final image size.
    * Default: `2K`
    * Values: `1K`, `1.5K`, `2K`
* Method 2: Specify width and height in pixels (`widthxheight`).
    * **Total pixel range**: [`1280x720` (921,600), `2880x2880` (8,294,400)]
        > For images with a 16:9 aspect ratio, the maximum supported output resolution is 3840 × 2160, which conforms to the UHD-1 (4K UHD) specification.
    * **Aspect ratio range**: [1/16, 16]

> **Note**
>
> * For method 2, both the total-pixel and aspect-ratio ranges must be met. Total pixels are the product of a single image's width and height, not limits on either dimension separately.
>
> * **Valid example**: `2880x1440`. It has 4,147,200 pixels, within [921,600, 8,294,400], and an aspect ratio of 2, within [1/16, 16].
> * **Invalid example**: `512x512`. It has 262,144 pixels, below the minimum of 921,600.

For method 1, common reference values mapped by the model are:

| Resolution | Aspect ratio | Dimensions |
| --- | --- | --- |
| 1K | 1:1 | 1024x1024 |
|^^| 4:3 | 1152x864 |
|^^| 3:4 | 864x1152 |
|^^| 16:9 | 1424x800 |
|^^| 9:16 | 800x1424 |
|^^| 3:2 | 1248x832 |
|^^| 2:3 | 832x1248 |
|^^| 21:9 | 1568x672 |
| 1.5K | 1:1 | 1536x1536 |
|^^| 4:3 | 1792x1344 |
|^^| 3:4 | 1344x1792 |
|^^| 16:9 | 2048x1152 |
|^^| 9:16 | 1152x2048 |
|^^| 3:2 | 1872x1248 |
|^^| 2:3 | 1248x1872 |
|^^| 21:9 | 2352x1008 |
| 2K | 1:1 | 2048x2048 |
|^^| 4:3 | 2368x1776 |
|^^| 3:4 | 1776x2368 |
|^^| 16:9 | 2816x1584 |
|^^| 9:16 | 1584x2816 |
|^^| 3:2 | 2496x1664 |
|^^| 2:3 | 1664x2496 |
|^^| 21:9 | 3136x1344 |

**Seedream-5.5 (layer decomposition)**

Only the resolution tier can be specified. The resolution rules for output images are as follows:

* **Base image**: The resolution of the output base image is the same as the resolution specified by `size`; the aspect ratio of the base image is the same as that of the original image.
* **Each layer**: The resolution of the output layer is close to the resolution specified by `size`; each layer preserves its aspect ratio in the original image.

Default and available values of `size`:

* Default: `auto`
* Values: `1K`, `1.5K`, `2K`, `auto` (adjusts output based on the input image's dimensions and aspect ratio)

> **Note: auto adaptation rules**
>
> In auto mode, the model uses the original size of the base image and each layer:
>
> * For sizes between [`1280x720` (921,600), `2048x2048x1.1025` (4,624,220)], it outputs the original size and preserves the original aspect ratio.
> * For sizes below 1K, it outputs at 1K and preserves the original aspect ratio.
> * For sizes above 2K, it outputs at 2K and preserves the original aspect ratio.

Common width and height pixel values mapped by the model (not limited to the standard values below):

| Resolution | Aspect ratio | Dimensions |
| --- | --- | --- |
| 1K | 1:1 | 1024x1024 |
|^^| 4:3 | 1152x864 |
|^^| 3:4 | 864x1152 |
|^^| 16:9 | 1424x800 |
|^^| 9:16 | 800x1424 |
|^^| 3:2 | 1248x832 |
|^^| 2:3 | 832x1248 |
|^^| 21:9 | 1568x672 |
| 1.5K | 1:1 | 1536x1536 |
|^^| 4:3 | 1792x1344 |
|^^| 3:4 | 1344x1792 |
|^^| 16:9 | 2048x1152 |
|^^| 9:16 | 1152x2048 |
|^^| 3:2 | 1872x1248 |
|^^| 2:3 | 1248x1872 |
|^^| 21:9 | 2352x1008 |
| 2K | 1:1 | 2048x2048 |
|^^| 4:3 | 2368x1776 |
|^^| 3:4 | 1776x2368 |
|^^| 16:9 | 2816x1584 |
|^^| 9:16 | 1584x2816 |
|^^| 3:2 | 2496x1664 |
|^^| 2:3 | 1664x2496 |
|^^| 21:9 | 3136x1344 |

**Seedream-5.0-pro / Seedream-5.0-flash (image generation scenario)**

Two methods are available, but they cannot be used at the same time.

* Method 1: Specify the resolution level of the generated image, and describe its aspect ratio, shape, or purpose in the prompt using natural language. The model determines the final image size.
    * Default: `2K`
    * Available values: `1K`, `1.5K`, `2K`

* Method 2: Specify the width and height of the generated image in pixels (`widthxheight`):
    * Total pixels range: [`1280x720`(921,600), `2048x2048x1.1025`(4,624,220)]
    * Aspect ratio range: [1/16, 16]

> **Note**
>
> When using method 2, both the total pixel range and the aspect ratio range must be satisfied. The total pixel limit applies to the **product of the single image’s width and height**, rather than to either dimension individually.
> * **Valid example**: `2048x1024`
> Total pixel count: 2048x1024=2,097,152, which is within the acceptable range of [921,600, 4,624,220]. Aspect ratio: 2048/1024=2, which is within the acceptable range of [1/16, 16].
> * **Invalid example**: `512x512`
> Total pixel count: 512x512=262,144, which does not meet the minimum requirement of 921,600.

When using method 1 and describing a specific aspect ratio in the prompt, refer to the table below for width and height pixel values of the generated image:

| Resolution | Aspect ratio | Width and Height Pixel Values |
| --- | --- | --- |
| 1K | 1:1 | 1024x1024 |
| ^^ | 4:3 | 1152x864 |
| ^^ | 3:4 | 864x1152 |
| ^^ | 16:9 | 1424x800 |
| ^^ | 9:16 | 800x1424 |
| ^^ | 3:2 | 1248x832 |
| ^^ | 2:3 | 832x1248 |
| ^^ | 21:9 | 1568x672 |
| 1.5K | 1:1 | 1536x1536 |
| ^^ | 4:3 | 1792x1344 |
| ^^ | 3:4 | 1344x1792 |
| ^^ | 16:9 | 2048x1152 |
| ^^ | 9:16 | 1152x2048 |
| ^^ | 3:2 | 1872x1248 |
| ^^ | 2:3 | 1248x1872 |
| ^^ | 21:9 | 2352x1008 |
| 2K | 1:1 | 2048x2048 |
| ^^ | 4:3 | 2368x1776 |
| ^^ | 3:4 | 1776x2368 |
| ^^ | 16:9 | 2816x1584 |
| ^^ | 9:16 | 1584x2816 |
| ^^ | 3:2 | 2496x1664 |
| ^^ | 2:3 | 1664x2496 |
| ^^ | 21:9 | 3136x1344 |

**Seedream-5.0-pro / Seedream-5.0-flash (layer decomposition scenario)**

Only resolution levels are supported. The output image resolution rules are as follows:

* **Base image**: The output base image resolution is consistent with the resolution specified by `size`. The output base image keeps the same aspect ratio as the original image to be decomposed.
* **Layers**: Each output layer has a resolution close to the resolution specified by `size`. Each output layer keeps the same aspect ratio as its corresponding region in the original image.

Default value and supported values of `size`:

* Default: `auto`
* Supported values: `1K`, `1.5K`, `2K`, and `auto`. auto generates output based on the input image dimensions and aspect ratio.

> **Note: auto adaptation rules**
>
> In auto mode, the model outputs the base image and each layer based on their original dimensions in the input image:
>
> * If the original dimensions of the base image and each layer are between [`1280x720` (921,600) and `2048x2048x1.1025` (4,624,220)], each is output at its original dimensions and keeps its own aspect ratio in the input image.
> * If the original dimensions of the base image or a layer are smaller than 1K, that image is output at 1K and keeps its own aspect ratio in the input image.
> * If the original dimensions of the base image or a layer are larger than 2K, that image is output at 2K and keeps its own aspect ratio in the input image.

The following table lists common reference mappings for the actual width and height. The mappings are not limited to these standard values.

| Resolution | Aspect ratio | Width and height pixel values |
| --- | --- | --- |
| 1K | 1:1 | 1024x1024 |
| ^^ | 4:3 | 1152x864 |
| ^^ | 3:4 | 864x1152 |
| ^^ | 16:9 | 1424x800 |
| ^^ | 9:16 | 800x1424 |
| ^^ | 3:2 | 1248x832 |
| ^^ | 2:3 | 832x1248 |
| ^^ | 21:9 | 1568x672 |
| 1.5K | 1:1 | 1536x1536 |
| ^^ | 4:3 | 1792x1344 |
| ^^ | 3:4 | 1344x1792 |
| ^^ | 16:9 | 2048x1152 |
| ^^ | 9:16 | 1152x2048 |
| ^^ | 3:2 | 1872x1248 |
| ^^ | 2:3 | 1248x1872 |
| ^^ | 21:9 | 2352x1008 |
| 2K | 1:1 | 2048x2048 |
| ^^ | 4:3 | 2368x1776 |
| ^^ | 3:4 | 1776x2368 |
| ^^ | 16:9 | 2816x1584 |
| ^^ | 9:16 | 1584x2816 |
| ^^ | 3:2 | 2496x1664 |
| ^^ | 2:3 | 1664x2496 |
| ^^ | 21:9 | 3136x1344 |

**Seedream-5.0-lite**

Specify the output image dimensions. Two methods are available, but they cannot be used at the same time.

* Method 1: Specify the resolution of the generated image, and describe its aspect ratio, shape, or purpose in the prompt using natural language. You let the model determine the width and height.
    * Optional values: `2K`, `3K`, `4K`

* Method 2: Specify the width and height of the generated image in pixels:
    * Default value: `2048x2048`
    * Total pixels range: [`2560x1440`(3,686,400), `4096x4096`(16,777,216)]
    * Aspect ratio range: [1/16, 16]

> **Note**
>
> When using method 2, both the total pixel range and the aspect ratio range must be satisfied simultaneously. The total pixel limit applies to the **product of the single image’s width and height**, rather than to either dimension individually.
> * **Valid example**: `3750x1250`
> Total pixel count: 3750x1250=4,687,500, which is within the acceptable range of [3686400, 16777216]. Aspect ratio: 3750/1250=3, which is within the acceptable range of [1/16, 16].
> * **Invalid example**: `1500x1500`
> Total pixel count: 1500x1500 = 2,250,000, which does not meet the minimum requirement of 3,686,400. Aspect ratio: 1500/1500 = 1, which meets the range of [1/16, 16]. But it's invalid as it only meets one of the two requirements.

When using method 1 and describing a specific aspect ratio in the prompt, refer to the table below for width and height pixel values of the generated image:

| Resolution | Aspect ratio | Width and Height Pixel Values |
| --- | --- | --- |
| 2K | 1:1 | 2048x2048 |
| ^^ | 4:3 | 2304x1728 |
| ^^ | 3:4 | 1728x2304 |
| ^^ | 16:9 | 2848x1600 |
| ^^ | 9:16 | 1600x2848 |
| ^^ | 3:2 | 2496x1664 |
| ^^ | 2:3 | 1664x2496 |
| ^^ | 21:9 | 3136x1344 |
| 3K | 1:1 | 3072x3072 |
| ^^ | 4:3 | 3456x2592 |
| ^^ | 3:4 | 2592x3456 |
| ^^ | 16:9 | 4096x2304 |
| ^^ | 9:16 | 2304x4096 |
| ^^ | 3:2 | 3744x2496 |
| ^^ | 2:3 | 2496x3744 |
| ^^ | 21:9 | 4704x2016 |
| 4K | 1:1 | 4096x4096 |
| ^^ | 4:3 | 4704x3520 |
| ^^ | 3:4 | 3520x4704 |
| ^^ | 16:9 | 5504x3040 |
| ^^ | 9:16 | 3040x5504 |
| ^^ | 3:2 | 4992x3328 |
| ^^ | 2:3 | 3328x4992 |
| ^^ | 21:9 | 6240x2656 |

**Seedream-4.5**

Specify the output image dimensions. Two methods are available, but they cannot be used at the same time.

* Method 1: Specify the resolution of the generated image, and describe its aspect ratio, shape, or purpose in the prompt using natural language. You let the model determine the width and height.
    * Optional values: `2K`, `4K`

* Method 2: Specify the width and height of the generated image in pixels:
    * Default value: `2048x2048`
    * Total pixels range: [`2560x1440`, `4096x4096`]
    * Aspect ratio range: [1/16, 16]

> **Note**
>
> When using Method 2, both the total pixel range and the aspect ratio range must be satisfied simultaneously. The total pixel limit applies to the **product of the single image’s width and height**, rather than to either dimension individually.
> * **Valid example**: `3750x1250`
> Total pixel count: 3750x1250=4,687,500, which is within the acceptable range of [3,686,400, 16,777,216]. Aspect ratio: 3750/1250=3, which is within the acceptable range of [1/16, 16].
> * **Invalid example**: `1500x1500`
> Total pixel count: 1500x1500 = 2,250,000, which does not meet the minimum requirement of 3,686,400. Aspect ratio: 1500/1500 = 1, which meets the range of [1/16, 16]. But it's invalid as it only meets one of the two requirements.

When using method 1 and describing a specific aspect ratio in the prompt, refer to the table below for width and height pixel values of the generated image:

| Resolution | Aspect ratio | Width and Height Pixel Values |
| --- | --- | --- |
| 2K | 1:1 | 2048x2048 |
| ^^ | 4:3 | 2304x1728 |
| ^^ | 3:4 | 1728x2304 |
| ^^ | 16:9 | 2848x1600 |
| ^^ | 9:16 | 1600x2848 |
| ^^ | 3:2 | 2496x1664 |
| ^^ | 2:3 | 1664x2496 |
| ^^ | 21:9 | 3136x1344 |
| 4K | 1:1 | 4096x4096 |
| ^^ | 4:3 | 4704x3520 |
| ^^ | 3:4 | 3520x4704 |
| ^^ | 16:9 | 5504x3040 |
| ^^ | 9:16 | 3040x5504 |
| ^^ | 3:2 | 4992x3328 |
| ^^ | 2:3 | 3328x4992 |
| ^^ | 21:9 | 6240x2656 |

**Seedream-4.0**

Specify the output image dimensions. Two methods are available, but they cannot be used at the same time.

* Method 1: Specify the resolution of the generated image, and describe its aspect ratio, shape, or purpose in the prompt using natural language. You let the model determine the width and height.
    * Optional values: `1K`, `2K`, `4K`

* Method 2: Specify the width and height of the generated image in pixels:
    * Default value: `2048x2048`
    * Total pixels range: [`1280x720`, `4096x4096`]
    * Aspect ratio range: [1/16, 16]

> **Note**
>
> When using method 2, both the total pixel range and the aspect ratio range must be satisfied simultaneously. The total pixel limit applies to the **product of the single image’s width and height**, rather than to either dimension individually.
> * **Valid example**: `1600x600`
> Total pixel count: 1600x600 = 960,000, which is within the acceptable range of [921,600, 16,777,216]. Aspect ratio: 1600/600 = 8/3, which is within the acceptable range of [1/16, 16].
> * **Invalid example**: `800x800`
> Total pixel count: 800x800 = 640,000, which does not meet the minimum requirement of 921,600. Aspect ratio: 800/800 = 1, which meets the range of [1/16, 16]. But it's invalid as it only meets one of the two requirements.

When using method 1 and describing a specific aspect ratio in the prompt, the model maps it to the following actual width and height pixel values:

| Resolution | Aspect ratio | Width and Height Pixel Values |
| --- | --- | --- |
| 1K | 1:1 | 1024x1024 |
| ^^ | 4:3 | 1152x864 |
| ^^ | 3:4 | 864x1152 |
| ^^ | 16:9 | 1280x720 |
| ^^ | 9:16 | 720x1280 |
| ^^ | 3:2 | 1248x832 |
| ^^ | 2:3 | 832x1248 |
| ^^ | 21:9 | 1512x648 |
| 2K | 1:1 | 2048x2048 |
| ^^ | 4:3 | 2304x1728 |
| ^^ | 3:4 | 1728x2304 |
| ^^ | 16:9 | 2848x1600 |
| ^^ | 9:16 | 1600x2848 |
| ^^ | 3:2 | 2496x1664 |
| ^^ | 2:3 | 1664x2496 |
| ^^ | 21:9 | 3136x1344 |
| 4K | 1:1 | 4096x4096 |
| ^^ | 4:3 | 4704x3520 |
| ^^ | 3:4 | 3520x4704 |
| ^^ | 16:9 | 5504x3040 |
| ^^ | 9:16 | 3040x5504 |
| ^^ | 3:2 | 4992x3328 |
| ^^ | 2:3 | 3328x4992 |
| ^^ | 21:9 | 6240x2656 |

**optimize_prompt_options** `object` | Prompt optimization settings

Configuration for prompt optimization.

**mode** `string` `Default standard` | Optimization mode

`optimize_prompt_options.mode`

Sets the mode used for prompt optimization.

* `standard`: Standard mode. Produces higher-quality content but takes longer.
* `fast`: Fast mode. Produces content more quickly, with slightly lower quality than standard mode.

**Supported models**:

* **Seedream-5.5**: Default `standard`; Options `standard`
* **Seedream-5.0-pro**: Default `standard`; Options `standard`, `fast`
* **Seedream-5.0-flash**: Default `standard`; Options `standard`
* **Seedream-5.0-lite**: Default `standard`; Options `standard`
* **Seedream-4.5**: Default `standard`; Options `standard`
* **Seedream-4.0**: Default `standard`; Options `standard`, `fast`

**output_format** `string` | Image format

Specifies the file format of generated images. Valid values: `png` and `jpeg`.

> **Note**
>
> * In layer decomposition, `output_format` controls only the base image's output format. Layers are always returned in `png` format.
> * The request fails when `output_format` is `jpeg` and `background` is `transparent`.

**Supported models**:

* **Seedream-5.5**: Default `png`; Options `png`, `jpeg`
* **Seedream-5.0-pro**: Default `jpeg`; Options `png`, `jpeg`
* **Seedream-5.0-flash**: Default `jpeg`; Options `png`, `jpeg`
* **Seedream-5.0-lite**: Default `jpeg`; Options `png`, `jpeg`

**background<sup>==new==</sup>** `string` | Transparency mode

Controls whether the generated image includes an alpha (transparency) channel. Valid values:

* auto: The model determines the value based on the prompt and `output_format`. If this format is `jpeg`, the generated image has no alpha channel.
* `transparent`: Returns an image with an alpha channel (an RGBA image).
* `opaque`: Returns an image without an alpha channel (an RGB image).

> **Note: Usage notes**
>
> * This parameter is not supported for layer decomposition. Passing it causes an error.
> * When using `transparent` mode, requirements vary by model:
>
>   | Model | Seedream-5.5 | Seedream-5.0-pro / 5.0-flash |
>   | --- | --- | --- |
>   | Text-to-RGBA | Supported | Not supported |
>   | Image-to-RGBA | Supported<blockquote>Up to 10 reference images</blockquote> | Supported<blockquote>Only one reference image is supported</blockquote> |
>   | Input image requirements | Alpha channel not required | Alpha channel required |

**Supported models**:

* **Seedream-5.5**: Default `auto`; Options `auto`, `transparent`, `opaque`
* **Seedream-5.0-pro**: Default `opaque`; Options `transparent`, `opaque`
* **Seedream-5.0-flash**: Default `opaque`; Options `transparent`, `opaque`

**response_format** `string` `Default url` | Response format

Specifies how generated images are returned. Valid values:

* `url`: Returns a download URL for the image. **The URL is valid for 24 hours after the image is generated. Download the image promptly.**
* `b64_json`: Returns the image data as a Base64-encoded string in JSON.

**sequential_image_generation** `string` `Default disabled` | Sequential image generation

Controls sequential image generation, which generates a set of related images based on your input.

* `auto`: The model determines whether to return multiple images and how many images to return based on the prompt.
* `disabled`: Disables sequential image generation. The model generates only one image.

For an example, see [Sequential image generation](https://ai.byteplus.com/docs/image-generation-tutorial#ec79cfda).

**Supported models**:

* `Seedream-5.0-lite`
* `Seedream-4.5`
* `Seedream-4.0`

**sequential_image_generation_options** `object` | Sequential image generation settings

Configuration for sequential image generation. This parameter takes effect only when `sequential_image_generation` is set to `auto`.

**Supported models**:

* `Seedream-5.0-lite`
* `Seedream-4.5`
* `Seedream-4.0`

**max_images** `integer` `Default 15` | Maximum number of generated images

`sequential_image_generation_options.max_images`

Specifies the maximum number of images that can be generated for this request.

**Range**: `[1, 15]`

> **Note**
>
> * Each request pre-deducts IPM based on `max_images`. If fewer images are actually generated, the excess quota is returned.
> * The actual number of generated images is controlled by `max_images` and also depends on the number of input reference images. **Number of input reference images + number of generated images ≤ 15.**

**stream** `boolean` `Default false` | Streaming output

Controls whether to enable streaming output.

* `false`: Non-streaming mode. Returns all information after all images have been generated.
* `true`: Streaming mode. Returns each image result immediately after it is generated. This mode applies to both single-image and sequential image generation.

For an example, see [Streaming output](https://ai.byteplus.com/docs/image-generation-tutorial#e5bef0d7).

**Supported models**:

* `Seedream-5.0-lite`
* `Seedream-4.5`
* `Seedream-4.0`

**watermark** `boolean` `Default true` | Watermark

Controls whether to add a watermark to the generated image.

* `false`: Does not add a watermark.
* `true`: Adds an "AI-generated" watermark to the lower-right corner of the image.

**safety_identifier<sup>==new==</sup>** `string` | End-user identifier

A unique identifier for the end user, used to help the platform detect users in your application that may violate the ModelArk Use Policy. This identifier must be an English string that is stable and unique for each user and no longer than 64 characters.

We recommend passing a string generated by hashing the username, user ID, or email address to avoid exposing user privacy.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

## Response parameters

### Non-streaming response

**created** `integer` | Creation time

The Unix timestamp in seconds of the creation time of the request.

**model** `string` | Model ID

The model ID used for image generation (model name-version).

**data** `object[]` | Image data

Information about output images. Returned fields vary by scenario.

Image return format (`url` or `b64_json`), image size (`size`), output format (`output_format`), and background type (`background`) are common response fields.

* **Sequential image generation**: If an image fails to generate, returns error information for that image (`error`).
* **Layer decomposition**: Returns the stacking order (`z_index`), name (`name`), description (`description`), and bounding box coordinates (`bounding_box`) of each layer. Seedream-5.5 can additionally return the rich-text OCR results (`text_recognition`) for regular text layers.

**Common fields**

**url** `string` | Image URL

`data.url`

The URL of the image, returned when **response_format** is specified as `response_format` is `url`. This link will expire **within 24 hours** of generation. Be sure to save the image before expiration.

We recommend configuring [BytePlus TOS data subscription](https://docs.byteplus.com/en/docs/tos/Data_subscription) to automatically transfer model outputs to your own TOS bucket for long-term backup or further processing.

**b64_json** `string` | Image Base64 data

`data.b64_json`

The Base64 information of the image; returned when **response_format** is specified as `response_format` is `b64_json`.

**size** `string` | Image dimensions

`data.size`

The width and height of the image in pixels, in the format `<WIDTH>x<HEIGHT>`, such as `2048x2048`.

**output_format<sup>==new==</sup>** `string` | Output format

`data.output_format`

The output image format (`png` or `jpeg`).

> **Note**
>
> In layer decomposition, `output_format` controls only the base image's output format. Layers are always returned in `png` format.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**background<sup>==new==</sup>** `string` | Actual transparency type

`data.background`

The actual transparency type of the generated image, which can differ from the requested `background` value.

- `transparent`: The image contains transparent or translucent pixels.
- `opaque`: The entire image is opaque.

**Supported models**:

* `Seedream-5.5`

**Special fields (layer decomposition)**

**z_index<sup>==new==</sup>** `integer` | Layer stacking order

`data.z_index`

The stacking order index of the layer. The base image is fixed to `0`. Layers start from `1` and increment in order. A larger value indicates a higher layer.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**name<sup>==new==</sup>** `string` | Layer name

`data.name`

The name or label of the current decomposed layer. The model generates this field from the characteristics of the decomposed subject to identify the main content of the layer.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**description<sup>==new==</sup>** `string` | Layer description

`data.description`

The detailed description of the current decomposed layer. This model-generated semantic description provides richer layer characteristics than `name`, such as color, state, and material.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**bounding_box<sup>==new==</sup>** `object` | Layer bounding box

`data.bounding_box`

The bounding box of the output layer in the coordinate system of the output base image. This field is returned only for layers. The base image covers the entire canvas and does not return this field.

> **Note: Usage notes**
>
> * `bounding_box` indicates the relative position and aspect ratio of the layer in the image to be decomposed, scaled proportionally to the coordinate system of the output base image.
>   * To restore a layer to the output base image, use `absolute` coordinates first.
>   * To restore a layer to any custom canvas, use `normalized` coordinates.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**absolute** `array` | Absolute coordinates

`data.bounding_box.absolute`

The absolute pixel coordinates of the output layer bounding box in the coordinate system of the output base image, in pixels. The top-left corner of the output base image is `(0, 0)`. The format is an array of four integers: `[left, top, right, bottom]`.

* `left`: The horizontal distance from the left boundary of the layer to the left boundary of the output base image.
* `top`: The vertical distance from the top boundary of the layer to the top boundary of the output base image.
* `right`: The horizontal distance from the right boundary of the layer to the left boundary of the output base image.
* `bottom`: The vertical distance from the bottom boundary of the layer to the top boundary of the output base image.

> **Note: Coordinate example**
>
> For example, `[225, 442, 796, 1414]` indicates that the top-left corner of the layer is `(225, 442)` and the bottom-right corner is `(796, 1414)`.

> **Note**
>
> You can use `bounding_box.absolute` to restore the output layer to its bounding box area in the coordinate system of the output base image. Calculate the placement as follows:
>
> * Top-left coordinates of the layer in the output base image: `x = left`, `y = top`.
> * Width occupied by the layer in the output base image: `w = right - left`.
> * Height occupied by the layer in the output base image: `h = bottom - top`.
>
> Scale the output layer to `w × h`, and then place it at `(x, y)` on the output base image. When combining multiple layers, stack them in ascending order of `z_index`.

**normalized** `array` | Normalized coordinates

`data.bounding_box.normalized`

The normalized coordinates of the layer bounding box in the coordinate system of the output base image. These coordinates are converted from absolute coordinates based on the width and height of the output base image to discrete integers in the range `[0, 1000]`. The format is an array of four integers: `[left, top, right, bottom]`.

* `left` and `right`: The relative positions of the left and right boundaries of the layer along the width of the base image. `0` indicates the leftmost side of the base image, and `1000` indicates the rightmost side.
* `top` and `bottom`: The relative positions of the top and bottom boundaries of the layer along the height of the base image. `0` indicates the top side of the base image, and `1000` indicates the bottom side.

> **Note: Coordinate example**
>
> For example, `[220, 432, 777, 1000]` indicates that the left boundary of the layer is 22.0% of the base image width away from the left boundary, the top boundary is 43.2% of the base image height away from the top boundary, the right boundary is 77.7% of the base image width away from the left boundary, and the bottom boundary aligns with the bottom edge of the base image.

> **Note**
>
> You can use `bounding_box.normalized` to restore the output layer to the bounding box area in a target canvas. Assume that the target canvas size is `W × H`:
>
> * Top-left coordinates of the layer in the target canvas: `x = left / 1000 × W`, `y = top / 1000 × H`.
> * Width occupied by the layer in the target canvas: `w = (right - left) / 1000 × W`.
> * Height occupied by the layer in the target canvas: `h = (bottom - top) / 1000 × H`.
>
> Scale the output layer to `w × h`, and then place it at `(x, y)` on the target canvas. Normalized coordinates are integers, so rounding errors may occur after conversion.

**text_recognition<sup>==new==</sup>** `object` | Rich-text OCR result

`data.text_recognition`

Rich-text OCR results for the current regular text layer, including the complete text, text-line geometry, and the content and styles of each text segment.

Use this information to read text content and lay out or further edit the text in an application or design tool. For details, see [Reconstruct text layers using OCR results](https://ai.byteplus.com/docs/seedream-5-5#ocr-text-positioning).

> **Note: Return conditions**
>
> This field is returned only when all of the following conditions are met:
>
> * `layer_decomposition` is `true`.
> * `layer_decomposition_options.text_recognition` is `true`.
> * The model identifies the text in the current layer as **regular text**.
>
> This field is not returned for non-text layers or for irregular text layers such as artistic text and handwriting.

**Supported models**:

* `Seedream-5.5`

**text** `string` | Complete text

`data.text_recognition.text`

The complete plain text of the current text layer, ordered from top to bottom and left to right, with lines separated by `\n`.

**lines** `object[]` | Text lines

`data.text_recognition.lines`

An array of text lines in visual order from top to bottom and left to right, with each element corresponding to one text line.

> **Note**
>
> * `bounding_box` describes the line's coverage in the base image.
> * `unrotated_bounding_box` and `rotation_angle` describe the line's layout position, size, and rotation angle.
> * `runs[]` provides text segments grouped by style within the line. The line object does not return a separate `text` field. Concatenate each `runs[].text` in order to obtain the line text.

> **Note: Text-line coordinate and size conversion**
>
> * The coordinate format and conversion rules are the same as the corresponding fields in `data.bounding_box`.
>
> * Absolute bounding box coordinates (`absolute`), font size (`font_size`), and additional letter spacing (`letter_spacing`) all use the returned base image's dimensions as their reference, regardless of the pixel dimensions of an individual output layer image.
>
> * When laying out text again, scale absolute bounding box coordinates and dimensions, font size, and additional letter spacing proportionally to the target image's size relative to the returned base image. The target image can be a proportionally scaled version of the returned base image or the original input image.

**bounding_box** `object` | Text-line bounding box (axis-aligned)

`data.text_recognition.lines.bounding_box`

The axis-aligned bounding box of the current text line in the returned base image, used to locate the line's coverage.

Each edge is parallel to a coordinate axis of the base image. When the text line is tilted, the bounding box covers the rotated text.

**absolute** `array` | Absolute coordinates

`data.text_recognition.lines.bounding_box.absolute`

The absolute pixel coordinates of the text-line bounding box (axis-aligned) in the returned base-image coordinate system, in pixels (px). The top-left coordinate of the returned base image is `(0, 0)`.

The format is an array of four integers: `[left, top, right, bottom]`.

* `left`: The horizontal distance from the bounding box's left edge to the returned base image's left edge.
* `top`: The vertical distance from the bounding box's top edge to the returned base image's top edge.
* `right`: The horizontal distance from the bounding box's right edge to the returned base image's left edge.
* `bottom`: The vertical distance from the bounding box's bottom edge to the returned base image's top edge.

**normalized** `array` | Normalized coordinates

`data.text_recognition.lines.bounding_box.normalized`

The coordinates of the text-line bounding box (axis-aligned), quantized in thousandths. They are converted from absolute coordinates to the discrete integer range `[0, 1000]` using the returned base image's width and height.

The format is an array of four integers: `[left, top, right, bottom]`.

* `left` and `right`: The relative positions of the text line's left and right edges along the base image's width. `0` is the left edge, and `1000` is the right edge.
* `top` and `bottom`: The relative positions of the text line's top and bottom edges along the base image's height. `0` is the top edge, and `1000` is the bottom edge.

**unrotated_bounding_box<sup>==new==</sup>** `object` | Unrotated text-line bounding box

`data.text_recognition.lines.unrotated_bounding_box`

The bounding box of the current text line before rotation, used to determine its layout position, size, and rotation center.

> **Note: Usage notes**
>
> * When laying out text again, use the center of `unrotated_bounding_box` as the rotation center and rotate the text line by `rotation_angle` to approximately restore its orientation.
> * Calculate the rotation center from `unrotated_bounding_box.absolute`: `[(left + right) / 2, (top + bottom) / 2]`.
> * When the model cannot identify valid text-layout geometry, `unrotated_bounding_box` and `rotation_angle` are not returned.

**absolute** `array` | Absolute coordinates

`data.text_recognition.lines.unrotated_bounding_box.absolute`

The absolute pixel coordinates of the unrotated text-line bounding box in the returned base-image coordinate system, in pixels (px). The top-left coordinate of the returned base image is `(0, 0)`.

The format is an array of four integers: `[left, top, right, bottom]`.

* `left`: The horizontal distance from the unrotated bounding box's left edge to the returned base image's left edge.
* `top`: The vertical distance from the unrotated bounding box's top edge to the returned base image's top edge.
* `right`: The horizontal distance from the unrotated bounding box's right edge to the returned base image's left edge.
* `bottom`: The vertical distance from the unrotated bounding box's bottom edge to the returned base image's top edge.

**normalized** `array` | Normalized coordinates

`data.text_recognition.lines.unrotated_bounding_box.normalized`

The coordinates of the unrotated text-line bounding box, quantized in thousandths. They are converted from absolute coordinates to the discrete integer range `[0, 1000]` using the returned base image's width and height.

The format is an array of four integers: `[left, top, right, bottom]`.

* `left` and `right`: The relative positions of the unrotated bounding box's left and right edges along the base image's width. `0` is the left edge, and `1000` is the right edge.
* `top` and `bottom`: The relative positions of the unrotated bounding box's top and bottom edges along the base image's height. `0` is the top edge, and `1000` is the bottom edge.

**rotation_angle<sup>==new==</sup>** `number` | Text-line rotation angle

`data.text_recognition.lines.rotation_angle`

The estimated rotation angle of the current text line relative to the returned base image's horizontal axis, in degrees (°).

**Value range**: `[-90, 90]`. Clockwise rotation is positive, counterclockwise rotation is negative, and `0` means the text line is parallel to the returned base image's horizontal axis. Up to one decimal place is retained.

> **Note**
>
> * This parameter describes the rotation angle of the entire text line. It does not describe the slant of italic glyphs and is not used to determine whether text is upright or upside down.
>
> * When the model cannot identify valid text-layout geometry, this field and `unrotated_bounding_box` are not returned.

**runs** `object[]` | Text runs

`data.text_recognition.lines.runs`

An array of text segments grouped by style within the current text line, arranged in text order.

> **Note**
>
> * When the entire line has the same style, `runs[]` contains only one element.
> * When styles such as font, color, or bold vary within a line, `runs[]` contains multiple elements.

**text** `string` | Run text

`data.text_recognition.lines.runs.text`

The content of the current text segment, excluding line breaks.

**style** `object` | Visual style

`data.text_recognition.lines.runs.style`

The approximate visual style and layout parameters of the current text segment.

* Font and layout: Similar font, font size for text reconstruction, and additional letter spacing.
* Visual styles: Text color, bold, italic, underline, strikethrough, shadow, and translucency.

> **Note**
>
> Style information is identified automatically by the model and may differ from the exact attributes in the original text layer.

**similar_font_family** `string` | Similar font

`data.text_recognition.lines.runs.style.similar_font_family`

The name of the most similar font matched by the model based on the text's appearance.

> **Note**
>
> * An exact match to the original font is not guaranteed.
> * Returns `unknown` when the font cannot be recognized or confidence is insufficient.
> * For the supported font range, see [Dola-Seedream-5.5 OCR supported fonts](https://ai.byteplus.com/docs/ocr-supported-fonts).

**font_size<sup>==new==</sup>** `number` | Font size for text reconstruction

`data.text_recognition.lines.runs.style.font_size`

The estimated font size of the current text segment, in pixels (px), referenced to the returned base image's dimensions.

The value is greater than `0`, with up to one decimal place.

> **Note**
>
> - The model estimates this font size using the matched similar font (`similar_font_family`) and the text line's dimensions. Use it together with that font.
> - The value does not represent the text's actual displayed height and is not guaranteed to match the font size used in the original design.
> - When the model cannot estimate the font size for text reconstruction, `font_size` is not returned.

**letter_spacing<sup>==new==</sup>** `number` | Additional letter spacing

`data.text_recognition.lines.runs.style.letter_spacing`

The extra spacing added between adjacent characters in the current text segment, on top of the font's normal character spacing. The unit is pixels (px), referenced to the returned base image's dimensions.

The value is greater than or equal to `0`, with up to one decimal place.

> **Note**
>
> - `0`: No extra spacing is added, and the font's normal character spacing is retained. This does not mean the spacing between characters is zero.
> - **Positive values**: Add spacing to the font's normal character spacing. For example, `2` adds an extra `2 px`; it does not mean the total spacing between characters is `2 px`.
> - **Negative values are not returned**. If the model estimates that the font's normal character spacing should be reduced, this field returns `0`.
> - When the model cannot estimate the additional letter spacing, `letter_spacing` is not returned.

**foreground_color** `string` | Text color

`data.text_recognition.lines.runs.style.foreground_color`

The color of the current text segment, in uppercase hexadecimal `#RRGGBB` format without an alpha (transparency) channel.

**bold** `boolean` | Bold

`data.text_recognition.lines.runs.style.bold`

Whether the model identifies the current text segment as using bold styling.

* `true`: The model identifies bold styling.
* `false`: The model does not identify bold styling.

**italic** `boolean` | Italic

`data.text_recognition.lines.runs.style.italic`

Whether the model identifies the current text segment as using italic styling. Returns `true` only when the glyph itself slants to the right; rotation of the entire text layer or slant caused by perspective is not considered italic.

* `true`: The model identifies italic styling.
* `false`: The model does not identify italic styling.

**underline** `boolean` | Underline

`data.text_recognition.lines.runs.style.underline`

Whether the model identifies the current text segment as having a text underline. Separate divider lines, table lines, and decorative horizontal lines are not considered text underlines.

* `true`: The model identifies underline styling.
* `false`: The model does not identify underline styling.

**strikethrough** `boolean` | Strikethrough

`data.text_recognition.lines.runs.style.strikethrough`

Whether the model identifies the current text segment as having a strikethrough.

* `true`: The model identifies strikethrough styling.
* `false`: The model does not identify strikethrough styling.

**shadow** `boolean` | Shadow

`data.text_recognition.lines.runs.style.shadow`

Whether the model identifies the current text segment as having a distinct drop shadow, shadow, or glow offset. Ordinary antialiasing transitions along text edges are not considered shadows.

* `true`: The model identifies shadow styling.
* `false`: The model does not identify shadow styling.

**translucent** `boolean` | Translucent

`data.text_recognition.lines.runs.style.translucent`

Whether the text ink itself is visibly translucent, allowing the background texture or color beneath it to show through. Solid light-colored text, such as light gray or light blue, is not considered translucent.

* `true`: The model identifies translucent styling.
* `false`: The model does not identify translucent styling.

**Special fields (sequential image generation)**

**error** `object` | Single-image error

`data.error`

Error information returned when an individual image fails to generate. Other successfully generated images are not affected.

> **Note**
>
> When an image fails during sequential image generation:
>
> * If content moderation rejects the image, the model continues with the next image generation task. Other image generation tasks in the same request are not affected.
> * If an internal service error (500) occurs, the model does not continue with the next image generation task.

**Supported models**:

* `Seedream-5.0-lite`
* `Seedream-4.5`
* `Seedream-4.0`

**code** `string` | Error code

`data.error.code`

The error code. For details, see [Error codes](https://ai.byteplus.com/docs/error-codes).

**message** `string` | Error message

`data.error.message`

The error message used for troubleshooting.

**error** `object` | Error information

Top-level error information returned when the request fails to generate any images.

**code** `string` | Error code

`error.code`

The error code. For details, see [Error codes](https://ai.byteplus.com/docs/error-codes).

**message** `string` | Error message

`error.message`

The error message used for troubleshooting.

**safety_identifier<sup>==new==</sup>** `string` | End-user identifier

The unique identifier for the end user. If `safety_identifier` is set in the request, the API returns it unchanged.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**usage** `object` | Usage information

Usage information for this request, including the number of generated images and consumed tokens.

**generated_images** `integer` | Successfully generated images

`usage.generated_images`

The number of images successfully generated by the model, excluding failed images. Billing is based only on successfully generated images.

**input_images<sup>==new==</sup>** `integer` | Input images

`usage.input_images`

The number of images input to the model.

**Supported models**:

* `Seedream-5.5`
* `Seedream-5.0-pro`
* `Seedream-5.0-flash`

**output_tokens** `integer` | Output tokens

`usage.output_tokens`

The number of tokens consumed to generate images. It is calculated as `sum(image height * image width) / 256`, rounded down.

**total_tokens** `integer` | Total tokens

`usage.total_tokens`

The total number of tokens consumed by this request. Input tokens are not currently calculated, so this value is the same as `output_tokens`.

### Streaming response

See [Image generation streaming response events](https://ai.byteplus.com/docs/image-generation-streaming-responses) for the nested field structure.


## Code samples

## Layer decomposition

### cURL


#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Precisely decompose the image into layers. The text coordinates to separate are <bbox>180 64 812 198</bbox>, <bbox>757 210 939 280</bbox>, <bbox>63 212 320 282</bbox>, <bbox>178 714 826 810</bbox>, <bbox>814 819 949 894</bbox>, and <bbox>326 824 669 930</bbox>. The parrot coordinates are <bbox>347 305 642 997</bbox>.",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_layer_input.png",
    "layer_decomposition": true,
    "size": "2K",
    "output_format": "jpeg",
    "response_format": "url",
    "watermark": true
  }'
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1784696685,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048",
            "output_format": "jpeg",
            "z_index": 0
        },
        {
            "url": "https://...",
            "size": "1273x265",
            "output_format": "png",
            "z_index": 1,
            "bounding_box": {
                "absolute": [383, 120, 1655, 384],
                "normalized": [187, 59, 808, 188]
            },
            "name": "Seedream title text",
            "description": "Large yellow Seedream title text in a serif font"
        }
    ],
    "usage": {
        "input_images": 1,
        "generated_images": 8,
        "output_tokens": 23107,
        "total_tokens": 23107
    }
}
```

### Python


#### Request

```python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Precisely decompose the image into layers. The text coordinates to separate are <bbox>180 64 812 198</bbox>, <bbox>757 210 939 280</bbox>, <bbox>63 212 320 282</bbox>, <bbox>178 714 826 810</bbox>, <bbox>814 819 949 894</bbox>, and <bbox>326 824 669 930</bbox>. The parrot coordinates are <bbox>347 305 642 997</bbox>.",
    image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_layer_input.png",
    layer_decomposition=True,
    size="2K",
    output_format="jpeg",
    response_format="url",
    watermark=True,
)

for item in response.data:
    print(item)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1784696685,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048",
            "output_format": "jpeg",
            "z_index": 0
        },
        {
            "url": "https://...",
            "size": "1273x265",
            "output_format": "png",
            "z_index": 1,
            "bounding_box": {
                "absolute": [383, 120, 1655, 384],
                "normalized": [187, 59, 808, 188]
            },
            "name": "Seedream title text",
            "description": "Large yellow Seedream title text in a serif font"
        }
    ],
    "usage": {
        "input_images": 1,
        "generated_images": 8,
        "output_tokens": 23107,
        "total_tokens": 23107
    }
}
```

### Java


#### Request

```java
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
                .prompt("Precisely decompose the image into layers. The text coordinates to separate are <bbox>180 64 812 198</bbox>, <bbox>757 210 939 280</bbox>, <bbox>63 212 320 282</bbox>, <bbox>178 714 826 810</bbox>, <bbox>814 819 949 894</bbox>, and <bbox>326 824 669 930</bbox>. The parrot coordinates are <bbox>347 305 642 997</bbox>.")
                .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_layer_input.png"))
                .layerDecomposition(true)
                .size("2K")
                .outputFormat(OutputFormat.JPEG)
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

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1784696685,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048",
            "output_format": "jpeg",
            "z_index": 0
        },
        {
            "url": "https://...",
            "size": "1273x265",
            "output_format": "png",
            "z_index": 1,
            "bounding_box": {
                "absolute": [383, 120, 1655, 384],
                "normalized": [187, 59, 808, 188]
            },
            "name": "Seedream title text",
            "description": "Large yellow Seedream title text in a serif font"
        }
    ],
    "usage": {
        "input_images": 1,
        "generated_images": 8,
        "output_tokens": 23107,
        "total_tokens": 23107
    }
}
```

### Go


#### Request

```go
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
		Prompt:             model.NewOptString("Precisely decompose the image into layers. The text coordinates to separate are <bbox>180 64 812 198</bbox>, <bbox>757 210 939 280</bbox>, <bbox>63 212 320 282</bbox>, <bbox>178 714 826 810</bbox>, <bbox>814 819 949 894</bbox>, and <bbox>326 824 669 930</bbox>. The parrot coordinates are <bbox>347 305 642 997</bbox>."),
		Image:              model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{"https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_layer_input.png"})),
		LayerDecomposition: model.NewOptBool(true),
		Size:               model.NewOptString("2K"),
		OutputFormat:       model.NewOptOutputFormat(model.OutputFormatJpeg),
		ResponseFormat:     model.NewOptResponseFormat(model.ResponseFormatURL),
		Watermark:          model.NewOptBool(true),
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

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1784696685,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048",
            "output_format": "jpeg",
            "z_index": 0
        },
        {
            "url": "https://...",
            "size": "1273x265",
            "output_format": "png",
            "z_index": 1,
            "bounding_box": {
                "absolute": [383, 120, 1655, 384],
                "normalized": [187, 59, 808, 188]
            },
            "name": "Seedream title text",
            "description": "Large yellow Seedream title text in a serif font"
        }
    ],
    "usage": {
        "input_images": 1,
        "generated_images": 8,
        "output_tokens": 23107,
        "total_tokens": 23107
    }
}
```

### Python-OpenAI


#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Precisely decompose the image into layers. The text coordinates to separate are <bbox>180 64 812 198</bbox>, <bbox>757 210 939 280</bbox>, <bbox>63 212 320 282</bbox>, <bbox>178 714 826 810</bbox>, <bbox>814 819 949 894</bbox>, and <bbox>326 824 669 930</bbox>. The parrot coordinates are <bbox>347 305 642 997</bbox>.",
    size="2K",
    output_format="jpeg",
    response_format="url",
    extra_body={
        "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_layer_input.png",
        "layer_decomposition": True,
        "watermark": True,
    },
)

for item in response.data:
    print(item)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1784696685,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048",
            "output_format": "jpeg",
            "z_index": 0
        },
        {
            "url": "https://...",
            "size": "1273x265",
            "output_format": "png",
            "z_index": 1,
            "bounding_box": {
                "absolute": [383, 120, 1655, 384],
                "normalized": [187, 59, 808, 188]
            },
            "name": "Seedream title text",
            "description": "Large yellow Seedream title text in a serif font"
        }
    ],
    "usage": {
        "input_images": 1,
        "generated_images": 8,
        "output_tokens": 23107,
        "total_tokens": 23107
    }
}
```

## Interactive editing

### cURL


#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Edit the image based on the hand-drawn sketch. Add a stack of realistic magazines or art books in the marked area at the lower left, and add a ceramic cup of coffee with a saucer in the marked area on the right. Remove all sketch lines. Keep the composition unchanged. Blend the new objects naturally into the original scene.",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_input2.png",
    "size": "2K",
    "output_format": "png",
    "response_format": "url",
    "watermark": true
  }'
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 18000,
        "total_tokens": 18000
    }
}
```

### Python


#### Request

```python
import os

# Install SDK: python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Edit the image based on the hand-drawn sketch. Add a stack of realistic magazines or art books in the marked area at the lower left, and add a ceramic cup of coffee with a saucer in the marked area on the right. Remove all sketch lines. Keep the composition unchanged. Blend the new objects naturally into the original scene.",
    image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_input2.png",
    size="2K",
    output_format="png",
    response_format="url",
    watermark=True,
)

print(response.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 18000,
        "total_tokens": 18000
    }
}
```

### Java


#### Request

```java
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
                .prompt("Edit the image based on the hand-drawn sketch. Add a stack of realistic magazines or art books in the marked area at the lower left, and add a ceramic cup of coffee with a saucer in the marked area on the right. Remove all sketch lines. Keep the composition unchanged. Blend the new objects naturally into the original scene.")
                .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_input2.png"))
                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        try {
            ImageGenerationResponse response = service.generateImages(request);
            System.out.println(response.getData().get(0).getUrl());
        } finally {
            service.shutdownExecutor();
        }
    }
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 18000,
        "total_tokens": 18000
    }
}
```

### Go


#### Request

```go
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
		Prompt:         model.NewOptString("Edit the image based on the hand-drawn sketch. Add a stack of realistic magazines or art books in the marked area at the lower left, and add a ceramic cup of coffee with a saucer in the marked area on the right. Remove all sketch lines. Keep the composition unchanged. Blend the new objects naturally into the original scene."),
		Image:          model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{"https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_input2.png"})),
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
	fmt.Println(response.Data[0].URL.Or(""))
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 18000,
        "total_tokens": 18000
    }
}
```

### Python-OpenAI


#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    api_key=os.getenv("ARK_API_KEY"),
)

response = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Edit the image based on the hand-drawn sketch. Add a stack of realistic magazines or art books in the marked area at the lower left, and add a ceramic cup of coffee with a saucer in the marked area on the right. Remove all sketch lines. Keep the composition unchanged. Blend the new objects naturally into the original scene.",
    size="2K",
    output_format="png",
    response_format="url",
    extra_body={
        "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream_50_pro_input2.png",
        "watermark": True,
    },
)

print(response.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "2048x2048"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 18000,
        "total_tokens": 18000
    }
}
```

## Text-to-Image

### cURL

#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Vibrant close-up editorial portrait, model with piercing gaze, wearing a sculptural hat, rich color blocking, sharp focus on eyes, shallow depth of field, Vogue magazine cover aesthetic, shot on medium format, dramatic studio lighting.",
    "size": "2K",
    "output_format":"png",
    "watermark": true
  }'
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Python


#### Request

```python
import os
# Install SDK:  python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    # Replace with Model ID
    model="dola-seedream-5-5-261028",
    prompt="Vibrant close-up editorial portrait, model with piercing gaze, wearing a sculptural hat, rich color blocking, sharp focus on eyes, shallow depth of field, Vogue magazine cover aesthetic, shot on medium format, dramatic studio lighting.",
    size="2K",
    output_format="png",
    response_format="url",
    watermark=True
)

print(imagesResponse.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Java


#### Request

```java
package com.ark.sample;


import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        // Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
        String apiKey = System.getenv("ARK_API_KEY");
        ConnectionPool connectionPool = new ConnectionPool(5, 1, TimeUnit.SECONDS);
        Dispatcher dispatcher = new Dispatcher();
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                // The base URL for model invocation
                .dispatcher(dispatcher)
                .connectionPool(connectionPool)
                .apiKey(apiKey)
                .build();

        CreateImageGenerationRequest generateRequest = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028") // Replace with Model ID
                .prompt("Vibrant close-up editorial portrait, model with piercing gaze, wearing a sculptural hat, rich color blocking, sharp focus on eyes, shallow depth of field, Vogue magazine cover aesthetic, shot on medium format, dramatic studio lighting.")

                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();
        ImageGenerationResponse imagesResponse = service.generateImages(generateRequest);
        System.out.println(imagesResponse.getData().get(0).getUrl());

        service.shutdownExecutor();
    }
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Go


#### Request

```go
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
        // Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
        os.Getenv("ARK_API_KEY"),
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
    )
    ctx := context.Background()
    outputFormat := model.OutputFormatPNG


    generateReq := &model.CreateImageGenerationRequest{
       Model:          "dola-seedream-5-5-261028", // Replace with Model ID
       Prompt:         model.NewOptString("Vibrant close-up editorial portrait, model with piercing gaze, wearing a sculptural hat, rich color blocking, sharp focus on eyes, shallow depth of field, Vogue magazine cover aesthetic, shot on medium format, dramatic studio lighting."),

       Size:           model.NewOptString("2K"),
       OutputFormat: model.NewOptOutputFormat(outputFormat),
       ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
       Watermark:      model.NewOptBool(true),
    }

    imagesResponse, err := client.GenerateImages(ctx, generateReq)
    if err != nil {
       fmt.Printf("generate images error: %v\n", err)
       return
    }

    fmt.Printf("%s\n", imagesResponse.Data[0].URL.Or(""))
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Python-OpenAI

#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    # Replace with Model ID
    model="dola-seedream-5-5-261028",
    prompt="Vibrant close-up editorial portrait, model with piercing gaze, wearing a sculptural hat, rich color blocking, sharp focus on eyes, shallow depth of field, Vogue magazine cover aesthetic, shot on medium format, dramatic studio lighting.",
    size="2K",
    output_format="png",
    response_format="url",
    extra_body={
        "watermark": True,
    },
)

print(imagesResponse.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

## Image-to-Image

### cURL

#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Keep the model’s pose and the flowing shape of the liquid dress unchanged. Change the clothing material from silver metal to completely transparent clear water (or glass). Through the liquid water, the model’s skin details are visible. Lighting changes from reflection to refraction.",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imageToimage.png",
    "size": "2K",
    "output_format":"png",
    "watermark": true
  }'
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Python


#### Request

```python
import os
# Install SDK:  python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    # Replace with Model ID
    model="dola-seedream-5-5-261028",
    prompt="Keep the model's pose and the flowing shape of the liquid dress unchanged. Change the clothing material from silver metal to completely transparent clear water (or glass). Through the liquid water, the model's skin details are visible. Lighting changes from reflection to refraction.",
    image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imageToimage.png",
    size="2K",
    output_format="png",
    response_format="url",
    watermark=True
)

print(imagesResponse.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Java


#### Request

```java
package com.ark.sample;


import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        String apiKey = System.getenv("ARK_API_KEY");
        ConnectionPool connectionPool = new ConnectionPool(5, 1, TimeUnit.SECONDS);
        Dispatcher dispatcher = new Dispatcher();
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                // The base URL for model invocation
                .dispatcher(dispatcher)
                .connectionPool(connectionPool)
                .apiKey(apiKey)
                .build();

        // CreateImageGenerationRequestImage requires ark-runtime 0.6.0 or later.
        CreateImageGenerationRequest generateRequest = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028") // Replace with Model ID
                .prompt("Keep the model's pose and the flowing shape of the liquid dress unchanged. Change the clothing material from silver metal to completely transparent clear water (or glass). Through the liquid water, the model's skin details are visible. Lighting changes from reflection to refraction.")

                .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imageToimage.png"))

                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();

        ImageGenerationResponse imagesResponse = service.generateImages(generateRequest);
        System.out.println(imagesResponse.getData().get(0).getUrl());

        service.shutdownExecutor();
    }
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Go


#### Request

```go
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
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
    )
    ctx := context.Background()
    outputFormat := model.OutputFormatPNG

    generateReq := &model.CreateImageGenerationRequest{
       Model:          "dola-seedream-5-5-261028",
       Prompt:         model.NewOptString("Keep the model's pose and the flowing shape of the liquid dress unchanged. Change the clothing material from silver metal to completely transparent clear water (or glass). Through the liquid water, the model's skin details are visible. Lighting changes from reflection to refraction."),

       Image: model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{"https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imageToimage.png"})),

       Size:           model.NewOptString("2K"),
       OutputFormat: model.NewOptOutputFormat(outputFormat),
       ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
       Watermark:      model.NewOptBool(true),
    }

    imagesResponse, err := client.GenerateImages(ctx, generateReq)
    if err != nil {
       fmt.Printf("generate images error: %v\n", err)
       return
    }

    fmt.Printf("%s\n", imagesResponse.Data[0].URL.Or(""))
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Python-OpenAI

#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Keep the model's pose and the flowing shape of the liquid dress unchanged. Change the clothing material from silver metal to completely transparent clear water (or glass). Through the liquid water, the model's skin details are visible. Lighting changes from reflection to refraction.",
    size="2K",
    output_format="png",
    response_format="url",
    extra_body = {
        "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imageToimage.png",
        "watermark": True
    }
)

print(imagesResponse.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

## Multi-Image Blending

### cURL

#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dola-seedream-5-5-261028",
    "prompt": "Replace the clothing in image 1 with the outfit from image 2.",
    "image": ["https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimage_1.png", "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imagesToimage_2.png"],
    "size": "2K",
    "output_format":"png",
    "watermark": true
  }'
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Python


#### Request

```python
import os
# Install SDK:  python -m pip install --upgrade arkruntime
from arkruntime import Ark

client = Ark(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)
imagesResponse = client.images.generate(
    # Replace with Model ID
    model="dola-seedream-5-5-261028",
    prompt="Replace the clothing in image 1 with the outfit from image 2.",
    image=["https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimage_1.png", "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imagesToimage_2.png"],
    size="2K",
    output_format="png",
    response_format="url",
    watermark=True
)

print(imagesResponse.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Java


#### Request

```java
package com.ark.sample;


import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        String apiKey = System.getenv("ARK_API_KEY");
        ConnectionPool connectionPool = new ConnectionPool(5, 1, TimeUnit.SECONDS);
        Dispatcher dispatcher = new Dispatcher();
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                // The base URL for model invocation
                .dispatcher(dispatcher)
                .connectionPool(connectionPool)
                .apiKey(apiKey)
                .build();

        // CreateImageGenerationRequestImage requires ark-runtime 0.6.0 or later.
        CreateImageGenerationRequest generateRequest = CreateImageGenerationRequest.builder()
                .model("dola-seedream-5-5-261028") // Replace with Model ID
                .prompt("Replace the clothing in image 1 with the outfit from image 2.")

                .image(CreateImageGenerationRequestImage.ofList(Arrays.asList(
                    "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimage_1.png",
                    "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imagesToimage_2.png"
                )))
                .size("2K")
                .outputFormat(OutputFormat.PNG)
                .responseFormat(ResponseFormat.URL)
                .watermark(true)
                .build();
        ImageGenerationResponse imagesResponse = service.generateImages(generateRequest);
        System.out.println(imagesResponse.getData().get(0).getUrl());

        service.shutdownExecutor();
    }
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Go


#### Request

```go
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
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
    )
    ctx := context.Background()
    outputFormat := model.OutputFormatPNG

    generateReq := &model.CreateImageGenerationRequest{
       Model:          "dola-seedream-5-5-261028",
       Prompt:         model.NewOptString("Replace the clothing in image 1 with the outfit from image 2."),

       Image:         model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{
           "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimage_1.png",
           "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imagesToimage_2.png",


       })),
       Size:           model.NewOptString("2K"),
       OutputFormat: model.NewOptOutputFormat(outputFormat),
       ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
       Watermark:      model.NewOptBool(true),
    }

    imagesResponse, err := client.GenerateImages(ctx, generateReq)
    if err != nil {
       fmt.Printf("generate images error: %v\n", err)
       return
    }

    fmt.Printf("%s\n", imagesResponse.Data[0].URL.Or(""))
}
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

### Python-OpenAI

#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    model="dola-seedream-5-5-261028",
    prompt="Replace the clothing in image 1 with the outfit from image 2.",
    size="2K",
    output_format="png",
    response_format="url",
    extra_body = {
        "image": ["https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimage_1.png", "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_5_imagesToimage_2.png"],
        "watermark": True,
    }
)

print(imagesResponse.data[0].url)
```

#### Response

```
{
    "model": "dola-seedream-5-5-261028",
    "created": 1757323224,
    "data": [
        {
            "url": "https://...",
            "size": "1760x2368"
        }
    ],
    "usage": {
        "generated_images": 1,
        "output_tokens": 16280,
        "total_tokens": 16280
    }
}
```

## Multi-Reference Image-to-Batch-Image

### cURL

#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "seedream-5-0-260128",
    "prompt": "Generate 3 images of a girl and a cow plushie happily riding a roller coaster in an amusement park, depicting morning, noon, and night.",
    "image": ["https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_1.png", "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_2.png"],
    "sequential_image_generation": "auto",
    "sequential_image_generation_options": {
        "max_images": 3
    },
    "size": "2K",
    "output_format":"png",
    "watermark": true
  }'
```

#### Response

```
{
  "model": "seedream-5-0-260128",
  "created": 1757388756,
  "data": [
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    }
  ],
  "usage": {
    "generated_images": 3,
    "output_tokens": 48960,
    "total_tokens": 48960
  }
}
```

### Python


#### Request

```python
import os
# Install SDK:  python -m pip install --upgrade arkruntime
from arkruntime import Ark
from arkruntime.types.images import SequentialImageGenerationOptionsParam

client = Ark(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    # Replace with Model ID
    model="seedream-5-0-260128",
    prompt="Generate 3 images of a girl and a cow plushie happily riding a roller coaster in an amusement park, depicting morning, noon, and night.",
    image=["https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_1.png", "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_2.png"],
    size="2K",
    sequential_image_generation="auto",
    sequential_image_generation_options=SequentialImageGenerationOptionsParam(max_images=3),
    output_format="png",
    response_format="url",
    watermark=True
)

# Iterate through all image data
for image in imagesResponse.data:
    # Output the current image's URL and size
    print(f"URL: {image.url}, Size: {image.size}")
```

#### Response

```
{
  "model": "seedream-5-0-260128",
  "created": 1757388756,
  "data": [
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    }
  ],
  "usage": {
    "generated_images": 3,
    "output_tokens": 48960,
    "total_tokens": 48960
  }
}
```

### Java


#### Request

```java
package com.ark.sample;


import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        String apiKey = System.getenv("ARK_API_KEY");
        ConnectionPool connectionPool = new ConnectionPool(5, 1, TimeUnit.SECONDS);
        Dispatcher dispatcher = new Dispatcher();
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                // The base URL for model invocation
                .dispatcher(dispatcher)
                .connectionPool(connectionPool)
                .apiKey(apiKey)
                .build();

        SequentialImageGenerationOptions sequentialImageGenerationOptions = new SequentialImageGenerationOptions();
        sequentialImageGenerationOptions.setMaxImages(3);
        // CreateImageGenerationRequestImage requires ark-runtime 0.6.0 or later.
        CreateImageGenerationRequest generateRequest = CreateImageGenerationRequest.builder()
                 .model("seedream-5-0-260128") // Replace with Model ID
                 .prompt("Generate 3 images of a girl and a cow plushie happily riding a roller coaster in an amusement park, depicting morning, noon, and night.")
                 .image(CreateImageGenerationRequestImage.ofList(Arrays.asList(
                     "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_1.png",
                     "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_2.png"
                 )))
                 .outputFormat(OutputFormat.PNG)
                 .size("2K")
                 .sequentialImageGeneration(SequentialImageGenerationMode.AUTO)
                 .sequentialImageGenerationOptions(sequentialImageGenerationOptions)

                 .responseFormat(ResponseFormat.URL)
                 .stream(false)
                 .watermark(true)
                 .build();
        ImageGenerationResponse imagesResponse = service.generateImages(generateRequest);

        // Iterate through all image data
        if (imagesResponse != null && imagesResponse.getData() != null) {
            for (int i = 0; i < imagesResponse.getData().size(); i++) {
                // Retrieve image information
                String url = imagesResponse.getData().get(i).getUrl();
                String size = imagesResponse.getData().get(i).getSize();
                System.out.printf("Image %d:%n", i + 1);
                System.out.printf("  URL: %s%n", url);
                System.out.printf("  Size: %s%n", size);
                System.out.println();
            }


            service.shutdownExecutor();
        }
    }
}
```

#### Response

```
{
  "model": "seedream-5-0-260128",
  "created": 1757388756,
  "data": [
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    }
  ],
  "usage": {
    "generated_images": 3,
    "output_tokens": 48960,
    "total_tokens": 48960
  }
}
```

### Go


#### Request

```go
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
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
    )
    ctx := context.Background()
    outputFormat := model.OutputFormatPNG
    var sequentialImageGeneration model.SequentialImageGenerationMode = "auto"
    maxImages := 3

    generateReq := &model.CreateImageGenerationRequest{
       Model:          "seedream-5-0-260128",
       Prompt:         model.NewOptString("Generate 3 images of a girl and a cow plushie happily riding a roller coaster in an amusement park, depicting morning, noon, and night."),
       Image:         model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{
           "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_1.png",
           "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_2.png",
       })),

       Size:           model.NewOptString("2K"),
       OutputFormat: model.NewOptOutputFormat(outputFormat),
       ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
       Watermark:      model.NewOptBool(true),
       SequentialImageGeneration: model.NewOptSequentialImageGenerationMode(sequentialImageGeneration),
       SequentialImageGenerationOptions: model.NewOptSequentialImageGenerationOptions(model.SequentialImageGenerationOptions{
          MaxImages: model.NewOptInt32(int32(maxImages)),
       }),
    }

    resp, err := client.GenerateImages(ctx, generateReq)
    if err != nil {
        fmt.Printf("call GenerateImages error: %v\n", err)
        return
    }

    if resp.Error.IsSet() {
        fmt.Printf("API returned error: %s - %s\n", resp.Error.Value.Code, resp.Error.Value.Message)
        return
    }

    // Output the generated image information
    fmt.Printf("Generated %d images:\n", len(resp.Data))
    for i, image := range resp.Data {
        var url string
        if image.URL.IsSet() {
            url = image.URL.Or("")
        } else {
            url = "N/A"
        }
        fmt.Printf("Image %d: Size: %s, URL: %s\n", i+1, image.Size.Or(""), url)
    }
}
```

#### Response

```
{
  "model": "seedream-5-0-260128",
  "created": 1757388756,
  "data": [
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    }
  ],
  "usage": {
    "generated_images": 3,
    "output_tokens": 48960,
    "total_tokens": 48960
  }
}
```

### Python-OpenAI

#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

imagesResponse = client.images.generate(
    model="seedream-5-0-260128",
    prompt="Generate 3 images of a girl and a cow plushie happily riding a roller coaster in an amusement park, depicting morning, noon, and night.",
    size="2K",
    output_format="png",
    response_format="url",
    extra_body={
        "image": ["https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_1.png", "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imagesToimages_2.png"],
        "watermark": True,
        "sequential_image_generation": "auto",
        "sequential_image_generation_options": {
            "max_images": 3
        },
    }
)

# Iterate through all image data
for image in imagesResponse.data:
    # Output the current image's URL and size
    print(f"URL: {image.url}, Size: {image.size}")
```

#### Response

```
{
  "model": "seedream-5-0-260128",
  "created": 1757388756,
  "data": [
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    },
    {
      "url": "https://...",
      "size": "2720x1536"
    }
  ],
  "usage": {
    "generated_images": 3,
    "output_tokens": 48960,
    "total_tokens": 48960
  }
}
```

## Streaming Output

### cURL

#### Request

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "seedream-5-0-260128",
    "prompt": "Referring to Figure 1, generate four images with characters wearing sunglasses, riding motorcycles, wearing hats, and holding lollipops",
    "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imageToimages_1.png",
    "sequential_image_generation": "auto",
    "sequential_image_generation_options": {
        "max_images": 4
    },
    "size": "2K",
    "stream": true,
    "output_format":"png",
    "watermark": true
  }'
```

#### Response

```
event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396757,
  "image_index": 0,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396785,
  "image_index": 1,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "image_index": 2,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.completed
data: {
  "type": "image_generation.completed",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "usage": {
    "generated_images": 3,
    "output_tokens": 48672,
    "total_tokens": 48672
  }
}

data: [DONE]
```

### Python


#### Request

```python
import os
# Install SDK:  python -m pip install --upgrade arkruntime
from arkruntime import Ark
from arkruntime.types.images import SequentialImageGenerationOptionsParam

client = Ark(
    # The base URL for model invocation
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

if __name__ == "__main__":
    stream = client.images.generate(
        # Replace with Model ID
        model="seedream-5-0-260128",
        prompt="Referring to Figure 1, generate four images with characters wearing sunglasses, riding motorcycles, wearing hats, and holding lollipops",
        image="https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imageToimages_1.png",
        size="2K",
        sequential_image_generation="auto",
        sequential_image_generation_options=SequentialImageGenerationOptionsParam(max_images=4),
        output_format="png",
        response_format="url",
        stream=True,
        watermark=True
    )
    for event in stream:
        if event is None:
            continue
        if event.type == "image_generation.partial_failed":
            print(f"Stream generate images error: {event.error}")
            if event.error is not None and event.error.code.equal("InternalServiceError"):
                break
        elif event.type == "image_generation.partial_succeeded":
            if event.error is None and event.url:
                print(f"recv.Size: {event.size}, recv.Url: {event.url}")
        elif event.type == "image_generation.completed":
            if event.error is None:
                print("Final completed event:")
                print("recv.Usage:", event.usage)
        elif event.type == "image_generation.partial_image":
            print(f"Partial image index={event.partial_image_index}, size={len(event.b64_json)}")
```

#### Response

```
event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396757,
  "image_index": 0,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396785,
  "image_index": 1,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "image_index": 2,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.completed
data: {
  "type": "image_generation.completed",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "usage": {
    "generated_images": 3,
    "output_tokens": 48672,
    "total_tokens": 48672
  }
}

data: [DONE]
```

### Java


#### Request

```java
package com.ark.sample;


import com.volcengine.ark.runtime.models.images.*;
import com.volcengine.ark.runtime.service.ArkService;
import okhttp3.ConnectionPool;
import okhttp3.Dispatcher;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class ImageGenerationsExample {
    public static void main(String[] args) {
        String apiKey = System.getenv("ARK_API_KEY");
        ConnectionPool connectionPool = new ConnectionPool(5, 1, TimeUnit.SECONDS);
        Dispatcher dispatcher = new Dispatcher();
        ArkService service = ArkService.builder()
                .baseUrl("https://ark.ap-southeast.bytepluses.com/api/v3")
                // The base URL for model invocation
                .dispatcher(dispatcher)
                .connectionPool(connectionPool)
                .apiKey(apiKey)
                .build();

        SequentialImageGenerationOptions sequentialImageGenerationOptions = new SequentialImageGenerationOptions();
        sequentialImageGenerationOptions.setMaxImages(4);
        // CreateImageGenerationRequestImage requires ark-runtime 0.6.0 or later.
        CreateImageGenerationRequest generateRequest = CreateImageGenerationRequest.builder()
                 .model("seedream-5-0-260128") // Replace with Model ID.
                 .prompt("Referring to Figure 1, generate four images with characters wearing sunglasses, riding motorcycles, wearing hats, and holding lollipops")
                 .image(CreateImageGenerationRequestImage.ofString("https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imageToimages_1.png"))
                 .size("2K")
                 .sequentialImageGeneration(SequentialImageGenerationMode.AUTO)
                 .sequentialImageGenerationOptions(sequentialImageGenerationOptions)
                 .outputFormat(OutputFormat.PNG)
                 .responseFormat(ResponseFormat.URL)
                 .stream(true)
                 .watermark(true)
                 .build();
        System.out.println(generateRequest.toString());

        service.streamGenerateImages(generateRequest)
                .doOnError(Throwable::printStackTrace)
                .blockingForEach(
                        choice -> {
                            if (choice == null) return;
                            if (ImageGenerationStreamEventType.IMAGE_GENERATION_PARTIAL_FAILED.equals(choice.getType())) {
                                if (choice.getError() != null) {
                                    System.err.println("Stream generate images error: " + choice.getError());
                                    if (choice.getError().getCode() != null && choice.getError().getCode().equals("InternalServiceError")) {
                                        throw new RuntimeException("Server error, terminating stream.");
                                    }
                                }
                            }
                            else if (ImageGenerationStreamEventType.IMAGE_GENERATION_PARTIAL_SUCCEEDED.equals(choice.getType())) {
                                if (choice.getError() == null && choice.getUrl() != null && !choice.getUrl().isEmpty()) {
                                    System.out.printf("recv.Size: %s, recv.Url: %s%n", choice.getSize(), choice.getUrl());
                                }
                            }
                            else if (ImageGenerationStreamEventType.IMAGE_GENERATION_COMPLETED.equals(choice.getType())) {
                                if (choice.getError() == null && choice.getUsage() != null) {
                                    System.out.println("recv.Usage: " + choice.getUsage().toString());
                                }
                            }
                        }
                );
        service.shutdownExecutor();
    }
}
```
#### Response

```
event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396757,
  "image_index": 0,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396785,
  "image_index": 1,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "image_index": 2,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.completed
data: {
  "type": "image_generation.completed",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "usage": {
    "generated_images": 3,
    "output_tokens": 48672,
    "total_tokens": 48672
  }
}

data: [DONE]
```

### Go


#### Request

```go
package main

import (
    "context"
    "fmt"
    "io"
    "os"
    "strings"

    "github.com/volcengine/ark-runtime-go/arkruntime"
    model "github.com/volcengine/ark-runtime-go/arkruntime/model/images"
)

func main() {
    client := arkruntime.NewClientWithApiKey(
        os.Getenv("ARK_API_KEY"),
        // The base URL for model invocation
        arkruntime.WithBaseUrl("https://ark.ap-southeast.bytepluses.com/api/v3"),
    )
    ctx := context.Background()
    outputFormat := model.OutputFormatPNG
    var sequentialImageGeneration model.SequentialImageGenerationMode = "auto"
    maxImages := 4

    generateReq := &model.CreateImageGenerationRequest{
       Model:          "seedream-5-0-260128",
       Prompt:         model.NewOptString("Referring to Figure 1, generate four images with characters wearing sunglasses, riding motorcycles, wearing hats, and holding lollipops"),
       Image: model.NewOptCreateImageGenerationRequestImage(model.NewStringArrayCreateImageGenerationRequestImage([]string{"https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imageToimages_1.png"})),
       Size:           model.NewOptString("2K"),
       OutputFormat: model.NewOptOutputFormat(outputFormat),
       ResponseFormat: model.NewOptResponseFormat(model.ResponseFormatURL),
       Watermark:      model.NewOptBool(true),
       SequentialImageGeneration: model.NewOptSequentialImageGenerationMode(sequentialImageGeneration),
       SequentialImageGenerationOptions: model.NewOptSequentialImageGenerationOptions(model.SequentialImageGenerationOptions{
          MaxImages: model.NewOptInt32(int32(maxImages)),
       }),
    }

    stream, err := client.GenerateImagesStreaming(ctx, generateReq)
    if err != nil {
       fmt.Printf("call GenerateImagesStreaming error: %v\n", err)
       return
    }
    defer stream.Close()
    for {
       recv, err := stream.Recv()
       if err == io.EOF {
          break
       }
       if err != nil {
          fmt.Printf("Stream generate images error: %v\n", err)
          break
       }
       if recv.Type == model.ImageGenerationStreamEventTypeImageGenerationPartialFailed {
          fmt.Printf("Stream generate images error: %v\n", recv.Error)
          if strings.EqualFold(recv.Error.Value.Code, "InternalServiceError") {
             break
          }
       }
       if recv.Type == model.ImageGenerationStreamEventTypeImageGenerationPartialSucceeded {
          if !recv.Error.IsSet() && recv.URL.IsSet() {
             fmt.Printf("recv.Size: %s, recv.Url: %s\n", recv.Size.Or(""), recv.URL.Or(""))
          }
       }
       if recv.Type == model.ImageGenerationStreamEventTypeImageGenerationCompleted {
          if !recv.Error.IsSet() {
             fmt.Printf("recv.Usage: %v\n", recv.Usage.Or(model.Usage{}))
          }
       }
    }
}
```

#### Response

```
event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396757,
  "image_index": 0,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396785,
  "image_index": 1,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "image_index": 2,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.completed
data: {
  "type": "image_generation.completed",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "usage": {
    "generated_images": 3,
    "output_tokens": 48672,
    "total_tokens": 48672
  }
}

data: [DONE]
```

### Python-OpenAI

#### Request

```python
import os
from openai import OpenAI

client = OpenAI(
    # The base URL for model invocation .
    base_url="https://ark.ap-southeast.bytepluses.com/api/v3",
    # Get API Key: https://ai.byteplus.com/ark/region:ap-southeast-1/apikey
    api_key=os.getenv('ARK_API_KEY'),
)

if __name__ == "__main__":
    stream = client.images.generate(
        model="seedream-5-0-260128",
        prompt="Referring to Figure 1, generate four images with characters wearing sunglasses, riding motorcycles, wearing hats, and holding lollipops",
        size="2K",
        output_format="png",
        response_format="b64_json",
        stream=True,
        extra_body={
            "image": "https://arkdocs-en.tos-ap-southeast-1.volces.com/images/image-generation/seedream4_imageToimages_1.png",
            "watermark": True,
            "sequential_image_generation": "auto",
            "sequential_image_generation_options": {
                "max_images": 4
            },
        },
    )
    for event in stream:
        if event is None:
            continue
        elif event.type == "image_generation.partial_succeeded":
            if event.b64_json is not None:
                print(f"size={len(event.b64_json)}, base_64={event.b64_json}")
        elif event.type == "image_generation.completed":
            if event.usage is not None:
                print("Final completed event:")
                print("recv.Usage:", event.usage)
```

#### Response

```
event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396757,
  "image_index": 0,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396785,
  "image_index": 1,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.partial_succeeded
data: {
  "type": "image_generation.partial_succeeded",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "image_index": 2,
  "url": "https://...",
  "size": "2496x1664"
}

event: image_generation.completed
data: {
  "type": "image_generation.completed",
  "model": "seedream-5-0-260128",
  "created": 1757396825,
  "usage": {
    "generated_images": 3,
    "output_tokens": 48672,
    "total_tokens": 48672
  }
}

data: [DONE]
```
