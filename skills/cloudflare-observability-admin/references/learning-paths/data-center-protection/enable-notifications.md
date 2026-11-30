---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn about enable notifications in this guide.
title: Enable Notifications
image: https://developers.cloudflare.com/learning-paths/data-center-protection/enable-notifications/og.png?v=378ec8fac98350e9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/learning-paths/llms.txt
> Use this file to discover all available pages before exploring further.

# Enable Notifications

You can configure Tunnel Health Alerts (formerly Magic Tunnel health alerts) to receive email, webhook, and PagerDuty notifications when the percentage of successful health checks for an IPsec/GRE tunnel drops below the selected [service-level objective (SLO)](https://developers.cloudflare.com/magic-transit/reference/how-cloudflare-calculates-tunnel-health-alerts/).

Tunnel health alerts monitor the health check success rate of each IPsec/GRE tunnel included in the alert that has actively transferred customer traffic (excluding health check traffic) over the past six hours. You can define an SLO threshold for the percentage of health checks that must be successful for each IPsec/GRE tunnel. If the number of successful health checks for the IPsec/GRE tunnel(s) included in the alert drops below the SLO threshold, an alert fires.

## Alert data

When a Tunnel health alert fires, you receive the following data in the email, webhook, and PagerDuty notification:

- Cloudflare account name
- Cloudflare account ID
- Alert type
- Tunnel name
- Tunnel ID
- Tunnel status
- Alert SLO
- Timestamp

## SLO thresholds

Currently, there are seven SLO threshold values that you can configure through the Cloudflare dashboard. For a more granular approach, use the [API](#set-up-tunnel-health-alerts).

The SLO threshold for Tunnel health alerts is the percentage of successful health checks for each IPsec/GRE tunnel in the alert:

| Alert Sensitivity Level | SLO threshold |
| --- | --- |
| Minimum | 95.0 |
| Very low | 96.0 |
| Low | 97.0 |
| Medium | 98.0 |
| High | 99.0 |
| Very high | 99.5 |
| Maximum | 99.9 |

The time it takes to receive alerts depends on the sensitivity level you configure for your SLO thresholds. Higher sensitivity levels notify you faster when a tunnel's health degrades, but they may also trigger alerts for brief or minor disruptions. Lower sensitivity levels reduce the chance of false alarms but may delay notifications for less severe issues.

While the underlying detection timing remains consistent across sensitivity levels, the speed of notification depends on how significantly the tunnel's health has dropped and the sensitivity you have chosen. Cloudflare recommends that you [test SLO thresholds](#test-slos) to determine which one better serves your use case.

For details, refer to [How Cloudflare calculates Tunnel health alerts](https://developers.cloudflare.com/magic-transit/reference/how-cloudflare-calculates-tunnel-health-alerts/).

## Set up Tunnel Health Alerts

1. Go to the **Notifications** page. [Go to **Notifications** ↗](https://dash.cloudflare.com/?to=/:account/notifications)
2. Select **Add**.
3. From the **Product** drop-down menu, select **Magic Transit**.
4. Select **Tunnel Health Check Alert** > **Select** to add a notification. You can add alerts by tunnel or by data center (beta).

<details>

<summary>

Alert by tunnel

</summary>

5. Select **Alert by tunnel**.
6. Enter a name and description for the notification.
7. Add webhooks or an email address for the person who should receive the notification, and select **Next**.
8. Select the **Alert Sensitivity Level** threshold from the drop-down menu. The threshold defaults to *Medium (98.0)*. You can choose from options between *Minimum (95.0)* and *Maximum (99.9)*. For details, refer to <a href="https://developers.cloudflare.com/magic-transit/reference/how-cloudflare-calculates-tunnel-health-alerts/">How Cloudflare calculates Tunnel health alerts</a>.
9. From the **Alert interval** drop-down menu, set the minimum amount of time that must pass before Cloudflare sends you a duplicate alert. Options range from five minutes to seven days.
10. Enable **Set as default alert for any new tunnels created in the future** if you want the alert sensitivity level you chose to be automatically applied to all new tunnels you create.
11. Select **Next**.
12. Choose the tunnels you want to receive alerts for. You can search by specific tunnel names, or filter them by type (Generic Routing Encapsulation (GRE), Internet Protocol Security (IPsec), and CNI (Cloudflare Network Interconnect)). Select **Next**.
13. Review the details of your alert. If these details are correct, select **Create alert**.

</details>

<details>

<summary>

Alert by data center (beta)

</summary>

5. Select **Alert by data center**.
6. Enter a name and description for the notification.
7. Add webhooks or an email address for the person who should receive the notification, and select **Next**.
8. Select the **Alert Sensitivity Level** threshold from the drop-down menu. The threshold defaults to *Medium (98.0)*. You can choose from options between *Minimum (95.0)* and *Maximum (99.9)*. For details, refer to <a href="https://developers.cloudflare.com/magic-transit/reference/how-cloudflare-calculates-tunnel-health-alerts/">How Cloudflare calculates Tunnel health alerts</a>.
9. From the **Alert interval** drop-down menu, set the minimum amount of time that must pass before Cloudflare sends you a duplicate alert. Options range from five minutes to seven days.
10. Choose the data centers you want to receive alerts for, and select **Next**.
11. Choose the tunnels you want to receive alerts for. You can search by specific tunnel names, or filter them by type (GRE, IPsec, and CNI (Cloudflare Network Interconnect)). Select **Next**.
12. Review the details of your alert. If these details are correct, select **Create alert**.

</details>

Note

For details on specific permissions, refer to the [documentation for Notifications](https://developers.cloudflare.com/notifications/get-started/).

Send a [`POST` request](https://developers.cloudflare.com/api/resources/alerting/subresources/policies/methods/create/) to create a tunnel health alert. You can set tunnel health alerts with any SLO value between `0` and `99.99`.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Observability Write</code>
- <code>Notifications Write</code>
- <code>Account Settings Write</code>

</details>

*Create a Notification policybash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/alerting/v3/policies" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"alert_type": "magic_tunnel_health_check_event",
		"description": "<DESCRIBE_POLICY>",
		"enabled": true,
		"filters": {
				"slo": [
						"99.9"
				]
		},
		"mechanisms": {
				"email": [
						{
								"id": "EMAIL_ADDRESS"
						}
				]
		},
		"name": "<DESCRIBE_ALERT>"
	}'
```

```json
  {
  	"result": [
  		{
  			"id": "f174e90a-fafe-4643-bbbc-4a0ed4fc8415",
  			"name": "<POLICY_NAME>",
  			"description": "<POLICY_DESCRIPTION>",
  			"enabled": true,
  			"alert_type": "magic_tunnel_health_check_event",
  			"mechanisms": {
  				"email": [
  					{
  						"id": "<YOUR_EMAIL>"
  					}
  				]
  			},
  			"created": "2024-09-11T14:13:29.585658Z",
  			"modified": "2024-09-11T14:13:29.585658Z",
  			"conditions": {
  				"and": [
  					{
  						"or": [
  							{
  								"<=": [
  									{
  										"var": "slo"
  									},
  									"99.9"
  								]
  							}
  						]
  					}
  				]
  			},
  			"filters": {
  				"slo": ["99.9"]
  			}
  		}
  	],
  	"success": true,
  	"errors": [],
  	"messages": []
  }
```

## Test SLOs

To test whether a specific alert sensitivity level works for your use case:

1. [Create an alert](#set-up-tunnel-health-alerts) with a specific sensitivity level for a tunnel with active traffic within the past six hours. If you are unsure which tunnels to choose, refer to [Network Analytics](https://developers.cloudflare.com/magic-transit/analytics/network-analytics/) for real-time and historical data about your network.
2. Disable the tunnel you are testing, so there is 100% [health check failure](https://developers.cloudflare.com/magic-transit/reference/tunnel-health-checks/).
3. The time it takes for Cloudflare to send you an alert depends on the sensitivity you chose for your alerts.

## Other notifications

Cloudflare also recommends that you enable the following account notifications for your Magic Transit service:

- Layer 3/4 DDoS Attack Alert
- Route Leak Detection Alert (to detect BGP Hijacks)
- (Optional) Advanced Layer 3/4 DDoS Attack Alert
- (Optional) Cloudflare status - Maintenance Notification (in case you want to be alerted regarding maintenance in specific Cloudflare data centers).

Refer to [Cloudflare Notifications](https://developers.cloudflare.com/notifications/) for more information on how to enable these notifications.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/learning-paths/data-center-protection/enable-notifications/#page","headline":"Enable Notifications","description":"Learn about enable notifications in this guide.","url":"https://developers.cloudflare.com/learning-paths/data-center-protection/enable-notifications/","inLanguage":"en","image":"https://developers.cloudflare.com/learning-paths/data-center-protection/enable-notifications/og.png?v=378ec8fac98350e9","dateModified":"2026-08-24","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
