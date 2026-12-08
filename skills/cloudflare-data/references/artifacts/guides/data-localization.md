---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Store Artifacts repo data within a selected jurisdiction and keep request processing in the same region.
title: Data localization
image: https://developers.cloudflare.com/artifacts/guides/data-localization/og.png?v=c3960a5e5d71fe81
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# Data localization

Artifacts jurisdictions ensure repo data is stored and processed by Artifacts only within a selected location. Set a jurisdiction when you create a namespace to apply the restriction to every repo in that namespace.

The jurisdiction controls where Artifacts stores repo data and runs the backend that serves it. It does not control where Cloudflare receives and handles requests before they reach that backend. To keep request processing in the same region, refer to [Keep request processing within a region](#keep-request-processing-within-a-region).

## Supported jurisdictions

Artifacts supports the following jurisdictions:

| Jurisdiction | Location |
| --- | --- |
| `unrestricted` | No restriction (default) |
| `eu` | European Union |
| `us` | United States |
| `fedramp` | FedRAMP-compliant data centers in the United States |

## Create a namespace with a jurisdiction

To restrict a namespace to the European Union, set the jurisdiction to `eu` when you create the namespace:

```sh
cf artifacts namespaces create --namespace my-eu-namespace --jurisdiction eu
```

```bash
curl --request POST \
  "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "namespace": "my-eu-namespace",
    "jurisdiction": "eu"
  }'
```

The selected jurisdiction applies to every repo in the namespace. You cannot change the jurisdiction after creating the namespace. The `jurisdiction` parameter is optional. If you omit it, the namespace remains unrestricted.

For command and endpoint details, refer to [CLI commands](https://developers.cloudflare.com/artifacts/api/cli-commands/) and [REST API](https://developers.cloudflare.com/artifacts/api/rest-api/#create-a-namespace).

## Keep request processing within a region

Requests to the Artifacts REST API (`api.cloudflare.com`) and to the Artifacts Git remote (`<ACCOUNT_ID>.artifacts.cloudflare.net`) can be received and handled at any Cloudflare data center before they reach a repo in a restricted namespace. For example, a `git push` from the United States to a repo in an `eu` namespace is first processed in the United States.

To keep both storage and request processing within a region:

1. Create the namespace with a jurisdiction, as described in [Create a namespace with a jurisdiction](#create-a-namespace-with-a-jurisdiction).
2. Interact with repos in the namespace through the [Artifacts Workers binding](https://developers.cloudflare.com/artifacts/api/workers-binding/) rather than the Artifacts REST API. Note that the Workers binding currently supports repository management, imports, forks, and reads — pushing commits still requires the Artifacts Git remote ( `<ACCOUNT_ID>.artifacts.cloudflare.net`).
3. Serve the Worker that uses the binding on a [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) with [Regional Services](https://developers.cloudflare.com/data-localization/regional-services/) enabled for the same region (requires an Enterprise plan with the Regional Services add-on, and cannot be combined with Smart Placement). Regional Services ensures Cloudflare decrypts and processes requests to that hostname within the selected region.
4. Disable the Worker's [`workers.dev`](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#disabling-workersdev) route ( `workers_dev = false`), [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/#enable-or-disable-version-urls) ( `preview_urls = false`), and any `workers.dev` [Preview URLs](https://developers.cloudflare.com/workers/previews/custom-domains/#enable-workersdev-preview-urls), because `workers.dev` hostnames do not use Regional Services.

This is the same approach Durable Objects uses for jurisdictions. For more information, refer to [Durable Objects data location](https://developers.cloudflare.com/durable-objects/reference/data-location/#restrict-durable-objects-to-a-jurisdiction).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/guides/data-localization/#page","headline":"Data localization","description":"Store Artifacts repo data within a selected jurisdiction and keep request processing in the same region.","url":"https://developers.cloudflare.com/artifacts/guides/data-localization/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/guides/data-localization/og.png?v=c3960a5e5d71fe81","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
