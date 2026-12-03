---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure an account default or zone override for payload logging using the Cloudflare API.
title: Configure payload logging via API
image: https://developers.cloudflare.com/waf/payload-logging/configuration/api/og.png?v=0abab03ab64e167a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/waf/llms.txt
> Use this file to discover all available pages before exploring further.

# Configure payload logging via API

Configure an account default to capture supported payloads across your account. Add a zone override only when a zone needs a different key.

Before you begin, [generate a key pair](https://developers.cloudflare.com/waf/payload-logging/command-line/generate-key-pair/). The API requires a base64-encoded X25519 public key that decodes to 32 bytes.

## Configure the account default

The account key applies to supported rule matches for every zone without an override.

*Set the payload logging keybash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/firewall/payload_logging/key" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"public_key": "Ycig/Zr/pZmklmFUN99nr+taURlYItL91g+NcHGYpB8="
	}'
```

## Configure a zone override

The zone key applies to supported rule matches in that zone. It takes precedence over the account default.

*Set the payload logging keybash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/firewall/payload_logging/key" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"public_key": "Ycig/Zr/pZmklmFUN99nr+taURlYItL91g+NcHGYpB8="
	}'
```

## Delete an account default or zone override

Use the corresponding `DELETE` operation to remove a key. When you delete a zone override, the zone uses the account default, if configured.

*Delete the payload logging keybash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/firewall/payload_logging/key" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

*Delete the payload logging keybash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/firewall/payload_logging/key" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Deleting an account or zone key does not delete [legacy managed ruleset keys](https://developers.cloudflare.com/waf/payload-logging/configuration/managed-rules/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/waf/payload-logging/configuration/api/#page","headline":"Configure payload logging via API","description":"Configure an account default or zone override for payload logging using the Cloudflare API.","url":"https://developers.cloudflare.com/waf/payload-logging/configuration/api/","inLanguage":"en","image":"https://developers.cloudflare.com/waf/payload-logging/configuration/api/og.png?v=0abab03ab64e167a","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Logging"]}
```
