---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Access with the Cloudflare CLI (cf).
title: Access CLI commands
image: https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/og.png?v=680972b0aa0207c1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Access CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) to manage Access resources. To get started, install `cf` and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Apps and Policies Read** permission (or **Access: Apps and Policies Write** to make changes).

Note

`cf zero-trust access` commands operate on remote Cloudflare resources only (`--local` is not supported).

- `applications create` and `applications update` only accept `--body`. Pass the application as inline JSON. If it is stored in `app.json`, use `--body "$(cat app.json)"`.
- `update` commands replace the whole resource. Pass the current values of any fields that you want to keep. For example, `applications update` requires `type` and `destinations`, and `policies update` clears a policy's `session_duration` if you omit `--session-duration`. Use the matching `get` command to read the current values first.
- Pass `-f` ( `--force`) to `delete`, `revoke`, and `revoke-tokens` commands to skip the confirmation prompt in scripts, CI, or coding agents.

## `zero-trust access applications`

Create and manage [Access applications](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/), including self-hosted, SaaS, infrastructure, and bookmark applications. Use `policy-tests` to [test policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/policy-management/#test-your-policies) against your users, `revoke-tokens` to [revoke application sessions](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-application), and `short-lived-certificates` to manage [short-lived certificates](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/short-lived-certificates-legacy/).

### `zero-trust access applications create`

Adds a new application to Access.

```sh
cf zero-trust access applications create
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access applications delete`

Deletes an application from Access.

```sh
cf zero-trust access applications delete <app-id>
```

- `<APP-ID>` `string` required

  App ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access applications get`

Fetches information about an Access application.

```sh
cf zero-trust access applications get <app-id>
```

- `<APP-ID>` `string` required

  App ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications list`

Lists all Access applications in an account or zone.

```sh
cf zero-trust access applications list [options]
```

- `--name` `string` The name of the app.
- `--domain` `string` The domain of the app.
- `--aud` `string` The aud of the app.
- `--target-attributes` `string` Target Criteria attributes in key=value format.
- `--exact` `boolean` True for only exact string matches against passed name/domain query parameters.
- `--search` `string` Search for apps by other listed query parameters.
- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications policies make-reusable`

Converts an application-scoped policy to a reusable policy. The policy will no longer be exclusively scoped to the application. Further updates to the policy should go through the /accounts/{account\_id}/policies/{uid} endpoint.

```sh
cf zero-trust access applications policies make-reusable <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  The policy ID.
- `--app-id` `string` required

  The application ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications policy-tests create`

Starts an Access policy test.

```sh
cf zero-trust access applications policy-tests create
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access applications policy-tests get`

Fetches the current status of a given Access policy test.

```sh
cf zero-trust access applications policy-tests get <policy-test-id>
```

- `<POLICY-TEST-ID>` `string` required

  The UUID of the policy test.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications policy-tests users list`

Fetches a single page of user results from an Access policy test.

```sh
cf zero-trust access applications policy-tests users list [options]
```

- `--policy-test-id` `string` required

  The UUID of the policy test.
- `--page` `number` Page number of results.
- `--per-page` `number` Per page
- `--status` `"success" | "fail" | "error"` Filter users by their policy evaluation status.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications revoke-tokens`

Revokes all tokens issued for an application.

```sh
cf zero-trust access applications revoke-tokens <app-id>
```

- `<APP-ID>` `string` required

  App ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access applications settings update`

Updates Access application settings.

```sh
cf zero-trust access applications settings update <app-id> [options]
```

- `<APP-ID>` `string` required

  App ID
- `--allow-iframe` `boolean` Enables loading application content in an iFrame.
- `--skip-interstitial` `boolean` Enables automatic authentication through cloudflared.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access applications short-lived-certificates create`

Generates a new short-lived certificate CA and public key.

```sh
cf zero-trust access applications short-lived-certificates create <app-id>
```

- `<APP-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications short-lived-certificates delete`

Deletes a short-lived certificate CA.

```sh
cf zero-trust access applications short-lived-certificates delete <app-id>
```

- `<APP-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access applications short-lived-certificates get`

Fetches a short-lived certificate CA and its public key.

```sh
cf zero-trust access applications short-lived-certificates get <app-id>
```

- `<APP-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications short-lived-certificates list`

Lists short-lived certificate CAs and their public keys.

```sh
cf zero-trust access applications short-lived-certificates list [options]
```

- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access applications update`

Updates an Access application.

```sh
cf zero-trust access applications update <app-id>
```

- `<APP-ID>` `string` required

  App ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access applications user-policy-checks list`

Tests if a specific user has permission to access an application.

```sh
cf zero-trust access applications user-policy-checks list [options]
```

- `--app-id` `string` required

  App ID
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust access policies`

Create and manage reusable [Access policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/). Pass rules as JSON arrays to `--include`, `--exclude`, and `--require`. To attach a policy to an application, add its ID to the application's `policies` array.

### `zero-trust access policies create`

Creates a new Access reusable policy.

```sh
cf zero-trust access policies create [options]
```

- `--approval-groups` `string` Administrators who can approve a temporary authentication request. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"approvals\_needed": number, "email\_addresses"?: \[string], "email\_list\_uuid"?: string}]. ? marks optional keys.
- `--approval-required` `boolean` Requires the user to request access from an administrator at the start of each session.
- `--connection-rules-rdp-allowed-clipboard-local-to-remote-formats` `string` Clipboard formats allowed when copying from local machine to remote RDP session.
- `--connection-rules-rdp-allowed-clipboard-remote-to-local-formats` `string` Clipboard formats allowed when copying from remote RDP session to local machine.
- `--isolation-required` `boolean` Require this application to be served in an isolated browser for users matching this policy. 'Client Web Isolation' must be on for the account in order to use this feature.
- `--mfa-config-allowed-authenticators` `string` Lists the MFA methods that users can authenticate with.
- `--mfa-config-mfa-disabled` `boolean` Indicates whether to disable MFA for this resource. This option is available at the application and policy level.
- `--mfa-config-session-duration` `string` Defines the duration of an MFA session. Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days). Examples: `5m` or `24h`.
- `--purpose-justification-prompt` `string` A custom message that will appear on the purpose justification screen.
- `--purpose-justification-required` `boolean` Require users to enter a justification when they log in to the application.
- `--session-duration` `string` The amount of time that tokens issued for the application will be valid. Must be in the format `300ms` or `2h45m`. Valid time units are: ns, us (or µs), ms, s, m, h.
- `--decision` `"allow" | "deny" | "non_identity" | "bypass"` required

  The action Access will take if a user matches this policy. Infrastructure application policies can only use the Allow action.
- `--exclude` `string` Rules evaluated with a NOT logical operator. To match the policy, a user cannot meet any of the Exclude rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--include` `string` required

  Rules evaluated with an OR logical operator. A user needs to meet only one of the Include rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--name` `string` required

  The name of the Access policy.
- `--policy-resolution-account-id` `string` The account ID used to resolve policy resources and identity for cross-account WARP authentication. The account must be trusted by the account that owns this policy.
- `--require` `string` Rules evaluated with an AND logical operator. To match the policy, a user must meet all of the Require rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access policies delete`

Deletes an Access reusable policy.

```sh
cf zero-trust access policies delete <policy-id>
```

- `<POLICY-ID>` `string` required

  The UUID of the policy
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access policies get`

Fetches a single Access reusable policy.

```sh
cf zero-trust access policies get <policy-id>
```

- `<POLICY-ID>` `string` required

  The UUID of the policy
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access policies list`

Lists Access reusable policies.

```sh
cf zero-trust access policies list [options]
```

- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access policies update`

Updates a Access reusable policy.

```sh
cf zero-trust access policies update <policy-id> [options]
```

- `<POLICY-ID>` `string` required

  The UUID of the policy
