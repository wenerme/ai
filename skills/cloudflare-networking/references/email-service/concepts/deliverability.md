---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Understand bounce handling and reputation management for optimal email delivery with Email Service.
title: Email deliverability
image: https://developers.cloudflare.com/email-service/concepts/deliverability/og.png?v=6445422fd87b5279
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Email deliverability

Understand bounce handling and reputation management for optimal email delivery.

When you send an email, there is no guarantee it reaches the recipient's inbox. Inbox providers like Gmail, Yahoo, Outlook, and iCloud invest heavily in filtering out unwanted email. If you send poorly targeted emails, have high bounce rates, or trigger spam complaints, these providers may flag your domain as untrustworthy. Once that happens, even your legitimate emails can end up in spam or be blocked outright.

This concept is referred to as email deliverability: maintaining a healthy sending reputation so that inbox providers trust your emails. Cloudflare Email Service helps with this by automatically handling bounces, managing suppression lists, and authenticating your emails through SPF, DKIM, and DMARC.

## Bounces

Bounces occur when emails cannot be delivered to recipients. There are two types of bounces: **hard bounces** and **soft bounces**.

### Hard bounces

Hard bounces are permanent delivery failures that occur when:

- The recipient address does not exist.
- The recipient domain does not exist.
- The receiving server permanently rejects the recipient.

**Hard bounces are never retried** because the failure is permanent. Emails that hard bounce will generate a bounce notification to the sender address and can be monitored through [analytics](https://developers.cloudflare.com/email-service/observability/metrics-analytics/).

Email Service adds eligible recipient-side hard bounces to your [suppression list](https://developers.cloudflare.com/email-service/concepts/suppressions/). Suppressions have no expiration when the mailbox or domain does not exist.

They also have no expiration when the recipient remains unavailable across repeated delivery attempts. Other eligible hard-bounce suppressions last seven days.

### Soft bounces

Soft bounces are temporary failures that may succeed if retried:

- Recipient mailbox is full
- Email server temporarily down
- Rate limiting or greylisting

Cloudflare automatically retries soft bounces with exponential backoff. Eligible recipient-side failures create a 24-hour suppression.

## Reputation management

Cloudflare automatically manages:

- **IP reputation**: Managed sending infrastructure optimized for deliverability
- **Domain authentication**: DKIM signing, SPF alignment, DMARC compliance
- **Feedback processing**: ISP complaint handling and suppression list management

### Best practices

#### Content and recipient hygiene

Avoid content that can trigger spam-detection or can be perceived as unwanted content:

- Avoid spam trigger words (FREE, URGENT, GUARANTEED)
- Include both HTML and plain text versions of a complete message. A short plain-text message with a single bare link is more likely to be rejected.
- Use legitimate URLs and clear sender identification
- Link to a domain you control. Do not use IP addresses in links, including `127.0.0.1` and other loopback addresses such as `http://127.0.0.1:3000`.
- Do not use preview or app-builder hosting domains in links, such as `*.vercel.app` or `*.netlify.app`. Use a domain you control instead.

Test your messages with production-like templates and links to your own domain instead of development URLs.

Ensure that you send only to intended recipients:

- Validate emails before sending
- Send only messages tied to a recipient's transaction
- Remove hard bounced addresses immediately

Ensure that your deliverability stays above key metrics to avoid affecting your email sending reputation:

- Delivery rate >95%
- Hard bounce rate < 2%
- Complaint rate < 0.1%

#### Use separate domains for separate purposes

Each domain builds its own deliverability reputation with inbox providers. Use separate domains or subdomains for different types of email so that one category does not affect the reputation of another. For example:

- `notifications.yourdomain.com` for transactional emails (order confirmations, password resets)
- `support.yourdomain.com` for replies to support requests
- `yourdomain.com` for important account-related communications

If notification replies receive more complaints, a separate domain helps protect support deliverability. Onboard each domain separately through [domain configuration](https://developers.cloudflare.com/email-service/configuration/domains/).

### Build reputation for a new domain

Inbox providers weight domain sending history heavily. A domain with low sending volume or no prior history has no positive reputation signal for providers to draw on. Providers treat new senders cautiously regardless of whether authentication passes.

If your domain is new or has a low sending volume, inbox placement problems are common during an initial period while you build a sending history. New accounts also start with conservative sending limits that increase as your account builds a sending history. Refer to [Limits](https://developers.cloudflare.com/email-service/platform/limits/#daily-sending-limits).

To build domain reputation:

1. Start at a low, steady volume and increase gradually over several weeks.
2. Send only to recipients who expect the message. High engagement (replies, clicks, and moving messages to the inbox) improves your reputation.
3. Keep a consistent `From` address and sender name for each sending domain.
4. Link only to your own domain in message bodies. Third-party redirect services and URL shorteners can lower your reputation score.
5. Ask early recipients to move messages from junk to their inbox or mark them **Not Junk** or **Not Spam**. User actions are the strongest positive signal for most providers.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/concepts/deliverability/#page","headline":"Email deliverability","description":"Understand bounce handling and reputation management for optimal email delivery with Email Service.","url":"https://developers.cloudflare.com/email-service/concepts/deliverability/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/concepts/deliverability/og.png?v=6445422fd87b5279","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
