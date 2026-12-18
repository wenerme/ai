---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: This tutorial shows you how to get started with Terraform. You will create a DNS record pointing www.example.com to a web server at 203.0.113.10.
title: 1 – Initialize Terraform
image: https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/og.png?v=6c14e184dd1f4548
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# 1 – Initialize Terraform

This tutorial shows you how to get started with Terraform. You just signed up your domain (`example.com`) on Cloudflare to manage everything in Terraform and now you will create a DNS record pointing `www.example.com` to a web server at `203.0.113.10`.

Before you begin, ensure you have:

- [Installed Terraform](https://developers.cloudflare.com/terraform/get-started/install-terraform/)
- [Created an API Token](https://developers.cloudflare.com/terraform/get-started/create-api-tokens/) with the **DNS: Edit** permission for your zone
- [Set up the provider](https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/)

## 1. Create your configuration

Cloudflare recommends a folder for each account, zone, and product, each with its own state. For more information, refer to [Directory structure](https://developers.cloudflare.com/terraform/best-practices/#directory-structure). In these tutorials, you create one folder for each product:

```txt
cf-config/
└── demo_account_a/
    └── demo_zone_a/
        ├── dns/
        ├── zone_settings/
        ├── load_balancing/
        └── page_rules/
```

In the folder you created in [Set up the provider](https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/), create a folder for your DNS records, copy `provider.tf` into it, and go to it. Name the folders after your own account and zone.

```sh
mkdir -p demo_account_a/demo_zone_a/dns
cp provider.tf demo_account_a/demo_zone_a/dns/
cd demo_account_a/demo_zone_a/dns
```

Create a file named `vars.tf`:

*vars.tfhcl*

```hcl
variable "cloudflare_zone_id" {
  description = "Cloudflare zone ID"
  type        = string
}

variable "cloudflare_account_id" {
  description = "Cloudflare account ID"
  type        = string
}

variable "domain" {
  description = "Domain name"
  type        = string
}
```

Create a file named `terraform.tfvars`, filling in your own values for the [zone ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/), [account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/), and [domain](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/):

*terraform.tfvarshcl*

```hcl
cloudflare_zone_id    = "<ZONE_ID>"
cloudflare_account_id = "<ACCOUNT_ID>"
domain                = "<YOUR_DOMAIN>"
```

Create a file named `dns.tf`:

*dns.tfhcl*

```hcl
resource "cloudflare_dns_record" "www" {
  zone_id = var.cloudflare_zone_id
  name    = "www.${var.domain}"
  content = "203.0.113.10"
  type    = "A"
  ttl     = 1
  proxied = true
  comment = "Domain verification record"
}
```

Each folder has its own state. Terraform commands only affect the resources in the folder where you run them.

## 2. Initialize and plan

Initialize Terraform to download the Cloudflare provider:

```sh
terraform init
```

Review what will be created:

```sh
terraform plan
```

```sh
Terraform used the selected providers to generate the following execution plan. Resource actions are
indicated with the following symbols:
  + create

Terraform will perform the following actions:

  # cloudflare_dns_record.www will be created
  + resource "cloudflare_dns_record" "www" {
      + comment                 = "Domain verification record"
      + comment_modified_on     = (known after apply)
      + content                 = "203.0.113.10"
      + created_on              = (known after apply)
      + id                      = (known after apply)
      + include_shadow_metadata = false
      + meta                    = (known after apply)
      + modified_on             = (known after apply)
      + name                    = "www.<YOUR_DOMAIN>"
      + proxiable               = (known after apply)
      + proxied                 = true
      + settings                = (known after apply)
      + tags                    = (known after apply)
      + tags_modified_on        = (known after apply)
      + ttl                     = 1
      + type                    = "A"
      + zone_id                 = "<ZONE_ID>"
    }

Plan: 1 to add, 0 to change, 0 to destroy.
```

## 3. Apply and verify

Apply your configuration:

```sh
terraform apply
```

Type `yes` when prompted.

```sh
Terraform used the selected providers to generate the following execution plan. Resource actions are
indicated with the following symbols:
  + create

Terraform will perform the following actions:

  # cloudflare_dns_record.www will be created
  + resource "cloudflare_dns_record" "www" {
      + comment                 = "Domain verification record"
      + comment_modified_on     = (known after apply)
      + content                 = "203.0.113.10"
      + created_on              = (known after apply)
      + id                      = (known after apply)
      + include_shadow_metadata = false
      + meta                    = (known after apply)
      + modified_on             = (known after apply)
      + name                    = "www.<YOUR_DOMAIN>"
      + proxiable               = (known after apply)
      + proxied                 = true
      + settings                = (known after apply)
      + tags                    = (known after apply)
      + tags_modified_on        = (known after apply)
      + ttl                     = 1
      + type                    = "A"
      + zone_id                 = "<ZONE_ID>"
    }

Plan: 1 to add, 0 to change, 0 to destroy.

Do you want to perform these actions?
  Terraform will perform the actions described above.
  Only 'yes' will be accepted to approve.

  Enter a value: yes

cloudflare_dns_record.www: Creating...
cloudflare_dns_record.www: Creation complete after 0s

Apply complete! Resources: 1 added, 0 changed, 0 destroyed.
```

After creation, verify the DNS record:

```sh
dig www.example.com
```

Test the web server response:

```sh
curl https://www.example.com
```

```sh
Hello, this is 203.0.113.10!
```

To see the full results returned from the API call:

```sh
terraform show
```

You can also check the Cloudflare dashboard and go to the **DNS** > **Records** page.

[Go to **Account home** ↗](https://dash.cloudflare.com/?to=/:account/home)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/#page","headline":"1 – Initialize Terraform","description":"This tutorial shows you how to get started with Terraform. You will create a DNS record pointing www.example.com to a web server at 203.0.113.10.","url":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/og.png?v=6c14e184dd1f4548","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
