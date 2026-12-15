---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure Regional Services for Workers for Platforms so your dynamic dispatch Worker and user Workers run only in a specific geographic region.
title: Regional Services
image: https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/regional-services/og.png?v=ee1b19ffc27dc15e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-for-platforms/llms.txt
> Use this file to discover all available pages before exploring further.

# Regional Services

Workers for Platforms supports [Regional Services](https://developers.cloudflare.com/data-localization/regional-services/), part of the [Data Localization Suite](https://developers.cloudflare.com/data-localization/). When you configure Regional Services on the hostname bound to your [dynamic dispatch Worker](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/dynamic-dispatch/), Cloudflare restricts Transport Layer Security (TLS) termination and request processing to data centers within your chosen region.

Because your dynamic dispatch Worker invokes user Workers in your dispatch namespace on the same Cloudflare data center, both the dispatch Worker and the user Workers it calls execute only within the configured region.

## Prerequisites

Before you configure Regional Services for Workers for Platforms, ensure that you have:

- An Enterprise plan with [Regional Services](https://developers.cloudflare.com/data-localization/regional-services/) turned on for your account. Contact your account team if you need this entitlement.
- A Cloudflare zone where you will bind your dynamic dispatch Worker to a [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) or a [proxied](https://developers.cloudflare.com/dns/proxy-status/) hostname with a [Workers Route](https://developers.cloudflare.com/workers/configuration/routing/routes/).
- A [dispatch namespace](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/get-started/) and a dynamic dispatch Worker ready to deploy.

## Configure Regional Services

Regional Services is configured per hostname using [Regional Hostnames](https://developers.cloudflare.com/data-localization/regional-services/regional-hostnames/). To regionalize your dynamic dispatch Worker and the user Workers it invokes, bind your dispatch Worker to a hostname on your zone, then assign a region to that hostname. If you bind your dispatch Worker to multiple hostnames, configure a Regional Hostname for each hostname you want to regionalize.

1. **Bind your dynamic dispatch Worker to a hostname on your zone.**

   Attach your dispatch Worker to a hostname using either a Custom Domain or a Workers Route with a proxied DNS record.

   A Custom Domain automatically creates the DNS record for your hostname.

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "my-dispatch-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-15",
   		env: {
   			DISPATCHER: bindings.dispatchNamespace({
   				namespace: "my-dispatch-namespace",
   			}),
   		},
   		domains: ["eu.example.com"],
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
   	"name": "my-dispatch-worker",
   	"main": "src/index.js",
   	// Set this to today's date
   	"compatibility_date": "2026-12-15",
   	"dispatch_namespaces": [
   		{
   			"binding": "DISPATCHER",
   			"namespace": "my-dispatch-namespace"
   		}
   	],
   	"routes": [
   		{
   			"pattern": "eu.example.com",
   			"custom_domain": true
   		}
   	]
   }
   ```

   ```toml
   name = "my-dispatch-worker"
   main = "src/index.js"
   # Set this to today's date
   compatibility_date = "2026-12-15"

   [[dispatch_namespaces]]
   binding = "DISPATCHER"
   namespace = "my-dispatch-namespace"

   [[routes]]
   pattern = "eu.example.com"
   custom_domain = true
   ```

   Create a [proxied](https://developers.cloudflare.com/dns/proxy-status/) DNS record for the hostname on your zone (for example, `eu.example.com`), then bind your dispatch Worker to that route:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig, triggers } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "my-dispatch-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-15",
   		env: {
   			DISPATCHER: bindings.dispatchNamespace({
   				namespace: "my-dispatch-namespace",
   			}),
   		},
   		triggers: [
   			triggers.fetch({
   				pattern: "eu.example.com/*",
   				zone: "example.com",
   			}),
   		],
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
   	"name": "my-dispatch-worker",
   	"main": "src/index.js",
   	// Set this to today's date
   	"compatibility_date": "2026-12-15",
   	"dispatch_namespaces": [
   		{
   			"binding": "DISPATCHER",
   			"namespace": "my-dispatch-namespace"
   		}
   	],
   	"routes": [
   		{
   			"pattern": "eu.example.com/*",
   			"zone_name": "example.com"
   		}
   	]
   }
   ```

   ```toml
   name = "my-dispatch-worker"
   main = "src/index.js"
   # Set this to today's date
   compatibility_date = "2026-12-15"

   [[dispatch_namespaces]]
   binding = "DISPATCHER"
   namespace = "my-dispatch-namespace"

   [[routes]]
   pattern = "eu.example.com/*"
   zone_name = "example.com"
   ```

2. **Assign a region to the hostname.**

   Configure a Regional Hostname for the hostname bound to your dispatch Worker via the dashboard or the API.
   1. In the Cloudflare dashboard, go to the **DNS** > **Records** page for your zone. [Go to **Records** ↗](https://dash.cloudflare.com/?to=/:account/:zone/dns/records)
   2. Locate or create the proxied DNS record for your dispatch Worker hostname (for example, `eu.example.com`).
   3. From the **Region** dropdown, select the region where you want traffic decrypted and processed (for example, *European Union* or *United States of America*).
   4. Select **Save**.

   First, list the regions available to your account:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>DLS: Write</code>
   - <code>DLS: Read</code>
   - <code>DNS Read</code>
   - <code>DNS Write</code></details>

   *List Regionsbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/addressing/regional_hostnames/regions" \
   	--request GET \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
   ```

   Then create a Regional Hostname entry for the hostname bound to your dispatch Worker (for example, `eu` for the European Union or `us` for the United States):<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>DLS: Write</code>
   - <code>DNS Write</code></details>

   *Create Regional Hostnamebash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/addressing/regional_hostnames" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"hostname": "eu.example.com",
   		"region_key": "eu"
   	}'
   ```

3. **Verify regionalization.**

   Confirm that traffic is processed in your configured region by following [Verify Regional Services behavior](https://developers.cloudflare.com/data-localization/how-to/#verify-regional-services-behavior).

## Limitations and caveats

- **Code and secrets distribution**: Regional Services restricts where TLS termination and Worker execution occur. Dispatch Worker and user Worker code and secrets are still deployed globally across the Cloudflare network.
- **Subrequests**: Regional Services applies to incoming requests on your regionalized hostname. It does not regionalize outgoing [subrequests](https://developers.cloudflare.com/workers/platform/limits/#subrequests) made by your dispatch Worker or user Workers to external origins or other services. Refer to [Data Localization limitations](https://developers.cloudflare.com/data-localization/limitations/#regional-services) for details.
- **Non-HTTP triggers**: Regional Services applies only to HTTP/HTTPS requests arriving on a regionalized hostname. It does not apply to other triggers such as [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) or [Queues](https://developers.cloudflare.com/queues/).
- **Incompatible features**: Regional Services is not compatible with `*.workers.dev` subdomains, [Smart Placement](https://developers.cloudflare.com/workers/configuration/placement/), or [Orange-to-Orange (O2O)](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/saas-customers/how-it-works/).
- **Storage bindings**: Regional Services controls where Workers execute, not where bound storage services persist data. To restrict storage location, configure jurisdiction settings separately where supported, such as [Durable Objects jurisdictions](https://developers.cloudflare.com/durable-objects/reference/data-location/#restrict-durable-objects-to-a-jurisdiction) or [R2 Jurisdictional Restrictions](https://developers.cloudflare.com/r2/reference/data-location/#jurisdictional-restrictions).
- **Customer Metadata Boundary**: When using [Customer Metadata Boundary](https://developers.cloudflare.com/data-localization/metadata-boundary/) outside the US, Workers dashboard Metrics and Analytics are unavailable. Use [Logpush](https://developers.cloudflare.com/data-localization/metadata-boundary/logpush-datasets/) to export logs instead.

## Related resources

- [Regional Services overview](https://developers.cloudflare.com/data-localization/regional-services/)
- [Configure Regional Hostnames](https://developers.cloudflare.com/data-localization/regional-services/regional-hostnames/)
- [Configure Workers with Data Localization](https://developers.cloudflare.com/data-localization/how-to/workers/)
- [Data Localization product compatibility](https://developers.cloudflare.com/data-localization/compatibility/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/regional-services/#page","headline":"Regional Services","description":"Configure Regional Services for Workers for Platforms so your dynamic dispatch Worker and user Workers run only in a specific geographic region.","url":"https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/regional-services/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/regional-services/og.png?v=ee1b19ffc27dc15e","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