- `--approval-groups` `string` Administrators who can approve a temporary authentication request. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"approvals\_needed": number, "email\_addresses"?: \[string], "email\_list\_uuid"?: string}]. ? marks optional keys.
- `--approval-required` `boolean` Requires the user to request access from an administrator at the start of each session.
- `--connection-rules-rdp-allowed-clipboard-local-to-remote-formats` `string` Clipboard formats allowed when copying from local machine to remote RDP session.
- `--connection-rules-rdp-allowed-clipboard-remote-to-local-formats` `string` Clipboard formats allowed when copying from remote RDP session to local machine.
- `--isolation-required` `boolean` Require this application to be served in an isolated browser for users matching this policy. 'Client Web Isolation' must be on for the account in order to use this feature.
- `--mfa-config-allowed-authenticators` `string` Lists the MFA methods that users can authenticate with.
- `--mfa-config-mfa-disabled` `boolean` Indicates whether to disable MFA for this resource. This option is available at the application and policy level.
- `--mfa-config-session-duration` `string` Defines the duration of an MFA session. Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days). Examples: `5m` or `24h`.
- `--purpose-justification-prompt` `string` A custom message that will appear on the purpose justification screen.
- `--purpose-justification-required` `boolean` Require users to enter a justification when they log in to the application.
- `--session-duration` `string` The amount of time that tokens issued for the application will be valid. Must be in the format `300ms` or `2h45m`. Valid time units are: ns, us (or µs), ms, s, m, h.
- `--decision` `"allow" | "deny" | "non_identity" | "bypass"` required

  The action Access will take if a user matches this policy. Infrastructure application policies can only use the Allow action.
- `--exclude` `string` Rules evaluated with a NOT logical operator. To match the policy, a user cannot meet any of the Exclude rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--include` `string` required

  Rules evaluated with an OR logical operator. A user needs to meet only one of the Include rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--name` `string` required

  The name of the Access policy.
- `--policy-resolution-account-id` `string` The account ID used to resolve policy resources and identity for cross-account WARP authentication. The account must be trusted by the account that owns this policy.
- `--require` `string` Rules evaluated with an AND logical operator. To match the policy, a user must meet all of the Require rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access rule-groups`

Create and manage [rule groups](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/groups/) (formerly Access groups) that you can reference from Access policies with `{"group": {"id": "<RULE_GROUP_ID>"}}`.

### `zero-trust access rule-groups create`

Creates a new Access group.

```sh
cf zero-trust access rule-groups create [options]
```

- `--exclude` `string` Rules evaluated with a NOT logical operator. To match a policy, a user cannot meet any of the Exclude rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--include` `string` required

  Rules evaluated with an OR logical operator. A user needs to meet only one of the Include rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--is-default` `boolean` Whether this is the default group
- `--name` `string` required

  The name of the Access group.
- `--require` `string` Rules evaluated with an AND logical operator. To match a policy, a user must meet all of the Require rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access rule-groups delete`

Deletes an Access group.

```sh
cf zero-trust access rule-groups delete <group-id>
```

- `<GROUP-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access rule-groups get`

Fetches a single Access group.

```sh
cf zero-trust access rule-groups get <group-id>
```

- `<GROUP-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access rule-groups list`

Lists all Access groups.

```sh
cf zero-trust access rule-groups list [options]
```

- `--name` `string` The name of the group.
- `--search` `string` Search for groups by other listed query parameters.
- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access rule-groups update`

Updates a configured Access group.

```sh
cf zero-trust access rule-groups update <group-id> [options]
```

- `<GROUP-ID>` `string` required

  UUID.
- `--exclude` `string` Rules evaluated with a NOT logical operator. To match a policy, a user cannot meet any of the Exclude rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--include` `string` required

  Rules evaluated with an OR logical operator. A user needs to meet only one of the Include rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--is-default` `boolean` Whether this is the default group
- `--name` `string` required

  The name of the Access group.
- `--require` `string` Rules evaluated with an AND logical operator. To match a policy, a user must meet all of the Require rules. Provide as a JSON array of objects or @path/to/file.json. Shape: \[({"group": {...}} | {"any\_valid\_service\_token": {...}} | {"auth\_context": {...}} | ...more)].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access service-tokens`

Create, refresh, and rotate [service tokens](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/). The client secret is only shown in the output of `create` and `rotate`.

### `zero-trust access service-tokens create`

Generates a new service token. **Note:** This is the only time you can get the Client Secret. If you lose the Client Secret, you will have to rotate the Client Secret or create a new service token.

```sh
cf zero-trust access service-tokens create [options]
```

- `--client-secret-version` `number` default: 1

  A version number identifying the current `client_secret` associated with the service token. Incrementing it triggers a rotation; the previous secret will still be accepted until the time indicated by `previous_client_secret_expires_at`. If the service token was reported as leaked, `previous_client_secret_expires_at` is not required, may not be in the future, and the previous secret is discarded immediately.
- `--duration` `string` default: 8760h

  The duration for how long the service token will be valid. Must be in the format `300ms` or `2h45m`, or the special value `forever` for non-expiring tokens. Valid time units are: ns, us (or µs), ms, s, m, h. The default is 1 year in hours (8760h).
- `--enabled` `boolean` Whether the service token is enabled. A disabled service token cannot be used to authenticate; both its current and previous `client_secret` stop being accepted, but the token itself is preserved and can be re-enabled. A service token reported as leaked is disabled automatically and cannot be re-enabled until its secret is rotated; attempting to do so returns a 409. Defaults to enabled when omitted on create.
- `--name` `string` required

  The name of the service token.
- `--previous-client-secret-expires-at` `string` The expiration of the previous `client_secret`. This can be modified at any point after a rotation. For example, you may extend it further into the future if you need more time to update services with the new secret; or move it into the past to immediately invalidate the previous token in case of compromise. Rotating a service token that was reported as leaked discards the previous secret entirely, so no grace period can be set.
- `--tags` `string` Tags associated with the service token, as key-value pairs. On update, replaces all existing tags. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access service-tokens delete`

Deletes a service token.

```sh
cf zero-trust access service-tokens delete <service-token-id>
```

- `<SERVICE-TOKEN-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access service-tokens get`

Fetches a single service token.

```sh
cf zero-trust access service-tokens get <service-token-id>
```

- `<SERVICE-TOKEN-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access service-tokens list`

Lists all service tokens.

```sh
cf zero-trust access service-tokens list [options]
```

- `--name` `string` The name of the service token.
- `--search` `string` Search for service tokens by other listed query parameters.
- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access service-tokens refresh`

Refreshes the expiration of a service token.

```sh
cf zero-trust access service-tokens refresh <service-token-id>
```

- `<SERVICE-TOKEN-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access service-tokens rotate`

Generates a new Client Secret for a service token and revokes the old one.

```sh
cf zero-trust access service-tokens rotate <service-token-id> [options]
```

- `<SERVICE-TOKEN-ID>` `string` required

  UUID.
- `--previous-client-secret-expires-at` `string` The expiration of the previous `client_secret`. If not provided, it defaults to the current timestamp in order to immediately expire the previous secret. If the service token was reported as leaked, this must not be in the future; the leaked secret is discarded immediately.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access service-tokens update`

Updates a configured service token.

```sh
cf zero-trust access service-tokens update <service-token-id> [options]
```

- `<SERVICE-TOKEN-ID>` `string` required

  UUID.
- `--client-secret-version` `number` A version number identifying the current `client_secret` associated with the service token. Incrementing it triggers a rotation; the previous secret will still be accepted until the time indicated by `previous_client_secret_expires_at`. If the service token was reported as leaked, `previous_client_secret_expires_at` is not required, may not be in the future, and the previous secret is discarded immediately.
- `--duration` `string` The duration for how long the service token will be valid. Must be in the format `300ms` or `2h45m`, or the special value `forever` for non-expiring tokens. Valid time units are: ns, us (or µs), ms, s, m, h. The default is 1 year in hours (8760h).
- `--enabled` `boolean` Whether the service token is enabled. A disabled service token cannot be used to authenticate; both its current and previous `client_secret` stop being accepted, but the token itself is preserved and can be re-enabled. A service token reported as leaked is disabled automatically and cannot be re-enabled until its secret is rotated; attempting to do so returns a 409. Defaults to enabled when omitted on create.
- `--name` `string` The name of the service token.
- `--previous-client-secret-expires-at` `string` The expiration of the previous `client_secret`. This can be modified at any point after a rotation. For example, you may extend it further into the future if you need more time to update services with the new secret; or move it into the past to immediately invalidate the previous token in case of compromise. Rotating a service token that was reported as leaked discards the previous secret entirely, so no grace period can be set.
- `--tags` `string` Tags associated with the service token, as key-value pairs. On update, replaces all existing tags. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access tags`

