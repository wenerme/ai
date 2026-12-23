# Image Capability Map

> Source: https://kling.ai/document-api/guides/capability-map/image
> Locale: en
> Updated At: 2026-11-09
> This content is optimized for LLMs. UI-only controls are omitted.

Organized from the existing Image Models document, showing model, aspect ratio, and capability support for image APIs.

## Model Information

| Model | Model ID | Description | Input Type | Ratio / Size | Resolution |
| --- | --- | --- | --- | --- | --- |
| Kling Image 4.0 | kling-4.0 | Designed for professional creation, with upgrades to realism, text rendering, and consistency, supports native 8K Ultra HD image generation | Text, Image | 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, auto | 2K, 4K, 8K |
| Kling Image 3.0 | kling-v3 | Strengthen consistency, free multi-reference images, comprehensive effect upgrade | Text, Image | 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9 | 1K, 2K |
| Kling Image 3.0 Omni | kling-v3-omni | Enhanced narrative expression, native 2K/4K ultra-high definition output, and image series generation | Text, Image | 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, auto | 1K, 2K, 4K |
| Kling Image O1 | kling-image-o1 | High feature consistency with precise detail editing and accurate style transfer. | Text, Image | 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, auto | 1K, 2K |
| Kling Image 2.1 | kling-v2-1 | Superb prompt adherence & reliable output | Text, Image | 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9 | 1K, 2K |

## Single Image Generation

Generate independent images in one request.

| Capability | Description | Kling Image 4.0 | Kling Image 3.0 | Kling Image 3.0 Omni | Kling Image O1 | Kling Image 2.1 |
| --- | --- | --- | --- | --- | --- | --- |
| Text to Image | - | Supported | Supported | Supported | Supported: Text to image; auto aspect ratio is not supported. | Supported |
| Image to Image | - | Supported: Generates 1–9 images per request. The prompt is optional when a valid image or element reference is provided. | Supported: Image to image still requires a prompt of up to 2,500 characters. A separate negative prompt is not supported. | Supported: Image to image still requires a prompt of up to 2,500 characters. Include both positive and negative descriptions in the prompt. | Supported: Image to image still requires a prompt of up to 2,500 characters. Include both positive and negative descriptions in the prompt. | Supported: Image to image still requires a prompt of up to 2,500 characters. A separate negative prompt is not supported. |
| Prompt Length | - | 50,000 / 21,000 characters: Prompt character limits (English-only / non-English-only) are 50,000 / 21,000 for up to 7 reference images and elements combined, and 10,000 / 4,200 for 8–10 combined. Mixed-language prompts must satisfy: English character count / applicable English limit + non-English character count / applicable non-English limit ≤ 1. | 2,500 characters: The prompt limit is 2,500 characters regardless of language. | 2,500 characters: The prompt limit is 2,500 characters regardless of language. | 2,500 characters: The prompt limit is 2,500 characters regardless of language. | 2,500 characters: The prompt limit is 2,500 characters regardless of language. |
| Reference Input Limit | - | 10: Up to 10 reference images and elements combined. Supported image formats: .jpg/.jpeg/.png. Each image file must be 30 MB or smaller, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | 10: Up to 1 reference image; up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | 10: Up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | 10: Up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | 10: Up to 1 reference image; up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. |
| Element Library Reference | - | Supported: Multi-image elements only | Supported: Multi-image elements only | Supported: Multi-image elements only | Supported: Multi-image elements only | - |
| Resolution | - | 2K, 4K, 8K | 1K, 2K | 1K, 2K, 4K | 1K, 2K | 1K, 2K |
| Aspect Ratio | - | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, and auto. Defaults to auto. | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, and 21:9. Defaults to 16:9; auto is not supported. | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, and auto. Defaults to 16:9. | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, and auto. Defaults to 16:9. | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, and 21:9. Defaults to 16:9; auto is not supported. |
| Output Images | - | 1–9 images: Single image mode outputs independent images that do not form a related series. | 1–9 images: Outputs 1–9 independent images per request; defaults to 1. | 1–9 images: Outputs 1–9 independent images per request; defaults to 1. | 1–9 images: Outputs 1–9 independent images per request; defaults to 1. | 1–9 images: Outputs 1–9 independent images per request; defaults to 1. |

## Series Image Generation

Generate a series of related images with a consistent style in one request.

