---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Email Service sending quotas, rate limits, message size limits, and compliance requirements.
title: Limits
image: https://developers.cloudflare.com/email-service/platform/limits/og.png?v=6630ae5a023cafad
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

Email sending quotas, rate limits, and how to request higher limits for production use

Cloudflare Email Service has the following limits to ensure optimal performance and prevent abuse. These limits apply to emails sent via the [REST API](https://developers.cloudflare.com/email-service/api/send-emails/rest-api/), the [Workers binding](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/), and [SMTP](https://developers.cloudflare.com/email-service/api/send-emails/smtp/) unless noted otherwise.

## Daily sending limits

New accounts start with a conservative daily quota and scale up over time based on your sending behavior, deliverability rates, and account standing. Limits are applied per account and may be adjusted automatically as your reputation improves.

Sends to [verified destination addresses](https://developers.cloudflare.com/email-service/configuration/destination-addresses/) do not count toward the daily sending limit and continue to work even when an account reaches its daily quota. In messages with mixed recipients, only non-verified recipients count toward the daily limit. Per-zone rate and burst limits still apply to all recipients, including verified destination addresses, and can return throttling errors under heavy burst traffic.

When an account reaches its daily sending limit, further sends to non-verified recipients are rejected until the limit allows more:

| Interface | Response |
| --- | --- |
| [SMTP](https://developers.cloudflare.com/email-service/api/send-emails/smtp/#response-codes) | `451 4.7.1` at the end of `DATA` (temporary failure) |
| [Workers binding](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) | `E_DAILY_LIMIT_EXCEEDED` |
| [REST API](https://developers.cloudflare.com/email-service/api/send-emails/rest-api/) | HTTP `429` |

If you need a higher daily sending limit before it adjusts automatically, follow the steps in **Request a limit increase** at the bottom of this page.

## Verified destination addresses

The recipients you can send to depend on your plan and on whether you have onboarded a [sending domain](https://developers.cloudflare.com/email-service/configuration/domains/):

- **Workers Paid plan, with a sending domain**: Any recipient.
- **Workers Free plan, with a sending domain**: Only [verified destination addresses](https://developers.cloudflare.com/email-service/configuration/destination-addresses/) in your account.

Domains with only Email Routing configured can also send to verified destination addresses from their routing domains. This is a legacy path: we recommend that you onboard a sending domain and send through Email Sending instead.

## Email content limits

| Component | Limit | Notes |
| --- | --- | --- |
| **Recipients (to, cc, bcc)** | 50 per email | Combined across all recipient fields |
| **Subject line** | 998 characters | RFC 5322 compliant |
| **Total message size** | 25 MiB | Including attachments |
| **Header size** | 16 KB | All custom headers combined |

## Suppression list limits

The following limits apply to the Email Sending [suppression list](https://developers.cloudflare.com/email-service/concepts/suppressions/) API:

| Limit | Value | Notes |
| --- | --- | --- |
| **Active entries** | 1 per address and scope | One `account` suppression and one per sending domain |
| **Results per page** | 1,000 | Maximum `per_page` value with a default of 100 |
| **Items per bulk import** | 1,000 | Split larger imports across several requests |
| **Bulk import requests** | 10 per minute | Applies per account and returns `429` when exceeded |
| **Note length** | 1,000 characters | The optional `note` field on an entry |

The suppression list has no total-count field. Refer to the [list suppressions API reference](https://developers.cloudflare.com/api/resources/email_sending/subresources/suppressions/methods/list/) for pagination details.

## Zone limits

| Limit | Value | Notes |
| --- | --- | --- |
| **Domains per zone** | 30 | Combined total of domains configured for Email Routing or Email Sending in a zone, including the apex domain |

## Email Routing limits

The following limits apply to inbound email handled by Email Routing.

| Limit | Value | Notes |
| --- | --- | --- |
| **Routing rules per domain** | 200 | Each rule maps an email pattern to a destination |
| **Destination addresses per account** | 200 | Verified destination addresses are shared across all domains in the account |
| **Inbound message size** | 25 MiB | Messages larger than this are rejected |
| **Reply `References` entries** | 100 | If the incoming email has more than 100 `References` entries, `message.reply()` throws. Reduces reply loops. |

Each routing rule maps one email pattern to one destination address or one Worker. To forward a single email pattern to multiple destinations, use a Worker that calls `forward()` once per destination. All destinations must be verified beforehand.

### Routing to Workers on the Workers Free plan

Workers that handle incoming emails count toward the standard Workers CPU and memory limits. On the Workers Free plan, complex handlers may exceed these limits and fail to process a message. Failed invocations appear in [Workers logs](https://developers.cloudflare.com/workers/observability/logs/) with the `EXCEEDED_CPU` error. Upgrade to the [Workers Paid plan](https://developers.cloudflare.com/workers/platform/pricing/) for higher CPU and memory limits.

### Emails sent from Workers

Where outbound emails sent with the `send_email` binding appear in analytics depends on your domain configuration.

Emails sent from an onboarded [sending domain](https://developers.cloudflare.com/email-service/configuration/domains/) — including sends to [verified destination addresses](https://developers.cloudflare.com/email-service/configuration/destination-addresses/) — appear in the Email Sending [Activity log](https://developers.cloudflare.com/email-service/observability/logs/) and [Email Sending analytics](https://developers.cloudflare.com/email-service/observability/metrics-analytics/), reporting their actual delivery outcome (for example, `delivered` when accepted by the recipient server, or the corresponding failure or rejection status if delivery fails). They do not appear in Email Routing analytics. To isolate sends to verified destination addresses in the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/), filter the Email Sending datasets on `isVerifiedRecipient`.

A domain with only Email Routing configured sends only to verified destination addresses. Those messages appear in Email Routing analytics and report their actual delivery outcome (for example, `delivered` when accepted by the recipient server, or the corresponding failure or rejection status if delivery fails).

## Compliance

All email sending must follow applicable anti-spam laws and regulations to maintain good standing and deliverability.

- **CAN-SPAM Act** (United States)
- **GDPR** (European Union)
- **CASL** (Canada)
- Include proper unsubscribe mechanisms
- Honor opt-out requests promptly

Request a limit increase

Open [Limits in the Cloudflare dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/limits-usage). To find it from your account, go to **Settings** > **Limits** under **Manage account**.

Select **Request increase**, then choose the product and limit. If the product is listed but the limit is missing, select **Other** and describe the limit.

If Cloudflare can increase the limit, we will contact you with next steps.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/platform/limits/#page","headline":"Limits","description":"Email Service sending quotas, rate limits, message size limits, and compliance requirements.","url":"https://developers.cloudflare.com/email-service/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/platform/limits/og.png?v=6630ae5a023cafad","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
