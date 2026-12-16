---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Send AI Gateway requests through a hostname that you own, such as ai.example.com.
title: Custom domains
image: https://developers.cloudflare.com/ai-gateway/configuration/custom-domains/og.png?v=d9ee606cc2f504ca
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Custom domains

Custom domains let you send AI Gateway requests through a hostname that you own, such as `ai.example.com`, instead of the default `gateway.ai.cloudflare.com` endpoint.

The hostname identifies your account and gateway, so you can omit the account ID and gateway ID from request URLs. Custom domains serve the same request formats as the [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), as well as provider-native routes and OpenAI-compatible `compat` routes.

Custom domains are also the foundation for [identity-aware controls with Cloudflare Access](https://developers.cloudflare.com/ai-gateway/configuration/cloudflare-access/), which let users authenticate with your identity provider before they can call your gateway.

## How it works

### REST API endpoints

The [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/) endpoints are available on your custom domain without the `/client/v4/accounts/{account_id}/ai` prefix:

| REST API endpoint | Custom domain endpoint | Format |
| --- | --- | --- |
| `POST /ai/run` | `https://ai.example.com/run` | Universal envelope |
| `POST /ai/v1/chat/completions` | `https://ai.example.com/v1/chat/completions` | OpenAI Chat Completions |
| `POST /ai/v1/responses` | `https://ai.example.com/v1/responses` | OpenAI Responses API |
| `POST /ai/v1/messages` | `https://ai.example.com/v1/messages` | Anthropic Messages API |

Request bodies and model names are the same as on the REST API. Because the hostname identifies the gateway, you do not need the `cf-aig-gateway-id` header.

This means you can point the OpenAI or Anthropic SDKs at your custom domain by setting the base URL to `https://ai.example.com/v1`.

### Provider-native endpoints

If your custom domain is `ai.example.com`, an OpenAI provider-native request uses:

```txt
https://ai.example.com/openai/v1/chat/completions
```

Instead of:

```txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/v1/chat/completions
```

The same applies to the OpenAI-compatible endpoint. For example, `https://ai.example.com/compat/chat/completions` routes through the same gateway using the `compat` route.

## Set up a custom domain in the dashboard

To add a custom domain:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **AI** > **AI Gateway**.
2. Select the gateway you want to configure.
3. Go to the **Domains** tab.
4. Select **Add Domain** and enter the hostname you want to use. Optionally, choose a subdomain.
5. AI Gateway automatically creates the DNS record in the dashboard.

After the domain is set up, you can send requests to it. To require users to authenticate before they can call the gateway, [set up Cloudflare Access on the domain](https://developers.cloudflare.com/ai-gateway/configuration/cloudflare-access/).

## Set up a custom domain via API

You can also create, list, get, and delete custom domains through the [Cloudflare API](https://developers.cloudflare.com/api/ai-gateway/custom-domains/).

Unlike the dashboard, the API does not create the DNS record for you. After you create the custom domain, create a proxied CNAME record in the zone that owns your hostname. Set `content` to the `cname_target` returned when you created the custom domain.

```bash
curl "https://api.cloudflare.com/client/v4/zones/%7Bzone_id%7D/dns_records" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"type": "CNAME",
		"name": "ai",
		"content": "<cname-target>",
		"proxied": true
	}'
```

The custom domain remains in `pending_dcv` until domain control validation completes.

## Example requests

Send requests to the custom domain without the account ID or gateway ID in the path. If your gateway requires [authentication](https://developers.cloudflare.com/ai-gateway/configuration/authentication/), pass your AI Gateway token in the `Authorization` header or the `cf-aig-authorization` header.

### REST API format

```bash
curl -X POST "https://ai.example.com/v1/chat/completions" \
  --header "Authorization: Bearer $CF_AIG_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "model": "openai/gpt-6-luna",
    "messages": [
      {
        "role": "user",
        "content": "What is Cloudflare?"
      }
    ]
  }'
```

Using the OpenAI SDK:

```javascript
import OpenAI from "openai";

const openai = new OpenAI({
	apiKey: CF_AIG_TOKEN,
	baseURL: "https://ai.example.com/v1",
});

const response = await openai.chat.completions.create({
	model: "openai/gpt-6-luna",
	messages: [{ role: "user", content: "What is Cloudflare?" }],
});
```

### Provider-native format

```bash
curl -X POST "https://ai.example.com/openai/v1/chat/completions" \
  --header "cf-aig-authorization: Bearer $CF_AIG_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "model": "gpt-6-luna",
    "messages": [
      {
        "role": "user",
        "content": "What is Cloudflare?"
      }
    ]
  }'
```

If the domain is protected by Cloudflare Access, the request must also include a valid Access token. For details, refer to [Cloudflare Access](https://developers.cloudflare.com/ai-gateway/configuration/cloudflare-access/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-gateway/configuration/custom-domains/#page","headline":"Custom domains","description":"Send AI Gateway requests through a hostname that you own, such as ai.example.com.","url":"https://developers.cloudflare.com/ai-gateway/configuration/custom-domains/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-gateway/configuration/custom-domains/og.png?v=d9ee606cc2f504ca","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
