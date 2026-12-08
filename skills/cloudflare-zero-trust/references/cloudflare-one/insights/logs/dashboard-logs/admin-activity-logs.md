---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Monitor when a member on your account creates, updates, or deletes configurations.
title: Admin activity logs
image: https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/admin-activity-logs/og.png?v=e4940dcf8ebaae02
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Admin activity logs

Admin activity logs record configuration changes made by members of your Cloudflare account. These logs are useful for auditing who changed a policy or setting and investigating unexpected configuration changes. Use these logs to monitor when a member creates, updates, or deletes configurations in your [Zero Trust organization](https://developers.cloudflare.com/cloudflare-one/setup/#create-a-zero-trust-organization).

To view admin activity logs, log in to the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/) and go to **Zero Trust** > **Insights** > **Logs** > **Admin activity logs**.

To list admin activity logs with the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/), run `cf accounts logs audit list` and filter by the Zero Trust product category. The API token needs **Account Settings Read** permission.

```sh
cf accounts logs audit list \
  --product-category zerotrust \
  --since 2026-01-01T00:00:00Z \
  --before 2026-01-02T00:00:00Z \
  --limit 25
```

`--since` and `--before` are required. To filter by product, use `--resource-product` (for example, `access`, `gateway`, or `devices`). To list all valid values, run `cf accounts logs audit product-categories`. To filter by the member who made the change, use `--actor-email user@example.com`.

## Explanation of the fields

| Field | Description | Example Value |
| --- | --- | --- |
| Email | User who performed the action | [josephli@cloudflare.com](mailto:josephli@cloudflare.com) |
| Product | Cloudflare product being modified | Tunnel |
| Resource | Specific resource type within the product | Route |
| Event | Action performed (Create, Update, Delete) | Create |
| Date | Timestamp of when the action occurred | April 30, 2026 • 12:19 AM |
| User IP Address | IP address of the user who made the change | 2a09:bac6:6447:523::83:30 |
| Interface | How the change was initiated | API |
| Audit record | Unique identifier for the audit log entry | caf1a547-17cc-484a-b4ce-5d3b32771a8f |
| Old value | Previous configuration state (empty for creates) | |
| New value | New configuration state after the change | JSON object with fields like comment, network, tun\_type, tunnel\_id, virtual\_network\_id |

## Export admin activity logs

Enterprise users can export admin activity logs to a third-party storage destination or SIEM using [Logpush](https://developers.cloudflare.com/cloudflare-one/insights/logs/logpush/). For a list of all available fields, refer to [Audit Logs V2](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/audit_logs_v2/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/admin-activity-logs/#page","headline":"Admin activity logs","description":"Monitor when a member on your account creates, updates, or deletes configurations.","url":"https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/admin-activity-logs/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/admin-activity-logs/og.png?v=e4940dcf8ebaae02","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Logging"]}
```
