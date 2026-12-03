---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure an account default or zone override for payload logging in the Cloudflare dashboard.
title: Configure payload logging in the dashboard
image: https://developers.cloudflare.com/waf/payload-logging/configuration/dashboard/og.png?v=19f4518bd37e2612
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/waf/llms.txt
> Use this file to discover all available pages before exploring further.

# Configure payload logging in the dashboard

Configure an account default to capture supported payloads across your account. Add a zone override only when a zone needs a different key.

Only users with the [Super Administrator role](https://developers.cloudflare.com/fundamentals/manage-members/roles/) can edit payload logging in the dashboard.

## Configure the account default

1. In the Cloudflare dashboard, go to **Payload logging**. [Go to **Payload logging** ↗](https://dash.cloudflare.com/?to=/:account/settings/configurations/payload-logging)
2. In **Account default**, select **Configure key**.
3. Enter an existing public key or select **Generate key pair**.

   The public key must be a base64-encoded X25519 key that decodes to 32 bytes.
4. If you generated a key pair, copy the private key and store it safely. Then, select **I have stored my private key securely**.
5. Select **Save**.

The account key encrypts future payload logs for every zone without an override.

## Configure a zone override

1. In the Cloudflare dashboard, go to **Payload logging**. [Go to **Payload logging** ↗](https://dash.cloudflare.com/?to=/:account/settings/configurations/payload-logging)
2. In **Zone overrides**, select a zone.
3. Select **Configure key**.
4. Enter an existing public key or select **Generate key pair**.
5. If you generated a key pair, copy the private key and store it safely. Then, select **I have stored my private key securely**.
6. Select **Save**.

The zone key encrypts future payload logs for that zone instead of the account default.

## Replace or delete a key

Use the actions next to a configured public key to replace or delete it. If you delete a zone override, the zone uses the account default, if configured.

Deleting an account or zone key does not delete [legacy managed ruleset keys](https://developers.cloudflare.com/waf/payload-logging/configuration/managed-rules/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/waf/payload-logging/configuration/dashboard/#page","headline":"Configure payload logging in the dashboard","description":"Configure an account default or zone override for payload logging in the Cloudflare dashboard.","url":"https://developers.cloudflare.com/waf/payload-logging/configuration/dashboard/","inLanguage":"en","image":"https://developers.cloudflare.com/waf/payload-logging/configuration/dashboard/og.png?v=19f4518bd37e2612","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Logging"]}
```
