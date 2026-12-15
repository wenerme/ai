---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use lab sessions to test experimental Chrome features, such as WebMCP, and to render WebGL and WebGL2 content.
title: Lab sessions
image: https://developers.cloudflare.com/browser-run/features/lab/og.png?v=d3cfbf09dddedf22
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# Lab sessions

Lab sessions run on Browser Run's experimental pool. The browsers in this pool turn on experimental Chrome features, so you can test new browser features before they reach stable Chrome. Lab browsers also render WebGL and WebGL2.

Lab sessions are experimental. Do not use them for production workloads. Your sessions on the standard pool and your [Quick Actions](https://developers.cloudflare.com/browser-run/quick-actions/) stay on the stable configuration.

## What lab sessions add

### Experimental Chrome features

Lab browsers turn on Chrome features that are still in testing. For example, [WebMCP](https://developers.cloudflare.com/browser-run/features/webmcp/) needs a lab session.

### WebGL and WebGL2

Browser Run does not use a hardware GPU. WebGL needs Chrome's software renderer, SwiftShader. From Chrome 159, Chrome allows SwiftShader only for trusted content, because Chrome then runs its GPU process without its own sandbox. For this reason:

- **Standard sessions and Quick Actions do not support WebGL.** `canvas.getContext("webgl")` and `canvas.getContext("webgl2")` return `null`. Pages that need WebGL, such as 3D viewers, maps, or `three.js` scenes, do not render their WebGL content.
- **Lab sessions support WebGL and WebGL2.** Browser Run runs the GPU process of lab browsers in an additional sandbox of its own. The GPU process cannot reach the network, other processes, or the files of the browser host.

WebGL in lab sessions uses software rendering. Complex 3D scenes render more slowly than on a computer with a GPU.

## Start a lab session

### Use the CLI

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To start a lab session with a 5-minute keep-alive, run the following command. `--keep-alive` is in milliseconds.

```sh
cf browser-run devtools browser create --lab --keep-alive 300000 --targets
```

To view the session, open `targets[0].devtoolsFrontendUrl` from the JSON response in your browser.

Wrangler

To start a lab session with a 5-minute keep-alive and open its live view, run:

```sh
wrangler browser create --lab --keep-alive 300
```

### Use the CDP endpoint

Add `lab=true` when you acquire a session. For example, connect a Chrome DevTools Protocol (CDP) client to this URL:

```txt
wss://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/browser-run/devtools/browser?keep_alive=600000&lab=true
```

Refer to [CDP](https://developers.cloudflare.com/browser-run/cdp/) for the other parameters and headers.

### Use a Workers binding

Pass `lab: true` to `launch()` in [`@cloudflare/puppeteer`](https://developers.cloudflare.com/browser-run/puppeteer/) or [`@cloudflare/playwright`](https://developers.cloudflare.com/browser-run/playwright/):

```ts
import puppeteer from "@cloudflare/puppeteer";

export default {
	async fetch(request, env) {
		const browser = await puppeteer.launch(env.MYBROWSER, { lab: true });
		const page = await browser.newPage();
		await page.goto("https://example.com");
		const screenshot = await page.screenshot();
		await browser.close();
		return new Response(screenshot, {
			headers: { "content-type": "image/png" },
		});
	},
};
```

You can also pass `lab: true` to `acquire()` and `launch()` in the [Browser binding API](https://developers.cloudflare.com/browser-run/reference/browser-binding-api/#session-options), and to [`/script`](https://developers.cloudflare.com/browser-run/script/).

## Make sure that WebGL works

To find out if a page can use WebGL, run this code in the page. In a lab session, it returns `true` for both context types.

```js
["webgl", "webgl2"].map(
	(type) => document.createElement("canvas").getContext(type) !== null,
);
```

## Limitations

- Lab sessions are experimental. Browser Run can change the Chrome features and configuration of lab browsers at any time.
- Quick Actions do not run in lab sessions. To render WebGL content, use a lab session through the CLI, CDP, or a Workers binding.
- [Kitesurf](https://developers.cloudflare.com/browser-run/kitesurf/) does not render WebGL.
- [Session recordings](https://developers.cloudflare.com/browser-run/features/session-recording/#rrweb-limitations) do not capture WebGL rendering.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/features/lab/#page","headline":"Lab sessions","description":"Use lab sessions to test experimental Chrome features, such as WebMCP, and to render WebGL and WebGL2 content.","url":"https://developers.cloudflare.com/browser-run/features/lab/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/features/lab/og.png?v=d3cfbf09dddedf22","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
