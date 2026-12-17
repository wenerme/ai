---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Send logs directly from edge with low latency.
title: Edge Log Delivery
image: https://developers.cloudflare.com/logs/logpush/logpush-job/edge-log-delivery/og.png?v=95bfbf216e12fe49
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/logs/llms.txt
> Use this file to discover all available pages before exploring further.

# Edge Log Delivery

Edge Log Delivery allows customers to send logs directly from Cloudflare’s edge to their destination of choice. You can configure the maximum interval for your log batches between 30 seconds and five minutes. However, you cannot specify a minimum interval for log batches, meaning that log files may be sent in shorter intervals than the maximum specified. Compared to Logpush, Edge Log Delivery sends logs with lower latency, more frequently, and in smaller batches.

## Supported datasets

Edge Log Delivery supports the following datasets:

| Dataset | Scope |
| --- | --- |
| `access_requests` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/access_requests/) |
| `account_abuse_protection_events` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/account_abuse_protection_events/), [zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/account_abuse_protection_events/) |
| `ai_gateway_events` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/ai_gateway_events/) |
| `biso_user_actions` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/biso_user_actions/) |
| `dex_application_tests` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/dex_application_tests/) |
| `dex_device_state_events` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/dex_device_state_events/) |
| `dlp_forensic_copies` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/dlp_forensic_copies/) |
| `dns_firewall_logs` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/dns_firewall_logs/) |
| `dns_logs` | [Zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/dns_logs/) |
| `gateway_dns` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/gateway_dns/) |
| `gateway_http` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/gateway_http/) |
| `gateway_network` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/gateway_network/) |
| `http_requests` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/http_requests/), [zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/http_requests/) |
| `ipsec_logs` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/ipsec_logs/) |
| `magic_ids_detections` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/magic_ids_detections/) |
| `mcp_portal_logs` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/mcp_portal_logs/) |
| `mnm_flow_logs` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/mnm_flow_logs/) |
| `page_shield_events` | [Zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/page_shield_events/) |
| `sinkhole_http_logs` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/sinkhole_http_logs/) |
| `spectrum_events` | [Zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/spectrum_events/) |
| `ssh_logs` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/ssh_logs/) |
| `turnstile_events` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/turnstile_events/) |
| `warp_config_changes` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/warp_config_changes/) |
| `warp_toggle_changes` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/warp_toggle_changes/) |
| `websocket_analytics` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/websocket_analytics/), [zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/websocket_analytics/) |
| `workers_trace_events` | [Account](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/workers_trace_events/) |
| `zaraz_events` | [Zone](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/zaraz_events/) |

Jobs for `dlp_forensic_copies` and `ssh_logs` always use Edge Log Delivery, even if you omit `kind`.

## Create an Edge Log Delivery job

When you create a Logpush job in the dashboard, expand **Advanced Options**. For **Log delivery method**, select **Edge**. The dashboard supports this option for every listed dataset except `ai_gateway_events`, `dlp_forensic_copies`, and `ssh_logs`.

With the API, set `"kind": "edge"` when you create the job. You cannot change the delivery method of an existing job. Refer to [Kind](https://developers.cloudflare.com/logs/logpush/logpush-job/api-configuration/#kind) for an example request.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/logs/logpush/logpush-job/edge-log-delivery/#page","headline":"Edge Log Delivery","description":"Send logs directly from edge with low latency.","url":"https://developers.cloudflare.com/logs/logpush/logpush-job/edge-log-delivery/","inLanguage":"en","image":"https://developers.cloudflare.com/logs/logpush/logpush-job/edge-log-delivery/og.png?v=95bfbf216e12fe49","dateModified":"2026-12-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
