---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Email security with the Cloudflare CLI (cf).
title: Email security CLI commands
image: https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/og.png?v=2f1b9957f294faef
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Email security CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) to manage Email security policies, settings, and messages. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Email Security: Read** permission (or **Cloud Email Security: Write** to make changes).

Note

`cf email-security` commands operate on remote Cloudflare resources only (`--local` is not supported).

- Your account must have Email security onboarded. Otherwise, commands return a `404 Not Found` error.
- `edit` commands update only the options you pass. `update` commands replace the whole entry, so pass every required value.
- Use `bulk-apply` to create, update, or delete many entries in one request, for example to replace a CSV upload in the dashboard. Pass `-f` ( `--force`) to `bulk-apply` and `delete` commands to skip the confirmation prompt in scripts, CI, or coding agents.

## `email-security allow-policies`

Create and manage [allow policies](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/allow-policies/) that exempt messages from detections.

### `email-security allow-policies bulk-apply`

Executes multiple allow policy operations atomically: delete, partially update, replace, and create allow policies in a single request. All four operation arrays (deletes, patches, puts, posts) are required and executed in order. Send empty arrays for unused operations.

```sh
cf email-security allow-policies bulk-apply [options]
```

- `--deletes` `string` required

  IDs of the allow policies to delete. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--patches` `string` required

  Partial updates to apply — each entry carries the policy's ID and only the fields to change. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"comments"?: (string | null), "expires\_at"?: (string | null), "is\_acceptable\_sender"?: boolean, "is\_exempt\_recipient"?: boolean, "is\_recipient"?: boolean, ...more} & {"id": string})]. ? marks optional keys.
- `--posts` `string` required

  Allow policies to create. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"is\_acceptable\_sender": boolean, "is\_exempt\_recipient": boolean, "is\_regex": boolean, "is\_trusted\_sender": boolean, "pattern": string, ...more}].
- `--puts` `string` required

  Full replacements to apply — each entry carries the policy's ID and every field of its new value. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"is\_acceptable\_sender": boolean, "is\_exempt\_recipient": boolean, "is\_regex": boolean, "is\_trusted\_sender": boolean, "pattern": string, ...more} & {"id": string})].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security allow-policies create`

Creates a new allow policy that exempts matching emails from security detections. Use with caution as this bypasses email security scanning. Policies can match on sender patterns and apply to specific detections or all detections.

```sh
cf email-security allow-policies create [options]
```

- `--comments` `string` The comments field
- `--expires-at` `string` Timestamp at which the policy expires. After this time, Email Security ignores the policy. The value must lie in the future. Send `null` to clear the expiration.
- `--is-acceptable-sender` `boolean` required

  Exempts messages from this sender from Spam, Spoof and Bulk dispositions only; Malicious and Suspicious dispositions still apply.
- `--is-exempt-recipient` `boolean` required

  Bypasses all detections for messages to this recipient.
- `--is-recipient` `boolean` Deprecated as of July 1, 2025. Use `is_exempt_recipient` instead. End of life: July 1, 2026.
- `--is-regex` `boolean` required

  The is\_regex field
- `--is-sender` `boolean` Deprecated as of July 1, 2025. Use `is_trusted_sender` instead. End of life: July 1, 2026.
- `--is-spoof` `boolean` Deprecated as of July 1, 2025. Use `is_acceptable_sender` instead. End of life: July 1, 2026.
- `--is-trusted-sender` `boolean` required

  Bypasses all detections and link following for messages from this sender.
- `--pattern` `string` required

  The pattern value to match. The format depends on `pattern_type`: a valid email address for EMAIL (e.g. `user@example.com`), a valid domain name for DOMAIN (e.g. `example.com`), or a plain IPv4 or IPv6 address or CIDR block for IP (e.g. `1.2.3.4`, `1.2.3.0/24`, `2606:4700:4700::1111`, or `2606:4700:4700::/48`); the API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents. The API also rejects a pattern that equals a domain onboarded to the account, ignoring case.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` required

  Type of pattern matching.
  - EMAIL: matches a full email address (e.g. `user@example.com`)
  - DOMAIN: matches a domain name (e.g. `example.com`)
  - IP: matches a plain IPv4 or IPv6 address (e.g. `1.2.3.4` or `2606:4700:4700::1111`) or CIDR block (e.g. `1.2.3.0/24` or `2606:4700:4700::/48`). The API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
  - UNKNOWN: deprecated; you cannot use this when creating or updating policies, but it may appear on existing entries.
- `--verify-sender` `boolean` required

  Enforce DMARC, SPF or DKIM authentication. When on, Email Security only honors policies that pass authentication.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security allow-policies delete`

Removes an allow policy. After deletion, emails matching this pattern will be subject to normal security scanning and disposition actions.

```sh
cf email-security allow-policies delete <policy-id>
```

- `<POLICY-ID>` `string` required

  Allow policy identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security allow-policies edit`

Updates an existing allow policy. Only provided fields will be modified. Changes take effect for new emails matching the pattern.

```sh
cf email-security allow-policies edit <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  Allow policy identifier.
- `--comments` `string` The comments field
- `--expires-at` `string` Timestamp at which the policy expires. After this time, Email Security ignores the policy. The value must lie in the future. Send `null` to clear the expiration.
- `--is-acceptable-sender` `boolean` Exempts messages from this sender from Spam, Spoof and Bulk dispositions only; Malicious and Suspicious dispositions still apply.
- `--is-exempt-recipient` `boolean` Bypasses all detections for messages to this recipient.
- `--is-recipient` `boolean` Deprecated as of July 1, 2025. Use `is_exempt_recipient` instead. End of life: July 1, 2026.
- `--is-regex` `boolean` The is\_regex field
- `--is-sender` `boolean` Deprecated as of July 1, 2025. Use `is_trusted_sender` instead. End of life: July 1, 2026.
- `--is-spoof` `boolean` Deprecated as of July 1, 2025. Use `is_acceptable_sender` instead. End of life: July 1, 2026.
- `--is-trusted-sender` `boolean` Bypasses all detections and link following for messages from this sender.
- `--pattern` `string` The pattern value to match. The format depends on `pattern_type`: a valid email address for EMAIL (e.g. `user@example.com`), a valid domain name for DOMAIN (e.g. `example.com`), or a plain IPv4 or IPv6 address or CIDR block for IP (e.g. `1.2.3.4`, `1.2.3.0/24`, `2606:4700:4700::1111`, or `2606:4700:4700::/48`); the API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents. The API also rejects a pattern that equals a domain onboarded to the account, ignoring case.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` Type of pattern matching.
  - EMAIL: matches a full email address (e.g. `user@example.com`)
  - DOMAIN: matches a domain name (e.g. `example.com`)
  - IP: matches a plain IPv4 or IPv6 address (e.g. `1.2.3.4` or `2606:4700:4700::1111`) or CIDR block (e.g. `1.2.3.0/24` or `2606:4700:4700::/48`). The API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
  - UNKNOWN: deprecated; you cannot use this when creating or updating policies, but it may appear on existing entries.
- `--verify-sender` `boolean` Enforce DMARC, SPF or DKIM authentication. When on, Email Security only honors policies that pass authentication.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security allow-policies get`

