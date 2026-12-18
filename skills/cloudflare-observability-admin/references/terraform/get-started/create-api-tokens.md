---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create the Cloudflare API tokens that Terraform uses to export, plan, and apply your configuration.
title: Create API tokens
image: https://developers.cloudflare.com/terraform/get-started/create-api-tokens/og.png?v=fdbd9b516eca0f35
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Create API tokens

Terraform creates and changes resources in Cloudflare by calling the Cloudflare API on your behalf. To do this, it needs an API token with permissions for the resources you want it to manage.

## Create API tokens

Cloudflare has two types of API tokens:

- [**User API tokens**](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) act on behalf of your user. Use one when you run Terraform yourself, for example from your computer.
- [**Account API tokens**](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/#create-an-account-owned-token) belong to an account rather than to any individual user. Use them for automation, such as a CI pipeline. Not all products support account API tokens. Refer to the [compatibility matrix](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/#compatibility-matrix).

Create the token with the permissions Terraform needs, limited to the account and zones you want it to manage.

Do not use the Global API key

Cloudflare recommends against using your [Global API key](https://developers.cloudflare.com/fundamentals/api/get-started/keys/) with Terraform. The Global API key has full access to every resource your user can access, and you cannot limit it to specific accounts, zones, or permissions.

A few resources require the Global API key because API tokens do not support them yet. Terraform supports these resources, but Cloudflare recommends that you manage them in the dashboard until API tokens support them.

Keep the token in a password manager. Do not put it in a file in your repository.

## Use environment variables for authentication

The Cloudflare provider v5 reads authentication from environment variables automatically. Set your API token as an environment variable, then test it:

```sh
export CLOUDFLARE_API_TOKEN="your-api-token-here"

curl "https://api.cloudflare.com/client/v4/user/tokens/verify" \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

A working token returns `"status": "active"`. The variable only lasts for the current terminal session.

This command only tests user API tokens. To test an account API token, refer to [Verify an Account API token](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/#verify-an-account-api-token).

If Terraform returns one of the following errors, check the variable and the token:

- `Missing X-Auth-Email header` and `Missing X-Auth-Key header`: `CLOUDFLARE_API_TOKEN` is not set in the current terminal session.
- `Invalid access token`: the value of `CLOUDFLARE_API_TOKEN` is not a valid token.
- `Unauthorized to access requested resource` or `Authentication error`: the token does not have a permission that Terraform needs. If the token can read a resource but not edit it, `terraform plan` succeeds and the error appears when you run `terraform apply`.

## Store credentials safely

Do not store Cloudflare credentials as plaintext.

Locally, you can use a third-party tool like [cf-vault ↗︎](https://github.com/jacobbednarz/cf-vault/) to store your Cloudflare credentials.

For CI pipelines, use an internal or secret storage tool (such as [Vault ↗︎](https://www.hashicorp.com/products/vault/secrets-management)).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/get-started/create-api-tokens/#page","headline":"Create API tokens","description":"Create the Cloudflare API tokens that Terraform uses to export, plan, and apply your configuration.","url":"https://developers.cloudflare.com/terraform/get-started/create-api-tokens/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/get-started/create-api-tokens/og.png?v=fdbd9b516eca0f35","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
