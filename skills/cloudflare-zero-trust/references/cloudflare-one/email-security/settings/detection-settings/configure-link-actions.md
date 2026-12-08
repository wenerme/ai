---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure link actions in Email Security.
title: Configure link actions
image: https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/configure-link-actions/og.png?v=e2e308da2171bdec
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Configure link actions

You can configure how Email security handles links in emails.

Note

You can only configure link actions if you deploy Email security via [MX/Inline](https://developers.cloudflare.com/cloudflare-one/email-security/setup/pre-delivery-deployment/mx-inline-deployment/).

To configure link actions:

1. Log in to [Cloudflare One ↗︎](https://one.dash.cloudflare.com/).
2. Select **Email security**.
3. Select **Settings** > **Link actions** > **View**.

You can configure **Link actions settings**, or **URL rewrite ignore patterns**.

## Link actions settings

To configure link actions, select **Configure**.

The dashboard will display **Open links evaluated as suspicious in a remote browser (Recommended)**. This option is turned on by default. Email security will also allow you to select message dispositions to open all the links for dispositioned emails in a remote browser.

Select one or more disposition, then select **Save**.

If **Open links evaluated as suspicious in a remote browser (Recommended)** is turned off, you can select **URL defang** or **No action** on each disposition. Select **Save** once you have completed the configuration.

When opening links, Email security will not allow you to:

- [Copy (from remote to client)](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/)
- [Paste (from client to remote)](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/)
- Use [keyboard](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/)
- [Print](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/)
- [Download files](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/)
- [Uploads files](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/)

## Add patterns for URLs

You can add patterns for URLs that should be rewritten.

1. Under **URL rewrite ignore patterns**, select **Add a pattern**.
2. Enter a valid IP, URL, or regular expression. You can enter up to 512 characters.
3. Select **Save**.

To edit a pattern, go to the pattern you want to edit, select the three dots, then **Edit**. Once you have finished modifying the URL pattern, select **Save**.

To delete a pattern, go to the pattern you want to delete, select the three dots, then **Delete**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Write** permission.

1. Add the pattern with [`cf email-security url-ignore-patterns create`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-url-ignore-patterns-create):

   ```sh
   cf email-security url-ignore-patterns create \
     --pattern '.*\.example\.com' \
     --comments "Internal links"
   ```

   - `--pattern`: A valid IP, URL, or regular expression, up to 512 characters.
   - `--comments`: (Optional) A note that describes why the pattern is ignored.
2. Note the `id` in the output. You need it to edit or delete the pattern.

To edit a pattern, run [`cf email-security url-ignore-patterns edit`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-url-ignore-patterns-edit) with the options you want to change:

```sh
cf email-security url-ignore-patterns edit <PATTERN_ID> --pattern '.*\.example\.net'
```

To delete a pattern, run [`cf email-security url-ignore-patterns delete`](https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#cf-email-security-url-ignore-patterns-delete):

```sh
cf email-security url-ignore-patterns delete <PATTERN_ID>
```

To find a pattern ID, run `cf email-security url-ignore-patterns list`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/configure-link-actions/#page","headline":"Configure link actions","description":"Configure link actions in Email Security.","url":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/configure-link-actions/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/configure-link-actions/og.png?v=e2e308da2171bdec","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