Create and manage [Access tags](https://developers.cloudflare.com/cloudflare-one/reusable-components/tags/). To tag an application, add tag names to the application's `tags` array.

### `zero-trust access tags create`

Create a tag

```sh
cf zero-trust access tags create [options]
```

- `--name` `string` The name of the tag
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access tags delete`

Delete a tag

```sh
cf zero-trust access tags delete <tag-name>
```

- `<TAG-NAME>` `string` required

  The name of the tag
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access tags get`

Get a tag

```sh
cf zero-trust access tags get <tag-name>
```

- `<TAG-NAME>` `string` required

  The name of the tag
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access tags list`

List tags

```sh
cf zero-trust access tags list [options]
```

- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access tags update`

Update a tag

```sh
cf zero-trust access tags update <tag-name> [options]
```

- `<TAG-NAME>` `string` required

  The name of the tag
- `--created-at` `string` The created\_at field
- `--name` `string` required

  The name of the tag
- `--updated-at` `string` The updated\_at field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access custom-pages`

Create and manage [Access custom pages](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/access-custom-pages/). To assign a page to an application, add its `uid` to the application's `custom_pages` array.

### `zero-trust access custom-pages create`

Create a custom page

```sh
cf zero-trust access custom-pages create [options]
```

- `--app-count` `number` Number of apps the custom page is assigned to.
- `--contract-version` `number` Contract version of the page's Liquid template. Present (>= 1) marks a sanitized template; absent or 0 marks a legacy page served verbatim.
- `--created-at` `string` The created\_at field
- `--custom-html` `string` required

  Custom page HTML.
- `--name` `string` required

  Custom page name.
- `--type` `"identity_denied" | "forbidden" | "login" | "interstitial"` required

  Custom page type.
- `--uid` `string` UUID.
- `--updated-at` `string` The updated\_at field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access custom-pages delete`

Delete a custom page

```sh
cf zero-trust access custom-pages delete <custom-page-id>
```

- `<CUSTOM-PAGE-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access custom-pages get`

Fetches a custom page and also returns its HTML.

```sh
cf zero-trust access custom-pages get <custom-page-id>
```

- `<CUSTOM-PAGE-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access custom-pages list`

List custom pages

```sh
cf zero-trust access custom-pages list [options]
```

- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access custom-pages update`

Update a custom page

```sh
cf zero-trust access custom-pages update <custom-page-id> [options]
```

- `<CUSTOM-PAGE-ID>` `string` required

  UUID.
- `--app-count` `number` Number of apps the custom page is assigned to.
- `--contract-version` `number` Contract version of the page's Liquid template. Present (>= 1) marks a sanitized template; absent or 0 marks a legacy page served verbatim.
- `--created-at` `string` The created\_at field
- `--custom-html` `string` required

  Custom page HTML.
- `--name` `string` required

  Custom page name.
- `--type` `"identity_denied" | "forbidden" | "login" | "interstitial"` required

  Custom page type.
- `--uid` `string` UUID.
- `--updated-at` `string` The updated\_at field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access custom-pages validate`

Validate a Liquid template and return its errors and warnings without persisting it.

```sh
cf zero-trust access custom-pages validate [options]
```

- `--template` `string` required

  The Liquid template to validate.
- `--type` `"identity_denied" | "forbidden" | "login" | "interstitial"` required

  Custom page type.
- `--contract-version` `number` Contract version to validate against; omit for the latest.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access mtls-certificates`

Manage root certificates for [mutual TLS authentication](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/mutual-tls-authentication/) and per-hostname mTLS settings.

### `zero-trust access mtls-certificates create`

Adds a new mTLS root certificate to Access.

```sh
cf zero-trust access mtls-certificates create [options]
```

- `--associated-hostnames` `string` The hostnames of the applications that will use this certificate.
- `--certificate` `string` required

  The certificate content.
- `--name` `string` required

  The name of the certificate.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access mtls-certificates delete`

Deletes an mTLS certificate.

```sh
cf zero-trust access mtls-certificates delete <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access mtls-certificates get`

Fetches a single mTLS certificate.

```sh
cf zero-trust access mtls-certificates get <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access mtls-certificates list`

Lists all mTLS root certificates.

```sh
cf zero-trust access mtls-certificates list [options]
```

- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access mtls-certificates settings get`

List all mTLS hostname settings for this account or zone.

```sh
cf zero-trust access mtls-certificates settings get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access mtls-certificates settings update`

Updates an mTLS certificate's hostname settings.

```sh
cf zero-trust access mtls-certificates settings update [options]
```

- `--settings` `string` required

  The settings field. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"china\_network": boolean, "client\_certificate\_forwarding": boolean, "hostname": string}].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access mtls-certificates update`

Updates a configured mTLS certificate.

```sh
cf zero-trust access mtls-certificates update <certificate-id> [options]
```

- `<CERTIFICATE-ID>` `string` required

  UUID.
- `--associated-hostnames` `string` required

  The hostnames of the applications that will use this certificate.
- `--name` `string` The name of the certificate.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access targets`

Create and manage [infrastructure targets](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/).

### `zero-trust access targets bulk-create`

Adds one or more targets.

```sh
cf zero-trust access targets bulk-create
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access targets bulk-delete`

Removes one or more targets.

```sh
cf zero-trust access targets bulk-delete [options]
```

- `--target-ids` `string` required

  List of target IDs to bulk delete
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access targets bulk-replace-tags`

Replaces tags for one or more existing infrastructure access targets.

```sh
cf zero-trust access targets bulk-replace-tags [options]
```

- `--items` `string` required

  The items field. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"tags": {...}, "target\_id": string}].
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access targets create`

Creates a new infrastructure access target in the account.

```sh
cf zero-trust access targets create [options]
```

- `--hostname` `string` required

  A non-unique field that refers to a target. Case insensitive, maximum length of 255 characters, supports the use of special characters dash and period, does not support spaces, and must start and end with an alphanumeric character.
- `--ip-ipv4-ip-addr` `string` IP address of the target
- `--ip-ipv4-virtual-network-id` `string` (optional) Private virtual network identifier for the target. If omitted, the default virtual network ID will be used.
- `--ip-ipv6-ip-addr` `string` IP address of the target
- `--ip-ipv6-virtual-network-id` `string` (optional) Private virtual network identifier for the target. If omitted, the default virtual network ID will be used.
- `--tags` `string` Optional tags to associate with the target. Keys and values are user-defined strings. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access targets delete`

Removes a single infrastructure access target by its ID.

```sh
cf zero-trust access targets delete <target-id>
```

- `<TARGET-ID>` `string` required

  Target identifier
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access targets get`

Fetches a single infrastructure access target by its ID.

```sh
cf zero-trust access targets get <target-id>
```

- `<TARGET-ID>` `string` required

  Target identifier
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access targets list`

Lists and sorts an account's targets. Filters are optional and are ANDed together.

```sh
cf zero-trust access targets list [options]
```

