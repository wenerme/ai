---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference information for HTTP test in Zero Trust analytics.
title: HTTP test
image: https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/og.png?v=69335de72dd59564
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# HTTP test

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/teams-pricing/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>Traffic only mode</li></ul> | All plans |

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2023.3.381 |
| macOS | ✅ | 2023.3.381 |
| Linux | ✅ | 2023.3.398 |
| iOS | ❌ | |
| Android | ✅ | 1.0 |
| ChromeOS | ✅ | 1.0 |

</details>

An HTTP test sends a `GET` request from an end-user device to a specific web application. You can use the response metrics to troubleshoot connectivity issues. For example, you can check whether the application is inaccessible for all users in your organization, or only certain ones.

HTTP tests run periodically from devices that have the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/) installed and turned on. You can use them to verify that an internal application is reachable after a configuration change or to monitor a SaaS application for outages that affect your organization.

## Create a test

To set up an HTTP test for an application:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **Insights** > **Digital experience**.
2. Select the **Tests** tab.
3. Select **Add a Test**.
4. Fill in the following fields:
   - **Name**: Enter any name for the test.
   - **Target**: Enter the URL of the website or application that you want to test (for example, `https://jira.site.com`). Both public and private hostnames are supported. If testing a private hostname, ensure that the domain is on your [local domain fallback](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/local-domains/) list.
   - **Source device profiles**: (Optional) Select the [device profiles](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/) that you want to run the test on. If no profiles are selected, the test will run on all supported devices connected to your Zero Trust organization.
   - **Test type**: Select *HTTP Get*.
   - **Test frequency**: Specify how often the test will run. Input a minute value between 5 and 60.
5. Select **Add test**.
6. After the test is created and running, you can [view the results](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/) of your test.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloudflare DEX Write** permission.

1. Create the test with [`cf zero-trust dex tests create`](https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/#cf-zero-trust-dex-tests-create):

   ```sh
   cf zero-trust dex tests create \
     --name "Internal Jira" \
     --data-kind http \
     --data-method GET \
     --data-host https://jira.example.com \
     --interval 0h30m0s \
     --enabled true
   ```

   - `--data-host`: The URL of the website or application that you want to test. Both public and private hostnames are supported. If testing a private hostname, ensure that the domain is on your [local domain fallback](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/local-domains/) list.
   - `--interval`: How often the test runs, between `0h5m0s` and `1h0m0s`. Use the full `<hours>h<minutes>m<seconds>s` format. Shorter forms such as `30m` are rejected.
   - `--target-policies`: (Optional) Scope the test to one or more [DEX rules](https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/), for example `--target-policies '[{"id":"<RULE_ID>"}]'`. If you omit this option, the test runs on all supported devices connected to your Zero Trust organization.
2. Note the `test_id` in the output. After the test is created and running, you can [view the results](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/) of your test.

## Test results

An HTTP test measures the following data:

| Data | Description |
| --- | --- |
| Resource fetch time | Total time of all steps of the request, measured from [`startTime` to `responseEnd` ↗︎](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/Resource_timing). |
| Server response time | Round-trip time for the device to receive a response from the target. |
| DNS response time | Round-trip time for the DNS query to resolve. |
| HTTP status codes | [Status code ↗︎](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) returned by the target. |

Use these metrics together to identify where in the connection a problem occurs. For example, a high DNS response time with a normal server response time points to a DNS resolution issue rather than a problem with the target server.

## User-Agent header

Starting with [Cloudflare One Client version 2026.9.3927.0](https://developers.cloudflare.com/cloudflare-one/changelog/cloudflare-one-client/), DEX HTTP tests send a default `User-Agent` header. Its value depends on the operating system:

| System | `User-Agent` value |
| --- | --- |
| Windows | `cloudflare-dex/w-<CLIENT_VERSION>` |
| macOS | `cloudflare-dex/m-<CLIENT_VERSION>` |
| Linux | `cloudflare-dex/l-<CLIENT_VERSION>` |

`<CLIENT_VERSION>` is the version of the Cloudflare One Client on the device. To find DEX test requests in your application logs across client updates, match the `cloudflare-dex/` prefix instead of the full value.

Caution

Any HTTP client can send this `User-Agent`. Do not use it alone to grant access or skip security checks.

## Export DEX application test logs

You can use [Logpush](https://developers.cloudflare.com/cloudflare-one/insights/logs/logpush/) to export [DEX application test](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/dex_application_tests/) data to [a lakehouse on R2 via Basin Pipelines](https://developers.cloudflare.com/logs/logpush/logpush-job/enable-destinations/pipelines/), a third-party cloud storage bucket, or a Security Information and Event Management (SIEM) tool. This is useful if you need to retain test data beyond the [7-day log retention period](https://developers.cloudflare.com/cloudflare-one/insights/logs/#log-retention) or correlate DEX data with other log sources.

## Related resources

- [DEX rules](https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/) - Define which users or groups a test applies to, using selectors such as user email, user group, operating system, or managed network.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/#page","headline":"HTTP test","description":"Reference information for HTTP test in Zero Trust analytics.","url":"https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/http/og.png?v=69335de72dd59564","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Windows","MacOS","Linux","Android"]}
```
