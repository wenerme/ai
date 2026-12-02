---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use load balancing analytics to evaluate traffic flow, assess the health of endpoints, and review health changes over time.
title: Analytics
image: https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/og.png?v=d824503d2a06c1c5
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/load-balancing/llms.txt
> Use this file to discover all available pages before exploring further.

# Analytics

Using load balancing analytics, you can:

- Evaluate traffic flow.
- Assess the health status of endpoints in your pools.
- Review changes in pools and pool health over time.

Note

Load balancing analytics are only available to customers on paid plans (Pro, Business, and Enterprise).

Data Localization Suite

If your account uses [Customer Metadata Boundary](https://developers.cloudflare.com/data-localization/metadata-boundary/) set to `US` or `EU`, load balancing analytics are stored in, and served from, that region. Refer to [Load Balancing with the Data Localization Suite](https://developers.cloudflare.com/data-localization/how-to/load-balancing/#customer-metadata-boundary) for details.

## Dashboard Analytics

### Overview metrics

To view **Overview** metrics for your load balancer, go to **Traffic** > **Load Balancing Analytics**.

These metrics show the number of requests routed to specific pools within a load balancer, helping you:

- Evaluate the effects of adding or removing a pool.
- Decide when to create new pools.
- Plan for peak traffic demands and future infrastructure needs.

Add additional filters for specific pools, times, regions, and endpoints.

Note

Load balancing **requests** are the number of uncached requests made by your load balancer. By default, Cloudflare caches resolved IP addresses for up to five seconds.

### Latency

**Latency** metrics show an interactive map, helping you identify regions with **Unhealthy** or **Slow** pools.

To view latency information for your load balancer, go to **Traffic** > **Load Balancing Analytics** > **Latency**.

### Logs

**Logs** provide a history of all endpoint status changes and how they affect your load balancing pools. Load Balancing only logs events that represent a status change for an endpoint, from healthy to unhealthy or vice versa.

When a Monitor Group is attached to a pool, each logged health event includes the `monitors` field. This field lists the individual monitors within the group and their results, making it easier to see which monitor contributed to a status change.

Example event (truncated):

```json
{
	"id": <id>,
	"timestamp": "2025-09-22 19:22:00",
	"pool": {
		"id": "<id>",
		"name": "example-monitor-group-test-pool-us",
		"healthy": true,
		"changed": false,
		"minimum_origins": 1
	},
	"origins": [
		{
			"name": "origin-a",
			"ip": "192.0.2.10",
			"enabled": true,
			"healthy": true,
			"failure_reason": "No failures",
			"response_code": 200,
			"monitors": [
				{
					"id": "<id>",
					"healthy": true,
					"failure_reason": "No failures",
					"response_code": 200,
					"must_be_healthy": true,
					"monitoring_only": false
				},
				{
					"id": "<id>",
					"healthy": true,
					"failure_reason": "No failures",
					"response_code": 200,
					"must_be_healthy": true,
					"monitoring_only": false
				},
				{
					"id": "<id>",
					"healthy": false,
					"failure_reason": "HTTP timeout occurred",
					"must_be_healthy": false,
					"monitoring_only": true
				}
			]
		},
		{
			"name": "origin-b",
			"ip": "198.51.100.25",
			"enabled": true,
			"healthy": false,
			"failure_reason": "TCP connection failed",
			"changed": true,
			"monitors": [
				{
					"id": "<id>",
					"healthy": false,
					"failure_reason": "TCP connection failed",
					"must_be_healthy": true,
					"monitoring_only": false
				},
				{
					"id": "<id>",
					"healthy": true,
					"failure_reason": "No failures",
					"response_code": 200,
					"must_be_healthy": true,
					"monitoring_only": false
				},
				{
					"id": "<id>",
					"healthy": false,
					"failure_reason": "HTTP timeout occurred",
					"must_be_healthy": false,
					"monitoring_only": true
				}
			]
		}
	]
}
```

In this example:

- Each origin includes a `monitors` array listing all monitors within the attached group.
- Fields such as `must_be_healthy` `and monitoring_only` indicate each monitor's role in determining the origin's overall health.
- The `healthy` and `failure_reason` fields show which individual monitor checks succeeded or failed.

To access logs in the dashboard, go to **Traffic** > **Load Balancing Analytics**.

To query health events programmatically, use the [GraphQL Analytics API](#health-events).

## GraphQL Analytics

For more flexibility, get load balancing metrics directly from the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/).

Load balancing analytics are available in the following datasets:

| Dataset | Scope | Description |
| --- | --- | --- |
| `loadBalancingRequestsAdaptive` | Zone | Load balancing requests, with the pools considered and selected for each. |
| `loadBalancingRequestsAdaptiveGroups` | Zone | Aggregated load balancing requests. |
| `lbHealthEvents` | Account | Pool and endpoint health status changes. |
| `lbHealthEntitiesGroups` | Account | Pools and endpoints that reported health events in a time range. |

### Requests

<details>

<summary>

Requests per pool

</summary>

This query shows the number of requests each pool receives from each location in Cloudflare's global network.

*Querygraphql*

```graphql
query RequestsPerPool($zoneTag: string, $start: Time, $end: Time) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			loadBalancingRequestsAdaptiveGroups(
				limit: 100
				filter: {
					datetime_geq: $start
					datetime_leq: $end
					lbName: "lb.example.com"
				}
				orderBy: [datetimeFifteenMinutes_DESC]
			) {
				count
				dimensions {
					datetimeFifteenMinutes
					coloCode
					selectedPoolName
				}
			}
		}
	}
}
```

*Response (truncated)json*

```json
{
    "data": {
        "viewer": {
            "zones": [
                {
                    "loadBalancingRequestsAdaptiveGroups": [
                        {
                            "count": 4,
                            "dimensions": {
                                "coloCode": "IAD",
                                "datetimeFifteenMinutes": "2021-06-26T00:45:00Z",
                                "selectedPoolName": "us-east"
                            }
                        },
                        ...
                    ]
                }
            ]
        }
    }
}
```

</details>

<details>

<summary>

Requests per data center

</summary>

This query shows the weighted, round-trip time (RTT) measurement (<code>avgRttMs</code>) for monitor requests from a specific data center (for example, Singapore or <code>SIN</code>) to each pool in a specific load balancer.

Caution

Note that <code>avgRttMs</code> refers to the round-trip time that is measured by the monitors and used in steering decisions. <code>avgRttMs</code> is different from the raw RTT for individual requests that reach the Cloudflare network.

*Querygraphql*

```graphql
query RequestsPerDataCenter($zoneTag: string, $start: Time, $end: Time) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			loadBalancingRequestsAdaptive(
				limit: 100
				filter: {
					datetime_geq: $start
					datetime_leq: $end
					lbName: "lb.example.com"
					coloCode: "SIN"
				}
				orderBy: [datetime_DESC]
			) {
				selectedPoolName
				pools {
					poolName
					healthy
					healthCheckEnabled
					avgRttMs
				}
			}
		}
	}
}
```

*Response (truncated)json*

```json
{
    "data": {
        "viewer": {
            "zones": [
                {
                    "loadBalancingRequestsAdaptive": [
                        {
                            "pools": [
                                {
                                    "avgRttMs": 67,
                                    "healthCheckEnabled": 1,
                                    "healthy": 1,
                                    "poolName": "asia-ne"
                                },
                                {
                                    "avgRttMs": 156,
                                    "healthCheckEnabled": 1,
                                    "healthy": 1,
                                    "poolName": "us-east_and_asia-ne"
                                },
                                {
                                    "avgRttMs": 237,
                                    "healthCheckEnabled": 1,
                                    "healthy": 1,
                                    "poolName": "us-east"
                                },
                            ],
                            "selectedPoolName": "asia-ne"
                        },
                    ...
                    ]
                }
            ]
        }
    }
}
```

</details>

### Health events

Health events record status changes for your pools and endpoints. They are the same events shown in the dashboard **Logs** view.

The `lbHealthEvents` and `lbHealthEntitiesGroups` datasets are account-scoped, so query them with `accounts` and your account ID instead of `zones`. A single query can cover up to seven days, within the last 90 days.

Each event has a `scope`:

- `global`: A change in the pool or endpoint health status used across all regions.
- `regional`: A change in the health status for a single region, shown in `region`.

<details>

<summary>

Health events for a pool

</summary>

This query lists recent health status changes for a pool, including the health of each endpoint and the reason for any failures.

*Querygraphql*

```graphql
query HealthEventsForPool($accountTag: string, $start: Time, $end: Time) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			lbHealthEvents(
				limit: 100
				filter: {
					datetime_geq: $start
					datetime_leq: $end
					poolName: "us-east"
				}
				orderBy: [datetime_DESC]
			) {
				datetime
				scope
				region
				poolName
				poolHealth
				changedOriginName
				changedOriginHealth
				origins {
					originName
					health
					failureReason
					responseCode
				}
			}
		}
	}
}
```

*Response (truncated)json*

```json
{
    "data": {
        "viewer": {
            "accounts": [
                {
                    "lbHealthEvents": [
                        {
                            "changedOriginHealth": "critical",
                            "changedOriginName": "origin-1",
                            "datetime": "2026-11-18T14:32:10Z",
                            "origins": [
                                {
                                    "failureReason": "httpTimeout",
                                    "health": "critical",
                                    "originName": "origin-1",
                                    "responseCode": 0
                                },
                                {
                                    "failureReason": "noFailure",
                                    "health": "healthy",
                                    "originName": "origin-2",
                                    "responseCode": 200
                                }
                            ],
                            "poolHealth": "degraded",
                            "poolName": "us-east",
                            "region": "GLOBAL",
                            "scope": "global"
                        },
                        ...
                    ]
                }
            ]
        }
    }
}
```

</details>

<details>

<summary>

Pools and endpoints with health events

</summary>

This query lists the pools and endpoints that reported health events in a time range, and the number of events for each.

*Querygraphql*

```graphql
query HealthEntities($accountTag: string, $start: Time, $end: Time) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			lbHealthEntitiesGroups(
				limit: 100
				filter: { datetime_geq: $start, datetime_leq: $end }
			) {
				count
				dimensions {
					poolId
					poolName
					originName
				}
			}
		}
	}
}
```

*Response (truncated)json*

```json
{
    "data": {
        "viewer": {
            "accounts": [
                {
                    "lbHealthEntitiesGroups": [
                        {
                            "count": 12,
                            "dimensions": {
                                "originName": "origin-1",
                                "poolId": "17b5962d775c646f3f9725cbc7a53df4",
                                "poolName": "us-east"
                            }
                        },
                        ...
                    ]
                }
            ]
        }
    }
}
```

</details>

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/#page","headline":"Analytics","description":"Use load balancing analytics to evaluate traffic flow, assess the health of endpoints, and review health changes over time.","url":"https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/","inLanguage":"en","image":"https://developers.cloudflare.com/load-balancing/reference/load-balancing-analytics/og.png?v=d824503d2a06c1c5","dateModified":"2026-12-02","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Analytics","GraphQL"]}
```
