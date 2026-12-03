---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Choose the scope and method for configuring payload logging encryption keys.
title: Configure payload logging
image: https://developers.cloudflare.com/waf/payload-logging/configuration/og.png?v=454184503232b550
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/waf/llms.txt
> Use this file to discover all available pages before exploring further.

# Configure payload logging

Use an account-level public key as your default payload logging configuration. This key captures supported matches from Managed Rules and Custom Rules for every zone in the account.

Add a zone-level key only when a zone needs a different key. Cloudflare treats the zone-level key as an override for that zone.

## Choose a configuration scope

Choose a scope based on the rules you want to cover:

| Scope | Rule coverage | Use case |
| --- | --- | --- |
| Account default | Managed Rules and Custom Rules in every zone without an override | Use one key across the account |
| Zone override | Managed Rules and Custom Rules in one zone | Use a different key for one zone |
| Managed ruleset (legacy) | Only the rules in one managed ruleset | Maintain an existing ruleset-level configuration |

If you need payload logging for Custom Rules, configure an account default or zone override. Managed ruleset keys apply only to Managed Rules and are a legacy configuration.

## Key precedence

When multiple keys apply, Cloudflare selects the zone override first, the account default second, and the managed ruleset key third.

Adding an account default or zone override does not delete managed ruleset keys. A managed ruleset key becomes effective again if no account or zone key applies.

To migrate, reuse the existing key pair at the account or zone level. After verifying the new configuration with the existing private key, delete the managed ruleset key.

## Choose a configuration method

You can configure account and zone keys in either the dashboard or API:

- [Configure in the dashboard](https://developers.cloudflare.com/waf/payload-logging/configuration/dashboard/) to generate a key pair in your browser or enter an existing public key.
- [Configure via API](https://developers.cloudflare.com/waf/payload-logging/configuration/api/) to manage keys programmatically.

To migrate or maintain an existing managed ruleset key, refer to [Legacy Managed Rules payload logging](https://developers.cloudflare.com/waf/payload-logging/configuration/managed-rules/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/waf/payload-logging/configuration/#page","headline":"Configure payload logging","description":"Choose the scope and method for configuring payload logging encryption keys.","url":"https://developers.cloudflare.com/waf/payload-logging/configuration/","inLanguage":"en","image":"https://developers.cloudflare.com/waf/payload-logging/configuration/og.png?v=454184503232b550","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Logging"]}
```
