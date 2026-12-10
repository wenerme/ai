---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Gateway policies, resources, and settings with the Cloudflare CLI (cf).
title: Gateway CLI commands
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/og.png?v=32844b32bbd0315b
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Gateway CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) to manage Gateway policies, resources, and settings. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Read** permission (or **Zero Trust Write** to make changes).

Note

`cf zero-trust gateway` commands operate on remote Cloudflare resources only (`--local` is not supported).

- `rules create` creates policies with `--enabled false` by default. Unlike the dashboard, which turns on new policies, you must pass `--enabled true` for the policy to take effect.
- `rules update` replaces the whole policy. Pass the policy's current `--name`, `--action`, `--filters`, `--traffic`, `--identity`, `--device-posture`, `--enabled`, and rule settings along with your changes. Rule settings that you omit are removed.
- Rule settings such as block page, [isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#policy-settings), egress, and resolver options are individual `--rule-settings-*` flags. To pass settings that do not have a flag, pass the full request body as JSON to `--body`. If it is stored in `policy.json`, use `--body "$(cat policy.json)"`.
- `lists update` replaces all list items when you pass `--items`. To add or remove individual items, use `lists edit` with `--append` and `--remove`.
- `proxy-endpoints create` only exposes `--kind` as a flag. Pass the endpoint name and source IPs with `--body`.
- `configurations update` and `logging update` replace the whole configuration. To change individual settings, use `configurations edit`, which replaces only the settings groups that you pass, such as `block_page` or `browser_isolation`. Pass every value in a group that you want to keep, and run `configurations get` or `logging get` first to review the current values.
- Pass `-f` ( `--force`) to `delete` commands to skip the confirmation prompt in scripts, CI, or coding agents.

## `zero-trust gateway rules`

Create and manage Gateway [DNS](https://developers.cloudflare.com/cloudflare-one/traffic-controls/dns-policies/), [network](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/), [HTTP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/), [egress](https://developers.cloudflare.com/cloudflare-one/traffic-controls/egress-policies/), and [resolver](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/) policies. Set the policy type with `--filters` (`dns`, `l4`, `http`, `egress`, or `dns_resolver`) and write the conditions as [wirefilter expressions](https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/) in `--traffic`, `--identity`, and `--device-posture`.

### `zero-trust gateway rules create`

Create a new Zero Trust Gateway rule.

```sh
cf zero-trust gateway rules create [options]
```

- `--action` `"on" | "off" | "allow" | "block" | "scan" | "noscan" | "safesearch" | "ytrestricted" | "isolate" | "noisolate" | "override" | "l4_override" | "egress" | "resolve" | "quarantine" | "redirect" | "forward"` required

  Specify the action to perform when the associated traffic, identity, and device posture expressions either absent or evaluate to `true`.
- `--description` `string` default:

  Specify the rule description.
- `--device-posture` `string` default:

  Specify the wirefilter expression used for device posture check. The API automatically formats and sanitizes expressions before storing them. To prevent Terraform state drift, use the formatted expression returned in the API response. Reference a device-posture-section policy profile with expand("\<profile\_id>"). The profile must belong to the same account and support the rule's filters.
- `--enabled` `boolean` default: false

  Specify whether the rule is enabled.
- `--expiration-duration` `number` Defines the default duration a policy active in minutes. Must set in order to use the `reset_expiration` endpoint on this rule.
- `--expiration-expires-at` `string` The expiration.expires\_at field
- `--filters` `string` Specify the protocol or layer to evaluate the traffic, identity, and device posture expressions. Can only contain a single value.
- `--identity` `string` default:

  Specify the wirefilter expression used for identity matching. The API automatically formats and sanitizes expressions before storing them. To prevent Terraform state drift, use the formatted expression returned in the API response. Reference an identity-section policy profile with expand("\<profile\_id>"). The profile must belong to the same account and support the rule's filters.
- `--name` `string` required

  Specify the rule name.
- `--precedence` `number` Set the order of your rules. Lower values indicate higher precedence. At each processing phase, evaluate applicable rules in ascending order of this value. Refer to [Order of enforcement](http://developers.cloudflare.com/learning-paths/secure-internet-traffic/understand-policies/order-of-enforcement/#manage-precedence-with-terraform) to manage precedence via Terraform.
- `--rule-settings-add-headers` `string` Add custom headers to allowed requests as key-value pairs. Use header names as keys that map to arrays of header values. Header values may contain `@{selector.name}` variable references that are interpolated at the edge. Use `@@{` to escape a literal `@{`. A maximum of 20 header operations (add + set + delete) is allowed per policy. Each header name may not exceed 256 bytes and each header value may not exceed 4 KB. Settable only for `http` rules with the action set to `allow`. Provide as a JSON object. Shape: {"\<key>": \[string]}.
- `--rule-settings-allow-child-bypass` `boolean` Set to enable MSP children to bypass this rule. Only parent MSP accounts can set this. this rule. Settable for all types of rules.
- `--rule-settings-biso-admin-controls-copy` `"enabled" | "disabled" | "remote_only"` Configure copy behavior. If set to remote\_only, users cannot copy isolated content from the remote browser to the local clipboard. If this field is absent, copying remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-dcp` `boolean` Set to false to enable copy-pasting. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-dd` `boolean` Set to false to enable downloading. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-dk` `boolean` Set to false to enable keyboard usage. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-download` `"enabled" | "disabled" | "remote_only"` Configure download behavior. When set to remote\_only, users can view downloads but cannot save them. If this field is absent, downloading remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-dp` `boolean` Set to false to enable printing. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-du` `boolean` Set to false to enable uploading. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-keyboard` `"enabled" | "disabled" | "enable_read_only_actions"` Configure keyboard usage behavior. When set to enable\_read\_only\_actions, only approved browser commands (find, copy, print, zoom, and select-all) may execute; other keyboard input is blocked from reaching the page. Copy and print remain subject to their independent controls. If this field is absent, keyboard usage remains enabled. Applies only when version == "v2". The enable\_read\_only\_actions value requires an explicit version of "v2".
- `--rule-settings-biso-admin-controls-paste` `"enabled" | "disabled" | "remote_only"` Configure paste behavior. If set to remote\_only, users cannot paste content from the local clipboard into isolated pages. If this field is absent, pasting remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-printing` `"enabled" | "disabled"` Configure print behavior. Default, Printing is enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-upload` `"enabled" | "disabled"` Configure upload behavior. If this field is absent, uploading remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-version` `"v1" | "v2"` Indicate which version of the browser isolation controls should apply.
- `--rule-settings-biso-admin-controls-wm-id` `string` Specify the watermark ID (UUID) to apply to the isolated browser session. When present, enables watermark rendering in the isolated browser.
- `--rule-settings-block-page-include-context` `boolean` Specify whether to pass the context information as query parameters.
- `--rule-settings-block-page-target-uri` `string` Specify the URI to which the user is redirected.
- `--rule-settings-block-page-enabled` `boolean` Enable the custom block page. Settable only for `dns` rules with action `block`.
- `--rule-settings-block-reason` `string` Explain why the rule blocks the request. The custom block page shows this text (if enabled). Settable only for `dns`, `l4`, and `http` rules when the action set to `block`.
- `--rule-settings-bypass-parent-rule` `boolean` Set to enable MSP accounts to bypass their parent's rules. Only MSP child accounts can set this. Settable for all types of rules.
- `--rule-settings-check-session-duration` `string` Sets the required session freshness threshold. The API returns a normalized version of this value.
- `--rule-settings-check-session-enforce` `boolean` Enable session enforcement.
- `--rule-settings-delete-headers` `string` Remove headers from allowed requests by name. A maximum of 20 header operations (add + set + delete) is allowed per policy. Each header name may not exceed 256 bytes. Settable only for `http` rules with the action set to `allow`.
- `--rule-settings-dns-resolvers-ipv4` `string` The rule\_settings.dns\_resolvers.ipv4 field. Provide as a JSON array of objects. Shape: \[{"ip": string, "port"?: number, "route\_through\_private\_network"?: boolean, "vnet\_id"?: string}]. ? marks optional keys.
- `--rule-settings-dns-resolvers-ipv6` `string` The rule\_settings.dns\_resolvers.ipv6 field. Provide as a JSON array of objects. Shape: \[{"ip": string, "port"?: number, "route\_through\_private\_network"?: boolean, "vnet\_id"?: string}]. ? marks optional keys.
- `--rule-settings-egress-ipv4` `string` Specify the IPv4 address to use for egress.
- `--rule-settings-egress-ipv4-fallback` `string` Specify the fallback IPv4 address to use for egress when the primary IPv4 fails. Set '0.0.0.0' to indicate local egress via WARP IPs.
- `--rule-settings-egress-ipv6` `string` Specify the IPv6 range to use for egress.
- `--rule-settings-forensic-copy-enabled` `boolean` Enable sending the copy to storage.
- `--rule-settings-forward-worker-id` `string` Specify the public Worker ID of the target Worker.
- `--rule-settings-ignore-cname-category-matches` `boolean` Ignore category matches at CNAME domains in a response. When off, evaluate categories in this rule against all CNAME domain categories in the response. Settable only for `dns` and `dns_resolver` rules.
- `--rule-settings-insecure-disable-dnssec-validation` `boolean` Specify whether to disable DNSSEC validation (for Allow actions) \[INSECURE]. Settable only for `dns` rules.
- `--rule-settings-ip-categories` `boolean` Enable IPs in DNS resolver category blocks. The system blocks only domain name categories unless you enable this setting. Settable only for `dns` and `dns_resolver` rules.
- `--rule-settings-ip-indicator-feeds` `boolean` Indicates whether to include IPs in DNS resolver indicator feed blocks. Default, indicator feeds block only domain names. Settable only for `dns` and `dns_resolver` rules.
- `--rule-settings-l4override-ip` `string` Defines the IPv4 or IPv6 address.
- `--rule-settings-l4override-port` `number` Defines a port number to use for TCP/UDP overrides.
- `--rule-settings-notification-settings-enabled` `boolean` Enable notification.
- `--rule-settings-notification-settings-include-context` `boolean` Indicates whether to pass the context information as query parameters.
- `--rule-settings-notification-settings-msg` `string` Customize the message shown in the notification.
- `--rule-settings-notification-settings-support-url` `string` Defines an optional URL to direct users to additional information. If unset, the notification opens a block page.
- `--rule-settings-override-host` `string` Defines a hostname for override, for the matching DNS queries. Settable only for `dns` rules with the action set to `override`.
- `--rule-settings-override-ips` `string` Defines a an IP or set of IPs for overriding matched DNS queries. Settable only for `dns` rules with the action set to `override`.
- `--rule-settings-payload-log-enabled` `boolean` Enable DLP payload logging for this rule.
- `--rule-settings-quarantine-file-types` `string` Specify the types of files to sandbox.
- `--rule-settings-redirect-include-context` `boolean` Specify whether to pass the context information as query parameters.
- `--rule-settings-redirect-preserve-path-and-query` `boolean` Specify whether to append the path and query parameters from the original request to target\_uri.
- `--rule-settings-redirect-target-uri` `string` Specify the URI to which the user is redirected.
- `--rule-settings-resolve-dns-internally-fallback` `"none" | "public_dns"` Specify the fallback behavior to apply when the internal DNS response code differs from 'NOERROR' or when the response data contains only CNAME records for 'A' or 'AAAA' queries.
- `--rule-settings-resolve-dns-internally-view-id` `string` Specify the internal DNS view identifier to pass to the internal DNS service.
- `--rule-settings-resolve-dns-through-cloudflare` `boolean` Enable to send queries that match the policy to Cloudflare's default 1.1.1.1 DNS resolver. Cannot set when 'dns\_resolvers' specified or 'resolve\_dns\_internally' is set. Only valid when a rule's action set to 'resolve'. Settable only for `dns_resolver` rules.
- `--rule-settings-set-headers` `string` Replace existing headers on allowed requests with the specified key-value pairs. If a header does not exist, it is added. Header values may contain `@{selector.name}` variable references that are interpolated at the edge. Use `@@{` to escape a literal `@{`. A maximum of 20 header operations (add + set + delete) is allowed per policy. Each header name may not exceed 256 bytes and each header value may not exceed 4 KB. Settable only for `http` rules with the action set to `allow`. Provide as a JSON object. Shape: {"\<key>": \[string]}.
- `--rule-settings-untrusted-cert-action` `"pass_through" | "block" | "error"` Defines the action performed when an untrusted certificate seen. The default action an error with HTTP code 526.
- `--schedule-fri` `string` Specify the time intervals when the rule is active on Fridays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Fridays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-mon` `string` Specify the time intervals when the rule is active on Mondays, in the increasing order from 00:00-24:00(capped at maximum of 6 time splits). If this parameter omitted, the rule is deactivated on Mondays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-sat` `string` Specify the time intervals when the rule is active on Saturdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Saturdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-sun` `string` Specify the time intervals when the rule is active on Sundays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Sundays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-thu` `string` Specify the time intervals when the rule is active on Thursdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Thursdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-time-zone` `string` Specify the time zone for rule evaluation. When a [valid time zone city name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List) is provided, Gateway always uses the current time for that time zone. When this parameter is omitted, Gateway uses the time zone determined from the user's IP address. Colo time zone is used when the user's IP address does not resolve to a location.
- `--schedule-tue` `string` Specify the time intervals when the rule is active on Tuesdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Tuesdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-wed` `string` Specify the time intervals when the rule is active on Wednesdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Wednesdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--traffic` `string` default:

  Specify the wirefilter expression used for traffic matching. The API automatically formats and sanitizes expressions before storing them. To prevent Terraform state drift, use the formatted expression returned in the API response. Reference a traffic-section policy profile with expand("\<profile\_id>"). The profile must belong to the same account and support the rule's filters.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway rules delete`

Delete a Zero Trust Gateway rule.

```sh
cf zero-trust gateway rules delete <rule-id>
```

- `<RULE-ID>` `string` required

  Identify the API resource with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust gateway rules get`

Get a single Zero Trust Gateway rule.

```sh
cf zero-trust gateway rules get <rule-id>
```

- `<RULE-ID>` `string` required

  Identify the API resource with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway rules list`

List Zero Trust Gateway rules for an account.

```sh
cf zero-trust gateway rules list [options]
```

- `--filter` `string` Filter the returned rules by one or more `field:value` pairs. Repeat the parameter to combine filters with logical AND. Supported fields are `name`, `id`, `action`, `enabled`, `source_account`, `is_shared`, `filters`, and `expression` (max 1024 bytes). The `source_account` value is matched as a normalized UUID substring. The `filters` value must be one of the rule filter names and matches a member of the rule's `filters` array. The `expression` filter performs a case-insensitive literal substring match across traffic, identity, and device posture expressions.
- `--search` `string` Case-insensitive substring search across rule name and description.
- `--order-by` `"name" | "created_at" | "updated_at" | "precedence"` Field to sort the returned rules by. Supported values are `name`, `created_at`, `updated_at`, and `precedence`.
- `--direction` `"asc" | "desc"` Sort direction. When `order_by` is omitted, this controls the direction of the existing precedence ordering. Shared rules remain first in either direction. Accepted values are `asc` and `desc`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway rules list-tenant`

List Zero Trust Gateway rules for the parent account of an account in the MSP configuration.

```sh
cf zero-trust gateway rules list-tenant
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway rules reset-expiration`

Resets the expiration of a Zero Trust Gateway Rule if its duration elapsed and it has a default duration. The Zero Trust Gateway Rule must have values for both `expiration.expires_at` and `expiration.duration`.

```sh
cf zero-trust gateway rules reset-expiration <rule-id>
```

- `<RULE-ID>` `string` required

  Identify the API resource with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway rules update`

Update a configured Zero Trust Gateway rule.

```sh
cf zero-trust gateway rules update <rule-id> [options]
```

- `<RULE-ID>` `string` required

  Identify the API resource with a UUID.
- `--action` `"on" | "off" | "allow" | "block" | "scan" | "noscan" | "safesearch" | "ytrestricted" | "isolate" | "noisolate" | "override" | "l4_override" | "egress" | "resolve" | "quarantine" | "redirect" | "forward"` required

  Specify the action to perform when the associated traffic, identity, and device posture expressions either absent or evaluate to `true`.
- `--description` `string` Specify the rule description.
- `--device-posture` `string` Specify the wirefilter expression used for device posture check. The API automatically formats and sanitizes expressions before storing them. To prevent Terraform state drift, use the formatted expression returned in the API response. Reference a device-posture-section policy profile with expand("\<profile\_id>"). The profile must belong to the same account and support the rule's filters.
- `--enabled` `boolean` Specify whether the rule is enabled.
- `--expiration-duration` `number` Defines the default duration a policy active in minutes. Must set in order to use the `reset_expiration` endpoint on this rule.
- `--expiration-expires-at` `string` The expiration.expires\_at field
- `--filters` `string` Specify the protocol or layer to evaluate the traffic, identity, and device posture expressions. Can only contain a single value.
- `--identity` `string` Specify the wirefilter expression used for identity matching. The API automatically formats and sanitizes expressions before storing them. To prevent Terraform state drift, use the formatted expression returned in the API response. Reference an identity-section policy profile with expand("\<profile\_id>"). The profile must belong to the same account and support the rule's filters.
- `--name` `string` required

  Specify the rule name.
- `--precedence` `number` Set the order of your rules. Lower values indicate higher precedence. At each processing phase, evaluate applicable rules in ascending order of this value. Refer to [Order of enforcement](http://developers.cloudflare.com/learning-paths/secure-internet-traffic/understand-policies/order-of-enforcement/#manage-precedence-with-terraform) to manage precedence via Terraform.
- `--rule-settings-add-headers` `string` Add custom headers to allowed requests as key-value pairs. Use header names as keys that map to arrays of header values. Header values may contain `@{selector.name}` variable references that are interpolated at the edge. Use `@@{` to escape a literal `@{`. A maximum of 20 header operations (add + set + delete) is allowed per policy. Each header name may not exceed 256 bytes and each header value may not exceed 4 KB. Settable only for `http` rules with the action set to `allow`. Provide as a JSON object. Shape: {"\<key>": \[string]}.
- `--rule-settings-allow-child-bypass` `boolean` Set to enable MSP children to bypass this rule. Only parent MSP accounts can set this. this rule. Settable for all types of rules.
- `--rule-settings-biso-admin-controls-copy` `"enabled" | "disabled" | "remote_only"` Configure copy behavior. If set to remote\_only, users cannot copy isolated content from the remote browser to the local clipboard. If this field is absent, copying remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-dcp` `boolean` Set to false to enable copy-pasting. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-dd` `boolean` Set to false to enable downloading. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-dk` `boolean` Set to false to enable keyboard usage. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-download` `"enabled" | "disabled" | "remote_only"` Configure download behavior. When set to remote\_only, users can view downloads but cannot save them. If this field is absent, downloading remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-dp` `boolean` Set to false to enable printing. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-du` `boolean` Set to false to enable uploading. Only applies when `version == "v1"`.
- `--rule-settings-biso-admin-controls-keyboard` `"enabled" | "disabled" | "enable_read_only_actions"` Configure keyboard usage behavior. When set to enable\_read\_only\_actions, only approved browser commands (find, copy, print, zoom, and select-all) may execute; other keyboard input is blocked from reaching the page. Copy and print remain subject to their independent controls. If this field is absent, keyboard usage remains enabled. Applies only when version == "v2". The enable\_read\_only\_actions value requires an explicit version of "v2".
- `--rule-settings-biso-admin-controls-paste` `"enabled" | "disabled" | "remote_only"` Configure paste behavior. If set to remote\_only, users cannot paste content from the local clipboard into isolated pages. If this field is absent, pasting remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-printing` `"enabled" | "disabled"` Configure print behavior. Default, Printing is enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-upload` `"enabled" | "disabled"` Configure upload behavior. If this field is absent, uploading remains enabled. Applies only when version == "v2".
- `--rule-settings-biso-admin-controls-version` `"v1" | "v2"` Indicate which version of the browser isolation controls should apply.
- `--rule-settings-biso-admin-controls-wm-id` `string` Specify the watermark ID (UUID) to apply to the isolated browser session. When present, enables watermark rendering in the isolated browser.
- `--rule-settings-block-page-include-context` `boolean` Specify whether to pass the context information as query parameters.
- `--rule-settings-block-page-target-uri` `string` Specify the URI to which the user is redirected.
- `--rule-settings-block-page-enabled` `boolean` Enable the custom block page. Settable only for `dns` rules with action `block`.
- `--rule-settings-block-reason` `string` Explain why the rule blocks the request. The custom block page shows this text (if enabled). Settable only for `dns`, `l4`, and `http` rules when the action set to `block`.
- `--rule-settings-bypass-parent-rule` `boolean` Set to enable MSP accounts to bypass their parent's rules. Only MSP child accounts can set this. Settable for all types of rules.
- `--rule-settings-check-session-duration` `string` Sets the required session freshness threshold. The API returns a normalized version of this value.
- `--rule-settings-check-session-enforce` `boolean` Enable session enforcement.
- `--rule-settings-delete-headers` `string` Remove headers from allowed requests by name. A maximum of 20 header operations (add + set + delete) is allowed per policy. Each header name may not exceed 256 bytes. Settable only for `http` rules with the action set to `allow`.
- `--rule-settings-dns-resolvers-ipv4` `string` The rule\_settings.dns\_resolvers.ipv4 field. Provide as a JSON array of objects. Shape: \[{"ip": string, "port"?: number, "route\_through\_private\_network"?: boolean, "vnet\_id"?: string}]. ? marks optional keys.
- `--rule-settings-dns-resolvers-ipv6` `string` The rule\_settings.dns\_resolvers.ipv6 field. Provide as a JSON array of objects. Shape: \[{"ip": string, "port"?: number, "route\_through\_private\_network"?: boolean, "vnet\_id"?: string}]. ? marks optional keys.
- `--rule-settings-egress-ipv4` `string` Specify the IPv4 address to use for egress.
- `--rule-settings-egress-ipv4-fallback` `string` Specify the fallback IPv4 address to use for egress when the primary IPv4 fails. Set '0.0.0.0' to indicate local egress via WARP IPs.
- `--rule-settings-egress-ipv6` `string` Specify the IPv6 range to use for egress.
- `--rule-settings-forensic-copy-enabled` `boolean` Enable sending the copy to storage.
- `--rule-settings-forward-worker-id` `string` Specify the public Worker ID of the target Worker.
- `--rule-settings-ignore-cname-category-matches` `boolean` Ignore category matches at CNAME domains in a response. When off, evaluate categories in this rule against all CNAME domain categories in the response. Settable only for `dns` and `dns_resolver` rules.
- `--rule-settings-insecure-disable-dnssec-validation` `boolean` Specify whether to disable DNSSEC validation (for Allow actions) \[INSECURE]. Settable only for `dns` rules.
- `--rule-settings-ip-categories` `boolean` Enable IPs in DNS resolver category blocks. The system blocks only domain name categories unless you enable this setting. Settable only for `dns` and `dns_resolver` rules.
- `--rule-settings-ip-indicator-feeds` `boolean` Indicates whether to include IPs in DNS resolver indicator feed blocks. Default, indicator feeds block only domain names. Settable only for `dns` and `dns_resolver` rules.
- `--rule-settings-l4override-ip` `string` Defines the IPv4 or IPv6 address.
- `--rule-settings-l4override-port` `number` Defines a port number to use for TCP/UDP overrides.
- `--rule-settings-notification-settings-enabled` `boolean` Enable notification.
- `--rule-settings-notification-settings-include-context` `boolean` Indicates whether to pass the context information as query parameters.
- `--rule-settings-notification-settings-msg` `string` Customize the message shown in the notification.
- `--rule-settings-notification-settings-support-url` `string` Defines an optional URL to direct users to additional information. If unset, the notification opens a block page.
- `--rule-settings-override-host` `string` Defines a hostname for override, for the matching DNS queries. Settable only for `dns` rules with the action set to `override`.
- `--rule-settings-override-ips` `string` Defines a an IP or set of IPs for overriding matched DNS queries. Settable only for `dns` rules with the action set to `override`.
- `--rule-settings-payload-log-enabled` `boolean` Enable DLP payload logging for this rule.
- `--rule-settings-quarantine-file-types` `string` Specify the types of files to sandbox.
- `--rule-settings-redirect-include-context` `boolean` Specify whether to pass the context information as query parameters.
- `--rule-settings-redirect-preserve-path-and-query` `boolean` Specify whether to append the path and query parameters from the original request to target\_uri.
- `--rule-settings-redirect-target-uri` `string` Specify the URI to which the user is redirected.
- `--rule-settings-resolve-dns-internally-fallback` `"none" | "public_dns"` Specify the fallback behavior to apply when the internal DNS response code differs from 'NOERROR' or when the response data contains only CNAME records for 'A' or 'AAAA' queries.
- `--rule-settings-resolve-dns-internally-view-id` `string` Specify the internal DNS view identifier to pass to the internal DNS service.
- `--rule-settings-resolve-dns-through-cloudflare` `boolean` Enable to send queries that match the policy to Cloudflare's default 1.1.1.1 DNS resolver. Cannot set when 'dns\_resolvers' specified or 'resolve\_dns\_internally' is set. Only valid when a rule's action set to 'resolve'. Settable only for `dns_resolver` rules.
- `--rule-settings-set-headers` `string` Replace existing headers on allowed requests with the specified key-value pairs. If a header does not exist, it is added. Header values may contain `@{selector.name}` variable references that are interpolated at the edge. Use `@@{` to escape a literal `@{`. A maximum of 20 header operations (add + set + delete) is allowed per policy. Each header name may not exceed 256 bytes and each header value may not exceed 4 KB. Settable only for `http` rules with the action set to `allow`. Provide as a JSON object. Shape: {"\<key>": \[string]}.
- `--rule-settings-untrusted-cert-action` `"pass_through" | "block" | "error"` Defines the action performed when an untrusted certificate seen. The default action an error with HTTP code 526.
- `--schedule-fri` `string` Specify the time intervals when the rule is active on Fridays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Fridays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-mon` `string` Specify the time intervals when the rule is active on Mondays, in the increasing order from 00:00-24:00(capped at maximum of 6 time splits). If this parameter omitted, the rule is deactivated on Mondays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-sat` `string` Specify the time intervals when the rule is active on Saturdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Saturdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-sun` `string` Specify the time intervals when the rule is active on Sundays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Sundays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-thu` `string` Specify the time intervals when the rule is active on Thursdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Thursdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-time-zone` `string` Specify the time zone for rule evaluation. When a [valid time zone city name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List) is provided, Gateway always uses the current time for that time zone. When this parameter is omitted, Gateway uses the time zone determined from the user's IP address. Colo time zone is used when the user's IP address does not resolve to a location.
- `--schedule-tue` `string` Specify the time intervals when the rule is active on Tuesdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Tuesdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--schedule-wed` `string` Specify the time intervals when the rule is active on Wednesdays, in the increasing order from 00:00-24:00. If this parameter omitted, the rule is deactivated on Wednesdays. API returns a formatted version of this string, which may cause Terraform drift if a unformatted value is used.
- `--traffic` `string` Specify the wirefilter expression used for traffic matching. The API automatically formats and sanitizes expressions before storing them. To prevent Terraform state drift, use the formatted expression returned in the API response. Reference a traffic-section policy profile with expand("\<profile\_id>"). The profile must belong to the same account and support the rule's filters.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust gateway lists`

Create and manage [lists](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) of domains, URLs, IP addresses, emails, serial numbers, and other values that you can reference in policies as `$<LIST_ID>`. Pass list items as a JSON array, for example `--items '[{"value": "example.com"}]'` or `--items "$(cat items.json)"`.

### `zero-trust gateway lists create`

Creates a new Zero Trust list.

```sh
cf zero-trust gateway lists create [options]
```

- `--description` `string` Provide the list description.
- `--items` `string` Add items to the list. Provide as a JSON array of objects. Shape: \[{"description"?: string, "value"?: string}]. ? marks optional keys.
- `--name` `string` required

  Specify the list name.
- `--type` `"SERIAL" | "URL" | "DOMAIN" | "EMAIL" | "IP" | "CATEGORY" | "LOCATION" | "DEVICE" | "AAGUID"` required

  Specify the list type.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway lists delete`

Deletes a Zero Trust list.

```sh
cf zero-trust gateway lists delete <list-id>
```

- `<LIST-ID>` `string` required

  Identify the API resource with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust gateway lists edit`

Appends or removes an item from a configured Zero Trust list.

```sh
cf zero-trust gateway lists edit <list-id> [options]
```

- `<LIST-ID>` `string` required

  Identify the API resource with a UUID.
- `--append` `string` Add items to the list. Provide as a JSON array of objects. Shape: \[{"description"?: string, "value"?: string}]. ? marks optional keys.
- `--remove` `string` Lists of item values you want to remove.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway lists get`

Fetch a single Zero Trust list.

```sh
cf zero-trust gateway lists get <list-id>
```

- `<LIST-ID>` `string` required

  Identify the API resource with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway lists items list`

Fetch all items in a single Zero Trust list.

```sh
cf zero-trust gateway lists items list [options]
```

- `--list-id` `string` required

  Identify the API resource with a UUID.
- `--page` `number` Page number of paginated results.
- `--per-page` `number` Number of items per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway lists list`

Fetch all Zero Trust lists for an account.

```sh
cf zero-trust gateway lists list [options]
```

- `--type` `"SERIAL" | "URL" | "DOMAIN" | "EMAIL" | "IP" | "CATEGORY" | "LOCATION" | "DEVICE" | "AAGUID"` Specify the list type.
- `--filter` `string` Filter the returned lists by one or more `field:value` pairs. Repeat the parameter to apply multiple filters; they are combined with logical AND (a list must satisfy every filter to be returned). Supported fields and their matching behaviour:
  - `name` — case-insensitive substring match on the list name.
  - `id` — substring match on the list ID (UUID), with or without dashes.
  - `type` — exact match on the list type. Supersedes the legacy `type` query parameter when both are supplied. Must be one of the valid type values.
  - `item_count` — exact integer match on the number of items in the list. Each entry must match one of the per-field patterns below: the field must be one of `name`, `id`, `type`, or `item_count`; `name`/ `id` accept any value, `type` is restricted to the valid list type values, and `item_count` must be a non-negative integer.
- `--search` `string` Case-insensitive substring match on the list name or description. When combined with `filter`, both must match (logical AND).
- `--order-by` `"name" | "created_at" | "updated_at" | "item_count"` Field to sort the returned lists by. When omitted, results are ordered by `created_at` in ascending order (i.e. creation order) for backwards compatibility. Supported values:
  - `name` — sort alphabetically by list name.
  - `created_at` — sort by creation time; defaults to descending unless `direction` is set.
  - `updated_at` — sort by last-modified time; defaults to descending unless `direction` is set.
  - `item_count` — sort by number of items in the list.
- `--direction` `"asc" | "desc"` Sort direction. Applies to the field named in `order_by`; when `order_by` is omitted it applies to the default `created_at` ordering. When `direction` is omitted the default is field-specific: explicitly choosing `created_at` or `updated_at` defaults to descending (newest first); `name` and `item_count` default to ascending; and the default `created_at` ordering used when `order_by` is omitted is ascending (for backwards compatibility).
  - `asc` — ascending.
  - `desc` — descending.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway lists update`

Updates a configured Zero Trust list. Skips updating list items if not included in the payload. A non empty list items will overwrite the existing list.

```sh
cf zero-trust gateway lists update <list-id> [options]
```

- `<LIST-ID>` `string` required

  Identify the API resource with a UUID.
- `--description` `string` Provide the list description.
- `--items` `string` Add items to the list. Provide as a JSON array of objects. Shape: \[{"description"?: string, "value"?: string}]. ? marks optional keys.
- `--name` `string` required

  Specify the list name.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust gateway locations`

Create and manage [DNS locations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/) for networks and devices that send DNS queries to Gateway. `locations update` clears `--networks`, resets `--ecs-support` and `--dns64-enabled` to `false`, and resets `--max-ttl-mode` to `inherit` if you omit them. Endpoint settings that you omit are kept.

### `zero-trust gateway locations create`

Create a new Zero Trust Gateway location.

```sh
cf zero-trust gateway locations create [options]
```

- `--client-default` `boolean` default: false

  Indicate whether this location is the default location.
- `--dns64-enabled` `boolean` default: false

  Enable DNS64 synthesis for DNS queries matched to this location. When updating a location, omitting this field resets it to false.
- `--dns-destination-ips-id` `string` Specify the identifier of the pair of IPv4 addresses assigned to this location. When creating a location, if this field is absent or set to null, the pair of shared IPv4 addresses (0e4a32c6-6fb8-4858-9296-98f51631e8e6) is auto-assigned. When updating a location, if this field is absent or set to null, the pre-assigned pair remains unchanged.
- `--ecs-support` `boolean` default: false

  Indicate whether the location must resolve EDNS queries.
- `--endpoints-doh-enabled` `boolean` Indicate whether the DOH endpoint is enabled for this location.
- `--endpoints-doh-networks` `string` Specify the list of allowed source IP network ranges for this endpoint. When the list is empty, the endpoint allows all source IPs. The list takes effect only if the endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--endpoints-doh-require-token` `boolean` Specify whether the DOH endpoint requires user identity authentication.
- `--endpoints-dot-enabled` `boolean` Indicate whether the DOT endpoint is enabled for this location.
- `--endpoints-dot-networks` `string` Specify the list of allowed source IP network ranges for this endpoint. When the list is empty, the endpoint allows all source IPs. The list takes effect only if the endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--endpoints-ipv4-enabled` `boolean` Indicate whether the IPv4 endpoint is enabled for this location.
- `--endpoints-ipv6-enabled` `boolean` Indicate whether the IPV6 endpoint is enabled for this location.
- `--endpoints-ipv6-networks` `string` Specify the list of allowed source IPv6 network ranges for this endpoint. When the list is empty, the endpoint allows all source IPs. The list takes effect only if the endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--max-ttl-mode` `"inherit" | "override" | "disabled"` `inherit` uses the account `max_ttl_secs`. `override` uses this location's `ttl_secs`. `disabled` leaves returned TTLs unchanged.
- `--max-ttl-ttl-secs` `number` Location-specific cap on DNS response TTLs, in seconds. Required when `mode` is `override`. Must be omitted when `mode` is `inherit` or `disabled`.
- `--name` `string` required

  Specify the location name.
- `--networks` `string` Specify the list of network ranges from which requests at this location originate. The list takes effect only if it is non-empty and the IPv4 endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway locations delete`

Delete a configured Zero Trust Gateway location.

```sh
cf zero-trust gateway locations delete <location-id>
```

- `<LOCATION-ID>` `string` required

  Location ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust gateway locations get`

Get a single Zero Trust Gateway location.

```sh
cf zero-trust gateway locations get <location-id>
```

- `<LOCATION-ID>` `string` required

  Location ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway locations list`

List Zero Trust Gateway locations for an account.

```sh
cf zero-trust gateway locations list [options]
```

- `--filter` `string` Filter the returned locations by one or more `field:value` pairs. Repeat the parameter to apply multiple filters; they are combined with logical AND (a location must satisfy every filter to be returned). Supported fields and their matching behaviour:
  - `name` — case-insensitive substring match on the location name.
  - `id` — substring match on the location ID (UUID), with or without dashes.
  - `is_default` — whether it is the default for the account. Each entry must match one of the per-field patterns below:
  - the field must be one of `name`, `id`, or `is_default`;
  - `name`/ `id` accept any value;
  - `is_default` only accepts `true` or `false`; any other value returns `400`
- `--search` `string` Case-insensitive substring match on the location name. When combined with `filter`, both must match (logical AND).
- `--order-by` `"name" | "created_at" | "updated_at"` Field to sort the returned locations by. When omitted, the order of results is unspecified. Supported values:
  - `name` — sort alphabetically by location name.
  - `created_at` — sort by creation time; defaults to descending unless `direction` is set.
  - `updated_at` — sort by last-modified time; defaults to descending unless `direction` is set.
- `--direction` `"asc" | "desc"` Sort direction. Only takes effect when `order_by` is also provided; it is ignored otherwise. When `direction` is omitted the effective direction is field-specific: `created_at` and `updated_at` default to descending (newest first); `name` defaults to ascending.
  - `asc` — ascending.
  - `desc` — descending.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway locations update`

Update a configured Zero Trust Gateway location.

```sh
cf zero-trust gateway locations update <location-id> [options]
```

- `<LOCATION-ID>` `string` required

  Location ID
- `--client-default` `boolean` Indicate whether this location is the default location.
- `--dns64-enabled` `boolean` Enable DNS64 synthesis for DNS queries matched to this location. When updating a location, omitting this field resets it to false.
- `--dns-destination-ips-id` `string` Specify the identifier of the pair of IPv4 addresses assigned to this location. When creating a location, if this field is absent or set to null, the pair of shared IPv4 addresses (0e4a32c6-6fb8-4858-9296-98f51631e8e6) is auto-assigned. When updating a location, if this field is absent or set to null, the pre-assigned pair remains unchanged.
- `--ecs-support` `boolean` Indicate whether the location must resolve EDNS queries.
- `--endpoints-doh-enabled` `boolean` Indicate whether the DOH endpoint is enabled for this location.
- `--endpoints-doh-networks` `string` Specify the list of allowed source IP network ranges for this endpoint. When the list is empty, the endpoint allows all source IPs. The list takes effect only if the endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--endpoints-doh-require-token` `boolean` Specify whether the DOH endpoint requires user identity authentication.
- `--endpoints-dot-enabled` `boolean` Indicate whether the DOT endpoint is enabled for this location.
- `--endpoints-dot-networks` `string` Specify the list of allowed source IP network ranges for this endpoint. When the list is empty, the endpoint allows all source IPs. The list takes effect only if the endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--endpoints-ipv4-enabled` `boolean` Indicate whether the IPv4 endpoint is enabled for this location.
- `--endpoints-ipv6-enabled` `boolean` Indicate whether the IPV6 endpoint is enabled for this location.
- `--endpoints-ipv6-networks` `string` Specify the list of allowed source IPv6 network ranges for this endpoint. When the list is empty, the endpoint allows all source IPs. The list takes effect only if the endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--max-ttl-mode` `"inherit" | "override" | "disabled"` `inherit` uses the account `max_ttl_secs`. `override` uses this location's `ttl_secs`. `disabled` leaves returned TTLs unchanged.
- `--max-ttl-ttl-secs` `number` Location-specific cap on DNS response TTLs, in seconds. Required when `mode` is `override`. Must be omitted when `mode` is `inherit` or `disabled`.
- `--name` `string` required

  Specify the location name.
- `--networks` `string` Specify the list of network ranges from which requests at this location originate. The list takes effect only if it is non-empty and the IPv4 endpoint is enabled for this location. Provide as a JSON array of objects or null. Shape: \[{"network": string}].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust gateway dns-destination-ips`

List the [DNS resolver IP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/dns-resolver-ips/) pairs that you can assign to a DNS location with `--dns-destination-ips-id`.

### `zero-trust gateway dns-destination-ips list`

List Zero Trust Gateway IPv4 address pairs for an account.

```sh
cf zero-trust gateway dns-destination-ips list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust gateway proxy-endpoints`

Create and manage [proxy endpoints](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/) that forward browser traffic to Gateway.

### `zero-trust gateway proxy-endpoints create`

Create a new Zero Trust Gateway proxy endpoint.

```sh
cf zero-trust gateway proxy-endpoints create [options]
```

- `--kind` `"ip" | "identity"` default: ip

  The proxy endpoint kind.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway proxy-endpoints delete`

Delete a configured Zero Trust Gateway proxy endpoint.

```sh
cf zero-trust gateway proxy-endpoints delete <proxy-endpoint-id>
```

- `<PROXY-ENDPOINT-ID>` `string` required

  Proxy endpoint ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust gateway proxy-endpoints edit`

Update a configured Zero Trust Gateway proxy endpoint.

```sh
cf zero-trust gateway proxy-endpoints edit <proxy-endpoint-id> [options]
```

- `<PROXY-ENDPOINT-ID>` `string` required

  Proxy endpoint ID
- `--ips` `string` Specify the list of CIDRs to restrict ingress connections.
- `--name` `string` Specify the name of the proxy endpoint.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway proxy-endpoints get`

Get a single Zero Trust Gateway proxy endpoint.

```sh
cf zero-trust gateway proxy-endpoints get <proxy-endpoint-id>
```

- `<PROXY-ENDPOINT-ID>` `string` required

  Proxy endpoint ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway proxy-endpoints list`

List all Zero Trust Gateway proxy endpoints for an account.

```sh
cf zero-trust gateway proxy-endpoints list [options]
```

- `--filter` `string` Filter the returned proxy endpoints by one or more `field:value` pairs. Repeat the parameter to apply multiple filters; they are combined with logical AND (an endpoint must satisfy every filter to be returned). Supported fields and their matching behaviour:
  - `name` — case-insensitive substring match on the endpoint name.
  - `id` — substring match on the endpoint ID (UUID), with or without dashes.
  - `kind` — exact match on the endpoint kind. The value must be `ip` or `identity`; any other value returns `400`. Each entry must match one of the per-field patterns below: the field must be one of `name`, `id`, or `kind`; `name`/ `id` accept any value, while `kind` only accepts `ip` or `identity`.
- `--search` `string` Case-insensitive substring match on the endpoint name. When combined with `filter`, both must match (logical AND).
- `--order-by` `"name" | "created_at" | "updated_at"` Field to sort the returned endpoints by. When omitted, the order of results is unspecified. Supported values:
  - `name` — sort alphabetically by endpoint name.
  - `created_at` — sort by creation time; defaults to descending unless `direction` is set.
  - `updated_at` — sort by last-modified time; defaults to descending unless `direction` is set.
- `--direction` `"asc" | "desc"` Sort direction. Only takes effect when `order_by` is also provided; it is ignored otherwise. When `direction` is omitted the effective direction is field-specific: `created_at` and `updated_at` default to descending (newest first); `name` defaults to ascending.
  - `asc` — ascending.
  - `desc` — descending.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust gateway pacfiles`

Create and manage [PAC files](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/#create-a-pac-file) hosted by Cloudflare.

### `zero-trust gateway pacfiles create`

Create a new Zero Trust Gateway PAC file.

```sh
cf zero-trust gateway pacfiles create [options]
```

- `--contents` `string` required

  Actual contents of the PAC file
- `--description` `string` Detailed description of the PAC file.
- `--name` `string` required

  Name of the PAC file.
- `--slug` `string` URL-friendly version of the PAC file name. If not provided, it will be auto-generated
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway pacfiles delete`

Delete a configured Zero Trust Gateway PAC file.

```sh
cf zero-trust gateway pacfiles delete <pacfile-id>
```

- `<PACFILE-ID>` `string` required

  Pacfile ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust gateway pacfiles get`

Get a single Zero Trust Gateway PAC file.

```sh
cf zero-trust gateway pacfiles get <pacfile-id>
```

- `<PACFILE-ID>` `string` required

  Pacfile ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway pacfiles list`

List all Zero Trust Gateway PAC files for an account.

```sh
cf zero-trust gateway pacfiles list [options]
```

- `--page` `number` Page number of paginated results.
- `--per-page` `number` Number of items per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway pacfiles update`

Update a configured Zero Trust Gateway PAC file.

```sh
cf zero-trust gateway pacfiles update <pacfile-id> [options]
```

- `<PACFILE-ID>` `string` required

  Pacfile ID
- `--contents` `string` required

  Actual contents of the PAC file
- `--description` `string` required

  Detailed description of the PAC file.
- `--name` `string` required

  Name of the PAC file.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust gateway certificates`

Generate and manage [Cloudflare-managed root certificates](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/) used for TLS decryption. New certificates are inactive until you run `certificates activate`. To save a certificate in PEM format, run `cf zero-trust gateway certificates get <CERTIFICATE_ID> | jq -r .certificate > certificate.pem`.

### `zero-trust gateway certificates activate`

Bind a single Zero Trust certificate to the edge.

```sh
cf zero-trust gateway certificates activate <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  Identify the certificate with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway certificates create`

Create a new Zero Trust certificate.

```sh
cf zero-trust gateway certificates create [options]
```

- `--region` `string` Pin the generated certificate authority's key material to one of the account's selected Data Localization Suite regions. **Important**: This field is only settable during certificate creation. Certificates become immutable after creation - use the `/activate` and `/deactivate` endpoints to manage certificate lifecycle.
- `--validity-period-days` `number` Sets the certificate validity period in days (range: 1-10,950 days / \~30 years). Defaults to 1,825 days (5 years). **Important**: This field is only settable during the certificate creation. Certificates becomes immutable after creation - use the `/activate` and `/deactivate` endpoints to manage certificate lifecycle.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway certificates deactivate`

Unbind a single Zero Trust certificate from the edge.

```sh
cf zero-trust gateway certificates deactivate <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  Identify the certificate with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway certificates delete`

Delete a gateway-managed Zero Trust certificate. You must deactivate the certificate from the edge (inactive) before deleting it.

```sh
cf zero-trust gateway certificates delete <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  Identify the certificate with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust gateway certificates get`

Get a single Zero Trust certificate.

```sh
cf zero-trust gateway certificates get <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  Identify the certificate with a UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway certificates list`

List all Zero Trust certificates for an account.

```sh
cf zero-trust gateway certificates list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust gateway configurations`

Get and change account-level Gateway settings, such as [TLS decryption](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/), the [block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/gateway-block-page/), [anti-virus scanning](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/antivirus-scanning/), [Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/), and [protocol detection](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/).

### `zero-trust gateway configurations edit`

Update (PATCH) a single subcollection of settings such as `antivirus`, `tls_decrypt`, `activity_log`, `block_page`, `browser_isolation`, `fips`, `body_scanning`, `certificate`, or `max_ttl_secs` without updating the entire configuration object. This endpoint returns an error if any settings collection lacks proper configuration.

```sh
cf zero-trust gateway configurations edit [options]
```

- `--settings-activity-log-enabled` `boolean` Specify whether to log activity.
- `--settings-antivirus-enabled-download-phase` `boolean` Specify whether to enable anti-virus scanning on downloads.
- `--settings-antivirus-enabled-upload-phase` `boolean` Specify whether to enable anti-virus scanning on uploads.
- `--settings-antivirus-fail-closed` `boolean` Specify whether to block requests for unscannable files.
- `--settings-antivirus-notification-settings-enabled` `boolean` Specify whether to enable notifications.
- `--settings-antivirus-notification-settings-include-context` `boolean` Specify whether to include context information as query parameters.
- `--settings-antivirus-notification-settings-msg` `string` Specify the message to show in the notification.
- `--settings-antivirus-notification-settings-support-url` `string` Specify a URL that directs users to more information. If unset, the notification opens a block page.
- `--settings-block-page-background-color` `string` Specify the block page background color in `#rrggbb` format when the mode is customized\_block\_page.
- `--settings-block-page-enabled` `boolean` Specify whether to enable the custom block page.
- `--settings-block-page-footer-text` `string` Specify the block page footer text when the mode is customized\_block\_page.
- `--settings-block-page-header-text` `string` Specify the block page header text when the mode is customized\_block\_page.
- `--settings-block-page-include-context` `boolean` Specify whether to append context to target\_uri as query parameters. This applies only when the mode is redirect\_uri.
- `--settings-block-page-logo-path` `string` Specify the full URL to the logo file when the mode is customized\_block\_page.
- `--settings-block-page-mailto-address` `string` Specify the admin email for users to contact when the mode is customized\_block\_page.
- `--settings-block-page-mailto-subject` `string` Specify the subject line for emails created from the block page when the mode is customized\_block\_page.
- `--settings-block-page-mode` `"customized_block_page" | "redirect_uri"` Specify whether to redirect users to a Cloudflare-hosted block page or a customer-provided URI.
- `--settings-block-page-name` `string` Specify the block page title when the mode is customized\_block\_page.
- `--settings-block-page-suppress-footer` `boolean` Specify whether to suppress detailed information at the bottom of the block page when the mode is customized\_block\_page.
- `--settings-block-page-target-uri` `string` Specify the URI to redirect users to when the mode is redirect\_uri.
- `--settings-body-scanning-inspection-mode` `"deep" | "shallow"` Specify the inspection mode as either `deep` or `shallow`.
- `--settings-browser-isolation-non-identity-enabled` `boolean` Specify whether to enable non-identity onramp support for Browser Isolation.
- `--settings-browser-isolation-url-browser-isolation-enabled` `boolean` Specify whether to enable Clientless Browser Isolation.
- `--settings-certificate-id` `string` Specify the UUID of the certificate used for interception. Ensure the certificate is available at the edge(previously called 'active'). A nil UUID directs Cloudflare to use the Root CA.
- `--settings-custom-certificate-enabled` `boolean` Specify whether to enable a custom certificate authority for signing Gateway traffic.
- `--settings-custom-certificate-id` `string` Specify the UUID of the certificate (ID from MTLS certificate store).
- `--settings-extended-email-matching-enabled` `boolean` Specify whether to match all variants of user emails (with + or . modifiers) used as criteria in Firewall policies.
- `--settings-fips-tls` `boolean` Enforce cipher suites and TLS versions compliant with FIPS 140-2.
- `--settings-host-selector-enabled` `boolean` Specify whether to enable filtering via hosts for egress policies.
- `--settings-inspection-mode` `"static" | "dynamic"` Define the proxy inspection mode. 1. static: Gateway applies static inspection to HTTP on TCP(80). With TLS decryption on, Gateway inspects HTTPS traffic on TCP(443) and UDP(443). 2. dynamic: Gateway applies protocol detection to inspect HTTP and HTTPS traffic on any port. TLS decryption must remain on to inspect HTTPS traffic.
- `--settings-max-ttl-secs` `number` Account-level cap on DNS response TTLs, in seconds. Gateway rewrites DNS responses so returned record TTLs do not exceed this value. Null means no cap. Each DNS location can inherit, override, or disable it through the location `max_ttl` setting.
- `--settings-protocol-detection-enabled` `boolean` Specify whether to detect protocols from the initial bytes of client traffic.
- `--settings-regions` `string` Specify per-region TLS interception and certificate settings for Gateway, keyed by Data Localization Suite region key. Relies on the Zero Trust account region setting ( `GET`/ `PUT /accounts/{account_id}/zerotrust/region`) - the account must select a region before Gateway applies these settings for it. Provide as a JSON object. Shape: {"\<key>": {...}}.
- `--settings-sandbox-enabled` `boolean` Specify whether to enable the sandbox.
- `--settings-sandbox-fallback-action` `"allow" | "block"` Specify the action to take when the system cannot scan the file.
- `--settings-tls-decrypt-enabled` `boolean` Specify whether to inspect encrypted HTTP traffic.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust gateway configurations get`

Retrieve the current Zero Trust account configuration.

```sh
cf zero-trust gateway configurations get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway configurations update`

Update the current Zero Trust account configuration.

```sh
cf zero-trust gateway configurations update [options]
```

- `--settings-activity-log-enabled` `boolean` Specify whether to log activity.
- `--settings-antivirus-enabled-download-phase` `boolean` Specify whether to enable anti-virus scanning on downloads.
- `--settings-antivirus-enabled-upload-phase` `boolean` Specify whether to enable anti-virus scanning on uploads.
- `--settings-antivirus-fail-closed` `boolean` Specify whether to block requests for unscannable files.
- `--settings-antivirus-notification-settings-enabled` `boolean` Specify whether to enable notifications.
- `--settings-antivirus-notification-settings-include-context` `boolean` Specify whether to include context information as query parameters.
- `--settings-antivirus-notification-settings-msg` `string` Specify the message to show in the notification.
- `--settings-antivirus-notification-settings-support-url` `string` Specify a URL that directs users to more information. If unset, the notification opens a block page.
- `--settings-block-page-background-color` `string` Specify the block page background color in `#rrggbb` format when the mode is customized\_block\_page.
- `--settings-block-page-enabled` `boolean` Specify whether to enable the custom block page.
- `--settings-block-page-footer-text` `string` Specify the block page footer text when the mode is customized\_block\_page.
- `--settings-block-page-header-text` `string` Specify the block page header text when the mode is customized\_block\_page.
- `--settings-block-page-include-context` `boolean` Specify whether to append context to target\_uri as query parameters. This applies only when the mode is redirect\_uri.
- `--settings-block-page-logo-path` `string` Specify the full URL to the logo file when the mode is customized\_block\_page.
- `--settings-block-page-mailto-address` `string` Specify the admin email for users to contact when the mode is customized\_block\_page.
- `--settings-block-page-mailto-subject` `string` Specify the subject line for emails created from the block page when the mode is customized\_block\_page.
- `--settings-block-page-mode` `"customized_block_page" | "redirect_uri"` Specify whether to redirect users to a Cloudflare-hosted block page or a customer-provided URI.
- `--settings-block-page-name` `string` Specify the block page title when the mode is customized\_block\_page.
- `--settings-block-page-suppress-footer` `boolean` Specify whether to suppress detailed information at the bottom of the block page when the mode is customized\_block\_page.
- `--settings-block-page-target-uri` `string` Specify the URI to redirect users to when the mode is redirect\_uri.
- `--settings-body-scanning-inspection-mode` `"deep" | "shallow"` Specify the inspection mode as either `deep` or `shallow`.
- `--settings-browser-isolation-non-identity-enabled` `boolean` Specify whether to enable non-identity onramp support for Browser Isolation.
- `--settings-browser-isolation-url-browser-isolation-enabled` `boolean` Specify whether to enable Clientless Browser Isolation.
- `--settings-certificate-id` `string` Specify the UUID of the certificate used for interception. Ensure the certificate is available at the edge(previously called 'active'). A nil UUID directs Cloudflare to use the Root CA.
- `--settings-custom-certificate-enabled` `boolean` Specify whether to enable a custom certificate authority for signing Gateway traffic.
- `--settings-custom-certificate-id` `string` Specify the UUID of the certificate (ID from MTLS certificate store).
- `--settings-extended-email-matching-enabled` `boolean` Specify whether to match all variants of user emails (with + or . modifiers) used as criteria in Firewall policies.
- `--settings-fips-tls` `boolean` Enforce cipher suites and TLS versions compliant with FIPS 140-2.
- `--settings-host-selector-enabled` `boolean` Specify whether to enable filtering via hosts for egress policies.
- `--settings-inspection-mode` `"static" | "dynamic"` Define the proxy inspection mode. 1. static: Gateway applies static inspection to HTTP on TCP(80). With TLS decryption on, Gateway inspects HTTPS traffic on TCP(443) and UDP(443). 2. dynamic: Gateway applies protocol detection to inspect HTTP and HTTPS traffic on any port. TLS decryption must remain on to inspect HTTPS traffic.
- `--settings-max-ttl-secs` `number` Account-level cap on DNS response TTLs, in seconds. Gateway rewrites DNS responses so returned record TTLs do not exceed this value. Null means no cap. Each DNS location can inherit, override, or disable it through the location `max_ttl` setting.
- `--settings-protocol-detection-enabled` `boolean` Specify whether to detect protocols from the initial bytes of client traffic.
- `--settings-regions` `string` Specify per-region TLS interception and certificate settings for Gateway, keyed by Data Localization Suite region key. Relies on the Zero Trust account region setting ( `GET`/ `PUT /accounts/{account_id}/zerotrust/region`) - the account must select a region before Gateway applies these settings for it. Provide as a JSON object. Shape: {"\<key>": {...}}.
- `--settings-sandbox-enabled` `boolean` Specify whether to enable the sandbox.
- `--settings-sandbox-fallback-action` `"allow" | "block"` Specify the action to take when the system cannot scan the file.
- `--settings-tls-decrypt-enabled` `boolean` Specify whether to inspect encrypted HTTP traffic.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust gateway logging`

Get and change [Gateway activity logging](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/) settings, including which DNS, network, and HTTP events to log and whether to redact personally identifiable information (PII).

### `zero-trust gateway logging get`

Retrieve the current logging settings for the Zero Trust account.

```sh
cf zero-trust gateway logging get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway logging update`

Update logging settings for the current Zero Trust account.

```sh
cf zero-trust gateway logging update [options]
```

- `--redact-pii` `boolean` Indicate whether to redact personally identifiable information from activity logging (PII fields include source IP, user email, user ID, device ID, URL, referrer, and user agent).
- `--settings-by-rule-type-dns-log-all` `boolean` Specify whether to log all requests to this service.
- `--settings-by-rule-type-dns-log-blocks` `boolean` Specify whether to log only blocking requests to this service.
- `--settings-by-rule-type-http-log-all` `boolean` Specify whether to log all requests to this service.
- `--settings-by-rule-type-http-log-blocks` `boolean` Specify whether to log only blocking requests to this service.
- `--settings-by-rule-type-l4-log-all` `boolean` Specify whether to log all requests to this service.
- `--settings-by-rule-type-l4-log-blocks` `boolean` Specify whether to log only blocking requests to this service.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust gateway categories`

List the [domain categories](https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/) and their IDs. Use the IDs in `dns.content_category`, `dns.security_category`, `http.request.uri.content_category`, and `http.request.uri.security_category` expressions. Subcategories are nested under each category in the `subcategories` field.

### `zero-trust gateway categories list`

List all categories.

```sh
cf zero-trust gateway categories list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust gateway app-types`

List the [applications and application types](https://developers.cloudflare.com/cloudflare-one/traffic-controls/application-app-types/) and their IDs. Entries with an `application_type_id` field are applications (use their IDs in `app.ids` expressions). Entries without it are application types (use their IDs in `app.type.ids` expressions).

### `zero-trust gateway app-types list`

List all application and application type mappings.

```sh
cf zero-trust gateway app-types list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## Zero Trust account

Get information about the Zero Trust account for your Cloudflare account, or create a Zero Trust account for an existing Cloudflare account.

### `zero-trust gateway list`

Retrieve information about the current Zero Trust account.

```sh
cf zero-trust gateway list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust gateway create`

Create a Zero Trust account for an existing Cloudflare account.

```sh
cf zero-trust gateway create
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#page","headline":"Gateway CLI commands","description":"Manage Gateway policies, resources, and settings with the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/og.png?v=32844b32bbd0315b","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
