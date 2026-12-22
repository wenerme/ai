---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage devices, device posture, and device settings with the Cloudflare CLI (cf).
title: Device CLI commands
image: https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/og.png?v=2d5ffff07c7904b0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Device CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) to manage devices, device posture, and device settings. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Read** permission (or **Zero Trust Write** to make changes).

Note

`cf zero-trust devices` commands operate on remote Cloudflare resources only (`--local` is not supported).

- `cf` does not yet support [device profiles](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/), [Split Tunnels](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/), [Local Domain Fallback](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/local-domains/), or revoking and unrevoking device registrations. Use the dashboard or the API for these tasks.
- `posture rules update` and `networks update` replace the whole object. Pass the current `--name`, `--type`, `--match`, and all `--input-*` or `--network-config-*` values along with your changes. Values that you omit are removed.
- `settings update`, `ip-profiles update`, `deployment-groups update`, and `posture integrations update` only change the values that you pass.
- `devices list` and `registrations list` return one page of results. Pagination metadata, including the `cursor` for the next page, is written to standard error as a `result_info:` line. For details, refer to [Paginate results](https://developers.cloudflare.com/cf/get-started/resources/#paginate-results).
- Pass `-f` ( `--force`) to `delete` and `bulk-delete` commands to skip the confirmation prompt in scripts, CI, or coding agents.

## `zero-trust devices`

List, inspect, tag, and delete the physical devices enrolled in your Zero Trust organization. Deleting a device also deletes all of its [device registrations](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/device-registration/).

### `zero-trust devices list`

Lists WARP devices.

```sh
cf zero-trust devices list [options]
```

- `--cursor` `string` Opaque token indicating the starting position when requesting the next set of records. A cursor value can be obtained from the result\_info.cursor field in the response.
- `--sort-by` `"name" | "id" | "client_version" | "last_seen_user.email" | "last_seen_at" | "active_registrations" | "created_at"` The device field to order results by.
- `--sort-order` `"asc" | "desc"` Sort direction.
- `--last-seen-user-email` `string` Filter by the last seen user's email.
- `--seen-after` `string` Filter by the last\_seen timestamp - returns only devices last seen after this timestamp.
- `--seen-before` `string` Filter by the last\_seen timestamp - returns only devices last seen before this timestamp.
- `--per-page` `number` The maximum number of devices to return in a single response.
- `--search` `string` Search by device details.
- `--active-registrations` `"include" | "only" | "exclude"` Include or exclude devices with active registrations. The default is "only" - return only devices with active registrations.
- `--has-registration-type` `"warp" | "browser_extension"` Filter by the type of active registration associated with the device.
- `--id` `string` Filter by a one or more device IDs.
- `--tag` `string` Filter by one or more device tags in key:value format. Devices must match all provided tags.
- `--last-seen-registration-policy-id` `string` Filter by the ID of the device settings profile assigned to the device registration.
- `--include` `string` Comma-separated list of additional information that should be included in the device response. Supported values are: "last\_seen\_registration.policy".
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices get`

Fetches a single WARP device.

```sh
cf zero-trust devices get <device-id> [options]
```

- `<DEVICE-ID>` `string` required

  Device ID
- `--include` `string` Comma-separated list of additional information that should be included in the device response. Supported values are: "last\_seen\_registration.policy".
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices update`

Updates properties of a WARP device.

```sh
cf zero-trust devices update <device-id> [options]
```

- `<DEVICE-ID>` `string` required

  Device ID
- `--tags` `string` Replaces all tags assigned to the physical device. An empty object removes all tags. Provide as a JSON object. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust devices delete`

Deletes a WARP device.

```sh
cf zero-trust devices delete <device-id>
```

- `<DEVICE-ID>` `string` required

  Device ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

## `zero-trust devices registrations`

List, inspect, and delete [device registrations](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/device-registration/), and retrieve [admin override codes](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#allow-admin-override-codes) for a registration. Each registration includes its `virtual_ipv4` and `virtual_ipv6` [device IPs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-ips/) and, when revoked, a `revoked_at` timestamp.

### `zero-trust devices registrations bulk-delete`

Deletes a list of WARP registrations.

```sh
cf zero-trust devices registrations bulk-delete [options]
```

- `--id` `string` required

  A list of registration IDs to delete.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices registrations delete`

Deletes a WARP registration.

```sh
cf zero-trust devices registrations delete <registration-id>
```

- `<REGISTRATION-ID>` `string` required

  Registration ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices registrations get`

Fetches a single WARP registration.

```sh
cf zero-trust devices registrations get <registration-id> [options]
```

- `<REGISTRATION-ID>` `string` required

  Registration ID
- `--include` `string` Comma-separated list of additional information that should be included in the registration response. Supported values are: "policy".
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices registrations list`

Lists WARP registrations.

```sh
cf zero-trust devices registrations list [options]
```

- `--user-id` `string` Filter by user ID.
- `--seen-after` `string` Filter by the last\_seen timestamp - returns only registrations last seen after this timestamp.
- `--seen-before` `string` Filter by the last\_seen timestamp - returns only registrations last seen before this timestamp.
- `--status` `"active" | "all" | "revoked"` Filter by registration status. Defaults to 'active'.
- `--registration-type` `"warp" | "browser_extension"` Filter by registration client type.
- `--per-page` `number` The maximum number of devices to return in a single response.
- `--search` `string` Filter by registration details.
- `--sort-by` `"id" | "user.name" | "user.email" | "last_seen_at" | "created_at"` The registration field to order results by.
- `--sort-order` `"asc" | "desc"` Sort direction.
- `--cursor` `string` Opaque token indicating the starting position when requesting the next set of records. A cursor value can be obtained from the result\_info.cursor field in the response.
- `--id` `string` Filter by registration ID.
- `--device-id` `string` Filter by WARP device ID.
- `--policy-id` `string` Filter by the ID of the device settings profile assigned to the registration.
- `--include` `string` Comma-separated list of additional information that should be included in the registration response. Supported values are: "policy".
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices registrations override-codes get`

Fetches one-time use admin override codes for a registration. This relies on the **Admin Override** setting being enabled in your device configuration.

```sh
cf zero-trust devices registrations override-codes get <registration-id>
```

- `<REGISTRATION-ID>` `string` required

  Registration ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust devices posture rules`

Create and manage [Cloudflare One Client checks](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/) and [service provider checks](https://developers.cloudflare.com/cloudflare-one/integrations/service-providers/). Set the check with `--type`, the operating systems it runs on with `--match` (for example, `--match '[{"platform":"windows"}]'`), and the check attributes with the `--input-*` options. `--schedule` sets the [polling frequency](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/#polling-frequency) and `--expiration` sets how long a posture result stays [valid](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/#expiration), for example `1h`.

### `zero-trust devices posture rules create`

Creates a new device posture rule.

```sh
cf zero-trust devices posture rules create [options]
```

- `--description` `string` The description of the device posture rule.
- `--expiration` `string` Sets the expiration time for a posture check result. If empty, the result remains valid until it is overwritten by new data from the WARP client.
- `--input-exists` `boolean` Whether or not file exists.
- `--input-operating-system` `"windows" | "linux" | "mac" | "android" | "ios" | "chromeos"` Variant descriptions:
  - `windows`, `linux`, `mac`: Operating system.
  - `android`, `ios`, `chromeos`, `windows`, `mac`, `linux`: Operating System.
- `--input-path` `string` Variant descriptions:
  - File path.
  - Path for the application.
- `--input-sha256` `string` SHA-256.
- `--input-thumbprint` `string` Signing certificate thumbprint.
- `--input-id` `string` Variant descriptions:
  - List ID.
  - UUID of Access List.
- `--input-domain` `string` Domain.
- `--input-operator` `"<" | "<=" | ">" | ">=" | "=="` Variant descriptions:
  - `&lt;`, `&lt;=`, `&gt;`, `&gt;=`, `==`: Operator.
  - `&lt;`, `&lt;=`, `&gt;`, `&gt;=`, `==`: Operator to evaluate risk\_level or eid\_last\_seen.
- `--input-os-distro-name` `string` Operating System Distribution Name (linux only).
- `--input-os-distro-revision` `string` Version of OS Distribution (linux only).
- `--input-os-version-extra` `string` Additional operating system version details. For Windows, the UBR (Update Build Revision). For Mac or iOS, the Product Version Extra. For Linux, the distribution name and version.
- `--input-version` `string` Variant descriptions:
  - Version of OS.
  - Version.
- `--input-enabled` `boolean` Enabled.
- `--input-check-disks` `string` List of volume names to be checked for encryption.
- `--input-require-all` `boolean` Whether to check all disks for encryption.
- `--input-certificate-id` `string` UUID of Cloudflare managed certificate.
- `--input-cn` `string` Variant descriptions:
  - Common Name that is protected by the certificate.
  - Certificate Common Name. This may include one or more variables in the ${ } notation. Only ${serial\_number} and ${hostname} are valid variables.
- `--input-check-private-key` `boolean` Confirm the certificate was not imported from another device. We recommend keeping this enabled unless the certificate was deployed without a private key.
- `--input-extended-key-usage` `string` List of values indicating purposes for which the certificate public key can be used.
- `--input-locations-paths` `string` List of paths to check for client certificate on linux.
- `--input-locations-trust-stores` `string` List of trust stores to check for client certificate.
- `--input-subject-alternative-names` `string` List of certificate Subject Alternative Names.
- `--input-system-extensions` `string` System extensions that count as antivirus software. The check passes if any listed system extension is activated and enabled. macOS only, and required when the rule matches the `mac` platform. Provide as a JSON array of objects. Shape: \[{"bundle\_id": string, "team\_id": string}].
- `--input-update-window-days` `number` Number of days that the antivirus should be updated within. Windows only.
- `--input-compliance-status` `"compliant" | "noncompliant" | "unknown" | "notapplicable" | "ingraceperiod" | "error" | "conflict" | "configmanager"` Compliance Status.
- `--input-connection-id` `string` Posture Integration ID.
- `--input-last-seen` `string` For more details on last seen, please refer to the Crowdstrike documentation.
- `--input-os` `string` Os Version.
- `--input-overall` `string` Overall.
- `--input-sensor-config` `string` SensorConfig.
- `--input-state` `"online" | "offline" | "unknown"` For more details on state, please refer to the Crowdstrike documentation.
- `--input-version-operator` `"<" | "<=" | ">" | ">=" | "=="` Version Operator.
- `--input-auth-state` `string` The set of Kolide device authentication states that pass the posture check. Device must match one of the specified states.
- `--input-count-operator` `"<" | "<=" | ">" | ">=" | "=="` Count Operator.
- `--input-issue-count` `string` The Number of Issues.
- `--input-eid-last-seen` `string` For more details on eid last seen, refer to the Tanium documentation.
- `--input-risk-level` `"low" | "medium" | "high" | "critical"` For more details on risk level, refer to the Tanium documentation.
- `--input-score-operator` `"<" | "<=" | ">" | ">=" | "=="` Score Operator.
- `--input-total-score` `number` For more details on total score, refer to the Tanium documentation.
- `--input-active-threats` `number` The Number of active threats.
- `--input-infected` `boolean` Whether device is infected.
- `--input-is-active` `boolean` Whether device is active.
- `--input-network-status` `"connected" | "disconnected" | "disconnecting" | "connecting"` Network status of device.
- `--input-operational-state` `"na" | "partially_disabled" | "auto_fully_disabled" | "fully_disabled" | "auto_partially_disabled" | "disabled_error" | "db_corruption"` Agent operational state.
- `--input-score` `number` A value between 0-100 assigned to devices set by the 3rd party posture provider.
- `--match` `string` The conditions that the client must match to run the rule. Provide as a JSON array of objects. Shape: \[{"platform"?: "windows" | "mac" | "linux" | ...more}]. ? marks optional keys.
- `--name` `string` required

  The name of the device posture rule.
- `--schedule` `string` Polling frequency for the WARP client posture check. Default: `5m` (poll every five minutes). Minimum: `1m`.
- `--type` `"file" | "application" | "tanium" | "gateway" | "warp" | "disk_encryption" | "serial_number" | "sentinelone" | "carbonblack" | "firewall" | "os_version" | "domain_joined" | "client_certificate" | "client_certificate_v2" | "antivirus" | "unique_client_id" | "kolide" | "tanium_s2s" | "crowdstrike_s2s" | "intune" | "workspace_one" | "sentinelone_s2s" | "custom_s2s"` required

  The type of device posture rule.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust devices posture rules delete`

Deletes a device posture rule.

```sh
cf zero-trust devices posture rules delete <rule-id>
```

- `<RULE-ID>` `string` required

  API UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices posture rules get`

Fetches a single device posture rule.

```sh
cf zero-trust devices posture rules get <rule-id>
```

- `<RULE-ID>` `string` required

  API UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices posture rules list`

Fetches device posture rules for a Zero Trust account.

```sh
cf zero-trust devices posture rules list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices posture rules update`

Updates a device posture rule.

```sh
cf zero-trust devices posture rules update <rule-id> [options]
```

- `<RULE-ID>` `string` required

  API UUID.
- `--description` `string` The description of the device posture rule.
- `--expiration` `string` Sets the expiration time for a posture check result. If empty, the result remains valid until it is overwritten by new data from the WARP client.
- `--input-exists` `boolean` Whether or not file exists.
- `--input-operating-system` `"windows" | "linux" | "mac" | "android" | "ios" | "chromeos"` Variant descriptions:
  - `windows`, `linux`, `mac`: Operating system.
  - `android`, `ios`, `chromeos`, `windows`, `mac`, `linux`: Operating System.
- `--input-path` `string` Variant descriptions:
  - File path.
  - Path for the application.
- `--input-sha256` `string` SHA-256.
- `--input-thumbprint` `string` Signing certificate thumbprint.
- `--input-id` `string` Variant descriptions:
  - List ID.
  - UUID of Access List.
- `--input-domain` `string` Domain.
- `--input-operator` `"<" | "<=" | ">" | ">=" | "=="` Variant descriptions:
  - `&lt;`, `&lt;=`, `&gt;`, `&gt;=`, `==`: Operator.
  - `&lt;`, `&lt;=`, `&gt;`, `&gt;=`, `==`: Operator to evaluate risk\_level or eid\_last\_seen.
- `--input-os-distro-name` `string` Operating System Distribution Name (linux only).
- `--input-os-distro-revision` `string` Version of OS Distribution (linux only).
- `--input-os-version-extra` `string` Additional operating system version details. For Windows, the UBR (Update Build Revision). For Mac or iOS, the Product Version Extra. For Linux, the distribution name and version.
- `--input-version` `string` Variant descriptions:
  - Version of OS.
  - Version.
- `--input-enabled` `boolean` Enabled.
- `--input-check-disks` `string` List of volume names to be checked for encryption.
- `--input-require-all` `boolean` Whether to check all disks for encryption.
- `--input-certificate-id` `string` UUID of Cloudflare managed certificate.
- `--input-cn` `string` Variant descriptions:
  - Common Name that is protected by the certificate.
  - Certificate Common Name. This may include one or more variables in the ${ } notation. Only ${serial\_number} and ${hostname} are valid variables.
- `--input-check-private-key` `boolean` Confirm the certificate was not imported from another device. We recommend keeping this enabled unless the certificate was deployed without a private key.
- `--input-extended-key-usage` `string` List of values indicating purposes for which the certificate public key can be used.
- `--input-locations-paths` `string` List of paths to check for client certificate on linux.
- `--input-locations-trust-stores` `string` List of trust stores to check for client certificate.
- `--input-subject-alternative-names` `string` List of certificate Subject Alternative Names.
- `--input-system-extensions` `string` System extensions that count as antivirus software. The check passes if any listed system extension is activated and enabled. macOS only, and required when the rule matches the `mac` platform. Provide as a JSON array of objects. Shape: \[{"bundle\_id": string, "team\_id": string}].
- `--input-update-window-days` `number` Number of days that the antivirus should be updated within. Windows only.
- `--input-compliance-status` `"compliant" | "noncompliant" | "unknown" | "notapplicable" | "ingraceperiod" | "error" | "conflict" | "configmanager"` Compliance Status.
- `--input-connection-id` `string` Posture Integration ID.
- `--input-last-seen` `string` For more details on last seen, please refer to the Crowdstrike documentation.
- `--input-os` `string` Os Version.
- `--input-overall` `string` Overall.
- `--input-sensor-config` `string` SensorConfig.
- `--input-state` `"online" | "offline" | "unknown"` For more details on state, please refer to the Crowdstrike documentation.
- `--input-version-operator` `"<" | "<=" | ">" | ">=" | "=="` Version Operator.
- `--input-auth-state` `string` The set of Kolide device authentication states that pass the posture check. Device must match one of the specified states.
- `--input-count-operator` `"<" | "<=" | ">" | ">=" | "=="` Count Operator.
- `--input-issue-count` `string` The Number of Issues.
- `--input-eid-last-seen` `string` For more details on eid last seen, refer to the Tanium documentation.
- `--input-risk-level` `"low" | "medium" | "high" | "critical"` For more details on risk level, refer to the Tanium documentation.
- `--input-score-operator` `"<" | "<=" | ">" | ">=" | "=="` Score Operator.
- `--input-total-score` `number` For more details on total score, refer to the Tanium documentation.
- `--input-active-threats` `number` The Number of active threats.
- `--input-infected` `boolean` Whether device is infected.
- `--input-is-active` `boolean` Whether device is active.
- `--input-network-status` `"connected" | "disconnected" | "disconnecting" | "connecting"` Network status of device.
- `--input-operational-state` `"na" | "partially_disabled" | "auto_fully_disabled" | "fully_disabled" | "auto_partially_disabled" | "disabled_error" | "db_corruption"` Agent operational state.
- `--input-score` `number` A value between 0-100 assigned to devices set by the 3rd party posture provider.
- `--match` `string` The conditions that the client must match to run the rule. Provide as a JSON array of objects. Shape: \[{"platform"?: "windows" | "mac" | "linux" | ...more}]. ? marks optional keys.
- `--name` `string` required

  The name of the device posture rule.
- `--schedule` `string` Polling frequency for the WARP client posture check. Default: `5m` (poll every five minutes). Minimum: `1m`.
- `--type` `"file" | "application" | "tanium" | "gateway" | "warp" | "disk_encryption" | "serial_number" | "sentinelone" | "carbonblack" | "firewall" | "os_version" | "domain_joined" | "client_certificate" | "client_certificate_v2" | "antivirus" | "unique_client_id" | "kolide" | "tanium_s2s" | "crowdstrike_s2s" | "intune" | "workspace_one" | "sentinelone_s2s" | "custom_s2s"` required

  The type of device posture rule.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust devices posture integrations`

Create and manage [service provider integrations](https://developers.cloudflare.com/cloudflare-one/integrations/service-providers/) that send device posture signals to Cloudflare. `posture integrations create` tests the credentials against the provider's API and fails if the provider cannot be reached or the credentials are not valid.

### `zero-trust devices posture integrations create`

Create a new device posture integration.

```sh
cf zero-trust devices posture integrations create [options]
```

- `--integration-config-api-url` `string` Variant descriptions:
  - The Workspace One API URL provided in the Workspace One Admin Dashboard.
  - The Crowdstrike API URL.
  - The Uptycs API URL.
  - The Tanium API URL.
  - The SentinelOne S2S API URL.
  - The Custom Device Posture Integration API URL.
- `--integration-config-auth-url` `string` The Workspace One Authorization URL depending on your region.
- `--integration-config-client-id` `string` Variant descriptions:
  - The Workspace One client ID provided in the Workspace One Admin Dashboard.
  - The Crowdstrike client ID.
  - The Intune client ID.
  - The Kolide client ID.
- `--integration-config-client-secret` `string` Variant descriptions:
  - The Workspace One client secret provided in the Workspace One Admin Dashboard.
  - The Crowdstrike client secret.
  - The Uptycs client secret.
  - The Intune client secret.
  - The Kolide client secret.
  - The Tanium client secret.
  - The SentinelOne S2S client secret.
- `--integration-config-customer-id` `string` Variant descriptions:
  - The Crowdstrike customer ID.
  - The Uptycs customer ID.
  - The Intune customer ID.
- `--integration-config-client-key` `string` The Uptycs client secret.
- `--integration-config-access-client-id` `string` Variant descriptions:
  - If present, this id will be passed in the `CF-Access-Client-ID` header when hitting the `api_url`.
  - This id will be passed in the `CF-Access-Client-ID` header when hitting the `api_url`.
- `--integration-config-access-client-secret` `string` Variant descriptions:
  - If present, this secret will be passed in the `CF-Access-Client-Secret` header when hitting the `api_url`.
  - This secret will be passed in the `CF-Access-Client-Secret` header when hitting the `api_url`.
- `--interval` `string` required

  The interval between each posture check with the third-party API. Use `m` for minutes (e.g. `5m`) and `h` for hours (e.g. `12h`).
- `--name` `string` required

  The name of the device posture integration.
- `--type` `"workspace_one" | "crowdstrike_s2s" | "uptycs" | "intune" | "kolide" | "tanium_s2s" | "sentinelone_s2s" | "custom_s2s"` required

  The type of device posture integration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust devices posture integrations delete`

Delete a configured device posture integration.

```sh
cf zero-trust devices posture integrations delete <integration-id>
```

- `<INTEGRATION-ID>` `string` required

  API UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices posture integrations get`

Fetches details for a single device posture integration.

```sh
cf zero-trust devices posture integrations get <integration-id>
```

- `<INTEGRATION-ID>` `string` required

  API UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices posture integrations list`

Fetches the list of device posture integrations for an account.

```sh
cf zero-trust devices posture integrations list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices posture integrations update`

Updates a configured device posture integration.

```sh
cf zero-trust devices posture integrations update <integration-id> [options]
```

- `<INTEGRATION-ID>` `string` required

  API UUID.
- `--integration-config-api-url` `string` Variant descriptions:
  - The Workspace One API URL provided in the Workspace One Admin Dashboard.
  - The Crowdstrike API URL.
  - The Uptycs API URL.
  - The Tanium API URL.
  - The SentinelOne S2S API URL.
  - The Custom Device Posture Integration API URL.
- `--integration-config-auth-url` `string` The Workspace One Authorization URL depending on your region.
- `--integration-config-client-id` `string` Variant descriptions:
  - The Workspace One client ID provided in the Workspace One Admin Dashboard.
  - The Crowdstrike client ID.
  - The Intune client ID.
  - The Kolide client ID.
- `--integration-config-client-secret` `string` Variant descriptions:
  - The Workspace One client secret provided in the Workspace One Admin Dashboard.
  - The Crowdstrike client secret.
  - The Uptycs client secret.
  - The Intune client secret.
  - The Kolide client secret.
  - The Tanium client secret.
  - The SentinelOne S2S client secret.
- `--integration-config-customer-id` `string` Variant descriptions:
  - The Crowdstrike customer ID.
  - The Uptycs customer ID.
  - The Intune customer ID.
- `--integration-config-client-key` `string` The Uptycs client secret.
- `--integration-config-access-client-id` `string` Variant descriptions:
  - If present, this id will be passed in the `CF-Access-Client-ID` header when hitting the `api_url`.
  - This id will be passed in the `CF-Access-Client-ID` header when hitting the `api_url`.
- `--integration-config-access-client-secret` `string` Variant descriptions:
  - If present, this secret will be passed in the `CF-Access-Client-Secret` header when hitting the `api_url`.
  - This secret will be passed in the `CF-Access-Client-Secret` header when hitting the `api_url`.
- `--interval` `string` The interval between each posture check with the third-party API. Use `m` for minutes (e.g. `5m`) and `h` for hours (e.g. `12h`).
- `--name` `string` The name of the device posture integration.
- `--type` `"workspace_one" | "crowdstrike_s2s" | "uptycs" | "intune" | "kolide" | "tanium_s2s" | "sentinelone_s2s" | "custom_s2s"` The type of device posture integration.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust devices networks`

Create and manage [managed networks](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/managed-networks/) that the Cloudflare One Client detects with a TLS endpoint.

### `zero-trust devices networks create`

Creates a new device managed network.

```sh
cf zero-trust devices networks create [options]
```

- `--network-config-sha256` `string` The SHA-256 hash of the TLS certificate presented by the host found at tls\_sockaddr. If absent, regular certificate verification (trusted roots, valid timestamp, etc) will be used to validate the certificate.
- `--network-config-tls-sockaddr` `string` required

  A network address of the form "host:port" that the WARP client will use to detect the presence of a TLS host.
- `--name` `string` required

  The name of the device managed network. This name must be unique.
- `--type` `"tls"` required

  The type of device managed network.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust devices networks delete`

Deletes a device managed network and fetches a list of the remaining device managed networks for an account.

```sh
cf zero-trust devices networks delete <network-id>
```

- `<NETWORK-ID>` `string` required

  API UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices networks get`

Fetches details for a single managed network.

```sh
cf zero-trust devices networks get <network-id>
```

- `<NETWORK-ID>` `string` required

  API UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices networks list`

Fetches a list of managed networks for an account.

```sh
cf zero-trust devices networks list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices networks update`

Updates a configured device managed network.

```sh
cf zero-trust devices networks update <network-id> [options]
```

- `<NETWORK-ID>` `string` required

  API UUID.
- `--network-config-sha256` `string` The SHA-256 hash of the TLS certificate presented by the host found at tls\_sockaddr. If absent, regular certificate verification (trusted roots, valid timestamp, etc) will be used to validate the certificate.
- `--network-config-tls-sockaddr` `string` A network address of the form "host:port" that the WARP client will use to detect the presence of a TLS host.
- `--name` `string` The name of the device managed network. This name must be unique.
- `--type` `"tls"` The type of device managed network.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust devices ip-profiles`

Create and manage [device IP profiles](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-ips/#create-an-ip-profile) that assign IPv4 subnets to devices based on user identity. Write the rules as a [wirefilter expression](https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/) in `--match`, for example `--match 'identity.email == "user@example.com"'`. To create the subnets, use [`cf network subnets warp create`](#cf-network-subnets-warp-create).

### `zero-trust devices ip-profiles create`

Creates a WARP Device IP profile. Currently, only IPv4 Device subnets can be associated.

```sh
cf zero-trust devices ip-profiles create [options]
```

- `--description` `string` An optional description of the Device IP profile.
- `--enabled` `boolean` default: true

  Whether the Device IP profile will be applied to matching devices.
- `--match` `string` required

  The wirefilter expression to match registrations. Available values: "identity.name", "identity.email", "identity.groups.id", "identity.groups.name", "identity.groups.email", "identity.saml\_attributes".
- `--name` `string` required

  A user-friendly name for the Device IP profile.
- `--precedence` `number` required

  The precedence of the Device IP profile. Lower values indicate higher precedence. Device IP profile will be evaluated in ascending order of this field.
- `--subnet-id` `string` required

  The ID of the Subnet.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust devices ip-profiles delete`

Delete a WARP Device IP profile.

```sh
cf zero-trust devices ip-profiles delete <profile-id>
```

- `<PROFILE-ID>` `string` required

  Profile ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices ip-profiles get`

Fetches a single WARP Device IP profile.

```sh
cf zero-trust devices ip-profiles get <profile-id>
```

- `<PROFILE-ID>` `string` required

  Profile ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices ip-profiles list`

Lists WARP Device IP profiles.

```sh
cf zero-trust devices ip-profiles list [options]
```

- `--page` `number` The page number to return.
- `--per-page` `number` The number of IP profiles to return per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices ip-profiles update`

Updates a WARP Device IP profile. Currently, only IPv4 Device subnets can be associated.

```sh
cf zero-trust devices ip-profiles update <profile-id> [options]
```

- `<PROFILE-ID>` `string` required

  Profile ID
- `--description` `string` An optional description of the Device IP profile.
- `--enabled` `boolean` Whether the Device IP profile is enabled.
- `--match` `string` The wirefilter expression to match registrations. Available values: "identity.name", "identity.email", "identity.groups.id", "identity.groups.name", "identity.groups.email", "identity.saml\_attributes".
- `--name` `string` A user-friendly name for the Device IP profile.
- `--precedence` `number` The precedence of the Device IP profile. Lower values indicate higher precedence. Device IP profile will be evaluated in ascending order of this field.
- `--subnet-id` `string` The ID of the Subnet.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `network subnets warp`

Create and manage the [device IP subnets](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-ips/) that device IP profiles assign addresses from.

### `network subnets warp create`

Create a WARP IP assignment subnet. Currently, only IPv4 subnets can be created. **Network constraints:** - The network must be within one of the following private IP ranges: - `10.0.0.0/8` (RFC 1918) - `172.16.0.0/12` (RFC 1918) - `192.168.0.0/16` (RFC 1918) - `100.64.0.0/10` (RFC 6598 - CGNAT) - The subnet must have a prefix length of `/24` or larger (e.g., `/16`, `/20`, `/24` are valid; `/25`, `/28` are not)

```sh
cf network subnets warp create [options]
```

- `--comment` `string` default:

  An optional description of the subnet.
- `--is-default-network` `boolean` default: false

  If `true`, this is the default subnet for the account. There can only be one default subnet per account.
- `--name` `string` required

  A user-friendly name for the subnet.
- `--network` `string` required

  The private IPv4 or IPv6 range defining the subnet, in CIDR notation.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `network subnets warp delete`

Delete a WARP IP assignment subnet. This operation is idempotent - deleting an already-deleted or non-existent subnet will return success with a null result.

```sh
cf network subnets warp delete <subnet-id>
```

- `<SUBNET-ID>` `string` required

  The UUID of the subnet.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `network subnets warp edit`

Updates a WARP IP assignment subnet. **Update constraints:** - The `network` field cannot be modified for WARP subnets. Only `name`, `comment`, and `is_default_network` can be updated. - IPv6 subnets cannot be updated

```sh
cf network subnets warp edit <subnet-id> [options]
```

- `<SUBNET-ID>` `string` required

  The UUID of the subnet.
- `--comment` `string` An optional description of the subnet.
- `--is-default-network` `boolean` If `true`, this is the default subnet for the account. There can only be one default subnet per account.
- `--name` `string` A user-friendly name for the subnet.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `network subnets warp get`

Get a WARP IP assignment subnet.

```sh
cf network subnets warp get <subnet-id>
```

- `<SUBNET-ID>` `string` required

  The UUID of the subnet.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust devices deployment-groups`

Create and manage [deployment groups](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/client-version-assignments/) that assign a target Cloudflare One Client version to devices in one or more device profiles.

### `zero-trust devices deployment-groups create`

Creates a new deployment group. Policy IDs must be unique across all deployment groups. This endpoint is in Beta.

```sh
cf zero-trust devices deployment-groups create [options]
```

- `--name` `string` required

  A user-friendly name for the deployment group.
- `--policy-ids` `string` Contains an optional list of policy IDs assigned to a group.
- `--version-config` `string` required

  Contains at least one version configuration. Provide as a JSON array of objects. Shape: \[{"target\_environment": (string | null), "version": string}].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust devices deployment-groups delete`

Deletes a deployment group. Associated policies no longer apply and devices stop receiving version targets. This endpoint is in Beta.

```sh
cf zero-trust devices deployment-groups delete <group-id>
```

- `<GROUP-ID>` `string` required

  Group ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices deployment-groups get`

Fetches a single deployment group by its ID. This endpoint is in Beta.

```sh
cf zero-trust devices deployment-groups get <group-id>
```

- `<GROUP-ID>` `string` required

  Group ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices deployment-groups list`

Lists all deployment groups for an account. Use deployment groups to assign target WARP client versions to specific devices. This endpoint is in Beta.

```sh
cf zero-trust devices deployment-groups list [options]
```

- `--page` `number` The page number to return.
- `--per-page` `number` The maximum number of deployment groups to return per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices deployment-groups update`

Updates a deployment group. Returns 409 if any newly added policy IDs already belong to another deployment group. This endpoint is in Beta.

```sh
cf zero-trust devices deployment-groups update <group-id> [options]
```

- `<GROUP-ID>` `string` required

  Group ID
- `--name` `string` A user-friendly name for the deployment group.
- `--policy-ids` `string` Replaces the entire list of policy IDs.
- `--version-config` `string` Replaces the entire version\_config array. Provide as a JSON array of objects. Shape: \[{"target\_environment": (string | null), "version": string}].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust devices client-versions`

List the Cloudflare One Client versions and target environments that you can assign in a deployment group.

### `zero-trust devices client-versions list`

Lists available WARP client versions for a specific target environment and release track. This endpoint is in Beta.

```sh
cf zero-trust devices client-versions list [options]
```

- `--target-environment` `string` required

  The target environment for the client version (e.g., windows, macos).
- `--release-track` `"ga" | "beta"` required

  The release track (ga for General Availability, beta for Beta releases).
- `--page` `number` The page number to return.
- `--per-page` `number` The maximum number of versions to return per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices client-versions target-environments list`

Retrieves a list of all available target environments with their display names. This endpoint is in Beta.

```sh
cf zero-trust devices client-versions target-environments list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust devices override-codes`

Generate device-specific and account-wide [uninstall codes](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/uninstall-protection/#generate-an-uninstall-code) for devices with uninstall protection turned on.

### `zero-trust devices override-codes create`

Generates an account-wide or device-specific uninstall protection override code.

```sh
cf zero-trust devices override-codes create [options]
```

- `--device-id` `string` Physical device ID. Required when scope is device and forbidden when scope is account.
- `--duration-hours` `number` required

  Number of hours for which the override code should remain valid.
- `--scope` `"account" | "device"` required

  Whether the code applies to every device in the account or one physical device.
- `--type` `"uninstall_protection"` required

  The feature that the override code applies to.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust devices settings`

Review and change [global device client settings](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#global-device-client-settings), such as the Gateway proxy, root certificate installation, unique device IPs, the admin override code timeout, and [External Emergency Disconnect](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/emergency-disconnect/#set-up-external-emergency-disconnect).

### `zero-trust devices settings delete`

Resets the current device settings for a Zero Trust account.

```sh
cf zero-trust devices settings delete
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust devices settings get`

Describes the current device settings for a Zero Trust account.

```sh
cf zero-trust devices settings get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices settings update`

Updates the device settings for a Zero Trust account.

```sh
cf zero-trust devices settings update [options]
```

- `--disable-for-time` `number` Sets the time limit, in seconds, that a user can use an override code to bypass WARP.
- `--external-emergency-signal-enabled` `boolean` Controls whether the external emergency disconnect feature is enabled.
- `--external-emergency-signal-fingerprint` `string` The SHA256 fingerprint (64 hexadecimal characters) of the HTTPS server certificate for the external\_emergency\_signal\_url. If provided, the WARP client will use this value to verify the server's identity. The device will ignore any response if the server's certificate fingerprint does not exactly match this value.
- `--external-emergency-signal-interval` `string` The interval at which the WARP client fetches the emergency disconnect signal, formatted as a duration string (e.g., "5m", "2m30s", "1h"). Minimum 30 seconds.
- `--external-emergency-signal-url` `string` The HTTPS URL from which to fetch the emergency disconnect signal. Must use HTTPS and have an IPv4 or IPv6 address as the host.
- `--gateway-proxy-enabled` `boolean` Enable gateway proxy filtering on TCP.
- `--gateway-udp-proxy-enabled` `boolean` Enable gateway proxy filtering on UDP.
- `--root-certificate-installation-enabled` `boolean` Enable installation of cloudflare managed root certificate.
- `--use-zt-virtual-ip` `boolean` Enable using CGNAT virtual IPv4.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust devices emergency-disconnect`

Check and change the [Disconnect the Cloudflare One Client on all devices](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#disconnect-the-cloudflare-one-client-on-all-devices) setting. `emergency-disconnect set --disconnect true` disconnects every Windows, macOS, and Linux device in your organization and requires the Super Administrator role.

### `zero-trust devices emergency-disconnect get`

Fetch the Global WARP disconnect state.

```sh
cf zero-trust devices emergency-disconnect get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust devices emergency-disconnect set`

Sets the Global WARP disconnect state.

```sh
cf zero-trust devices emergency-disconnect set [options]
```

- `--disconnect` `boolean` required

  Disconnects all devices on the account using Global WARP override.
- `--justification` `string` Reasoning for setting the Global WARP override state. This will be surfaced in the audit log.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/#page","headline":"Device CLI commands","description":"Manage devices, device posture, and device settings with the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/og.png?v=2d5ffff07c7904b0","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