- `--hostname` `string` Hostname of a target
- `--hostname-contains` `string` Partial match to the hostname of a target
- `--virtual-network-id` `string` Private virtual network identifier of the target
- `--ip-v4` `string` IPv4 address of the target
- `--ip-v6` `string` IPv6 address of the target
- `--created-before` `string` Date and time at which the target was created before (inclusive)
- `--created-after` `string` Date and time at which the target was created after (inclusive)
- `--modified-before` `string` Date and time at which the target was modified before (inclusive)
- `--modified-after` `string` Date and time at which the target was modified after (inclusive)
- `--ips` `string` Filters for targets that have any of the following IP addresses. Specify `ips` multiple times in query parameter to build list of candidates.
- `--target-ids` `string` Filters for targets that have any of the following UUIDs. Specify `target_ids` multiple times in query parameter to build list of candidates.
- `--ip-like` `string` Filters for targets whose IP addresses look like the specified string. Supports `*` as a wildcard character
- `--ipv4-start` `string` Defines an IPv4 filter range's starting value (inclusive). Requires `ipv4_end` to be specified as well.
- `--ipv4-end` `string` Defines an IPv4 filter range's ending value (inclusive). Requires `ipv4_start` to be specified as well.
- `--ipv6-start` `string` Defines an IPv6 filter range's starting value (inclusive). Requires `ipv6_end` to be specified as well.
- `--ipv6-end` `string` Defines an IPv6 filter range's ending value (inclusive). Requires `ipv6_start` to be specified as well.
- `--tag` `string` Filter by tag key:value pairs. Multiple `tag` params are AND'd. Format: `tag=key:value` (e.g., `tag=environment:production`). Key and value must both be non-empty; `tag=:value` and `tag=key:` return 400.
- `--page` `number` Current page in the response
- `--per-page` `number` Max amount of entries returned per page
- `--order` `"hostname" | "created_at"` The field to sort by.
- `--direction` `"asc" | "desc"` The sorting direction.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access targets update`

Updates an existing infrastructure access target by its ID.

```sh
cf zero-trust access targets update <target-id> [options]
```

- `<TARGET-ID>` `string` required

  Target identifier
- `--hostname` `string` required

  A non-unique field that refers to a target. Case insensitive, maximum length of 255 characters, supports the use of special characters dash and period, does not support spaces, and must start and end with an alphanumeric character.
- `--ip-ipv4-ip-addr` `string` IP address of the target
- `--ip-ipv4-virtual-network-id` `string` (optional) Private virtual network identifier for the target. If omitted, the default virtual network ID will be used.
- `--ip-ipv6-ip-addr` `string` IP address of the target
- `--ip-ipv6-virtual-network-id` `string` (optional) Private virtual network identifier for the target. If omitted, the default virtual network ID will be used.
- `--tags` `string` Optional tags to associate with the target. Keys and values are user-defined strings. Provide as a JSON object or @path/to/file.json. Shape: {"\<key>": string}.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access infrastructure`

Manage the [SSH certificate authority](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/) used by Access for Infrastructure, and the encryption settings for [SSH command logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/ssh-command-logs/).

### `zero-trust access infrastructure audit-ssh-settings get`

Retrieve SSH with Access for Infrastructure settings for an account.

```sh
cf zero-trust access infrastructure audit-ssh-settings get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access infrastructure audit-ssh-settings rotate-seed`

Rotate the SSH account seed that generates the host key identity when connecting through the Cloudflare SSH Proxy.

```sh
cf zero-trust access infrastructure audit-ssh-settings rotate-seed
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access infrastructure audit-ssh-settings update`

Update SSH with Access for Infrastructure settings for an account.

```sh
cf zero-trust access infrastructure audit-ssh-settings update [options]
```

- `--public-key` `string` required

  Provide the Base64-encoded HPKE public key that encrypts SSH session logs. See https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/use-cases/ssh/ssh-infrastructure-access/#enable-ssh-command-logging.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access infrastructure ssh-ca create`

Adds a new SSH Certificate Authority (CA).

```sh
cf zero-trust access infrastructure ssh-ca create
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access infrastructure ssh-ca delete`

Deletes an SSH Certificate Authority.

```sh
cf zero-trust access infrastructure ssh-ca delete <certificate-id>
```

- `<CERTIFICATE-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access infrastructure ssh-ca list`

Lists SSH Certificate Authorities (CA).

```sh
cf zero-trust access infrastructure ssh-ca list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust access users`

List the users in your Zero Trust organization, review their active sessions and failed logins, and [revoke their sessions](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-user).

### `zero-trust access users active-sessions get`

Get an active session for a single user.

```sh
cf zero-trust access users active-sessions get <nonce> [options]
```

- `<NONCE>` `string` required

  Nonce
- `--user-id` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access users active-sessions list`

Get active sessions for a single user.

```sh
cf zero-trust access users active-sessions list [options]
```

- `--user-id` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access users create`

Creates a new user.

```sh
cf zero-trust access users create [options]
```

- `--email` `string` required

  The email of the user.
- `--name` `string` The name of the user.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access users delete`

Deletes a specific user for an account. This will also revoke any active seats and tokens for the user.

```sh
cf zero-trust access users delete <user-id>
```

- `<USER-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access users failed-logins list`

Get all failed login attempts for a single user.

```sh
cf zero-trust access users failed-logins list [options]
```

- `--user-id` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access users get`

Gets a specific user for an account.

```sh
cf zero-trust access users get <user-id>
```

- `<USER-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access users last-seen-identity get`

Get last seen identity for a single user.

```sh
cf zero-trust access users last-seen-identity get <user-id>
```

- `<USER-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access users list`

Gets a list of users for an account.

```sh
cf zero-trust access users list [options]
```

- `--name` `string` The name of the user.
- `--email` `string` The email of the user.
- `--search` `string` Search for users by other listed query parameters.
- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access users revoke`

Revokes a user's access across all applications.

```sh
cf zero-trust access users revoke [options]
```

- `--devices` `boolean` When set to `true`, all devices associated with the user will be revoked.
- `--email` `string` required

  The email of the user to revoke.
- `--user-uid` `string` The uuid of the user to revoke.
- `--warp-session-reauth` `boolean` When set to `true`, the user will be required to re-authenticate to WARP for all Gateway policies that enforce a WARP client session duration. When `false`, the user’s WARP session will remain active
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access users update`

Updates a specific user's name for an account. Requires the user's current email as confirmation (email cannot be changed).

```sh
cf zero-trust access users update <user-id> [options]
```

- `<USER-ID>` `string` required

  UUID.
- `--email` `string` required

  The email of the user.
- `--name` `string` required

  The name of the user.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access user-populations`

Create and manage user populations.

### `zero-trust access user-populations create`

Creates a user population in an account. Requires permission to update the account's Access organization.

```sh
cf zero-trust access user-populations create [options]
```

- `--name` `string` required

  The name of the user population. Leading and trailing whitespace is trimmed before validation. After trimming, the name must contain at least one non-whitespace character and must not exceed 128 UTF-8 bytes.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access user-populations delete`

Deletes a user population that is not attached to an application.

```sh
cf zero-trust access user-populations delete <user-population-id>
```

- `<USER-POPULATION-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access user-populations get`

Fetches a user population.

```sh
cf zero-trust access user-populations get <user-population-id>
```

- `<USER-POPULATION-ID>` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access user-populations list`

Lists the user populations in an account.

```sh
cf zero-trust access user-populations list [options]
```

- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access user-populations update`

Updates a user population's name.

```sh
cf zero-trust access user-populations update <user-population-id> [options]
```

- `<USER-POPULATION-ID>` `string` required

  UUID.
- `--name` `string` required

  The name of the user population. Leading and trailing whitespace is trimmed before validation. After trimming, the name must contain at least one non-whitespace character and must not exceed 128 UTF-8 bytes.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust access user-populations users create`

Creates a SCIM user in a user population.

```sh
cf zero-trust access user-populations users create <user-population-id> [options]
```

- `<USER-POPULATION-ID>` `string` required

  UUID.
- `--active` `boolean` The active field
- `--display-name` `string` The displayName field
- `--emails` `string` The emails field. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"primary"?: boolean, "type"?: string, "value"?: string}]. ? marks optional keys.
- `--external-id` `string` The externalId field
- `--meta-created` `string` The meta.created field
- `--meta-last-modified` `string` The meta.lastModified field
- `--meta-location` `string` The meta.location field
- `--meta-resource-type` `string` The meta.resourceType field
- `--meta-version` `string` The meta.version field
- `--name-family-name` `string` The name.familyName field
- `--name-formatted` `string` The name.formatted field
- `--name-given-name` `string` The name.givenName field
- `--name-honorific-prefix` `string` The name.honorificPrefix field
- `--name-honorific-suffix` `string` The name.honorificSuffix field
- `--name-middle-name` `string` The name.middleName field
- `--schemas` `string` The SCIM schemas that apply to this resource.
- `--user-name` `string` The userName field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

### `zero-trust access user-populations users delete`

Deletes a SCIM user from a user population.

```sh
cf zero-trust access user-populations users delete <user-id> [options]
```

- `<USER-ID>` `string` required

  The SCIM user identifier.
- `--user-population-id` `string` required

  UUID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust access user-populations users get`

