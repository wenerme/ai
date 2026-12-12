---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Let another Cloudflare account use all or part of your BYOIP prefix with CDN services (including Cloudflare for SaaS) or Spectrum.
title: Prefix delegations
image: https://developers.cloudflare.com/byoip/concepts/prefix-delegations/og.png?v=81e3d6b8d95daaa8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/byoip/llms.txt
> Use this file to discover all available pages before exploring further.

# Prefix delegations

A prefix delegation lets another Cloudflare account use all or part of your BYOIP prefix. The account that owns the prefix keeps control of the prefix, its service bindings, and its advertisement.

In this page, Account A is the account that owns the prefix. Account B is the account that receives the delegation. Account B is also called the delegated account.

To create or remove a delegation, refer to [Delegate a prefix](https://developers.cloudflare.com/byoip/delegate-a-prefix/).

## How a delegation works

Account A onboards the prefix, creates the service bindings, and controls advertisement. Account A then delegates a CIDR inside the prefix to Account B. The CIDR can be as small as one IP address. Account B can use the delegated IP addresses with CDN services (including Cloudflare for SaaS) or Spectrum. Account B cannot create service bindings or advertise the prefix.

## Who does what

The following table shows which account can do each task:

| Task | Account A (prefix owner) | Account B (delegated account) |
| --- | --- | --- |
| View the prefix and its delegations | Yes | No |
| Create or remove a delegation | Yes | No |
| Create or delete service bindings | Yes | No |
| Advertise or withdraw the prefix | Yes | No |
| Create address maps with the delegated IP addresses | Yes | Yes, in its own account |
| Use the IP addresses with CDN services or Spectrum | Yes | Yes, for delegated IPs only |

A delegation does not transfer ownership of the prefix. It also does not create BGP prefixes, create service bindings, or change the advertisement status.

## What a delegation enables

The effect of a delegation depends on the service that receives traffic for the IP addresses.

For CDN, Account B can add the delegated IP addresses to [address maps](https://developers.cloudflare.com/byoip/address-maps/) at the account or zone level. For Spectrum, Account B can create [Spectrum applications](https://developers.cloudflare.com/spectrum/about/byoip/) with the delegated IP addresses.

For example, Account A owns `203.0.113.0/24` and delegates `203.0.113.16/28` to Account B. Account B can now create a Spectrum application on `203.0.113.17`.

Account A must bind the IP addresses to the CDN or Spectrum service first. For more information, refer to [Service bindings](https://developers.cloudflare.com/byoip/service-bindings/).

## Address maps in Account B

Account B creates address maps in its own account, with its own zones. Account A cannot add zones from Account B to an address map in Account A.

Address map limits apply to each account separately. Address maps in Account B do not count toward the limit of Account A.

## Example: lend IP addresses to more than one account

Account A can delegate different parts of one prefix to different accounts. Each delegated account can use its IP addresses without its own prefix.

In this example, Account A owns `203.0.113.0/24` and creates three delegations:

| Delegated CIDR | Delegated account | How the account uses the IP addresses |
| --- | --- | --- |
| `203.0.113.10/32` | Account B | Address map in Account B |
| `203.0.113.11/32` | Account C | Address map in Account C |
| `203.0.113.16/28` | Account D | Spectrum applications in Account D |

Account A keeps control of the prefix, the service bindings, and the advertisement for all three accounts. When a delegated account no longer needs its IP addresses, Account A removes the delegation.

## Rules and limits

- The prefix must be approved. Cloudflare approves a prefix after it passes validation.
- The delegated CIDR must be inside the prefix.
- Account B must be an existing Cloudflare account.
- You cannot create the same delegation twice for the same CIDR and account.
- You cannot edit a delegation. To change it, remove the delegation and create a new one.
- A delegation does not expire. It stays active until Account A removes it.
- A delegation identifies Account B by its account ID. The API returns this value in the `delegated_account_id` field.
- The **Edit IP Prefixes** form in the dashboard has limits on which accounts and CIDRs you can delegate. Refer to [Choose the dashboard or the API](https://developers.cloudflare.com/byoip/delegate-a-prefix/#choose-the-dashboard-or-the-api).

## Effects of removing a delegation

When Account A removes a delegation, Cloudflare removes the delegated IP addresses from address maps in Account B. Cloudflare also deletes geofeed entries in Account B for the delegated CIDR.

Services in Account B that use the delegated IP addresses can stop working.

The removal fails if it would leave an address map in Account B with no IP addresses while that address map has zones or accounts attached. To fix this, refer to [If the removal fails](https://developers.cloudflare.com/byoip/delegate-a-prefix/#if-the-removal-fails).

## Related resources

- [Delegate a prefix](https://developers.cloudflare.com/byoip/delegate-a-prefix/) explains how to create, verify, and remove a delegation.
- [Troubleshooting](https://developers.cloudflare.com/byoip/troubleshooting/#prefix-delegations) lists common delegation problems and API errors.
- [Service bindings](https://developers.cloudflare.com/byoip/service-bindings/) explains which Cloudflare service receives traffic for each IP address.
- [Address maps](https://developers.cloudflare.com/byoip/address-maps/) map delegated IP addresses to DNS records.
- [Spectrum with BYOIP](https://developers.cloudflare.com/spectrum/about/byoip/) explains how to create Spectrum applications on BYOIP addresses.
- [Prefix Delegations API](https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/delegations/methods/list/) lists every delegation endpoint.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/byoip/concepts/prefix-delegations/#page","headline":"Prefix delegations","description":"Let another Cloudflare account use all or part of your BYOIP prefix with CDN services (including Cloudflare for SaaS) or Spectrum.","url":"https://developers.cloudflare.com/byoip/concepts/prefix-delegations/","inLanguage":"en","image":"https://developers.cloudflare.com/byoip/concepts/prefix-delegations/og.png?v=81e3d6b8d95daaa8","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