Retrieves details for a specific allow policy including its pattern, dispositions that are exempted, and whether it applies to all detections.

```sh
cf email-security allow-policies get <policy-id>
```

- `<POLICY-ID>` `string` required

  Allow policy identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security allow-policies list`

Returns a paginated list of email allow policies. These policies exempt matching emails from security detection, allowing them to bypass disposition actions. Supports filtering by pattern type and policy attributes.

```sh
cf email-security allow-policies list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"pattern" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--is-exempt-recipient` `boolean` Filter to show only policies where messages to the recipient bypass all detections.
- `--is-trusted-sender` `boolean` Filter to show only policies where messages from the sender bypass all detections and link following.
- `--is-acceptable-sender` `boolean` Filter to show only policies where messages from the sender are exempted from Spam, Spoof, and Bulk dispositions (not Malicious or Suspicious).
- `--verify-sender` `boolean` Filter to show only policies that enforce DMARC, SPF, or DKIM authentication.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` Filter by pattern type.
- `--pattern` `string` Filter by exact pattern value.
- `--expired` `boolean` Filter to return only expired policies ( `true`) or only policies that still apply ( `false`). Omit to return both.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security allow-policies update`

Replaces an existing allow policy in full. Unlike PATCH, every field is taken from the request body, so optional fields that are omitted are reset rather than left untouched. Use this when managing policies declaratively.

```sh
cf email-security allow-policies update <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  Allow policy identifier.
- `--comments` `string` The comments field
- `--expires-at` `string` Timestamp at which the policy expires. After this time, Email Security ignores the policy. The value must lie in the future. Send `null` to clear the expiration.
- `--is-acceptable-sender` `boolean` required

  Exempts messages from this sender from Spam, Spoof and Bulk dispositions only; Malicious and Suspicious dispositions still apply.
- `--is-exempt-recipient` `boolean` required

  Bypasses all detections for messages to this recipient.
- `--is-recipient` `boolean` Deprecated as of July 1, 2025. Use `is_exempt_recipient` instead. End of life: July 1, 2026.
- `--is-regex` `boolean` required

  The is\_regex field
- `--is-sender` `boolean` Deprecated as of July 1, 2025. Use `is_trusted_sender` instead. End of life: July 1, 2026.
- `--is-spoof` `boolean` Deprecated as of July 1, 2025. Use `is_acceptable_sender` instead. End of life: July 1, 2026.
- `--is-trusted-sender` `boolean` required

  Bypasses all detections and link following for messages from this sender.
- `--pattern` `string` required

  The pattern value to match. The format depends on `pattern_type`: a valid email address for EMAIL (e.g. `user@example.com`), a valid domain name for DOMAIN (e.g. `example.com`), or a plain IPv4 or IPv6 address or CIDR block for IP (e.g. `1.2.3.4`, `1.2.3.0/24`, `2606:4700:4700::1111`, or `2606:4700:4700::/48`); the API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents. The API also rejects a pattern that equals a domain onboarded to the account, ignoring case.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` required

  Type of pattern matching.
  - EMAIL: matches a full email address (e.g. `user@example.com`)
  - DOMAIN: matches a domain name (e.g. `example.com`)
  - IP: matches a plain IPv4 or IPv6 address (e.g. `1.2.3.4` or `2606:4700:4700::1111`) or CIDR block (e.g. `1.2.3.0/24` or `2606:4700:4700::/48`). The API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
  - UNKNOWN: deprecated; you cannot use this when creating or updating policies, but it may appear on existing entries.
- `--verify-sender` `boolean` required

  Enforce DMARC, SPF or DKIM authentication. When on, Email Security only honors policies that pass authentication.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `email-security block-senders`

Manage [blocked senders](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/blocked-senders/) whose messages always receive a malicious disposition.

### `email-security block-senders bulk-apply`

Executes multiple blocked sender operations atomically: delete, partially update, replace, and create blocked sender patterns in a single request. All four operation arrays (deletes, patches, puts, posts) are required and executed in order. Send empty arrays for unused operations.

```sh
cf email-security block-senders bulk-apply [options]
```

- `--deletes` `string` required

  IDs of the blocked sender patterns to delete. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--patches` `string` required

  Partial updates to apply — each entry carries the pattern's ID and only the fields to change. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"comments"?: (string | null), "expires\_at"?: (string | null), "is\_regex"?: boolean, "pattern"?: string, "pattern\_type"?: "EMAIL" | "DOMAIN" | "IP" | ...more} & {"id": string})]. ? marks optional keys.
- `--posts` `string` required

  Blocked sender patterns to create. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"is\_regex": boolean, "pattern": string, "pattern\_type": "EMAIL" | "DOMAIN" | "IP" | ...more, "comments"?: (string | null), "expires\_at"?: (string | null)}]. ? marks optional keys.
- `--puts` `string` required

  Full replacements to apply — each entry carries the pattern's ID and every field of its new value. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"is\_regex": boolean, "pattern": string, "pattern\_type": "EMAIL" | "DOMAIN" | "IP" | ...more, "comments"?: (string | null), "expires\_at"?: (string | null)} & {"id": string})]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security block-senders create`

Creates a new blocked sender pattern. Emails matching this pattern will be blocked from delivery. Patterns can be email addresses, domains, or IP addresses, and support regular expressions.

```sh
cf email-security block-senders create [options]
```

- `--comments` `string` The comments field
- `--expires-at` `string` Timestamp at which the pattern expires. After this time, Email Security ignores the pattern. The value must lie in the future. Send `null` to clear the expiration.
- `--is-regex` `boolean` required

  Whether `pattern` is a regular expression instead of a literal value.
- `--pattern` `string` required

  The pattern value to match. The format depends on `pattern_type`: a valid email address for EMAIL (e.g. `user@example.com`), a valid domain name for DOMAIN (e.g. `example.com`), or a plain IPv4 or IPv6 address or CIDR block for IP (e.g. `1.2.3.4`, `1.2.3.0/24`, `2606:4700:4700::1111`, or `2606:4700:4700::/48`); the API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` required

  Type of pattern matching.
  - EMAIL: matches a full email address (e.g. `user@example.com`)
  - DOMAIN: matches a domain name (e.g. `example.com`)
  - IP: matches a plain IPv4 or IPv6 address (e.g. `1.2.3.4` or `2606:4700:4700::1111`) or CIDR block (e.g. `1.2.3.0/24` or `2606:4700:4700::/48`). The API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
  - UNKNOWN: deprecated; you cannot use this when creating or updating policies, but it may appear on existing entries.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security block-senders delete`

