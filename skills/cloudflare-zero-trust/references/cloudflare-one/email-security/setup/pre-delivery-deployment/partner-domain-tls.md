---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Partner domain TLS in Email Security.
title: Partner domain TLS
image: https://developers.cloudflare.com/cloudflare-one/email-security/setup/pre-delivery-deployment/partner-domain-tls/og.png?v=622bc2443b426bc6
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Partner domain TLS

To add additional TLS (Transport Layer Security) requirements for emails coming from certain domains, you can enforce higher levels of SSL/TLS inspection. If TLS is required, mail without TLS from the specified domain will be dropped.

Note

To enforce TLS across all emails, you will need to enforce TLS requirements when you are onboarding your domain. To only enforce TLS for specific emails, you can do so by going to **Settings** > **Partner domain TLS** > **Add a domain**.

To set up a partner domain:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/) and select **Email security**.
2. Select **Settings** > **Partner domain TLS** > **View**.
3. Select **Add a domain**.
4. Enter a valid domain name. You can also exclude subdomains by selecting **Add exclude**.
5. (Optional) Add an optional note to describe your rule(s).
6. Select **Save**.

To edit a partner domain, select the three dots > **Edit**.

To delete a partner domain, select the three dots > **Delete**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Write** permission.

1. Add the partner domain with [`cf email-security sending-domain-restrictions create`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-sending-domain-restrictions-create):

   ```sh
   cf email-security sending-domain-restrictions create \
     --domain "partner.example.com" \
     --exclude "legacy.partner.example.com" \
     --comments "Require TLS from partner"
   ```

   - `--domain`: The domain that must send mail over TLS.
   - `--exclude`: Subdomains to exclude from the TLS requirement. Required. To exclude no subdomains, pass `--exclude` without a value.
   - `--comments`: (Optional) A note that describes the rule.
2. Note the `id` in the output. You need it to edit or delete the partner domain.

To edit a partner domain, run [`cf email-security sending-domain-restrictions edit`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-sending-domain-restrictions-edit) with the options you want to change. To delete a partner domain, run [`cf email-security sending-domain-restrictions delete`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-sending-domain-restrictions-delete). To find the ID, run `cf email-security sending-domain-restrictions list`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/setup/pre-delivery-deployment/partner-domain-tls/#page","headline":"Partner domain TLS","description":"Partner domain TLS in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/setup/pre-delivery-deployment/partner-domain-tls/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/setup/pre-delivery-deployment/partner-domain-tls/og.png?v=622bc2443b426bc6","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["TLS"]}
```
