---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: View test results in Zero Trust analytics.
title: View test results
image: https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/og.png?v=ba5f0f538d9101bf
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# View test results

Use the results of a Digital Experience Monitoring (DEX) test to monitor availability and performance for a specific application. DEX stores test results for 7 days on all plans, according to the [log retention policy](https://developers.cloudflare.com/cloudflare-one/insights/logs/#log-retention).

## Prerequisites

- At least one [test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/) has been created under **DEX** > **Tests**.
- Admins must have at least the [Cloudflare Zero Trust Reporting role](https://developers.cloudflare.com/cloudflare-one/roles-permissions/#account-scoped-zero-trust-roles).

## View results for all devices

To view an overview of test results for all devices:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Insights** > **Digital experience**.
2. Select the **Tests** tab.
3. Select a test to view detailed results.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloudflare DEX Read** permission.

1. List your tests with their average availability and response times:

   ```sh
   cf zero-trust dex overview tests list
   ```

   To show a single test, add `--test-name "<TEST_NAME>"`. To show one type of test, add `--kind http` or `--kind traceroute`. Note the `id` of the test.
2. Get detailed results for an HTTP test over a time range:

   ```sh
   cf zero-trust dex test-results http get <TEST_ID> \
     --from <START_TIME> \
     --to <END_TIME> \
     --interval hour
   ```

   Replace `<START_TIME>` and `<END_TIME>` with ISO 8601 timestamps in UTC, for example `2026-01-01T00:00:00Z`. Test results are kept for 7 days.
3. Get response time percentiles (p50, p90, p95, p99) for the same time range:

   ```sh
   cf zero-trust dex test-results http percentiles get <TEST_ID> \
     --from <START_TIME> \
     --to <END_TIME>
   ```

   For a traceroute test, use `cf zero-trust dex test-results traceroute percentiles get` with the same options.

## View results for an individual device

To view analytics on a per-device level:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Team & Resources** > **Devices** > **Your devices**.
2. Select the device you want to view, and then select **View details**.
3. Select the **Tests** tab.
4. Select a test to view detailed results.

1) Find the device ID:

   ```sh
   cf zero-trust devices list --search "<DEVICE_NAME>"
   ```

2) Add `--device-id <DEVICE_ID>` to the commands in [View results for all devices](#view-results-for-all-devices). For example:

   ```sh
   cf zero-trust dex overview tests list --device-id <DEVICE_ID>
   ```

## Export DEX application test logs

You can use [Logpush](https://developers.cloudflare.com/cloudflare-one/insights/logs/logpush/) to export [DEX application test](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/dex_application_tests/) data to [a lakehouse on R2 via Basin Pipelines](https://developers.cloudflare.com/logs/logpush/logpush-job/enable-destinations/pipelines/), a third-party cloud storage bucket, or a Security Information and Event Management (SIEM) tool. This is useful if you need to retain test data beyond the [7-day log retention period](https://developers.cloudflare.com/cloudflare-one/insights/logs/#log-retention) or correlate DEX data with other log sources.

## Related resources

- [DEX HTTP test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/) - Send a `GET` request from enrolled devices to a web application and measure response times.
- [DEX Traceroute test](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/traceroute/) - Map the network route between a device and a server, showing each hop along the path.
- [DEX rules](https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/) - Define which users or groups a test applies to, using selectors such as user email, user group, operating system, or managed network.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/#page","headline":"View test results","description":"View test results in Zero Trust analytics.","url":"https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/og.png?v=ba5f0f538d9101bf","dateModified":"2026-12-04","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
