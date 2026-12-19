---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn how to create a token to perform actions using the Cloudflare API.
title: Create API token
image: https://developers.cloudflare.com/fundamentals/api/get-started/create-token/og.png?v=814107889d79f2df
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/fundamentals/llms.txt
> Use this file to discover all available pages before exploring further.

# Create API token

Prerequisite

Before you begin, [find your zone and account IDs](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

1. Determine if you want a user token or an [Account API token](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/). Use Account API tokens if you prefer service tokens that are not associated with users and your [desired API endpoints are compatible](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/#compatibility-matrix).
2. In the Cloudflare dashboard, select your profile icon in the top-right corner > **Settings**. In the settings window:
   - For user tokens, go to **User settings** > **API credentials** > **API tokens**. [Go to **API tokens** ↗](https://dash.cloudflare.com/?to=/:account/settings/profile/api-tokens)
   - For Account API tokens, go to **Account settings** > **Access management** > **Account API tokens**. You can also open the settings window from your account: go to **Manage account** > **Settings**. [Go to **Account API tokens** ↗](https://dash.cloudflare.com/?to=/:account/settings/api-tokens)
3. Select **Create token**.
4. Add a token name to describe why or how the token is used.
5. Under **Policies**, select a template from the available [API token templates](https://developers.cloudflare.com/fundamentals/api/reference/template/) or select **Start from scratch**. Templates include policies with predefined permissions.
6. If you start from scratch, select **Start with an Account policy**, **Start with a Zone policy**, or **Start with a User policy**. Then choose the scope of the policy.
7. Select an access level for each permission the token needs. For details, refer to the [available token permissions](https://developers.cloudflare.com/fundamentals/api/reference/permissions/). To select many permissions at once, use **Bulk Select** > **Add all Read & Write permissions** or **Add all Read-only permissions**.
8. (Optional) Restrict how the token is used:
   - Under **Token expiration**, select **No expiration**, **7 days**, **30 days**, **90 days**, **1 year**, or **Custom**.
   - Under **Client IP address filtering**, select **Allow** or **Deny**, then enter an IP address or CIDR range. To add another rule, select **Add More**.
9. Select **Continue to summary**.
10. Review the token on the **Token Summary** screen, using the **Summary**, **JSON Payload**, and **Terraform** tabs. Select **Back** to make adjustments. You can also edit a token after creation.
11. Select **Create token** to generate the token's secret.
12. Copy the token to a secure place now. The token is only shown once. User API tokens start with `cfut_`. After you copy the token, select **View all API tokens** to return to the list.

Warning

The token secret is **only shown once**. Do not store the secret in plaintext where others can access it. Anyone with this token can perform the authorized actions against the resources that the token has access to.

The token secret page also includes an example command to test the token. Use the `/user/tokens/verify` endpoint to fetch the current status of the given token.

```bash
curl "https://api.cloudflare.com/client/v4/user/tokens/verify" \
--header "Authorization: Bearer <API_TOKEN>"
```

The result:

```json
{
	"result": {
		"id": "100bf38cc8393103870917dd535e0628",
		"status": "active"
	},
	"success": true,
	"errors": [],
	"messages": [
		{
			"code": 10000,
			"message": "This API Token is valid and active",
			"type": null
		}
	]
}
```

New API tokens use the `cfut_` prefixed [scannable format](https://developers.cloudflare.com/fundamentals/api/get-started/token-formats/), which allows credential scanning tools to detect leaked tokens.

With this you have successfully created an API token and can start working with the Cloudflare API. After creating your first API token, you can create additional API tokens [via the API](https://developers.cloudflare.com/fundamentals/api/how-to/create-via-api/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/fundamentals/api/get-started/create-token/#page","headline":"Create API token","description":"Learn how to create a token to perform actions using the Cloudflare API.","url":"https://developers.cloudflare.com/fundamentals/api/get-started/create-token/","inLanguage":"en","image":"https://developers.cloudflare.com/fundamentals/api/get-started/create-token/og.png?v=814107889d79f2df","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
