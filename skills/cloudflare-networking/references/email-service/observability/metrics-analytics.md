---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Query Email Service sending metrics and delivery rates via the dashboard or GraphQL Analytics API.
title: Metrics and analytics
image: https://developers.cloudflare.com/email-service/observability/metrics-analytics/og.png?v=4e1595332f3d6f1f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Metrics and analytics

Email Service exposes analytics that allow you to inspect email sending performance and delivery rates across all your domains.

The metrics displayed in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/) charts are queried from Cloudflare's [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/). You can access the metrics [programmatically](#query-via-the-graphql-api) via GraphQL or HTTP client.

## Metrics

Email Service currently exposes the below metrics:

| Dataset | GraphQL Dataset Name | Description |
| --- | --- | --- |
| Sending (aggregated) | `emailSendingAdaptiveGroups` | Aggregated email sending counts grouped by dimensions such as status, date, sending domain, and authentication results. |
| Sending (events) | `emailSendingAdaptive` | Individual email sending events with full detail including sender, recipient, subject, message ID, and error information. |
| Routing (aggregated) | `emailRoutingAdaptiveGroups` | Aggregated email routing counts grouped by dimensions such as status, date, recipient domain, and authentication results. |
| Routing (events) | `emailRoutingAdaptive` | Individual email routing events with full detail including sender, recipient, subject, message ID, and processing decisions. |
| Complaints (aggregated) | `emailComplaintsAdaptiveGroups` | Aggregated counts of spam complaints that mailbox providers report for sent emails, grouped by dimensions such as date, sending domain, and provider. |

Metrics can be queried (and are retained) for the past 31 days.

## View metrics in the dashboard

Per-domain analytics for Email Service are available in the Cloudflare dashboard. To view current and historical metrics:

1. Log in to the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/) and select your account.
2. Go to **Compute** > **Email Service** and select **Email Sending** or **Email Routing**.
3. Select an existing domain or view account-wide metrics.
4. Select the **Analytics** tab.

You can optionally select a time window to query. This defaults to the last 24 hours.

## Query via the GraphQL API

You can programmatically query analytics for your Email Service domains via the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/). This API queries the same datasets as the Cloudflare dashboard, and supports GraphQL [introspection](https://developers.cloudflare.com/analytics/graphql-api/features/discovery/introspection/).

To get started using the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/), follow the documentation to setup [Authentication for the GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/getting-started/authentication/). Your API token must include the **Analytics Read** permission.

The GraphQL datasets for Email Service include:

- `emailSendingAdaptiveGroups` — aggregated email sending counts with groupable dimensions
- `emailSendingAdaptive` — individual email sending events
- `emailRoutingAdaptiveGroups` — aggregated email routing counts with groupable dimensions
- `emailRoutingAdaptive` — individual email routing events
- `emailComplaintsAdaptiveGroups` — aggregated spam complaint counts with groupable dimensions

You can query the sending and complaints datasets for a single zone or for a whole account. To query one zone, use `zones` with your zone ID as the `zoneTag` filter. To query all zones in an account, use `accounts` with your account ID as the `accountTag` filter.

The routing datasets are only available per zone. Query them through `zones` with the `zoneTag` filter.

### Email Sending dimensions

The `emailSendingAdaptiveGroups` dataset supports the following dimensions for grouping and filtering:

| Dimension | Type | Description |
| --- | --- | --- |
| `date` | Date | Day-level grouping |
| `datetime` | Time | Exact event timestamp |
| `datetimeMinute` | Time | Minute-level grouping |
| `datetimeFiveMinutes` | Time | 5-minute interval grouping |
| `datetimeFifteenMinutes` | Time | 15-minute interval grouping |
| `datetimeHour` | Time | Hour-level grouping |
| `status` | string | Delivery status (for example, `delivered`, `deliveryFailed`) |
| `eventType` | string | Origin of email (`incoming`, `forward`, `reply`, `newEmail`) |
| `sendingDomain` | string | The domain used to send the email |
| `envelopeTo` | string | Recipient envelope address |
| `errorCause` | string | Error cause for failed sends |
| `errorAttribution` | string | Whether your sending behavior or message data caused the failure: `customer`, `non_customer`, or empty when there is no error |
| `arc` | string | ARC authentication result |
| `dkim` | string | DKIM authentication result |
| `dmarc` | string | DMARC authentication result |
| `spf` | string | SPF authentication result |
| `isSpam` | uint8 | Whether the email was flagged as spam |
| `isNDR` | uint8 | Whether the email is a non-delivery report |
| `isLastEvent` | uint8 | Whether this is the last event for this email |
| `isVerifiedRecipient` | uint8 | Whether the recipient is a verified destination address of the account |