Fetches a SCIM user from a user population.

```sh
cf zero-trust access user-populations users get <user-id> [options]
```

- `<USER-ID>` `string` required

  The SCIM user identifier.
- `--user-population-id` `string` required

  UUID.
- `--attributes` `string` Comma-separated SCIM attributes to return.
- `--excluded-attributes` `string` Comma-separated SCIM attributes to exclude from the response.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access user-populations users list`

Lists SCIM users in a user population.

```sh
cf zero-trust access user-populations users list [options]
```

- `--user-population-id` `string` required

  UUID.
- `--filter` `string` A SCIM filter expression.
- `--start-index` `number` The 1-based index of the first result to return.
- `--count` `number` The maximum number of results to return.
- `--attributes` `string` Comma-separated SCIM attributes to return.
- `--excluded-attributes` `string` Comma-separated SCIM attributes to exclude from the response.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access user-populations users replace`

Replaces a SCIM user in a user population.

```sh
cf zero-trust access user-populations users replace <user-id> [options]
```

- `<USER-ID>` `string` required

  The SCIM user identifier.
- `--user-population-id` `string` required

  UUID.
- `--active` `boolean` The active field
- `--display-name` `string` The displayName field
- `--emails` `string` The emails field. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"primary"?: boolean, "type"?: string, "value"?: string}]. ? marks optional keys.
- `--external-id` `string` The externalId field
- `--meta-created` `string` The meta.created field
- `--meta-last-modified` `string` The meta.lastModified field
- `--meta-location` `string` The meta.location field
- `--meta-resource-type` `string` The meta.resourceType field
- `--meta-version` `string` The meta.version field
- `--name-family-name` `string` The name.familyName field
- `--name-formatted` `string` The name.formatted field
- `--name-given-name` `string` The name.givenName field
- `--name-honorific-prefix` `string` The name.honorificPrefix field
- `--name-honorific-suffix` `string` The name.honorificSuffix field
- `--name-middle-name` `string` The name.middleName field
- `--schemas` `string` The SCIM schemas that apply to this resource.
- `--user-name` `string` The userName field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

### `zero-trust access user-populations users update`

Updates a SCIM user in a user population.

```sh
cf zero-trust access user-populations users update <user-id> [options]
```

- `<USER-ID>` `string` required

  The SCIM user identifier.
- `--user-population-id` `string` required

  UUID.
- `--operations` `string` required

  The Operations field. Provide as a JSON array of objects or @path/to/file.json. Shape: \[{"op": "add" | "remove" | "replace", "path"?: string, "value"?: (string | number | boolean | ...more)}]. ? marks optional keys.
- `--schemas` `string` The schemas field
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--file` `string` Path to a file to upload as the request body

## `zero-trust access logs`

Query [Access authentication logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/) and [SCIM provisioning logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/scim-logs/).

### `zero-trust access logs access-requests list`

Gets a list of Access authentication audit logs for an account.

```sh
cf zero-trust access logs access-requests list [options]
```

- `--limit` `number` The maximum number of log entries to retrieve.
- `--direction` `"desc" | "asc"` The chronological sorting order for the logs.
- `--since` `string` The earliest event timestamp to query.
- `--until` `string` The latest event timestamp to query.
- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--email` `string` Filter by user email. Match mode is controlled by `emailOp` (preferred) or the legacy `email_exact` flag.
  - Default (no `emailOp`, `email_exact=false` or unset): substring match — `email=@example.com` returns all events with that domain.
  - Exact match: set `emailOp=eq` (preferred) or `email_exact=true` — e.g. `email=user@example.com&email_exact=true` returns only that user.
  - Explicit substring match: set `emailOp=contains` (without `email_exact=true`). When both are set, `email_exact=true` takes precedence and the match is exact.
  - Exclusion: set `emailOp=neq`. With `email_exact=true` this is an exact-value exclusion; without it, a fuzzy substring exclusion.
- `--email-exact` `boolean` When true, `email` is matched exactly instead of substring matching.
- `--user-id` `string` Deprecated. Accepted for backward compatibility but no longer applied as a filter. Use `email` instead.
- `--allowed-op` `"eq" | "neq"` Operator for the `allowed` filter.
- `--country-code-op` `"eq" | "neq"` Operator for the `country_code` filter.
- `--app-type-op` `"eq" | "neq"` Operator for the `app_type` filter.
- `--app-uid-op` `"eq" | "neq"` Operator for the `app_uid` filter.
- `--ray-id-op` `"eq" | "neq"` Operator for the `ray_id` filter.
- `--email-op` `"eq" | "neq" | "contains"` Operator for the `email` filter. `contains` performs a substring (case-sensitive) match. When `email_exact=true` is also set, `email_exact` takes precedence and `contains` is ignored.
- `--idp-op` `"eq" | "neq"` Operator for the `idp` filter.
- `--non-identity-op` `"eq" | "neq"` Operator for the `non_identity` filter.
- `--user-id-op` `"eq" | "neq"` Deprecated. Accepted for backward compatibility but no longer applied as a filter (the `user_id` parameter is itself deprecated).
- `--fields` `string` Comma-separated list of fields to include in the response. When omitted, all fields are returned.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access logs scim updates list`

Lists Access SCIM update logs that maintain a record of updates made to User and Group resources synced to Cloudflare via the System for Cross-domain Identity Management (SCIM).

```sh
cf zero-trust access logs scim updates list [options]
```

- `--limit` `number` The maximum number of update logs to retrieve.
- `--direction` `"desc" | "asc"` The chronological order used to sort the logs.
- `--since` `string` the timestamp of the earliest update log.
- `--until` `string` the timestamp of the most-recent update log.
- `--idp-id` `string` required

  The unique Id of the IdP that has SCIM enabled.
- `--status` `"FAILURE" | "SUCCESS"` The status of the SCIM request.
- `--resource-type` `"USER" | "GROUP"` The resource type of the SCIM request.
- `--request-method` `"DELETE" | "PATCH" | "POST" | "PUT"` The request method of the SCIM request.
- `--resource-user-email` `string` The email address of the SCIM User resource. Pass once for a single lookup ( `?resource_user_email=A`) or repeat the parameter ( `?resource_user_email=A&resource_user_email=B`) to filter by multiple emails in one request.
- `--resource-group-name` `string` The display name of the SCIM Group resource. Pass once for a single lookup ( `?resource_group_name=A`) or repeat the parameter ( `?resource_group_name=A&resource_group_name=B`) to filter by multiple group names in one request.
- `--cf-resource-id` `string` The unique Cloudflare-generated Id of the SCIM resource. Pass once for a single lookup ( `?cf_resource_id=A`) or repeat the parameter ( `?cf_resource_id=A&cf_resource_id=B`) to filter by multiple resources in one request.
- `--idp-resource-id` `string` The IdP-generated Id of the SCIM resource. Pass once for a single lookup ( `?idp_resource_id=A`) or repeat the parameter ( `?idp_resource_id=A&idp_resource_id=B`) to filter by multiple resources in one request.
- `--page` `number` Page number of results.
- `--per-page` `number` Number of results per page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust access signing-keys`

Get and rotate the keys that Access uses to sign [application tokens](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/). Rotating keys affects every application in your account.

### `zero-trust access signing-keys get`

Gets the Access key rotation settings for an account.

```sh
cf zero-trust access signing-keys get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access signing-keys rotate`

Perfoms a key rotation for an account.

```sh
cf zero-trust access signing-keys rotate
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access signing-keys update`

Updates the Access key rotation settings for an account.

```sh
cf zero-trust access signing-keys update [options]
```

- `--key-rotation-interval-days` `number` required

  The number of days between key rotations.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `zero-trust access saml-encryption-certificates`

Get and rotate the certificates used to encrypt SAML assertions for [SaaS applications](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/saas-apps/generic-saml-saas/).

