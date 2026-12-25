---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Route AI Gateway requests based on conditions, quotas, and fallbacks using a visual interface or JSON configuration.
title: Dynamic routes
image: https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/og.png?v=7cf8b92374431e87
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Dynamic routes

## Introduction

Dynamic routing enables you to create request routing flows through a **visual interface** or a **JSON-based configuration**. Instead of hard-coding a single model, with Dynamic Routing you compose a small flow that evaluates conditions, enforces quotas, and chooses models with fallbacks. You can iterate without touching application code—publish a new route version and you’re done. With dynamic routing, you can easily implement advanced use cases such as:

- Directing different segments (paid/not-paid user) to different models
- Restricting each user/project/team with budget/rate limits
- A/B and gradual rollouts

while making it accessible to both developers and non-technical team members.

![Dynamic Routing Overview](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1814,height=1642,format=webp/_astro/dynamic-routing.BtwkWywo.png)

## Core Concepts

- **Route**: A named, versioned flow (for example, dynamic/support) that you can use as instead of the model name in your requests.
- **Nodes**
  - **Start**: Entry point for the route.
  - **Conditional**: If/Else branch based on expressions that reference request metadata (for example, `metadata.plan` equals `"paid"`).
  - **Percentage**: Routes requests probabilistically across multiple outputs, useful for A/B testing and gradual rollouts.
  - **Model**: Calls a provider/model with the request parameters
  - **Rate Limit**: Enforces number of requests quotas (per your key, per period) and switches to fallback when exceeded.
  - **Budget Limit**: Enforces cost quotas (per your key, per period) and switches to fallback when exceeded.
  - **End**: Terminates the flow and returns the final model response.
- **Metadata**: Arbitrary key-value context attached to the request (for example, userId, orgId, plan). You pass this from your app so rules can reference it. Rules read metadata only, not the request body or headers. Refer to [Request metadata](https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/json-configuration/#request-metadata) for the available keys.
- **Versions**: Each change produces a new draft. Deploy to make it live with instant rollback.

Budgets without fallbacks

To set budgets or control model access for users and teams without falling back to another model, use [policies](https://developers.cloudflare.com/ai-gateway/features/policies/) instead of a **Budget Limit** node. Policies apply to every request on the gateway and reject requests that exceed a budget. Use a **Budget Limit** node when you want requests to fall back to a cheaper model after a budget is used up.

## Getting Started

Caution

Ensure your gateway has [authentication](https://developers.cloudflare.com/ai-gateway/configuration/authentication/) turned on, and you have your upstream providers keys stored with [BYOK](https://developers.cloudflare.com/ai-gateway/configuration/bring-your-own-keys/).

1. Create a route.
   - Select your gateway, go to **Routing**, then select **Create dynamic route**. Name the route (for example, `support`).
   - Open **Editor**.
2. Define conditionals, limits and other settings.
   - You can use [Custom Metadata](https://developers.cloudflare.com/ai-gateway/observability/custom-metadata/) in your conditionals.
3. Configure model nodes.
   - Example:
     - Node A: Provider OpenAI, Model `o4-mini-high`
     - Node B: Provider OpenAI, Model `gpt-6.2-sol`
4. Save a version.
   - Click **Save** to save the state. You can always roll back to earlier versions from **Versions**.
   - Deploy the version to make it live.
5. Call the route from your code.
   - Use the route name in place of the model, for example, `dynamic/support`. Refer to [Using a dynamic route](https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/usage/) for examples.

Note

Dynamic routes accept the OpenAI chat completions request shape only. You can call them through the [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/) at `/ai/v1/chat/completions`, the [AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/) in a Worker, or the [OpenAI-compatible endpoint](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/) at `/compat/chat/completions`. Other request formats, such as Anthropic Messages, return a `400` error. The `/ai/run` REST endpoint does not support dynamic routes. Requests to it return a `400` error with code [`7003`](https://developers.cloudflare.com/ai-gateway/reference/troubleshooting/#400-bad-request-7003).

Dynamic routes are scoped to the gateway you created them on. On the REST API, set the `cf-aig-gateway-id` header to that gateway, otherwise the request resolves against your default gateway and returns a `404` error.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/#page","headline":"Dynamic routes","description":"Route AI Gateway requests based on conditions, quotas, and fallbacks using a visual interface or JSON configuration.","url":"https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/og.png?v=7cf8b92374431e87","dateModified":"2026-12-24","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