Removes a blocked sender pattern. After deletion, emails from this sender will no longer be automatically blocked based on this rule.

```sh
cf email-security block-senders delete <pattern-id>
```

- `<PATTERN-ID>` `string` required

  Blocked sender pattern identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security block-senders edit`

Updates an existing blocked sender pattern. Only provided fields will be modified. The pattern will continue blocking emails until deleted.

```sh
cf email-security block-senders edit <pattern-id> [options]
```

- `<PATTERN-ID>` `string` required

  Blocked sender pattern identifier.
- `--comments` `string` The comments field
- `--expires-at` `string` Timestamp at which the pattern expires. After this time, Email Security ignores the pattern. The value must lie in the future. Send `null` to clear the expiration.
- `--is-regex` `boolean` Whether `pattern` is a regular expression instead of a literal value.
- `--pattern` `string` The pattern value to match. The format depends on `pattern_type`: a valid email address for EMAIL (e.g. `user@example.com`), a valid domain name for DOMAIN (e.g. `example.com`), or a plain IPv4 or IPv6 address or CIDR block for IP (e.g. `1.2.3.4`, `1.2.3.0/24`, `2606:4700:4700::1111`, or `2606:4700:4700::/48`); the API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` Type of pattern matching.
  - EMAIL: matches a full email address (e.g. `user@example.com`)
  - DOMAIN: matches a domain name (e.g. `example.com`)
  - IP: matches a plain IPv4 or IPv6 address (e.g. `1.2.3.4` or `2606:4700:4700::1111`) or CIDR block (e.g. `1.2.3.0/24` or `2606:4700:4700::/48`). The API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
  - UNKNOWN: deprecated; you cannot use this when creating or updating policies, but it may appear on existing entries.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security block-senders get`

Retrieves details for a specific blocked sender pattern including its pattern type, value, and metadata.

```sh
cf email-security block-senders get <pattern-id>
```

- `<PATTERN-ID>` `string` required

  Blocked sender pattern identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security block-senders list`

Returns a paginated list of blocked email sender patterns. These patterns prevent emails from matching senders from being delivered. Supports filtering by pattern type and searching across patterns.

```sh
cf email-security block-senders list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"pattern" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` Filter by pattern type.
- `--pattern` `string` Filter by pattern value.
- `--expired` `boolean` Filter to return only expired patterns ( `true`) or only patterns that still apply ( `false`). Omit to return both.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security block-senders update`

Replaces an existing blocked sender pattern in full. Unlike PATCH, every field is taken from the request body, so optional fields that are omitted are reset rather than left untouched. Use this when managing blocked senders declaratively.

```sh
cf email-security block-senders update <pattern-id> [options]
```

- `<PATTERN-ID>` `string` required

  Blocked sender pattern identifier.
- `--comments` `string` The comments field
- `--expires-at` `string` Timestamp at which the pattern expires. After this time, Email Security ignores the pattern. The value must lie in the future. Send `null` to clear the expiration.
- `--is-regex` `boolean` required

  Whether `pattern` is a regular expression instead of a literal value.
- `--pattern` `string` required

  The pattern value to match. The format depends on `pattern_type`: a valid email address for EMAIL (e.g. `user@example.com`), a valid domain name for DOMAIN (e.g. `example.com`), or a plain IPv4 or IPv6 address or CIDR block for IP (e.g. `1.2.3.4`, `1.2.3.0/24`, `2606:4700:4700::1111`, or `2606:4700:4700::/48`); the API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
- `--pattern-type` `"EMAIL" | "DOMAIN" | "IP" | "UNKNOWN"` required

  Type of pattern matching.
  - EMAIL: matches a full email address (e.g. `user@example.com`)
  - DOMAIN: matches a domain name (e.g. `example.com`)
  - IP: matches a plain IPv4 or IPv6 address (e.g. `1.2.3.4` or `2606:4700:4700::1111`) or CIDR block (e.g. `1.2.3.0/24` or `2606:4700:4700::/48`). The API rejects private or unique-local, loopback, link-local, unspecified, and IPv4 broadcast addresses, including their IPv4-mapped IPv6 equivalents.
  - UNKNOWN: deprecated; you cannot use this when creating or updating policies, but it may appear on existing entries.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `email-security trusted-domains`

Manage [trusted domains](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/trusted-domains/) that are exempt from lookalike (`--is-similarity`) and new domain (`--is-recent`) detections.

### `email-security trusted-domains bulk-apply`

Executes multiple trusted domain operations atomically: delete, partially update, replace, and create trusted domain patterns in a single request. All four operation arrays (deletes, patches, puts, posts) are required and executed in order. Send empty arrays for unused operations.

```sh
cf email-security trusted-domains bulk-apply [options]
```

- `--deletes` `string` required

  IDs of the trusted domain patterns to delete. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--patches` `string` required

  Partial updates to apply — each entry carries the pattern's ID and only the fields to change. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"comments"?: (string | null), "is\_recent"?: boolean, "is\_regex"?: boolean, "is\_similarity"?: boolean, "pattern"?: string} & {"id": string})]. ? marks optional keys.
- `--posts` `string` required

  Trusted domain patterns to create. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"is\_recent": boolean, "is\_regex": boolean, "is\_similarity": boolean, "pattern": string, "comments"?: (string | null)}]. ? marks optional keys.
- `--puts` `string` required

  Full replacements to apply — each entry carries the pattern's ID and every field of its new value. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"is\_recent": boolean, "is\_regex": boolean, "is\_similarity": boolean, "pattern": string, "comments"?: (string | null)} & {"id": string})]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security trusted-domains create`

Creates a new trusted domain pattern. Use for partner domains or approved senders that should bypass recent domain registration and similarity checks. Configure whether it prevents recent domain or spoof dispositions.

```sh
cf email-security trusted-domains create [options]
```

- `--comments` `string` The comments field
- `--is-recent` `boolean` required

  Select to prevent recently registered domains from triggering a Suspicious or Malicious disposition.
- `--is-regex` `boolean` required

  Whether `pattern` is a regular expression instead of a literal domain.
- `--is-similarity` `boolean` required

  Select for partner or other approved domains that have similar spelling to your connected domains. Prevents listed domains from triggering a Spoof disposition.
- `--pattern` `string` required

  The domain pattern to trust, e.g. `example.com`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security trusted-domains delete`

Removes a trusted domain pattern. After deletion, emails from this domain will be subject to normal recent domain and similarity checks.

```sh
cf email-security trusted-domains delete <trusted-domain-id>
```

- `<TRUSTED-DOMAIN-ID>` `string` required

  Trusted domain identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security trusted-domains edit`

Updates an existing trusted domain pattern. Only provided fields will be modified. Changes take effect for new emails matching the pattern.

```sh
cf email-security trusted-domains edit <trusted-domain-id> [options]
```

