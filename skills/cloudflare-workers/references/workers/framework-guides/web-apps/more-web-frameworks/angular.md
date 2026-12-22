---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create an Angular application and deploy it to Cloudflare Workers with Workers Assets.
title: Angular
image: https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/angular/og.png?v=85740b9169f42654
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Angular

This guide shows you how to build an [Angular ↗︎](https://angular.dev/) single-page application and deploy it to Cloudflare Workers as [static assets](https://developers.cloudflare.com/workers/static-assets/) with the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/).

## 1. Set up a new project

[Install `cf`](https://developers.cloudflare.com/cf/get-started/), then use the Angular CLI to create a project without server-side rendering (SSR):

npmyarnpnpm

```
npx @angular/cli@latest new my-angular-app --no-ssr
```

```
yarn dlx @angular/cli@latest new my-angular-app --no-ssr
```

```
pnpx @angular/cli@latest new my-angular-app --no-ssr
```

Change to the project directory and configure it for Workers:

```sh
cd my-angular-app
cf init .
```

Review and confirm the detected settings. `cf` reads the browser output directory from `angular.json` and creates `cloudflare.config.ts` with [single-page application routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/) enabled. It leaves `angular.json` unchanged.

For an existing project, run `cf init .` from the workspace root. Automatic setup supports a single client-rendered Angular application with a root `index.html` and no localized builds. For server-rendered applications, use [Wrangler](https://developers.cloudflare.com/workers/wrangler/) instead.

## 2. Develop locally

Start the Angular development server (`ng serve`) through `cf`:

```sh
cf dev
```

Open the local URL printed in your terminal. Stop the server with **Ctrl+C** before building the application.

## 3. Build and deploy your project

Run the following command to build and deploy your application:

```sh
cf deploy
```

`cf deploy` runs `ng build` and uploads only the browser assets (`dist/my-angular-app/browser` in this example). To build without deploying, run `cf build`.

Follow the prompts to sign in if needed, then open the `workers.dev` URL that `cf` prints.

---

## Static assets

By default, Cloudflare first tries to match a request path against a static asset path, which is based on the file structure of the uploaded asset directory. This is either the directory specified by `assets.directory` in your Wrangler config or, in the case of the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/), the output directory of the client build. Failing that, we invoke a Worker if one is present. If there is no Worker, or the Worker then uses the asset binding, Cloudflare will fallback to the behaviour set by [`not_found_handling`](https://developers.cloudflare.com/workers/static-assets/#routing-behavior).

Refer to the [routing documentation](https://developers.cloudflare.com/workers/static-assets/routing/) for more information about how routing works with static assets, and how to customize this behavior.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/angular/#page","headline":"Angular","description":"Create an Angular application and deploy it to Cloudflare Workers with Workers Assets.","url":"https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/angular/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/angular/og.png?v=85740b9169f42654","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["spa","Angular"]}
```