The `emailSendingAdaptive` dataset includes all of the above plus per-event fields: `from`, `to`, `subject`, `messageId`, `sessionId`, `errorDetail`.

### Email Routing dimensions

The `emailRoutingAdaptiveGroups` dataset supports the following dimensions for grouping and filtering:

| Dimension | Type | Description |
| --- | --- | --- |
| `date` | Date | Day-level grouping |
| `datetime` | Time | Exact event timestamp |
| `datetimeMinute` | Time | Minute-level grouping |
| `datetimeFiveMinutes` | Time | 5-minute interval grouping |
| `datetimeFifteenMinutes` | Time | 15-minute interval grouping |
| `datetimeHour` | Time | Hour-level grouping |
| `status` | string | Resulting outcome for the email |
| `eventType` | string | Origin of email (`incoming`, `forward`, `reply`, `newEmail`) |
| `action` | string | Action applied by the routing rule |
| `ruleMatched` | string | UUID of the routing rule matched by the email |
| `arc` | string | ARC authentication result |
| `dkim` | string | DKIM authentication result |
| `dmarc` | string | DMARC authentication result |
| `spf` | string | SPF authentication result |
| `isSpam` | uint8 | Whether the email was flagged as spam |
| `isNDR` | uint8 | Whether the email is a non-delivery report |
| `isLastEvent` | uint8 | Whether this is the last event for this email |

The `emailRoutingAdaptive` dataset includes all of the above plus per-event fields: `from`, `to`, `subject`, `messageId`, `sessionId`, `errorDetail`, `ruleMatched`.

### Email complaints dimensions

The `emailComplaintsAdaptiveGroups` dataset counts spam complaints that mailbox providers report for emails you send. It supports the following dimensions for grouping and filtering:

| Dimension | Type | Description |
| --- | --- | --- |
| `date` | Date | Day-level grouping of when the complaint was recorded |
| `datetime` | Time | Exact time the complaint was recorded |
| `datetimeMinute` | Time | Minute-level grouping |
| `datetimeFiveMinutes` | Time | 5-minute interval grouping |
| `datetimeFifteenMinutes` | Time | 15-minute interval grouping |
| `datetimeHour` | Time | Hour-level grouping |
| `sendingDomain` | string | The sending domain associated with the complaint |
| `provider` | string | Mailbox provider that sent the complaint (for example, `yahoo`) |
| `source` | string | Complaint report format (for example, `arf`) |
| `deliveryTimestamp` | Time | Exact time the email that received the complaint was delivered |
| `deliveryDate` | Date | Day-level grouping of when the email was delivered |
| `deliveryDatetimeMinute` | Time | Minute-level grouping of when the email was delivered |
| `deliveryDatetimeFiveMinutes` | Time | 5-minute interval grouping of when the email was delivered |
| `deliveryDatetimeFifteenMinutes` | Time | 15-minute interval grouping of when the email was delivered |
| `deliveryDatetimeHour` | Time | Hour-level grouping of when the email was delivered |

### Examples

The following are common GraphQL queries that you can use to retrieve information about Email Service analytics. Most of these queries use the variable `$zoneTag`, which should be set to your Cloudflare Zone ID. You can find this in the Cloudflare dashboard under your domain's **Overview** page.

