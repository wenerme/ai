---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Troubleshoot issues when adding a domain to Cloudflare, including DNSSEC conflicts, registrar errors, and restriction codes.
title: Cannot add domain
image: https://developers.cloudflare.com/dns/zone-setups/troubleshooting/cannot-add-domain/og.png?v=d69fb2c58219214c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/dns/llms.txt
> Use this file to discover all available pages before exploring further.

# Cannot add domain

If you encounter issues [adding a domain](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/) to Cloudflare, follow these troubleshooting steps.

## Disable DNSSEC

Cloudflare cannot provide authoritative DNS resolution for a domain — a [domain on a primary setup (full)](https://developers.cloudflare.com/dns/zone-setups/full-setup/) — when **DNSSEC** is enabled at your domain registrar.

If you do not disable **DNSSEC** before changing your nameservers, you might experience the following issues:

- DNS does not resolve after switching to Cloudflare's nameservers.
- DNS query response status is `SERVFAIL`.
- The domain remains in a [Pending status](https://developers.cloudflare.com/dns/zone-setups/reference/domain-status/).

If you experience these issues, refer to [Configuring DNSSEC](https://developers.cloudflare.com/dns/dnssec) and [Troubleshooting DNSSEC](https://developers.cloudflare.com/dns/dnssec/troubleshooting/).

---

## Register the domain

If the issue is with your registrar, you may receive the following error messages:

- `exampledomain.com is not a registered domain (Code: 1049)`
- `We were unable to identify bad.psl-example as a registered domain. Please ensure you are providing the root domain and not any subdomains (e.g., example.com, not subdomain.example.com) (Code: 1099)`
- `Failed to lookup registrar and hosting information of exampledomain.com at this time. Please contact Cloudflare Support or try again later. (Code: 1110)`

If you receive these error messages, make sure that:

- You are providing the apex domain (also known as "root domain", e.g. `example.com`) and not a subdomain ( `www.example.com`).
- Your domain is fully registered and its registration data lists its nameservers.
- Your domain uses a verified [top-level domain (TLD) ↗︎](https://publicsuffix.org/list/).

---

## Resolve DNS for apex domain

Before a domain can be added to Cloudflare, the domain must return `NS` records for valid, working nameservers. `NS` records can be checked via third-party online tools such as [https://www.whatsmydns.net ↗︎](https://www.whatsmydns.net/) or via a command-line terminal using a dig command:

```sh
dig +short ns cloudflare.com
```

```sh
ns3.cloudflare.com.
ns4.cloudflare.com.
ns5.cloudflare.com.
ns6.cloudflare.com.
ns7.cloudflare.com.
```

Additionally, the domain must return a valid `SOA` record when queried. `SOA` records can be checked via third-party online tools such as [https://www.whatsmydns.net ↗︎](https://www.whatsmydns.net/) or via a command-line terminal:

```sh
dig +short soa cloudflare.com
```

```sh
ns3.cloudflare.com. dns.cloudflare.com. 2029202248 10000 2400 604800 300
```

---

## Check if the domain is restricted at Cloudflare

If Cloudflare has temporary or permanent restrictions on a domain, you will receive the following errors:

- **Error 1105**
  - **Message**: `Error with Cloudflare request: [1105] This zone is temporarily restricted and cannot be added to Cloudflare at this time, please contact Cloudflare Support.`
  - **Cause**: We have seen too many attempts to add a domain to Cloudflare
  - **Resolution**: Wait 3 hours before attempting to re-add the domain to Cloudflare. Support cannot speed up this process.
- **Error 1093 or 1116**
  - **Message**: `This zone cannot be added to Cloudflare at this time, please contact Cloudflare Support. (Code: 1093)`
  - **Cause**: You may have entered a subdomain ( `www.example.com`) instead of the apex domain (also known as "root domain", e.g. `example.com`).
  - **Resolution**: Verify that you are entering the apex domain. If you are and still experience issues, contact [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).
- **Error 1097**
  - **Message**: `This web property cannot be added to Cloudflare at this time. If you are an Enterprise customer, contact your account team. Otherwise, email abusereply@cloudflare.com with a detailed explanation of your association with this zone. (Code: 1097)`
  - You can also receive this error when re-checking activation of a pending domain, and the domain will remain pending.
  - **Resolution**: Contact [abusereply@cloudflare.com](mailto:abusereply@cloudflare.com) with a detailed explanation of your association with this zone.
- **Error: Cannot be found** OR **`<your domain>` is not a registered domain (code: 1049)**
  - This can happen if the domain has not been registered yet. Some domains, like `.gov` domains, have special requirements that require the domain be added first.
  - **Resolution:** Contact [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/) if you require assistance adding a `.gov` and/or other domains that require manual registration.

---

## Contact the zone owner in case of zone hold error

Enterprise customers can use the [zone hold](https://developers.cloudflare.com/fundamentals/account/account-security/zone-holds/) feature to prevent domains to be added in any other account. If you get the following error when adding your domain, it means that a zone hold is active:

```plaintext
The zone name provided is subject to a hold which disallows the creation of this zone.
Please contact the owner of the Cloudflare account that manages this domain to have this hold removed.
```

In this case, you need to remove the zone hold if you own the Cloudflare account in which the zone is active, or contact the owner of the Cloudflare account that has the zone active.

If you are not the owner of the Cloudflare account that has the hold on the zone, using an online WHOIS tool might help you finding the owner of a website.

See this [external WHOIS tool ↗︎](https://www.godaddy.com/whois) or this [other external tool ↗︎](https://www.whois.com/whois/).

The owner might be your hosting provider, or a SaaS service provider.

You can also use the [Cloudflare Forgot Email? ↗︎](https://dash.cloudflare.com/forgot-email) page, and check the documentation related to the [Forgot Email? feature](https://developers.cloudflare.com/fundamentals/user-profiles/change-password-or-email/#forgot-your-email-address).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/dns/zone-setups/troubleshooting/cannot-add-domain/#page","headline":"Cannot add domain","description":"Troubleshoot issues when adding a domain to Cloudflare, including DNSSEC conflicts, registrar errors, and restriction codes.","url":"https://developers.cloudflare.com/dns/zone-setups/troubleshooting/cannot-add-domain/","inLanguage":"en","image":"https://developers.cloudflare.com/dns/zone-setups/troubleshooting/cannot-add-domain/og.png?v=d69fb2c58219214c","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
