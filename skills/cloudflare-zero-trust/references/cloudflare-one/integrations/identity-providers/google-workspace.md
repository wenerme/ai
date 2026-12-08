---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Google Workspace in Zero Trust integrations.
title: Google Workspace
image: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google-workspace/og.png?v=ab050920c01ce9cb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Google Workspace

Note

The Google Workspace IdP integration [is not supported](https://developers.cloudflare.com/cloudflare-one/access-controls/troubleshooting/#google-workspace-redirect-loop) if your Google Workspace account is protected by Access.

You can integrate a Google Workspace (formerly G Suite) account with Cloudflare Access. Unlike the instructions for [generic Google authentication](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google/), the steps below will allow you to pull group membership information from your Google Workspace account.

Once integrated, users will log in with their Google Workspace credentials to reach resources protected by Cloudflare Access or to enroll their device into Cloudflare Gateway.

You do not need to be a Google Cloud Platform user to integrate Google Workspace as an identity provider with Cloudflare One. You will only need to open the Google Cloud Platform to configure IdP integration settings.

SCIM requires SAML

To use Google's built-in SCIM provisioning, follow the [Google Workspace (SAML/SCIM)](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google-workspace-saml/) guide instead of this integration. That guide covers SAML authentication, group membership mapping, and SCIM user provisioning through a custom Google SAML app.

## Set up Google Workspace as an identity provider

### 1. Configure Google Workspace

1. Log in to the Google Cloud Platform [console ↗︎](https://console.cloud.google.com/). This is separate from your Google Workspace console.
2. A Google Cloud project is required to enable Google Workspace APIs. If you do not already have a Google Cloud project, go to **IAM & Admin** > **Create Project**. Name the project and select **Create**.
3. Go to **APIs & Services** and select **Enable APIs and Services**. The API Library will load.
4. In the API Library, search for `admin` and select **Admin SDK API**.
5. **Enable** the Admin SDK API.
6. Return to the **APIs & Services** page and go to **Credentials**.
7. Select **Configure Consent Screen**.![Location to configure a Consent Screen in the Google Cloud Platform console.](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=3780,height=1158,format=webp/_astro/configure-consent-screen.ChcdZJTT.png)
8. To configure the consent screen:
   1. Select **Get Started**.
   2. Enter an **App name** and a **User support email**.
   3. Choose **Internal** as the Audience Type. This Audience Type limits authorization requests to users in your Google Workspace and blocks users who have regular Gmail addresses.
   4. Enter your **Contact Information**. Google Cloud Platform requires an email in your account.
   5. Agree to Google's user data policy and select **Continue**.
   6. Select **Create**.
9. The OAuth overview page will load. Select **Create OAuth Client**.![Location to create an OAuth client in the Google Cloud Platform console.](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=3776,height=1106,format=webp/_astro/create-oauth-client.BkzE5MZU.png)
10. Choose *Web application* as the **Application type** and give your OAuth Client ID a name.
11. Under **Authorized JavaScript origins**, in the **URIs** field, enter your team domain:

    ```txt
    https://<your-team-name>.cloudflareaccess.com
    ```

    You can find your team name in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com) under **Zero Trust** > **Settings** > **Team name and domain** > **Team name**.
12. Under **Authorized redirect URIs**, in the **URIs** field, enter the following URL:

    ```txt
    https://<your-team-name>.cloudflareaccess.com/cdn-cgi/access/callback
    ```

13. After creating the OAuth client, select the OAuth client that you just created. Google will present the **OAuth Client ID** value and **Client secret** value. The client secret field functions like a password and should not be shared. Copy both the **OAuth Client ID** value and **Client secret** value.
14. On your [Google Admin console ↗︎](https://admin.google.com), go to **Security** > **Access and data control** > **API controls**.
15. In **API Controls**, select **Settings**.
16. Select **Internal apps** and check the box next to **Trust internal apps** to enable this option. The **Trust internal apps** setting is disabled by default and must be enabled for Cloudflare Access to work correctly.![Location to trust internal apps in the Google Cloud Platform console.](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=2346,height=1110,format=webp/_astro/trust-internal-apps.BFE-UHaC.png)

### 2. Add Google Workspace to Cloudflare One

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity providers**.
2. Select **Add new identity provider** and select **Google Workspace**.
3. Input the Client ID (**App ID** in the Cloudflare dashboard) and Client Secret fields generated previously. Additionally, enter the domain of your Google Workspace account.
4. (Optional) Enable [Proof Key for Code Exchange (PKCE) ↗︎](https://www.oauth.com/oauth2-servers/pkce/). PKCE will be performed on all login attempts.
5. (Optional) Under **Optional configurations**, enter [custom OIDC claims](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/#custom-oidc-claims) that you wish to add to your user's identity.
6. (Optional) Under **Authentication options**, choose a **Google prompt** and turn on **Use previous email as a login hint**.
7. Select **Save**. To complete setup, you must visit the generated link. If you are not the Google Workspace administrator, share the link with the administrator.
8. The generated link will prompt you to log in to your Google admin account and to authorize Cloudflare Access to view group information. After allowing permissions, you will see a success page from Cloudflare Access.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Create a JSON file with the values that you obtained from Google Workspace:

   *google-workspace-idp.jsonjson*



   ```json
   {
   	"name": "Google Workspace",
   	"type": "google-apps",
   	"config": {
   		"client_id": "<CLIENT_ID>",
   		"client_secret": "<CLIENT_SECRET>",
   		"apps_domain": "example.com",
   		"pkce_enabled": false
   	}
   }
   ```

   - `apps_domain`: The domain of your Google Workspace account.
   - `pkce_enabled`: (Optional) Set to `true` to perform [Proof Key for Code Exchange (PKCE) ↗︎](https://www.oauth.com/oauth2-servers/pkce/) on all login attempts.
   - `claims`: (Optional) [Custom OIDC claims](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-oidc/#custom-oidc-claims) that you wish to add to your user's identity.
   - `prompt` and `use_login_hint`: (Optional) Refer to [Authentication options](#authentication-options).
2. Add the identity provider with [`cf zero-trust identity-providers create`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-create):

   ```sh
   cf zero-trust identity-providers create --body "$(cat google-workspace-idp.json)"
   rm google-workspace-idp.json
   ```

3. Note the `id` in the output. To complete setup, open the identity provider in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/) and visit the generated link. The link prompts you to log in to your Google admin account and to authorize Cloudflare Access to view group information. If you are not the Google Workspace administrator, share the link with the administrator.

To test that your connection is working, go to **Integrations** > **Identity providers** and select **Test** next to Google Workspace. Your user identity and group membership should return.

SCIM Provisioning (Beta)

The SCIM provisioning integration with Google Workspace is not currently supported.

\`Failed to fetch group information from the identity provider\` error

To test successfully, you must [finish setup ↗︎](https://community.cloudflare.com/t/google-workspace-failed-to-fetch-group-information-from-the-identity-provider/313361/2). Testing before finishing setup will result in a [`Failed to fetch user/group information from the identity provider` error](https://developers.cloudflare.com/cloudflare-one/access-controls/troubleshooting/#identity-provider-usergroup-info-error).

## Authentication options

You can control how Google handles each authentication request. Configure these options in the dashboard or through the API.

The **Google prompt** setting supports these options:

| Dashboard option | API `prompt` value | Behavior |
| --- | --- | --- |
| *Google default* | Omit `prompt` | Google chooses whether to display a prompt based on the current browser session. |
| *No prompt* | `none` | Google attempts authentication without displaying a prompt. If Google cannot complete silent authentication, Access retries once with the Google default behavior. |
| *Consent* | `consent` | Google asks the user to consent. |
| *Select account* | `select_account` | Google displays the account chooser. Access does not send a login hint. |

To reuse a previous email, turn on **Use previous email as a login hint**. Access checks emails from previous Access logins on the same device. It sends `login_hint` when exactly one email matches the configured Google Workspace domain.

Access does not send a hint when multiple emails match. It also skips the hint for account selection and security reprompts. A login hint does not force Google to display the account chooser.

For more information about these values, refer to [Google's authentication request parameters ↗︎](https://developers.google.com/identity/openid-connect/openid-connect#authenticationuriparameters).

### API configuration

First, retrieve the current identity provider configuration from the [Access identity provider endpoint](https://developers.cloudflare.com/api/resources/zero_trust/subresources/identity_providers/methods/get/). Then, send the complete configuration to the [update identity provider endpoint](https://developers.cloudflare.com/api/resources/zero_trust/subresources/identity_providers/methods/update/).

Add `prompt` and `use_login_hint` to the `config` object:

```json
{
	"config": {
		"client_id": "<YOUR_CLIENT_ID>",
		"client_secret": "<YOUR_CLIENT_SECRET>",
		"apps_domain": "example.com",
		"prompt": "select_account",
		"use_login_hint": true
	},
	"type": "google-apps",
	"name": "Google Workspace"
}
```

## Troubleshooting

### `Error 401: deleted_client`

If you deleted the OAuth client (or the OAuth client expired) in Google, you will receive a `Error 401: deleted_client` authorization error.

To fix this issue, complete steps 6 through 12 in the [Google](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google/#set-up-google-as-an-identity-provider) guide and steps 9 through 15 in the [Google Workspace](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google/#set-up-google-as-an-identity-provider) guide.

### Redirect loop when protecting Google apps with Access

Using Google Workspace as your identity provider while also protecting a Google-hosted application with an Access policy creates a circular redirect loop: Access sends users to Google to authenticate, but Google itself requires Access authentication first.

If you need to protect a Google-hosted application and use Google Workspace as your IdP for other applications, configure a second identity provider (for example, Okta or Microsoft Entra ID) specifically for the Access application protecting that Google-hosted app. Keep Google Workspace as the IdP for your other applications.

### Group membership not reflected in Access policies

Google Workspace group membership changes do not immediately propagate to Cloudflare Access. There are two delays to be aware of:

Google Workspace can take up to 24 hours to reflect group changes via the Admin SDK API. In addition, Cloudflare caches identity information for the duration of a user's active session, so a user who was added to or removed from a group will not see the policy change until their session expires or they re-authenticate.

To force an immediate update for a specific user, go to **Zero Trust** > **Team & Resources** > **Users**, select the user, choose **Action** > **Revoke**, and confirm. This invalidates the user's Access session token and forces re-authentication with refreshed group membership.

### Use multiple Google Workspace domains in Access policies

If your organization has a primary Google Workspace domain and one or more secondary domains (for example, `example.com` and `example.co.uk`), all users authenticate through the same Google Workspace organization. You do not need to add separate identity providers for each domain.

When building Access policies, you can target users across all domains by using group membership selectors rather than email domain selectors. Alternatively, use the **Emails ending in** selector with each domain as a separate policy rule connected with **OR** logic.

If you have multiple distinct Google Workspace organizations (not just multiple domains within one organization), you must add each organization as a separate Google Workspace identity provider in Cloudflare Zero Trust.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google-workspace/#page","headline":"Google Workspace","description":"Google Workspace in Zero Trust integrations.","url":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google-workspace/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google-workspace/og.png?v=ab050920c01ce9cb","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Google"]}
```
