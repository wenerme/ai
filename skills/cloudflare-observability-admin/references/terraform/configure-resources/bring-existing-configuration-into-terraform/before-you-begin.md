---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Install cf-terraforming and prepare a folder before you generate Terraform configuration.
title: Before you begin
image: https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/before-you-begin/og.png?v=fb8bc1364f3dbc4f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Before you begin

Before you generate configuration, complete [Get started](https://developers.cloudflare.com/terraform/get-started/install-terraform/). You need:

- Terraform 1.6 or later. To check your version, run `terraform version`.
- An API token set in the `CLOUDFLARE_API_TOKEN` environment variable. To create it, refer to [Create API tokens](https://developers.cloudflare.com/terraform/get-started/create-api-tokens/). For the permissions it needs, refer to [API token permissions](#api-token-permissions).
- The folder you created in [Set up the provider](https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/), with its `provider.tf` file.

## API token permissions

To bring existing configuration into Terraform, your token needs Read access to every resource you want to import. To make sure nothing is missed, create the token from the **Read All Resources** [template](https://developers.cloudflare.com/fundamentals/api/reference/template/), limited to the account and zones you want to import.

## Install cf-terraforming

If you use Homebrew on macOS, open a terminal and run the following commands:

```sh
brew tap cloudflare/cloudflare
brew install cloudflare/cloudflare/cf-terraforming
```

If you are using a different OS, [download the latest release ↗︎](https://github.com/cloudflare/cf-terraforming/releases) from the `cf-terraforming` GitHub repository.

To confirm that `cf-terraforming` is installed, run the following command. The examples in this guide need version 0.32.0 or later.

```sh
cf-terraforming version
```

## Create a folder for your zone

In the folder you created in [Set up the provider](https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/), create a folder for your zone, copy `provider.tf` into it, and initialize Terraform. Name the folders after your own account and zone.

```sh
mkdir -p demo_account_a/demo_zone_a
cp provider.tf demo_account_a/demo_zone_a/
cd demo_account_a/demo_zone_a
terraform init
```

`cf-terraforming` only works in an initialized folder. Use a separate folder for each zone.

## Set environment variables

Set the following variables:

```sh
export ZONE_ID="<ZONE_ID>"
export ACCOUNT_ID="<ACCOUNT_ID>"
export CLOUDFLARE_TERRAFORM_BINARY_PATH="$(command -v terraform)"
```

- `ZONE_ID` and `ACCOUNT_ID` are used in the commands on the following pages. To find them, refer to [Find account and zone IDs](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
- `CLOUDFLARE_TERRAFORM_BINARY_PATH` makes `cf-terraforming` use your installed Terraform. Without it, `cf-terraforming` downloads its own copy of Terraform into your folder.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/before-you-begin/#page","headline":"Before you begin","description":"Install cf-terraforming and prepare a folder before you generate Terraform configuration.","url":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/before-you-begin/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/before-you-begin/og.png?v=fb8bc1364f3dbc4f","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
