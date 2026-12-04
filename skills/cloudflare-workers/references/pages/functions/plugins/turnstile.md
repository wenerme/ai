---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Validate Cloudflare Turnstile tokens in Pages Functions using the Turnstile Plugin.
title: Turnstile
image: https://developers.cloudflare.com/pages/functions/plugins/turnstile/og.png?v=b53f4546576aa72c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# Turnstile

[Turnstile](https://developers.cloudflare.com/turnstile/) is Cloudflare's smart CAPTCHA alternative.

The Turnstile Pages Plugin validates Cloudflare Turnstile tokens.

## Installation

npmyarnpnpmbun

```
npm i @cloudflare/pages-plugin-turnstile
```

```
yarn add @cloudflare/pages-plugin-turnstile
```

```
pnpm add @cloudflare/pages-plugin-turnstile
```

```
bun add @cloudflare/pages-plugin-turnstile
```

## Usage

```typescript
import turnstilePlugin from "@cloudflare/pages-plugin-turnstile";

interface Env {
	TURNSTILE_SECRET_KEY: string;
}

/**
 * POST /register (when mounted in functions/register.ts)
 */
export const onRequestPost: PagesFunction<Env>[] = [
	(context) =>
		turnstilePlugin({
			// Store your production secret key as an encrypted Pages secret.
			// For local testing, use a Turnstile dummy test secret key such as
			// "1x0000000000000000000000000000000AA".
			secret: context.env.TURNSTILE_SECRET_KEY,
		})(context),
	async (context) => {
		// Request has been validated as coming from a human
		const formData = await context.request.formData();
		// Additional solve metadata is available at context.data.turnstile
		return new Response(
			`Successfully verified! ${JSON.stringify(context.data.turnstile)}`,
		);
	},
];
```

This Plugin only exposes a single route to verify an incoming Turnstile response in a `POST` request as the `cf-turnstile-response` parameter. It is available wherever it is mounted. In the example above, mounting it in `functions/register.ts` validates requests to `/register`.

For local development and automated tests, refer to [Turnstile dummy secret keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/).

## Properties

The Plugin is mounted with a single object parameter with the following properties:

- `secret` (mandatory): Found in the [Turnstile dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/turnstile). Store this value as an encrypted [secret](https://developers.cloudflare.com/pages/functions/bindings/#secrets) in your Pages project.
- `response` (optional): The Turnstile token string to verify. If omitted, the plugin extracts the `cf-turnstile-response` value from a `multipart/form-data` request.
- `remoteip` (optional): The requester's IP address string. Defaults to the `CF-Connecting-IP` header of the request.
- `onError` (optional): A function that takes the Pages Function context object and returns a `Promise` of a `Response`. By default, it returns a human-readable error `Response`.

`context.data.turnstile` is populated in subsequent Pages Functions (including for the `onError` function) with [the Turnstile Siteverify response object](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/functions/plugins/turnstile/#page","headline":"Turnstile","description":"Validate Cloudflare Turnstile tokens in Pages Functions using the Turnstile Plugin.","url":"https://developers.cloudflare.com/pages/functions/plugins/turnstile/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/functions/plugins/turnstile/og.png?v=b53f4546576aa72c","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
