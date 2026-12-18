---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add the Cloudflare provider to your Terraform configuration and initialize it.
title: Set up the provider
image: https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/og.png?v=d00ad267b825bdda
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Set up the provider

Terraform uses the Cloudflare provider to communicate with the Cloudflare API. To set it up, add the provider to your configuration and initialize Terraform.

Note

Terraform code snippets below refer to the v5 provider only.

If you are upgrading from v4, review the [migration guide ↗︎](https://github.com/cloudflare/terraform-provider-cloudflare/blob/main/docs/guides/version-5-upgrade.md) for breaking changes.

1. Create a folder for your Terraform configuration and go to it:

   ```sh
   mkdir cf-config
   cd cf-config
   ```

2. Create a file named `provider.tf` with the following content:

   ```hcl
   terraform {
     required_providers {
       cloudflare = {
         source  = "cloudflare/cloudflare"
         version = "~> 5"
       }
     }
   }

   provider "cloudflare" {
     # API token will be read from CLOUDFLARE_API_TOKEN environment variable
   }
   ```

   The provider reads the API token from the `CLOUDFLARE_API_TOKEN` environment variable that you set in [Create API tokens](https://developers.cloudflare.com/terraform/get-started/create-api-tokens/).
3. Initialize Terraform to download the Cloudflare provider:

   ```sh
   terraform init
   ```

   When the command finishes, it prints `Terraform has been successfully initialized!`.

## Customize the provider

Typically, the only required parameters to the provider are those required to authenticate. However, you may want to customize the provider to your needs.

You can customize the Cloudflare Terraform provider using configuration parameters, specified either in your `.tf` configuration files or via environment variables. Using environment variables may make sense when running Terraform from a CI/CD system or when the change is temporary and does not need to be persisted in your configuration history.

For the list of optional settings, refer to the [Cloudflare provider documentation ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/#page","headline":"Set up the provider","description":"Add the Cloudflare provider to your Terraform configuration and initialize it.","url":"https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/og.png?v=d00ad267b825bdda","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
