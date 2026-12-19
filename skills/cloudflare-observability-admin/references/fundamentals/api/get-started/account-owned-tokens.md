---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn what account API tokens are, when to use them, and what they currently work with
title: Account API tokens
image: https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/og.png?v=1f30c8f2ac4920d4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/fundamentals/llms.txt
> Use this file to discover all available pages before exploring further.

# Account API tokens

While user tokens act on behalf of a particular user and inherit a subset of that user's permissions, account API tokens allow you to set up durable integrations that can act as service principals with their own specific set of permissions. This approach is ideal for scenarios like CI/CD, or building integrations with external services like SIEMs where it is important that the integration continues working, even long after the user who configured the integration may have left your organization altogether. User tokens are better for ad hoc tasks like scripting, where acting as the user is ideal and durability is less of a concern.

New account API tokens use the `cfat_` prefixed [scannable format](https://developers.cloudflare.com/fundamentals/api/get-started/token-formats/), which allows credential scanning tools to detect leaked tokens.

## Create an account owned token

In order to create account API tokens, members either require API Token Provisioning capabilities or Super Administrator status.

While Super Administrators can view and manage all account API tokens in a respective account, other members can only view and manage tokens which they created.

Note

Account members may only grant account API tokens permissions which are a subset of their own account permissions.

1. Log in to the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com) and select your account.
2. Go to **Manage account** > **Settings**. You can also select your profile icon in the top-right corner > **Settings**. In the settings window, under **Account settings**, go to **Access management** > **Account API tokens**. [Go to **Account API tokens** ↗](https://dash.cloudflare.com/?to=/:account/settings/api-tokens)
3. Select **Create token**.
4. Keep the generated token name, or enter a name that describes how the token is used.
5. Under **Permission policies**, select a template or **Start from scratch**. The templates and permissions available to you depend on your membership roles. A template can create more than one policy, for example one for the account, one for all zones, and one for specific resources.
6. Choose the scope of the policy. Options include **Entire Account**, **All Domains**, **Specified Domains**, **Specified Workers**, **Specified Namespaces**, **Specified Flagship apps**, **Specified AI Gateways**, **R2 Buckets**, and specified Access identity providers, applications, policies, service tokens, and SCIM populations. Other options appear depending on the products in your account.

   The list of permissions changes with the scope. If you change the scope after you select permissions, those permissions stay under **Other selected permissions**. Clear them to remove them from the policy.

   The following table lists the permissions available per policy scope:

   | Scope | Permission groups | Access levels |
   | --- | --- | --- |
   | **Entire Account** | All account-level permission groups | **Read** or **Edit**. Some groups also offer **Run**, **Send**, **Admin**, **Revoke**, **Evaluate**, **Consume**, or **Produce**. |
   | **All Domains** | All zone-level permission groups | **Read** or **Edit**. **Cache** offers **Purge**. |
   | **Specified Domains** | Same as **All Domains** | Same as **All Domains** |
   | **Specified Workers** | **Individual Workers** | **Metadata Read-only**, **Content Read-only**, **Editor**, or **Admin** |
   | **Specified Namespaces** | **Workers Namespace** | **Metadata Read-only**, **Content Read-only**, **Editor**, or **Admin** |
   | **Specified Flagship apps** | **Flagship App** | **Read**, **Evaluate**, or **Edit** |
   | **Specified AI Gateways** | **Individual AI Gateway** | **Run**, **Read**, or **Write** |
   | **R2 Buckets** | **Workers R2 Storage Bucket Item**, **Basin Catalog** | **Read** or **Edit** |
   | **Specified Access Identity Providers** | **Individual Access Identity Provider** | **Read** or **Admin** |
   | **Specified Access Applications** | **Individual Access App** | **Read** or **Admin** |
   | **Specified Access Policies** | **Individual Access Policy** | **Read** or **Admin** |
   | **Specified Access Service Tokens** | **Individual Access Service Token** | **Read** or **Admin** |
   | **Specified Access SCIM Populations** | **Individual Access SCIM Population** | **Read** or **Admin** |
   | **Specified Basin Catalog Objects** | **Basin Catalog Object** | **Read** or **Edit**. Only available if your account has Basin Catalog objects. |

   Some permissions have different names on the Account API token screen and the user API token screen. For a description of each permission, refer to [API token permissions](https://developers.cloudflare.com/fundamentals/api/reference/permissions/).
7. Select an access level for each permission the token needs. To select many permissions at once, use **Bulk Select** > **Add all Read & Write permissions** or **Add all Read-only permissions**.
8. (Optional) To grant permissions on another scope, select **Add policy**.
9. (Optional) Restrict how the token is used:
   - Under **Token expiration**, select **No expiration**, **7 days**, **30 days**, **90 days**, **1 year**, or **Custom**.
   - Under **Client IP address filtering**, select **Allow** or **Deny**, then enter an IP address or CIDR range.
10. Select **Review token**. Check the details on the **Summary**, **JSON Payload**, or **Terraform** tabs. To make changes, select **Back**.
11. Select **Create token**, then copy the token to a secure place. The token is only shown once. Account API tokens start with `cfat_`.

Newly created account-owned tokens also contain helpful metadata regarding creator attribution and provisioning details.

Alternatively, you can create a token using the [account API token creation API](https://developers.cloudflare.com/api/resources/accounts/subresources/tokens/methods/create/).

Refer to the [blog post ↗︎](https://blog.cloudflare.com/account-owned-tokens-automated-actions-zaraz/) for more information.

## Verify an Account API token

To check that an Account API token is valid and active, send a request to the [Verify account token](https://developers.cloudflare.com/api/resources/accounts/subresources/tokens/methods/verify/) endpoint. Replace `<ACCOUNT_ID>` with your [account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/) and `<API_TOKEN>` with your token.

```bash
curl "https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/tokens/verify" \
--header "Authorization: Bearer <API_TOKEN>"
```

The `/user/tokens/verify` endpoint only verifies user API tokens. Use the account endpoint for Account API tokens.

## Compatibility matrix

Account API tokens are generally available for all accounts. Some services may not support account API tokens yet. Refer to the compatibility matrix below for the latest status.

| Product | Compatibility |
| --- | --- |
| Access | ✅ |
| Account Analytics | ✅ |
| Account Management | ✅ |
| AI Gateway | ✅ |
| API Shield | ✅ |
| Argo | ✅ |
| Billing | ✅ |
| Browser Run | ✅ |
| Bulk Redirects | ✅ |
| Cache | ✅ |
| Tiered Cache | ✅ |
| Client-side security (formerly Page Shield) | ✅ |
| Cloud Connector | ✅ |
| Configuration Rules | ✅ |
| Custom Lists | ✅ |
| Custom Pages | ✅ |
| D1 | ✅ |
| Data Loss Prevention | ✅ |
| Digital Experience Monitoring | ✅ |
| Distributed Web | ✅ |
| DNS | ✅ |
| Durable Objects | ✅ |
| Email Relay | ✅ |
| Email Service | ✅ |
| Secure Web Gateway | ✅ |
| Healthchecks | ✅ |
| Hyperdrive | ✅ |
| Images | ✅ |
| Intel Data Platform | ❌ |
| Load Balancing | ✅ |
| Log Explorer | ✅ |
| Network Flow | ✅ |
| Magic Transit | ✅ |
| Cloudflare WAN | ✅ |
| Managed Rules | ✅ |
| Network Error Logging | ✅ |
| Page Rules | ❌ |
| Pages | ✅ |
| R2 | ✅ |
| Radar | ✅ |
| Registrar | ❌ |
| Rulesets | ✅ |
| Spectrum | ✅ |
| Speed | ✅ |
| SSL/TLS | ✅ |
| Stream | ✅ |
| Super Bot Fight Mode | ❌ |
| Trace | ✅ |
| Tunnels | ✅ |
| Turnstile | ❌ |
| Vectorize | ✅ |
| Waiting Room | ✅ |
| Workers | ✅ |
| Workers AI | ✅ |
| Workers KV | ✅ |
| Workers Observability | ✅ |
| Workers Queues | ✅ |
| Workflows | ✅ |
| Zaraz | ✅ |
| Zero Trust Client Platform | ❌ |
| Zero Trust Devices and Services | ✅ |
| Zone/Domain Management | ✅ |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/#page","headline":"Account API tokens","description":"Learn what account API tokens are, when to use them, and what they currently work with","url":"https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/","inLanguage":"en","image":"https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/og.png?v=1f30c8f2ac4920d4","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
