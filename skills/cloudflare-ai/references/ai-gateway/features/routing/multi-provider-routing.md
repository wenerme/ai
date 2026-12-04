---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Let AI Gateway send a request to any provider that serves the requested model, and choose which providers a request uses and in which order.
title: Multi-provider routing
image: https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/og.png?v=81172ba8b5671d51
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Multi-provider routing

Many models are served by more than one provider. For example, Anthropic Claude models are available from Anthropic and from Google Vertex AI. With multi-provider routing, AI Gateway can send a request for a model to any provider that serves it. If one provider fails or is unhealthy, AI Gateway can use another.

To find the providers that serve a model, open the model in the [AI model catalog](https://developers.cloudflare.com/ai/models/). The **Providers** section lists each provider, its ID, and its prices.

## How multi-provider routing works

Each model has a primary provider, usually the company that built the model. For example, the primary provider for `anthropic/claude-opus-5.5` is Anthropic.

- **When multi-provider routing is on**, a request for the model can use every provider that serves it.
- **When multi-provider routing is off**, a request for the model uses only its primary provider. Other providers that serve the model do not receive traffic from the gateway.

Multi-provider routing is on by default for gateways created on or after December 9, 2026. Gateways created before then have it off until you turn it on.

The setting does not apply to:

- **Requests that name providers.** A request that sets the [`cf-aig-allowed-providers`](#choose-providers-for-a-request) header can use the providers it names, whether the setting is on or off.
- **[Model aliases](https://developers.cloudflare.com/ai-gateway/features/routing/model-aliases/).** An alias can use every provider of its models.

## Turn on multi-provider routing

1. In the Cloudflare dashboard, go to **AI** > **AI Gateway**. [Go to **AI Gateway** ↗](https://dash.cloudflare.com/?to=/:account/ai/ai-gateway)
2. Select your gateway, then go to **Settings**.
3. Turn on **Multi-Provider Routing**.
4. Select **Save**.

To use the API, set `multiprovider_enabled` to `true` in the request body of a [`PUT` request to update the gateway](https://developers.cloudflare.com/api/resources/ai_gateway/methods/update/):

```json
{
	"multiprovider_enabled": true
}
```

## Choose providers for a request

Use these request headers to control which providers a request uses:

| Header | Value | Effect |
| --- | --- | --- |
| `cf-aig-allowed-providers` | A comma-separated list of provider IDs, such as `groq,fireworks` | Use only these providers. If none of them serve the model, AI Gateway returns a `400` error. |
| `cf-aig-provider-order` | A comma-separated list of provider IDs, such as `groq,workers-ai` | Try these providers first, in this order. List each provider once. |
| `cf-aig-provider-sort` | `price` | Order the providers that `cf-aig-provider-order` does not list by their input and output token price, lowest first. Providers without a price keep their default order. |

For provider IDs, use the IDs in the **Providers** section of the model's page in the [AI model catalog](https://developers.cloudflare.com/ai/models/).

The provider order (`cf-aig-provider-order`) is a preference:

- It does not remove providers from the pool, so AI Gateway can still fall back to an unlisted provider.
- It does not add providers that the gateway does not allow. On a gateway with multi-provider routing off, use `cf-aig-allowed-providers` to reach a provider that is not a primary provider.
- AI Gateway can still choose a different provider if the preferred one is unhealthy.

### Example

`anthropic/claude-haiku-5.5` is available from Anthropic and Google Vertex AI. On a gateway with multi-provider routing on, this request tries Google Vertex AI first, and falls back to Anthropic:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --header "cf-aig-provider-order: google-vertex-ai" \
  --data '{
    "model": "anthropic/claude-haiku-5.5",
    "messages": [{ "role": "user", "content": "Reply with a short greeting." }],
    "max_tokens": 128
  }'
```

If your client cannot set request headers, use the `/ai/run` endpoint and put the headers in `options.extraHeaders` in the request body:

```json
{
	"model": "anthropic/claude-haiku-5.5",
	"input": {
		"messages": [{ "role": "user", "content": "Reply with a short greeting." }],
		"max_tokens": 128
	},
	"options": {
		"extraHeaders": {
			"cf-aig-provider-order": "google-vertex-ai"
		}
	}
}
```

## Check which provider served a request

The response does not include the provider. To find it, look up the request in your [gateway logs](https://developers.cloudflare.com/ai-gateway/observability/logging/). The `provider` field shows the provider that served the request. Use the `cf-aig-log-id` response header to find the log entry.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/#page","headline":"Multi-provider routing","description":"Let AI Gateway send a request to any provider that serves the requested model, and choose which providers a request uses and in which order.","url":"https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/og.png?v=81172ba8b5671d51","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
