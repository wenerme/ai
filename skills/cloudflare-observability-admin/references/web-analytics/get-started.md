---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up Cloudflare Web Analytics for your website.
title: Get started
image: https://developers.cloudflare.com/web-analytics/get-started/og.png?v=0449a2289673db9a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/web-analytics/llms.txt
> Use this file to discover all available pages before exploring further.

# Get started

## Sites not proxied through Cloudflare

1. In the Cloudflare dashboard, go to the **Web Analytics** page. [Go to **Web analytics** ↗](https://dash.cloudflare.com/?to=/:account/web-analytics)
2. Select **Add a site**.
3. In **Set up hostname**, write your website's hostname.
4. Select the message box that appears to choose the hostname you have input and select **Done**.
5. Copy the JS snippet from **Manage site**. This is also where you can later edit the hostname you have just added.
6. (Optional) Select **View Analytics sites** to go back on the Web Analytics interface. If you prefer to continue setting up Web Analytics website, continue reading.
7. Add the JS snippet to any of your website’s HTML pages before the ending body tag.

Web analytics is now set up on your website, but it may take a few minutes for Web Analytics data to appear.

Repeat steps 3-7 for all the websites you want to track with Web Analytics by selecting **Add a site** from Web Analytics. In **Web Analytics Sites**, select **Manage site** inside each website's card to adjust Web Analytics for your site at any time.

For more information on how many sites you can track, refer to [Limits](https://developers.cloudflare.com/web-analytics/limits/).

---

## Sites proxied through Cloudflare

1. In the Cloudflare dashboard, go to the **Web Analytics** page. [Go to **Web analytics** ↗](https://dash.cloudflare.com/?to=/:account/web-analytics)
2. Select **Add a site**.
3. Select a hostname from the drop-down menu > **Done**.

Your website is now using Web Analytics through the automatic setup, which is enabled by default.

You always have the option to go to **Manage Site** and change the automatic setup to one of the following:

- **Enable, excluding visitor data in the EU** - The JS Snippet will not be injected for visitors from the EU.
- **Enable with JS Snippet installation** - The JS Snippet needs to be installed manually.
- **Disable** - The JS Snippet will not be injected and has been disabled.

Repeat these steps for all of the websites you want to track with Web Analytics. Web Analytics is enabled by default for sites proxied through Cloudflare that previously used Browser Insights. Adjust Web Analytics for your site at any time by selecting **Manage site** from Web Analytics.

For more information on how many sites you can track, refer to [Limits](https://developers.cloudflare.com/web-analytics/limits/).

For more information on how to configure which sites or pages you track with Web Analytics, refer to [Rules](https://developers.cloudflare.com/web-analytics/configuration-options/rules/).

Important

If you have a `Cache-Control` header set to `public, no-transform`, Cloudflare proxy will not be able to modify the original payload of the website. Therefore, the Beacon script will not be automatically injected to your site, and Web Analytics will not work. Refer to [Origin cache control](https://developers.cloudflare.com/cache/concepts/cache-control/) for more information.

---

## Set up RUM with Zaraz

To add Real User Monitoring (RUM) as a tool in Cloudflare Zaraz, your site must be [proxied through Cloudflare](https://developers.cloudflare.com/dns/proxy-status/). Measurement still runs in the visitor's browser.

1. In the Cloudflare dashboard, go to the **Tag Setup** page. [Go to **Tag setup** ↗](https://dash.cloudflare.com/?to=/:account/tag-management/zaraz)
2. In **History**, turn on [Preview & Publish Workflow](https://developers.cloudflare.com/zaraz/history/preview-mode/).
3. Return to **Tag Setup** and select **Third-party tools** > **Add new tool**.
4. Select **Cloudflare Real User Monitoring** and select **Continue**.
5. Select **Save** to save the tool as a draft. If the zone has no Web Analytics site, saving creates one with **Enable with JS Snippet installation**. Existing site settings stay unchanged.
6. (Optional) Assign the component to a purpose in [Zaraz consent management](https://developers.cloudflare.com/zaraz/consent-management/).
7. When you are ready to publish, check how your site currently loads RUM:
   - If your current setting is **Enable**, **Enable, excluding visitor data in the EU (EEA, GB, CH)**, or **Disable**, go to **Web Analytics** > **Manage site**. Select **Enable with JS Snippet installation**, then select **Update**.
   - If your site already loads the beacon from a manual snippet, Cloudflare Pages, or a tag manager, remove or disable that loader. If you use a Zaraz Custom HTML tool for RUM, disable it in the same draft.
   - If you created the site in step 5, you do not need to change its Web Analytics settings.
8. In Zaraz, review the pending changes and select **Publish** to load the beacon according to your consent settings.

Note

To configure location-based consent checks in Zaraz Consent Management platform (CMP), refer to [Restricting consent checks based on location](https://developers.cloudflare.com/zaraz/consent-management/api/#restricting-consent-checks-based-on-location).

To switch from Zaraz to **Enable** or **Enable, excluding visitor data in the EU (EEA, GB, CH)**, follow the [Web Analytics switch-back steps](https://developers.cloudflare.com/zaraz/faq/#how-do-i-switch-rum-from-zaraz-back-to-web-analytics).

---

## Pages projects

Cloudflare Pages offers a one-click setup for Web Analytics:

1. In the Cloudflare dashboard, go to the **Workers & Pages** page. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Select your Pages project.
3. Go to **Metrics** and select **Enable** under Web Analytics.

Cloudflare will automatically add the JavaScript snippet to your Pages site on the next deployment.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/web-analytics/get-started/#page","headline":"Get started","description":"Set up Cloudflare Web Analytics for your website.","url":"https://developers.cloudflare.com/web-analytics/get-started/","inLanguage":"en","image":"https://developers.cloudflare.com/web-analytics/get-started/og.png?v=0449a2289673db9a","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Analytics"]}
```
