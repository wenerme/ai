---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Customize the Access login page branding.
title: Login page
image: https://developers.cloudflare.com/learning-paths/clientless-access/customize-ux/login-page/og.png?v=d03c10ee84a674d1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/learning-paths/llms.txt
> Use this file to discover all available pages before exploring further.

# Login page

The Access login page is where users select their identity provider (IdP) or One-Time PIN prior to accessing the application. Customers who only use one IdP usually enable **Apply instant authentication** for their applications, which redirects end users directly to the SSO login page. If you are using multiple IdPs, we recommend customizing the Access login page to match your branding and minimize user confusion.

## Customize the login page

To change the appearance of your login page:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Custom pages**.
2. Find the **Access login page** setting and select **Manage**.
3. Give the login page the look and feel of your organization by adding:
   - Your organization's name
   - A logo
   - A custom header and footer
   - A preferred background color

   Any changes you make will be reflected in real time in the **Preview** card.
4. Once you are satisfied with your customization, select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Review the current `name` and `login_design` values of your Zero Trust organization:

   ```sh
   cf zero-trust organization get
   ```

2. Update the login page with [`cf zero-trust organization edit`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-organization-edit):

   ```sh
   cf zero-trust organization edit \
     --name "Example Corp" \
     --login-design-logo-path https://example.com/logo.png \
     --login-design-header-text "Sign in to Example Corp" \
     --login-design-footer-text "Contact IT for help" \
     --login-design-background-color "#ffffff" \
     --login-design-text-color "#000000"
   ```

   Pass every `--login-design-*` option, including the values that you do not want to change.

`cf` does not show a preview of the login page. To preview your changes, use the dashboard.

The login page is now updated for all of your Access applications.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/learning-paths/clientless-access/customize-ux/login-page/#page","headline":"Login page","description":"Customize the Access login page branding.","url":"https://developers.cloudflare.com/learning-paths/clientless-access/customize-ux/login-page/","inLanguage":"en","image":"https://developers.cloudflare.com/learning-paths/clientless-access/customize-ux/login-page/og.png?v=d03c10ee84a674d1","dateModified":"2026-05-06","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
