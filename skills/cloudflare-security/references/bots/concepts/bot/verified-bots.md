---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Bots and agents confirmed by Cloudflare as legitimate, such as search engine crawlers and user-driven agents.
title: Verified bots
image: https://developers.cloudflare.com/bots/concepts/bot/verified-bots/og.png?v=afbcc2c06cbb5bd0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/bots/llms.txt
> Use this file to discover all available pages before exploring further.

# Verified bots

A Verified bot is a bot or agent that Cloudflare has confirmed is **transparent about who it is and what it does**: it represents itself honestly and does not abuse the access that honesty earns. Examples include search engine crawlers, monitoring services, and user-driven agents.

Being Verified means a bot or agent meets two bars:

1. **Honest self-identification** — it declares who it is deterministically, through a cryptographic [Web Bot Auth](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/) signature, a published IP list with a stable user-agent, or reverse DNS.
2. **Non-abusive behavior** — it obeys `robots.txt` and crawl directives, maintains reasonable request rates, and has not been observed evading website owner preferences or attacking sites.

Signed agents are now Verified

As of July 1, 2026, the distinction between a Verified bot and a signed agent is expressed by a new metadata field tracked in [BotBase](https://developers.cloudflare.com/bots/botbase/): Direct versus Intermediary access, which tracks who can operate the bot.

## Classification

Note

These updated classifications reflect the new taxonomy of bots used in [BotBase](https://developers.cloudflare.com/bots/botbase/). They are not individual fields in WAF custom rules, but have backwards-compatible categories from the original taxonomy of Verified bots (see [Legacy categories](#legacy-categories) below).

Cloudflare classifies each tracked bot by its behavior — what the bot may do on your site. A single bot can have one or more of the following behaviors:

| Behavior | Description |
| --- | --- |
| Search | Crawling to build search indexes or RAG databases. |
| Agent | User-directed agents visiting a page on behalf of a human. |
| Training | Crawling to train or fine-tune models. |
| Transact | Checkout or other transaction actions on behalf of users. |
| Data Collection | Price scraping, competitive intelligence gathering, and third-party analytics. |
| Security Testing | Vulnerability scanning and penetration testing. |
| SEO | SEO crawling, site auditing, and accessibility checks. |
| Ads Verification | Ad placement verification and ad fraud detection. |
| Social / Link Preview | Link previews for social platforms and messaging apps. |
| Feed Fetching | RSS readers, podcast aggregators, and news feed bots. |
| Monitoring & Operations | Uptime monitoring, webhooks, and health checks. |
| Other | Behavior that fits none of the other categories. |

Search, Agent, and Training are also available as managed presets you can act on across all plans. For more information, refer to [AI bots](https://developers.cloudflare.com/bots/concepts/bot/#ai-bots).

Cloudflare also labels every Verified bot or agent by how it is operated.

| Label | Description |
| --- | --- |
| **Direct** | Operated by a single, narrow operator — usually on the operator's own infrastructure. Only that operator can send requests that present as this bot. |
| **Intermediary** | An agentic service that a wide range of end users can operate. The operator runs the software, but each action is initiated by a different end user. |

Because an **intermediary** acts on behalf of many different end users, the operator and the end user are not the same party. This introduces **transitive trust**: you may trust the intermediary operator, but not necessarily every end user driving it. Cloudflare is experimenting with forwarding information about the end user (using the `Forwarded` header defined in [RFC 7239 ↗︎](https://www.rfc-editor.org/info/rfc7239)) so that website owners can apply their preferences to the party ultimately responsible for a request.

## Becoming a Verified bot

You can request for your bot or agent to be added to Cloudflare's bots and agents directory by filling out the [BotBase submission form ↗︎](https://dash.cloudflare.com/?to=/:account/application-security/botbase/form) in the Cloudflare dashboard.

Once Cloudflare approves a Verified bot, it should appear in [BotBase](https://developers.cloudflare.com/bots/botbase/), shared through [Cloudflare Radar's bots and agents directory ↗︎](https://radar.cloudflare.com/verified-bots).

### Eligibility

The operator of a bot must be an organization or business, not an individual who runs the bot for their own use.

The submission must come from the operator or someone it has authorized.

### Bot documentation

Your submission must link to a working public page that describes what your bot does. The page must not require a login or password.

The documentation must be consistent with your privacy policy, terms, and product pages, and with the categories in your submission.

### Track your submission

After submitting, track your application's progress in the Cloudflare dashboard under [BotBase > Submission history ↗︎](https://dash.cloudflare.com/?to=/:account/application-security/botbase/history).

| Status | Meaning |
| --- | --- |
| Waiting for review | Your submission is queued for review. |
| Under review | Your submission is being reviewed. You cannot edit it until the review is complete. |
| Changes requested | Your submission needs changes. Open the submission in the dashboard to see what to change, edit it, and save it to return it for review. |
| Approved | Your bot was approved and will appear in BotBase and Radar's bots and agents directory. |
| Rejected | Your submission was declined. Open the submission in the dashboard to see the reason. |
| Cancelled | The submission was withdrawn. |

The bot must be Verified using one of the following validation methods:

- [Web Bot Auth](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/)
- [IP list validation](https://developers.cloudflare.com/bots/reference/bot-verification/ip-validation/)
- [Reverse DNS validation](https://developers.cloudflare.com/bots/reference/bot-verification/reverse-dns-validation/)

### Update an existing verified bot

To change a bot that is already verified, such as its verification method, IP list, key directory, user agents, or categories, edit the bot instead of creating a new submission. Cloudflare declines a new submission for an already verified bot as a duplicate.

Only the user who owns the bot, in the account that owns it, can edit the bot. Other users on the same account do not see the bot under **My bots**.

1. In the Cloudflare dashboard, go to the **BotBase** page. [Go to **BotBase** ↗](https://dash.cloudflare.com/?to=/:account/application-security/botbase/directory)
2. On the **Bots directory** tab, filter the list to *My bots*.
3. In the row for your bot, open the actions menu and select **Edit bot**.

If your bot is not listed under **My bots**, for example because it was verified before BotBase existed, contact [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/) to have it assigned to your account.

### Breach of policy

If any of the requirements to validate are breached, a service will be removed from the global allowlist.

The following are examples of breaches of policy:

- Adding a set of IPs that are not solely used by Verified service.
- The service IPs are breached by an attacker.
- The service has vulnerabilities that have not been patched.
- A block of IPs not briefed on onboarding is added to the list.
- The disclosed purpose of the service does not reflect on the traffic.
- An AI Crawler that does not respect the crawl-delay directive in robots.txt.

Cloudflare may revoke Verified status for all bots and agents owned or operated by an organization if that organization commits repeated policy violations, such as failing to consistently identify its agents, or complies with the policy for one bot or agent while violating it with another.

## Legacy categories

Note

The original categories of Verified bots continue to be usable in WAF custom rules and currently continue to work as before, even as Cloudflare continues launching new capabilities based on the updated taxonomy.

<details>

<summary>Academic research</summary>



**String value**: <code>Academic Research</code>

**Definition**: Gathers data for scholarly research or academic purposes.

**Example**: Library of Congress, TurnItInBot, Bibliothèque nationale de France

</details>

<details>

<summary>Accessibility</summary>



**String value**: <code>Accessibility</code>

**Definition**: Scans websites to identify their accessibility.

**Example**: Accessible Web Bot

</details>

<details>

<summary>Advertising or marketing</summary>



**String value**: <code>Advertising &amp; Marketing</code>

**Definition**: Automates marketing tasks including, but not limited to, ad placement and performance tracking.

**Example**: Google Adsbot

</details>

<details>

<summary>Aggregators</summary>



**String value**: <code>Aggregator</code>

**Definition**: Collects content from various online sources and consolidates it in one place.

**Example**: Pinterest, Indeed Jobsbot

</details>

<details>

<summary>AI Assistant</summary>



**String value**: <code>AI Assistant</code>

**Definition**: Automated AI bot driven by user action.

**Example**: Perplexity-User, DuckAssistBot

</details>

<details>

<summary>AI Crawler</summary>



**String value**: <code>AI Crawler</code>

**Definition**: Crawls websites for content that is used for training AI models.

**Example**: Google Bard, ChatGPT bot

</details>

<details>

<summary>AI Search</summary>



**String value**: <code>AI Search</code>

**Definition**: Powers AI-driven search experiences.

**Example**: OAI-SearchBot

Note

Under the taxonomy introduced on July 1, 2026, there is no longer a meaningful distinction between "AI Search" and traditional search — both are treated as **Search** behavior. The <code>AI Search</code> category value is retained for backward compatibility with existing rules, but new search crawlers are classified under **Search**. Refer to <a href="https://developers.cloudflare.com/bots/concepts/bot/#ai-bots">AI bots</a>.

</details>

<details>

<summary>Archiver</summary>



**String value**: <code>Archiver</code>

**Definition**: Saves snapshots of websites to preserve digital content for historical records.

**Example**: Internet Archive, CommonCrawl

</details>

<details>

<summary>Feed fetcher</summary>



**String value**: <code>Feed Fetcher</code>

**Definition**: Retrieves updates from feeds to power readers or other applications.

**Example**: RSS or Podcast feed updaters

</details>

<details>

<summary>Monitoring or analytics</summary>



**String value**: <code>Monitoring &amp; Analytics</code>

**Definition**: Tracks a website's uptime, performance, and user traffic to gather key monitoring metrics.

**Example**: Uptime Monitors

</details>

<details>

<summary>Page preview</summary>



**String value**: <code>Page Preview</code>

**Definition**: Generates previews for links shared on social media or in messaging apps.

**Example**: Facebook, Slack, Twitter, or Discord Link Preview tools

</details>

<details>

<summary>Search engine crawler</summary>



**String value**: <code>Search Engine Crawler</code>

**Definition**: A bot that discovers and indexes web pages for search results.

**Example**: Googlebot, Bingbot, Yandexbot, Baidubot

</details>

<details>

<summary>Search engine optimization</summary>



**String value**: <code>Search Engine Optimization</code>

**Definition**: Analyzes websites to improve their standing in search engine results pages.

**Example**: Google Lighthouse, GT Metrix, Pingdom, AddThis

</details>

<details>

<summary>Security</summary>



**String value**: <code>Security</code>

**Definition**: Scans websites to detect security vulnerabilities and potential threats.

**Example**: Vulnerability Scanners, SSL Domain Control Validation (DCV) Check Tools

</details>

<details>

<summary>Social media marketing</summary>



**String value**: <code>Social Media Marketing</code>

**Definition**: Manages and automates activities on social platforms.

**Example**: Brandwatch

</details>

<details>

<summary>Webhooks</summary>



**String value**: <code>Webhooks</code>

**Definition**: An automated messenger that sends data from one application to another for specific events.

**Example**: Payment processors, WordPress Integration tools

</details>

<details>

<summary>Other</summary>



**String value**: <code>Other</code>

**Definition**: A dedicated category for bots that do not fit into the other classifications.

</details>

Cloudflare reserves the right to re-assign Verified bot categories if the bot's public documentation and observed behavior differ from the category listed in the bot submission form.

## Availability

Historically, Verified bots have been excluded in default bot configurations across all plans. Now, all customers have the option to configure [AI Crawler and Agent access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) to define their block vs. allow expectations.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/bots/concepts/bot/verified-bots/#page","headline":"Verified bots","description":"Bots and agents confirmed by Cloudflare as legitimate, such as search engine crawlers and user-driven agents.","url":"https://developers.cloudflare.com/bots/concepts/bot/verified-bots/","inLanguage":"en","image":"https://developers.cloudflare.com/bots/concepts/bot/verified-bots/og.png?v=afbcc2c06cbb5bd0","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
