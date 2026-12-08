---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Basin SQL pricing based on data scanned, with included usage details and billing examples.
title: Pricing
image: https://developers.cloudflare.com/basin-sql/platform/pricing/og.png?v=beaa6d5359272bf8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/basin-sql/llms.txt
> Use this file to discover all available pages before exploring further.

# Pricing

Note

Basin SQL requires an active [R2 subscription](https://developers.cloudflare.com/r2/get-started/). Your account must also have a [linked payment card](https://developers.cloudflare.com/billing/get-started/create-billing-profile/).

Basin SQL charges based on a single dimension:

- **Data scanned**: The volume of compressed data read from R2 to execute your query.

Basin SQL pricing is additive to standard [R2 storage and operations](https://developers.cloudflare.com/r2/pricing/) and [Basin Catalog](https://developers.cloudflare.com/basin-catalog/platform/pricing/) charges. When the query engine reads files, those requests count as R2 Class B (read) operations. R2 does not charge for egress, so there is no additional data transfer cost.

All included usage is on a monthly basis.

## Basin SQL pricing

|  | Pricing |
| --- | --- |
| Included | 10 GB / month |
| Data scanned | $0.0025 / GB ($2.50 / TB) |

### What counts as data scanned

Data scanned is the compressed bytes read from R2 object storage to answer your query. This matches what you see in your R2 bucket — if a Parquet file is 100 MB on disk, scanning that file bills for 100 MB.

- **Minimum per query**: 10 MB. If a query scans less than 10 MB, you are billed for 10 MB.
- **Failed queries**: Queries that fail due to a system error or syntax error caught before execution are not charged. Queries that fail mid-execution due to a runtime error are also not charged.
- **Metadata-only operations**: Operations such as `EXPLAIN`, `SHOW`, and `DESCRIBE` do not scan data and are free. Standard R2 and Basin Catalog request charges still apply.

## Billing examples

[R2 Standard storage pricing is increasing](https://developers.cloudflare.com/changelog/post/2026-12-08-r2-pricing-update/) to $0.0185 / GB-month on January 1, 2027, and these examples use the new rate. Existing pay-as-you-go subscriptions move to the new rate on March 15, 2027.

### Example 1: Ad-hoc analytics on 500 GB of Parquet data

A user stores 500 GB of Parquet data in Basin Catalog and runs queries that scan a total of 50 GB of compressed data during the month.

| Dimension | Usage | Included | Billable | Cost |
| --- | --- | --- | --- | --- |
| R2 storage | 500 GB-month | 10 GB-month | 490 GB-month | $9.07 |
| Basin SQL (data scanned) | 50 GB | 10 GB | 40 GB | $0.10 |
| **Total** |  |  |  | **$9.17** |

### Example 2: Heavy query workload on 10 TB dataset

A data team stores 10 TB of compressed Parquet/Iceberg data and scans 50 TB of data per month across their queries. The team also makes 2 million catalog operations with compaction processing 500 GB.

| Dimension | Usage | Included | Billable | Cost |
| --- | --- | --- | --- | --- |
| R2 storage | 10,000 GB-month | 10 GB-month | 9,990 GB-month | $184.82 |
| Basin SQL (data scanned) | 50,000 GB | 10 GB | 49,990 GB | $124.98 |
| Basin Catalog operations | 2,000,000 | 1,000,000 | 1,000,000 | $9.00 |
| Basin Catalog compaction (data) | 500 GB | 10 GB | 490 GB | $2.45 |
| **Total** |  |  |  | **$321.25** |

## Frequently asked questions

### Is there a minimum billing increment per query?

Yes. Each query is billed for a minimum of 10 MB of data scanned. This covers the overhead of initializing the query engine.

### Does data scanned include R2 egress fees?

No. R2 does not charge for egress. The query engine runs within the Cloudflare network adjacent to R2 storage, so there are no data transfer costs.

## Cloudflare billing policy

To learn more about how usage is billed, refer to [Cloudflare Billing Policy](https://developers.cloudflare.com/billing/understand/billing-policy/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/basin-sql/platform/pricing/#page","headline":"Pricing","description":"Basin SQL pricing based on data scanned, with included usage details and billing examples.","url":"https://developers.cloudflare.com/basin-sql/platform/pricing/","inLanguage":"en","image":"https://developers.cloudflare.com/basin-sql/platform/pricing/og.png?v=beaa6d5359272bf8","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
