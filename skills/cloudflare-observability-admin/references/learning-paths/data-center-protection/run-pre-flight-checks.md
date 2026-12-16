---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Verify readiness before Magic Transit activation.
title: Run pre-flight checks
image: https://developers.cloudflare.com/learning-paths/data-center-protection/run-pre-flight-checks/og.png?v=60ace4a90fbb564b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/learning-paths/llms.txt
> Use this file to discover all available pages before exploring further.

# Run pre-flight checks

Before you advertise your prefixes, check the following items:

- Tunnel connectivity
- Tunnel and endpoint [health checks](https://developers.cloudflare.com/magic-transit/reference/tunnel-health-checks/#types-of-health-checks)
- Maximum segment size (MSS) configurations
- Letter of Agency (LOA)
- Internet Routing Registry (IRR)

For more information about these items, refer to [Get started](https://developers.cloudflare.com/learning-paths/data-center-protection/get-started/).

Who runs these checks depends on how you onboard.

**Self-serve BYOIP flow:** You run the checks. During prefix validation, Cloudflare generates the LOA and checks your IRR records. You must confirm that your tunnels are connected, your health checks pass, and your MSS values are correct.

**Onboarding with Cloudflare Professional Services:** The Professional Services team runs the checks with you. For Professional Services timelines, refer to the Layer 3 DDoS Prevention services in the [Professional Services service-specific terms ↗︎](https://www.cloudflare.com/service-specific-terms-professional-services/).

On your side, you should do the following:

- Confirm that your upstream ISPs do not have [uRPF](https://developers.cloudflare.com/byoip/troubleshooting/#urpf-filtering-and-packet-loss) strict-mode enabled. If they do, ask them to change this setting to uRPF loose mode. Having strict-mode uRPF will result in packet loss when you advertise your prefix from Cloudflare and withdraw your prefix advertisement from your ISP.
- Confirm you have adjusted MSS/MTU value on any IPsec or GRE tunnels with third parties that are configured on your Magic Transit prefix.
- If you are using BGP for Magic Transit prefix advertisement, configure your own alerts/logs for the BGP peerings with Cloudflare route reflectors. Cloudflare will not notify you if these peerings go down, so you should enable this on your equipment using syslog or other event-alerting tools.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/learning-paths/data-center-protection/run-pre-flight-checks/#page","headline":"Run pre-flight checks","description":"Verify readiness before Magic Transit activation.","url":"https://developers.cloudflare.com/learning-paths/data-center-protection/run-pre-flight-checks/","inLanguage":"en","image":"https://developers.cloudflare.com/learning-paths/data-center-protection/run-pre-flight-checks/og.png?v=60ace4a90fbb564b","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
