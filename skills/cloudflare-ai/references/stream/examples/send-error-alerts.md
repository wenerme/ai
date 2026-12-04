---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use event subscriptions and Queues to send an alert to your own endpoint when a video or live input fails.
title: Send Stream error alerts
image: https://developers.cloudflare.com/stream/examples/send-error-alerts/og.png?v=068b48d4ac46a02e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/stream/llms.txt
> Use this file to discover all available pages before exploring further.

# Send Stream error alerts

Use event subscriptions and Queues to send an alert to your own endpoint when a video or live input fails.

This example uses [event subscriptions](https://developers.cloudflare.com/stream/event-subscriptions/) to send two Stream events, `video_state.errored` and `live_input.errored`, to a queue. A Worker reads the queue and forwards each error to an alert endpoint, such as a chat webhook or an incident management service.

## Prerequisites

- A [Cloudflare account ↗︎](https://dash.cloudflare.com/sign-up) with Stream enabled
- The [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- An HTTPS endpoint that accepts JSON `POST` requests

## 1. Create a queue

npmyarnpnpm

```
npx wrangler queues create stream-alerts
```

```
yarn wrangler queues create stream-alerts
```

```
pnpm wrangler queues create stream-alerts
```

## 2. Create a Worker

Create a new Worker project with C3 (`create-cloudflare` CLI):

npmyarnpnpm

```
npm create cloudflare@latest -- stream-alerts
```

```
yarn create cloudflare stream-alerts
```

```
pnpm create cloudflare@latest stream-alerts
```

For setup, select the following options:

- For *What would you like to start with?*, choose `Hello World example`.
- For *Which template would you like to use?*, choose `Worker only`.
- For *Which language do you want to use?*, choose `TypeScript`.
- For *Do you want to use git for version control?*, choose `Yes`.
- For *Do you want to add an AGENTS.md file to help AI coding tools understand Cloudflare APIs?*, choose `Yes`.
- For *Do you want to deploy your application?*, choose `No` (we will be making some changes before deploying).

Then, move into your new project directory:

```sh
cd stream-alerts
```

## 3. Configure the Worker

In your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/), register the Worker as a consumer of the queue:

```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	"name": "stream-alerts",
	"main": "src/index.ts",
	// Set this to today's date
	"compatibility_date": "2026-12-04",
	"queues": {
		"consumers": [{ "queue": "stream-alerts" }],
	},
}
```

```toml
"$schema" = "./node_modules/wrangler/config-schema.json"
name = "stream-alerts"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-04"

[[queues.consumers]]
queue = "stream-alerts"
```

Store the endpoint URL as a [secret](https://developers.cloudflare.com/workers/configuration/secrets/):

npmyarnpnpm

```
npx wrangler secret put ALERT_WEBHOOK_URL
```

```
yarn wrangler secret put ALERT_WEBHOOK_URL
```

```
pnpm wrangler secret put ALERT_WEBHOOK_URL
```

## 4. Write the queue handler

Replace the contents of `src/index.ts` with the following code:

*src/index.tsts*

```ts
interface StreamErrorEvent {
	type: "cf.stream.video_state.errored" | "cf.stream.live_input.errored";
	payload: {
		id: string;
		status: string | { errorReasonCode: string; errorReasonText: string };
	};
	metadata: {
		eventTimestamp: string;
	};
}

export default {
	async queue(batch, env): Promise<void> {
		for (const message of batch.messages) {
			const { type, payload, metadata } = message.body;

			const response = await fetch(env.ALERT_WEBHOOK_URL, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					event: type,
					id: payload.id,
					reason: payload.status,
					timestamp: metadata.eventTimestamp,
				}),
			});

			if (response.ok) {
				message.ack();
			} else {
				console.error(`Alert endpoint returned ${response.status}`);
				message.retry({ delaySeconds: 30 });
			}
		}
	},
} satisfies ExportedHandler<Env, StreamErrorEvent>;
```

If your service expects a specific request format, change the `body`. For example, [Slack incoming webhooks ↗︎](https://api.slack.com/messaging/webhooks) expect a `text` field, and [Discord webhooks ↗︎](https://discord.com/developers/docs/resources/webhook#execute-webhook) expect a `content` field.

Run the following command to generate the `Env` type for your secret:

npmyarnpnpm

```
npx wrangler types
```

```
yarn wrangler types
```

```
pnpm wrangler types
```

## 5. Deploy the Worker

npmyarnpnpm

```
npx wrangler deploy
```

```
yarn wrangler deploy
```

```
pnpm wrangler deploy
```

## 6. Subscribe the queue to error events

npmyarnpnpm

```
npx wrangler queues subscription create stream-alerts --source stream --events video_state.errored,live_input.errored
```

```
yarn wrangler queues subscription create stream-alerts --source stream --events video_state.errored,live_input.errored
```

```
pnpm wrangler queues subscription create stream-alerts --source stream --events video_state.errored,live_input.errored
```

## 7. Test

[Upload](https://developers.cloudflare.com/stream/uploading-videos/) a file that is not a video, such as a text file renamed to `.mp4`. Stream sends `video_state.errored`, and your endpoint receives a request body similar to the following:

```json
{
	"event": "video_state.errored",
	"id": "6b9e68b07dfee8cc2d116e4c51d6a957",
	"reason": "ERR_NON_VIDEO: The file was not recognized as a valid video file.",
	"timestamp": "2026-12-01T02:41:03.208Z"
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/stream/examples/send-error-alerts/#page","headline":"Send Stream error alerts","description":"Use event subscriptions and Queues to send an alert to your own endpoint when a video or live input fails.","url":"https://developers.cloudflare.com/stream/examples/send-error-alerts/","inLanguage":"en","image":"https://developers.cloudflare.com/stream/examples/send-error-alerts/og.png?v=068b48d4ac46a02e","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["TypeScript"]}
```
