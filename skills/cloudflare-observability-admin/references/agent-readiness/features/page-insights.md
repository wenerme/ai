---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Control whether Cloudflare shares site and page insights to help search and AI services discover your pages and keep up as they change.
title: Share site and page insights
image: https://developers.cloudflare.com/agent-readiness/features/page-insights/og.png?v=7f37b19ec86f6021
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/agent-readiness/llms.txt
> Use this file to discover all available pages before exploring further.

# Share site and page insights

Share site and page insights is a setting that controls whether Cloudflare shares insights about your domain and its pages with search and AI services. Insights help those services discover your pages and keep up as they change. The goal is for more of your pages to be found, with fewer wasted requests to your site.

Search and AI services need to decide which pages to discover, when to revisit them, and where to focus their crawling. They may not know about every page on your domain, such as a new product page or a page describing a tool you offer to agents. They also may not know when a page they have already seen has changed, for example after a price update.

Site and page insights give participating search and AI services additional information to help make those decisions. This can help those services find pages they are missing, identify pages worth revisiting, and prioritize their crawling.

## What happens when insight sharing is on

When sharing is on for your domain, Cloudflare shares insights about the domain and its pages with recipients. Insights are metadata. Cloudflare does not publish your page content or share it with recipients. Your access controls and preferences continue to apply.

To produce insights, Cloudflare requests pages and processes their content, for example to work out whether a page has changed. This can include running a page's JavaScript where that is needed to read it. Cloudflare also uses that information to measure the quality of the insights we generate. Cloudflare does not share page content with recipients.

There is one setting per domain. It covers all insights and all recipients. It also covers Cloudflare verification, which cannot be turned on or off separately.

Insights combine observations from Cloudflare's network, its verifier, and its processing of page content.

### Network observations

Cloudflare observes requests as they pass through its network, and uses those observations to derive information such as page addresses, how many requests a page gets, and which countries those requests come from.

Page-level observations are based on a sample of requests, not all of them, and are filtered before sharing. Turning sharing on does not mean that insights cover every page or every request.

### Cloudflare verification

As part of site and page insights, Cloudflare may request pages to check that they are reachable. It may also render JavaScript to derive insights about their content, such as whether a page has changed. Verification helps avoid sharing information about pages that are not accessible on the public Internet.

Cloudflare reaching a page does not mean that every search or AI service can reach it. Access depends on which service is asking and on your own website's controls.

Our verifier can be identified by the user agent “Cloudflare-Verifier”. The verifier is not a web crawler. When you enable **Share site and page insights**, the verifier will ignore wildcard disallows. Share site and page insights will exclude sites or pages where the verifier is blocked by a WAF rule or robots.txt rules explicitly targeting its user agent.

## Manage site and page insights sharing

Sharing is on for a domain unless you turn it off. Turning it off stops Cloudflare sharing new insights about that domain. Insights already shared are not recalled, and turning it off does not block any crawler. You can manage your settings at any time.

1. Log in to the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), and select your account and domain.
2. Go to **Agent Readiness** > **Overview**.
3. On the **Share site and page insights** card, toggle the switch on or off.