### `zero-trust access saml-encryption-certificates get`

Retrieves a specific SAML encryption certificate set by its UID, including both current and previous certificates if available.

```sh
cf zero-trust access saml-encryption-certificates get <saml-cert-set-id>
```

- `<SAML-CERT-SET-ID>` `string` required

  UID of the SAML certificate set.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access saml-encryption-certificates get-pem`

Downloads the current SAML encryption certificate's public key in PEM format for the specified certificate set. This endpoint is useful for providing the certificate to Identity Providers for SAML assertion encryption configuration.

```sh
cf zero-trust access saml-encryption-certificates get-pem <saml-cert-set-id>
```

- `<SAML-CERT-SET-ID>` `string` required

  UID of the SAML certificate set.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access saml-encryption-certificates list`

Returns a paginated list of the organization's SAML encryption certificate sets. Each certificate set includes the current and (if present) previous certificates.

```sh
cf zero-trust access saml-encryption-certificates list [options]
```

- `--page` `number` Page number of paginated results.
- `--per-page` `number` Maximum number of results per page.
- `--id` `string` Filter by SAML certificate set UID. Accepts a comma-separated list of UIDs.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust access saml-encryption-certificates rotate`

Rotates the SAML encryption certificates within the specified certificate set. This generates a new certificate and moves the current certificate to the previous slot. If a previous certificate exists, it will be deactivated and removed. This endpoint ensures zero-downtime rotation by maintaining both current and previous certificates during the transition period, allowing IdPs time to update their configurations. Automated rotation happens 30 days before a current certificate's expiration.

```sh
cf zero-trust access saml-encryption-certificates rotate <saml-cert-set-id>
```

- `<SAML-CERT-SET-ID>` `string` required

  UID of the SAML certificate set to rotate.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust access mfa`

List the authenticator models that you can allow for [independent MFA](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/independent-mfa/).

### `zero-trust access mfa authenticator-catalog list`

Returns a list of Authenticator Device AAGUIDs for MFA configuration.

```sh
cf zero-trust access mfa authenticator-catalog list
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `zero-trust organization`

Get and update account-wide Access settings for your Zero Trust organization, such as the [global session duration](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#global-session-duration), [login page design](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/access-login-page/), and default [block pages](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/access-block-page/). To change individual settings, use `organization edit`.

### `zero-trust organization create`

Sets up a Zero Trust organization for your account or zone.

```sh
cf zero-trust organization create [options]
```

- `--allow-authenticate-via-warp` `boolean` default: false

  When set to true, users can authenticate via WARP for any application in your organization. Application settings will take precedence over this value.
- `--auth-domain` `string` The unique subdomain assigned to your Zero Trust organization. If omitted on creation, a unique subdomain is auto-generated in the format `adjective-noun-hex4` (e.g. `frosty-moon-7a3b.cloudflareaccess.com`).
- `--auto-redirect-to-identity` `boolean` default: false

  When set to `true`, users skip the identity provider selection step during login.
- `--deny-unmatched-requests` `boolean` Determines whether to deny all requests to Cloudflare-protected resources that lack an associated Access application. If enabled, you must explicitly configure an Access application and policy to allow traffic to your Cloudflare-protected resources. For domains you want to be public across all subdomains, add the domain to the `deny_unmatched_requests_exempted_zone_names` array.
- `--deny-unmatched-requests-exempted-zone-names` `string` Contains zone names to exempt from the `deny_unmatched_requests` feature. Requests to a subdomain in an exempted zone will block unauthenticated traffic by default if there is a configured Access application and policy that matches the request.
- `--disable-end-user-app-creation` `boolean` default: false

  Whether creation of end user applications is disabled for this organization.
- `--is-ui-read-only` `boolean` default: false

  Lock all settings as Read-Only in the Dashboard, regardless of user permission. Updates may only be made via the API or Terraform for this account when enabled.
- `--login-design-background-color` `string` The background color on your login page.
- `--login-design-footer-text` `string` The text at the bottom of your login page.
- `--login-design-header-text` `string` The text at the top of your login page.
- `--login-design-logo-path` `string` The URL of the logo on your login page.
- `--login-design-text-color` `string` The text color on your login page.
- `--mfa-config-allowed-authenticators` `string` Lists the MFA methods that users can authenticate with. The `piv_key` and `ssh_fido2_key` values are supported only for infrastructure applications.
- `--mfa-config-amr-matching-session-duration` `string` Allows a user to skip MFA via Authentication Method Reference (AMR) matching when the AMR claim provided by the IdP the user used to authenticate contains "mfa". Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days).
- `--mfa-config-required-aaguids` `string` Specifies a Cloudflare List of required FIDO2 authenticator device AAGUIDs.
- `--mfa-config-session-duration` `string` Defines the duration of an MFA session. Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days). Examples: `5m` or `24h`.
- `--mfa-piv-key-requirements-pin-policy` `"never" | "once" | "always"` Defines when a PIN is required to use the SSH key. Valid values: `never` (no PIN required), `once` (PIN required once per session), `always` (PIN required for each use).
- `--mfa-piv-key-requirements-require-fips-device` `boolean` Requires the PIV key to be stored on a FIPS 140-2 Level 1 or higher validated device.
- `--mfa-piv-key-requirements-ssh-key-size` `string` Specifies the allowed SSH key sizes in bits. Valid sizes depend on key type. Ed25519 has a fixed key size and does not accept this parameter.
- `--mfa-piv-key-requirements-ssh-key-type` `string` Specifies the allowed SSH key types. Valid values are `ecdsa`, `ed25519`, and `rsa`.
- `--mfa-piv-key-requirements-touch-policy` `"never" | "always" | "cached"` Defines when physical touch is required to use the SSH key. Valid values: `never` (no touch required), `always` (touch required for each use), `cached` (touch cached for 15 seconds).
- `--mfa-required-for-all-apps` `boolean` default: false

  Determines whether global MFA settings apply to applications by default. The organization must have MFA enabled with at least one authentication method and a session duration configured. Note: 'allowed\_authenticators' cannot contain only the infrastructure SSH authenticators ('piv\_key' and 'ssh\_fido2\_key') if the organization has any non-infrastructure applications.
- `--name` `string` The name of your Zero Trust organization. When omitted on creation, defaults to the provided auth\_domain; when both are omitted, defaults to the auto-generated subdomain slug (e.g. frosty-moon-7a3b).
- `--service-token-inactivity-action` `"disable" | "delete"` The action applied to an inactive service token.
- `--service-token-inactivity-enabled` `boolean` Whether automatic enforcement for inactive service tokens is enabled.
- `--service-token-inactivity-inactivity-threshold-days` `number` The number of days a service token must be inactive before the configured action is applied.
- `--session-duration` `string` The amount of time that tokens issued for applications will be valid. Must be in the format `300ms` or `2h45m`. Valid time units are: ns, us (or µs), ms, s, m, h.
- `--strict-service-token-auth` `boolean` Enables new behaviors for requests made with Access service tokens. Unauthorized requests emit audit logs, and return a 401 or 403 status code in the response instead of redirecting to the login page. Successful requests no longer receive a CF\_Authorization cookie in the response. Zero Trust organizations created on or after October 5, 2026 will have this setting enabled by default, and cannot disable it.
- `--ui-read-only-toggle-reason` `string` A description of the reason why the UI read only field is being toggled.
- `--user-seat-expiration-inactive-time` `string` The amount of time a user seat is inactive before it expires. When the user seat exceeds the set time of inactivity, the user is removed as an active seat and no longer counts against your Teams seat count. Minimum value for this setting is 1 month (730h). Must be in the format `300ms` or `2h45m`. Valid time units are: `ns`, `us` (or `µs`), `ms`, `s`, `m`, `h`.
- `--warp-auth-non-browser-401` `boolean` default: false

  When enabled, unsuccessful WARP authentication requests with a non-HTML Accept header return a 401 response instead of redirecting to the login page.
- `--warp-auth-session-duration` `string` The amount of time that tokens issued for applications will be valid. Must be in the format `30m` or `2h45m`. Valid time units are: m, h.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust organization doh get`

