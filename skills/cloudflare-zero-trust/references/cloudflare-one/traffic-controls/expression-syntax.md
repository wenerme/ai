---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn about the expression syntax used to build Gateway DNS, HTTP, Network, Egress, and Resolver policies.
title: Gateway policy expressions
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/og.png?v=0a17b6c121dcaf87
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Gateway policy expressions

Gateway policies use a wirefilter-based expression language to match traffic against selectors (criteria). This syntax is similar to, but distinct from, the [Rules language](https://developers.cloudflare.com/ruleset-engine/rules-language/) used by WAF, Rules, and other Cloudflare products. Refer to [Gateway versus Ruleset Engine](#gateway-versus-ruleset-engine) for details on the differences.

Important

The [Ruleset Engine documentation](https://developers.cloudflare.com/ruleset-engine/rules-language/) does not apply to Gateway policies. Gateway has its own set of selectors and fields specific to Zero Trust traffic filtering. For available selectors, refer to the documentation for each policy type:

- [DNS policy selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/#selectors)
- [HTTP policy selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#selectors)
- [Network policy selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/#selectors)
- [Egress policy selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/#selectors)
- [Resolver policy selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/#selectors)

## Expression syntax

Gateway expressions follow this pattern:

```txt
<field> <operator> <value>
```

For example:

```txt
host == "example.com"
ip.src == 192.0.2.1
identity.email == "user@company.com"
```

### Operators

Gateway supports the following operators:

| Operator | Name | Example |
| --- | --- | --- |
| `==` | Equals | `host == "example.com"` |
| `!=` | Does not equal | `host != "blocked.com"` |
| `in` | Value is in set | `net.dst.port in {80 443}` |
| `matches` | Matches regular expression | `host matches ".*\\.example\\.com"` |
| `>` | Greater than | `http.upload.file.size > 10` |
| `>=` | Greater than or equal to | `http.download.file.size >= 100` |
| `<` | Less than | `http.upload.file.size < 50` |
| `<=` | Less than or equal to | `http.download.file.size <= 200` |

### Logical operators

Combine multiple conditions using logical operators:

| Operator | Name | Example |
| --- | --- | --- |
| `and` | Logical AND | `host == "example.com" and identity.email == "admin@company.com"` |
| `or` | Logical OR | `net.dst.port == 80 or net.dst.port == 443` |
| `not` | Logical NOT | `not(identity.email == "guest@company.com")` |

## Array handling

Some Gateway fields return arrays (multiple values). Use the `any()` function to match if any element in the array meets the condition:

```txt
any(content_categories[*] in {17 85 102})
```

```txt
any(identity.groups[*].name in {"Engineering" "Security"})
```

```txt
any(domains[*] == "example.com")
```

The `[*]` notation indicates that the function should evaluate all elements in the array.

The current Destination IP selector, `ip.dst`, is a single IP address. The legacy HTTP selector, `http.conn.dst_ip`, is an array that always contains exactly one element: the destination IP address. Both forms remain supported:

| Selector | Expression |
| --- | --- |
| Current | `ip.dst in {198.51.100.0/24}` |
| Legacy HTTP | `any(http.conn.dst_ip[*] in {198.51.100.0/24})` |

When switching to `ip.dst`, replace the complete condition to remove the array syntax.

## List handling

You can reference [lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) in your expressions using the list UUID:

```txt
host in $<LIST_UUID>
```

```txt
any(domains[*] in $<LIST_UUID>)
```

To find a list's UUID, go to **Reusable components** > **Lists** in Zero Trust and select the list. The UUID appears in the browser URL. To find it with the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/), run [`cf zero-trust gateway lists list`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-lists-list) and use the `id` of the list.

## Profile references

Reference a [traffic profile](https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/) with `expand("<PROFILE_ID>")`:

```txt
expand("<PROFILE_ID>") and net.dst.port == 443
```

Use the reference in the profile's section: `traffic`, `identity`, or `device_posture`. The referenced profile remains linked to the policy. Updating the profile updates its conditions in every referencing policy.

Profiles contain selector conditions from one section. They do not contain actions, action settings, or schedules, and cannot reference other profiles.

## Selector names

Use the same selector name across policy types that support the condition. For example, use `ip.src` for Source IP in DNS, HTTP, and network policies, replacing `dns.src_ip`, `http.conn.src_ip`, and `net.src.ip`.

Use these shared names when creating or updating expressions. Existing expressions using legacy names remain supported, so you do not need to migrate existing policies.

<details>

<summary>

Selector names and legacy equivalents

</summary>

| Selector | Use this name | Legacy names |
| --- | --- | --- |
| Source IP | <code>ip.src</code> | <code>dns.src_ip</code>, <code>net.src.ip</code>, <code>http.conn.src_ip</code> |
| Source Internal IP | <code>ip.src_internal</code> | <code>dns.src_internal_ip</code>, <code>net.src.internal_src_ip</code>, <code>http.conn.internal_src_ip</code> |
| Destination IP | <code>ip.dst</code> | <code>net.dst.ip</code>, <code>http.conn.dst_ip</code> |
| Source Country | <code>ip.src.country</code> | <code>dns.src.geo.country</code>, <code>net.src.geo.country</code>, <code>http.src_ip.geo.country</code> |
| Source Continent | <code>ip.src.continent</code> | <code>dns.src.geo.continent</code>, <code>net.src.geo.continent</code>, <code>http.src_ip.geo.continent</code> |
| Destination Country | <code>ip.dst.country</code> | <code>net.dst.geo.country</code>, <code>http.dst_ip.geo.country</code> |
| Destination Continent | <code>ip.dst.continent</code> | <code>net.dst.geo.continent</code>, <code>http.dst_ip.geo.continent</code> |
| Virtual Network | <code>vnet.id</code> | <code>net.vnet_id</code>, <code>http.conn.vnet_id</code> |
| Traffic Source | <code>onramp.type</code> | <code>net.onramp.type</code> |
| Traffic Destination | <code>offramp.type</code> | <code>net.offramp.type</code> |
| Browser Isolation | <code>is_isolated</code> | <code>net.is_isolated</code> |
| Host | <code>host</code> | <code>dns.fqdn</code>, <code>http.conn.hostname</code>, <code>http.request.host</code>, <code>net.fqdn.host</code> |
| Domain | <code>domains</code> | <code>dns.domains</code>, <code>http.conn.domains</code>, <code>http.request.domains</code>, <code>net.fqdn.domains</code> |
| Content Categories | <code>content_categories</code> | <code>dns.content_category</code>, <code>http.conn.content_category</code>, <code>http.request.uri.content_category</code>, <code>net.fqdn.content_category</code> |
| Security Categories | <code>security_categories</code> | <code>dns.security_category</code>, <code>http.conn.security_category</code>, <code>http.request.uri.security_category</code>, <code>net.fqdn.security_category</code> |

</details>

Selectors specific to a policy type keep their names, such as `http.request.method` and `dns.query_rtype`. DNS resolved IP and geolocation fields (`dns.resolved_ips`, `dns.dst.geo.country`, and `dns.dst.geo.continent`) and network SNI fields (`net.sni.host` and `net.sni.domains`) also keep their names and meanings. Check each policy type's selector reference for availability and restrictions.

## Example expressions

### Block a domain in a DNS policy

```txt
host == "example.com"
```

### Block multiple content categories in an HTTP policy

```txt
any(content_categories[*] in {17 85 102})
```

### Allow traffic from a specific user group

```txt
any(identity.groups[*].name in {"Engineering"})
```

### Block traffic to a destination IP range in a Network policy

```txt
ip.dst in {10.0.0.0/8}
```

### Combine identity and traffic conditions

```txt
host == "internal.example.com" and identity.email matches ".*@company.com"
```

### Target devices by operating system

Use [device attribute selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/) without creating a posture check:

```txt
device.os.type == "windows" and device.os.windows.version >= "10.0.26100"
```

When using the API or Terraform, put this expression in `identity`. Keep traffic conditions in `traffic` and posture checks in `device_posture`.

## Gateway versus Ruleset Engine

Gateway and the [Ruleset Engine](https://developers.cloudflare.com/ruleset-engine/rules-language/) both use `ip.src` for the source IP address. The following table compares their fields and features:

|  | Ruleset Engine | Gateway |
| --- | --- | --- |
| **Products** | WAF, Transform Rules, Cache Rules, Configuration Rules | DNS, HTTP, Network, Egress, Resolver policies |
| **Field examples** | `http.request.uri.path`, `cf.bot_management.score`, `ip.src` | `host`, `ip.src`, `identity.email` |
| **Identity fields** | Not available | Available (for example, `identity.email`, `identity.groups`) |
| **DNS fields** | Not available | Available (for example, `dns.query_rtype`, `dns.resolved_ips`) |
| **Documentation** | [Rules language](https://developers.cloudflare.com/ruleset-engine/rules-language/) | [Traffic policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) |

Note

Do not reference the [Ruleset Engine fields reference](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/) when building Gateway policies. Gateway has its own field set documented on each policy type page.

## Related resources

- [DNS policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/)
- [HTTP policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/)
- [Network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/)
- [Identity-based policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/)
- [Lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/#page","headline":"Gateway policy expressions","description":"Learn about the expression syntax used to build Gateway DNS, HTTP, Network, Egress, and Resolver policies.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/og.png?v=0a17b6c121dcaf87","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
