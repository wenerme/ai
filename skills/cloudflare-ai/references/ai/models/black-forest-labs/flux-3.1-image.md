---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Generate and edit images with FLUX 3.1 Image. Choose fast or quality mode, work with up to 10 reference images, control layout with bounding boxes, and make local edits with painted masks.
title: FLUX 3.1 Image
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Black Forest Labs logo](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-cab96c2ab01e195d.svg)![Black Forest Labs logo](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-dark-7edcf11d64fc5132.svg)

# FLUX 3.1 Image

Text-to-Image • Black Forest Labs

Model ID

`black-forest-labs/flux-3.1-image` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Generate and edit images with FLUX 3.1 Image. Choose fast or quality mode, work with up to 10 reference images, control layout with bounding boxes, and make local edits with painted masks.

| Model Info | |
| --- | --- |
| Terms and License | [link ↗](https://blackforestlabs.ai/terms-of-service/) |
| More information | [link ↗](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-cab96c2ab01e195d.svg)![](https://examples.aig.cloudflare.com/provider-icons/black-forest-labs/brand-dark-7edcf11d64fc5132.svg) [Black Forest Labs ↗](https://blackforestlabs.ai/) | `black-forest-labs` | <ul><li>Per provider unit: $0.01</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'Ultra-wide cinematic shot of a fog-drenched coastal highway at dawn, cliffs on one side, turquoise sea on the other, a single vintage car with headlights on, soft golden rim light',
    aspect_ratio: '21:9',
    resolution: '2k',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Ultra-wide cinematic shot of a fog-drenched coastal highway at dawn, cliffs on one side, turquoise sea on the other, a single vintage car with headlights on, soft golden rim light",
    "aspect_ratio": "21:9",
    "resolution": "2k"
  }
}'
```

![Cinematic Coastal Highway](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/cinematic-coastal-highway.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/cinematic-coastal-highway.jpg"
  }
}
```

## Examples

<details>

<summary>**Turn Summer Into Winter** — Edit a lakeside scene while retaining the composition and the aspect ratio of the first reference.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'Make it a winter night: snow on the roof, the dock and the trees, the lake is frozen, warm yellow light glowing in the cabin windows.',
    images: [
      'https://cdn.sanity.io/images/2gpum2i6/production/ae68491f9136ce25fc5c8d91830a778d73340c10-1800x1350.webp',
    ],
    aspect_ratio: 'match_first_image',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Make it a winter night: snow on the roof, the dock and the trees, the lake is frozen, warm yellow light glowing in the cabin windows.",
    "images": [
      "https://cdn.sanity.io/images/2gpum2i6/production/ae68491f9136ce25fc5c8d91830a778d73340c10-1800x1350.webp"
    ],
    "aspect_ratio": "match_first_image"
  }
}'
```

![Turn Summer Into Winter](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/turn-summer-into-winter.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/turn-summer-into-winter.jpg"
  }
}
```

</details>

<details>

<summary>**Transfer a Style With Two References** — Use the first reference for content and the second for visual style.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt: 'Turn Image 1 in the Style of Image 2',
    images: [
      'https://cdn.sanity.io/images/2gpum2i6/production/ababcf5c9cf86074d71c92d6362ff63545d90661-1800x1201.webp',
      'https://cdn.sanity.io/images/2gpum2i6/production/dc642f5b01040c4afc46c1b4f8c4945152932683-1350x1800.webp',
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Turn Image 1 in the Style of Image 2",
    "images": [
      "https://cdn.sanity.io/images/2gpum2i6/production/ababcf5c9cf86074d71c92d6362ff63545d90661-1800x1201.webp",
      "https://cdn.sanity.io/images/2gpum2i6/production/dc642f5b01040c4afc46c1b4f8c4945152932683-1350x1800.webp"
    ]
  }
}'
```

![Transfer a Style With Two References](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/transfer-a-style-with-two-references.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/transfer-a-style-with-two-references.jpg"
  }
}
```

</details>

<details>

<summary>**Exact-Size Banner** — Request a 2560 × 1080 JPEG without relying on a resolution preset.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'Panoramic banner of a quiet alpine lake at sunrise, mirror-still water reflecting snow-capped peaks, a red wooden boathouse on the left shore, thin mist over the water',
    width: 2560,
    height: 1080,
    output_format: 'jpeg',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Panoramic banner of a quiet alpine lake at sunrise, mirror-still water reflecting snow-capped peaks, a red wooden boathouse on the left shore, thin mist over the water",
    "width": 2560,
    "height": 1080,
    "output_format": "jpeg"
  }
}'
```

![Exact-Size Banner](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/exact-size-banner.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/exact-size-banner.jpg"
  }
}
```

</details>

<details>