Returns the DoH settings for your Zero Trust organization.

```sh
cf zero-trust organization doh get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust organization doh update`

Updates the DoH settings for your Zero Trust organization.

```sh
cf zero-trust organization doh update [options]
```

- `--doh-jwt-duration` `string` The duration the DoH JWT is valid for. Must be in the format `300ms` or `2h45m`. Valid time units are: ns, us (or µs), ms, s, m, h. Note that the maximum duration for this setting is the same as the key rotation period on the account. Default expiration is 24h
- `--service-token-id` `string` The uuid of the service token you want to use for DoH authentication
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust organization edit`

Updates only the fields included in the request body. Omitted fields keep their current values. To clear `mfa_config` or `mfa_piv_key_requirements`, send the field as `{}`.

```sh
cf zero-trust organization edit [options]
```

- `--allow-authenticate-via-warp` `boolean` When set to true, users can authenticate via WARP for any application in your organization. Application settings will take precedence over this value.
- `--auth-domain` `string` The unique subdomain assigned to your Zero Trust organization. If omitted on creation, a unique subdomain is auto-generated in the format `adjective-noun-hex4` (e.g. `frosty-moon-7a3b.cloudflareaccess.com`).
- `--auto-redirect-to-identity` `boolean` When set to `true`, users skip the identity provider selection step during login.
- `--custom-pages-forbidden` `string` The uid of the custom page to use when a user is denied access after failing a non-identity rule.
- `--custom-pages-identity-denied` `string` The uid of the custom page to use when a user is denied access.
- `--deny-unmatched-requests` `boolean` Determines whether to deny all requests to Cloudflare-protected resources that lack an associated Access application. If enabled, you must explicitly configure an Access application and policy to allow traffic to your Cloudflare-protected resources. For domains you want to be public across all subdomains, add the domain to the `deny_unmatched_requests_exempted_zone_names` array.
- `--deny-unmatched-requests-exempted-zone-names` `string` Contains zone names to exempt from the `deny_unmatched_requests` feature. Requests to a subdomain in an exempted zone will block unauthenticated traffic by default if there is a configured Access application and policy that matches the request.
- `--disable-end-user-app-creation` `boolean` Whether creation of end user applications is disabled for this organization.
- `--is-ui-read-only` `boolean` Lock all settings as Read-Only in the Dashboard, regardless of user permission. Updates may only be made via the API or Terraform for this account when enabled.
- `--login-design-background-color` `string` The background color on your login page.
- `--login-design-footer-text` `string` The text at the bottom of your login page.
- `--login-design-header-text` `string` The text at the top of your login page.
- `--login-design-logo-path` `string` The URL of the logo on your login page.
- `--login-design-text-color` `string` The text color on your login page.
- `--mfa-config-allowed-authenticators` `string` Lists the MFA methods that users can authenticate with. The `piv_key` and `ssh_fido2_key` values are supported only for infrastructure applications.
- `--mfa-config-amr-matching-session-duration` `string` Allows a user to skip MFA via Authentication Method Reference (AMR) matching when the AMR claim provided by the IdP the user used to authenticate contains "mfa". Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days).
- `--mfa-config-required-aaguids` `string` Specifies a Cloudflare List of required FIDO2 authenticator device AAGUIDs.
- `--mfa-config-session-duration` `string` Defines the duration of an MFA session. Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days). Examples: `5m` or `24h`.
- `--mfa-piv-key-requirements-pin-policy` `"never" | "once" | "always"` Defines when a PIN is required to use the SSH key. Valid values: `never` (no PIN required), `once` (PIN required once per session), `always` (PIN required for each use).
- `--mfa-piv-key-requirements-require-fips-device` `boolean` Requires the PIV key to be stored on a FIPS 140-2 Level 1 or higher validated device.
- `--mfa-piv-key-requirements-ssh-key-size` `string` Specifies the allowed SSH key sizes in bits. Valid sizes depend on key type. Ed25519 has a fixed key size and does not accept this parameter.
- `--mfa-piv-key-requirements-ssh-key-type` `string` Specifies the allowed SSH key types. Valid values are `ecdsa`, `ed25519`, and `rsa`.
- `--mfa-piv-key-requirements-touch-policy` `"never" | "always" | "cached"` Defines when physical touch is required to use the SSH key. Valid values: `never` (no touch required), `always` (touch required for each use), `cached` (touch cached for 15 seconds).
- `--mfa-required-for-all-apps` `boolean` Determines whether global MFA settings apply to applications by default. The organization must have MFA enabled with at least one authentication method and a session duration configured. Note: 'allowed\_authenticators' cannot contain only the infrastructure SSH authenticators ('piv\_key' and 'ssh\_fido2\_key') if the organization has any non-infrastructure applications.
- `--name` `string` The name of your Zero Trust organization. When omitted on creation, defaults to the provided auth\_domain; when both are omitted, defaults to the auto-generated subdomain slug (e.g. frosty-moon-7a3b).
- `--service-token-inactivity-action` `"disable" | "delete"` The action applied to an inactive service token.
- `--service-token-inactivity-enabled` `boolean` Whether automatic enforcement for inactive service tokens is enabled.
- `--service-token-inactivity-inactivity-threshold-days` `number` The number of days a service token must be inactive before the configured action is applied.
- `--session-duration` `string` The amount of time that tokens issued for applications will be valid. Must be in the format `300ms` or `2h45m`. Valid time units are: ns, us (or µs), ms, s, m, h.
- `--strict-service-token-auth` `boolean` Enables new behaviors for requests made with Access service tokens. Unauthorized requests emit audit logs, and return a 401 or 403 status code in the response instead of redirecting to the login page. Successful requests no longer receive a CF\_Authorization cookie in the response. Zero Trust organizations created on or after October 5, 2026 will have this setting enabled by default, and cannot disable it.
- `--ui-read-only-toggle-reason` `string` A description of the reason why the UI read only field is being toggled.
- `--user-seat-expiration-inactive-time` `string` The amount of time a user seat is inactive before it expires. When the user seat exceeds the set time of inactivity, the user is removed as an active seat and no longer counts against your Teams seat count. Minimum value for this setting is 1 month (730h). Must be in the format `300ms` or `2h45m`. Valid time units are: `ns`, `us` (or `µs`), `ms`, `s`, `m`, `h`.
- `--warp-auth-non-browser-401` `boolean` When enabled, unsuccessful WARP authentication requests with a non-HTML Accept header return a 401 response instead of redirecting to the login page.
- `--warp-auth-session-duration` `string` The amount of time that tokens issued for applications will be valid. Must be in the format `30m` or `2h45m`. Valid time units are: m, h.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust organization get`

Returns the configuration for your Zero Trust organization.

```sh
cf zero-trust organization get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust organization trust-settings delete`

Resets the trust settings for your Zero Trust organization.

```sh
cf zero-trust organization trust-settings delete
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `zero-trust organization trust-settings get`

Returns the trust settings for your Zero Trust organization.

```sh
cf zero-trust organization trust-settings get
```

- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `zero-trust organization trust-settings replace`

Replaces the trust settings for your Zero Trust organization.

```sh
cf zero-trust organization trust-settings replace [options]
```

- `--grant-trust-to-all-accounts-in-org` `boolean` required

  Whether all accounts in the organization are trusted to use this account's cross-account Access resources.
- `--trusting-accounts` `string` Explicit account IDs trusted to use this account's cross-account Access resources. At most 100 unique valid account IDs are accepted. Omitted from responses when empty.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust organization trust-settings update`

Updates the trust settings for your Zero Trust organization.

```sh
cf zero-trust organization trust-settings update [options]
```

- `--grant-trust-to-all-accounts-in-org` `boolean` Whether all accounts in the organization are trusted to use this account's cross-account Access resources.
- `--trusting-accounts` `string` Explicit account IDs trusted to use this account's cross-account Access resources. At most 100 unique valid account IDs are accepted. Omitted from responses when empty.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `zero-trust organization update`

Updates the configuration for your Zero Trust organization.

```sh
cf zero-trust organization update [options]
```

