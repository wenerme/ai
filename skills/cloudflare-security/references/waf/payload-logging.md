---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Log the request content that triggered a managed or custom rule match.
title: Payload logging
image: https://developers.cloudflare.com/waf/payload-logging/og.png?v=c246cca314b24e0b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/waf/llms.txt
> Use this file to discover all available pages before exploring further.

# Payload logging

Payload logging records the request information that triggers a supported WAF rule. The payload includes the matched string and nearby request content.

Use payload logging to diagnose rule behavior and investigate false positives. Cloudflare encrypts payloads with your public key because they may contain sensitive data.

Note

This feature is only available for customers on an Enterprise plan.

## Recommended configuration

Configure one **account default** as your starting point when you want payload logging for both Managed Rules and Custom Rules. This public key applies to supported rule matches across every zone in the account.

Add a **zone override** only when a zone needs a different key. The zone key replaces the account default for that zone.

Ruleset-level payload logging is a legacy configuration for Managed Rules. It remains supported, but Cloudflare recommends migrating to an account default or zone override. A managed ruleset key does not capture payloads for Custom Rules.

To get started, [configure payload logging in the dashboard](https://developers.cloudflare.com/waf/payload-logging/configuration/dashboard/). You can generate a key pair in your browser or enter an existing public key.

For automated configuration, use the [payload logging API](https://developers.cloudflare.com/waf/payload-logging/configuration/api/). Both methods configure the same account and zone settings.

For scope precedence and migration details, refer to [Configure payload logging](https://developers.cloudflare.com/waf/payload-logging/configuration/).

## Supported rules

Payload logging supports WAF managed rules and custom rules. It does not currently support rate limiting rules.

Once configured, the WAF saves supported payloads and encrypts them with your public key. If multiple rules inspect the same request field, the logged payload refers to the last match for that field.

Important

Payload logging only captures data for requests that trigger a supported rule match **after** the feature is enabled. Existing or past Security Events will not have payload data.

Important

When you generate a key pair in the dashboard, Cloudflare only saves the public key. You must store the private key safely.

## View payload content

To view the content of the payload in clear text, do one of the following:

- In the [Security Events](https://developers.cloudflare.com/waf/analytics/security-events/) page, enter your private key to decrypt the payload of a log entry directly in the browser. Refer to [View the payload content in the dashboard](https://developers.cloudflare.com/waf/payload-logging/view/) for details.
- Decrypt the payload in the command line using the `matched-data-cli` tool. Refer to [Decrypt the payload content in the command line](https://developers.cloudflare.com/waf/payload-logging/command-line/decrypt-payload/) for details.
- Decrypt the matched payload in your [Logpush](https://developers.cloudflare.com/logs/logpush/) job using a Worker before storing the logs in your SIEM system. Refer to [Store decrypted matched payloads in logs](https://developers.cloudflare.com/waf/payload-logging/decrypt-in-logs/) for details.

Important

All Cloudflare logs are encrypted at rest. Encrypting the payload content adds a second layer of encryption for the matched values that triggered a rule.

Make sure you store your private key safely. If you lose the private key, configure payload logging with a new public key. The payload of new requests will be encrypted with the new public key.

Cloudflare cannot decrypt encrypted payloads, since this operation requires your private key. Cloudflare staff will never ask for the private key.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/waf/payload-logging/#page","headline":"Payload logging","description":"Log the request content that triggered a managed or custom rule match.","url":"https://developers.cloudflare.com/waf/payload-logging/","inLanguage":"en","image":"https://developers.cloudflare.com/waf/payload-logging/og.png?v=c246cca314b24e0b","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Logging"]}
```
