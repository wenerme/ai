---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Devices resources and guides for Zero Trust.
title: Devices
image: https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/og.png?v=1f20c67d1f0b1d31
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Devices

Configure devices to send DNS queries to Cloudflare, or proxy all traffic leaving the device through Cloudflare's network.

You can also manage devices, device registrations, posture checks, and managed networks with the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/). To manage devices from a terminal, a script, or a coding agent, refer to [Device CLI commands](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/).

- [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/)
- [User-side certificates](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/)
- [Device registration](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/device-registration/)
- [Device CLI commands](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/)

## Tag devices

You can assign key-value tags to devices, such as `device-type=kiosk` or `location=warehouse`. Manage tags in the **Tags** column of the device list or on the device details page. The dashboard does not allow editing tags on multi-user devices or Mesh nodes.

Use the [Device Tag selector](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/#device-tags) in Gateway policies to target devices by tag without creating a posture check.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/#page","headline":"Devices","description":"Devices resources and guides for Zero Trust.","url":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/og.png?v=1f20c67d1f0b1d31","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
