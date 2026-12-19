---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Service tokens in Access.
title: Service tokens
image: https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/og.png?v=319d41b15b504397
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Service tokens

You can provide automated systems with service tokens to authenticate against your Cloudflare One policies. Cloudflare Access will generate service tokens that consist of a Client ID and a Client Secret. Automated systems or applications can then use these values to reach an application protected by Access.

This section covers how to create, tag, rotate, renew, disable, and revoke a service token. You can also configure Access to manage inactive service tokens automatically.

## Create a service token

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**.
2. Select **Create Service Token**.
3. Name the service token. The name allows you to easily identify events related to the token in the logs and to revoke the token individually.
4. Choose a **Service Token Duration**. This sets the expiration date for the token.
5. (Optional) In **Tags**, select **Add tag** and enter a key-value pair, such as `environment: production`. You can add up to five tags.
6. Select **Generate token**. You will see the generated Client ID and Client Secret for the service token, as well as their respective request headers.
7. Copy the Client Secret.

   Caution

   This is the only time Cloudflare Access will display the Client Secret. If you lose the Client Secret, you must generate a new service token.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Service Tokens Write** permission.

1. Create the service token with [`cf zero-trust access service-tokens create`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-service-tokens-create):

   ```sh
   cf zero-trust access service-tokens create \
     --name "CI/CD token" \
     --duration 8760h \
     --tags '{"environment":"production"}'
   ```

   - `--duration`: The **Service Token Duration**, in hours, for example `8760h` for one year. Use `forever` for a token that does not expire. Defaults to `8760h`.
   - `--tags`: (Optional) Up to five key-value tags.
2. Copy the `client_id` and `client_secret` values in the output.

   Caution

   This is the only time Cloudflare Access will display the Client Secret. If you lose the Client Secret, you must generate a new service token.

1) Make a `POST` request to the [Access Service Tokens](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/create/) endpoint:

   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/%7Baccount_id%7D/access/service_tokens" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"name": "CI/CD token",
   		"duration": "8760h",
   		"tags": {
   				"environment": "production"
   		}
   	}'
   ```

2) Copy the `client_id` and `client_secret` values returned in the response.

   *Responsejson*



   ```json
   "result": {
   	"client_id": "88bf3b6d86161464f6509f7219099e57.access",
   	"client_secret": "bdd31cbc4dec990953e39163fbbb194c93313ca9f0a6e420346af9d326b1d2a5",
   	"created_at": "2025-09-25T22:26:26Z",
   	"expires_at": "2026-09-25T22:26:26Z",
   	"id": "3537a672-e4d8-4d89-aab9-26cb622918a1",
   	"name": "CI/CD token",
   	"updated_at": "2025-09-25T22:26:26Z",
   	"duration": "8760h",
   	"client_secret_version": 1
   }
   ```

   Caution

   This is the only time Cloudflare Access will display the Client Secret. If you lose the Client Secret, you must generate a new service token.

1. Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token):
   - `Access: Service Tokens Write`
2. Configure the [`cloudflare_zero_trust_access_service_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_access_service_token) resource:

   ```tf
   resource "cloudflare_zero_trust_access_service_token" "example_service_token" {
   	account_id = var.cloudflare_account_id
   	name       = "Example service token"
   	duration  = "8760h"

   	lifecycle {
   		create_before_destroy = true
   	}
   }
   ```

3. Get the Client ID and Client Secret of the service token:<details><summary>

   Example: Output to CLI</summary>

   1. Output the Client ID and Client Secret to the Terraform state file:

      ```tf
      output "example_service_token_client_id" {
      	value     = cloudflare_zero_trust_access_service_token.example_service_token.client_id
      }

      output "example_service_token_client_secret" {
      	value     = cloudflare_zero_trust_access_service_token.example_service_token.client_secret
      	sensitive = true
      }
      ```

   2. Apply the configuration:

      ```sh
      terraform apply
      ```

   3. Read the Client ID and Client Secret:

      ```sh
      terraform output -raw example_service_token_client_id
      ```

      ```sh
      terraform output -raw example_service_token_client_secret
      ```

      </details>

