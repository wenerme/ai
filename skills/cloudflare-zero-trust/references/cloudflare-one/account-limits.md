---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference information for Account limits in Cloudflare One.
title: Account limits
image: https://developers.cloudflare.com/cloudflare-one/account-limits/og.png?v=4b7cfe0f2c26aa59
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Account limits

This page lists the default account limits for rules, applications, fields, and other features. These limits may be increased on Enterprise accounts. To request a limit increase, contact your account team.

## Access

| Feature | Limit |
| --- | --- |
| Applications | 500 |
| Audit Logpush jobs | 5 |
| Email addresses per rule | 1,000 |
| Rule groups | 300 |
| Rules per rule group | 1,000 |
| IP addresses per rule | 1,000 |
| mTLS root certificates | 50 |
| Service tokens | 1,000 |
| Identity providers | 50 |
| Reusable policies | 500 |
| Rules per application | 1,000 |
| Domains per application | 50 |
| Infrastructure targets | 5,000 |
| MCP portals | 50 |
| MCP servers per portal | 120 |
| Custom domains per MCP portal | 5 |
| MCP portal session inactivity timeout | 24 hours |
| Upstream MCP tool call timeout | 60 seconds (not configurable) |

The infrastructure targets limit counts IP and hostname targets together.

## Application Library

| Feature | Zero Trust Free | Zero Trust Pay-as-you-go | Zero Trust Enterprise |
| --- | --- | --- | --- |
| [Custom applications per account](https://developers.cloudflare.com/cloudflare-one/team-and-resources/app-library/custom-applications/) | 50 | 50 | 100 |

## Gateway

| Feature | Limit |
| --- | --- |
| DNS policies per account | 500 |
| Network policies per account | 500 |
| HTTP policies per account | 500 |
| Egress policies per account | 500 |
| Resolver policies per account | 500 |
| DNS locations | 250 |
| Source IP CIDRs per DNS location | 1,500 |
| Concurrent streams for HTTP/2 connections | 256 |
| PAC files (Standard users) | 50 |
| PAC files (Enterprise users) | 1,000 |
| Proxy endpoints (Standard users) | 50 |
| Proxy endpoints (Enterprise users) | 500 |
| Source IP CIDRs per proxy endpoint | 2,000 |
| Lists | 100 |
| Entries per list (Standard users) | 1,000 |
| Entries per list (Enterprise users) | 5,000 |
| List API requests per minute | 600 |
| DNS Logpush jobs | 5 |
| HTTP Logpush jobs | 5 |

HTTP policies using [Forward](https://developers.cloudflare.com/cloudflare-one/traffic-controls/integrate-workers/forward-traffic/) (beta) count toward the HTTP policy limit. Invoked Workers are subject to [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), including memory, CPU, subrequest, and background execution limits.

For [traffic profiles](https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/), each expression can contain up to 4,096 bytes. The dashboard allows creation of up to 50 profiles. API account quotas can differ.

## Data Loss Prevention (DLP)

| Feature | Limit |
| --- | --- |
| Custom entries | 25 |
| Exact Data Match cells per spreadsheet | 100,000 |
| Custom Wordlist keywords per spreadsheet | 200 |
| Custom Wordlist keywords per account | 1,000 |
| Dataset cells per account | 1,000,000 |

## Cloudflare Tunnel

| Feature | Limit |
| --- | --- |
| `cloudflared` tunnels per account | 1,000 |
| Routes (CIDR routes + Hostname routes) per account | 50,000 (shared with Cloudflare Mesh) |
| Published applications per tunnel | Limited by 1 MB configuration size |
| Active `cloudflared` replicas per tunnel | 25 |
| Virtual networks per account | 1,000 |

To run more than 1,000 tunnels in a single account, refer to [Tunnels for Platforms](https://developers.cloudflare.com/tunnel/features/tunnels-for-platforms/).

Published applications (public hostnames) do not count toward the routes limit. For details, refer to [Published application limits](https://developers.cloudflare.com/tunnel/concepts/routing/#published-application-limits).

## Cloudflare Mesh

| Feature | Limit |
| --- | --- |
| Mesh nodes per account | 50 |
| Routes (CIDR routes + Hostname routes) per account | 50,000 (shared with Cloudflare Tunnel) |

## Digital Experience Monitoring (DEX)

| Feature | Limit |
| --- | --- |
| DEX Tests per account | Zero Trust Free: 10 <br> Zero Trust Standard: 30 <br> Zero Trust Enterprise: 50 <br> |
| Remote captures per day | Zero Trust Free: 100 <br> Zero Trust Standard: 200 <br> Zero Trust Enterprise: 800 <br> |

## Certificates

| Feature | Limit |
| --- | --- |
| Active certificates | 10 |
| Certificates generated per day | 3 |
| Custom certificates | 5 |

## Maximum number of characters

| Feature | Character limit |
| --- | --- |
| Application name | 350 |
| Group name | 350 |
| mTLS certificates name | 350 |
| Service token name | 350 |
| IdP name | 350 |
| Target name | 255 |
| Application URL | 63 |
| Team domain | 63 |
| MCP portal name | 350 |
| MCP server name | 350 |
| MCP server description | 512 |
| MCP tool alias | 40 |
| MCP portal/server ID | 32 |
| Gateway API policy expression | 140,000 |

## Cloudflare One Client

| Feature | Limit |
| --- | --- |
| Characters per device profile expression | 10,000 |
| Combined Split Tunnel and Local Domain Fallback entries per device profile | 1,000 |
| Device IP profiles per account | 30 |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/account-limits/#page","headline":"Account limits","description":"Reference information for Account limits in Cloudflare One.","url":"https://developers.cloudflare.com/cloudflare-one/account-limits/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/account-limits/og.png?v=4b7cfe0f2c26aa59","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
