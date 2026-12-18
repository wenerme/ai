---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Diagnose issues with the Workers Metrics tab, customize it with your own panels, and review request data for a zone with Workers analytics.
title: Metrics and analytics
image: https://developers.cloudflare.com/workers/observability/metrics-and-analytics/og.png?v=6188b7fba9d96e7a
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Metrics and analytics

There are two graphical sources of information about your Workers traffic at a given time: Workers metrics and zone-based Workers analytics.

Workers metrics can help you diagnose issues and understand your Workers' workloads by showing the performance and usage of your Workers.

Zone analytics show how much traffic all Workers assigned to a zone are handling.

## Workers metrics

Workers metrics aggregate request data for an individual Worker (if your Worker is running across multiple domains, and on `*.workers.dev`, metrics will aggregate requests across them). To view your Worker's metrics:

1. In the Cloudflare dashboard, go to the **Workers & Pages** page. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Select your Worker.
3. Go to **Metrics**.

The **Metrics** tab is a dashboard of panels grouped into sections. You can [filter the panels](#filter-metrics) and [customize the layout](#customize-the-metrics-tab). Panels query the [SQL API](https://developers.cloudflare.com/analytics/sql-api/).

Use the time range picker to choose a period. Use the version picker to show specific versions of your Worker. Deployment markers on time series panels show when each version was deployed. To hide them, turn off **Show deployment markers** in **Chart settings**.

[Previews](https://developers.cloudflare.com/workers/previews/) have their own **Metrics** tab, with a fixed set of charts for that Preview.

### Key metrics

The **Key metrics** section shows headline numbers for the selected time range, each compared with the previous period of the same length:

- **Invocations**: All invocations of your Worker. Requests blocked by [WAF ↗︎](https://www.cloudflare.com/waf/) or other security features do not count.
- **Error rate**: The share of invocations that failed, not counting client disconnects.
- **Request duration P99**: The 99th percentile of the time from the first byte of the request until the response finishes.
- **CPU time P99**: The 99th percentile of the CPU time each invocation used.
- **Wall time P99**: The 99th percentile of the elapsed time each invocation took, including time spent waiting on I/O.
- **Startup time P99**: The 99th percentile of the CPU time spent evaluating your Worker's script when a new isolate starts.

Request traffic data may display a drop off near the last few minutes displayed in the graph for time ranges less than six hours. This does not reflect a drop in traffic, but a slight delay in aggregation and metrics delivery.

### Traffic

The **Traffic** section includes the following panels:

- **Invocations by type** splits invocations by what triggered them, such as HTTP, JS RPC, `connect()`, Queues, Durable Object alarms, Cron Triggers, Tail Workers, and email.
- **Invocations by version** shows invocations per Worker version, so a [gradual deployment](https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/) shows each version's share.
- **Responses by status code** shows the HTTP status codes your Worker returned.

### Cache

If your Worker has [cache](https://developers.cloudflare.com/workers/cache/) turned on, the **Cache** section shows requests to the cache in front of your Worker, grouped by cache status. It also shows the share of those requests served from cache.

### Errors

The **Errors** section includes the following panels:

- **Error rate** shows two rates: failed invocations excluding client disconnects, and invocations that returned an HTTP `5xx` status.
- **Errors by outcome** shows invocations that did not succeed, including client disconnects, by [invocation status](#invocation-statuses).
- **Errors by version** shows invocations that did not succeed, including client disconnects, per Worker version.
- **Top errors** lists the most common error messages from [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/). To populate this panel, turn on Workers Logs for your Worker.

### Latency

The **CPU time** and **Wall time** panels show the P50, P90, and P99 values. For more information, refer to [Interpreting quantiles ↗︎](https://www.statisticshowto.com/quantile-definition-find-easy-steps/).

Wall time represents the elapsed time in milliseconds between the start of a Worker invocation, and when the Workers runtime determines that no more JavaScript needs to run. Specifically, the **Wall time** panel measures the wall time that the JavaScript context remained open — including time spent waiting on I/O, and time spent executing in your Worker's [`waitUntil()`](https://developers.cloudflare.com/workers/runtime-apis/context/#waituntil) handler. Wall time is not the same as the time it takes your Worker to send the final byte of a response back to the client - wall time can be higher, if tasks within `waitUntil()` are still running after the response has been sent, or it can be lower. For example, when returning a response with a large body, the Workers runtime can, in some cases, determine that no more JavaScript needs to run, and closes the JavaScript context before all the bytes have passed through and been sent.

In some cases, higher CPU time quantiles may appear to exceed [CPU time limits](https://developers.cloudflare.com/workers/platform/limits/#cpu-time) without generating invocation errors because of a mechanism in the Workers runtime that allows rollover CPU time for requests below the CPU limit.

A **Request duration** panel is also available when you [add a panel](#customize-the-metrics-tab).

### Runtime

The **Runtime** section includes the following panels:

- **Startup time** shows the CPU time spent evaluating your Worker's script when a new isolate starts. Only invocations that started an isolate count.
- **Cold starts** counts invocations that started a new isolate. Cold starts usually rise after a deployment.
- **Garbage collection time** shows how long V8 spent collecting garbage. It shows percentiles over invocations that ran a collection, and the share of all CPU time. Garbage collection time is part of CPU time.
- **Memory usage** shows V8 isolate memory at the end of each invocation, as percentiles.
- **Full garbage collections** counts full (mark-compact) garbage collections. A rising count is a sign of memory pressure.

Workers run in V8 [isolates](https://developers.cloudflare.com/workers/reference/how-workers-works/#isolates), each with a [128 MB memory limit](https://developers.cloudflare.com/workers/platform/limits/#memory). A single isolate can handle many concurrent requests and shares memory across them. The **Memory usage** panel reflects how much of this shared memory is in use.

If you see memory usage trending upward over time, this may indicate a memory leak. Use [memory profiling with DevTools](https://developers.cloudflare.com/workers/observability/dev-tools/memory-usage/) locally to take heap snapshots and identify specific objects causing high memory consumption.

### Subrequests

Subrequests are requests triggered by calling `fetch()` from within a Worker. The **Subrequests by host** panel shows the hosts your Worker sends subrequests to. The **Subrequest time to response P99** panel shows the 99th percentile time to response for each host.

### Locations

The **Requests by location** panel shows the Cloudflare data centers that ran your Worker, sized by invocations.

The **Location health** panel shows invocations, error rate, and CPU time P99 for each data center. Errors in this table include both exceptions and HTTP `5xx` responses. Values well above the other locations are highlighted.

To review traffic from one data center, [filter](#filter-metrics) on `coloCode`.

### Filter metrics

To narrow the invocation, subrequest, and cache panels to part of your traffic:

1. On the **Metrics** tab, select **Add filter**.
2. Choose a field, such as `coloCode`, `status`, or `httpResponseStatus`.
3. Choose an operator and a value, then select **Apply**.

Panels that read Workers Logs ignore these filters. Subrequest and cache panels show **Not filtered by** with the field name when you filter on a field they do not have, such as `status`.

### Customize the Metrics tab

To change the layout:

1. On the **Metrics** tab, select **Edit**.
2. Move, resize, or remove panels, and move or remove sections.
3. To add a panel, select **Add panel**. Choose a ready-made panel, or select **Build panel** to build a chart or write a SQL query against any [SQL API dataset](https://developers.cloudflare.com/analytics/sql-api/datasets/), such as Workers Logs or your own [Workers Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/) data.
4. To keep the layout as a saved dashboard, select **Save**.

Saved dashboards belong to your account, so you can open them on any Worker. To open a saved dashboard by default on every Worker, select the menu next to the **Dashboard** picker, then select **Open this dashboard by default**. This setting applies only to you.

Saved dashboards are [Custom Dashboards](https://developers.cloudflare.com/analytics/custom-dashboards/). They use the same [permissions](https://developers.cloudflare.com/analytics/custom-dashboards/#permissions) and count toward the [Custom Dashboards limit](https://developers.cloudflare.com/analytics/custom-dashboards/#availability).

### Invocation statuses

To review failed invocations by status, find the **Errors by outcome** panel in the **Errors** section of the **Metrics** tab.

Worker invocation statuses indicate whether a Worker executed successfully or failed to generate a response in the Workers runtime. Invocation statuses differ from [HTTP status codes](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/). In some cases, a Worker invocation succeeds but does not generate a successful HTTP status because of another error encountered outside of the Workers runtime. Some invocation statuses result in a [Workers error code](https://developers.cloudflare.com/workers/observability/errors/#error-pages-generated-by-workers) being returned to the client.

| Invocation status | Definition | Workers error code | GraphQL field |
| --- | --- | --- | --- |
| Success | Worker executed successfully |  | `success` |
| Client disconnected | The client disconnected or canceled the request before the Worker finished responding. The client can be any application or service, including another Worker or a Pages Function. |  | `clientDisconnected` |
| Worker threw exception | Worker threw an unhandled JavaScript exception | 1101 | `scriptThrewException` |
| Exceeded resources¹ | Worker exceeded runtime limits | 1102, 1027 | `exceededResources` |
| Internal error² | Workers runtime encountered an error |  | `internalError` |

¹ The Exceeded Resources status may appear when the Worker exceeds a [runtime limit](https://developers.cloudflare.com/workers/platform/limits/#request-and-response-limits). The most common cause is excessive CPU time, but is also caused by a Worker exceeding startup time or free tier limits.

² The Internal Error status may appear when the Workers runtime fails to process a request due to an internal failure in our system. These errors are not caused by any issue with the Worker code nor any resource limit. While requests with Internal Error status are rare, some may appear during normal operation. These requests are not counted towards usage for billing purposes. If you notice an elevated rate of requests with Internal Error status, review [www.cloudflarestatus.com ↗︎](https://www.cloudflarestatus.com/).

The **Errors by outcome** panel shows Worker threw exception as `Uncaught exception`, and Exceeded resources as `Exceeded CPU limit`. For every label in the panel, refer to [Worker errors](https://developers.cloudflare.com/workers/observability/errors/#worker-errors).

A Worker can return HTTP `200` headers and then have its response body canceled. Check whether the body finished, as well as the HTTP status.

When a client disconnects, the runtime may cancel pending subrequests and open streams or connections tied to that request. If a subrequest calls another Worker, that Worker loses its caller and may also report Client Disconnected. Refer to [Request cancellation](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/#request-cancellation) for how this affects HTTP and RPC calls.

This status alone does not tell you which Worker canceled first, or whether an exception or resource limit caused the problem. Follow [Find out why a request was canceled](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/http/#find-out-why-a-request-was-canceled) to check both sets of logs.

To further investigate exceptions, use [`wrangler tail`](https://developers.cloudflare.com/workers/wrangler/commands/general/#tail).

### Metrics retention

On the **Metrics** tab, you can select a time range within the last 32 days.

## Zone analytics

Zone analytics aggregate request data for all Workers assigned to any [routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) defined for a zone.

To review zone metrics:

In the Cloudflare dashboard, go to the **Workers Analytics** page for your zone.

[Go to **Workers** ↗](https://dash.cloudflare.com/?to=/:account/:zone/analytics/workers)

Zone data can be scoped by time range within the last 30 days. The dashboard includes charts and information described below.

### Subrequests

This chart shows subrequests — requests triggered by calling `fetch` from within a Worker — broken down by cache status.

- **Uncached**: Requests answered directly by your origin server or other servers responding to subrequests.
- **Cached**: Requests answered by Cloudflare’s [cache ↗︎](https://www.cloudflare.com/learning/cdn/what-is-caching/). As Cloudflare caches more of your content, it accelerates content delivery and reduces load on your origin.

### Bandwidth

This chart shows historical bandwidth usage for all Workers on a zone broken down by cache status.

### Status codes

This chart shows historical requests for all Workers on a zone broken down by HTTP status code.

### Total requests

This chart shows historical data for all Workers on a zone broken down by successful requests, failed requests, and subrequests. These request types are categorized by HTTP status code where `200`-level requests are successful and `400` to `500`-level requests are failed.

## GraphQL

You can also query Workers metrics with the GraphQL Analytics API. For more information, refer to [Querying Workers Metrics with GraphQL](https://developers.cloudflare.com/analytics/graphql-api/tutorials/querying-workers-metrics/).

## Custom analytics with Analytics Engine

The metrics described above provide insight into Worker performance and runtime behavior. For custom, application-specific analytics, use [Workers Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/).

Analytics Engine is useful for:

- **Custom business metrics** - Track events specific to your application, such as signups, purchases, or feature usage.
- **Per-customer analytics** - Record data with high-cardinality dimensions like customer IDs or API keys.
- **Usage-based billing** - Count API calls, compute units, or other billable events per customer.
- **Performance tracking** - Measure response times, cache hit rates, or error rates with custom dimensions.

Writes to Analytics Engine are non-blocking and do not add latency to your Worker. Query your data using SQL through the [Analytics Engine SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/) or visualize it in [Grafana](https://developers.cloudflare.com/analytics/analytics-engine/grafana/).

Refer to the [Analytics Engine example](https://developers.cloudflare.com/workers/examples/analytics-engine/) to get started.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/observability/metrics-and-analytics/#page","headline":"Metrics and analytics","description":"Diagnose issues with the Workers Metrics tab, customize it with your own panels, and review request data for a zone with Workers analytics.","url":"https://developers.cloudflare.com/workers/observability/metrics-and-analytics/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/observability/metrics-and-analytics/og.png?v=6188b7fba9d96e7a","dateModified":"2026-12-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
