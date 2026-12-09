---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Track the latest updates and changes to Cloudflare Zaraz.
title: Changelog
image: https://developers.cloudflare.com/zaraz/changelog/og.png?v=3992ed6277267910
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/zaraz/llms.txt
> Use this file to discover all available pages before exploring further.

# Changelog

[Subscribe to RSS](https://developers.cloudflare.com/zaraz/changelog/index.xml)

## 2026-12-09

- **Cloudflare RUM**: You can now add Cloudflare Real User Monitoring (RUM) from the Zaraz tool catalog.

## 2025-02-11

- **Logpush**: Add Logpush support for Zaraz

## 2024-12-16

- **Consent Management**: Allow forcing the consent modal language

* **Zaraz Debugger**: Log the response status and body for server-side requests

- **Monitoring**: Introduce "Advanced Monitoring" with new reports such as geography, user timeline, funnel, retention and more
- **Monitoring**: Show information about server-side requests success rate

* **Zaraz Types**: Update the `zaraz-types` package
* **Custom HTML Managed Component**: Apply syntax highlighting for inlined JavaScript code

## 2024-11-12

- **Facebook Component**: Update to version 21 of the API, and fail gracefully when e-commerce payload doesn't match schema

* **Zaraz Monitoring**: Show all response status codes from the Zaraz server-side requests in the dashboard
* **Zaraz Debugger**: Fix a bug that broke the display when Custom HTML included backticks
* **Context Enricher**: It's now possible to programatically edit the Zaraz `config` itself, in addition to the `system` and `client` objects
* **Rocker Loader**: Issues with using Zaraz next to Rocket Loader were fixed
* **Automatic Actions**: The tools setup flow now fully supports configuring Automatic Actions
* **Bing Managed Component**: Issues with setting the currency field were fixed
* **Improvement**: The allowed size for a Zaraz config was increased by 250x
* **Improvement**: The Zaraz runtime should run faster due to multiple code optimizations
* **Bugfix**: Fixed an issue that caused the dashboard to sometimes show "E-commerce" option for tools that do not support it

## 2024-09-17

- **Automatic Actions**: E-commerce support is now integrated with Automatic Actions
- **Consent Management**: Support styling the Consent Modal when CSP is enabled
- **Consent Management**: Fix an issue that could cause tools to load before consent was granted when TCF is enabled
- **Zaraz Debugger**: Remove redundant messages related to empty values
- **Amplitude Managed Component**: Respect the EU endpoint setting

## 2024-08-23

- **Automatic Actions**: Automatic Event Tracking is now fully available
- **Consent Management**: Fixed issues with rendering the Consent modal on iOS
- **Zaraz Debugger**: Remove redundant messages related to `__zarazEcommerce`
- **Zaraz Debugger**: Fixed bug that prevented the debugger to load when certain Custom HTML tools were used

## 2024-08-15

- **Automatic Actions**: Automatic Pageview tracking is now fully available
- **Google Analytics 4**: Support Google Consent signals when using e-commerce tracking
- **HTTP Events API**: Ignore bot score detection on the HTTP Events API endpoint
- **Zaraz Debugger**: Show client-side network requests initiated by Managed Components

## 2024-08-12

- **Automatic Actions**: New tools now support Automatic Pageview tracking
- **HTTP Events API**: Respect Google consent signals

## 2024-07-23

- **Embeds**: Add support for server-side rendering of X (Twitter) and Instagram embeds
- **CSP Compliance**: Remove `eval` dependency
- **Google Analytics 4 Managed Component**: Allow customizing the document title and client ID fields
- **Custom HTML Managed Component**: Scripts included in a Custom HTML will preserve their running order
- **Google Ads Managed Component**: Allow linking data with Google Analytics 4 instances
- **TikTok Managed Component**: Use the new TikTok Events API v2
- **Reddit Managed Component**: Support custom events
- **Twitter Managed Component**: Support setting the `event_id`, using custom fields, and improve conversion tracking
- **Bugfix**: Cookie life-time cannot exceed one year anymore
- **Bugfix**: Zaraz Debugger UI does not break when presenting really long lines of information

## 2024-06-21

- **Dashboard**: Add an option to disable the automatic `Pageview` event

## 2024-06-18

- **Amplitude Managed Component**: Allow users to choose data center
- **Bing Managed Component**: Fix e-commerce events handling
- **Google Analytics 4 Managed Component**: Mark e-commerce events as conversions
- **Consent Management**: Fix IAB Consent Mode tools not showing with purposes

## 2024-05-03

- **Dashboard**: Add setting for Google Consent mode default
- **Bugfix**: Cookie values are now decoded
- **Bugfix**: Ensure context enricher worker can access the `context.system.consent` object
- **Google Ads Managed Component**: Add conversion linker on pageviews without sending a pageview event
- **Pinterest Conversion API Managed Component**: Bugfix handling of partial e-commerce event payloads

## 2024-04-19

- **Instagram Managed Component**: Improve performance of Instagram embeds
- **Mixpanel Managed Component**: Include `gclid` and `fbclid` values in Mixpanel requests if available
- **Consent Management**: Ensure consent platform is enabled when using IAB TCF compliant mode when there's at least one TCF-approved vendor configured
- **Bugfix**: Ensure track data payload keys take priority over preset-keys when using enrich-payload feature for custom actions

## 2024-04-08

- **Consent Management**: Add `consent` object to `context.system` for finer control over consent preferences
- **Consent Management**: Add support for IAB-compliant consent mode
- **Consent Management**: Add "zarazConsentChoicesUpdated" event
- **Consent Management**: Modal now respects system dark mode prefs when present
- **Google Analytics 4 Managed Component**: Add support for Google Consent Mode v2
- **Google Ads Managed Component**: Add support for Google Consent Mode v2
- **Twitter Managed Component**: Enable tweet embeds
- **Bing Managed Component**: Support running without setting cookies
- **Bugfix**: `client.get` for Custom Managed Components fixed
- **Bugfix**: Prevent duplicate pageviews in monitoring after consent granting
- **Bugfix**: Prevent Managed Component routes from blocking origin routes unintentionally

## 2024-02-15

- **Single Page Applications**: Introduce `zaraz.spaPageview()` for manually triggering SPA pageviews
- **Pinterest Managed Component**: Add ecommerce support
- **Google Ads Managed Component**: Append url and rnd params to pagead/landing endpoint
- **Bugfix**: Add noindex robots headers for Zaraz GET endpoint responses
- **Bugfix**: Gracefully handle responses from custom Managed Components without mapped endpoints

## 2024-02-05

- **Dashboard**: rename "tracks" to "events" for consistency
- **Pinterest Conversion API Managed Component**: update parameters sent to api
- **HTTP Managed Component**: update \_settings prefix usage handling
- **Bugfix**: better minification of client-side js
- **Bugfix**: fix bug where anchor link click events were not bubbling when using click listener triggers
- **API update**: begin migration support from deprecated `tool.neoEvents` array to `tool.actions` object config schema migration

## 2023-12-19

- **Google Analytics 4 Managed Component**: Fix Google Analytics 4 average engagement time metric.

## 2023-11-13

- **HTTP Request Managed Component**: Re-added `__zarazTrack` property.

## 2023-10-31

- **Google Analytics 4 Managed Component**: Remove `debug_mode` key if falsy or `false`.

## 2023-10-26

- **Custom HTML**: Added support for non-JavaScript script tags.

## 2023-10-20

- **Bing Managed Component**: Fixed an issue where some events were not being sent to Bing even after being triggered.
- **Dashboard**: Improved welcome screen for new Zaraz users.

## 2023-10-03

- **Bugfix**: Fixed an issue that prevented some server-side requests from arriving to their destination
- **Google Analytics 4 Managed Component**: Add support for `dbg` and `ir` fields.

## 2023-09-13

- **Consent Management**: Add support for custom button translations.
- **Consent Management**: Modal stays fixed when scrolling.
- **Google Analytics 4 Managed Component**: `hideOriginalIP` and `ga-audiences` can be set from tool event.

## 2023-09-11

- **Reddit Managed Component**: Support new "Account ID" formats (e.g. "ax\_xxxxx").

## 2023-09-06

- **Consent Management**: Consent cookie name can now be customized.

## 2023-09-05

- **Segment Managed Component**: API Endpoint can be customized.

## 2023-08-21

- **TikTok Managed Component**: Support setting `ttp` and `event_id`.
- **Consent Management**: Accessibility improvements.
- **Facebook Managed Component**: Support for using "Limited Data Use" features.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"BlogPosting","@id":"https://developers.cloudflare.com/zaraz/changelog/#page","headline":"Changelog","description":"Track the latest updates and changes to Cloudflare Zaraz.","url":"https://developers.cloudflare.com/zaraz/changelog/","inLanguage":"en","image":"https://developers.cloudflare.com/zaraz/changelog/og.png?v=3992ed6277267910","dateModified":"2026-04-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
