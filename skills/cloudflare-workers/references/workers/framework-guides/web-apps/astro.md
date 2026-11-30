---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create an Astro application and deploy it to Cloudflare Workers with Workers Assets.
title: Astro
image: https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/og.png?v=071f5478c0a61a9e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Astro

**Start from CLI**: Scaffold an Astro project on Workers, and pick your template.

npmyarnpnpm

```
npm create cloudflare@latest -- my-astro-app --framework=astro
```

```
yarn create cloudflare my-astro-app --framework=astro
```

```
pnpm create cloudflare@latest my-astro-app --framework=astro
```

---

**Or just deploy**: Create a static blog with Astro and deploy it on Cloudflare Workers, with CI/CD and previews all set up for you.

[![Deploy to Workers](https://deploy.workers.cloudflare.com/button)](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/deploy-to-workers&repository=https://github.com/cloudflare/templates/tree/main/astro-blog-starter-template)

To move an existing Astro project from Vercel, refer to [Migrate Astro from Vercel to Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/astro/).

## What is Astro?

[Astro ↗︎](https://astro.build/) is a JavaScript web framework designed for creating websites that display large amounts of content (such as blogs, documentation sites, or online stores).

Astro emphasizes performance through minimal client-side JavaScript - by default, it renders as much content as possible at build time, or [on-demand ↗︎](https://docs.astro.build/en/guides/on-demand-rendering/) on the "server" - this can be a Cloudflare Worker. [“Islands” ↗︎](https://docs.astro.build/en/concepts/islands/) of JavaScript are added only where interactivity or personalization is needed.

Astro is also framework-agnostic, and supports every major UI framework, including React, Preact, Svelte, Vue, SolidJS, via its official [integrations ↗︎](https://astro.build/integrations/).

To add a content management system (CMS) to an Astro site on Workers, refer to [EmDash](https://developers.cloudflare.com/workers/framework-guides/web-apps/emdash/).

## Deploy a new Astro project on Workers

1. **Create a new project with the create-cloudflare CLI (C3).**&#110;pmyarnpnpm

   ```
   npm create cloudflare@latest -- my-astro-app --framework=astro
   ```

   ```
   yarn create cloudflare my-astro-app --framework=astro
   ```

   ```
   pnpm create cloudflare@latest my-astro-app --framework=astro
   ```

   <details><summary>

   What's happening behind the scenes?</summary>

When you run this command, C3 creates a new project directory, initiates <a href="https://docs.astro.build/en/tutorial/1-setup/2/">Astro's official setup tool ↗︎</a>, and configures the project for Cloudflare. It then offers the option to instantly deploy your application to Cloudflare.</details>

2. **Develop locally.**

   After creating your project, run the following command in your project directory to start a local development server.npmyarnpnpm

   ```
   npm run dev
   ```

   ```
   yarn run dev
   ```

   ```
   pnpm run dev
   ```

3. **Deploy your project.**

   You can deploy your project to a [`*.workers.dev` subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) or a [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) from your local machine or any CI/CD system (including [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/#workers-builds)). Use the following command to build and deploy. If you're using a CI service, be sure to update your "deploy command" accordingly.npmyarnpnpm

   ```
   npm run deploy
   ```

   ```
   yarn run deploy
   ```

   ```
   pnpm run deploy
   ```

## Deploy an existing Astro project on Workers

Automatic configuration

Run `wrangler deploy` in a project without a Wrangler configuration file and Wrangler will automatically detect Astro, generate the necessary configuration, and deploy your project.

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

Learn more about [automatic project configuration](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/).

AstroDetected

Generated configuration

wrangler.jsonc

main:dist/\_worker.js/index.js

wrangler.jsonc

assets:directory: ./dist, binding: ASSETS

wrangler.jsonc

observability:enabled: true

astro.config.mjs

adapter:@astrojs/cloudflare

WorkersDeployed

Wrangler handles configuration automatically

## Manual configuration

If you prefer to configure your project manually, follow the steps below.

### If you have a static site

If your Astro project is entirely pre-rendered, follow these steps:

1. **Add a Wrangler configuration file**

   In your project root, create a Wrangler configuration file with the following content:

   ```jsonc
   {
   	"name": "my-astro-app",
   	// Set this to today's date
   	"compatibility_date": "2026-11-30",
   	"assets": {
   		"directory": "./dist"
   	}
   }
   ```

   ```toml
   name = "my-astro-app"
   # Set this to today's date
   compatibility_date = "2026-11-30"

   [assets]
   directory = "./dist"
   ```

   <details><summary>

   What's this configuration doing?</summary>

The key part of this config is the <code>assets</code> field, which tells Wrangler where to find your static assets. In this case, we're telling Wrangler to look in the <code>./dist</code> directory. If your assets are in a different directory, update the <code>directory</code> value accordingly. Read about other <a href="https://developers.cloudflare.com/workers/wrangler/configuration/#assets">asset configuration options</a>.

   Also note how there's no <code>main</code> field in this config - this is because you're only serving static assets, so no Worker code is needed for on demand rendering/SSR.</details>

2. **Build and deploy your project**

   You can deploy your project to a [`*.workers.dev` subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) or a [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) from your local machine or any CI/CD system (including [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/#workers-builds)). Use the following command to build and deploy. If you're using a CI service, be sure to update your "deploy command" accordingly.npmyarnpnpm

   ```
   npx astro build
   ```

   ```
   yarn astro build
   ```

   ```
   pnpm astro build
   ```

   npmyarnpnpm

   ```
   npx wrangler@latest deploy
   ```

   ```
   yarn dlx wrangler@latest deploy
   ```

   ```
   pnpx wrangler@latest deploy
   ```

### If your site uses on demand rendering

If your Astro project uses [on demand rendering (also known as SSR) ↗︎](https://docs.astro.build/en/guides/on-demand-rendering/), follow these steps:

1. **Install the Astro Cloudflare adapter**npmyarnpnpm

   ```
   npx astro add cloudflare
   ```

   ```
   yarn astro add cloudflare
   ```

   ```
   pnpm astro add cloudflare
   ```

   <details><summary>

   What's happening behind the scenes?</summary>

This command installs the Cloudflare adapter and makes the appropriate changes to your <code>astro.config.mjs</code> file in one step. By default, this sets the build output configuration to <code>output: 'server'</code>, which server renders all your pages by default. If there are certain pages that *don't* need on demand rendering/SSR, for example static pages like a privacy policy, you should set <code>export const prerender = true</code> for that page or route to pre-render it. You can read more about the adapter configuration options <a href="https://docs.astro.build/en/guides/integrations-guide/cloudflare/#options">in the Astro docs ↗︎</a>.</details>

2. **Add a `.assetsignore` file** Create a `.assetsignore` file in your `public/` folder, and add the following lines to it:

   *.assetsignoretxt*



   ```txt
   _worker.js
   _routes.json
   ```

3. **Add a Wrangler configuration file**

   In your project root, create a Wrangler configuration file with the following content:

   ```jsonc
   {
   	"name": "my-astro-app",
   	"main": "./dist/_worker.js/index.js",
       "upload_source_maps": true,
   	// Update to today's date
   	// Set this to today's date
   	"compatibility_date": "2026-11-30",
   	"assets": {
   		"binding": "ASSETS",
   		"directory": "./dist"
   	},
   	"observability": {
   		"enabled": true
   	}
   }
   ```

   ```toml
   name = "my-astro-app"
   main = "./dist/_worker.js/index.js"
   upload_source_maps = true
   # Set this to today's date
   compatibility_date = "2026-11-30"

   [assets]
   binding = "ASSETS"
   directory = "./dist"

   [observability]
   enabled = true
   ```

   <details><summary>

   What's this configuration doing?</summary>

The key parts of this config are:
   - <code>main</code> points to the entry point of your Worker script. This is generated by the Astro adapter, and is what powers your server-rendered pages.
   - <code>assets.directory</code> tells Wrangler where to find your static assets. In this case, we're telling Wrangler to look in the <code>./dist</code> directory. If your assets are in a different directory, update the <code>directory</code> value accordingly.

   Read more about <a href="https://developers.cloudflare.com/workers/wrangler/configuration/">Wrangler configuration options</a> and <a href="https://developers.cloudflare.com/workers/wrangler/configuration/#assets">asset configuration options</a>.</details>

4. **Build and deploy your project**

   You can deploy your project to a [`*.workers.dev` subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) or a [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) from your local machine or any CI/CD system (including [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/#workers-builds)). Use the following command to build and deploy. If you're using a CI service, be sure to update your "deploy command" accordingly.npmyarnpnpm

   ```
   npx astro build
   ```

   ```
   yarn astro build
   ```

   ```
   pnpm astro build
   ```

   npmyarnpnpm

   ```
   npx wrangler@latest deploy
   ```

   ```
   yarn dlx wrangler@latest deploy
   ```

   ```
   pnpx wrangler@latest deploy
   ```

## Bindings

Note

You cannot use bindings if you're using Astro to generate a purely static site.

With bindings, your Astro application can be fully integrated with the Cloudflare Developer Platform, giving you access to compute, storage, AI and more. Refer to the [bindings overview](https://developers.cloudflare.com/workers/runtime-apis/bindings/) for more information on what's available and how to configure them.

With Astro 6 and `@astrojs/cloudflare` v13 or later, import `env` from `cloudflare:workers` to access bindings in server-rendered pages and endpoints. Refer to the [Astro docs ↗︎](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#cloudflare-runtime) for more on accessing the Workers runtime.

To follow this example, [add a KV binding](https://developers.cloudflare.com/kv/concepts/kv-namespaces/#bind-your-kv-namespace-in-configuration) named `MY_KV`. Run `wrangler types` to regenerate your binding types after updating your Wrangler configuration.

*src/pages/index.astroastro*

```astro
---
import { env } from "cloudflare:workers";

export const prerender = false;
const message = await env.MY_KV.get("message");
---

<p>{message ?? "No message stored."}</p>
```

If you are migrating from an earlier version that uses `Astro.locals.runtime.env`, refer to the [Astro migration guide ↗︎](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#removed-astrolocalsruntime-api).

## Sessions

Astro's [Sessions API ↗︎](https://docs.astro.build/en/guides/sessions/) allows you to store user data between requests, such as user preferences, shopping carts, or authentication credentials. When using the Cloudflare adapter, Astro automatically configures [Workers KV](https://developers.cloudflare.com/kv/) for session storage.

Wrangler automatically provisions a KV namespace named `SESSION` when you deploy, so no manual setup is required.

```astro
---
export const prerender = false;
const cart = await Astro.session?.get("cart");
---

<a href="/checkout">{cart?.length ?? 0} items</a>
```

You can customize the KV binding name with the [`sessionKVBindingName` ↗︎](https://docs.astro.build/en/guides/integrations-guide/cloudflare/#sessionkvbindingname) adapter option if you want to use a different binding name.

## Custom 404 pages

To serve a custom 404 page for your Astro site, add `not_found_handling` to your Wrangler configuration:

```jsonc
{
	"assets": {
		"directory": "./dist",
		"not_found_handling": "404-page"
	}
}
```

```toml
[assets]
directory = "./dist"
not_found_handling = "404-page"
```

This tells Cloudflare to serve your custom 404 page (for example, `src/pages/404.astro`) when a route is not found. Read more about [static asset routing behavior](https://developers.cloudflare.com/workers/static-assets/routing/).

## Astro's build configuration

The Astro Cloudflare adapter sets the build output configuration to `output: 'server'`, which means all pages are rendered on-demand in your Cloudflare Worker. If there are certain pages that *don't* need on demand rendering/SSR, for example static pages such as a privacy policy, you should set `export const prerender = true` for that page or route to pre-render it. You can read more about on-demand rendering [in the Astro docs ↗︎](https://docs.astro.build/en/guides/on-demand-rendering/).

If you want to use Astro as a static site generator, you do not need the Astro Cloudflare adapter. Astro will pre-render all pages at build time by default, and you can simply upload those static assets to be served by Cloudflare.

## Node.js requirements

Astro 5.x supports Node.js 18.20.8, Node.js 20.3.0 and later 20.x releases, or Node.js 22.0.0 or later. Astro 6.x and 7.x require Node.js 22.12.0 or later. If you use [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), its default Node.js version meets these requirements. If you override the default, select a version that meets [Astro's Node.js requirements ↗︎](https://docs.astro.build/en/install-and-setup/#prerequisites).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/#page","headline":"Astro","description":"Create an Astro application and deploy it to Cloudflare Workers with Workers Assets.","url":"https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/og.png?v=071f5478c0a61a9e","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["ssg","full-stack","Astro"]}
```