- `<TRUSTED-DOMAIN-ID>` `string` required

  Trusted domain identifier.
- `--comments` `string` The comments field
- `--is-recent` `boolean` Select to prevent recently registered domains from triggering a Suspicious or Malicious disposition.
- `--is-regex` `boolean` Whether `pattern` is a regular expression instead of a literal domain.
- `--is-similarity` `boolean` Select for partner or other approved domains that have similar spelling to your connected domains. Prevents listed domains from triggering a Spoof disposition.
- `--pattern` `string` The domain pattern to trust, e.g. `example.com`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security trusted-domains get`

Retrieves details for a specific trusted domain pattern including its pattern value, whether it uses regex matching, and which detection types it affects.

```sh
cf email-security trusted-domains get <trusted-domain-id>
```

- `<TRUSTED-DOMAIN-ID>` `string` required

  Trusted domain identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security trusted-domains list`

Returns a paginated list of trusted domain patterns. Trusted domains prevent false positives for recently registered domains and lookalike domain detections. Patterns can use regular expressions for flexible matching.

```sh
cf email-security trusted-domains list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"pattern" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--is-recent` `boolean` Filter to show only recently registered domains that are trusted to prevent triggering Suspicious or Malicious dispositions.
- `--is-similarity` `boolean` Filter to show only proximity domains (partner or approved domains with similar spelling to connected domains) that prevent Spoof dispositions.
- `--pattern` `string` Pattern
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security trusted-domains update`

Replaces an existing trusted domain in full. Unlike PATCH, every field is taken from the request body, so optional fields that are omitted are reset rather than left untouched. Use this when managing trusted domains declaratively.

```sh
cf email-security trusted-domains update <trusted-domain-id> [options]
```

- `<TRUSTED-DOMAIN-ID>` `string` required

  Trusted domain identifier.
- `--comments` `string` The comments field
- `--is-recent` `boolean` required

  Select to prevent recently registered domains from triggering a Suspicious or Malicious disposition.
- `--is-regex` `boolean` required

  Whether `pattern` is a regular expression instead of a literal domain.
- `--is-similarity` `boolean` required

  Select for partner or other approved domains that have similar spelling to your connected domains. Prevents listed domains from triggering a Spoof disposition.
- `--pattern` `string` required

  The domain pattern to trust, e.g. `example.com`.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `email-security content-policies`

Manage [blocked content](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/blocked-content/) policies that match a regular expression in the subject (`SUBJECT`), body (`BODY`), or both.

### `email-security content-policies bulk-apply`

Executes multiple content policy operations atomically: delete, partially update, replace, and create content policies in a single request. All four operation arrays (deletes, patches, puts, posts) are required and executed in order. Send empty arrays for unused operations.

```sh
cf email-security content-policies bulk-apply [options]
```

- `--deletes` `string` required

  IDs of the content policies to delete. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--patches` `string` required

  Partial updates to apply — each entry carries the policy's ID and only the fields to change. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"enabled"?: boolean, "expires\_at"?: (string | null), "name"?: string, "notes"?: (string | null), "pattern"?: string, ...more} & {"id": string})]. ? marks optional keys.
- `--posts` `string` required

  Content policies to create. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"enabled": boolean, "name": string, "pattern": string, "targets": \["SUBJECT" | "BODY"], "expires\_at"?: (string | null), ...more}]. ? marks optional keys.
- `--puts` `string` required

  Full replacements to apply — each entry carries the policy's ID and every field of its new value. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"enabled": boolean, "name": string, "pattern": string, "targets": \["SUBJECT" | "BODY"], "expires\_at"?: (string | null), ...more} & {"id": string})]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security content-policies create`

Creates a new content policy. Emails whose subject or body matches the pattern will be subject to the configured action.

```sh
cf email-security content-policies create [options]
```

- `--enabled` `boolean` required

  Whether the policy is active.
- `--expires-at` `string` Timestamp at which the policy expires. After this time, Email Security ignores the policy. The value must lie in the future. Send `null` to clear the expiration.
- `--name` `string` required

  Human-readable name of the policy.
- `--notes` `string` Optional note describing the purpose of the policy.
- `--pattern` `string` required

  Regular expression the policy matches against.
- `--targets` `string` required

  Parts of the email the pattern is matched against.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security content-policies delete`

Removes a content policy. After deletion, emails will no longer be evaluated against this pattern.

```sh
cf email-security content-policies delete <policy-id>
```

- `<POLICY-ID>` `string` required

  Content policy identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security content-policies edit`

Updates an existing content policy. Only provided fields will be modified.

```sh
cf email-security content-policies edit <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  Content policy identifier.
- `--enabled` `boolean` Whether the policy is active.
- `--expires-at` `string` Timestamp at which the policy expires. After this time, Email Security ignores the policy. The value must lie in the future. Send `null` to clear the expiration.
- `--name` `string` Human-readable name of the policy.
- `--notes` `string` Optional note describing the purpose of the policy.
- `--pattern` `string` Regular expression the policy matches against.
- `--targets` `string` Parts of the email the pattern is matched against.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security content-policies get`

Retrieves details for a specific content policy including its pattern, targets, and metadata.

```sh
cf email-security content-policies get <policy-id>
```

- `<POLICY-ID>` `string` required

  Content policy identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security content-policies list`

Returns a paginated list of content policies. These policies match against the subject or body of emails using a pattern. Supports filtering by name or enabled status, and searching across name and pattern fields.

```sh
cf email-security content-policies list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"name" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--enabled` `boolean` Filter by enabled status.
- `--name` `string` Filter by exact policy name.
- `--expired` `boolean` Filter to return only expired policies ( `true`) or only policies that still apply ( `false`). Omit to return both.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security sending-domain-restrictions`

