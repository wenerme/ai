---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run your own C programs across Cloudflare's network to inspect UDP packets and mitigate DDoS attacks against custom and standard UDP protocols.
title: Programmable Flow Protection
image: https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/og.png?v=e687811cd6054974
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ddos-protection/llms.txt
> Use this file to discover all available pages before exploring further.

# Programmable Flow Protection

Programmable Flow Protection lets you write a program in C that decides whether Cloudflare passes or drops each UDP packet sent to your network. Cloudflare runs the program on every server in its global network, so you can mitigate DDoS attacks against UDP protocols that generic DDoS protection does not understand, such as gaming, VoIP, telecom, streaming, and financial protocols.

Programmable Flow Protection is an add-on for [Magic Transit](https://developers.cloudflare.com/magic-transit/), with [BYOIP](https://developers.cloudflare.com/byoip/) or Cloudflare-leased IP addresses. To purchase it, contact your account team.

## What you can do

Your program receives each packet, starting at the IP header, and returns a verdict. A program can:

- Parse and validate your application protocol, and drop packets that do not conform.
- Keep state per source IP or per flow, for example to rate limit clients.
- Challenge unknown clients and only pass traffic from verified source IPs.
- Read per-IP values, such as allowlists or policies, that you update through the API.
- Tag packets with a custom value that appears in Network Analytics.

## How it works

Programmable Flow Protection runs on `flowtrackd`, Cloudflare's stateful mitigation platform, as part of the [Advanced DDoS Protection systems](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/overview/). For each UDP packet sent to a protected prefix, the Cloudflare server that receives the packet does the following:

```
flowchart TD
    B[1. Allowlist]
    B -- allowlisted --> P([Pass])
    B --> C[2. Rule expression]
    C -- no match --> P
    C --> D[3. Blocklist]
    D -- blocklisted --> X([Drop])
    D --> E[4. Run program]
    E -- verdict --> V([Pass or drop])

```

1. If the source IP is in the Advanced DDoS Protection [allowlist](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/concepts/#allowlist), Cloudflare passes the packet.
2. Cloudflare selects the rule with the most specific scope for the data center. If the packet does not match the rule expression, Cloudflare passes the packet without running a program.
3. If the program has blocklisted the source IP, Cloudflare drops the packet without running the program.
4. Otherwise, Cloudflare runs the program, and applies its verdict: pass or drop.

In monitoring mode, Cloudflare passes every packet, including in steps 3 and 4, and records the verdict in Network Analytics.

You manage two kinds of resources:

- A **program** is the C source code that you upload. Cloudflare compiles it to an [eBPF ↗︎](https://docs.kernel.org/bpf/) object and verifies that it is safe to run before it accepts it.
- A **rule** runs a program for a scope (global, region, or data center), in a mode (enabled, monitoring, or disabled), on the packets that match an expression.

For details, refer to [Concepts](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/).

## Requirements

- A Magic Transit account with the Programmable Flow Protection add-on.
- [Advanced DDoS Protection enabled](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/overview/#enablement), with the [prefixes](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/overview/#prefixes) you want to protect added to it.

Some program features, such as state tables, challenges, and parameter maps, are enabled per account. To learn which features a program needs, refer to [Features that require enablement](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/concepts/#features-that-require-enablement).

## Tools

The [`cloudflare/pfp-tools` ↗︎](https://github.com/cloudflare/pfp-tools) repository on GitHub contains:

- `pfp-headers`: the C headers that every program includes.
- `pfp-verifier`: the verifier that Cloudflare runs on every uploaded program, which you can run locally.
- `examples`: complete example programs, with a build that uses the same compiler flags as Cloudflare.

## Next steps

### [Get started](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/get-started/)

Write, verify, upload, and deploy your first program.

### [Examples](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/examples/)

Complete programs for header validation, rate limiting, challenges, and more.

### [Helper functions](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/reference/helper-functions/)

Every function a program can call, with arguments and return values.

### [API](https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/api/programmable-flow-protection/)

Manage programs, rules, and parameter maps with the Cloudflare API.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/#page","headline":"Programmable Flow Protection","description":"Run your own C programs across Cloudflare's network to inspect UDP packets and mitigate DDoS attacks against custom and standard UDP protocols.","url":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/","inLanguage":"en","image":"https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/programmable-flow-protection/og.png?v=e687811cd6054974","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["UDP"]}
```
