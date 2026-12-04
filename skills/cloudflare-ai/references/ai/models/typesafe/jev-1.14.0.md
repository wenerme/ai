---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Jev (1.14) is TypeSafe's decision model for structured evaluation. Classify inputs and score decisions using typed questions, probabilities, and confidence.
title: Jev 1.14
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Typesafe logo](https://examples.aig.cloudflare.com/provider-icons/typesafe/brand-25f046d7fbaf0225.svg)![Typesafe logo](https://examples.aig.cloudflare.com/provider-icons/typesafe/brand-dark-3ff01612750a1a44.svg)

# Jev 1.14

Text Generation • Typesafe

Model ID

`typesafe/jev-1.14.0` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

Jev (1.14) is TypeSafe's decision model for structured evaluation. Classify inputs and score decisions using typed questions, probabilities, and confidence.

Learn how question types, probabilities, and confidence work in [Decision models](https://developers.cloudflare.com/workers-ai/concepts/decision-models/).

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 32,000 tokens |
| Terms and License | [link ↗](https://docs.typesafe.ai/legal.md) |
| More information | [link ↗](https://docs.typesafe.ai/models.md) |
| Zero data retention | Yes |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Output |
| --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/typesafe/brand-25f046d7fbaf0225.svg)![](https://examples.aig.cloudflare.com/provider-icons/typesafe/brand-dark-3ff01612750a1a44.svg) [Typesafe ↗](https://typesafe.ai/) | `typesafe` | $0.042 | $0.00 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'typesafe/jev-1.14.0',
  {
    state: { photo: 'black-rectangle' },
    assets: {
      'black-rectangle': {
        type: 'image',
        format: 'png',
        data_base64:
          'iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC',
      },
    },
    questions: { visible: { type: 'noul', instructions: 'Is there a black rectangle in `photo`?' } },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "typesafe/jev-1.14.0",
  "input": {
    "state": {
      "photo": "black-rectangle"
    },
    "assets": {
      "black-rectangle": {
        "type": "image",
        "format": "png",
        "data_base64": "iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC"
      }
    },
    "questions": {
      "visible": {
        "type": "noul",
        "instructions": "Is there a black rectangle in `photo`?"
      }
    }
  }
}'
```

```json
{
  "model": "jev-1.14.0",
  "answers": {
    "visible": {
      "type": "noul",
      "noul": 0.95
    }
  },
  "usage": {
    "input_tokens": 489,
    "output_tokens": 20
  }
}
```

## Examples

<details>

<summary>**Beta image instructions** — Beta image input: compare a referenced image in instructions</summary>



```ts
const response = await env.AI.run(
  'typesafe/jev-1.14.0',
  {
    state: 'A black rectangle image is attached as black-rectangle.',
    assets: {
      'black-rectangle': {
        type: 'image',
        format: 'png',
        data_base64:
          'iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC',
      },
    },
    questions: {
      visible: { type: 'noul', instructions: 'Does black-rectangle contain a black rectangle?' },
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
  "model": "typesafe/jev-1.14.0",
  "input": {
    "state": "A black rectangle image is attached as black-rectangle.",
    "assets": {
      "black-rectangle": {
        "type": "image",
        "format": "png",
        "data_base64": "iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC"
      }
    },
    "questions": {
      "visible": {
        "type": "noul",
        "instructions": "Does black-rectangle contain a black rectangle?"
      }
    }
  }
}'
```

```json
{
  "model": "jev-1.14.0",
  "answers": {
    "visible": {
      "type": "noul",
      "noul": 0.98
    }
  },
  "usage": {
    "input_tokens": 694,
    "output_tokens": 20
  }
}
```

</details>

<details>

<summary>**Beta Box detection** — Beta Box question: locate the black rectangle</summary>



```ts
const response = await env.AI.run(
  'typesafe/jev-1.14.0',
  {
    state: { photo: 'black-rectangle' },
    assets: {
      'black-rectangle': {
        type: 'image',
        format: 'png',
        data_base64:
          'iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC',
      },
    },
    questions: { rectangle: { type: 'box', instructions: 'Find the black rectangle in `photo`' } },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "typesafe/jev-1.14.0",
  "input": {
    "state": {
      "photo": "black-rectangle"
    },
    "assets": {
      "black-rectangle": {
        "type": "image",
        "format": "png",
        "data_base64": "iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC"
      }
    },
    "questions": {
      "rectangle": {
        "type": "box",
        "instructions": "Find the black rectangle in `photo`"
      }
    }
  }
}'
```

```json
{
  "model": "jev-1.14.0",
  "answers": {
    "rectangle": {
      "type": "box",
      "box": {
        "top": 0.23,
        "bottom": 0.83,
        "left": 0.14,
        "right": 0.76
      },
      "confidence": 0.74
    }
  },
  "usage": {
    "input_tokens": 487,
    "output_tokens": 20
  }
}
```

</details>

<details>

<summary>**Beta Box with visibility check** — Beta Box question: pair location with a visibility check</summary>



```ts
const response = await env.AI.run(
  'typesafe/jev-1.14.0',
  {
    state: { photo: 'black-rectangle' },
    assets: {
      'black-rectangle': {
        type: 'image',
        format: 'png',
        data_base64:
          'iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC',
      },
    },
    questions: {
      visible: { type: 'noul', instructions: 'Is there a black rectangle in `photo`?' },
      rectangle: { type: 'box', instructions: 'Find the black rectangle in `photo`' },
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
  "model": "typesafe/jev-1.14.0",
  "input": {
    "state": {
      "photo": "black-rectangle"
    },
    "assets": {
      "black-rectangle": {
        "type": "image",
        "format": "png",
        "data_base64": "iVBORw0KGgoAAAANSUhEUgAAARgAAAEYAQAAAACv9dQhAAAATklEQVR42u3ZoQ3AMAADwU8X6f47RkpJigqKI52pD5l6rH5zxTAMwzAMwzBMVWtnfpr7rWzIMAzDMAzDMAzDMMzpZvgQGYZhGIZhGKaqB4heFTaRz7VhAAAAAElFTkSuQmCC"
      }
    },
    "questions": {
      "visible": {
        "type": "noul",
        "instructions": "Is there a black rectangle in `photo`?"
      },
      "rectangle": {
        "type": "box",
        "instructions": "Find the black rectangle in `photo`"
      }
    }
  }
}'
```

```json
{
  "model": "jev-1.14.0",
  "answers": {
    "visible": {
      "type": "noul",
      "noul": 0.95
    },
    "rectangle": {
      "type": "box",
      "box": {
        "top": 0.24,
        "bottom": 0.81,
        "left": 0.15,
        "right": 0.74
      },
      "confidence": 0.74
    }
  },
  "usage": {
    "input_tokens": 504,
    "output_tokens": 36
  }
}
```

</details>

## Parameters

▶state

`one of`required

▶assets{}

`object`

▶questions{}

`object`required

model

`string`minLength: 1

▶answers{}

`object`

▶usage{}

`object`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/typesafe/jev-1.14.0/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/typesafe/jev-1.14.0/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/typesafe/jev-1.14.0/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/typesafe/jev-1.14.0/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/typesafe/jev-1.14.0/#page","headline":"Jev 1.14","description":"Jev (1.14) is TypeSafe's decision model for structured evaluation. Classify inputs and score decisions using typed questions, probabilities, and confidence.","url":"https://developers.cloudflare.com/ai/models/typesafe/jev-1.14.0/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
