---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up an A/B test by controlling what page is served based on cookies. This version supports passing the request through to test and control on the origin.
title: A/B testing with middleware
image: https://developers.cloudflare.com/pages/functions/examples/ab-testing/og.png?v=4e99f7cbe7eeb7b9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# A/B testing with middleware

Set up an A/B test by controlling what page is served based on cookies. This version supports passing the request through to test and control on the origin.

```js
const cookieName = "ab-test-cookie";
const newHomepagePathName = "/test";

const abTest = async (context) => {
	const url = new URL(context.request.url);
	// if homepage
	if (url.pathname === "/") {
		// if cookie ab-test-cookie=new, serve /test
		// if cookie ab-test-cookie=current, serve the default homepage
		// if no cookie is set, split 50% of traffic and set a cookie value to "current" or "new"

		const cookie = context.request.headers.get("cookie");
		if (cookie && cookie.includes(`${cookieName}=new`)) {
			// pass the request to /test
			url.pathname = newHomepagePathName;
			return context.env.ASSETS.fetch(url);
		}
		if (cookie && cookie.includes(`${cookieName}=current`)) {
			// keep returning visitors in the control group
			return context.next();
		}

		const percentage = Math.floor(Math.random() * 100);
		let version = "current"; // default version
		// change pathname and version name for 50% of traffic
		if (percentage < 50) {
			url.pathname = newHomepagePathName;
			version = "new";
		}
		// get the static file from ASSETS, and attach a cookie
		const asset = await context.env.ASSETS.fetch(url);
		const response = new Response(asset.body, asset);
		response.headers.append("Set-Cookie", `${cookieName}=${version}; path=/`);
		return response;
	}
	return context.next();
};

export const onRequest = [abTest];
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/functions/examples/ab-testing/#page","headline":"A/B testing with middleware","description":"Set up an A/B test by controlling what page is served based on cookies. This version supports passing the request through to test and control on the origin.","url":"https://developers.cloudflare.com/pages/functions/examples/ab-testing/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/functions/examples/ab-testing/og.png?v=4e99f7cbe7eeb7b9","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
