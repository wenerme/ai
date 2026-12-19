---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add security by requiring a valid authorization token for each request.
title: Authenticated Gateway
image: https://developers.cloudflare.com/ai-gateway/configuration/authentication/og.png?v=49b1d93493341304
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Authenticated Gateway

New AI Gateways require authentication. Existing gateways with authentication turned off can continue without it or turn it on. Once authentication is on, you cannot turn it off. Authentication prevents unauthorized access and protects against invalid requests that can inflate log storage usage.

When using the [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), pass your Cloudflare API token in the standard `Authorization` header. When using [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) at `gateway.ai.cloudflare.com`, use the `cf-aig-authorization` header instead.

Note

The `cf-aig-authorization` header is used with the `gateway.ai.cloudflare.com` endpoints, which continue to work. For new integrations, we recommend using the [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/) at `api.cloudflare.com`, which uses the standard `Authorization` header.

## Setting up Authenticated Gateway using the dashboard

1. In the Cloudflare dashboard, go to the **AI Gateway** page and select your gateway. [Go to **AI Gateway** ↗](https://dash.cloudflare.com/?to=/:account/ai/ai-gateway)
2. Go to **Settings**. New gateways already require authentication. For an existing gateway with authentication turned off, turn on **Authenticated Gateway**. You cannot turn it off again.
3. Create a token:
   - **Create token for this gateway** opens the account API token builder with **Individual AI Gateway Run** and this gateway selected. The token only works on the gateways it names. For details, refer to [Scope a token to specific gateways](#scope-a-token-to-specific-gateways).
   - **Create account-wide token** creates a token with `AI Gateway Run` on every gateway in the account.

   Save the token securely. It is not displayed again.
4. Send the token with each request, in the `Authorization` header for the REST API or the `cf-aig-authorization` header for provider-native endpoints.

## Scope a token to specific gateways

An API token with the `AI Gateway Run`, `Read`, or `Edit` permissions works on every gateway in the account. That includes gateways with stored provider keys through [Bring Your Own Keys (BYOK)](https://developers.cloudflare.com/ai-gateway/configuration/bring-your-own-keys/), whose keys any such token can spend. To give each team, application, or tenant access to only its own gateways, create a token scoped to one or more gateways.

To create a token for one gateway, select **Create token for this gateway** in the gateway's **Settings**, as described in [Setting up Authenticated Gateway using the dashboard](#setting-up-authenticated-gateway-using-the-dashboard). To create a token for several gateways, [create an account-owned token](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/), select the **Specified AI Gateways** scope, select the gateways, and add the permissions the token needs. Gateway-scoped permissions are only available on account-owned tokens.

### Permissions

| Permission | Grants |
| --- | --- |
| Individual AI Gateway Run | Run inference through the selected gateways. Does not grant access to their settings or logs. |
| Individual AI Gateway Read | View the selected gateways, including log request and response bodies and provider keys. Does not grant access to run inference. |
| Individual AI Gateway Write | View, edit, and delete the selected gateways, including log request and response bodies and provider keys. Does not grant access to run inference or to store keys in Secrets Store. |

The permissions do not overlap. A token that runs inference through a gateway and manages it needs both Run and Write.

### What a gateway-scoped token can access

A gateway-scoped token works on the following for the gateways it names:

- **Provider-native endpoints** at `gateway.ai.cloudflare.com`, with the token in the `cf-aig-authorization` header.
- **The [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/)** at `/ai/run`, `/ai/run/{model}`, and `/ai/v1/*`. Name the gateway in the `cf-aig-gateway-id` header. A request without that header does not fall back to the `default` gateway and is refused.
- **The [AI Gateway API](https://developers.cloudflare.com/api/resources/ai_gateway/)** for a gateway's settings, logs, datasets, evaluations, provider keys, dynamic routes, custom domains, model aliases, and policies. Listing gateways returns only the gateways the token can read.

A gateway-scoped token can send requests to [custom providers](https://developers.cloudflare.com/ai-gateway/configuration/custom-providers/) and manage their keys on its gateways. Custom providers themselves belong to the account, so the token cannot create, edit, or delete them.

A gateway-scoped token also cannot create gateways, view account-wide analytics, manage billing or credits, use `/ai/run/proxy`, or use web search. Use an account-wide token for these.

A gateway-scoped token does not include access to [Secrets Store](https://developers.cloudflare.com/secrets-store/). To store provider keys with the API, the token also needs a Secrets Store permission, which applies to every secret in the account.

### Deleted gateways

A gateway-scoped token names each gateway by its `internal_id`, which is never reused. When you delete a gateway, the token stops working on it within about a minute, even if you create a new gateway with the same ID. The token is not deleted and keeps working on any other gateways it names. To cut off access at once, revoke the token.

## Configure authentication through the API

When [creating a gateway](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/), authentication defaults to `true` if you omit the field. Requests with `authentication: false` return HTTP `400`.

When [updating a gateway](https://developers.cloudflare.com/api/resources/ai_gateway/methods/update/), omit `authentication` to preserve its current setting. Set `authentication: true` to turn it on permanently. Setting `authentication: false` on an authenticated gateway returns HTTP `400` with the message `Authentication cannot be disabled once enabled.`

Existing unauthenticated gateways can still accept `authentication: false` in update requests. This does not allow authentication to be turned off after it is on.

## Example requests

```bash
# Run `wrangler whoami` to get your account ID to replace $CLOUDFLARE_ACCOUNT_ID,
# and `wrangler auth token` to get an auth token to replace $CLOUDFLARE_API_TOKEN.
curl -X POST "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{"model": "openai/gpt-4.1-mini", "messages": [{"role": "user", "content": "What is Cloudflare?"}]}'
```

Using the OpenAI SDK:

```javascript
import OpenAI from "openai";

const openai = new OpenAI({
	apiKey: CLOUDFLARE_API_TOKEN,
	baseURL: `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/v1`,
});

const response = await openai.chat.completions.create({
	model: "openai/gpt-4.1-mini",
	messages: [{ role: "user", content: "What is Cloudflare?" }],
});
```

Using the Vercel AI SDK:

```javascript
import { createOpenAI } from "@ai-sdk/openai";

const openai = createOpenAI({
	apiKey: CLOUDFLARE_API_TOKEN,
	baseURL: `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/v1`,
});
```

## Expected behavior

Note

When an AI Gateway is accessed from a Cloudflare Worker using a **binding**, the `cf-aig-authorization` header does not need to be manually included.
 Requests made through bindings are **pre-authenticated** within the associated Cloudflare account.

The following table outlines gateway behavior based on the authentication settings and header status. The **Off** setting applies only to existing gateways that have not enabled authentication. Once enabled, authentication cannot be disabled:

| Authentication Setting | Header Info | Gateway State | Response |
| --- | --- | --- | --- |
| On | Header present | Authenticated gateway | Request succeeds |
| On | No header | Error | Request fails due to missing authorization |
| Off | Header present | Unauthenticated gateway | Request succeeds |
| Off | No header | Unauthenticated gateway | Request succeeds |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai-gateway/configuration/authentication/#page","headline":"Authenticated Gateway","description":"Add security by requiring a valid authorization token for each request.","url":"https://developers.cloudflare.com/ai-gateway/configuration/authentication/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-gateway/configuration/authentication/og.png?v=49b1d93493341304","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
