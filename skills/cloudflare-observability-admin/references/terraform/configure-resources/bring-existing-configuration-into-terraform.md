---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Bring the Cloudflare configuration you set up in the dashboard or API under Terraform management.
title: Bring existing configuration into Terraform
image: https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/og.png?v=a825b3705bb5ae2c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Bring existing configuration into Terraform

If you configured Cloudflare in the dashboard or with the API, Terraform does not know about that configuration yet. Terraform can only manage configuration it created or was explicitly told about. To manage your existing Cloudflare configuration with Terraform, you must first import it.

A successful import should not change your Cloudflare configuration. When you finish, `terraform plan` reports no changes, and Terraform manages your configuration from then on.

## cf-terraforming

[`cf-terraforming` ↗︎](https://github.com/cloudflare/cf-terraforming) is a command-line tool that generates the Terraform configuration for your existing Cloudflare resources. It supports most resources, but for some you may need to write the import blocks yourself. For the full list, refer to [supported resources ↗︎](https://github.com/cloudflare/cf-terraforming#supported-resources). The following pages cover both cases.

## After you import

After you import a resource, you must manage it only through Terraform. Every time you run `terraform apply`, Terraform applies the configuration in your files and overwrites any changes made in the dashboard or with the API. For more information, refer to [Best practices](https://developers.cloudflare.com/terraform/best-practices/#manage-terraform-resources-in-terraform).

## Steps

1. [Before you begin](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/before-you-begin/): install `cf-terraforming`.
2. [Generate configuration](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/generate-configuration/): generate Terraform configuration from your zone and account.
3. [Handle special cases](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/handle-special-cases/): fix the resources that the standard commands do not generate or import correctly.
4. [Organize configuration](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/organize-configuration/): clean up, rename, and structure the generated files.
5. [Import and verify](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/): import the resources into the Terraform state.

To let a coding agent do steps 2 to 4, refer to [Import with a coding agent](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-with-a-coding-agent/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/#page","headline":"Bring existing configuration into Terraform","description":"Bring the Cloudflare configuration you set up in the dashboard or API under Terraform management.","url":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/og.png?v=a825b3705bb5ae2c","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
