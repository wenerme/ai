---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use the Browser Run API along with Durable Objects to take screenshots from web pages and store them in R2.
title: Deploy a Browser Run Worker with Durable Objects
image: https://developers.cloudflare.com/browser-run/how-to/browser-run-with-do/og.png?v=33efece5ee628220
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# Deploy a Browser Run Worker with Durable Objects

By following this guide, you will create a Worker that uses the Browser Run API along with [Durable Objects](https://developers.cloudflare.com/durable-objects/) to take screenshots from web pages and store them in [R2](https://developers.cloudflare.com/r2/).

Using Durable Objects to persist browser sessions improves performance by eliminating the time that it takes to spin up a new browser session. Since Durable Objects re-uses sessions, it reduces the number of concurrent sessions needed.

1. Sign up for a [Cloudflare account ↗︎](https://dash.cloudflare.com/sign-up/workers-and-pages).
2. Install [`Node.js` ↗︎](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

<details>

<summary>

Node.js version manager

</summary>

Use <a href="https://viteplus.dev/guide/env">Vite+ (<code>vp env</code>) ↗︎</a> to install and manage Node.js versions.

For supported Node.js versions, refer to the <a href="https://developers.cloudflare.com/workers/wrangler/install-and-update/#install-wrangler">Wrangler system requirements</a>.

</details>

## 1. Create a Worker project

[Cloudflare Workers](https://developers.cloudflare.com/workers/) provides a serverless execution environment that allows you to create new applications or augment existing ones without configuring or maintaining infrastructure. Your Worker application is a container to interact with a headless browser to do actions, such as taking screenshots.

Create a new Worker project named `browser-worker`:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf init browser-worker
```

Wrangler

npmyarnpnpm

```
npm create cloudflare@latest -- browser-worker
```

```
yarn create cloudflare browser-worker
```

```
pnpm create cloudflare@latest browser-worker
```

Change into the project directory:

```sh
cd browser-worker
```

## 2. Install Puppeteer

In your `browser-worker` directory, install Cloudflare’s [fork of Puppeteer](https://developers.cloudflare.com/browser-run/puppeteer/):

npmyarnpnpmbun

```
npm i -D @cloudflare/puppeteer
```

```
yarn add -D @cloudflare/puppeteer
```

```
pnpm add -D @cloudflare/puppeteer
```

```
bun add -d @cloudflare/puppeteer
```

## 3. Create a R2 bucket

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

With `cf`, you do not need to create an R2 bucket manually. Declare `bindings.r2()` without a `name` in the next step, and `cf deploy` provisions the bucket automatically (while `cf dev` uses local R2 storage).

Wrangler

Create an R2 bucket. Note that bucket names must be lowercase and can contain only letters, numbers, and dashes.

npmyarnpnpm

```
npx wrangler r2 bucket create screenshots
```

```
yarn wrangler r2 bucket create screenshots
```

```
pnpm wrangler r2 bucket create screenshots
```

To check that your bucket was created, run:

npmyarnpnpm

```
npx wrangler r2 bucket list
```

```
yarn wrangler r2 bucket list
```

```
pnpm wrangler r2 bucket list
```

After running the `list` command, you will see all bucket names, including the one you have just created.

## 4. Configure your Worker

Configure your `browser-worker` project by adding a [browser binding](https://developers.cloudflare.com/browser-run/reference/configuration/#bindings), the R2 bucket binding, a Durable Object, and the [Node.js compatibility flag](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#nodejs-compatibility-flag).

Note

Your Worker configuration must include the `nodejs_compat` compatibility flag and a compatibility date of `2025-09-15` or later.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "rendering-api-demo",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-22",
  	compatibilityFlags: ["nodejs_compat"],
  	exports: {
  		Browser: exports.durableObject({ storage: "sqlite" }),
  	},
  	env: {
  		MYBROWSER: bindings.browser(),
  		BUCKET: bindings.r2(),
  		BROWSER: bindings.durableObject({
  			worker: "rendering-api-demo",
  			exportName: "Browser",
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	"name": "rendering-api-demo",
	"main": "src/index.js",
	"upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-12-22",
	"compatibility_flags": ["nodejs_compat"],
	"account_id": "<ACCOUNT_ID>",
	// Browser Run API binding
	"browser": {
		"binding": "MYBROWSER",
	},
	// Bind an R2 Bucket
	"r2_buckets": [
		{
			"binding": "BUCKET",
			"bucket_name": "screenshots",
		},
	],
	// Binding to a Durable Object
	"durable_objects": {
		"bindings": [
			{
				"name": "BROWSER",
				"class_name": "Browser",
			},
		],
	},
	"migrations": [
		{
			"tag": "v1", // Should be unique for each entry
			"new_sqlite_classes": [
				// Array of new classes
				"Browser",
			],
		},
	],
}
```

```toml
"$schema" = "./node_modules/wrangler/config-schema.json"
name = "rendering-api-demo"
main = "src/index.js"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-22"
compatibility_flags = [ "nodejs_compat" ]
account_id = "<ACCOUNT_ID>"

[browser]
binding = "MYBROWSER"

[[r2_buckets]]
binding = "BUCKET"
bucket_name = "screenshots"

[[durable_objects.bindings]]
name = "BROWSER"
class_name = "Browser"

[[migrations]]
tag = "v1"
new_sqlite_classes = [ "Browser" ]
```

## 5. Code

The code below uses Durable Object to instantiate a browser using Puppeteer. It then opens a series of web pages with different resolutions, takes a screenshot of each, and uploads it to R2.

The Durable Object keeps a browser session open for 60 seconds after last use. If a browser session is open, any requests will re-use the existing session rather than creating a new one. Update your Worker code by copy and pasting the following:

```js
import { DurableObject } from "cloudflare:workers";
import * as puppeteer from "@cloudflare/puppeteer";

export default {
	async fetch(request, env) {
		const obj = env.BROWSER.getByName("browser");

		// Send a request to the Durable Object, then await its response
		const resp = await obj.fetch(request);

		return resp;
	},
};

const KEEP_BROWSER_ALIVE_IN_SECONDS = 60;

export class Browser extends DurableObject {
	browser;
	keptAliveInSeconds = 0;
	storage;

	constructor(state, env) {
		super(state, env);
		this.storage = state.storage;
	}

	async fetch(request) {
		// Screen resolutions to test out
		const width = [1920, 1366, 1536, 360, 414];
		const height = [1080, 768, 864, 640, 896];

		// Use the current date and time to create a folder structure for R2
		const nowDate = new Date();
		const coeff = 1000 * 60 * 5;
		const roundedDate = new Date(
			Math.round(nowDate.getTime() / coeff) * coeff,
		).toString();
		const folder = roundedDate.split(" GMT")[0];

		// If there is a browser session open, re-use it
		if (!this.browser || !this.browser.connected) {
			console.log(`Browser DO: Starting new instance`);
			try {
				this.browser = await puppeteer.launch(this.env.MYBROWSER);
			} catch (e) {
				console.log(
					`Browser DO: Could not start browser instance. Error: ${e}`,
				);
			}
		}

		// Reset keptAlive after each call to the DO
		this.keptAliveInSeconds = 0;

		// Check if browser exists before opening page
		if (!this.browser)
			return new Response("Browser launch failed", { status: 500 });

		const page = await this.browser.newPage();

		// Take screenshots of each screen size
		for (let i = 0; i < width.length; i++) {
			await page.setViewport({ width: width[i], height: height[i] });
			await page.goto("https://workers.cloudflare.com/");
			const fileName = `screenshot_${width[i]}x${height[i]}`;
			const sc = await page.screenshot();

			await this.env.BUCKET.put(`${folder}/${fileName}.jpg`, sc);
		}

		// Close tab when there is no more work to be done on the page
		await page.close();

		// Reset keptAlive after performing tasks to the DO
		this.keptAliveInSeconds = 0;

		// Set the first alarm to keep DO alive
		const currentAlarm = await this.storage.getAlarm();
		if (currentAlarm == null) {
			console.log(`Browser DO: setting alarm`);
			const TEN_SECONDS = 10 * 1000;
			await this.storage.setAlarm(Date.now() + TEN_SECONDS);
		}

		return new Response("success");
	}

	async alarm() {
		this.keptAliveInSeconds += 10;

		// Extend browser DO life
		if (this.keptAliveInSeconds < KEEP_BROWSER_ALIVE_IN_SECONDS) {
			console.log(
				`Browser DO: has been kept alive for ${this.keptAliveInSeconds} seconds. Extending lifespan.`,
			);
			await this.storage.setAlarm(Date.now() + 10 * 1000);
			// You can ensure the ws connection is kept alive by requesting something
			// or just let it close automatically when there is no work to be done
			// for example, `await this.browser.version()`
		} else {
			console.log(
				`Browser DO: exceeded life of ${KEEP_BROWSER_ALIVE_IN_SECONDS}s.`,
			);
			if (this.browser) {
				console.log(`Closing browser.`);
				await this.browser.close();
			}
		}
	}
}
```

[Run Worker in Playground](https://workers.cloudflare.com/playground#LYVwNgLglgDghgJwgegGYHsHALQBM4RwDcABAEbogB2+CAngLzbPYZb6HbW5QDGU2AAyCATAE5hARgAckgOzSALAC4WLNsA5wuNPgOHipshYoCwAKADC6KhACmt7ABEoAZxjpXUaDeUkNeATEJFRwwHYMAERQNHYAHgB0AFaukaSoUGAOYRHRsYkpkRbWtg4Q2AAqdDB2fnAwMGB8BFA2yElwAG5wrrwIsBAA1MDouOB2FhZQwB5IJADeJE4gCHBkWQDyZEl2vBAkAL7+COjAJJG8YJS4qGCItQDumADWdgipRObTs-sAVCQ9EgwEANOz2N7HU7nAACl2ut3uyGBoPBCDS5nM8R+JFwdlQcHA+3m5gAkD06FReP4wbwABYACgQdgAjiA7K4IAAaEgOToASgWpJJvBsHJI6G2JAYPKonQSACEAEobADqAGUAKKKhIAczB8roADkcvTImQTg9XG9InzPkLkMgSGqHLgASQmaz2fsIOgSBBaXYlis1lkSFsdntuf6HACHnBvCRvK53eyPFQrUKRen9kz3FLY-H9hKkglUDSGR62RzbRiSSSmRAVlQU+5PiSDpzzAc7VmxQBpDUagAKAH0larNYqRwBBAAyAEkAGoakfzw0jzWWDaGpxq-MANkEdqxmH2lx6yflFqtCB5cXsNGTy1W6zs4d2RNJ5vQlrebdeMAQNOTSdHY85UM6Wa4Mm0pHqSHKYHAep2sKooQAgIB7Jg9IcgQdjcryArEnWrggm8OGEPYBGyjWdb+m4CQIaser5rh9iMT6zF2G2By1uSlLUhAdKMiyVYQER9qOmqfR2DGuboGAIA+Omfq+vYYqUBAmZoSQDxQLg-r5gA2pIYgiII3KSAAzPu+6WQArDZ3I2RZJCKJIigALptqh2YkAGUA6rS+zSiZgjSK5cj7tI3LSPuijcvFrnSGI+7ebWJIOiQACqVp+gGJC8CsTK2DieEAjQfrTIGPqFUy5VwP4Cm4reHIYXsKyBmwJCKiI2l+VQP5OOV0pUHYDxLHh9K0b5YoiniqD5pIwiCCQ-yHmtJD2T5vY5pQsS4MN9j5mNE1HXY9JCiSACyBC0gkJzcPSg0POdupghU1XTSQjrzagqACv8f2oJ2dZ8gkPpquhMQ6tNO06RgYAtfmj0HW97hNBApokAA4tdFQ2kZgjpZJJDzot0ZMomyaNd+v6teyXg2OKNRUNyTJcHl3hClAi30gAhPRrgJHTN4kAAPuLJCC7SDGi28CRZmNex2LgEl1rNCl2AkVywwABleP5i04Gx+FDiDQFQOohONibZnAlJ2HrM0kuhdCChrruy8L8u3tKcBxgmyI1KiOsEpSDJCwkvIJNdACa47qlqLtHLwBB0iQ9J2OrGu9lrOvoLDV11gb14QibfjWOArqDfsuFzL7du4Y7CQkBqCAnAgfgACTzHYBx66DGsp0KvGk4q7JgiQAFASBgZwKg9i3nYcAZ2nYBgKp+WBibQpRzPwFQKB4GQTY0H5nBpOWAGvDPImi2N-EbgQMmZB4pggboKzMNAkhdg83zGWcsy4ID5FdBsTYbYTQnu4UUF1IiG3piQO41AM74kyKrSI3JFhsRAK4Pw9lhCHBrP1MU8AWL+0Dt6b2IsQEJFOkOP+cMMpZQqHAV4JBehMgcK4Wk6AX7ikWivDOXDZLNi8AAL3-nWbq9Isj7CgBfUgiiAA8ul9L+h1g4HU-plGDEGDnMkVDf56kYmCRcUBxo-HpIsPSBlaR+Dsf6IyUBPLcgCkFCAfgPHBRcZ5YhPkjGFhMdrHU-D0CmmChAGA+CHRPAQK8d4isrggBuHcJkitTjIBtIE3a-gMHGnCPmPWoieF8IgCOXuTjaR+IOHEXuPiIC1L1rknSvR8wB2CeQ7WpT0zlOYVdTpCYo4x3lNlSwA4KgJGBFjPWvdEYtQOMgeZBScgHGSDAHUg9OG8BmmPOsWVLBXDyoQMgukAzNkpoGNwIRfQjCpvEu+tU344hsJ-S5BVulCiGfsbpyTPAXRIQcx0MCp4HzngCReEIagIA0D-QgrhnjJlqtGJYGw940PBUfMCEFdhnxgiQS+wKnRT1RRkd4+w4DpLOLVV4dgYBooBHPUhZ5iplGAogM4lDglRyYn-d6s9OXMLrLzTORUO7supVKUa4AwCGLzlkAu+tEHG1NpwsEltrZUs5c7VpfkKganXJubcu4lqrX+MtYQgSfn5QYny0xVpBVYHpG9F631BgkANUajUW4dxqj2RlCBCBmynR6qmOBppSK8F4IzHJpJ9n8SpNq51Od970tntik+eLHwkEGNKZaKFMqOg1PeF05AQGMqaGWABmc02AUPsfXFUFkxqIHMOMcyok5TjnEuFca4Nw+pNf6j2dYFXa11pdT2pcjblzVbSQEb8YwzyZdipqt5e51ozY20+j4jhWmba3EtD4eBW2QbzVMDsEiDyui7G1vLOL8sdRy51rqfzupIMtTalrBAuyynHSghUHYylIlTVFlpCo2GVspam0900rtAuQd2lYvQ-1cKcMEssrZXSypgEgSQ8H7HkYmM8xz55KVOC0deYB3YPAudvKmNzBq6ReFvF5uA3nYcdN1eIYRGj4RIHrO9NDfYJFAu8VoVBpp61HjyMAeViKjtFPnCdxdp1IIrneGNqtVZnrLIIkgvc22jkTpOGcC5lyrm9b63cBxhbXuHoE0V9Io6+0MZrRVE69ZHM8D-ETuri5CeATOhA-yrTCrrLxCL8auzmAsGoZgGgtA6B4PwIQogJCCBkPIJQxQbAPnKC4WBXhlJ+ACFoUgoRwhRHCIQLQaR8lZEq7kdYEoihWDy2USo1RagAgaE0NOyl2hoaoJMcw8xIjAHjFQEcIwxhZEiMoPIuICipAOHF+LiWgjJb0GlwwmXjBKGYBYIAA)

```ts
import { DurableObject } from "cloudflare:workers";
import * as puppeteer from "@cloudflare/puppeteer";

interface Env {
	MYBROWSER: Fetcher;
	BUCKET: R2Bucket;
	BROWSER: DurableObjectNamespace;
}

export default {
	async fetch(request, env): Promise<Response> {
		const obj = env.BROWSER.getByName("browser");

		// Send a request to the Durable Object, then await its response
		const resp = await obj.fetch(request);

		return resp;
	},
} satisfies ExportedHandler<Env>;

const KEEP_BROWSER_ALIVE_IN_SECONDS = 60;

export class Browser extends DurableObject<Env> {
	private browser?: puppeteer.Browser;
	private keptAliveInSeconds: number = 0;
	private storage: DurableObjectStorage;

	constructor(state: DurableObjectState, env: Env) {
		super(state, env);
		this.storage = state.storage;
	}

	async fetch(request: Request): Promise<Response> {
		// Screen resolutions to test out
		const width: number[] = [1920, 1366, 1536, 360, 414];
		const height: number[] = [1080, 768, 864, 640, 896];

		// Use the current date and time to create a folder structure for R2
		const nowDate = new Date();
		const coeff = 1000 * 60 * 5;
		const roundedDate = new Date(
			Math.round(nowDate.getTime() / coeff) * coeff,
		).toString();
		const folder = roundedDate.split(" GMT")[0];

		// If there is a browser session open, re-use it
		if (!this.browser || !this.browser.connected) {
			console.log(`Browser DO: Starting new instance`);
			try {
				this.browser = await puppeteer.launch(this.env.MYBROWSER);
			} catch (e) {
				console.log(
					`Browser DO: Could not start browser instance. Error: ${e}`,
				);
			}
		}

		// Reset keptAlive after each call to the DO
		this.keptAliveInSeconds = 0;

		// Check if browser exists before opening page
		if (!this.browser)
			return new Response("Browser launch failed", { status: 500 });

		const page = await this.browser.newPage();

		// Take screenshots of each screen size
		for (let i = 0; i < width.length; i++) {
			await page.setViewport({ width: width[i], height: height[i] });
			await page.goto("https://workers.cloudflare.com/");
			const fileName = `screenshot_${width[i]}x${height[i]}`;
			const sc = await page.screenshot();

			await this.env.BUCKET.put(`${folder}/${fileName}.jpg`, sc);
		}

		// Close tab when there is no more work to be done on the page
		await page.close();

		// Reset keptAlive after performing tasks to the DO
		this.keptAliveInSeconds = 0;

		// Set the first alarm to keep DO alive
		const currentAlarm = await this.storage.getAlarm();
		if (currentAlarm == null) {
			console.log(`Browser DO: setting alarm`);
			const TEN_SECONDS = 10 * 1000;
			await this.storage.setAlarm(Date.now() + TEN_SECONDS);
		}

		return new Response("success");
	}

	async alarm(): Promise<void> {
		this.keptAliveInSeconds += 10;

		// Extend browser DO life
		if (this.keptAliveInSeconds < KEEP_BROWSER_ALIVE_IN_SECONDS) {
			console.log(
				`Browser DO: has been kept alive for ${this.keptAliveInSeconds} seconds. Extending lifespan.`,
			);
			await this.storage.setAlarm(Date.now() + 10 * 1000);
			// You can ensure the ws connection is kept alive by requesting something
			// or just let it close automatically when there is no work to be done
			// for example, `await this.browser.version()`
		} else {
			console.log(
				`Browser DO: exceeded life of ${KEEP_BROWSER_ALIVE_IN_SECONDS}s.`,
			);
			if (this.browser) {
				console.log(`Closing browser.`);
				await this.browser.close();
			}
		}
	}
}
```

## 6. Test

Test your Worker locally:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf dev
```

Wrangler

npmyarnpnpm

```
npx wrangler dev
```

```
yarn wrangler dev
```

```
pnpm wrangler dev
```

Connect to remote Browser Run during local development

By default, local development runs Puppeteer, Playwright, CDP, and `.quickAction()` against local Chrome. To connect to Cloudflare's managed Browser Run service instead, set `dev: { remote: true }` on `bindings.browser()` in `cloudflare.config.ts` (or `"remote": true` on the browser binding in Wrangler configuration). For more information, refer to [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings).

## 7. Deploy

Deploy your Worker to the Cloudflare global network:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy
```

Wrangler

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

## Related resources

- Other [Puppeteer examples](https://developers.cloudflare.com/browser-run/examples/#browser-automation-examples)
- Get started with [Durable Objects](https://developers.cloudflare.com/durable-objects/get-started/)
- [Using R2 from Workers](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/how-to/browser-run-with-do/#page","headline":"Deploy a Browser Run Worker with Durable Objects","description":"Use the Browser Run API along with Durable Objects to take screenshots from web pages and store them in R2.","url":"https://developers.cloudflare.com/browser-run/how-to/browser-run-with-do/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/how-to/browser-run-with-do/og.png?v=33efece5ee628220","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["JavaScript"]}
```
