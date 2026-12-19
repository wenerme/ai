---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Supported regions for Geo Key Manager, Regional Services, and Customer Metadata Boundary.
title: Region support
image: https://developers.cloudflare.com/data-localization/region-support/og.png?v=71aa7f8656f36217
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/data-localization/llms.txt
> Use this file to discover all available pages before exploring further.

# Region support

The Data Localization Suite allows you to restrict where your data is processed and stored. The table below shows which regions are available for each DLS feature:

- **Geo Key Manager** — restricts where your TLS private keys are stored.
- **Regional Services** — restricts which Cloudflare data centers can decrypt and inspect your HTTPS traffic.
- **Customer Metadata Boundary (CMB)** — restricts where your logs and analytics data are stored.

## Region types

Regional Services regions come in two types:

- **Managed regions** — predefined regions that Cloudflare maintains, identified by a region key (for example, `eu` or `us`). These are the regions listed in the tables below. They are available to all accounts, though some may require specific entitlements. Most customers use a managed region.
- **Custom regions** — regions tailored to your account that restrict processing to a specific set of data centers, for when the managed regions do not meet your compliance requirements. Custom regions are set up through your account team. They are available for [Regionalized Spectrum Applications](https://developers.cloudflare.com/data-localization/regional-services/spectrum-applications/) and [Regionalized IP Bindings](https://developers.cloudflare.com/data-localization/regional-services/ip-bindings/), but not for [Regional Hostnames](https://developers.cloudflare.com/data-localization/regional-services/regional-hostnames/).

Managed and custom regions apply to **Regional Services**. The other Data Localization Suite features use their own region settings:

- **Customer Metadata Boundary** can be set to the **United States** or the **European Union**. By default no boundary is applied. FedRAMP customers set it to the United States.
- **Geo Key Manager** controls where TLS private keys are stored using its own set of locations.

The tables below show which managed regions each product supports.

## Available regions

Some regions are defined by geography (for example, "Germany"), while others are defined by compliance frameworks:

- **FedRAMP Moderate** — the US Federal Risk and Authorization Management Program, a government security certification standard. "Domestic" means only US-based certified data centers. "International" includes certified data centers outside the US.
- **IRAP Protected** — the Australian government's Information Security Registered Assessors Program. This region includes IRAP-assessed data centers, which may be located outside Australia.
- **C5:2020 (Germany)**, **ENS (Spain)**, and **ISMAP** — restrict traffic to data centers located within Germany, Spain, and Japan, respectively. These regions are named after the related compliance frameworks. Selecting a region does not make your deployment compliant with that framework.
- **ISO 27001 Certified European Union** — restricts traffic to EU data centers that hold ISO 27001 certification, an international standard for information security management.
- **Cloudflare Green Energy** — restricts traffic to data centers powered by renewable energy sources. This is an energy-sourcing constraint, not a geographic one.

"Exclusive of" regions work in reverse — they exclude specific countries rather than restricting to them. For example, "Exclusive of Russia and Belarus" means Cloudflare will use any data center worldwide except those in Russia and Belarus.

Support by product and region is summarized in the following table. In the **Customer Metadata Boundary** column:

- ✅ — the region corresponds to a metadata boundary you can select. CMB supports the **United States** and the **European Union** only; FedRAMP regions use the United States boundary.
- "Can use EU metadata boundary." — the country is within the European Union, so the EU boundary applies.
- ✘ — Customer Metadata Boundary is not available for this region.

| Region | Geo Key Manager | Regional Services | Customer Metadata Boundary |
| --- | --- | --- | --- |
| Australia | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✘ |
| Austria | ✘ | ✅ | Can use EU metadata boundary. |
| Brazil | ✘ | ✅ | ✘ |
| C5:2020 (Germany) | ✘ | ✅ | Can use EU metadata boundary. |
| Canada | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✘ |
| Cloudflare Green Energy | ✘ | ✅ | ✘ |
| ENS (Spain) | ✘ | ✅ | Can use EU metadata boundary. |
| European Union | ✅ | ✅ | ✅ |
| Exclusive of Hong Kong and Macau | ✘ | ✅ | ✘ |
| Exclusive of Russia and Belarus | ✘ | ✅ | ✘ |
| FedRAMP Moderate Compliant (Domestic) | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✅ |
| FedRAMP Moderate Compliant (International) | ✘ | ✅ | ✅ |
| France | ✘ | ✅ | Can use EU metadata boundary. |
| Germany | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | Can use EU metadata boundary. |
| Hong Kong | ✘ | ✅ | ✘ |
| India | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✘ |
| [IRAP ↗︎](https://www.cloudflare.com/cloudflare-for-government/australia/irap/) Protected | ✘ | ✅ | ✘ |
| ISMAP | ✘ | ✅ | ✘ |
| ISO 27001 Certified European Union | ✘ | ✅ | Can use EU metadata boundary. |
| Italy | ✘ | ✅ | Can use EU metadata boundary. |
| Japan | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✘ |
| NATO | ✘ | ✅ | ✘ |
| Netherlands | ✘ | ✅ | Can use EU metadata boundary. |
| Russia | ✘ | ✅ | ✘ |
| Saudi Arabia | ✘ | ✅ | ✘ |
| Schengen Area | ✘ | ✅ | ✘ |
| Singapore | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✘ |
| South Africa | ✘ | ✅ | ✘ |
| South Korea | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | ✘ |
| Spain | ✘ | ✅ | Can use EU metadata boundary. |
| Switzerland | ✘ | ✅ | ✘ |
| Taiwan | ✘ | ✅ | ✘ |
| Turkey | ✘ | ✅ | ✘ |
| United Arab Emirates | ✘ | ✅ | ✘ |
| United Kingdom | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ | Can use EU metadata boundary. |
| United States of America | ✅ | ✅ | ✅ |
| US State of California | ✘ | ✅ | ✘ |
| US State of Florida | ✘ | ✅ | ✘ |
| US State of Texas | ✘ | ✅ | ✘ |

Refer to the table below for the complete list of available regions and their definitions.

| Region | Definition |
| --- | --- |
| Australia | Cloudflare will only use data centers that are physically located within Australia to decrypt and service HTTPS traffic. |
| Austria | Cloudflare will only use data centers that are physically located within Austria to decrypt and service HTTPS traffic. |
| Brazil | Cloudflare will only use data centers that are physically located within Brazil to decrypt and service HTTPS traffic. |
| C5:2020 (Germany) | Cloudflare will only use data centers that are physically located within Germany to decrypt and service HTTPS traffic. |
| Canada | Cloudflare will only use data centers that are physically located within Canada to decrypt and service HTTPS traffic. |
| Cloudflare Green Energy | Cloudflare will only use data centers that are committed to powering their operations with [renewable energy ↗︎](https://www.cloudflare.com/impact/). |
| ENS (Spain) | Cloudflare will only use data centers that are physically located within Spain to decrypt and service HTTPS traffic. |
| European Union | Cloudflare will only use data centers that are physically located within the European Union. For more details, refer to the [list of European Union countries ↗︎](https://european-union.europa.eu/principles-countries-history/country-profiles_en). |
| Exclusive of Hong Kong and Macau | Cloudflare will only use data centers that are NOT physically located within Hong Kong and Macau to decrypt and service HTTPS traffic. |
| Exclusive of Russia and Belarus | Cloudflare will only use data centers that are NOT physically located within Russia and Belarus to decrypt and service HTTPS traffic. |
| FedRAMP Moderate Compliant (Domestic) | Cloudflare will only use data centers that are FedRAMP Moderate certified and located within the United States. |
| FedRAMP Moderate Compliant (International) | Cloudflare will only use data centers that are FedRAMP Moderate certified, including certified locations outside the United States. |
| France | Cloudflare will only use data centers that are physically located within Metropolitan France (the European territory of France) to decrypt and service HTTPS traffic. |
| Germany | Cloudflare will only use data centers that are physically located within Germany to decrypt and service HTTPS traffic. |
| Hong Kong | Cloudflare will only use data centers that are physically located within Hong Kong to decrypt and service HTTPS traffic. |
| India | Cloudflare will only use data centers that are physically located within India to decrypt and service HTTPS traffic. |
| ISO 27001 Certified European Union | Cloudflare will only use data centers that are physically located within the [European Union ↗︎](https://european-union.europa.eu/principles-countries-history/country-profiles_en) and that adhere to the ISO 27001 certification. |
| IRAP Protected | Cloudflare will only use data centers that are IRAP protected, including certified locations outside Australia. |
| ISMAP | Cloudflare will only use data centers that are physically located within Japan to decrypt and service HTTPS traffic. |
| Italy | Cloudflare will only use data centers that are physically located within Italy to decrypt and service HTTPS traffic. |
| Japan | Cloudflare will only use data centers that are physically located within Japan to decrypt and service HTTPS traffic. |
| NATO | Cloudflare will only use data centers that are physically located within North Atlantic Treaty Organization (NATO) countries. For more details, refer to the [list of NATO countries ↗︎](https://www.nato.int/en/about-us/organization/nato-member-countries). |
| Netherlands | Cloudflare will only use data centers that are physically located within the Netherlands to decrypt and service HTTPS traffic. |
| Russia | Cloudflare will only use data centers that are physically located within Russia to decrypt and service HTTPS traffic. |
| Saudi Arabia | Cloudflare will only use data centers that are physically located within Saudi Arabia to decrypt and service HTTPS traffic. |
| Schengen Area | Cloudflare will only use data centers that are physically located within the [Schengen Area ↗︎](https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en). |
| Singapore | Cloudflare will only use data centers that are physically located within Singapore to decrypt and service HTTPS traffic. |
| South Africa | Cloudflare will only use data centers that are physically located within South Africa to decrypt and service HTTPS traffic. |
| South Korea | Cloudflare will only use data centers that are physically located within South Korea to decrypt and service HTTPS traffic. |
| Spain | Cloudflare will only use data centers that are physically located within Spain to decrypt and service HTTPS traffic. |
| Switzerland | Cloudflare will only use data centers that are physically located within Switzerland to decrypt and service HTTPS traffic. |
| Taiwan | Cloudflare will only use data centers that are physically located within Taiwan to decrypt and service HTTPS traffic. |
| Turkey | Cloudflare will only use data centers that are physically located within Turkey to decrypt and service HTTPS traffic. |
| United Arab Emirates | Cloudflare will only use data centers that are physically located within United Arab Emirates to decrypt and service HTTPS traffic. |
| United Kingdom | Cloudflare will only use data centers that are physically located within the United Kingdom to decrypt and service HTTPS traffic. |
| United States of America | Cloudflare will only use data centers that are physically located within the United States of America to decrypt and service HTTPS traffic. |
| US State of California | Cloudflare will only use data centers that are physically located within the US State of California to decrypt and service HTTPS traffic. |
| US State of Florida | Cloudflare will only use data centers that are physically located within the US State of Florida to decrypt and service HTTPS traffic. |
| US State of Texas | Cloudflare will only use data centers that are physically located within the US State of Texas to decrypt and service HTTPS traffic. |

## Footnotes

1. Only supported in [Geo Key Manager v2](https://developers.cloudflare.com/ssl/edge-certificates/geokey-manager/), the current version with expanded region support. [↩](#user-content-fnref-1) [↩<sup>2</sup>](#user-content-fnref-1-2) [↩<sup>3</sup>](#user-content-fnref-1-3) [↩<sup>4</sup>](#user-content-fnref-1-4) [↩<sup>5</sup>](#user-content-fnref-1-5) [↩<sup>6</sup>](#user-content-fnref-1-6) [↩<sup>7</sup>](#user-content-fnref-1-7) [↩<sup>8</sup>](#user-content-fnref-1-8) [↩<sup>9</sup>](#user-content-fnref-1-9)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/data-localization/region-support/#page","headline":"Region support","description":"Supported regions for Geo Key Manager, Regional Services, and Customer Metadata Boundary.","url":"https://developers.cloudflare.com/data-localization/region-support/","inLanguage":"en","image":"https://developers.cloudflare.com/data-localization/region-support/og.png?v=71aa7f8656f36217","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Compliance"]}
```
