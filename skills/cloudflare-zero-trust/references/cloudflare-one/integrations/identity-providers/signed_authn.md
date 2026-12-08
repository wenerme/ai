---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Signed AuthN requests (SAML) in Zero Trust integrations.
title: Signed AuthN requests (SAML)
image: https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/signed_authn/og.png?v=c62bef35fa2066fb
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Signed AuthN requests (SAML)

In a SAML request flow, Cloudflare Access functions as the service provider (SP) to the identity provider (IdP). Cloudflare Access sends a SAML request to your IdP. The signing certificate that you upload from your SAML provider verifies the response.

In some cases, administrators need to verify that the request from the SP is authentic. By validating both the requests from the SP and the responses from the IdP, teams can ensure that operations in the SAML relationship are signed in both directions.

Cloudflare Access supports this requirement in the form of Signed AuthN requests. When enabled, Access sends a signature embedded in an HTTP POST request that contains the AuthN details.

## Set up Signed AuthN requests

To set up Signed AuthN requests:

1. In Cloudflare One, go to **Integrations** > **Identity providers**.
2. Under **Your identity providers**, select **Add new identity provider**.
3. Choose **SAML** on the next page.
4. Complete the fields in the dialog, turn on **Sign SAML authentication request**, and save the identity provider.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Organizations, Identity Providers, and Groups Write** permission.

1. Create a JSON file with the values that you obtained from your identity provider:

   *saml-idp.jsonjson*



   ```json
   {
   	"name": "Signed SAML example",
   	"type": "saml",
   	"config": {
   		"sso_target_url": "https://idp.example.com/sso/saml",
   		"issuer_url": "https://idp.example.com",
   		"idp_public_certs": [
   			"-----BEGIN CERTIFICATE-----\n<CERTIFICATE>\n-----END CERTIFICATE-----"
   		],
   		"sign_request": true
   	}
   }
   ```

   - `sign_request`: Set to `true` to turn on **Sign SAML authentication request**.
   - For the other fields, refer to [Generic SAML 2.0](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/generic-saml/).
2. Add the identity provider with [`cf zero-trust identity-providers create`](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/cli-commands/#cf-zero-trust-identity-providers-create):

   ```sh
   cf zero-trust identity-providers create --body "$(cat saml-idp.json)"
   ```

3. Note the `id` in the output. To turn on signing for an existing SAML identity provider, save the output of `cf zero-trust identity-providers get <IDP_ID>` to `idp.json`, set `config.sign_request` to `true`, and run `cf zero-trust identity-providers update <IDP_ID> --body "$(cat idp.json)"`.

Then configure your IdP to verify the signed requests:

1. Go to this URL to find the certificate:

   ```txt
   https://<your-team-name>.cloudflareaccess.com/cdn-cgi/access/public-cert
   ```

   Ensure that your IdP validation uses the most recent certificate. Cloudflare Access routinely rotates the public key as a security measure.

   Cloudflare Access uses a certificate that includes the following 2 distinguished name fields:
   - **Issuer Distinguished Name** - `CN=cloudflareaccess.com, C=US, ST=Texas, L=Austin, O=Cloudflare`
   - **Subject Distinguished Name** - `CN=*.cloudflareaccess.com, C=US, ST=Texas, L=Austin, O=Cloudflare`

   Most IdP configurations require 3 components to enforce AuthN signature verification:
   - **Certificate issuer [distinguished name (DN) ↗︎](https://knowledge.digicert.com/generalinformation/INFO1745.html)**
   - **Certificate subject distinguished name**
   - **Public certificate**
2. Configure your IdP to verify SAML authentication request signatures using the public certificate from the previous step. The exact configuration depends on your IdP.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/signed_authn/#page","headline":"Signed AuthN requests (SAML)","description":"Signed AuthN requests (SAML) in Zero Trust integrations.","url":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/signed_authn/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/signed_authn/og.png?v=c62bef35fa2066fb","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SAML"]}
```
