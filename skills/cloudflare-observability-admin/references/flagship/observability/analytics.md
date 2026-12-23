---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Query Flagship flag evaluation volume, variants, errors, and latency with the GraphQL Analytics API.
title: Analytics
image: https://developers.cloudflare.com/flagship/observability/analytics/og.png?v=42a2f8ed4ed68437
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/flagship/llms.txt
> Use this file to discover all available pages before exploring further.

# Analytics

Flagship records server-side flag evaluations. Query these records with the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/) to see how often each flag is evaluated, which variants are returned, and how long evaluations take.

Flagship records evaluations from the [Workers binding](https://developers.cloudflare.com/flagship/binding/), the [evaluation API](https://developers.cloudflare.com/flagship/reference/evaluation-api/), and the [OpenFeature SDKs](https://developers.cloudflare.com/flagship/sdk/) when they evaluate over HTTP. [Local evaluations](https://developers.cloudflare.com/flagship/sdk/server-provider/) run in your application and do not appear in analytics.

To query Flagship analytics, create an [API token](https://developers.cloudflare.com/analytics/graphql-api/getting-started/authentication/api-token-auth/) with the **Account Analytics Read** permission.

## Datasets

Flagship exports three GraphQL datasets:

| Dataset | Description |
| --- | --- |
| `flagshipFlagEvaluationsAdaptiveGroups` | Aggregated evaluations. Use it to count evaluations and measure latency over time. |
| `flagshipFlagEvaluationsAdaptive` | Individual evaluations. Use it to debug a flag's recent results. |
| `flagshipApiRequestsAdaptiveGroups` | Aggregated flag changes. Use it to count how often your flags are created, updated, or deleted. |

You can query data from the past 32 days. Queries require an `accountTag` filter with your Cloudflare [account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

All three datasets use [adaptive sampling](https://developers.cloudflare.com/analytics/graphql-api/sampling/). In `flagshipFlagEvaluationsAdaptiveGroups`, use `count` to get the number of evaluations, because it accounts for sampling.

## Metrics

The `flagshipFlagEvaluationsAdaptiveGroups` dataset exposes these metrics:

| Metric | GraphQL field | Description |
| --- | --- | --- |
| Evaluations | `count` | Number of flag evaluations that match the query filter. |
| Total duration | `sum.durationMs` | Total evaluation time, in milliseconds. |
| Average duration | `avg.durationMs` | Average evaluation time, in milliseconds. |
| Duration p50 | `quantiles.durationMsP50` | Median evaluation time, in milliseconds. |
| Duration p95 | `quantiles.durationMsP95` | 95th percentile evaluation time, in milliseconds. |
| Duration p99 | `quantiles.durationMsP99` | 99th percentile evaluation time, in milliseconds. |
| Unique flags | `uniq.flagKey` | Number of distinct flag keys that match the query filter. |

Evaluations through the Workers binding usually take a few milliseconds. Evaluations over HTTP take longer, because the duration includes the API request.

## Usage

Use these metrics to track Workers binding evaluations, HTTP evaluations, and flag changes:

| Usage | Dataset | GraphQL field | What it counts |
| --- | --- | --- | --- |
| Workers binding evaluations | `flagshipFlagEvaluationsAdaptiveGroups` | `sum.bindingEvaluations` | Evaluations made through the [Workers binding](https://developers.cloudflare.com/flagship/binding/). |
| HTTP evaluations | `flagshipFlagEvaluationsAdaptiveGroups` | `sum.restEvaluations` | Requests to the [evaluation API](https://developers.cloudflare.com/flagship/reference/evaluation-api/) and [OFREP providers](https://developers.cloudflare.com/flagship/sdk/ofrep/). A bulk request counts as one evaluation. |
| Flag changes | `flagshipApiRequestsAdaptiveGroups` | `sum.flagPublications` | Flag creates, updates, patches, and deletes that committed a change. Unchanged saves, reads, and failed writes do not count. |

These metrics do not include rejected requests, such as requests with an invalid token, or requests that fail because of a Flagship error. They do include requests for flags that do not exist.

## Dimensions

Use these dimensions to filter or group results:

| Dimension | Description |
| --- | --- |
| `appId` | Flagship app ID. |
| `flagKey` | Key of the evaluated flag. This includes keys that do not exist in the app. |
| `variant` | Variant that was returned. Empty when the evaluation fails. |
| `flagValue` | Returned value, as a string. JSON values are serialized. This field can have many distinct values, so filter on it instead of grouping by it. |
| `flagEnabled` | `true` or `false`, as a string. Empty when the flag does not exist. |
| `evaluationReason` | [Evaluation reason](https://developers.cloudflare.com/flagship/reference/evaluation-reasons/), such as `TARGETING_MATCH`, `SPLIT`, `DEFAULT`, `DISABLED`, or `ERROR`. |
| `colo` | Numeric identifier of the Cloudflare data center that served the evaluation. |
| `date` | Calendar date of the evaluation. |
| `datetime` | Exact evaluation timestamp. |
| `datetimeMinute` | Evaluation time truncated to the minute. |
| `datetimeHour` | Evaluation time truncated to the hour. |

The `flagshipFlagEvaluationsAdaptive` dataset also includes these fields:

| Field | Description |
| --- | --- |
| `durationMs` | Evaluation time, in milliseconds. |
| `matchedRulePriority` | Priority of the targeting rule that matched, or `-1` when no rule matched. |
| `sampleInterval` | Sampling interval for the row. |

## Example GraphQL queries

The following examples use the `flagshipFlagEvaluationsAdaptiveGroups`, `flagshipFlagEvaluationsAdaptive`, and `flagshipApiRequestsAdaptiveGroups` datasets. For more information about how to send a query, refer to [Querying basics](https://developers.cloudflare.com/analytics/graphql-api/getting-started/querying-basics/).

### Evaluations by flag and variant

Use this query to find which flags your applications evaluate most often, and which variants they receive.

```graphql
query FlagshipEvaluationsByVariant(
	$accountTag: String!
	$appId: String!
	$datetimeStart: Time
	$datetimeEnd: Time
) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			flagshipFlagEvaluationsAdaptiveGroups(
				limit: 100
				filter: {
					appId: $appId
					datetime_geq: $datetimeStart
					datetime_leq: $datetimeEnd
				}
				orderBy: [count_DESC]
			) {
				count
				dimensions {
					flagKey
					variant
					evaluationReason
				}
			}
		}
	}
}
```

### Failed evaluations

Use this query to find flags that return the `ERROR` reason. Failed evaluations return the default value from your code. Common causes are a flag key that does not exist or a type mismatch in a Workers binding call.

```graphql
query FlagshipFailedEvaluations(
	$accountTag: String!
	$appId: String!
	$datetimeStart: Time
	$datetimeEnd: Time
) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			flagshipFlagEvaluationsAdaptiveGroups(
				limit: 100
				filter: {
					appId: $appId
					evaluationReason: "ERROR"
					datetime_geq: $datetimeStart
					datetime_leq: $datetimeEnd
				}
				orderBy: [count_DESC]
			) {
				count
				dimensions {
					flagKey
				}
			}
		}
	}
}
```

To calculate an error rate, divide this count by the total evaluation count for the same filter without the `evaluationReason` condition.

### Evaluation latency by hour

Use this query to track average and percentile evaluation time.

```graphql
query FlagshipEvaluationLatency(
	$accountTag: String!
	$appId: String!
	$datetimeStart: Time
	$datetimeEnd: Time
) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			flagshipFlagEvaluationsAdaptiveGroups(
				limit: 1000
				filter: {
					appId: $appId
					datetime_geq: $datetimeStart
					datetime_leq: $datetimeEnd
				}
				orderBy: [datetimeHour_ASC]
			) {
				count
				avg {
					durationMs
				}
				quantiles {
					durationMsP50
					durationMsP95
					durationMsP99
				}
				dimensions {
					datetimeHour
				}
			}
		}
	}
}
```

### Recent evaluations for a flag

Use this query to inspect individual results for one flag.

```graphql
query FlagshipRecentEvaluations(
	$accountTag: String!
	$appId: String!
	$flagKey: String!
	$datetimeStart: Time
	$datetimeEnd: Time
) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			flagshipFlagEvaluationsAdaptive(
				limit: 50
				filter: {
					appId: $appId
					flagKey: $flagKey
					datetime_geq: $datetimeStart
					datetime_leq: $datetimeEnd
				}
				orderBy: [datetime_DESC]
			) {
				datetime
				variant
				flagValue
				evaluationReason
				matchedRulePriority
				durationMs
			}
		}
	}
}
```

### Usage by category

Use this query to get totals for all three usage metrics over the same period.

```graphql
query FlagshipUsage(
	$accountTag: String!
	$datetimeStart: Time
	$datetimeEnd: Time
) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			evaluations: flagshipFlagEvaluationsAdaptiveGroups(
				limit: 1
				filter: { datetime_geq: $datetimeStart, datetime_leq: $datetimeEnd }
			) {
				sum {
					bindingEvaluations
					restEvaluations
				}
			}
			management: flagshipApiRequestsAdaptiveGroups(
				limit: 1
				filter: { datetime_geq: $datetimeStart, datetime_leq: $datetimeEnd }
			) {
				sum {
					flagPublications
				}
			}
		}
	}
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/flagship/observability/analytics/#page","headline":"Analytics","description":"Query Flagship flag evaluation volume, variants, errors, and latency with the GraphQL Analytics API.","url":"https://developers.cloudflare.com/flagship/observability/analytics/","inLanguage":"en","image":"https://developers.cloudflare.com/flagship/observability/analytics/og.png?v=42a2f8ed4ed68437","dateModified":"2026-12-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