Manage [partner domain TLS](https://developers.cloudflare.com/cloudflare-one/email-security/policies/inbound/partner-domain-tls/) entries that require TLS for mail from specific domains.

### `email-security sending-domain-restrictions create`

Creates a new sending domain restriction to enforce TLS requirements for a domain. Emails without TLS from this domain will be dropped unless the subdomain is in the exclude list.

```sh
cf email-security sending-domain-restrictions create [options]
```

- `--comments` `string` The comments field
- `--domain` `string` required

  Domain that requires TLS enforcement.
- `--exclude` `string` required

  Subdomains to exempt from TLS requirements.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security sending-domain-restrictions delete`

Removes a sending domain restriction. After deletion, TLS will no longer be enforced for emails from this domain.

```sh
cf email-security sending-domain-restrictions delete <sending-domain-restriction-id>
```

- `<SENDING-DOMAIN-RESTRICTION-ID>` `string` required

  Sending domain restriction identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security sending-domain-restrictions edit`

Updates an existing sending domain restriction. Only provided fields will be modified. Changes affect which domains require TLS and which subdomains are excluded.

```sh
cf email-security sending-domain-restrictions edit <sending-domain-restriction-id> [options]
```

- `<SENDING-DOMAIN-RESTRICTION-ID>` `string` required

  Sending domain restriction identifier.
- `--comments` `string` The comments field
- `--domain` `string` Domain that requires TLS enforcement.
- `--exclude` `string` Subdomains to exempt from TLS requirements.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security sending-domain-restrictions get`

Retrieves details for a specific sending domain restriction including the domain requiring TLS and any excluded subdomains exempt from the TLS requirement.

```sh
cf email-security sending-domain-restrictions get <sending-domain-restriction-id>
```

- `<SENDING-DOMAIN-RESTRICTION-ID>` `string` required

  Sending domain restriction identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security sending-domain-restrictions list`

Returns a paginated list of sending domain restrictions. These restrictions enforce TLS requirements for emails from specific domains. Mail without TLS from restricted domains will be dropped unless the subdomain is in the exclude list. Supports sorting and searching.

```sh
cf email-security sending-domain-restrictions list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"domain" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security url-ignore-patterns`

Manage [URL rewrite ignore patterns](https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/configure-link-actions/#add-patterns-for-urls) for link actions.

### `email-security url-ignore-patterns bulk-apply`

Executes multiple operations atomically. All four operation arrays (deletes, patches, puts, posts) are required and executed in order. Send empty arrays for unused operations.

```sh
cf email-security url-ignore-patterns bulk-apply [options]
```

- `--deletes` `string` required

  IDs of the URL ignore patterns to delete. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--patches` `string` required

  Partial updates to apply — each entry carries the pattern's ID and only the fields to change. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"comments"?: (string | null), "pattern"?: string} & {"id": string})]. ? marks optional keys.
- `--posts` `string` required

  URL ignore patterns to create. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"pattern": string, "comments"?: (string | null)}]. ? marks optional keys.
- `--puts` `string` required

  Full replacements to apply — each entry carries the pattern's ID and every field of its new value. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"pattern": string, "comments"?: (string | null)} & {"id": string})]. ? marks optional keys.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security url-ignore-patterns create`

Creates a new URL rewrite ignore pattern. URLs matching this pattern will not be rewritten.

```sh
cf email-security url-ignore-patterns create [options]
```

- `--comments` `string` Optional note describing the reason for the ignore pattern.
- `--pattern` `string` required

  Regular expression identifying URLs to exempt from rewriting.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security url-ignore-patterns delete`

Removes a URL rewrite ignore pattern. After deletion, URLs matching this pattern will be rewritten again.

```sh
cf email-security url-ignore-patterns delete <pattern-id>
```

- `<PATTERN-ID>` `string` required

  URL ignore pattern identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security url-ignore-patterns edit`

Updates an existing URL rewrite ignore pattern. Only provided fields will be modified.

```sh
cf email-security url-ignore-patterns edit <pattern-id> [options]
```

- `<PATTERN-ID>` `string` required

  URL ignore pattern identifier.
- `--comments` `string` Optional note describing the reason for the ignore pattern.
- `--pattern` `string` Regular expression identifying URLs to exempt from rewriting.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security url-ignore-patterns get`

Returns a single URL rewrite ignore pattern by its identifier.

```sh
cf email-security url-ignore-patterns get <pattern-id>
```

- `<PATTERN-ID>` `string` required

  URL ignore pattern identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security url-ignore-patterns list`

Returns a paginated list of URL rewrite ignore patterns for the account. URLs matching these patterns will not be rewritten.

```sh
cf email-security url-ignore-patterns list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security impersonation-registry`

Manage users in the [impersonation registry](https://developers.cloudflare.com/cloudflare-one/email-security/settings/detection-settings/impersonation-registry/). Entries synced from an integrated directory cannot be edited or deleted with these commands.

### `email-security impersonation-registry create`

Creates a new entry in the impersonation registry to protect against impersonation. Emails attempting to impersonate this identity will be flagged. Supports regex patterns for flexible email matching.

```sh
cf email-security impersonation-registry create [options]
```

- `--comments` `string` Optional note describing the entry.
- `--directory-id` `number` Identifier of the directory the entry was synced from, when directory-synced.
- `--directory-node-id` `number` Identifier of the directory node the entry was synced from, when directory-synced.
- `--email` `string` required

  Email address (or pattern) of the protected identity.
- `--external-directory-node-id` `string` Deprecated. External identifier of the directory node.
- `--is-email-regex` `boolean` required

  Whether `email` is a regular expression instead of a literal address.
- `--name` `string` required

  Display name of the protected identity.
- `--provenance` `"A1S_INTERNAL" | "SNOOPY-CASB_OFFICE_365" | "SNOOPY-OFFICE_365" | "SNOOPY-GOOGLE_DIRECTORY"` Source the entry was created from.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security impersonation-registry delete`

Removes an entry from the impersonation registry. After deletion, this identity will no longer be protected from impersonation.

```sh
cf email-security impersonation-registry delete <impersonation-registry-id>
```

- `<IMPERSONATION-REGISTRY-ID>` `string` required

  Impersonation registry entry identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security impersonation-registry edit`

Updates an existing impersonation registry entry. Only provided fields will be modified. Directory-synced entries can't be updated.

```sh
cf email-security impersonation-registry edit <impersonation-registry-id> [options]
```

- `<IMPERSONATION-REGISTRY-ID>` `string` required

  Impersonation registry entry identifier.
- `--comments` `string` Optional note describing the entry.
- `--directory-id` `number` Identifier of the directory the entry was synced from, when directory-synced.
- `--directory-node-id` `number` Identifier of the directory node the entry was synced from, when directory-synced.
- `--email` `string` Email address (or pattern) of the protected identity.
- `--external-directory-node-id` `string` Deprecated. External identifier of the directory node.
- `--is-email-regex` `boolean` Whether `email` is a regular expression instead of a literal address.
- `--name` `string` Display name of the protected identity.
- `--provenance` `"A1S_INTERNAL" | "SNOOPY-CASB_OFFICE_365" | "SNOOPY-OFFICE_365" | "SNOOPY-GOOGLE_DIRECTORY"` Source the entry was created from.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security impersonation-registry get`

Retrieves details for a specific impersonation registry entry including the protected identity, email pattern, and synchronization source if directory-synced.

```sh
cf email-security impersonation-registry get <impersonation-registry-id>
```

- `<IMPERSONATION-REGISTRY-ID>` `string` required

  Impersonation registry entry identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security impersonation-registry list`

Returns a paginated list of protected identities in the impersonation registry. These entries define identities and email addresses to protect from impersonation attacks. Can be manually added or automatically synced from directory integrations.

```sh
cf email-security impersonation-registry list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"name" | "email" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--provenance` `"A1S_INTERNAL" | "SNOOPY-CASB_OFFICE_365" | "SNOOPY-OFFICE_365" | "SNOOPY-GOOGLE_DIRECTORY"` Provenance
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security domains`

List and configure the [domains](https://developers.cloudflare.com/cloudflare-one/email-security/setup/manage-domains/) that Email security protects, and check domain verification status.

### `email-security domains bulk-apply`

Executes multiple domain operations in a single request. All four operation arrays (deletes, patches, puts, posts) are required and executed in order. Send empty arrays for unused operations.

```sh
cf email-security domains bulk-apply [options]
```

- `--deletes` `string` required

  IDs of the domains to remove protection from. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"id": string}].
- `--patches` `string` required

  Partial updates to apply — each entry carries the domain's ID and only the fields to change. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"allowed\_delivery\_modes"?: \["DIRECT" | "BCC" | "JOURNAL" | ...more], "drop\_dispositions"?: \["MALICIOUS" | "MALICIOUS-BEC" | "SUSPICIOUS" | ...more], "folder"?: ("AllItems" | "Inbox" | null), ...more} & {"id": string})]. ? marks optional keys.
- `--posts` `string` required

  Domains to add protection for. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"allowed\_delivery\_modes": \["DIRECT" | "BCC" | "JOURNAL" | ...more], "domain": string, "drop\_dispositions": \["MALICIOUS" | "MALICIOUS-BEC" | "SUSPICIOUS" | ...more], "ip\_restrictions": \[string], ...more}].
- `--puts` `string` required

  Full replacements to apply — each entry carries the domain's ID and every field of its new value. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"allowed\_delivery\_modes": \["DIRECT" | "BCC" | "JOURNAL" | ...more], "drop\_dispositions": \["MALICIOUS" | "MALICIOUS-BEC" | "SUSPICIOUS" | ...more], "ip\_restrictions": \[string], ...more} & {"id": string})].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security domains create`

Protects a new email domain by adding it to Email Security. Accepts a flat configuration object covering all delivery modes. Returns the newly created domain configuration.

```sh
cf email-security domains create [options]
```

- `--allowed-delivery-modes` `string` required

  Delivery modes to onboard the domain through.
- `--domain` `string` required

  The email domain to protect.
- `--drop-dispositions` `string` required

  Dispositions to drop instead of delivering, e.g. `["MALICIOUS", "SPAM"]`.
- `--folder` `"AllItems" | "Inbox"` The mailbox folder to scan, for API-scanning domains.
- `--integration-id` `string` Identifier of the CASB integration that authorizes this domain. The integration also enables API scanning, post-delivery actions, and directory sync.
- `--ip-restrictions` `string` required

  Source IP ranges mail is accepted from. Any other source is rejected.
- `--lookback-hops` `number` Number of hops to trace back through received headers when reconstructing the original message (1-20).
- `--regions` `string` required

  Regions that process messages for this domain, e.g. `["GLOBAL"]` or `["US"]`.
- `--require-tls-inbound` `boolean` Require TLS on inbound connections.
- `--require-tls-outbound` `boolean` Require TLS on outbound connections.
- `--transport` `string` The mail transport hostname for MX/Inline delivery — the MX record Cloudflare delivers email to (e.g. `mx.example.com`).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security domains delete`

Removes email security protection from a domain. After deletion, emails for this domain will no longer be processed by Email Security. This action cannot be undone.

```sh
cf email-security domains delete <domain-id>
```

- `<DOMAIN-ID>` `string` required

  Domain identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security domains edit`

Updates configuration for a protected email domain. Only provided fields will be modified. Changes affect delivery mode, security settings, and regional processing.

```sh
cf email-security domains edit <domain-id> [options]
```

- `<DOMAIN-ID>` `string` required

  Domain identifier.
- `--allowed-delivery-modes` `string` Delivery modes to onboard the domain through.
- `--drop-dispositions` `string` Dispositions to drop instead of delivering, e.g. `["MALICIOUS", "SPAM"]`.
- `--folder` `"AllItems" | "Inbox"` The mailbox folder to scan, for API-scanning domains.
- `--integration-id` `string` Identifier of the CASB integration that authorizes this domain. The integration also enables API scanning, post-delivery actions, and directory sync.
- `--ip-restrictions` `string` Source IP ranges mail is accepted from. Any other source is rejected.
- `--lookback-hops` `number` Number of hops to trace back through received headers when reconstructing the original message (1-20).
- `--regions` `string` Regions that process messages for this domain, e.g. `["GLOBAL"]` or `["US"]`.
- `--require-tls-inbound` `boolean` Require TLS on inbound connections.
- `--require-tls-outbound` `boolean` Require TLS on outbound connections.
- `--transport` `string` The mail transport hostname for MX/Inline delivery — the MX record Cloudflare delivers email to (e.g. `mx.example.com`).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security domains get`

Retrieves detailed information for a specific protected email domain including its delivery configuration, SPF/DMARC status, and authorization state.

```sh
cf email-security domains get <domain-id>
```

- `<DOMAIN-ID>` `string` required

  Domain identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security domains list`

Returns a paginated list of email domains protected by Email Security. Includes domain configuration, delivery modes, and authorization status. Supports filtering by delivery mode and integration ID.

```sh
cf email-security domains list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--search` `string` Search term for filtering records. Behavior may change.
- `--order` `"domain" | "created_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--allowed-delivery-mode` `"DIRECT" | "BCC" | "JOURNAL" | "API" | "RETRO_SCAN"` Delivery mode to filter by.
- `--domain` `string` Domain names to filter by.
- `--active-delivery-mode` `"DIRECT" | "BCC" | "JOURNAL" | "API" | "RETRO_SCAN"` Currently active delivery mode to filter by.
- `--integration-id` `string` Integration ID to filter by.
- `--status` `"PENDING" | "ACTIVE" | "FAILED" | "TIMEOUT"` Filters response to domains with the provided status.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security domains update`

Replaces all mutable fields of a protected email domain in a single atomic operation. Unlike PATCH, all non-computed fields are required.

```sh
cf email-security domains update <domain-id> [options]
```

- `<DOMAIN-ID>` `string` required

  Domain identifier.
- `--allowed-delivery-modes` `string` required

  Delivery modes to onboard the domain through.
- `--drop-dispositions` `string` required

  Dispositions to drop instead of delivering, e.g. `["MALICIOUS", "SPAM"]`.
- `--folder` `"AllItems" | "Inbox"` The mailbox folder to scan, for API-scanning domains.
- `--integration-id` `string` Identifier of the CASB integration that authorizes this domain. The integration also enables API scanning, post-delivery actions, and directory sync.
- `--ip-restrictions` `string` required

  Source IP ranges mail is accepted from. Any other source is rejected.
- `--lookback-hops` `number` Number of hops to trace back through received headers when reconstructing the original message (1-20).
- `--regions` `string` required

  Regions that process messages for this domain, e.g. `["GLOBAL"]` or `["US"]`.
- `--require-tls-inbound` `boolean` Require TLS on inbound connections.
- `--require-tls-outbound` `boolean` Require TLS on outbound connections.
- `--transport` `string` The mail transport hostname for MX/Inline delivery — the MX record Cloudflare delivers email to (e.g. `mx.example.com`).
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security domains verification get`

Returns the DNS TXT record information when the domain ownership isn't verified through Cloudflare zone ownership or CASB integration.

```sh
cf email-security domains verification get <domain-id>
```

- `<DOMAIN-ID>` `string` required

  Domain identifier.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security investigate`

[Search messages](https://developers.cloudflare.com/cloudflare-one/email-security/investigation/search-email/), get message details, detections, raw content, mail trace, and action logs, and move or release specific messages.

### `email-security investigate action-log list`

Returns the list of post-delivery actions (moves, quarantine releases, previews, etc.) that have been applied to a specific email message.

```sh
cf email-security investigate action-log list [options]
```

- `--investigate-id` `string` required

  Unique identifier for a message retrieved from investigation.
- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security investigate detections get`

Returns detection details such as threat categories and sender information for messages with a detection.

```sh
cf email-security investigate detections get <investigate-id>
```

- `<INVESTIGATE-ID>` `string` required

  Unique identifier for a message retrieved from investigation.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security investigate get`

Retrieves comprehensive details for a specific email message including headers, recipients, sender information, and current quarantine status. Use the investigate\_id from search results to fetch detailed information.

```sh
cf email-security investigate get <investigate-id> [options]
```

- `<INVESTIGATE-ID>` `string` required

  Unique identifier for a message retrieved from investigation.
- `--submission` `boolean` When true, search the submissions datastore only. When false or omitted, search the regular datastore only.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security investigate list`

Returns information for each email that matches the provided search parameters.

```sh
cf email-security investigate list [options]
```

- `--start` `string` The beginning of the search date range. Defaults to `now - 30 days`. Must not be in the future.
- `--end` `string` The end of the search date range. Defaults to `now`.
- `--query` `string` Space-delimited term matched case-insensitively against message metadata — sender, recipient, subject, attachment names and hashes, and message ID.
- `--detections-only` `boolean` Whether to include only detections in search results.
- `--final-disposition` `"MALICIOUS" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "NONE"` Dispositions to filter by.
- `--metric` `string` Metric to aggregate the results by.
- `--message-action` `"PREVIEW" | "QUARANTINE_RELEASED" | "MOVED"` Message actions to filter by.
- `--recipient` `string` Filter by recipient. Matches an email address or a domain.
- `--sender` `string` Filter by sender. Matches an email address or a domain.
- `--smtp-helo-ip` `string` Matches messages whose SMTP HELO server IP address equals this value.
- `--alert-id` `string` Filter by alert ID.
- `--domain` `string` Filter by a domain found in the email — sender domain, recipient domain, or a domain in a link.
- `--message-id` `string` Filter by the RFC 5322 Message-ID header.
- `--subject` `string` Search for messages containing individual keywords in any order within the subject.
- `--delivery-status` `"delivered" | "moved" | "quarantined" | "rejected" | "deferred" | "bounced" | "queued" | "move_failed"` Delivery status to filter by.
- `--cursor` `string` Pagination cursor from the previous response's `result_info`.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--page` `number` Deprecated: Use cursor pagination instead. End of life: November 1, 2026.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security investigate move`

Moves one or more messages to a specified mailbox folder (Inbox, JunkEmail, DeletedItems, RecoverableItemsDeletions, or RecoverableItemsPurges). Requires active integration. Operates on an explicit list of messages; to move all messages matching a search, create a bulk action job instead.

```sh
cf email-security investigate move [options]
```

- `--destination` `"Inbox" | "JunkEmail" | "DeletedItems" | "RecoverableItemsDeletions" | "RecoverableItemsPurges"` required

  The mailbox folder to move messages to.
- `--expected-disposition` `"MALICIOUS" | "MALICIOUS-BEC" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "ENCRYPTED" | "EXTERNAL" | "UNKNOWN" | "NONE"` Nonfunctional field. End of life: December 1, 2026.
- `--ids` `string` required

  List of message IDs to move.
- `--postfix-ids` `string` Deprecated, use `ids` instead. End of life: November 1, 2026.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security investigate preview generate`

Generates a preview image for a message that was not flagged as a detection. The message is rendered from the copy in the recipient's mailbox, so this requires an active integration and only works while the message is still in the recipient's inbox. Returns a base64-encoded PNG screenshot of the email body. For messages with a detection, use the detection preview endpoint instead.

```sh
cf email-security investigate preview generate [options]
```

- `--id` `string` required

  Unique identifier for a message retrieved from investigation.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security investigate preview get`

Returns a preview of the message body as a base64-encoded PNG image for any message with a detection. For messages without a detection, use the non-detection preview endpoint instead.

```sh
cf email-security investigate preview get <investigate-id>
```

- `<INVESTIGATE-ID>` `string` required

  Unique identifier for a message retrieved from investigation.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security investigate raw get`

Returns the raw EML content of any message with a detection.

```sh
cf email-security investigate raw get <investigate-id>
```

- `<INVESTIGATE-ID>` `string` required

  Unique identifier for a message retrieved from investigation.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security investigate release`

Delivers one or more quarantined messages to their intended recipients, for cases where a message was incorrectly quarantined. Operates on an explicit list of messages; to release all messages matching a search, create a bulk action job instead. The response includes delivery status for each recipient.

```sh
cf email-security investigate release [options]
```

- `--ids` `string` required

  Investigate IDs of the messages to release.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security investigate trace get`

Retrieves delivery and processing trace information for an email message. Shows the delivery path, retraction history, and move operations performed on the message. Useful for debugging delivery issues.

```sh
cf email-security investigate trace get <investigate-id>
```

- `<INVESTIGATE-ID>` `string` required

  Unique identifier for a message retrieved from investigation.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security bulk-actions`

Move or release every message that matches a search in one background job, and track or cancel the job. Run `cf email-security investigate list` with the same search options first to review which messages match.

### `email-security bulk-actions cancel`

Cancels the job, marking it as cancelled and stopping any pending message processing. The job record remains visible in list and detail endpoints.

```sh
cf email-security bulk-actions cancel <job-id>
```

- `<JOB-ID>` `string` required

  Identifier of the bulk action job to cancel.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security bulk-actions create`

Creates a new bulk action job to move or release messages that match the provided search parameters. To move or release an explicit list of known messages instead of a search, use the move or release endpoints.

```sh
cf email-security bulk-actions create [options]
```

- `--action` `"MOVE" | "RELEASE"` required

  The action the job performs on every message matching the search parameters.
- `--comment` `string` Optional note describing the job.
- `--destination` `"Inbox" | "JunkEmail" | "DeletedItems" | "RecoverableItemsDeletions" | "RecoverableItemsPurges"` Required when action is 'MOVE'.
- `--expected-disposition` `"MALICIOUS" | "MALICIOUS-BEC" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "ENCRYPTED" | "EXTERNAL" | "UNKNOWN" | "NONE"` Nonfunctional field. End of life: December 1, 2026.
- `--search-params-action-log` `boolean` default: false

  Deprecated, use `GET /investigate/{investigate_id}/action_log` instead. End of life: November 1, 2026.
- `--search-params-alert-id` `string` Alert ID of the detection to filter by.
- `--search-params-delivery-status` `"delivered" | "moved" | "quarantined" | "rejected" | "deferred" | "bounced" | "queued" | "move_failed"` Delivery status to filter by.
- `--search-params-detections-only` `boolean` default: true

  Whether to include only detections in search results.
- `--search-params-domain` `string` Match messages that mention this domain — sender domain, recipient domain, or a domain in a link.
- `--search-params-end` `string` End of search date range.
- `--search-params-exact-subject` `string` Match messages whose subject line equals this value exactly.
- `--search-params-final-disposition` `"MALICIOUS" | "MALICIOUS-BEC" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "ENCRYPTED" | "EXTERNAL" | "UNKNOWN" | "NONE"` Dispositions to filter by.
- `--search-params-message-action` `"PREVIEW" | "QUARANTINE_RELEASED" | "MOVED"` Message actions to filter by.
- `--search-params-message-id` `string` Message-ID header value to filter by.
- `--search-params-metric` `string` Metric name to filter the search by.
- `--search-params-query` `string` Space-delimited search term. Case-insensitive.
- `--search-params-recipient` `string` Match messages whose recipient is this email address or domain.
- `--search-params-sender` `string` Match messages whose sender is this email address or domain.
- `--search-params-smtp-helo-ip` `string` Matches messages whose SMTP HELO server IP address equals this value.
- `--search-params-start` `string` Beginning of search date range.
- `--search-params-subject` `string` Match messages whose subject contains these keywords, in any order.
- `--search-params-submissions` `boolean` default: false

  Whether to search reclassification submissions instead of original messages.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security bulk-actions delete`

Deletes the job, removing it from all list and detail endpoints. Only jobs in a terminal state (`COMPLETED`, `CANCELLED`, or `FAILED`) can be deleted. To stop an in-progress job without removing it, use the cancel endpoint instead.

```sh
cf email-security bulk-actions delete <job-id>
```

- `<JOB-ID>` `string` required

  Identifier of the bulk action job.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `email-security bulk-actions get`

Returns the status and details of a specific bulk action job.

```sh
cf email-security bulk-actions get <job-id>
```

- `<JOB-ID>` `string` required

  Identifier of the bulk action job.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security bulk-actions list`

Returns a paginated list of bulk action jobs for the account.

```sh
cf email-security bulk-actions list [options]
```

- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--action-type` `"MOVE" | "RELEASE"` Filter jobs by the action they perform.
- `--status` `"PENDING" | "DISCOVERING" | "PROCESSING" | "COMPLETED" | "FAILED" | "CANCELLED"` Filter jobs by their processing status.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `email-security bulk-actions messages list`

Returns the individual messages associated with a bulk action job, including their processing status.

```sh
cf email-security bulk-actions messages list [options]
```

- `--job-id` `string` required

  Identifier of the bulk action job whose messages to list.
- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--status` `"PENDING" | "PROCESSING" | "COMPLETED" | "FAILED" | "CANCELLED" | "SKIPPED"` Filter the job's messages by their processing status.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security submissions`

[Submit messages for reclassification](https://developers.cloudflare.com/cloudflare-one/email-security/submissions/#submit-messages-for-review) or report missed detections, and list team and user submissions. To reclassify a message as clean, set `expected_disposition` to `NONE`.

### `email-security submissions create`

Submits messages for reclassification or to report missed detections.

```sh
cf email-security submissions create [options]
```

- `--messages` `string` required

  The messages field. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"alert\_id": string, "expected\_disposition": "MALICIOUS" | "SUSPICIOUS" | "SPOOF" | ...more, "escalated\_submission\_id"?: string}]. ? marks optional keys.
- `--type` `"reclassification" | "missed_detection"` required

  The type field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `email-security submissions list`

Returns information for submissions made to reclassify emails. Shows the status, outcome, and disposition changes for reclassification requests made by users or the security team. Useful for tracking false positive/negative reports.

```sh
cf email-security submissions list [options]
```

- `--start` `string` The beginning of the search date range. Defaults to `now - 30 days`.
- `--end` `string` The end of the search date range. Defaults to `now`.
- `--type` `"TEAM" | "USER"` Filter by who created the submission — `TEAM` for security team members or `USER` for end users.
- `--submission-id` `string` Filter by a specific submission ID.
- `--original-disposition` `"MALICIOUS" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "NONE"` The disposition a message is submitted to have.
- `--requested-disposition` `"MALICIOUS" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "NONE"` The disposition a message is submitted to have.
- `--outcome-disposition` `"MALICIOUS" | "SUSPICIOUS" | "SPOOF" | "SPAM" | "BULK" | "NONE"` The disposition a message is submitted to have.
- `--status` `string` Filter by review status — `escalated`, `reviewed`, or `unreviewed`.
- `--query` `string` Search term for filtering submissions.
- `--escalated-from-user` `boolean` When true, return only submissions that were escalated by an end user (vs. by the security team). When false, return only submissions that were not escalated by an end user. When omitted, no filter is applied.
- `--order` `"submission_id" | "subject" | "original_disposition" | "requested_disposition" | "outcome_disposition" | "requested_at"` Field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security phishguard`

List reports from the [PhishGuard](https://developers.cloudflare.com/cloudflare-one/email-security/phishguard/) team.

### `email-security phishguard reports list`

Retrieves PhishGuard security alert reports for a specified date range. Reports include detected threats, dispositions, and contextual information. Use for security monitoring and threat analysis.

```sh
cf email-security phishguard reports list [options]
```

- `--start` `string` Start of the time range (RFC3339). Takes precedence over from\_date.
- `--end` `string` End of the time range (RFC3339). Takes precedence over to\_date.
- `--from-date` `string` Deprecated, use `start` instead. Start date in YYYY-MM-DD format.
- `--to-date` `string` Deprecated, use `end` instead. End date in YYYY-MM-DD format.
- `--page` `number` Current page within paginated list of results.
- `--per-page` `number` The number of results per page. Maximum value is 1000.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `email-security analytics`

Get an aggregated monthly report of detections, dispositions, and policy activity for the trailing 12 months.

### `email-security analytics monthly-report get`

Returns an aggregated monthly email security report including detections, dispositions, and policy activity for the trailing 12 months.

```sh
cf email-security analytics monthly-report get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/#page","headline":"Email security CLI commands","description":"Manage Email security with the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/email-security/cli-commands/og.png?v=2f1b9957f294faef","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
