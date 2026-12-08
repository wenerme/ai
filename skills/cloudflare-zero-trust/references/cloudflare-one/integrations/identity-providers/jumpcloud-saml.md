---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: JumpCloud (SAML) in Zero Trust integrations.
title: JumpCloud (SAML)
image: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/jumpcloud-saml/og.png?v=ca38f40b9273b734
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# JumpCloud (SAML)

[JumpCloud ↗︎](https://jumpcloud.com/#platform) provides SSO identity management. Cloudflare Access integrates with JumpCloud as a SAML identity provider.

The following steps are specific to setting up JumpCloud with Cloudflare Access. For more information on configuring JumpCloud SSO application, refer to the [JumpCloud documentation ↗︎](https://jumpcloud.com/support/integrate-with-cloudflare).

## Set up Jumpcloud as a SAML provider

### 1. Create an SSO application in JumpCloud

1. In the [JumpCloud Admin Portal ↗︎](https://console.jumpcloud.com/#/home), go to **SSO Applications**.
2. Select **Add New Application**.
3. In the search bar, enter `Cloudflare` and select the **Cloudflare Access** application.
4. Select **Next**.
5. In **Display Label**, enter an application name.
6. Select **Save Application**.
7. Review the application summary and select **Configure Application**.
8. In the **SSO** tab, configure the following settings:
   1. In **IdP Entity ID**, enter your Cloudflare team domain:

      ```txt
      https://<your-team-name>.cloudflareaccess.com/
      ```

      You can find your team name in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com) under **Zero Trust** > **Settings** > **Team name and domain** > **Team name**.
   2. Set both **SP Entity ID** and **ACS URL** to the following callback URL:

      ```txt
      https://<your-team-name>.cloudflareaccess.com/cdn-cgi/access/callback
      ```

   3. (Optional) Configure SAML attributes that you want to send to Cloudflare Access.
   4. Scroll up to **JumpCloud Metadata** and select **Export Metadata**. Save this XML file for use in a [later step](#2-add-jumpcloud-to-zero-trust).
9. In the **User Groups** tab, [assign user groups ↗︎](https://jumpcloud.com/support/get-started-applications-saml-sso#managing-employee-access-to-applications) to this application.
10. Select **Save**.

### 2. Add JumpCloud to Cloudflare One

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity providers**.
2. Under **Your identity providers**, select **Add new identity provider**.
3. Select **SAML**.
4. Upload your JumpCloud XML metadata file.
5. (Optional) To enable SCIM, refer to [Synchronize users and groups](#synchronize-users-and-groups).
6. (Optional) Under **Optional configurations**, configure [additional SAML options](#optional-configurations).
7. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Create a JSON file with the values that you obtained from your JumpCloud XML metadata file:

   *jumpcloud-idp.jsonjson*



   ```json
   {
   	"name": "JumpCloud",
   	"type": "saml",
   	"config": {
   		"sso_target_url": "https://sso.jumpcloud.com/saml2/<SSO_URL_SUFFIX>",
   		"issuer_url": "<IDP_ENTITY_ID>",
   		"idp_public_certs": [
   			"-----BEGIN CERTIFICATE-----\n<CERTIFICATE>\n-----END CERTIFICATE-----"
   		]
   	}
   }
   ```

   - `sso_target_url`: The single sign-on URL ( `SingleSignOnService` location) from the metadata file.
   - `issuer_url`: The `entityID` from the metadata file.
   - `idp_public_certs`: The signing certificate ( `X509Certificate`) from the metadata file, in PEM format with line breaks escaped as `\n`.
   - (Optional) To configure [additional SAML options](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-saml/#optional-configurations), add fields such as `sign_request`, `email_attribute_name`, `attributes`, and `header_attributes` to `config`.
2. Add the identity provider with [`cf zero-trust identity-providers create`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-create):

   ```sh
   cf zero-trust identity-providers create --body "$(cat jumpcloud-idp.json)"
   ```

3. Note the `id` in the output. To enable SCIM, refer to [Synchronize users and groups](#synchronize-users-and-groups).

You can now [test your connection](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/#test-idps-in-cloudflare-one) and create [Access policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) based on the configured login method and SAML attributes.

## Synchronize users and groups

The JumpCloud integration allows you to synchronize user groups and automatically deprovision users using [SCIM](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/scim/).

SCIM affects Access and Gateway policy evaluation differently.

Access evaluates a user's identity and group membership from the SAML assertion or OIDC token returned by the identity provider during authentication. SCIM provides readable group names in the Access policy builder, but Access does not use SCIM group membership to evaluate a login. If you turn on **Enable user deprovisioning**, removing a user from the SCIM application revokes their active Access sessions. You can also configure SCIM to revoke sessions after group membership changes. Access evaluates the updated identity provider data when the user authenticates again.

Gateway evaluates identity-based policies against the [User Registry identity](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/users/). SCIM updates this identity when users or group memberships change, without waiting for the user to authenticate again. Cloudflare One Client device profiles use the same synchronized identity.

### 1. Enable SCIM in Cloudflare One

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity providers**.
2. Find the JumpCloud integration and select **Edit**.
3. Turn on **Enable SCIM**.
4. (Optional) Configure the following settings:
   - **Enable user deprovisioning**: [Revoke a user's active session](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-user) when they are removed from the SCIM application in JumpCloud. This will invalidate all active Access sessions and prompt for reauthentication for any [Cloudflare One Client session policies](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/client-sessions/).
   - **Remove user seat on deprovision**: [Remove a user's seat](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/seat-management/) from your Cloudflare One account when they are removed from the SCIM application in JumpCloud.
   - **SCIM identity update behavior**: Choose what happens in Cloudflare One when the user's identity updates in JumpCloud.
     - *Automatic identity updates*: Automatically update the [User Registry identity](https://developers.cloudflare.com/cloudflare-one/team-and-resources/users/users/) when JumpCloud sends an updated identity or group membership through SCIM. This identity is used for Gateway policies and Cloudflare One Client [device profiles](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/); Access will read the user's updated identity when they reauthenticate.
     - *Group membership change reauthentication*: [Revoke a user's active session](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-user) when their group membership changes in JumpCloud. This will invalidate all active Access sessions and prompt for reauthentication for any [Cloudflare One Client session policies](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/client-sessions/). Access will read the user's updated group membership when they reauthenticate.
     - *No action*: Update the user's identity the next time they reauthenticate to Access or the Cloudflare One Client.
5. Select **Regenerate Secret**. Copy the **SCIM Endpoint** and **SCIM Secret**. You will need to enter these values into JumpCloud.
6. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Find the ID of the JumpCloud integration:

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
   cf zero-trust identity-providers update <IDP_ID> --body "$(cat idp.json)"
   ```

5. In the output, copy the `scim_base_url` (**SCIM Endpoint**) and `secret` (**SCIM Secret**) values from `scim_config`. You will need to enter these values into JumpCloud. The secret is only shown when SCIM is first turned on. To regenerate the secret later, use the dashboard.

The SCIM secret never expires, but you can manually regenerate the secret at any time.

### 2. Configure SCIM in JumpCloud

1. In the [JumpCloud Admin Portal ↗︎](https://console.jumpcloud.com/#/home), go to **SSO Applications**.
2. Select the Cloudflare application that was created when you [Set up JumpCloud as a SAML provider](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/jumpcloud-saml/#set-up-jumpcloud-as-a-saml-provider).
3. Select the **SSO** tab.
4. To provision user groups, select **Include group attribute** and enter `groups`. The group attribute name has to exactly match `groups` or else it will be sent as a SAML attribute.
5. Select the **Identity Management** tab.
6. Make sure that **Enable management of User Groups and Group Membership in this application** is turned on.
7. Select **Configure**.
8. In the **Base URL** field, enter the **SCIM Endpoint** obtained from Cloudflare One.
9. In the **Token Key** field, enter the **SCIM Secret** obtained from Cloudflare One.
10. Select **Activate**. You will receive a confirmation that the Identity Management integration has been successfully verified.
11. Select **Save**.

To check if user identities were updated in Cloudflare One, view your [SCIM provisioning logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/scim-logs/).

Note

New users must first [register the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/manual-deployment/) or authenticate to an Access application before SCIM provisioning can begin.

### Provisioning attributes

Provisioning attributes define the user and group properties that JumpCloud will synchronize with Cloudflare Access. By default, JumpCloud will send the following attributes during a SCIM update event:

| JumpCloud user attribute | Cloudflare Access attribute |
| --- | --- |
| `email` | `email` |
| `firstname` | `givenName` |
| `lastname` | `surname` |

| JumpCloud group attribute | Cloudflare Access attribute |
| --- | --- |
| `name` | `groups` |

## Example API configuration

```json
{
	"config": {
		"issuer_url": "jumpcloud",
		"sso_target_url": "https://sso.myexample.jumpcloud.com/saml2/cloudflareaccess",
		"attributes": ["email", "name", "username"],
		"email_attribute_name": "",
		"sign_request": false,
		"idp_public_cert": "MIIDpDCCAoygAwIBAgIGAV2ka+55MA0GCSqGSIb3DQEBCwUAMIGSMQswCQYDVQQGEwJVUzETMBEG\nA1UEC.....GF/Q2/MHadws97cZg\nuTnQyuOqPuHbnN83d/2l1NSYKCbHt24o"
	},
	"type": "saml",
	"name": "jumpcloud saml example"
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/jumpcloud-saml/#page","headline":"JumpCloud (SAML)","description":"JumpCloud (SAML) in Zero Trust integrations.","url":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/jumpcloud-saml/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/jumpcloud-saml/og.png?v=ca38f40b9273b734","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SAML","SCIM"]}
```
