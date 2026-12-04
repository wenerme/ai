---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Digital Experience Monitoring (DEX) tests, rules, remote captures, and fleet data from the command line using the Cloudflare CLI (cf).
title: DEX CLI commands
image: https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/og.png?v=332ea4536fbc6cbb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# DEX CLI commands

Use [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) `cf zero-trust dex` commands to manage DEX tests and rules, run remote captures and speed tests, and query fleet and test data from the command line. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloudflare DEX Read** permission (or **Cloudflare DEX Write** to make changes).

Note

`cf zero-trust dex` commands operate on remote Cloudflare resources only (`--local` is not supported).

- `--interval` on `tests create` and `tests update` must use the full `<hours>h<minutes>m<seconds>s` format, for example `0h30m0s`. `--dry-run` does not validate this value.
- Several list commands require `--page` and `--per-page`. Pagination metadata is written to standard error as a `result_info:` line. For details, refer to [Paginate results](https://developers.cloudflare.com/cf/get-started/resources/#paginate-results).
- `--from` and `--to` take ISO 8601 timestamps in UTC, for example `2026-01-01T00:00:00Z`.
- Pass `-f` ( `--force`) to `tests delete` and `rules delete` to skip the confirmation prompt in scripts, CI, or coding agents.

## `zero-trust dex tests`

Create and manage [synthetic tests](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/) that run from devices in your fleet. `tests update` replaces the whole test, so pass the test's current `name`, `data`, `interval`, and `enabled` values along with your changes. If you omit `--target-policies`, the test keeps its existing rules.

### `zero-trust dex tests create`

Create a DEX test.

```sh
cf zero-trust dex tests create [options]
```

- `--data-host` `string` required

  The desired endpoint to test.
- `--data-kind` `"http" | "traceroute"` required

  The type of test.
- `--data-method` `"GET"` The HTTP request method type.
- `--description` `string` Additional details about the test.
- `--enabled` `boolean` required

  Determines whether or not the test is active.
- `--interval` `string` required

  How often the test will run.
- `--name` `string` required

  The name of the DEX test. Must be unique.
- `--target-policies` `string` DEX rules targeted by this test. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string, "default"?: boolean, "name"?: string}]. ? marks optional keys.
- `--targeted` `boolean` The targeted field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust dex tests delete`

Delete a Device DEX test. Returns the remaining device dex tests for the account.

```sh
cf zero-trust dex tests delete <dex-test-id>
```

- `<DEX-TEST-ID>` `string` required

  Unique identifier for a DEX test.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust dex tests get`

Fetch a single DEX test.

```sh
cf zero-trust dex tests get <dex-test-id>
```

- `<DEX-TEST-ID>` `string` required

  Unique identifier for a DEX test.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex tests list`

Fetch all DEX tests.

```sh
cf zero-trust dex tests list [options]
```

- `--page` `number` Page number of paginated results.
- `--per-page` `number` Number of results per page.
- `--test-name` `string` Filter by test name.
- `--kind` `"http" | "traceroute"` Filter by test type.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex tests network-path get`

Get a breakdown of metrics by hop for individual traceroute test runs.

```sh
cf zero-trust dex tests network-path get <test-id> [options]
```

- `<TEST-ID>` `string` required

  Unique identifier for a specific test.
- `--device-id` `string` required

  Device to filter traceroute result runs to.
- `--from` `string` required

  Start time for aggregate metrics in ISO ms.
- `--to` `string` required

  End time for aggregate metrics in ISO ms.
- `--interval` `"minute" | "hour"` required

  Time interval for aggregate time slots.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex tests update`

Update a DEX test.

```sh
cf zero-trust dex tests update <dex-test-id> [options]
```

- `<DEX-TEST-ID>` `string` required

  Unique identifier for a DEX test.
- `--data-host` `string` required

  The desired endpoint to test.
- `--data-kind` `"http" | "traceroute"` required

  The type of test.
- `--data-method` `"GET"` The HTTP request method type.
- `--description` `string` Additional details about the test.
- `--enabled` `boolean` required

  Determines whether or not the test is active.
- `--interval` `string` required

  How often the test will run.
- `--name` `string` required

  The name of the DEX test. Must be unique.
- `--target-policies` `string` DEX rules targeted by this test. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string, "default"?: boolean, "name"?: string}]. ? marks optional keys.
- `--targeted` `boolean` The targeted field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust dex rules`

