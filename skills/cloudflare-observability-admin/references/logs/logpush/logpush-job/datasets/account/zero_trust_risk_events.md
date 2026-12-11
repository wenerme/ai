---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: The descriptions below detail the fields available for zero_trust_risk_events.
title: Zero Trust Risk Events
image: https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/zero_trust_risk_events/og.png?v=6cb9b3369c95ef5c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/logs/llms.txt
> Use this file to discover all available pages before exploring further.

# Zero Trust Risk Events

The descriptions below detail the fields available for `zero_trust_risk_events`.

## BehaviorID

Type: `string`

The ID of the risk behavior that produced the event.

## EventDetails

Type: `string`

Additional information about the risk event (JSON string).

## RiskLevel

Type: `int`

The risk level that Cloudflare recorded for the user at the time of the event.

## Timestamp

Type: `int or string`

The date and time the event was logged.

## UserEmail

Type: `string`

The email address of the user.

## UserID

Type: `string`

The ID of the user, in UUID format.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/zero_trust_risk_events/#page","headline":"Zero Trust Risk Events","description":"The descriptions below detail the fields available for zero_trust_risk_events.","url":"https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/zero_trust_risk_events/","inLanguage":"en","image":"https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/zero_trust_risk_events/og.png?v=6cb9b3369c95ef5c","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
