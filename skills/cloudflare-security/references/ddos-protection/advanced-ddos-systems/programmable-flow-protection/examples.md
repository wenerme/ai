---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Complete Programmable Flow Protection programs for header validation, rate limiting, flow tracking, challenges, and parameter maps.
title: Examples
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/og.png?v=478a5789d826dcc3
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Examples

Each example is a complete program that compiles with the flags Cloudflare uses and passes verification. The source code of every example is in the [`examples` ↗︎](https://github.com/cloudflare/pfp-tools/tree/main/examples) directory of the `pfp-tools` repository.

| Example | What it shows | Features required |
| --- | --- | --- |
| [Header validation](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/header-validation/) | Validate a custom application header, and tag drops for Network Analytics. | None |
| [Rate limiting](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/rate-limiting/) | Limit the packet rate of each source IP. | Source IP state |
| [Flow handshake](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/flow-handshake/) | Require each flow to start with a handshake message. | Flow state |
| [Challenge-response](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/challenge-response/) | Verify source IPs before passing their traffic. | Challenges, source IP state |
| [Parameter map policy](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/parameter-map-policy/) | Apply per-IP policies that you manage through the API. | Parameter maps |

To enable a feature for your account, contact your account team.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/#page","headline":"Examples","description":"Complete Programmable Flow Protection programs for header validation, rate limiting, flow tracking, challenges, and parameter maps.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/og.png?v=478a5789d826dcc3","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
