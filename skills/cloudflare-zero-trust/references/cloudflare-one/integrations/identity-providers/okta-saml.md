---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Integrate Okta as a SAML identity provider with Cloudflare One.
title: Okta (SAML)
image: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/okta-saml/og.png?v=5f92f7750456d101
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Okta (SAML)

Cloudflare One can integrate SAML with Okta as an identity provider.

## Set up Okta as a SAML provider

To set up SAML with Okta as your identity provider:

1. On your Okta admin dashboard, go to **Applications** > **Applications**.
2. Select **Create App Integration**.
3. In the pop-up dialog, select **SAML 2.0** and then elect **Next**.
4. Enter an app name and select **Next**.![Entering your Cloudflare One callback URL into Okta](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1063,height=515,format=webp/_astro/okta-saml-1.BO9WudzS.png)
5. In the **Single sign on URL** and the **Audience URI (SP Entity ID)** fields, enter the following URL:

   ```txt
   https://<your-team-name>.cloudflareaccess.com/cdn-cgi/access/callback
   ```

   You can find your team name in the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com) under **Zero Trust** > **Settings** > **Team name and domain** > **Team name**.
6. In the **Attribute Statements** section, enter the following information:
   - **Name**: Enter `email`.
   - **Value**: Enter `user.email`.
7. (Optional) If you are using Okta groups, create a **Group Attribute Statement** with the following information:
   - **Name**: Enter `groups`.
   - **Filter**: Select *Matches regex* and enter `.*`.

![Configuring attribute statements in Okta](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=737,height=530,format=webp/_astro/okta-saml-2.BkDiypq5.png)

8. Select **Next**.
9. Select **I'm an Okta customer adding an internal app** and check **This is an internal app that we have created**.

![Configuring feedback options in Okta](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1354,height=746,format=webp/_astro/okta-saml-3.-GrxFq28.png)

9. Select **Finish**.
10. In the **Assignments** tab, select **Assign** and assign individuals or groups you want to grant access to.
11. Select **Done**. The assigned individuals and groups will display in the **Assignments** tab.

![Assigning individuals and groups to Okta application](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1478,height=522,format=webp/_astro/okta-saml-4.CrMrhldk.png)

12. To retrieve the SAML provider information, go to the **Sign On** tab and select **View Setup Instructions**. A new page will open showing the **Identity Provider Single Sign-on URL**, **Identity Provider Issuer**, and **X.509 Certificate**. Save this information for configuring your Cloudflare One settings.

![Retrieving SAML provider information in Okta](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1438,height=1262,format=webp/_astro/okta-saml-5.CWJU56SQ.png)

13. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Integrations** > **Identity provider**.
14. Under **Your identity providers**, select **Add new identity provider**, and select *SAML*.
15. Fill in the following information:
    - **Name**: Name your identity provider.
    - **Single Sign On URL**: Enter the Identity Provider Single-Sign-On URL from Okta.
    - **Issuer ID**: Enter the Identity Provider Issuer from Okta, for example `http://www.okta.com/<your-okta-entity-id>`.
    - **Signing Certificate**: Copy-paste the X.509 Certificate from Okta.
16. (Recommended) Enable **Sign SAML authentication request**.
17. (Recommended) Under **SAML attributes**, add the `email` and `groups` attributes. The `groups` attribute is required if you want to create policies based on [Okta groups](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#okta-saml).![Adding optional SAML attributes in Cloudflare One](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1098,height=756,format=webp/_astro/okta-saml-6.4pq9o6NF.png)
18. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Create a JSON file with the values that you obtained from Okta:

   *okta-saml-idp.jsonjson*



   ```json
   {
   	"name": "Okta SAML",
   	"type": "saml",
   	"config": {
   		"sso_target_url": "https://<OKTA_DOMAIN>/app/<APP_NAME>/<OKTA_ENTITY_ID>/sso/saml",
   		"issuer_url": "http://www.okta.com/<OKTA_ENTITY_ID>",
   		"idp_public_certs": [
   			"-----BEGIN CERTIFICATE-----\n<CERTIFICATE>\n-----END CERTIFICATE-----"
   		],
   		"sign_request": true,
   		"attributes": ["email", "groups"]
   	}
   }
   ```

   - `sso_target_url`: The Identity Provider Single-Sign-On URL from Okta.
   - `issuer_url`: The Identity Provider Issuer from Okta.
   - `idp_public_certs`: The X.509 Certificate from Okta, in PEM format with line breaks escaped as `\n`.
   - `sign_request`: (Recommended) Set to `true` to [sign SAML authentication requests](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-saml/#sign-saml-authentication-request).
   - `attributes`: (Recommended) The SAML attributes to add to users' identity. The `groups` attribute is required if you want to create policies based on [Okta groups](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/#okta-saml).
2. Add the identity provider with [`cf zero-trust identity-providers create`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-create):

   ```sh
   cf zero-trust identity-providers create --body "$(cat okta-saml-idp.json)"
   ```

3. Note the `id` in the output.

To test that your connection is working, go to **Integrations** > **Identity providers** and select **Test** next to Okta. A success response should return the configured SAML attributes.

Caution

SAML attributes are only refreshed during authentications with the Okta identity provider. This means the Okta group membership is not updated unless a user logs in and out of the Cloudflare One Client, or logs in to an Access application.

## Example API configuration

```json
{
	"config": {
		"issuer_url": "http://www.okta.com/exkbhqj29iGxT7GwT0h7",
		"sso_target_url": "https://dev-abc123.oktapreview.com/app/myapp/exkbhqj29iGxT7GwT0h7/sso/saml",
		"attributes": ["email", "group"],
		"email_attribute_name": "",
		"sign_request": false,
		"idp_public_certs": [
			"MIIDpDCCAoygAwIBAgIGAV2ka+55MA0GCSqGSIb3DQEBCwUAMIGSMQswCQYDVQQGEwJVUzETMBEG\nA1UEC.....GF/Q2/MHadws97cZg\nuTnQyuOqPuHbnN83d/2l1NSYKCbHt24o"
		]
	},
	"type": "saml",
	"name": "okta saml example"
}
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/okta-saml/#page","headline":"Okta (SAML)","description":"Integrate Okta as a SAML identity provider with Cloudflare One.","url":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/okta-saml/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/okta-saml/og.png?v=5f92f7750456d101","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Okta","SAML"]}
```
