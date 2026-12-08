---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Generic OIDC in Zero Trust integrations.
title: Generic OIDC
image: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/og.png?v=d92fd754c60f23ec
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Generic OIDC

Cloudflare Access has a generic OpenID Connect (OIDC) connector to help you integrate IdPs not already set in Access.

## 1. Create an application in your identity provider

1. Visit your identity provider and create a client/app.
2. When creating a client/app, your IdP may request an **authorized redirect URI**. Enter the following URL:

   ```txt
   https://<your-team-name>.cloudflareaccess.com/cdn-cgi/access/callback
   ```

   You can find your team name in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com) under **Zero Trust** > **Settings** > **Team name and domain** > **Team name**.
3. Copy the **Client ID** and **Client secret** from the application's settings in your identity provider.
4. Open your identity provider's **OIDC discovery endpoint**, sometimes called the "well-known URL". Copy these endpoint URLs:
   - Auth URL: The `authorization_endpoint` URL.
   - Token URL: The `token_endpoint` URL.
   - Certificate URL: The `jwks_uri` URL. Access retrieves the IdP's public keys from this endpoint to verify token signatures.

## 2. Add an OIDC provider to Cloudflare One

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity providers**.
2. Under **Your identity providers**, select **Add new identity provider**.
3. Choose **OpenID Connect**.
4. Name your identity provider and fill in the required fields with the information obtained from your identity provider.
5. (Optional) Enable [Proof Key for Code Exchange (PKCE) ↗︎](https://www.oauth.com/oauth2-servers/pkce/) if the protocol is supported by your IdP. PKCE will be performed on all login attempts.
6. (Optional) To enable SCIM, refer to [Synchronize users and groups](#synchronize-users-and-groups).
7. (Optional) Under **Optional configurations**, enter [custom OIDC claims](#custom-oidc-claims) that you wish to add to users' identity. This information will be available in the [user identity endpoint](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/#user-identity).
8. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Create a JSON file with the values that you obtained from your identity provider:

   *oidc-idp.jsonjson*



   ```json
   {
   	"name": "Generic OIDC example",
   	"type": "oidc",
   	"config": {
   		"client_id": "<CLIENT_ID>",
   		"client_secret": "<CLIENT_SECRET>",
   		"auth_url": "https://idp.example.com/oauth2/authorize",
   		"token_url": "https://idp.example.com/oauth2/token",
   		"certs_url": "https://idp.example.com/oauth2/keys",
   		"pkce_enabled": false,
   		"email_claim_name": "email",
   		"claims": ["employeeID", "groups"],
   		"scopes": ["openid", "email", "profile"]
   	}
   }
   ```

   - `auth_url`, `token_url`, and `certs_url`: The `authorization_endpoint`, `token_endpoint`, and `jwks_uri` URLs from your IdP's OIDC discovery endpoint.
   - `pkce_enabled`: Set to `true` to perform [Proof Key for Code Exchange (PKCE) ↗︎](https://www.oauth.com/oauth2-servers/pkce/) on all login attempts, if your IdP supports it.
   - `claims`: (Optional) [Custom OIDC claims](#custom-oidc-claims) to add to users' identity.
   - `email_claim_name`: (Optional) The [email claim](#email-claim) that Access uses to identify users.
   - `scopes`: (Optional) Additional OAuth scopes to request from your IdP.
2. Add the identity provider with [`cf zero-trust identity-providers create`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-create):

   ```sh
   cf zero-trust identity-providers create --body @oidc-idp.json
   rm oidc-idp.json
   ```

3. Note the `id` in the output. To enable SCIM, refer to [Synchronize users and groups](#synchronize-users-and-groups).

Make a `POST` request to the [Identity Providers](https://developers.cloudflare.com/api/resources/zero_trust/subresources/identity_providers/methods/create/) endpoint:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Individual Access Identity Provider Admin</code>
- <code>Access: Identity Providers Write</code>
- <code>Zero Trust Write</code>
- <code>Access: Organizations, Identity Providers, and Groups Write</code>

</details>

*Add an Access identity providerbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/identity_providers" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Generic OIDC example",
		"type": "oidc",
		"config": {
				"client_id": "<your client id>",
				"client_secret": "<your client secret>",
				"auth_url": "https://accounts.google.com/o/oauth2/auth",
				"token_url": "https://accounts.google.com/o/oauth2/token",
				"certs_url": "https://www.googleapis.com/oauth2/v3/certs",
				"pkce_enabled": false,
				"email_claim_name": "email",
				"claims": [
						"employeeID",
						"groups"
				],
				"scopes": [
						"openid",
						"email",
						"profile"
				]
		}
	}'
```

1. Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token):
   - `Access: Organizations, Identity Providers, and Groups Write`
2. Configure the [`cloudflare_zero_trust_access_identity_provider` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_access_identity_provider) resource:

   ```tf
   resource "cloudflare_zero_trust_access_identity_provider" "generic_oidc_example" {
   	account_id = var.cloudflare_account_id
   	name       = "Generic OIDC example"
   	type       = "oidc"
   	config 		 = {
   		client_id = "<your client id>"
   		client_secret = "<your client secret>"
   		auth_url = "https://accounts.google.com/o/oauth2/auth"
   		token_url = "https://accounts.google.com/o/oauth2/token"
   		certs_url = "https://www.googleapis.com/oauth2/v3/certs"
   		pkce_enabled = false
   		email_claim_name = "email"
   		claims = ["employeeID", "groups"]
   		scopes = ["openid", "email", "profile"]
   	}
   }
   ```

## 3. Test the connection

To test the connection, go to **Integrations** > **Identity providers** and select **Test** next to the login method. A confirmation screen displays when the test succeeds.

## Synchronize users and groups

The generic OIDC integration allows you to synchronize user groups and automatically deprovision users using [SCIM](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/scim/).

SCIM affects Access and Gateway policy evaluation differently.

Access evaluates a user's identity and group membership from the SAML assertion or OIDC token returned by the identity provider during authentication. SCIM provides readable group names in the Access policy builder, but Access does not use SCIM group membership to evaluate a login. If you turn on **Enable user deprovisioning**, removing a user from the SCIM application revokes their active Access sessions. You can also configure SCIM to revoke sessions after group membership changes. Access evaluates the updated identity provider data when the user authenticates again.

Gateway evaluates identity-based policies against the [User Registry identity](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/users/). SCIM updates this identity when users or group memberships change, without waiting for the user to authenticate again. Cloudflare One Client device profiles use the same synchronized identity.

### Prerequisites

Your identity provider must support SCIM version 2.0.

### 1. Enable SCIM in Cloudflare One

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity providers**.
2. Find the IdP integration and select **Edit**.
3. Turn on **Enable SCIM**.
4. (Optional) Configure the following settings:
   - **Enable user deprovisioning**: [Revoke a user's active session](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-user) when they are removed from the SCIM application in IdP. This will invalidate all active Access sessions and prompt for reauthentication for any [Cloudflare One Client session policies](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/client-sessions/).
   - **Remove user seat on deprovision**: [Remove a user's seat](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/seat-management/) from your Cloudflare One account when they are removed from the SCIM application in IdP.
   - **SCIM identity update behavior**: Choose what happens in Cloudflare One when the user's identity updates in IdP.
     - *Automatic identity updates*: Automatically update the [User Registry identity](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/users/) when IdP sends an updated identity or group membership through SCIM. This identity is used for Gateway policies and Cloudflare One Client [device profiles](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/); Access will read the user's updated identity when they reauthenticate.
     - *Group membership change reauthentication*: [Revoke a user's active session](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-user) when their group membership changes in IdP. This will invalidate all active Access sessions and prompt for reauthentication for any [Cloudflare One Client session policies](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/client-sessions/). Access will read the user's updated group membership when they reauthenticate.
     - *No action*: Update the user's identity the next time they reauthenticate to Access or the Cloudflare One Client.
5. Select **Regenerate Secret**. Copy the **SCIM Endpoint** and **SCIM Secret**. You will need to enter these values into IdP.
6. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Find the ID of the IdP integration:

   ```sh
   cf zero-trust identity-providers list
   ```

2. Save the current configuration of the identity provider to a file:

   ```sh
   cf zero-trust identity-providers get <IDP_ID> > idp.json
   ```

3. In `idp.json`, set the `scim_config` object. For example:

   *idp.jsonjson*



   ```json
   "scim_config": {
   	"enabled": true,
   	"user_deprovision": true,
   	"seat_deprovision": true,
   	"identity_update_behavior": "automatic"
   }
   ```

   - `user_deprovision`: Corresponds to **Enable user deprovisioning**.
   - `seat_deprovision`: Corresponds to **Remove user seat on deprovision**.
   - `identity_update_behavior`: Corresponds to **SCIM identity update behavior**. Use `automatic` (*Automatic identity updates*), `reauth` (*Group membership change reauthentication*), or `no_action` (*No action*).

   Keep all other fields from the `get` output. You do not need to add the `client_secret`.
4. Update the identity provider with [`cf zero-trust identity-providers update`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-update):

   ```sh
   cf zero-trust identity-providers update <IDP_ID> --body @idp.json
   ```

5. In the output, copy the `scim_base_url` (**SCIM Endpoint**) and `secret` (**SCIM Secret**) values from `scim_config`. You will need to enter these values into IdP. The secret is only shown when SCIM is first turned on. To regenerate the secret later, use the dashboard.

The SCIM secret never expires, but you can manually regenerate the secret at any time.

### 2. Configure SCIM in the IdP

Setup instructions vary depending on the identity provider. In your identity provider, you will either need to edit the [original SSO application](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/#1-create-an-application-in-your-identity-provider) or create a new SCIM application. Refer to your identity provider's documentation for more details. For example instructions, refer to our [Okta](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/okta/#synchronize-users-and-groups) or [Jumpcloud](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/jumpcloud-saml/#synchronize-users-and-groups) guides.

#### IdP groups

If you would like to build policies based on IdP groups:

- Ensure that your IdP sends a `groups` field. The naming must match exactly (case insensitive). All other values will be sent as a OIDC claim.
- If your IdP requires a new SCIM application, ensure that its groups match the groups in the [original SSO application](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/#1-create-an-application-in-your-identity-provider). Matching the groups keeps the Gateway identity synchronized with the groups that the IdP returns when the user authenticates to Access.

### 3. Verify SCIM provisioning

To check if user identities were updated in Cloudflare One, view your [SCIM provisioning logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/scim-logs/).

Note

New users must first [register the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/manual-deployment/) or authenticate to an Access application before SCIM provisioning can begin.

## Optional configurations

### Custom OIDC claims

All OIDC IdP integrations support the use of custom OIDC claims. Once configured, Access will add the claims to the [Access JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/) for consumption by your origin services. You can reference the custom OIDC claims in [Access policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) and [Gateway policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#oidc-claims), offering a means to control user access to applications based on custom identity attributes.

To add a custom OIDC claim to an IdP integration:

1. In your identity provider, ensure that the custom claim is included in your OIDC ID token.
2. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity providers**.
3. Under **Your identity providers**, find your identity provider and select **Edit**.
4. Under **OIDC Claims**, enter the name of your custom claim (for example, `oid`).
5. Select **Save**.
6. Select **Test** and verify that the custom claim appears in `oidc_fields`. For example,

   ```json
   	"oidc_fields": {
   		"oid": "54eb1ed2-7150-44e6-bbe4-ead24c132fd4"
   	},
   ```

1) In your identity provider, ensure that the custom claim is included in your OIDC ID token.
2) Save the current configuration of the identity provider to a file:

   ```sh
   cf zero-trust identity-providers get <IDP_ID> > idp.json
   ```

   To find the IdP ID, run `cf zero-trust identity-providers list`.
3) In `idp.json`, add the name of your custom claim to the `config.claims` array, for example `"claims": ["oid"]`.
4) Update the identity provider with [`cf zero-trust identity-providers update`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-update):

   ```sh
   cf zero-trust identity-providers update <IDP_ID> --body @idp.json
   ```

   `update` replaces the whole identity provider, so keep all other fields from the `get` output. You do not need to add the `client_secret`. Access keeps the stored value.
5) To verify that the custom claim appears in `oidc_fields`, select **Test** next to the identity provider in the dashboard. `cf` does not support testing identity providers.

You can now build an Access policy for the custom claim using the **OIDC Claim** or **IdP OIDC Claim** selector. You can also use custom OIDC claims as [identity-based selectors in Gateway policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#oidc-claims). The custom claim will be passed to origins behind Access in a [JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/#custom-saml-attributes-and-oidc-claims).

#### Email claim

You can specify a custom **Email claim** name that Access will use to identify user emails. This is useful if your IdP does not return the standard `email` claim in the OIDC ID token.

#### Multi-record OIDC claims

Access supports OIDC claims with multiple values. Policies can match individual values, but cannot match part of a value.

OAuth scopes are separate from claim matching. For a generic OIDC provider, use `config.scopes` in the [Identity Providers API](https://developers.cloudflare.com/api/resources/zero_trust/subresources/identity_providers/methods/create/) to request additional scopes from your IdP. Requesting a scope does not create an Access policy rule.

## Supported algorithms for generic OIDC tokens

Cloudflare supports the following algorithms for verifying generic OIDC tokens:

- RS512
- RS256
- PS512
- ES256
- ES384
- ES512

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/#page","headline":"Generic OIDC","description":"Generic OIDC in Zero Trust integrations.","url":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/og.png?v=d92fd754c60f23ec","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SSO"]}
```