<summary>**Place Elements With Bounding Boxes** — Anchor the background and silhouette with normalized [y_min, x_min, y_max, x_max] coordinates.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'Minimalist graphic illustration featuring a black silhouette of a person <silhouette_1> centered against a solid, vibrant chartreuse background <background_1>. The figure is captured in a dynamic, mid-stride running pose, facing toward the left side of the frame, mimicking a screen-printed or risograph aesthetic.',
    aspect_ratio: '1:1',
    bounding_boxes: [
      {
        id: 'background_1',
        bbox: [0, 0, 1, 1],
        desc: 'A flat field of neon yellow-green with a subtle, tactile paper texture and fine, organic grain.',
      },
      {
        id: 'silhouette_1',
        bbox: [0.15, 0.15, 0.85, 0.85],
        desc: 'A black silhouette of a person in motion, made of a dense, stippled texture like ink on paper. The trailing edges dissolve into a spray of coarse, square pixels and scattered dots.',
      },
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Minimalist graphic illustration featuring a black silhouette of a person <silhouette_1> centered against a solid, vibrant chartreuse background <background_1>. The figure is captured in a dynamic, mid-stride running pose, facing toward the left side of the frame, mimicking a screen-printed or risograph aesthetic.",
    "aspect_ratio": "1:1",
    "bounding_boxes": [
      {
        "id": "background_1",
        "bbox": [
          0,
          0,
          1,
          1
        ],
        "desc": "A flat field of neon yellow-green with a subtle, tactile paper texture and fine, organic grain."
      },
      {
        "id": "silhouette_1",
        "bbox": [
          0.15,
          0.15,
          0.85,
          0.85
        ],
        "desc": "A black silhouette of a person in motion, made of a dense, stippled texture like ink on paper. The trailing edges dissolve into a spray of coarse, square pixels and scattered dots."
      }
    ]
  }
}'
```

![Place Elements With Bounding Boxes](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/place-elements-with-bounding-boxes.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/place-elements-with-bounding-boxes.jpg"
  }
}
```

</details>

<details>

<summary>**Move One Object, Keep Another Fixed** — Use source and target boxes to move the knitted figure without moving the needle.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'In <ref_image_0>, move the miniature grey amigurumi knight figure <knight_1> upwards and to the left along the yarn cliff. Leave the polished steel tapestry needle <needle_1> in its original position in the air. Keep the rest of the image unchanged.',
    images: [
      'https://cdn.sanity.io/images/2gpum2i6/production/aa7b28af831835fcef86e770262c8c30fa308c2c-1360x768.webp',
    ],
    bounding_boxes: [
      {
        id: 'knight_1',
        from: 'ref_image_0',
        src_bbox: [0.5, 0.15, 0.85, 0.35],
        tgt_bbox: [0.194, 0.055, 0.544, 0.255],
        desc: 'A miniature amigurumi knight crocheted from thick grey woolen yarn, with a rounded helmet and tiny stubby arms reaching upwards.',
      },
      {
        id: 'needle_1',
        from: 'ref_image_0',
        src_bbox: [0.42, 0.25, 0.55, 0.45],
        tgt_bbox: [0.42, 0.25, 0.55, 0.45],
        desc: 'An oversized polished steel tapestry needle with a blunt tip and an elongated eye.',
      },
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "In <ref_image_0>, move the miniature grey amigurumi knight figure <knight_1> upwards and to the left along the yarn cliff. Leave the polished steel tapestry needle <needle_1> in its original position in the air. Keep the rest of the image unchanged.",
    "images": [
      "https://cdn.sanity.io/images/2gpum2i6/production/aa7b28af831835fcef86e770262c8c30fa308c2c-1360x768.webp"
    ],
    "bounding_boxes": [
      {
        "id": "knight_1",
        "from": "ref_image_0",
        "src_bbox": [
          0.5,
          0.15,
          0.85,
          0.35
        ],
        "tgt_bbox": [
          0.194,
          0.055,
          0.544,
          0.255
        ],
        "desc": "A miniature amigurumi knight crocheted from thick grey woolen yarn, with a rounded helmet and tiny stubby arms reaching upwards."
      },
      {
        "id": "needle_1",
        "from": "ref_image_0",
        "src_bbox": [
          0.42,
          0.25,
          0.55,
          0.45
        ],
        "tgt_bbox": [
          0.42,
          0.25,
          0.55,
          0.45
        ],
        "desc": "An oversized polished steel tapestry needle with a blunt tip and an elongated eye."
      }
    ]
  }
}'
```

![Move One Object, Keep Another Fixed](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/move-one-object-keep-another-fixed.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/move-one-object-keep-another-fixed.jpg"
  }
}
```

</details>

<details>

