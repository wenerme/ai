---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn about the limits associated with Browser Run.
title: Limits
image: https://developers.cloudflare.com/browser-run/limits/og.png?v=44b84e37b667d122
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

Browser Run limits are based on your [Cloudflare Workers plan](https://developers.cloudflare.com/workers/platform/pricing/).

For pricing information, refer to [Browser Run pricing](https://developers.cloudflare.com/browser-run/pricing/).

## Workers Free

Need higher limits?

If you are on a Workers Free plan and you want to increase your limits, upgrade to a Workers Paid plan in the **Workers plans** page of the Cloudflare dashboard:

[Go to **Workers plans** ↗](https://dash.cloudflare.com/?to=/:account/workers/plans)

| Feature | Limit |
| --- | --- |
| Browser hours | 10 minutes per day |
| Concurrent browsers per account (Browser Sessions only) <sup>[1](#user-content-fn-1)</sup> | 3 per account |
| New browser instances (Browser Sessions only) | 1 every 20 seconds |
| Browser timeout | 60 seconds <sup>[2](#user-content-fn-2)</sup> |
| Total requests (Quick Actions only) <sup>[3](#user-content-fn-3)</sup> | 1 every 10 seconds |

### `/crawl` endpoint limits

The [`/crawl` endpoint](https://developers.cloudflare.com/browser-run/quick-actions/crawl-endpoint/) has additional limits for Workers Free plan users:

| Feature | Limit |
| --- | --- |
| Crawl jobs per day | 5 per day |
| Maximum pages per crawl | 100 pages |

## Workers Paid

Need higher limits?

The limits below are defaults for Workers Paid users. If you need to scale beyond them, Cloudflare can increase your account limits. [Request higher limits ↗︎](https://forms.gle/CdueDKvb26mTaepa9).

| Feature | Limit |
| --- | --- |
| Browser hours | No limit ([See pricing](https://developers.cloudflare.com/browser-run/pricing/)) |
| Concurrent browsers per account (Browser Sessions only) <sup>[1](#user-content-fn-1)</sup> | 200 per account ([See pricing](https://developers.cloudflare.com/browser-run/pricing/)) |
| New browser instances per second (Browser Sessions only) | 3 per second |
| Browser timeout | 60 seconds <sup>[2](#user-content-fn-2)</sup> |
| Total requests per second (Quick Actions only) <sup>[3](#user-content-fn-3)</sup> | 30 per second |

## FAQ

### How can I manage concurrency and session isolation with Browser Run?

If you are hitting concurrency [limits](https://developers.cloudflare.com/browser-run/limits/#workers-paid), or want to optimize concurrent browser usage, here are a few tips:

- Optimize with tabs or shared browsers: Instead of launching a new browser for each task, consider opening multiple tabs or running multiple actions within the same browser instance.
- [Reuse sessions](https://developers.cloudflare.com/browser-run/features/reuse-sessions/): You can optimize your setup and decrease startup time by reusing sessions instead of launching a new browser every time. If you are concerned about maintaining test isolation (for example, for tests that depend on a clean environment), we recommend using [incognito browser contexts ↗︎](https://pptr.dev/api/puppeteer.browser.createbrowsercontext), which isolate cookies and cache with other sessions.

If you are still running into concurrency limits you can [request a higher limit ↗︎](https://forms.gle/CdueDKvb26mTaepa9).

### Can I increase the browser timeout?

By default, a browser instance will time out after 60 seconds of inactivity. If you want to keep the browser open longer, you can use the [`keep_alive` option](https://developers.cloudflare.com/browser-run/puppeteer/#keep-alive), which allows you to extend the timeout to up to 20 minutes.

### Is there a maximum session duration?

There is no fixed maximum lifetime for a browser session as long as it remains active. By default, Browser Run closes sessions after one minute of inactivity to prevent unintended usage. You can [increase this inactivity timeout](https://developers.cloudflare.com/browser-run/puppeteer/#keep-alive) to up to 20 minutes.

If you need sessions to remain open longer, keep them active by sending a command at least once within your configured inactivity window (for example, every 20 minutes). Sessions also close when Browser Run rolls out a new release.

### I upgraded from the Workers Free plan, but I'm still hitting the 10-minute per day limit. What should I do?

If you recently upgraded to the [Workers Paid plan](https://developers.cloudflare.com/workers/platform/pricing/) but still encounter the 10-minute per day limit, redeploy your Worker to ensure your usage is correctly associated with the new plan.

### Why is my browser usage higher than expected?

If you hit the daily limit, run out of concurrent browser slots, or see higher usage than expected, check for sessions that stay open after your code finishes. Open sessions use browser time and count toward your concurrent browser limit, even after you disconnect.

Choose the session cleanup approach that matches your workflow:

- **One-off sessions:** If you used `launch()`, call `browser.close()` in a `finally` block to end the session even if your code throws. To end a session by ID, call the Browser Run binding's [`closeSession(sessionId)`](https://developers.cloudflare.com/browser-run/reference/browser-binding-api/).
- **Reused sessions:** Call `browser.disconnect()` in Puppeteer or `browser.close()` on a browser you obtained with Playwright's `connect()`. Both close only your client connection and [leave the session open for reuse](https://developers.cloudflare.com/browser-run/features/reuse-sessions/#disconnect-or-close-a-session).
- **Check for idle closures:** Use [`puppeteer.history()`](https://developers.cloudflare.com/browser-run/puppeteer/#list-recent-sessions) or [`playwright.history()`](https://developers.cloudflare.com/browser-run/playwright/#list-recent-sessions) to find sessions with the `BrowserIdle` close reason. These sessions reached their inactivity timeout.

You can monitor your usage and view session close reasons in the Cloudflare dashboard on the **Browser Run** page:

[Go to **Browser Run** ↗](https://dash.cloudflare.com/?to=/:account/workers/browser-run)

Refer to [Browser close reasons](https://developers.cloudflare.com/browser-run/reference/browser-close-reasons/) for more information.

## Troubleshooting

### Error: `429 Too many requests`

Browser Run returns HTTP status `429` when you exceed a limit. If an HTTP response includes `Retry-After`, wait for that interval before retrying.

For Browser Sessions, check the error message from `launch()` and call [`puppeteer.limits()`](https://developers.cloudflare.com/browser-run/puppeteer/#active-limits) or [`playwright.limits()`](https://developers.cloudflare.com/browser-run/playwright/#active-limits) to see whether you can acquire a new browser. The SDK error does not expose response headers. If you reach the concurrent browser limit, wait for an open session to end before launching again. If you reach the acquisition rate limit, wait until you can acquire another browser. If you reach the daily browser time limit, wait until the next UTC day.

For Quick Actions, rate-limited REST endpoints return error code `2001` in the JSON body:

```json
{
	"errors": [{ "code": 2001, "message": "Rate limit exceeded" }],
	"success": false
}
```

You can view your account's rate limits in the [Workers Free](#workers-free) and [Workers Paid](#workers-paid) sections.

The following Quick Actions example retries once if the response includes a `Retry-After` delay in seconds:

```js
const endpoint =
	"https://api.cloudflare.com/client/v4/accounts/<accountId>/browser-run/content";
const options = {
	method: "POST",
	headers: {
		"Content-Type": "application/json",
		Authorization: "Bearer <your-token>",
	},
	body: JSON.stringify({ url: "https://example.com" }),
};
let response = await fetch(endpoint, options);

if (response.status === 429) {
	const retryAfter = response.headers.get("Retry-After");
	if (retryAfter !== null && /^\d+$/.test(retryAfter)) {
		const delayMs = Number(retryAfter) * 1000;
		await new Promise((resolve) => setTimeout(resolve, delayMs));
		response = await fetch(endpoint, options);
	}
}
```

### Error: `429 Browser time limit exceeded for today`

This `Error processing the request: Unable to create new browser: code: 429: message: Browser time limit exceeded for today` error indicates you have hit the daily browser limit on the Workers Free plan. [Workers Free plan accounts are limited](#workers-free) to 10 minutes of Browser Run usage per day. If you exceed that limit, you will receive a `429` error until the next UTC day.

You can [increase your limits](#workers-paid) by upgrading to a Workers Paid plan on the **Workers plans** page of the Cloudflare dashboard:

[Go to **Workers plans** ↗](https://dash.cloudflare.com/?to=/:account/workers/plans)

If you recently upgraded but still encounter the 10-minute per day limit, redeploy your Worker to ensure your usage is correctly associated with the new plan.

## Footnotes

1. A browser session uses a concurrent slot until Browser Run records that the session has ended. [↩](#user-content-fnref-1) [↩<sup>2</sup>](#user-content-fnref-1-2)
2. By default, a browser times out after 60 seconds of inactivity. You can extend this to up to 20 minutes using the [`keep_alive` option](https://developers.cloudflare.com/browser-run/puppeteer/#keep-alive). [↩](#user-content-fnref-2) [↩<sup>2</sup>](#user-content-fnref-2-2)
3. If you exceed the per-second rate limit, you will receive a `429` response. Refer to [troubleshooting the `429 Too many requests` error](#error-429-too-many-requests). [↩](#user-content-fnref-3) [↩<sup>2</sup>](#user-content-fnref-3-2)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/limits/#page","headline":"Limits","description":"Learn about the limits associated with Browser Run.","url":"https://developers.cloudflare.com/browser-run/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/limits/og.png?v=44b84e37b667d122","dateModified":"2026-12-10","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
