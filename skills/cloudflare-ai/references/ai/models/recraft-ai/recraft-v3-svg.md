---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Recraft V3 SVG generates scalable vector graphics (SVG) from text, with Recraft V3's accurate text rendering and the ability to place words at exact positions. Use it for logos, badges, icons and illustrations that stay sharp at any size.
title: Recraft V3 SVG
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Recraft logo](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-1b3d47c3b3ee6b3e.svg)![Recraft logo](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-dark-2a4a6096466e4efb.svg)

# Recraft V3 SVG

Text-to-Image • Recraft

Model ID

`recraft-ai/recraft-v3-svg` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Recraft V3 SVG generates scalable vector graphics (SVG) from text, with Recraft V3's accurate text rendering and the ability to place words at exact positions. Use it for logos, badges, icons and illustrations that stay sharp at any size.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://www.recraft.ai/docs/api-reference/models/recraft-v3) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-1b3d47c3b3ee6b3e.svg)![](https://examples.aig.cloudflare.com/provider-icons/recraft/brand-dark-2a4a6096466e4efb.svg) [Recraft ↗](https://www.recraft.ai/) | `recraft` | <ul><li>Per image: $0.08</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'recraft-ai/recraft-v3-svg',
  {
    prompt:
      'minimal logo for a coffee roastery: a single coffee bean inside a thin circle, flat colors',
    style: 'Vector art',
    text_layout: [
      {
        text: 'EMBER',
        bbox: [
          [0.25, 0.72],
          [0.75, 0.72],
          [0.75, 0.82],
          [0.25, 0.82],
        ],
      },
      {
        text: 'ROASTERS',
        bbox: [
          [0.3, 0.84],
          [0.7, 0.84],
          [0.7, 0.9],
          [0.3, 0.9],
        ],
      },
    ],
    controls: {
      colors: [{ rgb: [92, 51, 23] }, { rgb: [214, 124, 48] }],
      background_color: { rgb: [250, 245, 235] },
    },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "recraft-ai/recraft-v3-svg",
  "input": {
    "prompt": "minimal logo for a coffee roastery: a single coffee bean inside a thin circle, flat colors",
    "style": "Vector art",
    "text_layout": [
      {
        "text": "EMBER",
        "bbox": [
          [
            0.25,
            0.72
          ],
          [
            0.75,
            0.72
          ],
          [
            0.75,
            0.82
          ],
          [
            0.25,
            0.82
          ]
        ]
      },
      {
        "text": "ROASTERS",
        "bbox": [
          [
            0.3,
            0.84
          ],
          [
            0.7,
            0.84
          ],
          [
            0.7,
            0.9
          ],
          [
            0.3,
            0.9
          ]
        ]
      }
    ],
    "controls": {
      "colors": [
        {
          "rgb": [
            92,
            51,
            23
          ]
        },
        {
          "rgb": [
            214,
            124,
            48
          ]
        }
      ],
      "background_color": {
        "rgb": [
          250,
          245,
          235
        ]
      }
    }
  }
}'
```

![Logo with Exact Text Placement](https://examples.aig.cloudflare.com/recraft-ai/recraft-v3-svg/logo-with-exact-text-placement.svg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/recraft-ai/recraft-v3-svg/logo-with-exact-text-placement.svg"
  }
}
```

## Examples

<details>

<summary>**Badge in Brand Colors** — Lock the palette to your brand colors and keep text out with a negative prompt.</summary>



```ts
const response = await env.AI.run(
  'recraft-ai/recraft-v3-svg',
  {
    prompt: 'mountain landscape badge with a winding river and pine trees',
    negative_prompt: 'text, letters',
    style: 'Vector art',
    controls: { colors: [{ rgb: [29, 53, 87] }, { rgb: [69, 123, 157] }, { rgb: [230, 57, 70] }] },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "recraft-ai/recraft-v3-svg",
  "input": {
    "prompt": "mountain landscape badge with a winding river and pine trees",
    "negative_prompt": "text, letters",
    "style": "Vector art",
    "controls": {
      "colors": [
        {
          "rgb": [
            29,
            53,
            87
          ]
        },
        {
          "rgb": [
            69,
            123,
            157
          ]
        },
        {
          "rgb": [
            230,
            57,
            70
          ]
        }
      ]
    }
  }
}'
```

![Badge in Brand Colors](https://examples.aig.cloudflare.com/recraft-ai/recraft-v3-svg/badge-in-brand-colors.svg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/recraft-ai/recraft-v3-svg/badge-in-brand-colors.svg"
  }
}
```

</details>

<details>

<summary>**Line Art Illustration** — A curated vector style: clean single-weight line art, ready for print or the web.</summary>



```ts
const response = await env.AI.run(
  'recraft-ai/recraft-v3-svg',
  {
    prompt: 'botanical illustration of a monstera leaf with a small hummingbird',
    style: 'Line art',
    size: '1:1',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "recraft-ai/recraft-v3-svg",
  "input": {
    "prompt": "botanical illustration of a monstera leaf with a small hummingbird",
    "style": "Line art",
    "size": "1:1"
  }
}'
```

![Line Art Illustration](https://examples.aig.cloudflare.com/recraft-ai/recraft-v3-svg/line-art-illustration.svg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/recraft-ai/recraft-v3-svg/line-art-illustration.svg"
  }
}
```

</details>

## Parameters

prompt

`string`requiredminLength: 1maxLength: 1000What to generate. Up to 1,000 characters.

negative\_prompt

`string`maxLength: 1000What the image must not contain.

style

`string`enum: Vector art, Line art, Linocut, Color blobs, Engraving, Bold stroke, Chemistry, Colored stencil, Cosmics, Cutout, Depressive, Editorial, Emotional flat, Marker outline, Mosaic, Naivector, Roundish flat, Segmented Colors, Sharp contrast, Thin, Vector Photo, Vivid shapes, Seamless VectorA Recraft V3 Vector curated style. Defaults to "Vector art".

size

`string`pattern: ^(\\d+:\\d+|\\d+x\\d+)$Aspect ratio (e.g. "1:1", "16:9") or exact size (e.g. "1024x1024"). Picked from the prompt when omitted.

random\_seed

`integer`minimum: 0maximum: 9007199254740991Seed for reproducible results.

▶text\_layout\[]

`array`maxItems: 10Words and where to place them: each bbox is four \[x, y] points from (0, 0) top-left to (1, 1) bottom-right.

▶controls{}

`object`

image

`string`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-v3-svg/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-v3-svg/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-v3-svg/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/recraft-ai/recraft-v3-svg/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/recraft-ai/recraft-v3-svg/#page","headline":"Recraft V3 SVG","description":"Recraft V3 SVG generates scalable vector graphics (SVG) from text, with Recraft V3's accurate text rendering and the ability to place words at exact positions. Use it for logos, badges, icons and illustrations that stay sharp at any size.","url":"https://developers.cloudflare.com/ai/models/recraft-ai/recraft-v3-svg/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