| Capability | Description | Kling Image 4.0 | Kling Image 3.0 | Kling Image 3.0 Omni | Kling Image O1 | Kling Image 2.1 |
| --- | --- | --- | --- | --- | --- | --- |
| Text to Image | - | Supported: Generates a series of related images; a prompt is required. | - | - | - | - |
| Image to Image | - | Supported: Generates 2–10 images or auto; defaults to 4, and a prompt is required. A series consists of related images. | - | Supported | - | - |
| Prompt Length | - | 50,000 / 21,000 characters: Prompt character limits (English-only / non-English-only) are 50,000 / 21,000 for up to 7 reference images and elements combined, and 10,000 / 4,200 for 8–10 combined. Mixed-language prompts must satisfy: English character count / applicable English limit + non-English character count / applicable non-English limit ≤ 1. | - | 2,500 characters: The prompt limit is 2,500 characters regardless of language. | - | - |
| Reference Input Limit | - | 10: Up to 10 reference images and elements combined. Supported image formats: .jpg/.jpeg/.png. Each image file must be 30 MB or smaller, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | - | 10: Up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | - | - |
| Element Library Reference | - | Supported: Multi-image elements only | - | Supported: Multi-image elements only | - | - |
| Resolution | - | 2K, 4K, 8K | - | 1K, 2K, 4K | - | - |
| Aspect Ratio | - | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, and auto. Defaults to auto. | - | Supported: Supports 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, and auto. Defaults to 16:9. | - | - |
| Output Images | - | 2–10 images / auto: Defaults to 4; auto determines the number of images based on the input. | - | 2–9 images / auto: Defaults to 4. | - | - |

## Long Image Generation

Generate one complete long image per request, for ecommerce product detail pages and webpage design.

| Capability | Description | Kling Image 4.0 | Kling Image 3.0 | Kling Image 3.0 Omni | Kling Image O1 | Kling Image 2.1 |
| --- | --- | --- | --- | --- | --- | --- |
| Ecommerce Detail Page · Image to Image | - | Supported: Ecommerce product detail pages support image to image only, not text to image. Provide product reference images and a prompt to output 1 complete long image. | - | - | - | - |
| Webpage Design · Text to Image | - | Supported: Generates 1 complete long webpage design image from a prompt. | - | - | - | - |
| Webpage Design · Image to Image | - | Supported: Generates 1 complete long webpage design image from a style reference image, a subject reference image, and a prompt. | - | - | - | - |
| Prompt Length | - | 166,000 / 71,000 characters: Up to 166,000 characters for English-only input and 71,000 characters for non-English-only input. Mixed input must satisfy: English characters ÷ 166,000 + non-English characters ÷ 71,000 ≤ 1. | - | - | - | - |
| Reference Image Limit | - | Ecommerce page: 3<br>Webpage design: 2: Ecommerce product detail page: 1–3 product reference images are required. Webpage design: a prompt alone is enough, or you can add a style reference image and a subject reference image, up to 1 of each and 2 in total. | - | - | - | - |
| Element Library Reference | - | Not supported: Long images do not support selecting materials from the element library. | - | - | - | - |
| Resolution | - | 1K, 2K | - | - | - | - |
| Aspect Ratio | - | Not selectable: Long images do not offer aspect ratio options and do not use the aspect ratio values of single images or image series. | - | - | - | - |
| Output Images | - | 1 image: Outputs 1 complete long image. | - | - | - | - |
| Ecommerce Detail Page Length | - | Long / Medium / Short: Long, medium, and short are available only for ecommerce product detail pages; webpage design does not offer this option. | - | - | - | - |

## Reference and Control

| Capability | Description | Kling Image 4.0 | Kling Image 3.0 | Kling Image 3.0 Omni | Kling Image O1 | Kling Image 2.1 |
| --- | --- | --- | --- | --- | --- | --- |
| Multi-image to Image | - | Supported: Single images and image series: up to 10 image and element references combined. Long images: ecommerce product detail pages require reference images, up to 3. Webpage design can use a prompt only, or add a style reference image and a subject reference image, up to 1 of each and 2 in total. Long images do not support element library references. Each reference image must be 30 MB or smaller, with an aspect ratio of 2:5–5:2. | Not Supported: Supports up to 1 reference image only; element library materials can also be referenced, up to 10 images and elements combined. | Supported: Up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | Supported: Up to 10 images and elements combined. Reference images support JPG, JPEG, and PNG, up to 10 MB each, with width and height of at least 300 px and an aspect ratio of 2:5–5:2. | Supported |
| Character Feature Reference | - | Not Supported: No dedicated legacy character reference mode; describe character requirements with general references and the prompt. | Not Supported | Not Supported | Not Supported | Supported: Supports character feature reference with adjustable reference strength; face reference strength applies only in character feature reference mode. |
| Face Feature Reference | - | Not Supported: No legacy face similarity parameter; describe person requirements with general image references and the prompt. | Not Supported | Not Supported | Not Supported | Supported: Supports face reference; the uploaded image must contain exactly 1 face. |
| Style Training | - | Not Supported: Styles can be expressed with reference images and prompts. | Not Supported | Not Supported | Not Supported | Not Supported |

## Other Capabilities

| Capability | Scope | Description |
| --- | --- | --- |
| Outpainting | All model versions | Supports expand content based on existing images |
