---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review Programmable Flow Protection verdicts, drop reasons, and traffic in Network Analytics and the GraphQL Analytics API.
title: Monitor programs
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/monitor/og.png?v=d4dd1aac44157830
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Monitor programs

Use [Network Analytics](https://developers.cloudflare.com/analytics/network-analytics/) to review the traffic that your programs inspect, the verdicts they return, and the tags they set.

## Review traffic in the dashboard

1. In the Cloudflare dashboard, go to the **Network Analytics** page. [Go to **Network analytics** ↗](https://dash.cloudflare.com/?to=/:account/networking-insights/analytics/network-analytics/transport-analytics)
2. Select the **Flow Protection** tab.
3. Filter by **Program name**, **Rule ID**, or **Custom tag**, and by action, source and destination IP, and ports.

For a rule in monitoring mode, Network Analytics shows the verdict the program would have applied. Compare the traffic the program would drop with what you expect before you switch the rule to enabled mode.

## Understand the data

Network Analytics shows samples of the packets that Programmable Flow Protection inspects. Each Cloudflare server samples one in every 1,000 packets, so the numbers in Network Analytics are estimates.

To find the traffic of a program, filter by program name or rule ID. The program ID in Network Analytics matches the program ID in the API only for version `1` of a program. Each later version has a different ID in Network Analytics.

Each sample includes:

- The action that Cloudflare applied, or would have applied in monitoring mode.
- The rule and program that processed the packet, if the packet matched a rule. Samples of packets that did not match the rule expression do not include a rule or program.
- The custom tag the program set with `set_network_analytics_tag`, if any. A tag of `0` means that the program did not set a tag. Packets that Cloudflare drops because the source IP is blocklisted have no tag, because the program does not run.

To tell drop reasons apart, set a different tag for each reason in your program. For an example, refer to [Header validation](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/header-validation/).

## Query the data with GraphQL

To query Programmable Flow Protection data programmatically, use the `programmableFlowProtectionNetworkAnalyticsAdaptiveGroups` dataset of the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/). In addition to the common Network Analytics fields, the dataset includes the following dimensions:

| Dimension | Description |
| --- | --- |
| `programId` | Identifier of the program version that processed the packet. |
| `programName` | Name of the program that processed the packet. |
| `ruleId` | ID of the rule that ran the program. |
| `pfpCustomTag` | Tag that the program set with `set_network_analytics_tag`. |

The dataset supports the [Data Localization Suite metadata boundary](https://developers.cloudflare.com/data-localization/metadata-boundary/graphql-datasets/).

## Alerts

DDoS attack alerts are not available for Programmable Flow Protection. For the available alerts, refer to [DDoS alerts](https://developers.cloudflare.com/ddos-protection/reference/alerts/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/monitor/#page","headline":"Monitor programs","description":"Review Programmable Flow Protection verdicts, drop reasons, and traffic in Network Analytics and the GraphQL Analytics API.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/monitor/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/monitor/og.png?v=d4dd1aac44157830","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
