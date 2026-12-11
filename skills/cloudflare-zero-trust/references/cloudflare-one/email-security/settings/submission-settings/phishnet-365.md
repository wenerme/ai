---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: PhishNet Microsoft 365 in Email Security.
title: PhishNet Microsoft 365
image: https://developers.cloudflare.com/cloudflare-one/email-security/settings/submission-settings/phishnet-365/og.png?v=0bf9aed557ef9782
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# PhishNet Microsoft 365

PhishNet is an add-in button that helps users to submit directly to Email security phish samples missed by Email security's detection.

To set up PhishNet Microsoft 365:

1. Get the customized manifest URL from [Cloudflare One ↗︎](https://one.dash.cloudflare.com/?to=/:account/email-security/settings/email-policy/phish-submission?tab=phish-submission).
2. Log in to the [Microsoft admin panel ↗︎](https://admin.microsoft.com/).
3. Go to **Microsoft 365 admin center** > **Settings** > **Integrated Apps**.
4. Select **Upload custom apps**.
5. Choose **Provide link to manifest file** and paste the URL you copied from the Cloudflare One dashboard.
6. Verify and complete the wizard.

## Cloudy summaries

When you review a message in the PhishNet add-in, the panel shows a "Reasons summary by Cloudy" box: an AI-generated explanation of the message assessment, starting with a verdict such as "We think this email is Clean because:".

The verdict reflects the message's stored Email security [disposition](https://developers.cloudflare.com/cloudflare-one/email-security/reference/dispositions-and-attributes/). It is not an independent AI scan. Only the explanation is AI-generated, using fields from the stored assessment, such as the sender domain, sending organization and geography, links, attachments and QR codes, detected brands, authentication results (DMARC and SPF), and detection reasons. Cloudflare does not use customer data to generate summaries. For more information on how Cloudy handles data, refer to [Cloudy AI agent](https://developers.cloudflare.com/fundamentals/reference/cloudy-ai-agent/). The panel states that the summary "is not a guarantee of safety" and that the summarization may have inaccuracies.

For the feature announcement, refer to the [Email security changelog](https://developers.cloudflare.com/cloudflare-one/changelog/email-security/#2026-05-06).

### Phishing simulation campaigns

Phishing simulation products send legitimate, authenticated mail. Because these messages pass authentication checks such as DMARC and SPF and contain no detected malicious payload, Email security assesses them as clean. The summary then reports a Clean verdict, even though the message is designed to look like a phishing email. This is expected behavior and applies for the duration of a simulation campaign.

To prevent Email security from scanning simulation mail, configure an [allow policy](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/allow-policies/) for your phishing simulation sender.

### Turn off Cloudy summaries

There is currently no dashboard or add-in setting to turn off Cloudy summaries.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/submission-settings/phishnet-365/#page","headline":"PhishNet Microsoft 365","description":"PhishNet Microsoft 365 in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/submission-settings/phishnet-365/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/submission-settings/phishnet-365/og.png?v=0bf9aed557ef9782","dateModified":"2026-12-10","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Microsoft"]}
```
