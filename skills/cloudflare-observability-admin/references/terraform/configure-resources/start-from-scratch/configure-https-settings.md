---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: This tutorial shows how to enable TLS 1.3, Automatic HTTPS Rewrites, and Strict SSL mode using the updated v5 provider.
title: 2 – Configure HTTPS settings
image: https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/configure-https-settings/og.png?v=2f3d33dbaa0ba7dc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# 2 – Configure HTTPS settings

After setting up basic DNS records, you can configure zone settings using Terraform. This tutorial shows how to enable [TLS 1.3](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/tls-13/), [Automatic HTTPS Rewrites](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/automatic-https-rewrites/), and [Strict SSL mode](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/) using the updated v5 provider.

## Prerequisites

- Completed [Tutorial 1](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/)
- Your API token also needs the **Zone Settings: Edit** permission for your zone.
- Valid SSL certificate on your origin server (use the [Cloudflare Origin CA](https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/) to generate one for strict SSL mode)

## 1. Create zone setting configuration

From the `dns` folder, create a folder for your zone settings, copy the shared files into it, and initialize Terraform:

```sh
mkdir ../zone_settings
cp provider.tf vars.tf terraform.tfvars ../zone_settings/
cd ../zone_settings
terraform init
```

Create a file named `zone_settings.tf`:

*zone\_settings.tfhcl*

```hcl
# Enable TLS 1.3
resource "cloudflare_zone_setting" "tls_1_3" {
  zone_id    = var.cloudflare_zone_id
  setting_id = "tls_1_3"
  value      = "on"
}

# Enable automatic HTTPS rewrites
resource "cloudflare_zone_setting" "automatic_https_rewrites" {
  zone_id    = var.cloudflare_zone_id
  setting_id = "automatic_https_rewrites"
  value      = "on"
}

# Set SSL mode to strict
resource "cloudflare_zone_setting" "ssl" {
  zone_id    = var.cloudflare_zone_id
  setting_id = "ssl"
  value      = "strict"
}
```

Some of these settings may already have these values on your zone. Terraform still records them in its state, and manages them from now on.

## 2. Preview and apply the changes

Review the proposed changes:

```sh
terraform plan
```

Expected output

```sh
Terraform will perform the following actions:

  # cloudflare_zone_setting.automatic_https_rewrites will be created
  + resource "cloudflare_zone_setting" "automatic_https_rewrites" {
      + editable       = (known after apply)
      + enabled        = (known after apply)
      + id             = (known after apply)
      + modified_on    = (known after apply)
      + setting_id     = "automatic_https_rewrites"
      + time_remaining = (known after apply)
      + value          = "on"
      + zone_id        = "<ZONE_ID>"
    }

  # cloudflare_zone_setting.ssl will be created
  + resource "cloudflare_zone_setting" "ssl" {
      + editable       = (known after apply)
      + enabled        = (known after apply)
      + id             = (known after apply)
      + modified_on    = (known after apply)
      + setting_id     = "ssl"
      + time_remaining = (known after apply)
      + value          = "strict"
      + zone_id        = "<ZONE_ID>"
    }

  # cloudflare_zone_setting.tls_1_3 will be created
  + resource "cloudflare_zone_setting" "tls_1_3" {
      + editable       = (known after apply)
      + enabled        = (known after apply)
      + id             = (known after apply)
      + modified_on    = (known after apply)
      + setting_id     = "tls_1_3"
      + time_remaining = (known after apply)
      + value          = "on"
      + zone_id        = "<ZONE_ID>"
    }

Plan: 3 to add, 0 to change, 0 to destroy.
```

Note

The plan also warns that zone settings cannot be destroyed from Terraform. If you remove one of these resources, the setting keeps its current value in Cloudflare.

Apply the configuration:

```sh
terraform apply
```

Type `yes` when prompted.

## 3. Verify the settings

Confirm that your zone accepts TLS 1.3 connections:

```sh
curl -v --tlsv1.3 https://www.example.com 2>&1 | grep "SSL connection\|error"
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/configure-https-settings/#page","headline":"2 – Configure HTTPS settings","description":"This tutorial shows how to enable TLS 1.3, Automatic HTTPS Rewrites, and Strict SSL mode using the updated v5 provider.","url":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/configure-https-settings/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/configure-https-settings/og.png?v=2f3d33dbaa0ba7dc","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