The [account-wide sending operations](#account-wide-sending-operations) example uses the variable `$accountTag` instead, which should be set to your Cloudflare account ID.

The format required for `$start` and `$end` depends on the variable type declared by each query. Both values must fall within the past 31 days, the retention window enforced across all Email Service datasets:

- **Queries declaring `$start: Date!, $end: Date!`**: Pass dates in `YYYY-MM-DD` format (for example, `2026-03-01`). Timestamps are rejected for `Date` variables.
- **Queries declaring `$start: Time!, $end: Time!`**: Pass ISO 8601 / RFC 3339 timestamps in `YYYY-MM-DDTHH:MM:SSZ` format (for example, `2026-03-01T00:00:00Z`). Bare dates without a time component are rejected for `Time` variables.

*Variables (Date)json*

```json
{
	"zoneTag": "<YOUR_ZONE_ID>",
	"start": "<START_DATE>",
	"end": "<END_DATE>"
}
```

*Variables (Time)json*

```json
{
	"zoneTag": "<YOUR_ZONE_ID>",
	"start": "<START_DATETIME>",
	"end": "<END_DATETIME>"
}
```

#### Email sending operations

To query the count of emails for a given date range, grouped by `date` and `status` (for example, `delivered`, `deliveryFailed`):

```graphql
query EmailSendingByStatus($zoneTag: string!, $start: Date!, $end: Date!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailSendingAdaptiveGroups(
				filter: { date_geq: $start, date_leq: $end }
				limit: 10000
				orderBy: [date_DESC]
			) {
				count
				dimensions {
					date
					status
				}
			}
		}
	}
}
```

#### Account-wide sending operations

To query the count of emails sent from all zones in an account, grouped by `date`, `sendingDomain`, and `status`:

```graphql
query EmailSendingByAccount($accountTag: string!, $start: Date!, $end: Date!) {
	viewer {
		accounts(filter: { accountTag: $accountTag }) {
			emailSendingAdaptiveGroups(
				filter: { date_geq: $start, date_leq: $end }
				limit: 10000
				orderBy: [date_DESC]
			) {
				count
				dimensions {
					date
					sendingDomain
					status
				}
			}
		}
	}
}
```

*Variablesjson*

```json
{
	"accountTag": "<YOUR_ACCOUNT_ID>",
	"start": "<START_DATE>",
	"end": "<END_DATE>"
}
```

#### Delivery failure analysis

To investigate delivery failure causes for a specific date range, grouped by `errorCause` and `sendingDomain`:

```graphql
query EmailDeliveryFailures($zoneTag: string!, $start: Date!, $end: Date!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailSendingAdaptiveGroups(
				filter: { date_geq: $start, date_leq: $end, status: "deliveryFailed" }
				limit: 10000
				orderBy: [date_DESC]
			) {
				count
				dimensions {
					date
					errorCause
					sendingDomain
				}
			}
		}
	}
}
```

#### Hourly volume

To query email sending volume grouped by hour, useful for identifying traffic patterns, filter by `datetimeHour` (`Time!` timestamps in `YYYY-MM-DDTHH:MM:SSZ` format):

```graphql
query EmailSendingHourlyVolume($zoneTag: string!, $start: Time!, $end: Time!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailSendingAdaptiveGroups(
				filter: { datetimeHour_geq: $start, datetimeHour_leq: $end }
				limit: 10000
				orderBy: [datetimeHour_ASC]
			) {
				count
				dimensions {
					datetimeHour
					status
				}
			}
		}
	}
}
```

*Variablesjson*

```json
{
	"zoneTag": "<YOUR_ZONE_ID>",
	"start": "<START_DATETIME>",
	"end": "<END_DATETIME>"
}
```

#### Individual email events

To query individual email events for troubleshooting specific delivery issues, use the `emailSendingAdaptive` dataset and filter by `datetime` (`Time!` timestamps in `YYYY-MM-DDTHH:MM:SSZ` format):

```graphql
query RecentEmailEvents($zoneTag: string!, $start: Time!, $end: Time!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailSendingAdaptive(
				filter: { datetime_geq: $start, datetime_leq: $end }
				limit: 50
				orderBy: [datetime_DESC]
			) {
				datetime
				from
				to
				subject
				status
				eventType
				sendingDomain
				messageId
				errorCause
				errorDetail
				dkim
				dmarc
				spf
				isSpam
			}
		}
	}
}
```

*Variablesjson*

```json
{
	"zoneTag": "<YOUR_ZONE_ID>",
	"start": "<START_DATETIME>",
	"end": "<END_DATETIME>"
}
```

#### Spam complaints

To query spam complaints for a given date range, grouped by `date`, `sendingDomain`, and `provider`:

```graphql
query EmailComplaints($zoneTag: string!, $start: Date!, $end: Date!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailComplaintsAdaptiveGroups(
				filter: { date_geq: $start, date_leq: $end }
				limit: 10000
				orderBy: [date_DESC]
			) {
				count
				dimensions {
					date
					sendingDomain
					provider
				}
			}
		}
	}
}
```

#### Email routing operations

To query the count of routed emails for a given date range, grouped by `date` and `status`:

```graphql
query EmailRoutingByStatus($zoneTag: string!, $start: Date!, $end: Date!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailRoutingAdaptiveGroups(
				filter: { date_geq: $start, date_leq: $end }
				limit: 10000
				orderBy: [date_DESC]
			) {
				count
				dimensions {
					date
					status
				}
			}
		}
	}
}
```

#### Routing rule activity

To see which routing rules are matching emails, grouped by `ruleMatched` and `action`:

```graphql
query EmailRoutingRuleActivity($zoneTag: string!, $start: Date!, $end: Date!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailRoutingAdaptiveGroups(
				filter: { date_geq: $start, date_leq: $end }
				limit: 10000
				orderBy: [date_DESC]
			) {
				count
				dimensions {
					date
					ruleMatched
					action
				}
			}
		}
	}
}
```

#### Individual routing events

To query individual routing events for troubleshooting, use the `emailRoutingAdaptive` dataset and filter by `datetime` (`Time!` timestamps in `YYYY-MM-DDTHH:MM:SSZ` format):

```graphql
query RecentRoutingEvents($zoneTag: string!, $start: Time!, $end: Time!) {
	viewer {
		zones(filter: { zoneTag: $zoneTag }) {
			emailRoutingAdaptive(
				filter: { datetime_geq: $start, datetime_leq: $end }
				limit: 50
				orderBy: [datetime_DESC]
			) {
				datetime
				from
				to
				subject
				status
				action
				ruleMatched
				messageId
				errorDetail
				dkim
				dmarc
				spf
				isSpam
			}
		}
	}
}
```

*Variablesjson*

```json
{
	"zoneTag": "<YOUR_ZONE_ID>",
	"start": "<START_DATETIME>",
	"end": "<END_DATETIME>"
}
```

Note

The `*AdaptiveGroups` datasets support `Date` type filters (`date_geq`, `date_leq`, in `YYYY-MM-DD` format such as `2026-03-01`) for day-level filtering, and `Time` type filters (`datetimeHour_geq`, `datetime_geq`, and similar, in ISO 8601 / RFC 3339 format such as `2026-03-01T00:00:00Z`) for finer granularity. The `*Adaptive` (events) datasets use `Time` type filters (`datetime_geq`, `datetime_leq`). All five datasets retain metrics for 31 days.

## Next steps

- [Activity log](https://developers.cloudflare.com/email-service/observability/logs/) — view individual email activity in the dashboard.
- [Audit logs](https://developers.cloudflare.com/email-service/observability/audit-logs/) — track configuration changes.
- [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/) — full GraphQL API reference.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/observability/metrics-analytics/#page","headline":"Metrics and analytics","description":"Query Email Service sending metrics and delivery rates via the dashboard or GraphQL Analytics API.","url":"https://developers.cloudflare.com/email-service/observability/metrics-analytics/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/observability/metrics-analytics/og.png?v=4e1595332f3d6f1f","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