<details><summary>

   Example: Store in HashiCorp Vault</summary>

   ```tf
   	resource "vault_generic_secret" "example_service_token" {
   		path         = "kv/cloudflare/example_service_token"

   		data_json = jsonencode({
   			"CLIENT_ID"     = cloudflare_access_service_token.example_service_token.client_id
   			"CLIENT_SECRET" = cloudflare_access_service_token.example_service_token.client_secret
   		})
   	}
   ```

   </details>

You can now configure your Access applications and [device enrollment permissions](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/device-enrollment/#check-for-service-token) to accept this service token. Make sure to set the policy action to [**Service Auth**](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#service-auth); otherwise, Access will prompt for an identity provider login.

### Client Secret format

As of August 26, 2026, new service token Client Secrets use the format `cfast_[40 alphanumeric characters][8-character checksum]`. The prefix and checksum make the secrets easier for credential scanning tools to identify.

Existing Client Secrets use a 64-character hexadecimal format. These secrets continue to work and do not require rotation. Both formats use the same Client ID and authentication headers.

## Tag service tokens

Use key-value tags to organize service tokens by environment, team, or purpose. For example, assign `environment: production` to your production tokens. You can filter tokens by tag and authorize tokens with a matching tag in a [Service Auth policy](#authorize-service-tokens-by-tag).

Service token tags integrate with [Resource Tagging](https://developers.cloudflare.com/resource-tagging/). They are separate from [App Launcher tags](https://developers.cloudflare.com/cloudflare-one/reusable-components/tags/), which label applications for end users.

Each service token supports up to five tags, with one value per key. Keys and values are case-sensitive and can each contain up to 256 characters. Keys support Unicode letters, digits, underscores (`_`), periods (`.`), and hyphens (`-`).

### Add or edit tags

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**. [Go to  ↗](https://one.dash.cloudflare.com/?to=/:account/access/service-auth/service-tokens)
2. Locate the token and select the three dots > **Edit**.
3. In **Tags**, select **Add tag**. Enter a key and value, or select existing suggestions.
4. To remove a tag, select its remove button.
5. Select **Save**.

You can also add tags when you [create a service token](#create-a-service-token). Editing only the tags does not rotate the Client Secret or change the expiration date.

Update the token's tags with [`cf zero-trust access service-tokens update`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-service-tokens-update). Include the token's existing name, otherwise the name is cleared:

```sh
cf zero-trust access service-tokens update <SERVICE_TOKEN_ID> \
  --name "CI/CD token" \
  --tags '{"environment":"production","team":"payments"}'
```

`--tags` replaces the token's entire tag set. Include every tag you want to keep, or pass `--tags '{}'` to remove all tags. To find the token ID, run `cf zero-trust access service-tokens list`.

Include a `tags` object when you [create a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/create/) or [update a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/update/). When updating, include the token's existing `name` to preserve it. For example:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/%7Baccount_id%7D/access/service_tokens/%7Bservice_token_id%7D" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "CI/CD token",
		"tags": {
				"environment": "production",
				"team": "payments"
		}
	}'
```

On update, `tags` replaces the token's entire tag set. Include every tag you want to keep, or send `"tags": {}` to remove all tags.

Note

Resource Tagging uses the resource type `access_service_token` and the token's `id`, not its Client ID. You can query service token tags through Resource Tagging, but you must add, update, and remove them through the Access dashboard or service token API. Direct writes through the Tagging API are not supported.

### Authorize service tokens by tag

Use the **Service Token Tag** selector to authorize valid tokens with a specific key-value pair. You do not need to list each token individually. Tokens assigned the matching tag are eligible under the policy, including tokens you create later.

1. Create or edit an [Access policy](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) for your application.
2. Set the action to **Service Auth**.
3. Add an **Include** rule with the **Service Token Tag** selector.
4. Enter the **Tag key** and **Tag value**, such as `environment` and `production`.
5. Save the policy and ensure it is assigned to your application.

The equivalent API policy configuration is:

```json
{
	"name": "Production service tokens",
	"decision": "non_identity",
	"include": [
		{
			"service_token_tag": {
				"key": "environment",
				"value": "production"
			}
		}
	]
}
```

To create this policy with `cf`, run:

```sh
cf zero-trust access policies create \
  --name "Production service tokens" \
  --decision non_identity \
  --include '[{"service_token_tag":{"key":"environment","value":"production"}}]'
```

Each rule matches one exact, case-sensitive key-value pair. Key-only matches and wildcards are not supported. The client must still present a valid Client ID and Client Secret; a tag does not make an expired or disabled token valid.

You can use this selector in **Include**, **Require**, or **Exclude** rules. Policies that use the selector must use the **Service Auth** action. To require multiple tags, use the [Require rule type](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#require); multiple Include rules are combined with OR.

Caution

Changing a token's tags can change which applications it can access. Only grant service token edit permissions to administrators who should be able to change tag-based access.

## Connect your service to Access

### Request

To authenticate to an Access application using your service token, add the following to the headers of any HTTP request:

`CF-Access-Client-Id: <CLIENT_ID>`

`CF-Access-Client-Secret: <CLIENT_SECRET>`

For example,

```sh
curl -H "CF-Access-Client-Id: <CLIENT_ID>" -H "CF-Access-Client-Secret: <CLIENT_SECRET>" https://app.example.com
```

#### Authenticate with a single header

You can configure a self-hosted Access application to accept a service token in a single HTTP header, as an alternative to the `CF-Access-Client-Id` and `CF-Access-Client-Secret` pair of headers. This is useful for authenticating SaaS services that only support sending one custom header in a request (for example, the `Authorization` header).

To authenticate using a single header:

1. Save your existing Access application configuration to a file:

   ```sh
   cf zero-trust access applications get <APP_ID> > app.json
   ```

2. In `app.json`, add the name of the header you want to use for service token authentication:

   *app.jsonjson*



   ```json
   "read_service_tokens_from_header": "Authorization",
   ```

3. Update the application with the edited file:

   ```sh
   cf zero-trust access applications update <APP_ID> --body "$(cat app.json)"
   ```

4. Add the header to any HTTP request. For example,

   ```sh
   curl -H "Authorization: {\"cf-access-client-id\": \"<CLIENT_ID>\", \"cf-access-client-secret\": \"<CLIENT_SECRET>\"}" https://app.example.com
   ```

1) Get your existing Access application configuration:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Access: Apps Write</code>
   - <code>Access: Apps Read</code>
   - <code>Zero Trust Read</code>
   - <code>Zero Trust Write</code>
   - <code>Access: Apps and Policies Write</code>
   - <code>Access: Apps and Policies Read</code></details>

   *Get an Access applicationbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/apps/$APP_ID" \
   	--request GET \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
   ```

2) Make a `PUT` request with the name of the header you want to use for service token authentication. To avoid overwriting your existing configuration, the `PUT` request body should contain all fields returned by the previous `GET` request.<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Access: Apps Write</code>
   - <code>Zero Trust Write</code>
   - <code>Access: Apps and Policies Write</code></details>

   *Update an Access applicationbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/apps/$APP_ID" \
   	--request PUT \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"domain": "app.example.com",
   		"type": "self_hosted",
   		"read_service_tokens_from_header": "Authorization"
   	}'
   ```

3) Add the header to any HTTP request. For example,

   ```sh
   curl -H "Authorization: {\"cf-access-client-id\": \"<CLIENT_ID>\", \"cf-access-client-secret\": \"<CLIENT_SECRET>\"}" https://app.example.com
   ```

## Strict service token authentication

Strict service token authentication is a Zero Trust organization setting that applies consistent behavior to requests made with service tokens. When the setting is on, Access handles requests with service token headers as follows:

- If authentication or authorization fails, Access always returns `401` or `403` instead of redirecting the client to the login page with `302`.
- Only Service Auth policies can authorize the request. Access ignores Allow policies and any `CF_Authorization` cookie sent with the request.
- Access does not return a `CF_Authorization` cookie to the client after successful authentication. Subsequent requests should continue to use service token headers.
- Failed requests for recognized service tokens appear in [Access authentication logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/#non-identity-authentication). Access logs expired or disabled tokens, incorrect Client Secrets, and tokens not authorized for the application. It does not log malformed headers or unknown Client IDs.

Zero Trust organizations created on or after `2026-10-05` have strict service token authentication turned on by default and cannot turn it off. Cloudflare recommends that existing organizations turn it on as well.

From November 11 through December 14, 2026, Cloudflare turned on this setting for organizations that had never created a service token. Cloudflare skipped organizations that had previously created a token, even if they later deleted it. This update did not affect existing traffic.

If Cloudflare turned on the setting for your organization, your [audit logs](https://developers.cloudflare.com/fundamentals/account/account-security/audit-logs/) may show an `access_update_organization` event from `admin` with no email address. The event shows `strict_service_token_auth` changing from `false` to `true`. Cloudflare made this change; the event does not indicate unauthorized access.

Note

Organizations created before `2026-10-05` can turn this setting on or off.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Access settings**. [Go to **Access settings** ↗](https://one.dash.cloudflare.com/?to=/:account/access-controls/settings)
2. Under **Manage service tokens**, turn on **Strict service token authentication**.
3. In the confirmation dialog, select **Enable**.

To turn off strict service token authentication, turn off the setting and select **Disable**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

Turn on the setting with [`cf zero-trust organization edit`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-organization-edit):

```sh
cf zero-trust organization edit --strict-service-token-auth true
```

To turn off strict service token authentication, pass `--strict-service-token-auth false`.

Send a `PATCH` request to the [Update your Zero Trust organization](https://developers.cloudflare.com/api/resources/zero_trust/subresources/organizations/methods/update/) endpoint:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/%7Baccount_id%7D/access/organizations" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"strict_service_token_auth": true
	}'
```

To turn off strict service token authentication, set `strict_service_token_auth` to `false`.

## Rotate service token secrets

Rotate a service token secret when you suspect exposure or as part of regular credential rotation. The Client ID remains the same, but Access generates a new Client Secret.

You can set a grace period during which both secrets work. Use this period to update your services before Access revokes the previous secret.

For a token [reported as leaked](#recover-a-leaked-service-token), the previous secret must expire immediately. You cannot use a rotation grace period.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**. [Go to  ↗](https://one.dash.cloudflare.com/?to=/:account/access/service-auth/service-tokens)
2. Locate the token and select the three dots > **Rotate secret**.
3. In **Keep the current secret valid for**, choose when Access should revoke the current secret. Available grace periods range from one hour to 30 days. To revoke it when you rotate, select *Revoke immediately*.
4. Select **Rotate**.
5. Copy the new Client Secret and update your services before the grace period ends.

Rotate the secret with [`cf zero-trust access service-tokens rotate`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-service-tokens-rotate). Set `--previous-client-secret-expires-at` to an RFC 3339 timestamp when the previous secret should expire:

```sh
cf zero-trust access service-tokens rotate <SERVICE_TOKEN_ID> \
  --previous-client-secret-expires-at 2030-01-01T00:00:00Z
```

To revoke the previous secret immediately, omit `--previous-client-secret-expires-at`. Copy the new `client_secret` in the output and update your services before the grace period ends. To change the grace period after you rotate, run `cf zero-trust access service-tokens update` with `--name` and a new `--previous-client-secret-expires-at`.

Make a `POST` request to the [Rotate a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/rotate/) endpoint. Set `previous_client_secret_expires_at` to an RFC 3339 timestamp when the previous secret should expire:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Service Tokens Write</code>
- <code>Zero Trust Write</code>

</details>

*Rotate a service tokenbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/service_tokens/$SERVICE_TOKEN_ID/rotate" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"previous_client_secret_expires_at": "2030-01-01T00:00:00Z"
	}'
```

To revoke the previous secret immediately, omit `previous_client_secret_expires_at` from the request.

## Recover a leaked service token

Cloudflare can receive service token leak reports from secret scanning partners, such as GitHub. A token reported as leaked cannot be re-enabled until you rotate its secret.

To recover a disabled token after a leak report:

1. [Rotate the token's secret](#rotate-service-token-secrets). In the dashboard, select **Rotate secret** — the current secret is revoked immediately. In an API rotation request, omit `previous_client_secret_expires_at`.
2. Replace the leaked secret in your services with the new Client Secret. The Client ID stays the same.
3. [Turn the token on again](#turn-a-service-token-on-or-off). Rotation does not automatically re-enable a disabled token.

Remove the exposed secret from the location identified in the report. Removing it does not replace rotation: the secret may already have been copied.

The service token API returns these read-only fields when available:

| Field | Description |
| --- | --- |
| `leak_reported_at` | When a secret scanning partner reported the leak. |
| `leak_reporter` | The secret scanning partner that reported the leak. |
| `leak_report_url` | Where the secret was found, if provided by the reporter. |

Rotation clears the token's leak metadata. Review [admin activity logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/admin-activity-logs/) for the audit history.

Attempting to re-enable a token before rotation returns `409`. Requesting a future `previous_client_secret_expires_at` when rotating a leaked token returns `400`. The leaked secret is discarded immediately and cannot be restored by extending its expiration.

## Renew service tokens

Refreshing a service token resets its expiration to the current time plus its configured duration. It does not add that duration to the existing expiration date or change the Client ID or Client Secret. For example, refreshing a token configured for 24 hours makes it expire 24 hours from the refresh.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**.
2. Locate the token you want to renew.
3. To renew using the current duration, select the token's refresh action.
4. To use a different duration:
   1. Select **Edit**.
   2. Choose a new **Service Token Duration**.
   3. Select **Save**. Access resets the expiration relative to the time of the update.

To renew using the token's configured duration, run [`cf zero-trust access service-tokens refresh`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-service-tokens-refresh):

```sh
cf zero-trust access service-tokens refresh <SERVICE_TOKEN_ID>
```

To change the duration and reset the expiration, update the token with the new `--duration`. Include the token's existing name, otherwise the name is cleared:

```sh
cf zero-trust access service-tokens update <SERVICE_TOKEN_ID> \
  --name "CI/CD token" \
  --duration 17520h
```

To renew using the token's configured duration, make a `POST` request to the [Refresh a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/refresh/) endpoint:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Service Tokens Write</code>
- <code>Zero Trust Write</code>

</details>

*Refresh a service tokenbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/service_tokens/$SERVICE_TOKEN_ID/refresh" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

To change the duration and reset the expiration, make a `PUT` request to the [Update a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/update/) endpoint with the new `duration`:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Service Tokens Write</code>
- <code>Zero Trust Write</code>

</details>

*Update a service tokenbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/service_tokens/$SERVICE_TOKEN_ID" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"duration": "17520h"
	}'
```

To renew the service token, update the `duration` attribute on the [`cloudflare_zero_trust_access_service_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_access_service_token) resource and apply the change. Cloudflare resets the expiration relative to the time of the update.

```tf
resource "cloudflare_zero_trust_access_service_token" "example_service_token" {
	account_id = var.cloudflare_account_id
	name       = "Example service token"
	duration   = "17520h"

	lifecycle {
		create_before_destroy = true
	}
}
```

## Manage inactive service tokens

You can configure Access to automatically disable or delete service tokens that are no longer in use. The setting applies to all service tokens in your Zero Trust account.

Access considers a service token inactive when all of the following are true:

- The token has not successfully authenticated with an Access application during the configured inactivity period.
- The token is older than the configured inactivity period.

Access does not delete a token that is directly referenced by an Access policy rule, but still disables the token if the action is set to disable.

You can set the inactivity period to a whole number from 30 to 365 days. Disabled tokens remain in your account and can be turned on again. Deleted tokens cannot be recovered.

Note

Automatic cleanup temporarily does not work for accounts that use a [Customer Metadata Boundary](https://developers.cloudflare.com/data-localization/metadata-boundary/) that excludes the US region.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Access settings**. [Go to **Access settings** ↗](https://one.dash.cloudflare.com/?to=/:account/access-controls/settings)
2. Under **Manage service tokens**, turn on **Automatically clean up inactive service tokens**.
3. Enter an **Inactivity period** from 30 to 365 days.
4. Choose whether Access should disable or delete inactive tokens.
5. Select **Save**.

Turn on automatic cleanup with [`cf zero-trust organization edit`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-organization-edit). Set `--service-token-inactivity-action` to `disable` or `delete`:

```sh
cf zero-trust organization edit \
  --service-token-inactivity-enabled true \
  --service-token-inactivity-inactivity-threshold-days 90 \
  --service-token-inactivity-action disable
```

To stop automatic cleanup, pass `--service-token-inactivity-enabled false`.

Send a `PATCH` request to update your Zero Trust organization. Set `action` to `disable` or `delete`:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/%7Baccount_id%7D/access/organizations" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"service_token_inactivity": {
				"enabled": true,
				"inactivity_threshold_days": 90,
				"action": "disable"
		}
	}'
```

To stop automatic cleanup, set `enabled` to `false`.

Cleanup runs gradually in the background. An eligible token may not be disabled or deleted immediately.

## Turn a service token on or off

Turn off a service token to temporarily prevent it from authenticating. Access preserves the token so you can turn it on again later.

Turning off a token also stops its previous secret from working during an active rotation grace period.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**. [Go to  ↗](https://one.dash.cloudflare.com/?to=/:account/access/service-auth/service-tokens)
2. Locate the token and select the three dots.
3. To stop the token from authenticating, select **Disable token** > **Disable**.
4. To restore authentication, select **Enable token** > **Enable**.

Update the token with `--enabled false` to turn it off. Include the token's existing name, otherwise the name is cleared:

```sh
cf zero-trust access service-tokens update <SERVICE_TOKEN_ID> \
  --name "CI/CD token" \
  --enabled false
```

To turn the token on again, pass `--enabled true`.

Make a `PUT` request to the [Update a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/update/) endpoint. Set `enabled` to `false` to turn off the token:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Service Tokens Write</code>
- <code>Zero Trust Write</code>

</details>

*Update a service tokenbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/service_tokens/$SERVICE_TOKEN_ID" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "<TOKEN_NAME>",
		"enabled": false
	}'
```

To turn the token on again, set `enabled` to `true`.

## Revoke service tokens

If you need to revoke access before the token expires, delete the token. Services that rely on a deleted service token can no longer reach your application.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**.
2. **Delete** the token you need to revoke.

Delete the token with [`cf zero-trust access service-tokens delete`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-service-tokens-delete):

```sh
cf zero-trust access service-tokens delete <SERVICE_TOKEN_ID> --force
```

Make a `DELETE` request to the [Delete a service token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/delete/) endpoint:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Service Tokens Write</code>
- <code>Zero Trust Write</code>

</details>

*Delete a service tokenbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/service_tokens/$SERVICE_TOKEN_ID" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

To revoke the service token, remove the [`cloudflare_zero_trust_access_service_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_access_service_token) resource from your configuration and run `terraform apply`, or target the resource for destruction:

```sh
terraform destroy -target=cloudflare_zero_trust_access_service_token.example_service_token
```

Note

When editing an Access application, selecting **Revoke existing tokens** revokes existing sessions but does not prevent new sessions while the service token remains valid. To prevent new sessions, [disable](#turn-a-service-token-on-or-off) or delete the service token.

## Set a token expiration alert

An alert can be configured to notify a week before a service token expires to allow an administrator to invoke a token refresh.

<details>

<summary>

Expiring Access Service Token Alert

</summary>

**Who is it for?**

<a href="https://developers.cloudflare.com/cloudflare-one/access-controls/policies/">Access</a> customers who want to receive a notification when their service token is about to expire.

**Other options / filters**

You can monitor all current and future Access service tokens. You can also select one or more specific service tokens.

**Included with**

Purchase of Access

**What should you do if you receive one?**

Extend the expiration date of the service token. For more details, refer to <a href="https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/#renew-service-tokens">Renew your service token</a>.

</details>

To configure a service token expiration alert:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com), go to the **Notifications** page. [Go to **Notifications** ↗](https://dash.cloudflare.com/?to=/:account/notifications)
2. Select **Add**.
3. Select *Expiring Access Service Token*.
4. Enter a name for your alert and an optional description.
5. (Optional) Add other recipients for the notification email.
6. Select **Save**.

Your alert has been set and is now visible on the **Notifications** page.

## Receive leaked service token alerts

Cloudflare sends an email when a secret scanning partner, such as GitHub, reports a leaked service token. To restore access, [rotate the leaked secret and re-enable the token](#recover-a-leaked-service-token).

Cloudflare automatically creates a leaked service token alert. By default, it emails account Super Administrators and the token creator, when their email address is available. You can [edit the alert](https://developers.cloudflare.com/notifications/get-started/#manage-alerts) to change its email recipients.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/#page","headline":"Service tokens","description":"Service tokens in Access.","url":"https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/og.png?v=319d41b15b504397","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["JSON web token (JWT)","Authentication"]}
```
