---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Team submissions in Email Security.
title: Team submissions
image: https://developers.cloudflare.com/cloudflare-one/email-security/submissions/team-submissions/og.png?v=eaae5a8e57e4073c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Team submissions

Team submissions are the emails your security team submitted for submission. All team submissions receive a human review by Cloudflare.

## View team submissions

To view team submissions:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/).
2. Select **Email security** > **Submissions**.
3. Select **Team submissions**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Read** permission.

To list team submissions, run [`cf email-security submissions list`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-submissions-list) with `--type TEAM`:

```sh
cf email-security submissions list --type TEAM --start 2026-01-01T00:00:00Z
```

To filter the list, add any of the following options:

- `--start` and `--end`: **Date Range**, as ISO 8601 timestamps in UTC. Defaults to the last 30 days.
- `--original-disposition`: **Original disposition**.
- `--requested-disposition`: **Submitted as**.
- `--outcome-disposition`: **Final disposition**.
- `--status escalated`: Submissions that have been escalated.

Dispositions use the values `MALICIOUS`, `SUSPICIOUS`, `SPOOF`, `SPAM`, `BULK`, and `NONE` (clean).

## Filter team submissions

Select among the following filters:

- **Date Range**: You can select a date range from the last 7, last 30, and last 90 days.
- **Original disposition**: Select among the [available values](https://developers.cloudflare.com/cloudflare-one/email-security/reference/dispositions-and-attributes/#available-values).
- **Submitted as**: Select among the [available values](https://developers.cloudflare.com/cloudflare-one/email-security/reference/dispositions-and-attributes/#available-values).
- **Final disposition**: Select among the [available values](https://developers.cloudflare.com/cloudflare-one/email-security/reference/dispositions-and-attributes/#available-values).
- **Escalation**: Filter by team submissions that have been escalated or not. Select among `Yes`, `No`, or `All`.

Once you have selected all the filters, select **Apply filters**.

The dashboard will populate the table with the list of emails your security team submitted for submission, including a **Submission ID**, and the **Email subject**.

## View submission details

To gain more details on a specific submission:

1. Go to the submission you want to have more details for.
2. Select the three dots > select among **View more**, **View email message** and **View similar details**.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/submissions/team-submissions/#page","headline":"Team submissions","description":"Team submissions in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/submissions/team-submissions/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/submissions/team-submissions/og.png?v=eaae5a8e57e4073c","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
