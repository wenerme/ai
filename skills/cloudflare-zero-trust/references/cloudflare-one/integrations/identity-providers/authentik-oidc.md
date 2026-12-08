---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect authentik to Cloudflare Access as an OpenID Connect identity provider.
title: authentik (OIDC)
image: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/authentik-oidc/og.png?v=7333eb516e8fde72
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# authentik (OIDC)

Connect authentik to Cloudflare Access with OpenID Connect (OIDC). OIDC is the recommended protocol when your identity provider supports both OIDC and SAML.

## Prerequisites

- An authentik account with administrator access
- A Cloudflare account with Zero Trust access
- A publicly accessible authentik deployment with a trusted TLS certificate

## 1. Create an application in authentik

Your Cloudflare Access team name is part of the redirect URI. Locate your team name before you configure authentik.

You can find your team name in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com) under **Zero Trust** > **Settings** > **Team name and domain** > **Team name**.

1. Log in to authentik as an administrator and open the Admin interface.
2. Go to **Applications** > **Applications** and select **New Application**.
3. Enter the application details and select **Next**.
4. For the provider type, select **OAuth2/OpenID Connect**.
5. Configure the provider:
   1. Enter a provider name.
   2. Select an authorization flow.
   3. Add a redirect URI with the *Strict* matching mode and *Authorization* type:

      ```txt
      https://<YOUR_TEAM_NAME>.cloudflareaccess.com/cdn-cgi/access/callback
      ```

   4. Select a signing key. The signing key allows Access to verify tokens through the authentik JSON Web Key Set (JWKS) endpoint.
   5. Ensure that the provider includes the `openid`, `email`, and `profile` scope mappings.
6. Record the **Client ID**, **Client Secret**, and application slug.
7. Select **Submit**.

For more information about authentik provider settings, refer to [OAuth 2.0 provider ↗︎](https://docs.goauthentik.io/add-secure-apps/providers/oauth2/).

## 2. Add authentik to Cloudflare Access

1. In Cloudflare Zero Trust, go to **Integrations** > **Identity providers**. [Go to **Identity providers** ↗](https://one.dash.cloudflare.com/?to=/:account/one/integrations/identity-providers)
2. Select **Add new identity provider** > **OpenID Connect**.
3. Enter the following values. Replace `<AUTHENTIK_DOMAIN>` with your authentik hostname and `<APPLICATION_SLUG>` with the application slug from authentik.

   | Field | Value |
   | --- | --- |
   | Name | `authentik` |
   | App ID | The authentik **Client ID** |
   | Client secret | The authentik **Client Secret** |
   | Auth URL | `https://<AUTHENTIK_DOMAIN>/application/o/authorize/` |
   | Token URL | `https://<AUTHENTIK_DOMAIN>/application/o/token/` |
   | Certificate URL | `https://<AUTHENTIK_DOMAIN>/application/o/<APPLICATION_SLUG>/jwks/` |
4. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Create a JSON file with the values that you obtained from authentik:

   *authentik-idp.jsonjson*



   ```json
   {
   	"name": "authentik",
   	"type": "oidc",
   	"config": {
   		"client_id": "<CLIENT_ID>",
   		"client_secret": "<CLIENT_SECRET>",
   		"auth_url": "https://<AUTHENTIK_DOMAIN>/application/o/authorize/",
   		"token_url": "https://<AUTHENTIK_DOMAIN>/application/o/token/",
   		"certs_url": "https://<AUTHENTIK_DOMAIN>/application/o/<APPLICATION_SLUG>/jwks/"
   	}
   }
   ```

   - `client_id` and `client_secret`: The authentik **Client ID** and **Client Secret**.
   - Replace `<AUTHENTIK_DOMAIN>` with your authentik hostname and `<APPLICATION_SLUG>` with the application slug from authentik.
2. Add the identity provider with [`cf zero-trust identity-providers create`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-create):

   ```sh
   cf zero-trust identity-providers create --body "$(cat authentik-idp.json)"
   rm authentik-idp.json
   ```

3. Note the `id` in the output.

The token and certificate endpoints must allow requests from Cloudflare. Interactive challenges or firewall rules on these endpoints can prevent Access from completing authentication.

## 3. Test the integration

1. In Cloudflare Zero Trust, go to **Integrations** > **Identity providers**. [Go to **Identity providers** ↗](https://one.dash.cloudflare.com/?to=/:account/one/integrations/identity-providers)
2. Find the authentik identity provider and select **Test**.
3. Complete the authentik login flow.
4. Verify that Cloudflare displays a successful test result and the expected email address.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/authentik-oidc/#page","headline":"authentik (OIDC)","description":"Connect authentik to Cloudflare Access as an OpenID Connect identity provider.","url":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/authentik-oidc/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/authentik-oidc/og.png?v=7333eb516e8fde72","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SSO"]}
```