Create and manage [DEX rules](https://developers.cloudflare.com/cloudflare-one/insights/dex/rules/) that scope tests to groups of users and devices. `rules get` returns `targeted_tests`, the tests that use the rule.

### `zero-trust dex rules create`

Create a DEX Rule.

```sh
cf zero-trust dex rules create [options]
```

- `--description` `string` The description field
- `--match` `string` required

  The wirefilter expression to match.
- `--name` `string` required

  The name of the Rule.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust dex rules delete`

Delete a DEX Rule.

```sh
cf zero-trust dex rules delete <rule-id>
```

- `<RULE-ID>` `string` required

  Unique identifier of the rule.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust dex rules get`

Get details for a DEX Rule.

```sh
cf zero-trust dex rules get <rule-id>
```

- `<RULE-ID>` `string` required

  Unique identifier of the rule.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex rules list`

List DEX Rules.

```sh
cf zero-trust dex rules list [options]
```

- `--page` `number` required

  Page number of paginated results.
- `--per-page` `number` required

  Number of results per page.
- `--sort-order` `"ASC" | "DESC"` Sort direction for sort\_by property.
- `--sort-by` `"name" | "created_at" | "updated_at"` Which property to sort results by.
- `--name` `string` Filter results by rule name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex rules update`

Update a DEX Rule.

```sh
cf zero-trust dex rules update <rule-id> [options]
```

- `<RULE-ID>` `string` required

  Unique identifier of the rule.
- `--description` `string` The description field
- `--match` `string` The wirefilter expression to match.
- `--name` `string` The name of the Rule.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust dex commands`

Run [remote captures](https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/) and [speed tests](https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/speed-test/) on devices, and check their status and quota.

### `zero-trust dex commands create`

Initiate commands for up to 10 devices per account.

```sh
cf zero-trust dex commands create [options]
```

- `--commands` `string` required

  List of device-level commands to execute. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"device\_id": string, "type": "pcap" | "speed-test" | "warp-diag", "user\_email": string, "args"?: {...}, "registration\_id"?: string}]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust dex commands eligible-devices list`

List devices with WARP client support for remote captures which have been connected in the last 1 hour.

```sh
cf zero-trust dex commands eligible-devices list [options]
```

- `--page` `number` required

  Page number of paginated results.
- `--per-page` `number` required

  Number of results per page.
- `--search` `string` Filter devices by name or email.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex commands list`

Retrieves a paginated list of commands issued to devices under the specified account, optionally filtered by time range, device, or other parameters

```sh
cf zero-trust dex commands list [options]
```

- `--page` `number` required

  Page number of paginated results.
- `--per-page` `number` required

  Number of results per page.
- `--from` `string` Start time for the query in ISO (RFC3339 - ISO 8601) format.
- `--to` `string` End time for the query in ISO (RFC3339 - ISO 8601) format.
- `--device-id` `string` Unique identifier for a device.
- `--user-email` `string` Email tied to the device.
- `--command-type` `"pcap" | "speed-test" | "warp-diag"` Optionally filter executed commands by command type.
- `--status` `"PENDING_EXEC" | "PENDING_UPLOAD" | "SUCCESS" | "FAILED"` Optionally filter executed commands by status.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex commands quota get`

Retrieves the current quota usage and limits for device commands within a specific account, including the time when the quota will reset

```sh
cf zero-trust dex commands quota get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex commands results get`

Downloads artifacts for an executed command. Bulk downloads are not supported

```sh
cf zero-trust dex commands results get <filename> [options]
```

- `<FILENAME>` `string` required

  The name of the file to be downloaded, including the `.zip` extension.
- `--command-id` `string` required

  Unique identifier for command.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

## `zero-trust dex test-results`

Get detailed results, percentiles, and network paths for individual [tests](https://developers.cloudflare.com/cloudflare-one/insights/dex/tests/view-results/).

### `zero-trust dex test-results http get`

Get test details and aggregate performance metrics for an http test for a given time period between 1 hour and 7 days.

```sh
cf zero-trust dex test-results http get <test-id> [options]
```

- `<TEST-ID>` `string` required

  Unique identifier for a specific test.
- `--device-id` `string` Optionally filter result stats to a specific device(s). Cannot be used in combination with colo param.
- `--from` `string` required

  Start time for aggregate metrics in ISO ms.
- `--to` `string` required

  End time for aggregate metrics in ISO ms.
- `--interval` `"minute" | "hour"` required

  Time interval for aggregate time slots.
- `--colo` `string` Optionally filter result stats to a Cloudflare colo. Cannot be used in combination with deviceId param.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex test-results http percentiles get`

Get percentiles for an http test for a given time period between 1 hour and 7 days.

```sh
cf zero-trust dex test-results http percentiles get <test-id> [options]
```

- `<TEST-ID>` `string` required

  Unique identifier for a specific test.
- `--device-id` `string` Optionally filter result stats to a specific device(s). Cannot be used in combination with colo param.
- `--from` `string` required

  Start time for the query in ISO (RFC3339 - ISO 8601) format.
- `--to` `string` required

  End time for the query in ISO (RFC3339 - ISO 8601) format.
- `--colo` `string` Optionally filter result stats to a Cloudflare colo. Cannot be used in combination with deviceId param.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex test-results traceroute get`

Get test details and aggregate performance metrics for a traceroute test for a given time period between 1 hour and 7 days.

```sh
cf zero-trust dex test-results traceroute get <test-id> [options]
```

- `<TEST-ID>` `string` required

  Unique identifier for a specific test.
- `--device-id` `string` Optionally filter result stats to a specific device(s). Cannot be used in combination with colo param.
- `--from` `string` required

  Start time for aggregate metrics in ISO ms.
- `--to` `string` required

  End time for aggregate metrics in ISO ms.
- `--interval` `"minute" | "hour"` required

  Time interval for aggregate time slots.
- `--colo` `string` Optionally filter result stats to a Cloudflare colo. Cannot be used in combination with deviceId param.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex test-results traceroute network-path get`

Get a breakdown of hops and performance metrics for a specific traceroute test run

```sh
cf zero-trust dex test-results traceroute network-path get <test-result-id>
```

- `<TEST-RESULT-ID>` `string` required

  Unique identifier for a specific traceroute test.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex test-results traceroute percentiles get`

Get percentiles for a traceroute test for a given time period between 1 hour and 7 days.

```sh
cf zero-trust dex test-results traceroute percentiles get <test-id> [options]
```

- `<TEST-ID>` `string` required

  Unique identifier for a specific test.
- `--device-id` `string` Optionally filter result stats to a specific device(s). Cannot be used in combination with colo param.
- `--from` `string` required

  Start time for the query in ISO (RFC3339 - ISO 8601) format.
- `--to` `string` required

  End time for the query in ISO (RFC3339 - ISO 8601) format.
- `--colo` `string` Optionally filter result stats to a Cloudflare colo. Cannot be used in combination with deviceId param.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust dex overview`

Get availability and response time summaries across all tests.

### `zero-trust dex overview tests list`

List DEX tests with overview metrics.

```sh
cf zero-trust dex overview tests list [options]
```

- `--colo` `string` Optionally filter result stats to a Cloudflare colo. Cannot be used in combination with deviceId param.
- `--test-name` `string` Optionally filter results by test name.
- `--device-id` `string` Optionally filter result stats to a specific device(s). Cannot be used in combination with colo param.
- `--registration-id` `string` Optionally filter results to a specific device registration. Must be used in combination with a single deviceId.
- `--page` `number` Page number of paginated results
- `--per-page` `number` Number of items per page
- `--kind` `"http" | "traceroute"` Filter by test type.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex overview tests unique-devices get`

Returns unique count of devices that have run synthetic application monitoring tests in the past 7 days.

```sh
cf zero-trust dex overview tests unique-devices get [options]
```

- `--test-name` `string` Optionally filter results by test name.
- `--device-id` `string` Optionally filter result stats to a specific device(s). Cannot be used in combination with colo param.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust dex devices`

Get [fleet status and device monitoring](https://developers.cloudflare.com/cloudflare-one/insights/dex/monitoring/) data for your fleet or for individual devices.

### `zero-trust dex devices aggregates live get`

Get details for live (up to 60 minutes) devices using WARP.

```sh
cf zero-trust dex devices aggregates live get [options]
```

- `--since-minutes` `number` required

  Number of minutes before current time.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex devices aggregates over-time get`

Get aggregate details for devices using WARP, up to 7 days.

```sh
cf zero-trust dex devices aggregates over-time get [options]
```

- `--to` `string` required

  End of the time range to query. Timestamp can be provided in ISO 8601 datetime format or milliseconds since epoch.
- `--from` `string` required

  Start of the time range to query. Timestamp can be provided in ISO 8601 datetime format or milliseconds since epoch.
- `--colo` `string` Cloudflare colo airport code.
- `--device-id` `string` Device-specific ID, given as UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex devices get`

Get the latest status of a device given device\_id from the device\_state table.

```sh
cf zero-trust dex devices get <device-id> [options]
```

- `<DEVICE-ID>` `string` required

  Device-specific ID, given as UUID.
- `--since-minutes` `number` required

  Number of minutes before current time.
- `--time-now` `string` Current time in ISO format.
- `--colo` `string` List of data centers to filter results.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex devices list`

List details of devices using WARP.

```sh
cf zero-trust dex devices list [options]
```

- `--to` `string` required

  End of the time range to query. Timestamp can be provided in ISO 8601 datetime format or milliseconds since epoch.
- `--from` `string` required

  Start of the time range to query. Timestamp can be provided in ISO 8601 datetime format or milliseconds since epoch.
- `--page` `number` required

  Page number of paginated results.
- `--per-page` `number` required

  Number of results per page.
- `--sort-by` `"colo" | "device_id" | "mode" | "platform" | "status" | "timestamp" | "version"` Dimension to sort results by.
- `--colo` `string` Cloudflare colo airport code.
- `--device-id` `string` Device-specific ID, given as UUID.
- `--device-mode` `string` The mode under which the WARP client is run.
- `--status` `string` Network status.
- `--platform` `string` Operating system.
- `--warp-version` `string` WARP client version.
- `--source` `"last_seen" | "hourly" | "raw"` Source:
  - `hourly` - device details aggregated hourly, up to 7 days prior
  - `last_seen` - device details, up to 60 minutes prior. Time windows exceeding 60 minutes will be rejected from June 1st, 2026. Please use 'hourly' or 'raw' instead for longer time ranges.
  - `raw` - device details, up to 7 days prior
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust dex devices over-time get`

Get time-bucketed status metrics for a specific device.

```sh
cf zero-trust dex devices over-time get <device-id> [options]
```

- `<DEVICE-ID>` `string` required

  Device-specific ID, given as UUID.
- `--from` `string` required

  Start of the time range to query. Timestamp can be provided in ISO 8601 datetime format or milliseconds since epoch.
- `--to` `string` required

  End of the time range to query. Timestamp can be provided in ISO 8601 datetime format or milliseconds since epoch.
- `--interval` `"minute" | "hour"` required

  Time interval for aggregate time slots.
- `--colo` `string` List of data centers to filter results.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust dex isps`

List the ISPs a device has connected through, for [IP visibility](https://developers.cloudflare.com/cloudflare-one/insights/dex/ip-visibility/).

### `zero-trust dex isps list`

List ISP information observed for a specific device during traceroute tests.

```sh
cf zero-trust dex isps list [options]
```

- `--device-id` `string` required

  Device-specific ID, given as UUID.
- `--page` `number` Page number of paginated results. Mutually exclusive with cursor.
- `--per-page` `number` required

  Number of items per page
- `--cursor` `string` Cursor for cursor-based pagination. Mutually exclusive with page.
- `--sort-by` `"time_start"` The field to sort results by.
- `--sort-order` `"ASC" | "DESC"` The order to sort results.
- `--from` `string` Start time for the query in ISO 8601 format.
- `--to` `string` End time for the query in ISO 8601 format.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust dex warp-change-events`

List Cloudflare One Client configuration changes and on/off toggle events by device.

### `zero-trust dex warp-change-events list`

List WARP configuration and enablement toggle change events by device.

```sh
cf zero-trust dex warp-change-events list [options]
```

- `--page` `number` required

  Page number of paginated results.
- `--per-page` `number` required

  Number of results per page.
- `--from` `string` required

  Start time for the query in ISO (RFC3339 - ISO 8601) format.
- `--to` `string` required

  End time for the query in ISO (RFC3339 - ISO 8601) format.
- `--type` `"config" | "toggle"` Filter events by type 'config' or 'toggle'.
- `--toggle` `"on" | "off"` Filter events by type toggle value. Applicable to type='toggle' events only.
- `--config-name` `string` Filter events by WARP configuration name changed from or to. Applicable to type='config' events only.
- `--account-name` `string` Filter events by account name.
- `--sort-order` `"ASC" | "DESC"` Sort response by event timestamp.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust dex colos`

List Cloudflare data centers, sorted by how many of your devices connected to each during a time period. Data centers without traffic are listed after them alphabetically.

### `zero-trust dex colos list`

List Cloudflare colos that account's devices were connected to during a time period, sorted by usage starting from the most used colo. Colos without traffic are also returned and sorted alphabetically.

```sh
cf zero-trust dex colos list [options]
```

- `--from` `string` required

  Start time for connection period in ISO (RFC3339 - ISO 8601) format.
- `--to` `string` required

  End time for connection period in ISO (RFC3339 - ISO 8601) format.
- `--sort-by` `"fleet-status-usage" | "application-tests-usage"` Type of usage that colos should be sorted by. If unspecified, returns all Cloudflare colos sorted alphabetically.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/#page","headline":"DEX CLI commands","description":"Manage Digital Experience Monitoring (DEX) tests, rules, remote captures, and fleet data from the command line using the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/og.png?v=332ea4536fbc6cbb","dateModified":"2026-12-04","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