- `--allow-authenticate-via-warp` `boolean` When set to true, users can authenticate via WARP for any application in your organization. Application settings will take precedence over this value.
- `--auth-domain` `string` The unique subdomain assigned to your Zero Trust organization. If omitted on creation, a unique subdomain is auto-generated in the format `adjective-noun-hex4` (e.g. `frosty-moon-7a3b.cloudflareaccess.com`).
- `--auto-redirect-to-identity` `boolean` When set to `true`, users skip the identity provider selection step during login.
- `--custom-pages-forbidden` `string` The uid of the custom page to use when a user is denied access after failing a non-identity rule.
- `--custom-pages-identity-denied` `string` The uid of the custom page to use when a user is denied access.
- `--deny-unmatched-requests` `boolean` Determines whether to deny all requests to Cloudflare-protected resources that lack an associated Access application. If enabled, you must explicitly configure an Access application and policy to allow traffic to your Cloudflare-protected resources. For domains you want to be public across all subdomains, add the domain to the `deny_unmatched_requests_exempted_zone_names` array.
- `--deny-unmatched-requests-exempted-zone-names` `string` Contains zone names to exempt from the `deny_unmatched_requests` feature. Requests to a subdomain in an exempted zone will block unauthenticated traffic by default if there is a configured Access application and policy that matches the request.
- `--disable-end-user-app-creation` `boolean` Whether creation of end user applications is disabled for this organization.
- `--is-ui-read-only` `boolean` Lock all settings as Read-Only in the Dashboard, regardless of user permission. Updates may only be made via the API or Terraform for this account when enabled.
- `--login-design-background-color` `string` The background color on your login page.
- `--login-design-footer-text` `string` The text at the bottom of your login page.
- `--login-design-header-text` `string` The text at the top of your login page.
- `--login-design-logo-path` `string` The URL of the logo on your login page.
- `--login-design-text-color` `string` The text color on your login page.
- `--mfa-config-allowed-authenticators` `string` Lists the MFA methods that users can authenticate with. The `piv_key` and `ssh_fido2_key` values are supported only for infrastructure applications.
- `--mfa-config-amr-matching-session-duration` `string` Allows a user to skip MFA via Authentication Method Reference (AMR) matching when the AMR claim provided by the IdP the user used to authenticate contains "mfa". Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days).
- `--mfa-config-required-aaguids` `string` Specifies a Cloudflare List of required FIDO2 authenticator device AAGUIDs.
- `--mfa-config-session-duration` `string` Defines the duration of an MFA session. Must be in minutes (m) or hours (h). Minimum: 0m. Maximum: 720h (30 days). Examples: `5m` or `24h`.
- `--mfa-piv-key-requirements-pin-policy` `"never" | "once" | "always"` Defines when a PIN is required to use the SSH key. Valid values: `never` (no PIN required), `once` (PIN required once per session), `always` (PIN required for each use).
- `--mfa-piv-key-requirements-require-fips-device` `boolean` Requires the PIV key to be stored on a FIPS 140-2 Level 1 or higher validated device.
- `--mfa-piv-key-requirements-ssh-key-size` `string` Specifies the allowed SSH key sizes in bits. Valid sizes depend on key type. Ed25519 has a fixed key size and does not accept this parameter.
- `--mfa-piv-key-requirements-ssh-key-type` `string` Specifies the allowed SSH key types. Valid values are `ecdsa`, `ed25519`, and `rsa`.
- `--mfa-piv-key-requirements-touch-policy` `"never" | "always" | "cached"` Defines when physical touch is required to use the SSH key. Valid values: `never` (no touch required), `always` (touch required for each use), `cached` (touch cached for 15 seconds).
- `--mfa-required-for-all-apps` `boolean` Determines whether global MFA settings apply to applications by default. The organization must have MFA enabled with at least one authentication method and a session duration configured. Note: 'allowed\_authenticators' cannot contain only the infrastructure SSH authenticators ('piv\_key' and 'ssh\_fido2\_key') if the organization has any non-infrastructure applications.
- `--name` `string` The name of your Zero Trust organization. When omitted on creation, defaults to the provided auth\_domain; when both are omitted, defaults to the auto-generated subdomain slug (e.g. frosty-moon-7a3b).
- `--service-token-inactivity-action` `"disable" | "delete"` The action applied to an inactive service token.
- `--service-token-inactivity-enabled` `boolean` Whether automatic enforcement for inactive service tokens is enabled.
- `--service-token-inactivity-inactivity-threshold-days` `number` The number of days a service token must be inactive before the configured action is applied.
- `--session-duration` `string` The amount of time that tokens issued for applications will be valid. Must be in the format `300ms` or `2h45m`. Valid time units are: ns, us (or µs), ms, s, m, h.
- `--strict-service-token-auth` `boolean` Enables new behaviors for requests made with Access service tokens. Unauthorized requests emit audit logs, and return a 401 or 403 status code in the response instead of redirecting to the login page. Successful requests no longer receive a CF\_Authorization cookie in the response. Zero Trust organizations created on or after October 5, 2026 will have this setting enabled by default, and cannot disable it.
- `--ui-read-only-toggle-reason` `string` A description of the reason why the UI read only field is being toggled.
- `--user-seat-expiration-inactive-time` `string` The amount of time a user seat is inactive before it expires. When the user seat exceeds the set time of inactivity, the user is removed as an active seat and no longer counts against your Teams seat count. Minimum value for this setting is 1 month (730h). Must be in the format `300ms` or `2h45m`. Valid time units are: `ns`, `us` (or `µs`), `ms`, `s`, `m`, `h`.
- `--warp-auth-non-browser-401` `boolean` When enabled, unsuccessful WARP authentication requests with a non-HTML Accept header return a 401 response instead of redirecting to the login page.
- `--warp-auth-session-duration` `string` The amount of time that tokens issued for applications will be valid. Must be in the format `30m` or `2h45m`. Valid time units are: m, h.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `access`

Reach Access-protected applications from a user device. These commands wrap `cloudflared access` and require [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/) on the device. For usage, refer to [Client-side cloudflared](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/cloudflared-authentication/) and [Connect through Access using a CLI](https://developers.cloudflare.com/cloudflare-one/tutorials/cli/).

### `access curl`

Run curl against an Access-protected application with its JWT injected by cloudflared.

```sh
cf access curl [--allow-request] <url> [-- <curl arguments...>]
```

- `<URL>` `string` required

  URL of the Access application
- `--allow-request` `boolean` Continue the request when no Access token is available
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

### `access login`

Authenticate with an Access application and store its JWT through cloudflared.

```sh
cf access login <url>
```

- `<URL>` `string` required

  URL of the Access application
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

### `access ssh-config`

Print an example SSH configuration for an Access application.

```sh
cf access ssh-config [--hostname <hostname>] [--short-lived-cert]
```

- `--hostname` `string` Hostname of the Access application
- `--short-lived-cert` `boolean` Include short-lived certificate configuration
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

### `access ssh-gen`

Generate a short-lived certificate for an Access SSH application.

```sh
cf access ssh-gen --hostname <hostname>
```

- `--hostname` `string` required

  Hostname of the Access application
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

### `access tcp`

Proxy a TCP connection through Access. The command is also available as ssh, rdp, and smb.

```sh
cf access tcp [options]
```

- `--hostname` `string` required

  Hostname of the Access application
- `--destination` `string` Destination address of the target server
- `--url` `string` Local host and port to forward to the Cloudflare edge
- `--header` `string` Additional request header; repeat for multiple headers
- `--service-token-id` `string` Access service token ID
- `--service-token-secret` `string` Access service token secret
- `--log-level` `"trace" | "debug" | "info" | "warn" | "error" | "fatal" | "panic" | "disabled"` cloudflared log level
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

### `access token`

Print a JWT for authenticating with an Access application.

```sh
cf access token <url>
```

- `<URL>` `string` required

  URL of the Access application
- `--dry-run` `boolean` default: false

  Parse arguments and show the command without executing it

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#page","headline":"Access CLI commands","description":"Manage Access with the Cloudflare CLI (cf).","url":"https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/og.png?v=680972b0aa0207c1","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
