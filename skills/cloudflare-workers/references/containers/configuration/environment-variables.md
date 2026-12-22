---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Runtime and user-defined environment variables available inside Container instances.
title: Environment Variables
image: https://developers.cloudflare.com/containers/configuration/environment-variables/og.png?v=2ce5b2228960b5cc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Environment Variables

## Runtime environment variables

The container runtime automatically sets the following variables:

- `CLOUDFLARE_APPLICATION_ID` - the ID of the Containers application
- `CLOUDFLARE_COUNTRY_A2` - the [ISO 3166-1 Alpha 2 code ↗︎](https://www.iso.org/obp/ui/#search/code/) of a country the container is placed in
- `CLOUDFLARE_LOCATION` - a name of a location the container is placed in
- `CLOUDFLARE_REGION` - a region name
- `CLOUDFLARE_DURABLE_OBJECT_ID` - the ID of the Durable Object instance that the container is bound to. You can use this to identify particular container instances on the dashboard.

## User-defined environment variables

Pass environment variables in the `env` option when you start a container instance with [`ctx.container.start()`](https://developers.cloudflare.com/containers/api/durable-object-container/#start):

```js
const container = this.ctx.container;
container.start({
	image: container.images.base,
	enableInternet: false,
	env: {
		MY_CUSTOM_VAR: "value",
		ANOTHER_VAR: "another_value",
	},
});
```

In production, processes that you start with [`exec()`](https://developers.cloudflare.com/containers/api/durable-object-container/#exec) do not receive these variables, except `PATH`. Local Docker development can inherit them. To make your code work in both environments, pass the variables in the `env` option of `exec()`.

Outbound HTTPS interception

If you use `NODE_EXTRA_CA_CERTS` to [trust the outbound HTTPS interception CA](https://developers.cloudflare.com/containers/configuration/outbound-traffic/#trust-the-ca-certificate), set it before Node.js starts. For the main container process, set it in your Dockerfile with `ENV`, in the entrypoint, or in the `env` option of `start()`. For a process that you launch with `exec()`, pass it in the `env` option of that call.

More details about defining environment variables and secrets can be found in [this example](https://developers.cloudflare.com/containers/examples/env-vars-and-secrets).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/containers/configuration/environment-variables/#page","headline":"Environment Variables","description":"Runtime and user-defined environment variables available inside Container instances.","url":"https://developers.cloudflare.com/containers/configuration/environment-variables/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/configuration/environment-variables/og.png?v=2ce5b2228960b5cc","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
