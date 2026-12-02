---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure Load Balancing with Regional Services and Customer Metadata Boundary.
title: Load Balancing
image: https://developers.cloudflare.com/data-localization/how-to/load-balancing/og.png?v=59ed1e7d5a87f086
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/data-localization/llms.txt
> Use this file to discover all available pages before exploring further.

# Load Balancing

The following sections describe how to configure Load Balancing with Regional Services and Customer Metadata Boundary to control where load balancing decisions and traffic processing occur.

## Regional Services

You can load balance traffic at different levels of the networking stack depending on the [proxy mode](https://developers.cloudflare.com/load-balancing/understand-basics/proxy-modes/): Layer 7 (`HTTP/S`) and Layer 4 (`TCP`) are supported; however, `DNS-only` is not supported, as it is not [proxied](https://developers.cloudflare.com/dns/proxy-status/).

To configure Regional Services for hostnames [proxied](https://developers.cloudflare.com/dns/proxy-status/) (meaning traffic routes through Cloudflare) through Cloudflare and ensure that the Load Balancer is available only in-region, follow these steps for the dashboard or API configuration:

1. In the Cloudflare dashboard, go to the **Load balancing** page. [Go to **Load Balancing** ↗](https://dash.cloudflare.com/?to=/:account/:zone/traffic/load-balancing)
2. Follow the steps to [create a load balancer](https://developers.cloudflare.com/load-balancing/load-balancers/create-load-balancer/#create-a-load-balancer).
3. From the **Data Localization** dropdown, select the region you would like to use on your domain.
4. Select **Next** and continue with the regular setup.
5. Select **Save**.

1) Follow the instructions outlined to [create a load balancer](https://developers.cloudflare.com/load-balancing/load-balancers/create-load-balancer/#create-a-load-balancer) via API.
2) Run the [API POST](https://developers.cloudflare.com/data-localization/regional-services/regional-hostnames/#configure-regional-services-via-api) command on the Load Balancer hostname to create a `regional_hostnames` with a specific region.

## Customer Metadata Boundary

[Load Balancing Analytics](https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/) are available with Customer Metadata Boundary set to `US` or `EU`. Load balancing request analytics and endpoint health events are stored in, and served from, the region you select.

With Customer Metadata Boundary set to `EU`:

- **Request analytics** are available in the dashboard and the API. **Traffic** > **Load Balancing Analytics** > **Overview** and **Latency** are populated in the zone dashboard, and the [GraphQL Analytics API](https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/#graphql-analytics) serves load balancing request datasets from the EU.
- **Health events** are available in the dashboard and the API. **Traffic** > **Load Balancing Analytics** > **Logs** is populated, and the account-scoped [`lbHealthEvents` and `lbHealthEntitiesGroups`](https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/#health-events) GraphQL datasets serve health events from the EU.
- Refer to [GraphQL datasets](https://developers.cloudflare.com/data-localization/metadata-boundary/graphql-datasets/) for the supported datasets.
- As with other analytics subject to Customer Metadata Boundary, users outside the EU need [out-of-region access](https://developers.cloudflare.com/data-localization/metadata-boundary/out-of-region-access/) enabled to view these analytics.

Refer to the [Load Balancing documentation](https://developers.cloudflare.com/load-balancing/) for more information.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/data-localization/how-to/load-balancing/#page","headline":"Load Balancing","description":"Configure Load Balancing with Regional Services and Customer Metadata Boundary.","url":"https://developers.cloudflare.com/data-localization/how-to/load-balancing/","inLanguage":"en","image":"https://developers.cloudflare.com/data-localization/how-to/load-balancing/og.png?v=59ed1e7d5a87f086","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
