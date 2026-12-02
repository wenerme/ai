---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Test, deploy, and roll back zone configuration changes safely.
title: Cloudflare Version Management
image: https://developers.cloudflare.com/version-management/og.png?v=f6fa5904d5a7a3a0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/version-management/llms.txt
> Use this file to discover all available pages before exploring further.

# Cloudflare Version Management

Safely test, deploy, and roll back changes to your zone configurations using Version Management.

Enterprise-only

## Benefits

By using Version Management, you can:

- Create independent versions to make changes with no risk of impacting live traffic.
- Safely deploy changes to staging environments ahead of deploy to production.
- Quickly roll back deployed changes when issues occur.

## Availability

|  | Free | Pro | Business | Enterprise |
| --- | --- | --- | --- | --- |
| Availability | No | No | No | Yes |

For access, [enable](https://developers.cloudflare.com/version-management/how-to/enable/) Zone Versioning in the Cloudflare dashboard.

## Limitations

Version Management does not currently support or have limited support for the following products or features:

<details>

<summary>

API Shield

</summary>

- Some <a href="https://developers.cloudflare.com/api-shield/">API Shield</a> configurations are not cloned when a new zone version is created.
- Customers are allowed to opt-in to remove the UI block that prevents enabling Version Management.

</details>

<details>

<summary>

Authenticated Origin Pull

</summary>

- <a href="https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/">Authenticated Origin Pull</a> does not work with Zone Versioning.
- Accessing your domain from an allowlisted IP returns a Cloudflare 520 error.

</details>

<details>

<summary>

Cache

</summary>

- <a href="https://developers.cloudflare.com/cache/advanced-configuration/cache-reserve/">Cache Reserve</a> is intended for production use only.
- Purging the production environment purges all environments.

</details>

<details>

<summary>

Cache Rules when used with Cloudflare Images

</summary>

- <a href="https://developers.cloudflare.com/images/">Image Resizing</a> does not work with the <code>additional_cacheable_ports</code> <a href="https://developers.cloudflare.com/cache/how-to/cache-rules/">Cache Rule</a> setting and Zone Versioning.
- If you use <code>additional_cacheable_ports</code> with Image Resizing, the image will be resized every time it is requested and will result in low performance.

</details>

<details>

<summary>

Workers Cache API

</summary>

- <a href="https://developers.cloudflare.com/workers/runtime-apis/cache/">Workers Cache API</a> does not work with Version Management.
- If you use the Workers Cache API with Zone Versioning, you might encounter unexpected caching behaviours.

</details>

<details>

<summary>

China Network

</summary>

- Regardless of the version deployed to production, traffic in China will always target the root zone.
- Other incompatibility issues with Access and ICP licenses.

</details>

<details>

<summary>

Cloudflare API

</summary>

- Version Management environments — including their routing expressions and version assignments — can be managed through the public <a href="https://developers.cloudflare.com/api/resources/zones/subresources/environments/">Environments API</a>.
- Creating, cloning, and editing zone versions (the configuration snapshots themselves) are currently only available through the <a href="https://dash.cloudflare.com/">Cloudflare dashboard ↗︎</a>.

</details>

<details>

<summary>

DDoS Protection

</summary>

- <a href="https://developers.cloudflare.com/ddos-protection/managed-rulesets/http/">HTTP DDoS Attack Protection</a> (<code>ddos_l7</code>) and <a href="https://developers.cloudflare.com/ddos-protection/managed-rulesets/network/">Network-layer DDoS Attack Protection</a> (<code>ddos_l4</code>) do not support Version Management.
- These protections always use the configuration in **Version Zero**, regardless of the version deployed to an environment.
- DDoS overrides configured in any other version have no effect.
- To adjust HTTP DDoS managed ruleset behavior for the zone, configure overrides in **Version Zero**. Network-layer DDoS overrides are configured at the account level and are not versioned.

</details>

<details>

<summary>

Domain-scoped Roles

</summary>

- <a href="https://developers.cloudflare.com/fundamentals/manage-members/roles/#domain-scoped-roles">Domain-scoped Roles</a> apply only to your root zone.
- Once a new version is created, these roles do not copy over and they lose access to versions.

</details>

<details>

<summary>

Image Transformations

</summary>

- Changes made to <a href="https://developers.cloudflare.com/images/optimization/transformations/url/">Image Transformations</a> are not cloned when a new zone version is created.

</details>

<details>

<summary>

IP Access Rules

</summary>

- <a href="https://developers.cloudflare.com/waf/tools/ip-access-rules/">IP Access Rules</a> do not support Version Management.
- Only IP Access Rules in **Version Zero** take effect, regardless of the version deployed to an environment.
- To adjust IP Access Rules for the zone, configure them in **Version Zero**.

</details>

<details>

<summary>

Network Error Logging

</summary>

- <a href="https://developers.cloudflare.com/network-error-logging/">Network Error Logging</a> configurations are not cloned when a new version is created.

</details>

<details>

<summary>

Client-side security

</summary>

- <a href="https://developers.cloudflare.com/client-side-security/">Client-side security</a> (formerly known as Page Shield) is not available for versioning and is only configurable under your Global Configuration.

</details>

<details>

<summary>

Rules

</summary>

- Version Management does not currently support the following:
  - <a href="https://developers.cloudflare.com/rules/snippets/">Snippets</a>
  - <a href="https://developers.cloudflare.com/rules/compression-rules/">Compression Rules</a>

</details>

<details>

<summary>

Security Insights

</summary>

- <a href="https://developers.cloudflare.com/security/security-insights/">Security Insights</a> are not shown when Zone Versioning is enabled and the first version is deployed to production.

</details>

<details>

<summary>

Terraform

</summary>

- Version Management does not currently support <a href="https://developers.cloudflare.com/terraform/">Terraform</a>.
- Customers should either use Terraform or Version Management.

</details>

<details>

<summary>

WAF Attack Score

</summary>

- <a href="https://developers.cloudflare.com/waf/detections/attack-score/">WAF Attack Score</a> configurations are not cloned when a new zone version is created.

</details>

<details>

<summary>

Waiting Room

</summary>

- <a href="https://developers.cloudflare.com/waiting-room/">Waiting Room</a> users active on the site may be placed back in the queue.
- Waiting Room users in the queue may lose their place in line.
- Traffic may exceed limits.

</details>

<details>

<summary>

Wrangler

</summary>

- If a version has a Worker route, it might disappear when a Worker is deployed via <a href="https://developers.cloudflare.com/workers/wrangler/">Wrangler</a>.
- If two versions have the same custom domains, the Worker might randomly choose between them.

</details>

## Requirements

To use Version Management, the following must all be true:

- Your zone is on an Enterprise plan.
- Your zone is in an [active](https://developers.cloudflare.com/dns/zone-setups/reference/domain-status/) state.
- Your zone uses [WAF managed rules](https://developers.cloudflare.com/waf/managed-rules/).
- Your zone has migrated to use [custom rules](https://developers.cloudflare.com/waf/custom-rules/) instead of Firewall Rules (deprecated).
- Your account uses the [new WAF ↗︎](https://blog.cloudflare.com/new-cloudflare-waf/) (if not, contact your account team).
- Your user account must have a Super Administrator or Administrator [role](https://developers.cloudflare.com/fundamentals/manage-members/roles/). **Zone Versioning** roles cannot create new versions.
- Your user account must have an API Key provisioned (if not, [view your API Key](https://developers.cloudflare.com/fundamentals/api/get-started/keys/#view-your-global-api-key)).
- Your user account must have API Access enabled. Refer to [control API Access](https://developers.cloudflare.com/fundamentals/api/how-to/control-api-access/) for more information.
- You must use the dashboard to manage versioning.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/version-management/#page","headline":"Cloudflare Version Management","description":"Test, deploy, and roll back zone configuration changes safely.","url":"https://developers.cloudflare.com/version-management/","inLanguage":"en","image":"https://developers.cloudflare.com/version-management/og.png?v=f6fa5904d5a7a3a0","dateModified":"2026-08-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
