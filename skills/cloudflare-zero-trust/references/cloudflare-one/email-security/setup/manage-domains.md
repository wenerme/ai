---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add, edit, and manage domains protected by Email Security.
title: Manage domains
image: https://developers.cloudflare.com/cloudflare-one/email-security/setup/manage-domains/og.png?v=59cbe2a9fb3494a7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Manage domains

Once you have deployed your domain, Email security allows you to add, filter and edit domains. You can also choose to stop a domain from being scanned.

## Add domains

To protect a new domain:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com) > Email security.
2. Select **Settings**, go to **Domains** and select **View**.
3. Select **Add a domain**.

## Filter domains

To filter your domains:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/) > **Email security**.
2. Go to **Settings** > **Domain management** > **Domains**, then select **View**.
3. Select **Show filters** > **Configured method**. Choose among the following filters: - **MS Graph API**: To view domains connected via MS Graph API. - **BCC/Journaling**: To view domains connected via BCC/Journaling. - **MX/Inline**: To view domains connected via MX/Inline. - **Retro Scan**: To view domains scanned by Retro Scan.
4. Select **Apply filters**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Read** permission.

To list your domains by configured method, run [`cf email-security domains list`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-domains-list) with `--allowed-delivery-mode`:

```sh
cf email-security domains list --allowed-delivery-mode API
```

`--allowed-delivery-mode` takes one of the following values:

- `API`: Domains connected via MS Graph API.
- `BCC` or `JOURNAL`: Domains connected via BCC or journaling.
- `DIRECT`: Domains connected via MX/Inline.
- `RETRO_SCAN`: Domains scanned by Retro Scan.

To filter by the delivery mode that is currently active, use `--active-delivery-mode` instead.

## Edit domains

To edit your domains:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/) > **Email security**.
2. Go to **Settings** > **Domain management** > **Domains**, then select **View**.
3. On the **Domains** page, locate your domain, select the three dots > **Edit**.
4. If you did not manually add your domain, you will only be able to edit **Hops**. If you manually added your domain, you will be able to edit **Domain name** and **Hops**.
5. Select **Save**.

This requires an API token with **Cloud Email Security: Write** permission.

1. Find the ID of the domain:

   ```sh
   cf email-security domains list --domain example.com
   ```

2. Update the number of hops with [`cf email-security domains edit`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-domains-edit):

   ```sh
   cf email-security domains edit <DOMAIN_ID> --lookback-hops 3
   ```

   `--lookback-hops` sets **Hops**, a value from `1` to `20`. `edit` updates only the options you pass.

`cf` does not change the name of a domain. To rename a manually added domain, use the dashboard.

## Prevent Cloudflare from scanning a domain

To stop scanning domains:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/) > **Email security**.
2. Go to **Settings** > **Domain management** > **Domains**, then select **View**.
3. On the **Domains** page, locate your domain, select the three dots > **Stop scanning**.
4. Select **Stop scanning** again to stop Cloudflare from scanning your domain.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/setup/manage-domains/#page","headline":"Manage domains","description":"Add, edit, and manage domains protected by Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/setup/manage-domains/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/setup/manage-domains/og.png?v=59cbe2a9fb3494a7","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
