---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Advanced bot detection and mitigation features in the Bot Management add-on.
title: Enterprise Bot Management
image: https://developers.cloudflare.com/bots/plans/bm-subscription/og.png?v=25efe97c27ef65f8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/bots/llms.txt
> Use this file to discover all available pages before exploring further.

# Enterprise Bot Management

To learn more about features and functionality, select a plan.

[Free](https://developers.cloudflare.com/bots/plans/free/) [Pro](https://developers.cloudflare.com/bots/plans/pro/) [Business](https://developers.cloudflare.com/bots/plans/biz-and-ent/) [Bot Management for Enterprise](https://developers.cloudflare.com/bots/plans/bm-subscription/)

|  | |
| --- | --- |
| **Plan name** | Bot Management for Enterprise |
| **Availability** | Added to Enterprise plans by your account team |
| **Enablement** | Quick onboarding with help from our Solutions Engineering team |
| **Type of bots detected** | Simple and sophisticated bots, headless browsers, and domain-specific anomalies |
| **Actions** | Customer chooses from several options, including block and various challenges |
| **Analytics** | Dedicated Bot Analytics tool, available in **Security Analytics** |
| **Control** | Ability to restrict by path, IP address, and more. <br><br>Access to [bot score](https://developers.cloudflare.com/bots/concepts/bot-score/), [JA3/JA4 fingerprint](https://developers.cloudflare.com/bots/additional-configurations/ja3-ja4-fingerprint/), [bot tags](https://developers.cloudflare.com/bots/concepts/bot-tags/) fields, and [detection IDs](https://developers.cloudflare.com/bots/additional-configurations/detection-ids/). |
| **Additional features** | [Precursor](https://developers.cloudflare.com/cloudflare-challenges/precursor/), <br> [Turnstile Enterprise](https://developers.cloudflare.com/turnstile/), <br> [Block AI bots](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/), <br> [AI Labyrinth](https://developers.cloudflare.com/bots/additional-configurations/ai-labyrinth/), <br> [Instruct AI bot traffic with `robots.txt`](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/), <br> [Definitely and Likely automated bots](https://developers.cloudflare.com/bots/concepts/bot-score/#bot-groupings), <br> [Verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/), <br> [Static resource protection](https://developers.cloudflare.com/bots/additional-configurations/static-resources/), <br> [Optimize for WordPress](https://developers.cloudflare.com/bots/troubleshooting/wordpress-loopback-issue/), <br> [JavaScript Detections](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/) |

Note

Zones that have [Enterprise Bot Management](https://developers.cloudflare.com/bots/get-started/bot-management/) enabled will not see Bot Fight Mode or Super Bot Fight Mode under **Security** > **Bots**.

## Bot settings vs. custom rules

Bot Management customers have both bot settings (configured in **Security Settings**) and the ability to create custom rules using bot score fields. Start with the bot settings for baseline protection, then add custom rules only when you need additional control.

| Feature | Handled by bot settings | When to use custom rules instead |
| --- | --- | --- |
| Block or challenge definitely automated traffic | No | Path-specific rules, custom thresholds, or combining with other fields |
| Block or challenge likely automated traffic | No | Path-specific rules, custom thresholds, or combining with other fields |
| Allow or block verified bots | No | Granular control by verified bot category |
| Block AI crawlers | Yes | Target individual AI crawlers using detection IDs |
| Protect static resources | No | Exclude static resources from specific rules |
| Optimize for WordPress | No | No |
| Forward bot data to origin | No | Use [Transform Rules](https://developers.cloudflare.com/rules/transform/) or [Snippets](https://developers.cloudflare.com/rules/snippets/) |
| Detection ID targeting | No | Use `cf.bot_management.detection_ids` in [custom rules](https://developers.cloudflare.com/waf/custom-rules/) |
| JA3/JA4 fingerprint rules | No | Use `cf.bot_management.ja3_hash` or `cf.bot_management.ja4` in [custom rules](https://developers.cloudflare.com/waf/custom-rules/) |

For more details on when custom rules are needed, refer to [custom rules](https://developers.cloudflare.com/bots/additional-configurations/custom-rules/).

## How do I get started?

To get started, review our [setup guides](https://developers.cloudflare.com/bots/get-started/). If you have any questions, visit the [community ↗︎](https://community.cloudflare.com/) to engage with other Cloudflare users.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/bots/plans/bm-subscription/#page","headline":"Enterprise Bot Management","description":"Advanced bot detection and mitigation features in the Bot Management add-on.","url":"https://developers.cloudflare.com/bots/plans/bm-subscription/","inLanguage":"en","image":"https://developers.cloudflare.com/bots/plans/bm-subscription/og.png?v=25efe97c27ef65f8","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
