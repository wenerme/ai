---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create a Google Chat bot with the Pages Plugin for responding to messages and sending alerts.
title: Google Chat
image: https://developers.cloudflare.com/pages/functions/plugins/google-chat/og.png?v=ea9fe16899d68cba
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# Google Chat

The Google Chat Pages Plugin creates a Google Chat bot which can respond to messages. It also includes an API for interacting with Google Chat (for example, for creating messages) without the need for user input. This API is useful for situations such as alerts.

## Installation

npmyarnpnpmbun

```
npm i @cloudflare/pages-plugin-google-chat
```

```
yarn add @cloudflare/pages-plugin-google-chat
```

```
pnpm add @cloudflare/pages-plugin-google-chat
```

```
bun add @cloudflare/pages-plugin-google-chat
```

## Usage

```typescript
import googleChatPlugin from "@cloudflare/pages-plugin-google-chat";

export const onRequest: PagesFunction = googleChatPlugin(async (message) => {
	if (message.text.includes("ping")) {
		return { text: "pong" };
	}

	return { text: "Sorry, I could not understand your message." };
});
```

The Plugin takes a function, which in turn takes an incoming message, and returns a `Promise` of a response message (or `void` if there should not be any response).

The Plugin only exposes a single route, which is the URL you should set in the Google Cloud Console when creating the bot.

![Google Cloud Console's Connection Settings for the Google Chat API showing 'App URL' selected and 'https://example.com/google-chat' entered into the 'App URL' text input.](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1122,height=476,format=webp/_astro/google-chat.PImk30WB.png)

### API

The Google Chat API can be called directly using the `GoogleChatAPI` class:

```typescript
import { GoogleChatAPI } from "@cloudflare/pages-plugin-google-chat/api";

interface Env {
	GOOGLE_CHAT_CLIENT_EMAIL: string;
	GOOGLE_CHAT_PRIVATE_KEY: string;
}

export const onRequest: PagesFunction<Env> = async (context) => {
	// Initialize a GoogleChatAPI with your service account's credentials stored as secrets
	const googleChat = new GoogleChatAPI({
		credentials: {
			client_email: context.env.GOOGLE_CHAT_CLIENT_EMAIL,
			private_key: context.env.GOOGLE_CHAT_PRIVATE_KEY,
		},
	});

	// Post a message
	// https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create
	await googleChat.createMessage({ parent: "spaces/AAAAAAAAAAA" }, undefined, {
		text: "I'm an alert!",
	});

	return new Response("Alert sent.");
};
```

Store your service account credentials as encrypted [secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets) in your Pages project rather than hardcoding them in source code or storing them in KV.

The following functions are available on a `GoogleChatAPI` instance. Each take up to three arguments: an object of path parameters, an object of query parameters, and an object of the request body; as described in the [Google Chat API's documentation ↗︎](https://developers.google.com/chat/api/reference/rest).

- [`downloadMedia` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/media/download)
- [`getSpace` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces/get)
- [`listSpaces` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces/list)
- [`getMember` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.members/get)
- [`listMembers` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.members/list)
- [`createMessage` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/create)
- [`deleteMessage` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/delete)
- [`getMessage` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/get)
- [`updateMessage` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages/update)
- [`getAttachment` ↗︎](https://developers.google.com/chat/api/reference/rest/v1/spaces.messages.attachments/get)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/functions/plugins/google-chat/#page","headline":"Google Chat","description":"Create a Google Chat bot with the Pages Plugin for responding to messages and sending alerts.","url":"https://developers.cloudflare.com/pages/functions/plugins/google-chat/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/functions/plugins/google-chat/og.png?v=ea9fe16899d68cba","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
