---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn the Terraform concepts and commands that the Cloudflare Terraform documentation uses.
title: Terraform basics
image: https://developers.cloudflare.com/terraform/get-started/terraform-basics/og.png?v=1064c8dba5664e01
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Terraform basics

With Terraform, you describe your Cloudflare configuration in files, and Terraform makes the changes in Cloudflare for you. This page explains the concepts and commands used in the rest of this documentation.

## Concepts

- **Providers** are the modules that Terraform uses to communicate with APIs such as Cloudflare's. For more information, refer to the [Cloudflare provider ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs).
- **Configuration files** (ending in `.tf`) define the resources for Terraform to manage, such as a DNS record or a ruleset. For more information, refer to the [Terraform language documentation ↗︎](https://developer.hashicorp.com/terraform/language).
- **The state file** maps the resource names defined in your configuration files to the resources that exist in Cloudflare. By default, Terraform uses the `terraform.tfstate` file in your directory, but this can also be a [remote location ↗︎](https://developer.hashicorp.com/terraform/language/state/remote). For more information, refer to [State ↗︎](https://developer.hashicorp.com/terraform/language/state).

Terraform can only manage configuration it created or was explicitly told about. To manage configuration you created in the Cloudflare dashboard or with the API, refer to [Bring existing configuration into Terraform](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/).

When you apply your configuration, Terraform changes Cloudflare to match your files. Manage each resource only in Terraform. For more information, refer to [Best practices](https://developers.cloudflare.com/terraform/best-practices/).

## Commands

| Command | Description |
| --- | --- |
| `terraform init` | Downloads the providers that your configuration uses. |
| `terraform plan` | Shows the changes Terraform would make, without making them. |
| `terraform apply` | Shows the same changes and makes them after you confirm. |
| `terraform show` | Shows the resources in the state file. |

For more information, refer to the [Terraform documentation ↗︎](https://developer.hashicorp.com/terraform/docs).

## Next steps

To start managing your Cloudflare resources with Terraform, refer to [Configure resources](https://developers.cloudflare.com/terraform/configure-resources/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/get-started/terraform-basics/#page","headline":"Terraform basics","description":"Learn the Terraform concepts and commands that the Cloudflare Terraform documentation uses.","url":"https://developers.cloudflare.com/terraform/get-started/terraform-basics/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/get-started/terraform-basics/og.png?v=1064c8dba5664e01","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
