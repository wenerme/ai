---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create visible watermark configurations and apply them to HTTP isolation policies to deter and trace screenshots of sensitive websites.
title: Watermarks
image: https://developers.cloudflare.com/cloudflare-one/reusable-components/watermarks/og.png?v=9e2a3354bec047e0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Watermarks

Note

Watermarks require the Browser Isolation add-on, available on Zero Trust Pay-as-you-go and Enterprise plans.

Watermarks overlay identifying information on top of [isolated browser sessions](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/). The watermark tiles across the full page and stays fixed on the screen. This serves two purposes:

- **Deterrence.** Users see their identity embedded in the page, which discourages screenshots or photographs.
- **Forensic traceability.** If a screenshot of watermarked content surfaces externally, the embedded metadata helps security teams trace it to a specific user and time.

Browser Isolation draws the watermark as part of the remote rendering. Users cannot remove or hide it with browser developer tools or extensions.

Watermark configurations are reusable. You create them once and then reference them from one or more [isolation policies](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#watermarks).

To manage watermarks with the API, refer to the [Watermarks API reference](https://developers.cloudflare.com/api/browser/watermarks/).

## Create a watermark

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Watermarks**.
2. Select **Create a watermark**.
3. Under **Basic configuration**:
   - **Name your watermark**: Enter a descriptive name, for example `Finance apps`.
   - **Watermark text**: Enter up to 150 characters. You can combine static text with [template variables](#template-variables), for example `Confidential. Viewed by {{user.email}} at {{timestamp}}`.
4. Under **Design**:
   - (Optional) Select **Upload company logo** and upload a PNG image. The image must be 200 KB or smaller, with a width and height between 100 and 700 pixels.
   - **Opacity**: Enter a value between 1% and 100%.
   - **Rotation**: Enter an angle between 0 and 45 degrees.
5. In the **Preview** panel, check the watermark in both **Light mode** and **Dark mode**. Make sure it is legible without making the page hard to use.
6. Select **Create a watermark**.

Each account can have up to 50 watermark configurations. For example, you can create one watermark for finance applications and another for contractor access.

### Template variables

Template variables are replaced with real values when Browser Isolation renders the page.

| Variable | Renders as |
| --- | --- |
| `{{user.email}}` | Email of the authenticated user |
| `{{user.id}}` | ID of the authenticated user |
| `{{timestamp}}` | Time the watermark was first shown on the page, in UTC |
| `{{rule.id}}` | ID of the Gateway isolation policy that matched the request |
| `{{account.id}}` | Cloudflare account ID |

When a user connects through an on-ramp without identity, such as [clientless Web Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/clientless-browser-isolation/) without Access in front of it, Browser Isolation omits `{{user.email}}` and `{{user.id}}`. All other text and variables still appear.

## Apply a watermark to an isolation policy

After you create a watermark, reference it from any Gateway HTTP policy that uses the *Isolate* action. No watermark is applied unless you select one.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Traffic controls** > **Firewall policies** > **HTTP**.
2. Create a new policy or edit an existing policy with the *Isolate* action.
3. In **Isolation settings** > **Watermarks**, select a watermark configuration.
4. Select **Save**.

The watermark appears on every page that matches this policy. It tiles across the full viewport, so even a cropped screenshot contains identifying information.

For more information on isolation policy settings, refer to [Isolation policies](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#watermarks).

## Edit a watermark

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Watermarks**.
2. Find the watermark you want to modify, then select **Edit**.
3. Update the configuration and save your changes.

New isolated sessions use the updated watermark right away. Sessions that are already open check for changes every 60 seconds.

## Delete a watermark

You cannot delete a watermark that an isolation policy references, even if the policy is turned off. Before you delete a watermark, remove it from every policy that uses it.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Watermarks**.
2. Find the watermark you want to remove, then select **Delete**.
3. Confirm the deletion.

## Printing

Watermarks apply to what the user sees on screen, not to printed output. If a policy allows [printing](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#printing), users can still print watermarked pages. The printed copy does not include the watermark.

## Limitations

- Watermarks are visible overlays only. Invisible (steganographic) watermarking is not supported.
- Watermarks do not prevent screenshots or screen recordings. They make captured content traceable.
- Watermarks are not added to printed pages, downloaded files, or copied text.
- Watermarks only apply to traffic that matches an HTTP policy with the *Isolate* action.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/reusable-components/watermarks/#page","headline":"Watermarks","description":"Create visible watermark configurations and apply them to HTTP isolation policies to deter and trace screenshots of sensitive websites.","url":"https://developers.cloudflare.com/cloudflare-one/reusable-components/watermarks/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/reusable-components/watermarks/og.png?v=9e2a3354bec047e0","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
