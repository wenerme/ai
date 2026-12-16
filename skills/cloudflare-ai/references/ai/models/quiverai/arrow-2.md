---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Arrow 2 is QuiverAI's vector model. It writes clean, editable SVG code from a text prompt, optionally guided by up to 14 reference images, for icons, logos and illustrations.
title: Arrow 2
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

q

# Arrow 2

Text-to-Image • quiverai

Model ID

`quiverai/arrow-2` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party

Arrow 2 is QuiverAI's vector model. It writes clean, editable SVG code from a text prompt, optionally guided by up to 14 reference images, for icons, logos and illustrations.

| Model Info | |
| --- | --- |
| More information | [link ↗](https://docs.quiver.ai/models) |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Cache write | Output |
| --- | --- | --- | --- | --- | --- |
| quiverai | `quiverai` | $4.00 | $0.40 | $5.00 | $20.00 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'quiverai/arrow-2',
  { prompt: 'a minimalist fox head app icon, orange and white' },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "quiverai/arrow-2",
  "input": {
    "prompt": "a minimalist fox head app icon, orange and white"
  }
}'
```

![App Icon](https://examples.aig.cloudflare.com/quiverai/arrow-2/app-icon.svg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/quiverai/arrow-2/app-icon.svg"
  }
}
```

## Examples

<details>

<summary>**Logo with Instructions** — Keep the subject and the style apart with `instructions`.</summary>



```ts
const response = await env.AI.run(
  'quiverai/arrow-2',
  {
    prompt: 'a coffee shop logo with a steaming cup',
    instructions: 'two colors only, thick strokes, no gradients',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "quiverai/arrow-2",
  "input": {
    "prompt": "a coffee shop logo with a steaming cup",
    "instructions": "two colors only, thick strokes, no gradients"
  }
}'
```

![Logo with Instructions](https://examples.aig.cloudflare.com/quiverai/arrow-2/logo-with-instructions.svg)

```json
{
  "state": "Completed",
  "result": {
    "image": "https://examples.aig.cloudflare.com/quiverai/arrow-2/logo-with-instructions.svg"
  }
}
```

</details>

## Parameters

prompt

`string`requiredminLength: 1What the SVG should show.

instructions

`string`Style guidance, kept separate from the subject in \`prompt\`.

▶references\[]

`array`maxItems: 14Up to 14 reference images, as public http(s) URLs or base64 data URIs.

reasoning\_effort

`string`enum: low, medium, high, xhighHow much the model reasons before drawing.

max\_output\_tokens

`integer`minimum: 1maximum: 65536Upper bound on output tokens, including reasoning.

temperature

`number`minimum: 0maximum: 2Sampling temperature.

top\_p

`number`exclusiveMinimum: 0maximum: 1Nucleus sampling probability mass.

presence\_penalty

`number`minimum: -2maximum: 2Penalizes tokens that have already appeared.

image

`string`URL of the generated SVG.

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/quiverai/arrow-2/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/quiverai/arrow-2/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/quiverai/arrow-2/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/quiverai/arrow-2/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/quiverai/arrow-2/#page","headline":"Arrow 2","description":"Arrow 2 is QuiverAI's vector model. It writes clean, editable SVG code from a text prompt, optionally guided by up to 14 reference images, for icons, logos and illustrations.","url":"https://developers.cloudflare.com/ai/models/quiverai/arrow-2/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