<summary>**Repaint a Masked Region** — Paint a mural on the white portion of a mask and preserve the surrounding image and dimensions.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'Inside the painted mask on the red-brick wall, paint a bold modern geometric street mural in vibrant cobalt blue, warm ochre yellow, terracotta, and cream abstract curved shapes with matte brick-textured paint following the real mortar grooves. No text.',
    images: [
      'https://cdn.sanity.io/images/2gpum2i6/production/0aad450d25e80dad6b378c112a0d03d1c9871b9e-1732x1154.webp',
    ],
    mask: 'https://cdn.sanity.io/images/2gpum2i6/production/687f38e5809923bb5e69e80948030d3e9785c7fb-1732x1154.png',
    aspect_ratio: 'match_first_image',
    resolution: 'match_first_image',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Inside the painted mask on the red-brick wall, paint a bold modern geometric street mural in vibrant cobalt blue, warm ochre yellow, terracotta, and cream abstract curved shapes with matte brick-textured paint following the real mortar grooves. No text.",
    "images": [
      "https://cdn.sanity.io/images/2gpum2i6/production/0aad450d25e80dad6b378c112a0d03d1c9871b9e-1732x1154.webp"
    ],
    "mask": "https://cdn.sanity.io/images/2gpum2i6/production/687f38e5809923bb5e69e80948030d3e9785c7fb-1732x1154.png",
    "aspect_ratio": "match_first_image",
    "resolution": "match_first_image"
  }
}'
```

![Repaint a Masked Region](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/repaint-a-masked-region.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/repaint-a-masked-region.jpg"
  }
}
```

</details>

<details>

<summary>**Ground a Real Landmark** — Look up visual references for the Elbphilharmonie before generating a blue-hour photograph.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'The Elbphilharmonie in Hamburg at blue hour, seen from a harbour ferry, lights reflecting in the Elbe',
    aspect_ratio: '16:9',
    grounding: 'force',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "The Elbphilharmonie in Hamburg at blue hour, seen from a harbour ferry, lights reflecting in the Elbe",
    "aspect_ratio": "16:9",
    "grounding": "force"
  }
}'
```

![Ground a Real Landmark](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/ground-a-real-landmark.jpg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/ground-a-real-landmark.jpg"
  }
}
```

</details>

<details>

<summary>**Fast Portrait Preview** — Use fast mode to preview lighting and composition in a vertical 1MP PNG.</summary>



```ts
const response = await env.AI.run(
  'black-forest-labs/flux-3.1-image',
  {
    prompt:
      'Editorial portrait of a potter shaping a clay bowl beside a studio window, soft overcast light, terracotta dust, muted teal apron, and an uncluttered backdrop.',
    aspect_ratio: '4:5',
    resolution: '1MP',
    mode: 'fast',
    output_format: 'png',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "black-forest-labs/flux-3.1-image",
  "input": {
    "prompt": "Editorial portrait of a potter shaping a clay bowl beside a studio window, soft overcast light, terracotta dust, muted teal apron, and an uncluttered backdrop.",
    "aspect_ratio": "4:5",
    "resolution": "1MP",
    "mode": "fast",
    "output_format": "png"
  }
}'
```

![Fast Portrait Preview](https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/fast-portrait-preview.png)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/black-forest-labs/flux-3.1-image/fast-portrait-preview.png"
  }
}
```

</details>

## Parameters

prompt

`string`required

images

mask

`string | null`URL or base64 mask for the first image. White may change; black is kept.

aspect\_ratio

`string`enum: 21:9, 2:1, 16:9, 3:2, 7:5, 4:3, 5:4, 1:1, 4:5, 3:4, 5:7, 2:3, 9:16, 1:2, 9:21, match\_first\_image, auto

resolution

`string`enum: 1MP, 2MP, 4MP, 8MP, 12MP, 16MP, 1k, 2k, 4k, hd, fhd, qhd, uhd, match\_first\_image, auto

width

`integer | null`Exact width in pixels; set together with height.

height

`integer | null`Exact height in pixels; set together with width.

safety\_tolerance

`integer`minimum: 0maximum: 7Higher levels require BFL approval; defaults to 2.

grounding

`string`enum: auto, force, off

bounding\_boxes

`array | null`

version

`string`const: latest

mode

`string`enum: fast, quality

output\_format

`string`enum: jpeg, png

user

`string | null`

image

`string`format: uri

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-3.1-image/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-3.1-image/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-3.1-image/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/black-forest-labs/flux-3.1-image/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/black-forest-labs/flux-3.1-image/#page","headline":"FLUX 3.1 Image","description":"Generate and edit images with FLUX 3.1 Image. Choose fast or quality mode, work with up to 10 reference images, control layout with bounding boxes, and make local edits with painted masks.","url":"https://developers.cloudflare.com/ai/models/black-forest-labs/flux-3.1-image/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
