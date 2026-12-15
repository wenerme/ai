---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Choose a location hint or jurisdiction for the R2 bucket that stores your Basin Catalog data.
title: Data location
image: https://developers.cloudflare.com/basin-catalog/platform/data-location/og.png?v=300cb9b3c26c65f1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/basin-catalog/llms.txt
> Use this file to discover all available pages before exploring further.

# Data location

Basin Catalog stores Iceberg table metadata and data in its corresponding R2 bucket. When you create a catalog with a new bucket, you can use automatic placement, provide a location hint, or choose a supported jurisdiction. When you use an existing bucket, the bucket keeps its location and jurisdiction.

## Automatic placement

**Automatic** is the default for new buckets. R2 chooses the closest available region based on where the request to create the bucket originates.

## Location hints

A location hint tells R2 which region you expect most access to your data to come from. R2 uses this hint on a best-effort basis. For the supported regions and how R2 applies hints, refer to [R2 location hints](https://developers.cloudflare.com/r2/reference/data-location/#location-hints).

1. In the Cloudflare dashboard, go to **Basin Catalog**. [Go to **Basin Catalog** ↗](https://dash.cloudflare.com/?to=/:account/data-catalog/overview)
2. Select **Create catalog** and enter a name for a new bucket in **Catalog name**.
3. Under **Location**, keep **Automatic** selected.
4. Expand **Provide a location hint (optional)** and select a region.
5. Select **Next** to configure table maintenance, then review your settings and select **Create Catalog**.

## Jurisdictional restrictions

A jurisdiction restricts where Basin Catalog and R2 store and process data in R2. R2 chooses the location within the selected jurisdiction automatically. A jurisdiction is selected when you create the catalog and cannot be changed once the catalog is created.

FedRAMP Moderate is the only jurisdiction you can specify in Basin Catalog. It appears as **FedRAMP** in the dashboard for accounts with access to it.

FedRAMP Moderate beta

Basin Catalog support for the FedRAMP Moderate jurisdiction is in beta and is awaiting FedRAMP Moderate certification.

Catalog names must be unique across all jurisdictions in your account, even though R2 allows buckets with the same name in different jurisdictions. For details, refer to [Catalog names across jurisdictions](https://developers.cloudflare.com/basin-catalog/platform/limits/#catalog-names-across-jurisdictions).

### Create a catalog in the FedRAMP Moderate jurisdiction

1. In the Cloudflare dashboard, go to **Basin Catalog**. [Go to **Basin Catalog** ↗](https://dash.cloudflare.com/?to=/:account/data-catalog/overview)
2. Select **Create catalog** and enter a bucket name in **Catalog name**.
3. For a new bucket, under **Location**, select **Specify jurisdiction**, then select **FedRAMP**. For an existing FedRAMP bucket, the dashboard uses the bucket's jurisdiction. If the name matches buckets in multiple supported jurisdictions, select **FedRAMP** under **Bucket jurisdiction**.
4. If the dashboard shows **Catalog credential**, enter an API token scoped to the bucket with **R2 Storage Bucket Item Write** and **Basin Catalog Write** permissions. If you have permission to create account API tokens, the dashboard generates a bucket-scoped token for you.
5. Select **Next** to configure table maintenance, then review your settings and select **Create Catalog**.

Note

Cloudflare Enterprise customers may contact their account team or [**Cloudflare Support**](https://developers.cloudflare.com/support/contacting-cloudflare-support/) to get access to the FedRAMP jurisdiction.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/basin-catalog/platform/data-location/#page","headline":"Data location","description":"Choose a location hint or jurisdiction for the R2 bucket that stores your Basin Catalog data.","url":"https://developers.cloudflare.com/basin-catalog/platform/data-location/","inLanguage":"en","image":"https://developers.cloudflare.com/basin-catalog/platform/data-location/og.png?v=300cb9b3c26c65f1","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