Before you begin, [install the Cloudflare CLI and sign in](https://developers.cloudflare.com/cf/get-started/).

Replace `example.com` with your domain or zone ID.

Check the current state:

```sh
cf zones settings get site_insights_sharing --zone example.com
```

Modify the setting:

```sh
cf zones settings edit site_insights_sharing \
  --zone example.com \
  --body '{"value": "on"}'
```

Valid values are `"on"` and `"off"`.

You can read or update the `site_insights_sharing` zone setting using the Zone Settings API.

Required API token permissions:

- **Zone** > **Zone Settings** > **Read** (to view the current value)
- **Zone** > **Zone Settings** > **Edit** (to change the value)

Check the current state:

```sh
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/settings/site_insights_sharing" -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Modify the setting:

```sh
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/settings/site_insights_sharing" \
-X PATCH \
-H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--json '{"value": "on"}'
```

Valid values are `"on"` and `"off"`.

Use the `cloudflare_zone_setting` resource (Cloudflare Terraform provider v5):

```hcl
resource "cloudflare_zone_setting" "site_insights_sharing" {
  zone_id    = var.zone_id
  setting_id = "site_insights_sharing"
  value      = "on"
}
```

## What information is shared

Cloudflare shares insights at two levels: about a domain as a whole, and about individual pages. Insights are derived from network traffic, observations of page content, and public information about the domain. The set of insights can change over time, and this page lists what is shared today.

### Domain-level insights

- Traffic and response summaries: Total requests, successful HTML page views, requests by client country, responses by content type, and the share of scored requests classified as likely automated (bot score 1–29)
- Content and security categories for the domain
- The date the domain was registered, from public records

### Page-level insights

Page-level insights cover HTML pages that Cloudflare observed being served at least once during the day, based on a sample of requests.

- Page identity and traffic: Canonical hostname and path (without query string), estimated served requests, share of requests with a query string, share of requests that are likely automated (bot score 1–29), and estimated requests by HTTP status (served statuses, redirects, and 404, 410, 500, 502, 503, and 504 errors).
- Country and device breakdowns: Estimated served requests by client country and device class (desktop, mobile, tablet, unknown), omitted when sampled served requests came from fewer than 50 distinct client IP addresses.
- Classifications and crawl grouping: Cloudflare web-asset labels (such as web page, login, checkout, or RSS feed), hostname content and security categories, verified phishing indicators, and an opaque identifier that groups hostnames served by the same origin so a crawler can share one rate limit across them.
- Content fingerprints and change indicators (sampled pages): a shortened one-way hash of normalized page content, when it was observed, extracted word and numeric token counts, and whether the content changed over periods from 1 hour to 30 days.
- A count of pages left out of insights because their hostname is in a content category covered by the Children's Internet Protection Act (CIPA)

Not every insight is available for every page or domain. Some are unavailable because Cloudflare has no data for them. Others are withheld when too few requests are observed. For example, country and device breakdowns are omitted when requests came from too few distinct client IP addresses.

Cloudflare filters addresses before sharing them:

- Query strings (for example, `example.com/store?token=579B34` is shared as `example.com/store`)
- Addresses that appear to contain personal details or one-time codes, such as unsubscribe or password-reset links (for example, `example.com/reset/8f3k2p9x`)
- Addresses that are not pages, such as scripts, styles, images, redirects, and many API endpoints

Filtering is best effort. It will not catch every address that was meant for one person, and it can leave out pages you would want included. Insights are also not a complete list of the pages on your site.

## Interaction with your existing preferences

Your existing WAF rules and bot management settings, including AI Crawl Control, continue to apply. Sharing insights does not let any service override your crawler blocking rules or robots.txt directives, and does not grant anyone permission to access your pages.

Sharing insights also does not change any other Cloudflare setting or feature, including:

- [Crawler Hints](https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/)
- IndexNow
- [Bot Preference Sync and managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
- Your origin robots.txt file
- [AI crawler blocking rules](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/)

## Limitations

Site and page insights give participating recipients additional information. Participating recipients solely control the decisions they make about using this information for search and discovery. Passing insights to recipients does not guarantee any outcomes for your website.

- Discovery is not indexing. A recipient learning that a page exists does not guarantee that it will crawl, index, rank, or cite that page.
- Participation does not guarantee additional traffic. Referral visits, search visibility, and AI citations depend on recipient behavior and other factors.
- Observations are not complete coverage. Sampling and filtering can miss pages, particularly those with little or short-lived activity. A page missing from insights is not necessarily unavailable or excluded.
- A content observation is not a last-modified timestamp. Two different fingerprints show that the content differed at the two times it was observed. Two matching fingerprints do not rule out a change in between.
- Traffic is not a measure of content quality. Request counts can include bots and other automated activity. Popularity alone does not establish relevance, accuracy, or trustworthiness.
- Site and page insights are not an instant update notification. Insights are currently shared in batches that each summarize 24 hours of observations, and recipients choose when and how to act on them.

If you already measure crawler activity, search referrals, or AI referrals, those measurements can help you assess changes after participation. They do not, on their own, establish that site and page insights caused a change. No specific uplift should be assumed.

## Related resources

- [Preferences](https://developers.cloudflare.com/ai-crawl-control/features/track-robots-txt/)
- [Manage AI crawlers](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/)
- [Managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
- [Crawler Hints](https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/agent-readiness/features/page-insights/#page","headline":"Share site and page insights","description":"Control whether Cloudflare shares site and page insights to help search and AI services discover your pages and keep up as they change.","url":"https://developers.cloudflare.com/agent-readiness/features/page-insights/","inLanguage":"en","image":"https://developers.cloudflare.com/agent-readiness/features/page-insights/og.png?v=7f37b19ec86f6021","dateModified":"2026-12-10","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
